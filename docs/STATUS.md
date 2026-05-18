# STATUS

Current sprint. Updated at end of every Claude Code session.

## Now

**Session 2d — Sage accent, redesigned cards, TJC viz components** (2026-05-18, complete)

Shipped:

- **Theme.** `tailwind.config.ts` gains `sage.50/300/500/700` palette (`#F4F7F2 / #A8BFA8 / #6B8E70 / #4F6F55`). CLAUDE.md revised: one accent color allowed, "Custom animations beyond Tailwind transitions" relaxed to also permit Framer Motion behind ADR, "Apple-blue" dropped from Never list (sage is the only accent, so it's moot)
- **ADR-0002** (`docs/adr/0002-allow-accent-color-and-inline-viz.md`): documents the revision, alternatives considered (saturated accent / secondary accent / keep austere), positive + negative consequences
- **CaseStudyCard redesign** (home page Featured Work):
  - White bg + `border border-neutral-200` (full 1 px) + `border-l-[3px] border-l-sage-500` (sage accent stripe)
  - `rounded-lg`, `p-5 sm:p-6`, layout: meta → title → summary → CTA at bottom
  - CTA: `Read case study →` in `text-sm font-medium text-foreground`
  - Hover: `bg-sage-50`, border-left brightens to `sage-700` (color shift, not width — avoids layout shift), arrow `group-hover:translate-x-1`, title `group-hover:underline underline-offset-4`
  - Border-t separator dropped; cards now visually distinct enough. Home page wrapper switched to `space-y-4`
- **Hero stat block** (`CaseStudyLayout` + `Stat`):
  - Numbers now `text-5xl md:text-6xl font-semibold` (was `text-3xl sm:text-4xl md:text-5xl font-medium`) — read as headline metrics, not metadata chips
  - Label `mt-2 text-sm text-neutral-500`
  - Each stat cell wraps in `group`; number gets `transition-colors group-hover:text-sage-700` (subtle hover affordance per stat)
  - 3-up grid: `sm:divide-x sm:divide-neutral-200` with each cell `sm:px-8 sm:first:pl-0 sm:last:pr-0` — vertical dividers between stats on `sm+`, stacked on mobile with `gap-10`
- **Three new MDX viz components** in `components/case-study/`, all registered in `mdxComponents.tsx`:
  - `PullQuote`: large italic editorial text (`text-2xl md:text-3xl`, `text-neutral-900`, `leading-relaxed`, `max-w-2xl mx-auto`), decorative sage `&ldquo;` glyph absolutely-positioned top-left, optional em-dash attribution
  - `FunnelImprovement`: white card with neutral-200 border, two horizontal bars (h-3, rounded, bg-neutral-100 background, fill neutral-300 for "before" / sage-500 for "after"), value % on right, footer caption with metric + delta badge (sage-50 bg, sage-700 text)
  - `PivotTimeline`: dual-DOM responsive (mobile vertical `sm:hidden`, desktop horizontal `hidden sm:flex`). Each step: 10 px dot (sage-500 if `accent: true`, else neutral-400), label/title/brief stack, connector line between dots
- **TJC MDX integration** (`content/work/tjc.mdx`): 5 insertions at the points specified in the spec body:
  - `<PivotTimeline>` immediately after `## The Pivot(Week 1–4)`, before `### Week 1–2`
  - `<PullQuote>` after Week 3 section, before `### Week 4`
  - `<FunnelImprovement>` inside `### 1. Funnel`, before existing prose
  - `<PullQuote>` before `## The non-obvious friction`
  - `<PullQuote>` before `## Insights`
  - (Note: spec acceptance criteria says "4 PullQuotes"; spec insertion list shows 3. I followed the explicit insertion list. Flag if you wanted 4.)
- **Critical bug fix discovered + resolved**: `next-mdx-remote`'s `compileMDX` defaults to `blockJS: true`, which runs a `removeJavaScriptExpressions` remark plugin that silently strips ALL `{...}` JSX expression props. PivotTimeline received `{}` instead of `{ steps: [...] }` and crashed. Resolved by passing `blockJS: false` to compileMDX options in `app/work/[slug]/page.tsx`. `blockDangerousJS` remains on (still blocks dangerous calls). Documented inline in the route as a comment + here. We own all MDX content in this repo, so the security relaxation is acceptable.

Verified:

- `npm run lint` clean
- `npm run build` clean — `/work/tjc` and `/work/nthu-ai-workflow` pre-render as SSG
- `/work/tjc` returns 200 (~77 KB HTML, up from ~60 KB — added components)
- 3 `<PullQuote>` rendered with sage `&ldquo;` glyph
- `<PivotTimeline>` renders 4 dots × 2 DOMs (8 dot elements in HTML + RSC payload); accent dots correctly use `bg-sage-500`, non-accent use `bg-neutral-400`
- `<FunnelImprovement>` renders both bars (neutral-300 + sage-500), delta badge "+36pp" in sage-50/sage-700
- Hero stats render at `text-5xl md:text-6xl font-semibold` with sage hover class + tabular-nums + dividers between cells
- Home cards (TJC + NTHU): `border-l-[3px] border-l-sage-500` + `hover:bg-sage-50 hover:border-l-sage-700`, arrow `group-hover:translate-x-1`, CTA × 2
- Card child order: meta → h3 title → summary → CTA span — matches spec
- `/` and `/work/nthu-ai-workflow` still 200

Skipped (out of session scope):

- NTHU AI workflow body — Session 3
- Image optimization (`next/image` + dimension manifest) — separate polish
- Animation library (Framer Motion) — ADR 0002 allows behind future ADR; not installed
- /work index page — Session 3+
- Tags display anywhere — schema field still unused

Decisions to review:

- **`blockJS: false` on compileMDX.** Documented inline; the original `next-mdx-remote` security default is for projects that ingest external MDX. We author our own, so relaxing this is safe. `blockDangerousJS` stays on. Flag if you ever plan to render user-supplied MDX
- **Card border-left: color shift instead of width thickening** (sage-500 → sage-700 on hover). Spec offered either; I picked color to avoid 1 px layout shift on every hover
- **Arrow nudge: `translate-x-1` (4 px), not 2 px.** Spec wrote both "2-3px" (in prose) and `translate-x-1` (in code example) — I followed the literal class. Switch to `translate-x-0.5` (2 px) if it feels too jumpy
- **Card layout: meta first, then title.** Spec explicit: "meta → title → summary → CTA". Reversed from Session 2c (title-first). Worth a visual gut-check: does leading with `CO-FOUNDER · P&L OWNER · 2024` read as anchor-then-headline, or as label-soup?
- **Stat `lg` variant unchanged.** Spec only addressed hero (`md` size). Inline `<Stat>` callouts inside MDX bodies still use `text-5xl md:text-7xl font-medium`. Hover sage applied only on `md` (hero). Flag if you want lg to also get headline weight or sage hover
- **PullQuote serif feel.** Used plain Inter italic for the body; sage `&ldquo;` glyph in Inter (not serif). Spec said "keep Inter, but italic for editorial feel". Going against a serif curly quote — Inter italic with sage glyph reads clean but less "editorial-typography-y". Switch the quote glyph to a serif font (`font-serif` Tailwind utility, falls back to system Times) if it feels too neutral
- **PivotTimeline two-DOM responsive.** Mobile `sm:hidden` + Desktop `hidden sm:flex`. Screen readers using `display: none` skip the hidden one — only one list is announced per viewport. SEO sees both DOMs in the static HTML; semantically duplicate but Google should handle (same content, alt layouts). Worth flagging
- **PivotTimeline transition point: `sm:` breakpoint** (640 px). The horizontal 4-column layout starts at 640 px width and works comfortably from there to desktop. Below 640 px it stacks. If you find the horizontal version cramped on tablets, bump to `md:` (768 px)
- **Card border-left thickness 3 px.** Spec asked 3 or 4 — kept at 3. Bumping to 4 makes the stripe more dominant; 3 is the more restrained read. Flag if you want it bolder

Not yet verified (Kimberly to confirm visually):

- The full TJC page at 375 / 768 / 1440 with all new components — class strings + 200s + counts confirmed by curl, not rendered output
- Hero 3-up at desktop with sage hover and vertical dividers — does each stat read as a headline metric vs an equal-weight chip?
- PullQuote `&ldquo;` placement — `-left-3 -top-6 md:-left-5 md:-top-8` is a guess; visually verify the glyph hangs above-left correctly and doesn't clip
- FunnelImprovement bar lengths at 18 % vs 54 % — at narrow viewports the 18 % bar might be visually too small
- PivotTimeline desktop connector line — does it appear unbroken between dots? Mine uses each li's internal flex-1 connector spanning to the right edge of the li, abutting the next li's dot. Should look continuous; visually verify
- Card hover bg `sage-50` — subtle by design; confirm the hover state reads as a click affordance not noise

## Previous sessions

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

**Session 3 (proposed) — Second case study (NTHU AI workflow)**

- Author `content/work/nthu-ai-workflow.mdx` body following the now-locked template (replacing the current "_Case study coming soon._" stub)
- First test of whether the structural template generalizes (TL;DR / Context / Approach / Outcomes / Lessons) outside TJC's specific shape
- Update the NTHU `meta` field with your real role title (currently a provisional `"Operations · 2023–2024"`). Home card will auto-update from frontmatter
- Once two real studies exist: build `/work` index page

Possible polish lanes (separately scoped, any can come before Session 3):

- Image optimization (`next/image` with a dimension manifest, or a remark plugin to compute dims at build) — see Session 2b decisions
- Visual tweaks on Session 2d's new components after your eye review (PullQuote glyph offset, FunnelImprovement bar at 18 %, PivotTimeline desktop connector continuity)
- Wire `draft: true` runtime filtering into `app/work/[slug]/page.tsx`'s `generateStaticParams` (currently only `_`-prefix filename excludes; `draft: true` only suppresses from the home listing)
- Display `tags` somewhere (filter chips on `/work`, or a small line under the meta on case study hero)
- Framer Motion entrance / scroll animations on case study sections (allowed by ADR 0002 — would need its own ADR before install)

## Out of scope (until further notice)

- English content (folder structure can anticipate; content does not exist)
- Blog routes, dark mode, animations, contact form backend, CMS, auth
