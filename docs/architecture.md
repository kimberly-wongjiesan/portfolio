# Architecture

Practical map of how this repo is organized. Read before adding new routes, components, or content types.

## Folder structure

```
portfolio/
├── app/                     # Next.js App Router root
│   ├── layout.tsx           # Root layout: Inter font, Nav, Footer
│   ├── page.tsx             # Home page
│   ├── globals.css          # Tailwind @directives only
│   └── (future)
│       ├── about/page.tsx
│       ├── now/page.tsx
│       └── work/[slug]/     # Case studies — MDX
├── components/
│   ├── layout/              # Nav, Footer (cross-page chrome)
│   └── case-study/          # CaseStudyCard, future Stat / Callout etc.
├── docs/                    # Process + decisions (this folder)
│   ├── STATUS.md            # Current sprint, what shipped, what's next
│   ├── CONTENT_BACKLOG.md   # Future case studies + blog ideas
│   ├── architecture.md      # This file
│   ├── templates/           # Case study skeleton + required frontmatter
│   └── adr/                 # Architectural Decision Records
├── public/                  # (Future) static assets — images, OG, etc.
├── CLAUDE.md                # Persistent context for Claude Code
├── next.config.mjs          # Wraps MDX via @next/mdx
├── tailwind.config.ts       # Custom color tokens + Inter as font-sans
├── tsconfig.json            # @/* alias points to repo root
└── package.json
```

## Routing convention

- App Router (not Pages Router). All routes are folders inside `app/`.
- Pages: `app/<route>/page.tsx` (or `.mdx`).
- Case studies live at `app/work/[slug]/page.mdx` — dynamic route by slug.
- 404 handled by `app/not-found.tsx` (to be added in Session 2).
- No client-side state. Pages are RSC by default; add `"use client"` only if a component truly needs browser APIs (none planned for MVP).

## MDX pipeline

- `@next/mdx` wraps `next.config.mjs` and enables `.md` / `.mdx` page extensions.
- Case studies will be authored as `.mdx`, importing React components for stat callouts, images, etc.
- No remark / rehype plugins yet. Add via `createMDX({ options: { remarkPlugins, rehypePlugins } })` when needed — record in ADR if non-trivial.
- Frontmatter fields are specified in `docs/templates/case-study-frontmatter.md` (filled Session 2).

## Styling

- Tailwind 3.4. No custom CSS layers beyond `@tailwind base/components/utilities`.
- Color tokens are direct hex values in `tailwind.config.ts` (no CSS variables, no dark mode).
- Typography: Inter via `next/font/google`, exposed as `--font-inter`, bound to Tailwind's `font-sans`.
- Use `tabular-nums` utility for stat blocks (not yet used; Session 2 will introduce).

## Imports

- `@/*` alias points to the repo root. Prefer `@/components/...` over relative paths beyond one level.

## Conventions to keep

- One component per file. Default export. Co-locate small helpers inside the file rather than splitting prematurely.
- No barrel `index.ts` files (Next.js bundle implications + nothing here is large enough yet).
- Hover states: opacity OR underline transition. Never bouncy transforms (see CLAUDE.md visual principles).
