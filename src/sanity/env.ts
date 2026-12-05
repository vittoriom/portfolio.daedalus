export const sanityApiVersion = "2025-05-01";
export const sanityDataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const sanityProjectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";

export const isSanityConfigured = Boolean(
  sanityProjectId && /^[a-z0-9-]+$/i.test(sanityProjectId)
);
