import type { CollectionEntry, InferEntrySchema } from "astro:content";

export const key = "authors";
export type Author = CollectionEntry<typeof key>;
export type AuthorData = InferEntrySchema<typeof key>;

export function url(author: Author) {
  return `/posts/author/${author.id}/`;
}
