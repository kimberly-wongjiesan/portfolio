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
      className="group -mx-4 block rounded-lg border-t border-foreground/10 px-4 py-10 transition-colors hover:bg-neutral-50/60"
    >
      <h3 className="mb-3 text-xl font-medium text-foreground md:text-2xl">
        {title}
      </h3>
      <p className="mb-4 text-xs uppercase tracking-wide text-foreground-meta">
        {meta}
      </p>
      <p className="mb-8 text-base leading-relaxed text-foreground-secondary">
        {summary}
      </p>
      <span className="inline-flex items-center gap-1 text-sm text-foreground-secondary transition-colors group-hover:text-foreground">
        Read case study
        <span
          aria-hidden="true"
          className="inline-block transition-transform group-hover:translate-x-0.5"
        >
          →
        </span>
      </span>
    </Link>
  );
}
