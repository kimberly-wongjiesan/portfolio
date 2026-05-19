# STATUS

Current sprint. Updated at end of every Claude Code session.

## Now

**Session 3 — NTHU AI workflow case study shipped** (2026-05-19, complete)

Shipped:

- `content/work/nthu-ai-workflow.mdx` stub replaced with full case study (~1,200 字, 11 sections)
- Frontmatter transformed to canonical schema:
  - `role: "VP · Operations & Automation"` + `period: "2023–2024"` → `meta: "VP · Operations & Automation · 2023–2024"`
  - `hero_metric_1/2/3` → `heroMetrics: [{value, label}, ...]`
  - Spec-author fields (`role`, `period`, `hero_metric_*`) dropped — they're not in the schema
  - `tags` extended to `["AI Automation", "Operations", "Process Design", "Leadership"]`
  - `title`, `slug`, `summary`, `featured`, `order`, `date` preserved / kept
- Body content shipped verbatim, with one minor adjustment:
  - Testimonial PullQuote's `attribution` prop value had a leading `— ` em-dash, which would have rendered as `— — 下屆副社長...` because the `PullQuote` component (Session 2d) already prefixes `— ` itself. Stripped the leading `— ` from the MDX prop value so the component's auto-prefix handles it cleanly.

Verified:

- `npm run lint` clean
- `npm run build` clean — both `/work/tjc` and `/work/nthu-ai-workflow` pre-render as SSG
- `/work/nthu-ai-workflow` returns 200 (~68 KB HTML)
- Hero block: 3 stats with correct values (`6 → 2`, `220+`, `8`) and labels, all in `text-5xl md:text-6xl font-semibold tabular-nums` with sage hover
- 5 `<PullQuote>` rendered: 4 unattributed + 1 with attribution figcaption (`"— 下屆副社長,2025 年 7 月"`)
- 1 GFM outcome table: 7 rows (1 header + 6 data), 2 columns
- Home page `/` re-rendered:
  - NTHU card meta: `"VP · Operations & Automation · 2023–2024"` ✓ (auto-updated from frontmatter)
  - NTHU card summary: `"副社長視角:用 AI 系統性解決..."` ✓ (auto-updated)
  - NTHU card title unchanged: `"Productizing AI Workflows for a Student Org"`

Skipped (out of Session 3 scope per spec):

- NTHU visual assets — no `public/images/nthu/` directory; spec says polish session later when Kimberly gathers screenshots
- `/work` index page — Session 4+ candidate now that 2 real case studies exist
- /about, /now pages — later

Decisions to review:

- **Testimonial PullQuote attribution edit**: stripped leading `— ` from `attribution="— 下屆副社長,2025 年 7 月"` → `attribution="下屆副社長,2025 年 7 月"`. Reason: PullQuote (Session 2d) already auto-prefixes `— ` to attribution. The alternative was removing the auto-prefix from the component, but that pushes punctuation into every author's hands and is less consistent. Flag if you want the component to stop auto-prefixing and let authors control the punctuation themselves.
- **`role: "VP · Operations & Automation"`** chosen by the spec author. This now reads cleanly as a job title rather than mixed role/tag. Update if the actual title was different — frontmatter `meta` field is the single source of truth for both home card and case study hero.
- **`tags` extended** from Session 2c stub (`["AI Automation", "Operations", "Process Design"]`) to the spec's 4-item list (added `"Leadership"`). Tags still not rendered anywhere (schema field unused in views yet).
- **No `<PivotTimeline>` or `<FunnelImprovement>` in NTHU** — the spec MDX uses only `<PullQuote>` and the outcome table. Spec author chose text-led structure for NTHU (no funnel/timeline data fits naturally). Worth noting that two case studies now have visibly different visual rhythms: TJC = stat-heavy + 4-week timeline + funnel chart + 3 quotes; NTHU = text + 5 quotes + 1 table.

Not yet verified (Kimberly to confirm visually):

- Full NTHU page at 375 / 768 / 1440 — class strings + 200s confirmed; rendered pixels not seen
- The 5 PullQuotes' rhythm — TJC has 3 PullQuotes spread across the case study; NTHU has 5 in similar length. Confirm 5 isn't too many.
- Testimonial PullQuote (the one with attribution) — confirm the figcaption sits at correct distance below the quote text and reads as attribution, not floating noise
- Home page with both real case studies — the visual hierarchy when both cards have full content (no stub feel anymore)

## Previous sessions

**Session 2d — Sage accent, redesigned cards, TJC viz components** (2026-05-18)

- Sage palette (`sage.50/300/500/700`) added to Tailwind; CLAUDE.md visual principles revised (one accent allowed); ADR-0002 written
- CaseStudyCard redesigned: white bg + `border-l-[3px] border-l-sage-500` stripe + hover `bg-sage-50` + border brightens to `sage-700` + arrow `translate-x-1`
- Hero stats upgraded to `text-5xl md:text-6xl font-semibold` with vertical dividers between cells on `sm+` and subtle sage hover per stat
- 3 new MDX viz components: `PullQuote` (italic editorial + sage `&ldquo;`), `FunnelImprovement` (before/after bars + delta badge), `PivotTimeline` (responsive 2-DOM, accent dots)
- 5 insertions into TJC MDX (1 PivotTimeline + 3 PullQuotes + 1 FunnelImprovement)
- Critical fix: `next-mdx-remote`'s default `blockJS: true` silently stripped all `{...}` JSX expression props. Set `blockJS: false` in `compileMDX` options; we author all MDX ourselves so safe (`blockDangerousJS` still on)

**Session 2c — Home cards from frontmatter + card UX** (2026-05-18)

- `lib/case-studies.ts` — `listFeaturedCaseStudies()` reads frontmatter from `content/work/*.mdx`, filters `featured && !draft`, sorts by `order`
- `app/page.tsx` — async server component; Featured Work maps over the helper (hardcoded card data deleted)
- `CaseStudyCard` redesigned with "Read case study →" CTA, arrow nudge, faint hover bg (later superseded by Session 2d's sage-stripe design)
- `content/work/tjc.mdx`: title typo fixed (`"TJC:6 個月..."` → `"TJC: 6 個月..."`)
- `content/work/nthu-ai-workflow.mdx`: stub with frontmatter + "Case study coming soon" body

**Session 2b — TJC case study + MDX typography** (2026-05-17)

- Shipped `content/work/tjc.mdx` — 11-section case study, 3 hero metrics, 3 images (`journey-map`, `automation-flow`, `revenue-chart`), 1 GFM outcomes table, 2 blockquotes
- `public/image/` → `public/images/` directory rename
- Schema extended: `heroMetrics: Array<{value,label}>` (replaces singular `hero`), plus `tags`, `featured`, `slug` optional. `Stat` gains `size: "lg" | "md"`. `CaseStudyLayout` renders responsive 3-up hero grid
- `components/case-study/mdxComponents.tsx` (new): per-element typography overrides for MDX bodies (h2/h3/p/ul/ol/li/strong/em/a/blockquote/hr/code/table/thead/tbody/tr/th/td/img). No `@tailwindcss/typography`
- `remark-gfm` installed and wired through `compileMDX.mdxOptions.remarkPlugins` (needed for the outcomes table)
- Minor body edits: blockquote separators for 3 customer quotes; `revenue-chart.png` inserted at head of Outcome section

**Session 2a — Case study MDX pipeline + 404** (2026-05-14)

- `next-mdx-remote/rsc` + `mdx-components.tsx` root pass-through + `content/work/` content directory
- `Stat`, `CaseStudyLayout` (single-hero shape) shipped; later extended in Session 2b
- `app/work/[slug]/page.tsx` dynamic route + `app/not-found.tsx`
- Real templates: `case-study.md` (TL;DR / Context / Approach / Outcomes / Lessons) + `case-study-frontmatter.md` (YAML schema)
- Verified end-to-end via a temp `verify.mdx`, deleted before commit

**Session 1 — Project scaffolding + Home page** (2026-05-14)

- Next.js 14.2.35 + TS + Tailwind 3.4 + App Router + MDX wiring + Inter via `next/font/google`
- Components: `Nav`, `Footer`, `CaseStudyCard`
- Home page: Hero + Featured Work (2 cards) + About teaser
- Docs scaffolding + ADR 0001 (Next.js 14 App Router rationale)

## Next

**Session 4 (proposed) — `/work` index page**

Two real case studies now exist (TJC + NTHU), so a `/work` index that lists everything in `content/work/` becomes useful. Suggested scope:

- `app/work/page.tsx` (or `app/work/(index)/page.tsx`) that reuses `listFeaturedCaseStudies()` (or a broader `listAllCaseStudies()` variant)
- Reuse the existing `CaseStudyCard` design, or design a denser list view if we expect 5+ studies later
- Add the `← Back` link on case study pages to point to `/work` instead of `/` once the index exists
- Possibly: filter chips by `tags` (first real use of the schema field) — only if 2 studies feels worth filtering, which is debatable

Possible polish lanes (any of these is small enough to do separately):

- NTHU visual assets — Kimberly to gather screenshots (template Sheet, GAS flow, scraper output), then add image references to `content/work/nthu-ai-workflow.mdx`
- Visual tweaks on Session 2d components after your eye review (PullQuote glyph offset, FunnelImprovement bar at 18 %, PivotTimeline desktop connector continuity)
- Image optimization (`next/image` + dimension manifest, or remark plugin) — would also help when NTHU images land
- Wire `draft: true` runtime filtering into `app/work/[slug]/page.tsx`'s `generateStaticParams` (currently only `_`-prefix filename excludes; `draft: true` only suppresses from the home listing)
- Display `tags` somewhere (filter chips on `/work`, or a small line under the meta on case study hero)
- Framer Motion entrance / scroll animations on case study sections (allowed by ADR 0002 — would need its own ADR before install)

## Out of scope (until further notice)

- English content (folder structure can anticipate; content does not exist)
- Blog routes, dark mode, animations, contact form backend, CMS, auth
