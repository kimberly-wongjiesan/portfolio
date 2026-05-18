import fs from "fs/promises";
import path from "path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import CaseStudyLayout, {
  type CaseStudyFrontmatter,
} from "@/components/case-study/CaseStudyLayout";
import { caseStudyMdxComponents } from "@/components/case-study/mdxComponents";

interface Props {
  params: { slug: string };
}

const CONTENT_DIR = path.join(process.cwd(), "content", "work");

async function readCaseStudy(slug: string) {
  const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);
  let source: string;
  try {
    source = await fs.readFile(filePath, "utf8");
  } catch {
    return null;
  }
  const { content, frontmatter } = await compileMDX<CaseStudyFrontmatter>({
    source,
    components: caseStudyMdxComponents,
    options: {
      parseFrontmatter: true,
      // We author all MDX in this repo ourselves, so disable
      // next-mdx-remote's default "removeJavaScriptExpressions"
      // plugin — without this, JSX expression props like
      // `<PivotTimeline steps={[...]} />` get silently stripped.
      // blockDangerousJS still guards against dangerous calls.
      blockJS: false,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
      },
    },
  });
  return { content, frontmatter };
}

export const dynamicParams = false;

export async function generateStaticParams() {
  try {
    const files = await fs.readdir(CONTENT_DIR);
    return files
      .filter((f) => f.endsWith(".mdx") && !f.startsWith("_"))
      .map((f) => ({ slug: f.replace(/\.mdx$/, "") }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const result = await readCaseStudy(params.slug);
  if (!result) return {};
  return {
    title: `${result.frontmatter.title} — Kimberly Wong`,
    description: result.frontmatter.summary,
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const result = await readCaseStudy(params.slug);
  if (!result) notFound();

  return (
    <CaseStudyLayout frontmatter={result.frontmatter}>
      {result.content}
    </CaseStudyLayout>
  );
}
