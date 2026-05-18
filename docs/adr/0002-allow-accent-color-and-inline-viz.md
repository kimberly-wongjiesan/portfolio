# ADR-0002: Allow one accent color (sage green) and inline viz components

**Status:** Accepted
**Date:** 2026-05-18
**Revises:** original CLAUDE.md "no accent color" rule + the "Custom animations beyond Tailwind transitions" line in the Hard do not list

## Context

ADR-0001 locked Next.js 14 + Tailwind + MDX. CLAUDE.md's visual principles forbade a persistent accent color — hierarchy came from type, weight, and whitespace alone.

After shipping the first real case study (TJC, Session 2b) and iterating on the home page cards (Session 2c), two friction points surfaced from user-testing the austere version:

1. **Cards on the home page do not read as clickable.** A faint hover background plus a 2 px arrow nudge is too quiet; hiring managers scanning in under five minutes miss the affordance.
2. **The TJC case study reads as a text wall.** Without inline visual anchors (pull quotes, micro-charts, pivot timelines), readers skim past the structural moves and the numbers that justify them.

The austere rule was a useful starting constraint — it kept Session 1 from drifting into stock-illustration territory. It is now blocking legitimate signal.

## Decision

Allow exactly **one accent color: sage green** (`#6B8E70` at `sage-500`, with `sage-50` / `sage-300` / `sage-700` for tints, hover, and emphasis). Use sparingly — card stripes, chart highlights, pull-quote marks, hover emphasis. Primary visual hierarchy still comes from type, weight, and whitespace.

Allow **inline visualization components** (PullQuote, FunnelImprovement, PivotTimeline this session; more as needed) inside case-study MDX. Components live in `components/case-study/` and are registered through `compileMDX`'s components map in `components/case-study/mdxComponents.tsx`. Each is Tailwind-only.

Relax "Custom animations beyond Tailwind transitions" to also allow Framer Motion behind a future ADR — **not installed this session**. Tailwind transitions remain the default for hover states / arrow nudges / bg shifts.

Drop `Apple-blue #0071e3 (cheap clone signal)` from the "Never" list — sage is now the single accent, so Apple-blue is moot.

## Consequences

Positive:

- Home cards now have an unmistakable visual hook (sage left stripe). Hiring managers know what to click.
- Case studies have inline anchors that break up prose and surface key numbers without breaking the reading column.
- One accent, so visual restraint is preserved.

Negative:

- Future components carry one extra variable ("does this use sage? at what tint?"). Mitigated by documenting use cases here + in CLAUDE.md.
- Sage on white risks reading as "wellness brand". Mitigated by using sage as a stripe / fill / hover, not as background or body type.
- Inline viz components widen the design surface. Mitigated by keeping each small and reusing the same tokens (`sage-*`, `neutral-*`, `foreground*`).

## Alternatives

- **Keep the austere rule.** Rejected — user signal is clear: cards don't read as clickable; case studies feel like text walls.
- **Use a more saturated accent (Apple-blue, indigo, red).** Rejected — too "tech-template" and at odds with the writing voice. Sage signals considered / calm / healthy, closer to TJC's category and the overall site tone.
- **Introduce a secondary accent.** Rejected for this round. One accent is enough; revisit only with evidence.
