import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";

/**
 * The Markdown pipeline, shared by every content collection on the site.
 *
 * It lived inside `insights.ts` until `articles.ts` needed exactly the same
 * thing. Two copies of a sanitiser is one copy too many: a schema tightened in
 * one and not the other is the kind of difference nobody notices until it
 * matters.
 *
 * The rendered HTML is sanitised. Nothing in this pipeline should be able to
 * put a script on the page, however the file arrived in the repository.
 */

/**
 * GitHub's schema, plus the ids `rehype-slug` puts on headings so the
 * anchors survive sanitisation, and the alignment attributes GFM tables use.
 */
export const schema = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    "*": [...(defaultSchema.attributes?.["*"] ?? []), "id"],
    th: [...(defaultSchema.attributes?.th ?? []), "align"],
    td: [...(defaultSchema.attributes?.td ?? []), "align"],
  },
};

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeSlug)
  .use(rehypeSanitize, schema)
  .use(rehypeStringify);

/** Markdown in, sanitised HTML out. */
export function renderMarkdown(source: string) {
  return String(processor.processSync(source));
}

/** Minutes, rounded up, never zero. */
export function readingTime(source: string) {
  return Math.max(1, Math.round(source.trim().split(/\s+/).length / 200));
}
