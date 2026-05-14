# Case Study Frontmatter Schema

Every case study `.mdx` file in `content/work/<slug>.mdx` must start with a YAML frontmatter block matching this schema.

The schema is parsed by `next-mdx-remote`'s `parseFrontmatter` option and typed against `CaseStudyFrontmatter` in `components/case-study/CaseStudyLayout.tsx`.

---

## Required fields

### `title` (string)

Display title — used in the hero block on the case study page and as the `<title>` in HTML.

```yaml
title: "TJC: 6 個月從 0 跑到 NT$1.17M"
```

Mirror the title style of other case studies: concrete, includes a number where possible, mixes 中英 freely.

### `meta` (string)

Role / tags / year, separated by ` · ` (space-bullet-space). Used both in the card on the home page and in the hero block on the case study page. Should match the `CaseStudyCard` `meta` prop format.

```yaml
meta: "Founder · GTM · Funnel Ops · 2024"
```

### `summary` (string)

One-line teaser — used on the home page Featured Work card. Aim for ≤ 80 characters so it fits visually on one line at desktop width.

```yaml
summary: "建立 niche 健康服務,89 個付費用戶,trial-to-purchase 從 18% 拉到 54%。"
```

This is the card-teaser version of the TL;DR. Often a tightened version of the same sentence.

### `date` (string, ISO date)

Completion or publication date. Used for sorting on `/work` (newest first) when `order` is absent.

```yaml
date: "2024-12-31"
```

Keep the quotes — unquoted YAML date types behave inconsistently across parsers.

---

## Optional fields

### `hero` (object)

The single big-number callout in the hero block. Omit if the case study has no clean headline number.

```yaml
hero:
  number: "NT$1.17M"
  label: "revenue in 6 months"
```

- `hero.number` (string) — the number to display large. Tabular numerals are applied automatically.
- `hero.label` (string) — caption below, lowercase, no period.

Only one hero `<Stat />` per case study. Pick the strongest. Other numbers go inline as `<Stat />` components in the body or as plain text.

### `draft` (boolean, default `false`)

If `true`, the file is still picked up by `generateStaticParams` (subject to future change) but signals to the author that the content is not ready. Use during writing.

```yaml
draft: true
```

> NOTE: Draft filtering is not yet wired in `generateStaticParams`. Currently every `.mdx` in `content/work/` (except files prefixed with `_`) is built. Use the `_` prefix for true drafts: `_tjc-wip.mdx` will not be built.

### `order` (number)

Manual sort order on `/work` (when that page exists). Lower comes first. Falls back to `date` when absent.

```yaml
order: 1
```

---

## Full example

```yaml
---
title: "TJC: 6 個月從 0 跑到 NT$1.17M"
meta: "Founder · GTM · Funnel Ops · 2024"
summary: "建立 niche 健康服務,89 個付費用戶,trial-to-purchase 從 18% 拉到 54%。"
date: "2024-12-31"
hero:
  number: "NT$1.17M"
  label: "revenue in 6 months"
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
