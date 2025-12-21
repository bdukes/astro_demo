import { file } from "astro/loaders";
import { z, defineCollection } from "astro:content";
import type { CollectionEntry, InferEntrySchema } from "astro:content";
import { parse as parseCsv } from "csv-parse/sync";

import { transformOptionalNumber } from "./schemaHelper";

export const key = "tags";
export type Tag = CollectionEntry<typeof key>;
export type TagData = InferEntrySchema<typeof key>;

export const collection = defineCollection({
  loader: file("src/content/tags.csv", {
    parser: (text) => parseCsv(text, { columns: true, skipEmptyLines: true }),
  }),
  schema: z.object({
    legacyId: z.string().transform(transformOptionalNumber),
    slug: z.string(),
    name: z.string(),
  }),
});

export function url(tag: Tag) {
  return `/posts/tag/${tag.id}/`;
}
