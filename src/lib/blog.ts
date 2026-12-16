import "server-only";

import { cache } from "react";
import { promises as fs } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkHtml from "remark-html";

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  project: string;
  image?: string;
}

export interface BlogPost extends BlogPostMeta {
  contentHtml: string;
}

const BLOG_DIRECTORY = path.join(process.cwd(), "content", "blogs");
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function getString(data: Record<string, unknown>, key: keyof Omit<BlogPostMeta, "slug">): string {
  const value = data[key];
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`Blog frontmatter "${key}" must be a non-empty string.`);
  }
  return value.trim();
}

function getOptionalString(data: Record<string, unknown>, key: string): string | undefined {
  const value = data[key];
  return typeof value === "string" && value.trim() !== "" ? value.trim() : undefined;
}

function parsePost(filename: string, source: string): BlogPost {
  const slug = filename.replace(/\.md$/i, "");
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`Blog filename "${filename}" must use a lowercase kebab-case slug.`);
  }

  const { data } = matter(source);
  const rawDate = data.date;
  const date = rawDate instanceof Date
    ? rawDate.toISOString().slice(0, 10)
    : typeof rawDate === "string"
      ? rawDate.trim()
      : "";

  if (!DATE_PATTERN.test(date) || Number.isNaN(Date.parse(`${date}T00:00:00Z`))) {
    throw new Error(`Blog "${slug}" has an invalid frontmatter date. Use YYYY-MM-DD.`);
  }

  return {
    slug,
    title: getString(data, "title"),
    description: getString(data, "description"),
    date,
    project: getString(data, "project"),
    image: getOptionalString(data, "image"),
    contentHtml: "",
  };
}

async function readPostFiles(): Promise<Array<{ filename: string; source: string }>> {
  const filenames = (await fs.readdir(BLOG_DIRECTORY))
    .filter((filename) => filename.endsWith(".md"))
    .sort();

  return Promise.all(filenames.map(async (filename) => ({
    filename,
    source: await fs.readFile(path.join(BLOG_DIRECTORY, filename), "utf8"),
  })));
}

export const getAllBlogPosts = cache(async (): Promise<BlogPostMeta[]> => {
  const files = await readPostFiles();
  return files
    .map(({ filename, source }) => parsePost(filename, source))
    .sort((a, b) => b.date.localeCompare(a.date))
    .map(({ slug, title, description, date, project, image }) => ({
      slug,
      title,
      description,
      date,
      project,
      image,
    }));
});

export const getBlogPost = cache(async (slug: string): Promise<BlogPost | null> => {
  const filename = `${slug}.md`;
  let source: string;

  try {
    source = await fs.readFile(path.join(BLOG_DIRECTORY, filename), "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }

  const post = parsePost(filename, source);
  const { content } = matter(source);
  const processed = await remark().use(remarkHtml).process(content);

  return {
    ...post,
    contentHtml: processed.toString(),
  };
});
