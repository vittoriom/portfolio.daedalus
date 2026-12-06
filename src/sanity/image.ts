const SANITY_IMAGE_PREFIX = "https://cdn.sanity.io/images/";

export interface SanityImageOptions {
  width?: number;
  height?: number;
  quality?: number;
  fit?: "clip" | "crop" | "fill" | "fillmax" | "max" | "scale" | "min";
}

export function isSanityImageUrl(url: string | undefined | null): url is string {
  return Boolean(url && url.startsWith(SANITY_IMAGE_PREFIX));
}

/**
 * Appends Sanity Image Pipeline parameters (auto=format for WebP/AVIF, resize, quality)
 * to `cdn.sanity.io/images/...` URLs. Non-Sanity URLs are returned unchanged.
 */
export function optimizeSanityImage(
  url: string,
  options: SanityImageOptions = {}
): string {
  if (!isSanityImageUrl(url)) return url;

  const { width, height, quality = 78, fit = height ? "crop" : "max" } = options;

  try {
    const parsed = new URL(url);
    parsed.searchParams.set("auto", "format");
    parsed.searchParams.set("fit", fit);
    parsed.searchParams.set("q", String(quality));
    if (width) parsed.searchParams.set("w", String(width));
    if (height) parsed.searchParams.set("h", String(height));
    return parsed.toString();
  } catch {
    return url;
  }
}

/**
 * Generates a responsive `srcSet` string for Sanity-hosted images.
 * Returns `undefined` for non-Sanity URLs so `<img>` falls back cleanly to `src`.
 */
export function buildSanitySrcSet(
  url: string,
  widths: number[],
  quality = 78
): string | undefined {
  if (!isSanityImageUrl(url)) return undefined;

  return widths
    .map(
      (w) => `${optimizeSanityImage(url, { width: w, quality, fit: "max" })} ${w}w`
    )
    .join(", ");
}
