import * as Post from "@src/Post";
import * as Category from "@src/Category";
import * as Tag from "@src/Tag";
import * as Author from "@src/Author";

const collections = {
  [Post.key]: Post.collection,
  [Category.key]: Category.collection,
  [Tag.key]: Tag.collection,
  [Author.key]: Author.collection,
};

export { collections };
