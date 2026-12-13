"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./sanity/schemas";
import { sanityDataset, sanityProjectId } from "./lib/sanity";

export default defineConfig({
  name: "iggow",
  title: "IGGOW",
  basePath: "/studio",
  projectId: sanityProjectId,
  dataset: sanityDataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            S.listItem()
              .title("Site settings")
              .id("siteSettings")
              .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
            S.documentTypeListItem("project").title("Projects"),
          ]),
    }),
  ],
});
