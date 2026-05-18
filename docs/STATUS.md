# STATUS

Current sprint. Updated at end of every Claude Code session.

## Now

**Session 2c — Home cards from frontmatter + card UX** (2026-05-18, complete)

Shipped:

- `lib/case-studies.ts` — new helper. `listFeaturedCaseStudies()` scans `content/work/*.mdx` (skips `_`-prefix), reads frontmatter via `compileMDX({ parseFrontmatter: true })`, filters `featured === true && !draft`, sorts by `order` ascending. Returns typed `CaseStudySummary[]` (every `CaseStudyFrontmatter` field plus `slug`)
- `app/page.tsx` — Home is now an async server component. Featured Work section maps over `listFeaturedCaseStudies()`. Hardcoded card data deleted. Hero and About teaser unchanged
- `components/case-study/CaseStudyCard.tsx` redesigned:
  - "Read case study →" CTA at bottom (`text-sm`, `foreground-secondary` default → `foreground` on hover)
  - Right arrow translates `group-hover:translate-x-0.5` (2 px nudge)
  - Whole-card hover bg: `-mx-4 px-4 rounded-lg hover:bg-neutral-50/60` — bg extends 16 px past content edge so it reads as a wrapping affordance, not a tight rectangle
  - Title underline-on-hover removed (single hover signal: bg + arrow)
  - Border-t separator retained
- `content/work/tjc.mdx`:
  - `title` typo fixed: `"TJC:6 個月..."` → `"TJC: 6 個月..."` (space after colon). Home card + case study hero both auto-update via frontmatter
- `content/work/nthu-ai-workflow.mdx` (new stub):
  - Frontmatter only — `meta: "Operations · 2023–2024"`, `summary` preserved from previous hardcoded home card, `tags: ["AI Automation", "Operations", "Process Design"]`, `featured: true`, `order: 2`
  - Body: `_Case study coming soon._`
  - Allows the home page to render dynamically without a "missing data" code path

Verified:

- `npm run lint` clean
- `npm run build` clean — `/work/[slug]` now pre-renders both `tjc` and `nthu-ai-workflow`
- Home renders both cards from frontmatter (curl-verified):
  - TJC title: `TJC: 6 個月從 0 跑到 NT$1.17M` ✓ (space present)
  - TJC meta: `Co-founder · P&L Owner · 2024` ✓ (matches case study hero exactly)
  - NTHU title: `Productizing AI Workflows for a Student Org` ✓
  - NTHU meta: `Operations · 2023–2024` ✓
- Both cards carry CTA, hover bg class, arrow translate class, `rounded-lg`
- Card hrefs route correctly: `/work/tjc` and `/work/nthu-ai-workflow` both 200
- `/work/nthu-ai-workflow` stub renders title + "Case study coming soon" body without errors (hero metrics block omitted gracefully — `CaseStudyLayout` already conditional on `metrics.length > 0`)

Skipped (out of Session 2c scope):

- NTHU case study content — Session 3
- `/work` index page — Session 3+
- Tags display on home card or case study page — schema stores them, no view yet
- Hero metric typography refinement — separate polish session
- Filtering / sorting UI — beyond MVP

Decisions to review:

- **`meta` for NTHU stub: `"Operations · 2023–2024"`.** Following the spec's `role · period` rule strictly. The previous hardcoded display was `"Operations · AI Automation · 2023–2024"` (mixed role + tag). "AI Automation" moved to `tags` instead, per spec ("do not concat tags into the meta"). **Caveat:** "Operations" is my guess at your role title — change one word in the stub frontmatter to your real title (e.g. "Operations Lead", "AI Lead") whenever you author the real case study. The home card will auto-update.
- **TJC `meta` left as `"Co-founder · P&L Owner · 2024"`.** Spec offered the chance to expand to "Co-founder · GTM · Funnel Ops" — I kept the original. "Co-founder · P&L Owner" already signals ownership; GTM and Funnel Ops show up in the body section headings. Flag if you want the expansion
- **Helper uses `compileMDX` for frontmatter-only listing.** Wasteful (also compiles MDX body, then discards). For 2 files at build time this is negligible (~100 ms). Alternative was adding `gray-matter` as a dep — rejected because CLAUDE.md gates new libs behind ADRs and the perf benefit is invisible at our scale. Revisit if we ever hit ~20+ case studies
- **Hover bg `-mx-4 px-4`** extends the card 16 px past content edges. On mobile (375 px content column ≈ 327 px) the bg extends almost to page edges but doesn't touch them. If it feels too wide on mobile, drop to `-mx-3 px-3` (12 px) or `-mx-2 px-2` (8 px)
- **`bg-neutral-50/60`** is `#fafafa` at 60 % alpha. The 40 % alternative (`bg-neutral-50/40`) is even fainter — switch one digit if 60 reads as too strong
- **Stub uses `_Case study coming soon._`** (italic via markdown underscores) — minimal but renders through the typography overrides as `<em>`. If you want it less prominent visually, add `draft: true` to the stub frontmatter — currently `draft: true` does **not** affect build inclusion (the runtime filter only checks `featured && !draft` in the home listing helper, not in route generation). Drafts would still get a public URL via `generateStaticParams`. Flag if you want me to wire `draft` filtering into the route too

Not yet verified (Kimberly to confirm visually):

- Card hover at 375 / 768 / 1440 — does the faint bg shift feel like a click affordance or just noise?
- Arrow nudge (2 px) — barely-perceptible by design. Confirm it reads as motion, not as a glitch
- Stub page `/work/nthu-ai-workflow` — hero with no metrics + a single italic line of body. The page is functional but visually minimal. Acceptable as placeholder
- Card meta line in `tabular-nums` — year digits should align consistently across both cards

## Previous sessions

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

**Session 3 (proposed) — Second case study (NTHU AI workflow)**

- Author `content/work/nthu-ai-workflow.mdx` body following the now-locked template (replacing the current "_Case study coming soon._" stub)
- First test of whether the structural template generalizes (TL;DR / Context / Approach / Outcomes / Lessons) outside TJC's specific shape
- Update the NTHU `meta` field with your real role title (currently a provisional `"Operations · 2023–2024"`). Home card will auto-update from frontmatter
- Once two real studies exist: build `/work` index page

Possible polish lanes (separately scoped, any can come before Session 3):

- Image optimization (`next/image` with a dimension manifest, or a remark plugin to compute dims at build) — see Session 2b decisions
- Hero metric typography refinement on TJC after visual review at 1440 px
- Wire `draft: true` runtime filtering into `app/work/[slug]/page.tsx`'s `generateStaticParams` (currently only `_`-prefix filename excludes; `draft: true` only suppresses from the home listing)
- Display `tags` somewhere (filter chips on `/work`, or a small line under the meta on case study hero)

## Out of scope (until further notice)

- English content (folder structure can anticipate; content does not exist)
- Blog routes, dark mode, animations, contact form backend, CMS, auth
