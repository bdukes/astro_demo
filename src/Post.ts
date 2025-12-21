import { glob } from "astro/loaders";
import { z, defineCollection, reference, getCollection } from "astro:content";
import type { CollectionEntry, InferEntrySchema } from "astro:content";
import * as Category from "@src/Category";
import * as Author from "@src/Author";
import * as Tag from "@src/Tag";

export const key = "posts";
export type Post = CollectionEntry<typeof key>;
export type PostData = InferEntrySchema<typeof key>;

export const collection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    description: z.string().optional(),
    legacyId: z.number().optional(),
    category: reference(Category.key).optional(),
    pubDate: z.date(),
    authors: z
      .array(reference(Author.key))
      .or(reference(Author.key))
      .transform((authors) => (Array.isArray(authors) ? authors : [authors])),
    tags: z.array(reference(Tag.key)),
    cta: z
      .object({
        title: z.string(),
        subtitle: z.string(),
      })
      .optional(),
  }),
});

export function url(post: Post) {
  return `/posts/${slug(post)}/`;
}
export function slug(post: Post) {
  return post.id.replace("legacy/", "");
}

async function getPosts(filter?: (post: Post) => boolean) {
  const now = new Date();
  const posts = await getCollection(
    key,
    (post) => post.data.pubDate <= now && (!filter || filter(post)),
  );
  return posts.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
}
export async function getAllPosts() {
  return getPosts();
}
export async function getLegacyPosts() {
  return getPosts((post) => post.data.legacyId !== undefined);
}
export async function getPostsByTag(tag: Tag.Tag) {
  return getPosts((post) => post.data.tags.some((t) => t.id === tag.id));
}
export async function getPostsByCategory(category: Category.Category) {
  return getPosts((post) => post.data.category?.id == category.id);
}
export async function getPostsByAuthor(author: Author.Author) {
  return getPosts((post) => post.data.authors.some((a) => a.id == author.id));
}
export async function getPostsBySlug(slugs: Set<string>) {
  return getPosts((post) => slugs.has(slug(post)));
}
export async function getLatestPosts(count = 3) {
  const posts = await getAllPosts();
  return posts.slice(0, count);
}
