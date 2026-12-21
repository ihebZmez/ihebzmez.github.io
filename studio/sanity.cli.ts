import { defineCliConfig } from "sanity/cli";

const projectId = process.env.SANITY_STUDIO_PROJECT_ID;
const dataset = process.env.SANITY_STUDIO_DATASET || "production";

export default defineCliConfig({
  api: { projectId, dataset },
  /**
   * Hostname used by `sanity deploy` → https://<studioHost>.sanity.studio
   * Override with SANITY_STUDIO_HOSTNAME if the name is already taken.
   */
  studioHost: process.env.SANITY_STUDIO_HOSTNAME || "ihebzmez",
  deployment: {
    autoUpdates: true,
    appId: "q7kow88yqtj04n7ljbr5surq",
  },
  schemaExtraction: {
    path: "./schema.json",
  },
  /**
   * TypeGen reads the frontend GROQ queries and writes types into the web app,
   * so the Next.js project never needs the Studio installed.
   */
  typegen: {
    path: "../web/lib/sanity/queries.ts",
    schema: "./schema.json",
    generates: "../web/types/sanity.types.ts",
    overloadClientMethods: true,
  },
});
