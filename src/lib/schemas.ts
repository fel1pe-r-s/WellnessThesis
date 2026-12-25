import { z } from 'zod';

export const sanityImageSchema = z
  .object({
    _type: z.literal('image').optional(),
    asset: z
      .object({
        _ref: z.string(),
        _type: z.literal('reference').optional(),
      })
      .passthrough(),
    hotspot: z
      .object({
        x: z.number(),
        y: z.number(),
        height: z.number(),
        width: z.number(),
      })
      .optional(),
    crop: z
      .object({
        top: z.number(),
        bottom: z.number(),
        left: z.number(),
        right: z.number(),
      })
      .optional(),
    alt: z.string().nullish(),
    caption: z.string().nullish(),
  })
  .passthrough();

export const categorySchema = z.object({
  _id: z.string(),
  title: z.string(),
  slug: z.string(),
});

export const productCalloutBlockSchema = z.object({
  _type: z.literal('productCallout'),
  _key: z.string().optional(),
  name: z.string(),
  url: z.string().url(),
  image: sanityImageSchema.nullish(),
  description: z.string().nullish(),
  price: z.string().nullish(),
});

export const videoEmbedBlockSchema = z.object({
  _type: z.literal('videoEmbed'),
  _key: z.string().optional(),
  url: z.string(),
  caption: z.string().nullish(),
});

const genericBlockSchema = z.record(z.string(), z.unknown());

export const postSummarySchema = z.object({
  _id: z.string(),
  title: z.string(),
  slug: z.string(),
  publishedAt: z.string().nullish(),
  excerpt: z.string().nullish(),
  isFeatured: z.boolean().default(false),
  mainImage: sanityImageSchema.nullish(),
  categories: z.array(categorySchema).default([]),
});

export const postDetailSchema = postSummarySchema.extend({
  body: z
    .array(
      z.union([
        productCalloutBlockSchema,
        videoEmbedBlockSchema,
        genericBlockSchema,
      ]),
    )
    .default([]),
});

export type SanityImage = z.infer<typeof sanityImageSchema>;
export type Category = z.infer<typeof categorySchema>;
export type ProductCalloutBlock = z.infer<typeof productCalloutBlockSchema>;
export type VideoEmbedBlock = z.infer<typeof videoEmbedBlockSchema>;
export type PostSummary = z.infer<typeof postSummarySchema>;
export type PostDetail = z.infer<typeof postDetailSchema>;
