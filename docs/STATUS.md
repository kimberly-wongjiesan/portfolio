# STATUS

Current sprint. Updated at end of every Claude Code session.

## Now

**Session 2b — TJC case study + MDX typography** (2026-05-17, complete)

Shipped:

- `content/work/tjc.mdx` — full TJC case study. 11 sections, 3 hero metrics, 3 inline images, 1 GFM table, 2 blockquotes, ~1,400 字
- `public/image/` → `public/images/` directory rename (singular → plural). Matches MDX paths in `/images/tjc/...` and follows Next.js convention
- 3 images integrated and serving 200: `journey-map.png`, `automation-flow.png`, `revenue-chart.png`
- Schema extended (breaks Session 2a's single-`hero` shape):
  - `heroMetrics: Array<{ value, label }>` replaces `hero: { number, label }` — up to 3 stats in a responsive grid above the body
  - `tags: string[]` added (stored, not yet rendered — for future `/work` filtering)
  - `featured: boolean` added (stored, not yet consumed)
  - `slug?: string` added (optional; usually redundant with filename, kept for self-documentation)
  - `date` and `draft` already optional
- `components/case-study/Stat.tsx` — added `size?: "lg" | "md"` prop. `lg` is the default for inline use inside MDX bodies; `md` is the compact variant used for the 3-up hero grid
- `components/case-study/CaseStudyLayout.tsx` — renders `heroMetrics` as a responsive grid (`grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8`), slices to 3 max
- `components/case-study/mdxComponents.tsx` (new) — single source for typography overrides used by `compileMDX`. Styles h2/h3/p/ul/ol/li/strong/em/a/blockquote/hr/code/table/thead/tbody/tr/th/td/img to maintain Apple-minimal aesthetic without `@tailwindcss/typography`
- `remark-gfm` installed and wired through `compileMDX`'s `mdxOptions.remarkPlugins` — required for the outcomes table (`| col | col |` GFM syntax) to compile
- `docs/templates/case-study-frontmatter.md` rewritten: documents the array shape, removes the old singular `hero`, adds `tags` / `featured` / `slug`
- Verified end-to-end:
  - `npm run lint` clean
  - `npm run build` clean, `/work/tjc` pre-rendered as SSG
  - `/work/tjc` returns 200 (~59 KB HTML)
  - 3 hero `<Stat>` values present with `md` sizing + `tabular-nums`
  - 10× `<h2>`, 6× `<h3>` correctly classed
  - Blockquote 1 (customer quotes) renders as 3 separate `<p>` inside one `<blockquote>` (added blank `>` separators to MDX)
  - GFM table renders with horizontal rules only (no vertical borders): 1 header row + 7 body rows
  - All 3 images return 200 at `/images/tjc/*.png`
  - Home page card link `href="/work/tjc"` no longer 404s — lands on the case study

Two minor body adjustments from the spec-provided MDX:

1. **Blockquote separators**: the original 3-line customer quote block (no blank `>` between lines) would have collapsed into a single `<p>`. Added blank `>` lines between the three quotes so each renders as its own `<p>` inside one `<blockquote>`. Voice and ordering preserved.
2. **Revenue chart placement**: inserted `![Revenue trajectory chart ...](/images/tjc/revenue-chart.png)` immediately after the `## Outcome(6 個月)` heading, per Session 2b spec's "A revenue/growth chart → at the start of the Outcome section".

No other images existed in `public/images/tjc/`. `line-booking.png`, `testimonial-*.png`, `growth-chart.png` mentioned as possibilities in the spec are not present — nothing to integrate or skip.

Skipped (out of Session 2b scope):

- Second case study (`content/work/nthu-ai-workflow.mdx`) — Session 3
- Home page Featured Work card frontmatter integration (still hardcoded; one known consequence — see below) — Session 2c candidate
- `/work` index page — Session 3+ once we have 2+ studies
- Image optimization via `next/image` — would require per-image dimension metadata; deferred. Current `<img>` works but no automatic optimization (file-level `eslint-disable` comment documents the deliberate trade-off in `mdxComponents.tsx`)
- `draft: true` runtime filtering still not wired — `_`-prefix filename remains the only build exclusion
- Frontmatter runtime validation (Zod or similar) — still type-only

Decisions to review:

- **Schema extension over schema rename.** Session 2b spec invited me to pick (b) — transform frontmatter to match existing schema. But the existing schema only supported one hero stat, and the new MDX has three. Compressing three into one would lose data. Resolution: extended the schema (`heroMetrics` array, plus `tags`/`featured`/`slug`) and transformed the frontmatter keys to match. Cleaner long-term; layout and doc both reflect the new shape.
- **`meta` is built from `role` + `period`, dropping `tags` from the visible meta line.** User MDX provided `role: "Co-founder · P&L Owner"`, `period: "2024"`, `tags: ["0→1", "GTM", "Funnel Optimization", "Automation"]`. Concat'd all seven items into the meta would be 50+ chars of uppercase text — too long for the hero. Took role + period only (`"Co-founder · P&L Owner · 2024"`), kept `tags` as a structured field for future rendering elsewhere (filter chips on `/work`, etc.).
- **Title preserved verbatim**: `"TJC:6 個月..."` (ASCII colon, no space after). The home page card uses `"TJC: 6 個月..."` (colon + space). They do not match. I did not edit either since the home card is hardcoded out-of-scope and your provided MDX is the source of truth for the case study page. Resolve when home card moves to frontmatter consumption in Session 2c.
- **`meta` mismatch with home card**: case study hero shows `"Co-founder · P&L Owner · 2024"`; home card shows `"Founder · GTM · Funnel Ops · 2024"`. Will sync in Session 2c.
- **MDX typography lives in `components/case-study/mdxComponents.tsx`**, not in the root `mdx-components.tsx`. Reason: root `mdx-components.tsx` only applies to `@next/mdx` file-based MDX; `next-mdx-remote`'s `compileMDX` reads components from its own option. Co-locating the typography map next to the layout component keeps case-study presentation self-contained
- **No `@tailwindcss/typography` plugin.** CLAUDE.md forbids new libraries without an ADR, and the per-element overrides in `mdxComponents.tsx` are tighter / more on-brand than `prose` defaults would be. If we ever need this for blog content, consider adding via ADR
- **`remark-gfm` added.** New dep, but unavoidable for the outcomes table (and future tables / strikethroughs / autolinks). The MDX spec itself does not enable GFM by default
- **Plain `<img>` over `next/image`.** Documented inline in `mdxComponents.tsx` as a deliberate trade-off — using `next/image` would require width/height for each image (or a custom remark plugin to compute them). Acceptable for first content ship; image optimization is a discrete future task
- **`mt-20` on every `<h2>`** creates strong section breaks. Visually airy on desktop; may feel slightly heavy on mobile (`text-3xl`). Worth a visual gut-check at 375 px

Not yet verified (Kimberly to confirm visually):

- The full TJC page at 375 / 768 / 1440 in a browser. I verified DOM structure, image 200s, and class application, but did not view rendered output
- Hero 3-up Stats — do they read as "headline metrics" or as a row of equal-weight tags? `text-3xl sm:text-4xl md:text-5xl` is the chosen size — tweak to taller if they feel small at 1440
- Blockquote spacing — the `[&>p]:my-2` arbitrary variant collapses paragraphs inside blockquotes; verify it doesn't squash the customer quotes too tight
- Table at 375 px — `-mx-6 overflow-x-auto px-6` wrapper allows horizontal scroll past the column padding, but content might still feel cramped on the smallest viewport
- Image aspect ratios — three PNGs render full-width with `w-full rounded-sm`. Anything portrait-oriented would feel oversized; the three TJC images are landscape so should be fine

## Previous sessions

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

**Session 2c (proposed) — Home page Featured Work card sync + small polish**

- Refactor home page Featured Work cards to read frontmatter from `content/work/*.mdx` instead of hardcoded copy (resolves the meta / title inconsistencies flagged above)
- Optionally: tiny typography polish on TJC after visual review
- Optionally: image optimization story (next/image with dimension manifest, or remark plugin)

**Session 3 (proposed) — Second case study (NTHU AI workflow)**

- Author `content/work/nthu-ai-workflow.mdx` following the now-locked template
- First test of whether the structural template generalizes (TL;DR / Context / Approach / Outcomes / Lessons) outside TJC's specific shape
- Once two studies exist: build `/work` index page

## Out of scope (until further notice)

- English content (folder structure can anticipate; content does not exist)
- Blog routes, dark mode, animations, contact form backend, CMS, auth
