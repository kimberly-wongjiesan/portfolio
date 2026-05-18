import Link from "next/link";

interface CaseStudyCardProps {
  title: string;
  meta: string;
  summary: string;
  href: string;
}

export default function CaseStudyCard({
  title,
  meta,
  summary,
  href,
}: CaseStudyCardProps) {
  return (
    <Link
      href={href}
      className="group block rounded-lg border border-l-[3px] border-neutral-200 border-l-sage-500 bg-white p-5 transition-colors hover:border-l-sage-700 hover:bg-sage-50 sm:p-6"
    >
      <p className="mb-3 text-xs uppercase tracking-wide text-foreground-meta">
        {meta}
      </p>
      <h3 className="mb-3 text-xl font-medium text-foreground underline-offset-4 group-hover:underline md:text-2xl">
        {title}
      </h3>
      <p className="mb-6 text-base leading-relaxed text-foreground-secondary">
        {summary}
      </p>
      <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground">
        Read case study
        <span
          aria-hidden="true"
          className="inline-block transition-transform group-hover:translate-x-1"
        >
          →
        </span>
      </span>
    </Link>
  );
}
