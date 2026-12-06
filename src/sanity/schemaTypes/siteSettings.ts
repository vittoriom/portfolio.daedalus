import { defineArrayMember, defineField, defineType } from "sanity";
import { R2HeroVideoInput } from "../components/R2VideoInput";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Filmmaker Name",
      type: "string",
      initialValue: "Marco Monaco",
    }),
    defineField({
      name: "roleBadge",
      title: "Header Role Badge",
      type: "string",
      initialValue: "Director",
    }),
    defineField({
      name: "heroSubtitle",
      title: "Hero Subtitle",
      type: "string",
      initialValue: "Director · Storytelling, Narrative, Reels",
    }),
    defineField({
      name: "tagline",
      title: "Footer Tagline",
      type: "string",
      initialValue: "Independent filmmaker · Direction & cinematography",
    }),
    defineField({
      name: "heroVideoUrl",
      title: "Hero / Showreel Video (Cloudflare R2)",
      description:
        "Upload MP4/WebM directly to Cloudflare R2 (zero Sanity bandwidth) or paste a direct video URL.",
      type: "url",
      components: {
        input: R2HeroVideoInput,
      },
    }),
    defineField({
      name: "heroPoster",
      title: "Hero Poster Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "ogImage",
      title: "Social Share Thumbnail (OG Image)",
      description:
        "Image shown when sharing the site link on WhatsApp, iMessage, Instagram, etc. (1200×630 recommended). Defaults to Hero Poster Image if empty.",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "showreelLabel",
      title: "Showreel Modal Label",
      type: "string",
      initialValue: "SHOWREEL 2026 · MARCO MONACO",
    }),
    defineField({
      name: "statement",
      title: "Home Statement",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "disciplines",
      title: "Disciplines Line",
      type: "string",
      initialValue: "DIRECTION · CINEMATOGRAPHY · EDITING",
    }),
    defineField({
      name: "aboutHeroImage",
      title: "About Hero Image (2.39:1)",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "aboutSubtitle",
      title: "About Subtitle",
      type: "string",
      initialValue: "INDEPENDENT FILMMAKER",
    }),
    defineField({
      name: "biography",
      title: "Biography",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "equipment",
      title: "Equipment",
      description: "Camera bodies, lenses, lighting, audio gear",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "workflow",
      title: "Workflow",
      description: "Capture, editing, colour grading and delivery workflow",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "email",
      title: "Contact Email",
      type: "string",
    }),
    defineField({
      name: "socials",
      title: "Social Links",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "label", title: "Label", type: "string" }),
            defineField({ name: "href", title: "URL", type: "url" }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return { title: "Site Settings" };
    },
  },
});
