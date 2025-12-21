import { file } from "astro/loaders";
import { z, defineCollection } from "astro:content";
import type { CollectionEntry, InferEntrySchema } from "astro:content";
import { parse as parseCsv } from "csv-parse/sync";

import { transformOptionalNumber } from "./schemaHelper";

export const key = "authors";
export type Author = CollectionEntry<typeof key>;
export type AuthorData = InferEntrySchema<typeof key>;

export const collection = defineCollection({
  loader: file("src/content/authors.csv", {
    parser: (text) => parseCsv(text, { columns: true, skipEmptyLines: true }),
  }),
  schema: z.object({
    legacyId: z.string().transform(transformOptionalNumber),
    slug: z.string(),
    name: z.string(),
  }),
});

export function url(author: Author) {
  return `/posts/author/${author.id}/`;
}
