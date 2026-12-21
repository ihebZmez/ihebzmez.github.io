/**
 * Build-time environment validation.
 *
 * Every value here is either public by nature (project ID, dataset) or
 * server-only (read token). Nothing secret is ever exposed to the browser:
 * all Sanity requests happen during `next build`.
 */

const DEFAULT_SITE_URL = "https://ihebzmez.github.io";
const DEFAULT_API_VERSION = "2025-02-19";

function readProjectId(): string | undefined {
  const value = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim();
  if (!value) return undefined;
  if (!/^[a-z0-9-]+$/.test(value)) {
    throw new Error(
      `Invalid NEXT_PUBLIC_SANITY_PROJECT_ID "${value}". It may only contain lowercase letters, numbers and dashes.`,
    );
  }
  return value;
}

function readDataset(): string {
  const value = process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || "production";
  if (!/^[a-z0-9_-]{1,64}$/.test(value)) {
    throw new Error(`Invalid NEXT_PUBLIC_SANITY_DATASET "${value}".`);
  }
  return value;
}

function readApiVersion(): string {
  const value =
    process.env.NEXT_PUBLIC_SANITY_API_VERSION?.trim() || DEFAULT_API_VERSION;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new Error(
      `Invalid NEXT_PUBLIC_SANITY_API_VERSION "${value}". Use the YYYY-MM-DD format.`,
    );
  }
  return value;
}

function readSiteUrl(): string {
  const value = (
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || DEFAULT_SITE_URL
  ).replace(/\/+$/, "");
  try {
    return new URL(value).toString().replace(/\/+$/, "");
  } catch {
    throw new Error(`Invalid NEXT_PUBLIC_SITE_URL "${value}".`);
  }
}

function readBasePath(): string {
  const value = process.env.NEXT_PUBLIC_BASE_PATH?.trim() || "";
  if (value && !/^\/[\w-]+(\/[\w-]+)*$/.test(value)) {
    throw new Error(
      `Invalid NEXT_PUBLIC_BASE_PATH "${value}". Use "" or a path such as "/portfolio".`,
    );
  }
  return value;
}

export const env = {
  projectId: readProjectId(),
  dataset: readDataset(),
  apiVersion: readApiVersion(),
  siteUrl: readSiteUrl(),
  basePath: readBasePath(),
  /** Optional, server-only. Only needed if the dataset is private. Never prefix with NEXT_PUBLIC_. */
  readToken: process.env.SANITY_API_READ_TOKEN?.trim() || undefined,
  /** When "true" (CI), a missing Sanity configuration fails the build instead of rendering empty content. */
  requireSanity: process.env.REQUIRE_SANITY === "true",
} as const;

export const isSanityConfigured = Boolean(env.projectId);

if (env.requireSanity && !isSanityConfigured) {
  throw new Error(
    "REQUIRE_SANITY is enabled but NEXT_PUBLIC_SANITY_PROJECT_ID is not set.",
  );
}
