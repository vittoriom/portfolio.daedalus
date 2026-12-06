import { FILMS, type AspectRatio, type Film, type FilmCategory } from "@/data/films";
import { SITE } from "@/data/site";
import { sanityClient } from "./client";
import { optimizeSanityImage } from "./image";

export interface SiteData {
  name: string;
  roleBadge: string;
  heroSubtitle: string;
  tagline: string;
  heroVideo: string;
  heroPoster: string;
  ogImage: string;
  showreelVideo: string;
  showreelLabel: string;
  statement: string;
  disciplines: string;
  about: {
    heroImage: string;
    subtitle: string;
    biography: string;
    equipment: string;
    workflow: string;
  };
  contact: {
    email: string;
  };
  socials: { label: string; href: string }[];
  footerSocials: { label: string; href: string }[];
  copyright: string;
}

interface RawSanityFilm {
  slug?: string;
  title?: string;
  client?: string;
  agency?: string;
  category?: string;
  year?: number;
  role?: string;
  runtime?: string;
  aspect?: string;
  logline?: string;
  videoUrl?: string;
  previewClipAssetUrl?: string;
  previewClipUrl?: string;
  posterAssetUrl?: string;
  posterUrl?: string;
  featured?: boolean;
  order?: number;
  credits?: { role?: string; name?: string }[];
  stills?: {
    imageAssetUrl?: string;
    imageUrl?: string;
    frame?: string;
    alt?: string;
  }[];
}

const FILMS_QUERY = `*[_type == "film"] | order(order asc, year desc) {
  "slug": slug.current,
  title,
  client,
  agency,
  category,
  year,
  role,
  runtime,
  aspect,
  logline,
  videoUrl,
  "previewClipAssetUrl": previewClip.asset->url,
  previewClipUrl,
  "posterAssetUrl": poster.asset->url,
  posterUrl,
  featured,
  order,
  credits[]{ role, name },
  stills[]{
    "imageAssetUrl": image.asset->url,
    imageUrl,
    frame,
    alt
  }
}`;

const SITE_SETTINGS_QUERY = `*[_type == "siteSettings" && _id == "siteSettings"][0] {
  name,
  roleBadge,
  heroSubtitle,
  tagline,
  "heroVideoAssetUrl": heroVideo.asset->url,
  heroVideoUrl,
  "heroPosterAssetUrl": heroPoster.asset->url,
  "ogImageAssetUrl": ogImage.asset->url,
  showreelLabel,
  statement,
  disciplines,
  "aboutHeroImageAssetUrl": aboutHeroImage.asset->url,
  aboutSubtitle,
  biography,
  equipment,
  workflow,
  email,
  socials[]{ label, href }
}`;

function mapSanityFilm(raw: RawSanityFilm, idx: number): Film {
  return {
    slug: raw.slug || `film-${idx}`,
    title: raw.title || "Untitled",
    client: raw.client || "",
    agency: raw.agency || "",
    category: (raw.category as FilmCategory) || "Narrative",
    year: raw.year || new Date().getFullYear(),
    role: raw.role || "Director",
    runtime: raw.runtime || "",
    aspect: (raw.aspect as AspectRatio) || "16:9",
    logline: raw.logline || "",
    videoUrl: raw.videoUrl || "",
    previewClip: raw.previewClipAssetUrl || raw.previewClipUrl || "",
    poster: raw.posterAssetUrl || raw.posterUrl || "",
    posterAlt: raw.title || "Film poster",
    featured: Boolean(raw.featured),
    order: typeof raw.order === "number" ? raw.order : idx + 1,
    credits: (raw.credits || [])
      .filter((c) => c.role || c.name)
      .map((c) => ({ role: c.role || "", name: c.name || "" })),
    stills: (raw.stills || [])
      .map((s, i) => ({
        src: s.imageAssetUrl || s.imageUrl || "",
        alt: s.alt || `${raw.title || "Film"} still ${i + 1}`,
        frame: s.frame || `FR. ${String((i + 1) * 142).padStart(4, "0")}`,
      }))
      .filter((s) => Boolean(s.src)),
  };
}

export async function getFilms(): Promise<Film[]> {
  if (!sanityClient) return FILMS;
  try {
    const docs = await sanityClient.fetch<RawSanityFilm[]>(
      FILMS_QUERY,
      {},
      { next: { revalidate: 3600, tags: ["films"] } }
    );
    if (!docs || docs.length === 0) return FILMS;
    return docs.map(mapSanityFilm);
  } catch {
    return FILMS;
  }
}

export async function getFilm(slug: string): Promise<Film | undefined> {
  const films = await getFilms();
  return films.find((f) => f.slug === slug);
}

export function getNextFilmFromList(
  slug: string,
  films: Film[]
): Film {
  const idx = films.findIndex((f) => f.slug === slug);
  if (idx === -1) return films[0];
  return films[(idx + 1) % films.length];
}

export async function getSiteSettings(): Promise<SiteData> {
  const fallback: SiteData = {
    name: SITE.name,
    roleBadge: SITE.roleBadge,
    heroSubtitle: SITE.heroSubtitle,
    tagline: SITE.tagline,
    heroVideo: SITE.heroVideo,
    heroPoster: SITE.heroPoster,
    ogImage: SITE.ogImage,
    showreelVideo: SITE.showreelVideo,
    showreelLabel: SITE.showreelLabel,
    statement: SITE.statement,
    disciplines: SITE.disciplines,
    about: { ...SITE.about },
    contact: { ...SITE.contact },
    socials: [...SITE.socials],
    footerSocials: [...SITE.footerSocials],
    copyright: SITE.copyright,
  };

  if (!sanityClient) return fallback;

  try {
    const doc = await sanityClient.fetch<Record<string, unknown> | null>(
      SITE_SETTINGS_QUERY,
      {},
      { next: { revalidate: 3600, tags: ["siteSettings"] } }
    );
    if (!doc) return fallback;

    const socials =
      Array.isArray(doc.socials) && doc.socials.length > 0
        ? (doc.socials as { label: string; href: string }[])
        : fallback.socials;

    const heroVideo =
      (doc.heroVideoAssetUrl as string) ||
      (doc.heroVideoUrl as string) ||
      fallback.heroVideo;

    const heroPoster = optimizeSanityImage(
      (doc.heroPosterAssetUrl as string) || fallback.heroPoster,
      { width: 1920, quality: 78 }
    );
    const ogImage = optimizeSanityImage(
      (doc.ogImageAssetUrl as string) ||
        (doc.heroPosterAssetUrl as string) ||
        fallback.ogImage,
      { width: 1200, height: 630, fit: "crop", quality: 80 }
    );

    return {
      name: (doc.name as string) || fallback.name,
      roleBadge: (doc.roleBadge as string) || fallback.roleBadge,
      heroSubtitle: (doc.heroSubtitle as string) || fallback.heroSubtitle,
      tagline: (doc.tagline as string) || fallback.tagline,
      heroVideo,
      heroPoster,
      ogImage,
      showreelVideo: heroVideo,
      showreelLabel: (doc.showreelLabel as string) || fallback.showreelLabel,
      statement: (doc.statement as string) || fallback.statement,
      disciplines: (doc.disciplines as string) || fallback.disciplines,
      about: {
        heroImage:
          (doc.aboutHeroImageAssetUrl as string) || fallback.about.heroImage,
        subtitle: (doc.aboutSubtitle as string) || fallback.about.subtitle,
        biography: (doc.biography as string) || fallback.about.biography,
        equipment: (doc.equipment as string) || fallback.about.equipment,
        workflow: (doc.workflow as string) || fallback.about.workflow,
      },
      contact: {
        email: (doc.email as string) || fallback.contact.email,
      },
      socials,
      footerSocials: socials.slice(0, 3).map((s) => ({
        label: `${s.label.toUpperCase()} ↗`,
        href: s.href,
      })),
      copyright: fallback.copyright,
    };
  } catch {
    return fallback;
  }
}
