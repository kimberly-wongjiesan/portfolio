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
      className="group block border-t border-foreground/10 py-10"
    >
      <h3 className="mb-3 text-xl font-medium text-foreground underline-offset-4 group-hover:underline md:text-2xl">
        {title}
      </h3>
      <p className="mb-4 text-xs uppercase tracking-wide text-foreground-meta">
        {meta}
      </p>
      <p className="text-base leading-relaxed text-foreground-secondary">
        {summary}
      </p>
    </Link>
  );
}
