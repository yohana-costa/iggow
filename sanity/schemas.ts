import { defineArrayMember, defineField, defineType } from "sanity";

/** A field with one value per language: { en, pt }. */
const localeString = defineType({
  name: "localeString",
  title: "Text (EN / PT)",
  type: "object",
  fields: [
    defineField({ name: "en", title: "English", type: "string" }),
    defineField({ name: "pt", title: "Português", type: "string" }),
  ],
});

const localeText = defineType({
  name: "localeText",
  title: "Paragraph (EN / PT)",
  type: "object",
  fields: [
    defineField({ name: "en", title: "English", type: "text", rows: 4 }),
    defineField({ name: "pt", title: "Português", type: "text", rows: 4 }),
  ],
});

const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title", maxLength: 64 },
      validation: (r) => r.required(),
    }),
    defineField({ name: "order", title: "Order on the site", type: "number", initialValue: 0 }),
    defineField({
      name: "categories",
      title: "Filter categories",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: {
        list: [
          { title: "Product", value: "product" },
          { title: "Brand", value: "brand" },
          { title: "Digital Experience", value: "digital" },
        ],
        layout: "grid",
      },
    }),
    defineField({
      name: "cover",
      title: "Cover (square, 1124 × 1122 recommended)",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
    }),
    defineField({ name: "tags", title: "Category tags (e.g. Product Design • Brand Identity)", type: "localeString" }),
    defineField({ name: "client", type: "string" }),
    defineField({ name: "role", title: "Role / Scope", type: "localeString" }),
    defineField({ name: "year", type: "string" }),
    defineField({ name: "challenge", title: "01 — The Challenge", type: "localeText" }),
    defineField({ name: "strategy", title: "02 — Strategy & Approach", type: "localeText" }),
    defineField({ name: "solution", title: "03 — The Solution", type: "localeText" }),
    defineField({
      name: "results",
      title: "04 — Impact / Results",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "value", title: "Value (e.g. 2.5x)", type: "string" }),
            defineField({ name: "label", type: "localeString" }),
          ],
          preview: { select: { title: "value", subtitle: "label.en" } },
        }),
      ],
    }),
  ],
  orderings: [{ title: "Site order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "tags.en", media: "cover" } },
});

const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "email", type: "string", initialValue: "hello@iggow.com" }),
    defineField({ name: "heroTitle", title: "Hero title", type: "localeString" }),
    defineField({ name: "heroSubtitle", title: "Hero subtitle", type: "localeText" }),
    defineField({ name: "aboutText", title: "About text", type: "localeText" }),
    defineField({
      name: "socials",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "label", type: "string" }),
            defineField({ name: "url", type: "url" }),
          ],
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});

export const schemaTypes = [localeString, localeText, project, siteSettings];
