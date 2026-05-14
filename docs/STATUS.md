# STATUS

Current sprint. Updated at end of every Claude Code session.

## Now

**Session 1 — Project scaffolding + Home page** (2026-05-14, complete)

Shipped:

- Next.js 14.2.35 + TypeScript + Tailwind 3.4 + App Router scaffold
- MDX wired via `@next/mdx` (no MDX content yet — pipeline ready for Session 2+)
- Inter via `next/font/google`, exposed as `--font-inter` and bound to Tailwind `font-sans`
- Custom color tokens in Tailwind: `background`, `foreground`, `foreground-secondary`, `foreground-meta`
- Components: `Nav`, `Footer`, `CaseStudyCard`
- Home page at `/`: Hero + Featured Work (2 cards) + About teaser
- Docs scaffolding: STATUS, CONTENT_BACKLOG, architecture, case-study templates, ADR template + 0001
- One commit per logical concern, prefixed per CLAUDE.md convention

Skipped (intentionally, per spec):

- `/work/[slug]`, `/about`, `/now` pages — cards link to 404s for now, fine
- Filling case study templates with structure — Session 2 work
- Vercel deploy + analytics — post-MVP
- Dark mode, animations, contact form — on the "hard do not" list

Decisions to review:

- **Next.js 14.x over `@latest` (15+).** Spec text literally said `@latest` but the project is locked to Next 14 in CLAUDE.md and in the spec heading. I followed intent and used `^14` (resolved to 14.2.35). Flag if you wanted 15.
- **Tailwind v3.4.1** — create-next-app@14 default. Matches the `tailwind.config.ts` syntax in the spec.
- **`next.config.mjs` (ESM)** — create-next-app default; needed for `withMDX`.
- **`<html lang="zh-Hant">`** — content is primarily Traditional Chinese with mixed English. `zh-Hant` is script-accurate and not region-locked.
- **Section labels "Featured Work" and "About"** on home page — added as small uppercase meta labels. Removable in one line each if you want pure content-only.
- **Card hover: title-underline-on-hover** (not opacity fade). Spec said "opacity or underline"; underline reads as "clickable link" more clearly.
- **5 npm audit warnings** (1 moderate, 4 high) — all from Next 14's transitive deps (old `eslint`, `glob`, etc.). Not actionable without breaking changes; expected for Next 14 in 2026.

Not yet verified (Kimberly to confirm visually):

- Rendered look at 375 / 768 / 1440 — I checked Tailwind class structure but did not open a browser
- Inter actually loading (check Network tab for `fonts.googleapis.com` request)

## Next

**Session 2 (proposed) — Case study scaffolding + TJC page**

- Fill in `docs/templates/case-study.md` with real section structure (TL;DR, Context, Approach, Outcomes, Lessons)
- Fill in `docs/templates/case-study-frontmatter.md` with required fields (title, meta, summary, hero number, etc.)
- Create `app/work/[slug]/page.tsx` MDX renderer
- Author `app/work/tjc/page.mdx` — real TJC case study (full draft)
- Add `not-found.tsx` so the 404 is on-brand
- Consider: a `<Stat />` component for big-number callouts (CLAUDE.md mentions tabular numerals for stats)

## Out of scope (until further notice)

- English content (folder structure can anticipate; content does not exist)
- Blog routes, dark mode, animations, contact form backend, CMS, auth
