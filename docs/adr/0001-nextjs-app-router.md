# ADR-0001: Next.js 14 App Router as the site framework

**Status:** Accepted
**Date:** 2026-05-14

## Context

This portfolio doubles as a case study of AI-native execution: the build itself signals stack fluency, taste, and judgment. Hiring managers scan it in under five minutes, so the framework choice has to deliver on three things:

1. **Fast loads** on a text-forward site with future MDX case studies.
2. **Component reuse** across multiple case study pages (cards, stat callouts, layout chrome).
3. **Frictionless deploy** so iteration stays cheap — push to GitHub, Vercel handles the rest.

The build itself is a signal, so the stack also has to be credibly current.

## Decision

Use **Next.js 14 (App Router) + TypeScript + Tailwind + MDX**, deployed on Vercel.

Stick with the 14.x line (not 15) for stability and the larger pool of community patterns / tutorials at the time of this decision.

## Consequences

Positive:

- App Router unlocks React Server Components by default — text-heavy pages ship near-zero client JS.
- MDX via `@next/mdx` lets case studies live as files with frontmatter, version-controlled alongside code.
- Vercel deploy preview per branch makes review-by-link trivial.
- TypeScript + Tailwind is the most-documented modern combo; faster to ship and easier to hand off if needed.

Negative:

- Bound to Next.js for the life of the site. Migrating away is real work (acceptable; Vercel + Next.js is a stable bet).
- App Router patterns are still less established than Pages Router — some edge cases (e.g. metadata, dynamic OG images) have less StackOverflow coverage. Mitigated by keeping the site simple.
- Bundle size is heavier than a true SSG like Astro, though the home page is text-only so this is mostly theoretical.

## Alternatives

- **Astro.** Blazing-fast SSG with content collections that would suit MDX case studies well. Rejected because Next.js's React component story is more familiar and the ecosystem is broader — the marginal speed win does not outweigh the velocity loss when shipping in tight one-session sprints.
- **Next.js Pages Router.** More mature patterns and more StackOverflow answers. Rejected because building on App Router signals current-stack fluency to hiring managers and RSC fits this site's "ship minimum client JS" goal better.
- **Plain HTML / CSS.** Zero build complexity. Rejected because case studies need a real component model (cards, callouts, shared chrome) and authoring 5+ MDX files by hand would be a slog without one.
- **Astro 4 with React islands.** Considered as a middle path. Rejected for the same reason as plain Astro — the Next.js + Vercel pairing is more predictable, and the build-as-signal argument favors the more visible choice.
