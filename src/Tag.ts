import type { CollectionEntry, InferEntrySchema } from "astro:content";

export const key = "tags";
export type Tag = CollectionEntry<typeof key>;
export type TagData = InferEntrySchema<typeof key>;

export function url(tag: Tag) {
  return `/posts/tag/${tag.id}/`;
}
