import Link from "next/link";
import CaseStudyCard from "@/components/case-study/CaseStudyCard";
import { listFeaturedCaseStudies } from "@/lib/case-studies";

export default async function Home() {
  const studies = await listFeaturedCaseStudies();

  return (
    <main className="mx-auto max-w-3xl px-6">
      <section className="py-24 md:py-32">
        <h1 className="text-balance text-5xl font-medium leading-tight tracking-tight text-foreground md:text-7xl">
          用 founder 的視角思考產品,用 AI 放大每一次執行。
        </h1>
        <p className="mt-8 text-lg leading-relaxed text-foreground-secondary md:text-xl">
          Kimberly Wong · PM building at the intersection of 0→1 product and
          AI-native execution.
        </p>
      </section>

      <section className="py-16">
        <h2 className="mb-2 text-xs uppercase tracking-wide text-foreground-meta">
          Featured Work
        </h2>
        <div className="space-y-4">
          {studies.map((study) => (
            <CaseStudyCard
              key={study.slug}
              title={study.title}
              meta={study.meta}
              summary={study.summary ?? ""}
              href={`/work/${study.slug}`}
            />
          ))}
        </div>
      </section>

      <section className="py-16">
        <h2 className="mb-6 text-xs uppercase tracking-wide text-foreground-meta">
          About
        </h2>
        <div className="space-y-4 text-base leading-relaxed text-foreground-secondary md:text-lg">
          <p>
            NTHU MBA 應屆畢業,馬來西亞人在台灣。曾在 TJC 共同創業、JKOPAY 跑
            strategic projects、Dcard 做 product marketing。
          </p>
          <p>用 AI 放大每個工作流程的 leverage。</p>
        </div>
        <Link
          href="/about"
          className="mt-8 inline-block text-sm text-foreground underline-offset-4 hover:underline"
        >
          Read more →
        </Link>
      </section>
    </main>
  );
}
