# Case Study Frontmatter Schema

Every case study `.mdx` file in `content/work/<slug>.mdx` must start with a YAML frontmatter block matching this schema.

The schema is parsed by `next-mdx-remote`'s `parseFrontmatter` option and typed against `CaseStudyFrontmatter` in `components/case-study/CaseStudyLayout.tsx`.

---

## Required fields

### `title` (string)

Display title — used in the hero block on the case study page and as the `<title>` in HTML.

```yaml
title: "TJC:6 個月從 0 跑到 NT$1.17M"
```

Mirror the title style of other case studies: concrete, includes a number where possible, mixes 中英 freely.

### `meta` (string)

Role + year, separated by ` · ` (space-bullet-space). Rendered as small uppercase tabular-num text in the hero, above the title. Keep it concise — tags belong in the `tags` array, not here.

```yaml
meta: "Co-founder · P&L Owner · 2024"
```

### `summary` (string)

One-line teaser — used on the home page Featured Work card and as the page's HTML meta description. Aim for ≤ 100 characters so it fits visually on one line at desktop width.

```yaml
summary: "Co-founded 到府按摩服務。4 週內 pivot ICP 與 entry experience,6 個月 ship 出 89 個付費客戶。"
```

This is the card-teaser version of the TL;DR — often a tightened version of the same sentence.

---

## Optional fields

### `heroMetrics` (array of `{ value, label }`)

Up to **three** big-number callouts rendered as a responsive grid below the title. On mobile they stack; on `sm+` they sit side-by-side. Anything beyond the first three is ignored by the layout.

```yaml
heroMetrics:
  - value: "NT$1.17M"
    label: "6 個月營收"
  - value: "+36pp"
    label: "Trial-to-purchase 提升"
  - value: "-41%"
    label: "CAC via referral"
```

- `value` (string) — the number to display large. Tabular numerals are applied automatically.
- `label` (string) — caption below the number. Short, no trailing period.

The same `<Stat />` component is also available inline in the MDX body for one-off callouts mid-paragraph — those default to a larger `size="lg"` and stand alone, not in a grid.

### `tags` (array of strings)

Free-form tags for future `/work` filtering. Not rendered anywhere yet.

```yaml
tags: ["0→1", "GTM", "Funnel Optimization", "Automation"]
```

### `featured` (boolean, default `false`)

Marks a case study for prominent placement on the home page or `/work` index. Not yet consumed by any view (home page Featured Work list is hardcoded until Session 2c).

```yaml
featured: true
```

### `slug` (string)

Optional explicit slug. Normally redundant — the slug is derived from the filename (`tjc.mdx` → `/work/tjc`). Include it when the filename and intended URL diverge, or for self-documentation inside the frontmatter.

```yaml
slug: "tjc"
```

### `date` (string, ISO date)

Completion or publication date. Used for sorting on `/work` (newest first) when `order` is absent.

```yaml
date: "2024-12-31"
```

Keep the quotes — unquoted YAML date types behave inconsistently across parsers.

### `draft` (boolean, default `false`)

Signals that the content is not ready. Authoring convention only — runtime filtering is not yet wired.

```yaml
draft: true
```

> NOTE: `draft: true` is not currently enforced by `generateStaticParams`. Every `.mdx` in `content/work/` (except files prefixed with `_`) is built. For true WIP, rename to `_tjc-wip.mdx`.

### `order` (number)

Manual sort order on `/work` (when that page exists). Lower comes first. Falls back to `date` when absent.

```yaml
order: 1
```

---

## Full example

```yaml
---
title: "TJC:6 個月從 0 跑到 NT$1.17M"
slug: "tjc"
meta: "Co-founder · P&L Owner · 2024"
summary: "Co-founded 到府按摩服務。4 週內 pivot ICP 與 entry experience,6 個月 ship 出 89 個付費客戶。"
tags: ["0→1", "GTM", "Funnel Optimization", "Automation"]
heroMetrics:
  - value: "NT$1.17M"
    label: "6 個月營收"
  - value: "+36pp"
    label: "Trial-to-purchase 提升"
  - value: "-41%"
    label: "CAC via referral"
featured: true
date: "2024-12-31"
order: 1
---
```

## Slug convention

The slug is the filename without `.mdx`. URL is `/work/<slug>`.

- Use lowercase, dash-separated, ASCII only.
- Keep it short — `tjc`, not `tjc-six-month-launch-case-study`.
- Files prefixed with `_` are excluded from the build (use for WIP / drafts).

## Adding a new frontmatter field

1. Add the field to `CaseStudyFrontmatter` in `components/case-study/CaseStudyLayout.tsx`.
2. Document it in this file (required vs optional, type, example).
3. If the field changes the hero / chrome behavior, update `CaseStudyLayout` to read it.
4. If the field affects build behavior, update `generateStaticParams` in `app/work/[slug]/page.tsx`.
5. If it is non-trivial, write an ADR.
