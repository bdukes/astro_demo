import { file } from "astro/loaders";
import { z, defineCollection } from "astro:content";
import type { CollectionEntry, InferEntrySchema } from "astro:content";

export const key = "categories";
export type Category = CollectionEntry<typeof key>;
export type CategoryData = InferEntrySchema<typeof key>;

export const collection = defineCollection({
  loader: file("src/content/categories.json"),
  schema: z.object({
    legacyId: z.number().optional(),
    slug: z.string(),
    name: z.string(),
  }),
});

export function url(category: Category) {
  return `/posts/category/${category.id}/`;
}
