import { sanityClient } from 'sanity:client';
import { defineQuery } from 'groq';
import { createImageUrlBuilder } from '@sanity/image-url';
import { z } from 'zod';
import {
  postDetailSchema,
  postSummarySchema,
  type PostDetail,
  type PostSummary,
  type SanityImage,
} from './schemas';

const builder = createImageUrlBuilder(sanityClient);

export function urlFor(source: SanityImage) {
  return builder.image(source);
}

const POSTS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    publishedAt,
    excerpt,
    "isFeatured": coalesce(isFeatured, false),
    mainImage,
    "categories": coalesce(categories[]->{
      _id,
      title,
      "slug": slug.current
    }, [])
  }
`);

const POST_SLUGS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current)]{
    "slug": slug.current
  }
`);

const POST_BY_SLUG_QUERY = defineQuery(`
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    publishedAt,
    excerpt,
    "isFeatured": coalesce(isFeatured, false),
    mainImage,
    "categories": coalesce(categories[]->{
      _id,
      title,
      "slug": slug.current
    }, []),
    "body": coalesce(body, [])
  }
`);

export async function getAllPosts(): Promise<PostSummary[]> {
  const raw = await sanityClient.fetch(POSTS_QUERY);
  return z.array(postSummarySchema).parse(raw ?? []);
}

export async function getAllPostSlugs(): Promise<string[]> {
  const raw = await sanityClient.fetch(POST_SLUGS_QUERY);
  return z
    .array(z.object({ slug: z.string() }))
    .parse(raw ?? [])
    .map((item) => item.slug);
}

export async function getPostBySlug(slug: string): Promise<PostDetail | null> {
  const raw = await sanityClient.fetch(POST_BY_SLUG_QUERY, { slug });
  if (!raw) return null;
  return postDetailSchema.parse(raw);
}
