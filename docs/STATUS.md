# STATUS

Current sprint. Updated at end of every Claude Code session.

## Now

**Session 2a — Case study MDX pipeline + 404** (2026-05-14, complete)

Shipped:

- `next-mdx-remote` (RSC variant) installed and wired for compiling MDX from filesystem at build time
- `mdx-components.tsx` at repo root (required by `@next/mdx` in App Router; pass-through)
- `content/work/` content directory with `.gitkeep` — case study `.mdx` files live here, not under `app/`
- `components/case-study/Stat.tsx` — big-number callout, `tabular-nums`, `foreground` color, label in `foreground-meta`
- `components/case-study/CaseStudyLayout.tsx` — shared case-study chrome: back link, hero block (meta + title + optional Stat), content slot. Exports `CaseStudyFrontmatter` type
- `app/work/[slug]/page.tsx` — dynamic MDX renderer. Reads `content/work/<slug>.mdx`, parses frontmatter, compiles with `<Stat />` registered as an MDX component, renders inside `CaseStudyLayout`. `generateStaticParams` discovers slugs from filesystem (skips `_`-prefixed files). `dynamicParams = false` so unknown slugs 404 cleanly
- `app/not-found.tsx` — on-brand 404 (Chinese copy, "← 回首頁" link). Inherits Nav + Footer from root layout
- `docs/templates/case-study.md` — real structural template: TL;DR / Context / Approach / Outcomes / Lessons with examples, anti-patterns, and a list of MDX components available inside the body
- `docs/templates/case-study-frontmatter.md` — full YAML schema: required (title, meta, summary, date) + optional (hero, draft, order) + slug convention + how to add fields
- Verified end-to-end: built temp `verify.mdx` with frontmatter + inline `<Stat />`, confirmed chrome renders + inline Stat renders, deleted file, final clean build passes
- Build output stable: `/` static, `/_not-found` static, `/work/[slug]` SSG (no slugs until content is added)

Skipped (out of Session 2a scope, per your instruction):

- Writing the actual TJC case study `.mdx` — Session 2b
- Writing the AI-workflow case study `.mdx` — Session 2b or later
- `/work` index page listing all case studies — needed once there are 2+ case studies
- Refactoring home page Featured Work cards to read frontmatter (currently hardcoded copy) — Session 2c candidate
- Draft filtering in `generateStaticParams` based on `draft: true` frontmatter — currently only `_`-prefix filename excludes from build (documented in frontmatter.md as a known limitation)
- MDX typography styles (article element styling for h2/h3/p/ul inside MDX body) — minimal `space-y-6 leading-relaxed` only; refine in Session 2b when there is real content to style against

Decisions to review:

- **`next-mdx-remote/rsc` over file-based MDX routing.** Alternative was placing case studies at `app/work/<slug>/page.mdx` and using `@next/mdx`'s direct routing. Rejected because shared chrome (back link + hero stat block) needs to read frontmatter, and file-based MDX makes that awkward (per-MDX layout exports, layout.tsx without frontmatter access). `next-mdx-remote` cleanly separates frontmatter parsing from rendering, so `CaseStudyLayout` gets typed frontmatter as a prop.
- **Content at `content/work/<slug>.mdx`, not in `app/`.** Convention: content is not routes. The dynamic route reads from a content folder via `fs.readdir`. Lets us add case studies without touching route files.
- **`dynamicParams = false`.** Unknown slugs return 404 immediately instead of attempting SSR. For a portfolio with a fixed set of case studies, this is the right behavior.
- **`<Stat />` registered as MDX component** so case studies can drop it inline mid-paragraph as well as use it via the hero frontmatter. Same component, two contexts.
- **`_` filename prefix = excluded from build.** Convention for WIP drafts. Documented in `case-study-frontmatter.md`. The `draft: true` frontmatter field is documented but not yet enforced — flag if you want enforcement now or later.
- **Back link goes to `/`, not `/work`.** `/work` index does not exist yet. When it does, change the href and label in `CaseStudyLayout.tsx`.
- **CaseStudyLayout exports `CaseStudyFrontmatter` type** and `page.tsx` uses it as the `compileMDX<>` generic. Frontmatter validation is type-level only — bad YAML at runtime would crash. Acceptable for now; revisit if/when content team grows beyond one person.

Not yet verified (Kimberly to confirm visually):

- Hero stat block visual hierarchy at 375 / 768 / 1440 (I checked classes + curl output, did not open a browser)
- The "back link → header → stat → content" flow feels right with real prose between sections
- `<Stat />` line-height balance — `leading-none` keeps it tight, but with descenders / non-Latin glyphs the visual baseline may need tweaking

## Previous sessions

**Session 1 — Project scaffolding + Home page** (2026-05-14, complete)

- Next.js 14.2.35 + TS + Tailwind 3.4 + App Router + MDX wiring + Inter via `next/font/google`
- Components: `Nav`, `Footer`, `CaseStudyCard`
- Home page: Hero + Featured Work (2 cards) + About teaser
- Docs scaffolding + ADR 0001 (Next.js 14 App Router rationale)
- Decisions from that session are preserved in git commit messages and ADR 0001

## Next

**Session 2b (proposed) — Author TJC case study + first content file**

- Author `content/work/tjc.mdx` — full TJC case study following `docs/templates/case-study.md`
- Author second case study (`content/work/nthu-ai-workflow.mdx`) — or split to Session 2c if scope feels heavy
- Tighten MDX typography inside the article body (h2 / h3 / ul / inline code / blockquote styles) — needs real content to design against
- Possibly: refactor home page Featured Work cards to read frontmatter from MDX (DRY)
- Possibly: `/work` index page if we have 2+ case studies

Estimate: 2b alone is heavy because the TJC writeup is a real writing task (numbers to verify, voice to maintain, hero stat to pick). Allow it to be the main thing in its own session.

## Out of scope (until further notice)

- English content (folder structure can anticipate; content does not exist)
- Blog routes, dark mode, animations, contact form backend, CMS, auth
