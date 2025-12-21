import { glob, file } from "astro/loaders";
import { z, defineCollection, reference } from "astro:content";
import { parse as parseCsv } from "csv-parse/sync";
import { transformOptionalNumber } from "./schemaHelper";

const posts = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    description: z.string().optional(),
    legacyId: z.number().optional(),
    category: reference("categories").optional(),
    pubDate: z.date(),
    authors: z
      .array(reference("authors"))
      .or(reference("authors"))
      .transform((authors) => (Array.isArray(authors) ? authors : [authors])),
    tags: z.array(reference("tags")),
    cta: z
      .object({
        title: z.string(),
        subtitle: z.string(),
      })
      .optional(),
  }),
});

const categories = defineCollection({
  loader: file("src/content/categories.json"),
  schema: z.object({
    legacyId: z.number().optional(),
    slug: z.string(),
    name: z.string(),
  }),
});

const tags = defineCollection({
  loader: file("src/content/tags.csv", {
    parser: (text) => parseCsv(text, { columns: true, skipEmptyLines: true }),
  }),
  schema: z.object({
    legacyId: z.string().transform(transformOptionalNumber),
    slug: z.string(),
    name: z.string(),
  }),
});

const authors = defineCollection({
  loader: file("src/content/authors.csv", {
    parser: (text) => parseCsv(text, { columns: true, skipEmptyLines: true }),
  }),
  schema: z.object({
    legacyId: z.string().transform(transformOptionalNumber),
    slug: z.string(),
    name: z.string(),
  }),
});

export const collections = {
  posts,
  categories,
  tags,
  authors,
};
