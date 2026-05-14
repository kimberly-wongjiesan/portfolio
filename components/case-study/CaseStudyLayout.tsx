import Link from "next/link";
import Stat from "./Stat";

export interface CaseStudyFrontmatter {
  title: string;
  meta: string;
  summary?: string;
  date?: string;
  draft?: boolean;
  order?: number;
  hero?: {
    number: string;
    label: string;
  };
}

interface CaseStudyLayoutProps {
  frontmatter: CaseStudyFrontmatter;
  children: React.ReactNode;
}

export default function CaseStudyLayout({
  frontmatter,
  children,
}: CaseStudyLayoutProps) {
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
        {frontmatter.hero && (
          <Stat
            value={frontmatter.hero.number}
            label={frontmatter.hero.label}
          />
        )}
      </header>

      <div className="space-y-6 pb-24 text-base leading-relaxed text-foreground-secondary md:text-lg">
        {children}
      </div>
    </article>
  );
}
