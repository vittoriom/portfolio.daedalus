#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { createClient } from "next-sanity";

// Load .env.local if present
const envPath = path.join(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) process.env[key] = val;
  }
}

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !token) {
  console.error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_WRITE_TOKEN in .env.local"
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2025-05-01",
  token,
  useCdn: false,
});

// Parse FILMS array from src/data/films.ts
const filmsSrc = fs.readFileSync(
  path.join(process.cwd(), "src/data/films.ts"),
  "utf8"
);
const match = filmsSrc.match(/export const FILMS: Film\[\] = (\[[\s\S]*?\n\]);/);
if (!match) {
  console.error("Could not parse FILMS array from src/data/films.ts");
  process.exit(1);
}
const films = JSON.parse(match[1]);

console.log(`Seeding ${films.length} films into Sanity (${projectId}/${dataset})...`);

for (const film of films) {
  const doc = {
    _id: `film-${film.slug}`,
    _type: "film",
    title: film.title,
    slug: { _type: "slug", current: film.slug },
    order: film.order,
    featured: film.featured,
    category: film.category,
    client: film.client,
    agency: film.agency,
    year: film.year,
    role: film.role,
    runtime: film.runtime,
    aspect: film.aspect,
    logline: film.logline,
    videoUrl: film.videoUrl || undefined,
    posterUrl: film.poster || undefined,
    previewClipUrl: film.previewClip || undefined,
    credits: (film.credits || []).map((c, idx) => ({
      _key: `credit-${idx}`,
      role: c.role,
      name: c.name,
    })),
    stills: (film.stills || []).map((s, idx) => ({
      _key: `still-${idx}`,
      imageUrl: s.src,
      frame: s.frame,
      alt: s.alt,
    })),
  };

  await client.createOrReplace(doc);
  console.log(`  ✓ ${film.title}`);
}

// Seed singleton Site Settings
await client.createOrReplace({
  _id: "siteSettings",
  _type: "siteSettings",
  name: "Marco Monaco",
  roleBadge: "Director",
  heroSubtitle: "Director · Storytelling, Narrative, Reels",
  tagline: "Independent filmmaker · Direction & cinematography",
  heroVideoUrl:
    "https://framerusercontent.com/assets/ZJhtuozQ4e5Obs6jtC7C2FvUa3s.mp4",
  showreelLabel: "SHOWREEL 2026 · MARCO MONACO",
  statement:
    "Independent filmmaker working across narrative, documentary and music. Stories told through light, place and the people in between.",
  disciplines: "DIRECTION · CINEMATOGRAPHY · EDITING",
  aboutSubtitle: "INDEPENDENT FILMMAKER",
  biography:
    "Marco Monaco is an independent filmmaker working across direction and cinematography. His practice brings together narrative film, documentary and music-led projects, with an interest in people and the places they inhabit.",
  equipment:
    "A project-led approach to camera, lenses and lighting. Camera packages are selected for each story, with a consistent workflow from capture through edit and colour. Replace this note with your camera bodies, favourite lenses and post-production setup.",
  email: "hello@marcomonaco.example",
  socials: [
    { _key: "s1", label: "Vimeo", href: "https://vimeo.com" },
    {
      _key: "s2",
      label: "Instagram",
      href: "https://www.instagram.com/marcomonaco",
    },
    { _key: "s3", label: "IMDb", href: "https://www.imdb.com" },
    {
      _key: "s4",
      label: "Letterboxd",
      href: "https://letterboxd.com/milavarga",
    },
  ],
});

console.log("  ✓ Site Settings");
console.log("Done! Open /studio to manage all films and settings.");
