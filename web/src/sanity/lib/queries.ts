import { defineQuery } from "next-sanity";

export const ARTICLES_QUERY = defineQuery(`
  *[_type == "article" && defined(slug.current)]
  | order(publishedAt desc) {
    _id,
    _type,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    image,
    "author": author->{ name, "slug": slug.current, image },
    "categories": categories[]->{ _id, title, "slug": slug.current }
  }
`);

export const ARTICLE_QUERY = defineQuery(`
  *[_type == "article" && slug.current == $slug][0]{
    _id,
    _type,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    image,
    body,
    "author": author->{ name, "slug": slug.current, image, bio },
    "categories": categories[]->{ _id, title, "slug": slug.current }
  }
`);

export const ARTICLE_SLUGS_QUERY = defineQuery(`
  *[_type == "article" && defined(slug.current)]{
    "slug": slug.current
  }
`);
