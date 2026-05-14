# Case Study Template

Structural contract for every case study `.mdx` file in `content/work/<slug>.mdx`.

Follow this structure. Every case study should fit on a single page, scrollable. No tabs, no accordions, no "click for details" — hiring managers scan once and decide.

Every case study has five sections, in this order: **TL;DR · Context · Approach · Outcomes · Lessons**.

---

## TL;DR

One sentence. Outcome first, with a number. No setup, no context.

Strong examples:

- "Took TJC from 0 to NT$1.17M in 6 months by shifting positioning from generic massage to a niche health service."
- "Cut weekly admin from 18hr to 10min by replacing manual logs with Zapier + Sheets, freeing 70hr/month for actual GTM work."

Weak examples (do not ship these):

- "Worked on growth at TJC and learned a lot about product." — no number, no judgment
- "Led cross-functional team to drive strategic alignment." — every flag this triggers, trigger them all

If you cannot write a one-sentence outcome with a number, you do not have a case study yet. Stop and find the number first.

## Context

3–5 sentences. Answer in order:

1. What was the situation when I started?
2. Who was the user / customer / org I was serving?
3. Why did this matter — to the business, the team, or me?

Avoid: backstory longer than the outcome. If context word count > approach word count, the case study is unbalanced — trim context.

## Approach

The meat. 2–4 paragraphs. This is the section hiring managers actually read carefully because it shows how I reason.

For each major decision worth surfacing:

- **What I did** (the action)
- **What I considered instead** (the alternative)
- **Why I made the trade-off I made** (the judgment)

Show judgment, not activity. Compare:

- Weak: "I shipped a Notion form to collect leads."
- Strong: "I picked a Notion form over a Typeform because the ops doc was already in Notion and the team would not maintain two surfaces. I knew this would cost us conditional logic, but trial volume was low enough that a longer single-page form was fine until v2."

If there was a pivot, a bet that almost failed, or a moment where the data told me I was wrong — that goes here. Hiring managers want to see how I reason under uncertainty, not a clean post-hoc narrative.

## Outcomes

Measured results. Numbers, before/after where available.

Use `<Stat value="..." label="..." />` for big-number callouts inline. Reserve the hero `<Stat />` (in frontmatter `hero`) for the single headline number — the one the TL;DR is built around.

Strong examples:

- Trial-to-purchase: 18% → 54% in 8 weeks
- Admin time: 18hr/week → 10min/week (-99%)
- Revenue: NT$0 → NT$1.17M over 6 months

If the only outcome is "I shipped it", it is not a case study. It is a project log. Move it to `docs/CONTENT_BACKLOG.md` and come back when there is a real outcome to report.

## Lessons

What I would do differently. What generalizes beyond this specific project.

2–4 bullets max. Make them specific enough that a different PM could apply them:

- "If I had tested the new positioning copy in week 1 instead of week 6, we would have saved ~NT$200K in misallocated trial spend. New positioning gets tested before scaled spend, always."
- "Do not let a perfect SOP block a 70%-good v1 from shipping. The team adapts faster than the doc gets written."

Avoid:

- Clichés ("communication is key", "trust your team", "stay agile")
- Lessons that only restate the outcome
- Lessons longer than 2 sentences each

---

## Components available inside MDX

These are registered in `app/work/[slug]/page.tsx` and importable as JSX inside the body:

- `<Stat value="NT$1.17M" label="revenue in 6 months" />` — big-number callout, tabular numerals, used inline between paragraphs or in the hero (via frontmatter).

More components get added as case studies need them. When adding, register in `app/work/[slug]/page.tsx` and document here.

## Anti-patterns (do not ship)

- Tool listing without an outcome ("I use Cursor, n8n, Linear")
- "Passionate about" anything
- "Drove cross-functional alignment"
- Screenshots without captions explaining what changed
- A single section longer than six paragraphs (split it, or cut it)
- More than one hero `<Stat />` per case study — pick the strongest
