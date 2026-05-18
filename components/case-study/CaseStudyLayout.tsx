import Link from "next/link";
import Stat from "./Stat";

export interface CaseStudyFrontmatter {
  title: string;
  meta: string;
  summary?: string;
  slug?: string;
  date?: string;
  draft?: boolean;
  order?: number;
  featured?: boolean;
  tags?: string[];
  heroMetrics?: Array<{
    value: string;
    label: string;
  }>;
}

interface CaseStudyLayoutProps {
  frontmatter: CaseStudyFrontmatter;
  children: React.ReactNode;
}

export default function CaseStudyLayout({
  frontmatter,
  children,
}: CaseStudyLayoutProps) {
  const metrics = frontmatter.heroMetrics ?? [];

  return (
    <article className="mx-auto max-w-3xl px-6">
      <Link
        href="/"
        className="mt-8 inline-block text-sm text-foreground-secondary underline-offset-4 transition-colors hover:text-foreground hover:underline"
      >
        ← Back
      </Link>

      <header className="py-16 md:py-24">
        <p className="mb-4 text-xs uppercase tracking-wide tabular-nums text-foreground-meta">
          {frontmatter.meta}
        </p>
        <h1 className="mb-12 text-balance text-4xl font-medium leading-tight tracking-tight text-foreground md:text-6xl">
          {frontmatter.title}
        </h1>
        {metrics.length > 0 && (
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-neutral-200">
            {metrics.slice(0, 3).map((metric) => (
              <div
                key={`${metric.value}-${metric.label}`}
                className="sm:px-8 sm:first:pl-0 sm:last:pr-0"
              >
                <Stat value={metric.value} label={metric.label} size="md" />
              </div>
            ))}
          </div>
        )}
      </header>

      <div className="pb-24 text-base leading-relaxed text-foreground-secondary md:text-lg">
        {children}
      </div>
    </article>
  );
}
