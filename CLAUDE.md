# CLAUDE.md

Persistent context for Claude Code working on this repo. Read in full at session start before making changes.

## Project

Personal portfolio for **Kimberly Wong**, targeting PM / APMM roles at Taiwan tech (near-term) and Google / Apple / Canva tier (1–2 year). Public repo. Auto-deploys via Vercel.

The build process is itself a case study of AI-native execution — decisions worth surfacing get an ADR.

## Narrative & voice

**One-liner:** *Founder-mind PM, AI-native execution.*

Evidence anchors:
- Founder-mind → TJC (real product, real P&L, real customers)
- AI-native → automation/workflow case studies + this site being vibe-coded

**Voice rules:**
- First-person, past tense. "I shifted positioning from X to Y" not "the team pivoted".
- Outcome-led: every claim has a number, a before/after, or a named artifact.
- 中英混雜 PM 外商 register. Allow "GTM", "funnel", "ICP", "shipped" inside Chinese sentences.
- No clichés: avoid "drove cross-functional alignment", "passionate about", "synergy".
- No tool-listing without outcome. "I use Cursor + n8n" is noise; "I cut admin from 18hr/wk to 10min with Zapier + Sheets" is signal.

## Audience

Hiring managers scanning in ≤5 minutes. Every page must answer "so what" in the first paragraph.

## Tech stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS · Inter font
- MDX for case studies
- Vercel hosting
- Analytics: Vercel Analytics + PostHog (post-MVP)

Do not introduce new libraries without an ADR. Especially watch: animation libraries, state management, CMS, auth.

## Visual principles

- White (`#ffffff`) bg. Body text `#0a0a0a`, secondary `#525252`, meta `#a3a3a3`.
- **One accent color: sage green** (`sage-500` `#6B8E70`). Use sparingly — card stripes, chart highlights, pull quote marks, hover emphasis. Primary visual hierarchy still comes from type, weight, and whitespace.
- Generous whitespace. If a section feels too empty, leave it.
- Subtle hover states only (opacity / underline). No bouncy transitions.
- Inter for all text. Tabular numerals for stats.
- Mobile single column. Desktop max-width ~768–896px for text-forward layout.

**Never:** gradients, stock illustrations, emoji as design elements.

## Decision protocol

When Claude Code hits ambiguity:

1. **Reversible** (CSS tweak, copy edit, component refactor) → make the call, note in commit, move on.
2. **Semi-reversible** (file structure, new dependency, route change) → make a call with brief reasoning, prefix commit with `[decision]`.
3. **Irreversible / cross-cutting** (data schema, stack swap, content schema) → **stop and ask Kimberly**. Do not proceed.

When in doubt, ask. Rework costs more than a 30-second clarification.

## Commit conventions

Format: `<type>: <summary> [<scope>]`

Types: `feat` `fix` `refactor` `style` `docs` `chore` `decision`

Hiring managers read commit history. Don't commit "fix stuff" or "wip". One logical commit per concern.

## ADRs

Write a short ADR in `docs/adr/NNNN-slug.md` for any non-trivial technical or design decision. Template at `docs/adr/TEMPLATE.md`. Keep ADRs under 500 words. They are PM signal — they show how trade-offs are weighed.

## Where to find what

- `docs/STATUS.md` — current sprint, what's done, what's next, out-of-scope for now
- `docs/CONTENT_BACKLOG.md` — future case studies, blog ideas
- `docs/architecture.md` — folder structure, routing conventions, MDX pipeline details
- `docs/templates/case-study.md` — case study structure (TL;DR, Context, Approach, Outcomes, Lessons)
- `docs/templates/case-study-frontmatter.md` — required frontmatter fields
- `docs/adr/` — accepted design and technical decisions
- `CLAUDE.md` (this file) — principles and protocols

Before assuming scope or templates, read the relevant doc.

## Hard "do not" list

Without explicit Kimberly approval, do not work on:

- English content (folder structure may anticipate it; content does not exist yet)
- Blog routes
- Dark mode
- Custom animations beyond Tailwind transitions and Framer Motion (Framer Motion not installed yet; do not install without ADR. Tailwind `transition-` utilities are fine for hover states, arrow nudges, bg shifts.)
- Contact form with backend (use `mailto:` link only)
- CMS integration (Notion, Sanity, etc.)
- Authentication, database, comments, RSS

## Working rhythm

- One Claude Code session = one tightly-scoped goal. Spec lives outside this file.
- End of every session: update `docs/STATUS.md` with what shipped + what's next + any decisions to review.
- Push to GitHub at session end. Vercel auto-deploys preview.
- Treat this file as stable. Volatile info belongs in `STATUS.md`.
