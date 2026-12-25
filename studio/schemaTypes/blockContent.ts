import { defineArrayMember, defineField, defineType } from 'sanity';

const YOUTUBE_URL_REGEX =
  /^https?:\/\/(?:(?:www\.|m\.)?youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})(?:[?&#/].*)?$/;

export const blockContent = defineType({
  name: 'blockContent',
  title: 'Block Content',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Normal', value: 'normal' },
        { title: 'H2', value: 'h2' },
        { title: 'H3', value: 'h3' },
        { title: 'Quote', value: 'blockquote' },
      ],
      marks: {
        decorators: [
          { title: 'Strong', value: 'strong' },
          { title: 'Emphasis', value: 'em' },
        ],
        annotations: [
          {
            name: 'link',
            type: 'object',
            title: 'Link',
            fields: [
              defineField({
                name: 'href',
                type: 'url',
                title: 'URL',
                validation: (rule) =>
                  rule.uri({ scheme: ['http', 'https', 'mailto'] }),
              }),
            ],
          },
        ],
      },
    }),
    defineArrayMember({
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({ name: 'alt', type: 'string', title: 'Alt text' }),
        defineField({ name: 'caption', type: 'string', title: 'Caption' }),
      ],
    }),
    // Embedded affiliate product callout inside post body
    defineArrayMember({
      name: 'productCallout',
      title: 'Product Callout',
      type: 'object',
      fields: [
        defineField({
          name: 'name',
          type: 'string',
          title: 'Product name',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'url',
          type: 'url',
          title: 'Affiliate URL',
          validation: (rule) => rule.required().uri({ scheme: ['http', 'https'] }),
        }),
        defineField({
          name: 'image',
          type: 'image',
          title: 'Product image',
          options: { hotspot: true },
          fields: [
            defineField({ name: 'alt', type: 'string', title: 'Alt text' }),
          ],
        }),
        defineField({
          name: 'description',
          type: 'text',
          title: 'Short description',
          rows: 3,
        }),
        defineField({
          name: 'price',
          type: 'string',
          title: 'Price (optional)',
        }),
      ],
      preview: {
        select: { title: 'name', media: 'image' },
      },
    }),
    defineArrayMember({
      name: 'videoEmbed',
      title: 'YouTube Video Embed',
      type: 'object',
      fields: [
        defineField({
          name: 'url',
          title: 'YouTube URL',
          type: 'string',
          description:
            'Accepts youtube.com/watch?v=, youtu.be/, and youtube.com/shorts/ URLs.',
          validation: (rule) =>
            rule
              .required()
              .regex(YOUTUBE_URL_REGEX, { name: 'YouTube URL' })
              .error(
                'Enter a valid YouTube URL (youtube.com/watch?v=, youtu.be/, or youtube.com/shorts/).',
              ),
        }),
        defineField({
          name: 'caption',
          title: 'Caption (optional)',
          type: 'string',
        }),
      ],
      preview: {
        select: { title: 'caption', subtitle: 'url' },
        prepare({ title, subtitle }) {
          return {
            title: title || 'YouTube Video',
            subtitle: subtitle || '',
          };
        },
      },
    }),
  ],
});
