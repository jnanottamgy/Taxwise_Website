import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { renderMarkdown, readingTime } from "./markdown";

/**
 * Articles — the firm's newsletter.
 *
 * Short, dated entries: an office opening, a rule that changed, something the
 * practice wants clients to know this month. Deliberately a different shape
 * from `insights`, which carries long technical pieces that stay true for
 * years. An article is a dispatch; an insight is a reference.
 *
 * Entries are Markdown files in `content/articles`, read and rendered at build
 * time. Markdown rather than MDX for the same reason as insights: the people
 * writing here are a tax practice, and adding an entry has to be adding one
 * file from GitHub's own web editor. See `content/articles/README.md`.
 */

export { formatDate } from "./insights-shared";

export type Article = {
  slug: string;
  title: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  /** One or two sentences. Used on the index and as the meta description. */
  excerpt: string;
  /** A name, as it appears in team.ts. Optional. */
  author?: string;
  /** Minutes, rounded up. */
  readingTime: number;
  /** Sanitised HTML. */
  html: string;
};

const DIR = path.join(process.cwd(), "content", "articles");

function readArticle(file: string): Article {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const { data, content } = matter(raw);

  for (const key of ["title", "date", "excerpt"] as const) {
    if (!data[key]) {
      throw new Error(`content/articles/${file}: missing "${key}" in the front matter`);
    }
  }

  // gray-matter parses an unquoted YAML date into a Date; either form is fine
  // to write, and both end up as YYYY-MM-DD here.
  const date =
    data.date instanceof Date
      ? data.date.toISOString().slice(0, 10)
      : String(data.date).slice(0, 10);

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error(
      `content/articles/${file}: date must be YYYY-MM-DD — got ${JSON.stringify(data.date)}`
    );
  }

  return {
    slug: file.replace(/\.mdx?$/, ""),
    title: String(data.title),
    date,
    excerpt: String(data.excerpt),
    author: data.author ? String(data.author) : undefined,
    readingTime: readingTime(content),
    html: renderMarkdown(content),
  };
}

/**
 * `README.md` is the authoring guide and lives in the folder so GitHub shows
 * it to whoever browses in. A leading underscore marks a draft: `_next.md`
 * commits safely and does not publish until it is renamed.
 */
function isArticle(file: string) {
  return /\.mdx?$/.test(file) && file !== "README.md" && !file.startsWith("_");
}

let cache: Article[] | null = null;

/** Every article, newest first. */
export function allArticles(): Article[] {
  if (cache) return cache;
  if (!fs.existsSync(DIR)) return (cache = []);

  cache = fs
    .readdirSync(DIR)
    .filter(isArticle)
    .map(readArticle)
    .sort((a, b) => b.date.localeCompare(a.date));

  return cache;
}

export function getArticle(slug: string) {
  return allArticles().find((a) => a.slug === slug);
}
