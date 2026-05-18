import fs from "fs/promises";
import path from "path";
import { compileMDX } from "next-mdx-remote/rsc";
import type { CaseStudyFrontmatter } from "@/components/case-study/CaseStudyLayout";

const CONTENT_DIR = path.join(process.cwd(), "content", "work");

export interface CaseStudySummary extends CaseStudyFrontmatter {
  slug: string;
}

async function readFrontmatter(slug: string): Promise<CaseStudySummary | null> {
  const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);
  let source: string;
  try {
    source = await fs.readFile(filePath, "utf8");
  } catch {
    return null;
  }
  const { frontmatter } = await compileMDX<CaseStudyFrontmatter>({
    source,
    options: { parseFrontmatter: true },
  });
  return { ...frontmatter, slug };
}

async function listAllSlugs(): Promise<string[]> {
  let files: string[];
  try {
    files = await fs.readdir(CONTENT_DIR);
  } catch {
    return [];
  }
  return files
    .filter((f) => f.endsWith(".mdx") && !f.startsWith("_"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export async function listFeaturedCaseStudies(): Promise<CaseStudySummary[]> {
  const slugs = await listAllSlugs();
  const studies = await Promise.all(slugs.map(readFrontmatter));
  return studies
    .filter(
      (s): s is CaseStudySummary =>
        s !== null && s.featured === true && !s.draft,
    )
    .sort((a, b) => (a.order ?? Number.POSITIVE_INFINITY) - (b.order ?? Number.POSITIVE_INFINITY));
}
