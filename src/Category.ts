import type { CollectionEntry, InferEntrySchema } from "astro:content";

export const key = "categories";
export type Category = CollectionEntry<typeof key>;
export type CategoryData = InferEntrySchema<typeof key>;

export function url(category: Category) {
  return `/posts/category/${category.id}/`;
}
