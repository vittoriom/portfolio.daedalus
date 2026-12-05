import { defineArrayMember, defineField, defineType } from "sanity";

export const filmType = defineType({
  name: "film",
  title: "Film",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "order",
      title: "Display Order",
      description: "Lower numbers appear first (e.g. 1, 2, 3...)",
      type: "number",
      initialValue: 10,
    }),
    defineField({
      name: "featured",
      title: "Featured on Home",
      description: "Show in Selected Work on the homepage (top 6 featured films)",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Commercial", value: "Commercial" },
          { title: "Music video", value: "Music video" },
          { title: "Narrative", value: "Narrative" },
          { title: "Documentary", value: "Documentary" },
          { title: "Film", value: "Film" },
          { title: "TV", value: "TV" },
          { title: "Theatre", value: "Theatre" },
          { title: "Branded", value: "Branded" },
        ],
      },
      initialValue: "Narrative",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "client",
      title: "Client",
      type: "string",
    }),
    defineField({
      name: "agency",
      title: "Agency",
      type: "string",
    }),
    defineField({
      name: "year",
      title: "Year",
      type: "number",
      initialValue: new Date().getFullYear(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      initialValue: "Director",
    }),
    defineField({
      name: "runtime",
      title: "Runtime",
      description: "e.g. 2:16, 0:45, 14 min",
      type: "string",
    }),
    defineField({
      name: "aspect",
      title: "Aspect Ratio",
      type: "string",
      options: {
        list: [
          { title: "2.39:1 (Scope)", value: "2.39:1" },
          { title: "16:9 (Widescreen)", value: "16:9" },
          { title: "4:3 (Academy)", value: "4:3" },
          { title: "1:1 (Square)", value: "1:1" },
          { title: "9:16 (Vertical)", value: "9:16" },
        ],
      },
      initialValue: "16:9",
    }),
    defineField({
      name: "logline",
      title: "Logline / Synopsis",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "videoUrl",
      title: "Full Video URL (Vimeo)",
      description: "Paste the Vimeo link, e.g. https://vimeo.com/1252897424",
      type: "url",
    }),
    defineField({
      name: "poster",
      title: "Poster Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "posterUrl",
      title: "Poster Image URL (optional fallback)",
      description: "Used only if no Poster Image is uploaded above",
      type: "url",
    }),
    defineField({
      name: "previewClip",
      title: "Hover Preview Clip (MP4 / WebM)",
      description: "Short muted looping clip played on hover",
      type: "file",
      options: { accept: "video/mp4,video/webm" },
    }),
    defineField({
      name: "previewClipUrl",
      title: "Hover Preview URL (optional fallback)",
      description: "Used only if no Preview Clip file is uploaded above",
      type: "url",
    }),
    defineField({
      name: "stills",
      title: "Stills",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "image",
              title: "Image",
              type: "image",
              options: { hotspot: true },
            }),
            defineField({
              name: "imageUrl",
              title: "Image URL (fallback)",
              type: "url",
            }),
            defineField({
              name: "frame",
              title: "Frame Label",
              description: "e.g. FR. 0142",
              type: "string",
            }),
            defineField({
              name: "alt",
              title: "Alt Text",
              type: "string",
            }),
          ],
          preview: {
            select: {
              title: "frame",
              subtitle: "alt",
              media: "image",
            },
          },
        }),
      ],
    }),
    defineField({
      name: "credits",
      title: "Credits",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "role",
              title: "Role",
              type: "string",
            }),
            defineField({
              name: "name",
              title: "Name",
              type: "string",
            }),
          ],
          preview: {
            select: {
              title: "name",
              subtitle: "role",
            },
          },
        }),
      ],
    }),
  ],
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [
        { field: "order", direction: "asc" },
        { field: "year", direction: "desc" },
      ],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category",
      year: "year",
      media: "poster",
    },
    prepare({ title, subtitle, year, media }) {
      return {
        title,
        subtitle: [subtitle, year].filter(Boolean).join(" · "),
        media,
      };
    },
  },
});
