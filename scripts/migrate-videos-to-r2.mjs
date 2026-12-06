#!/usr/bin/env node
/**
 * One-time migration script: downloads existing Sanity-hosted video assets
 * (siteSettings.heroVideo + film.previewClip), optionally compresses them
 * with ffmpeg if installed, uploads them to Cloudflare R2, and updates the
 * Sanity documents to use heroVideoUrl / previewClipUrl.
 *
 * Usage:
 *   npm run migrate:r2
 *   npm run migrate:r2 -- --dry-run
 *   npm run migrate:r2 -- --no-compress
 *   npm run migrate:r2 -- --keep-sanity-files
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { createClient } from "@sanity/client";

const args = new Set(process.argv.slice(2));
const DRY_RUN = args.has("--dry-run");
const NO_COMPRESS = args.has("--no-compress");
const KEEP_SANITY_FILES = args.has("--keep-sanity-files");

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) continue;
    const idx = trimmed.indexOf("=");
    const key = trimmed.slice(0, idx).trim();
    const val = trimmed
      .slice(idx + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
    if (!process.env[key]) process.env[key] = val;
  }
}

function hasFfmpeg() {
  try {
    execFileSync("ffmpeg", ["-version"], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

function sanitizeFilename(name) {
  const base = (name || "video.mp4").split(/[/\\]/).pop() || "video.mp4";
  const withoutExt = base.replace(/\.[^.]+$/, "");
  const cleaned = withoutExt
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return `${cleaned || "video"}.mp4`;
}

function mb(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function compressVideo(inputPath, outputPath, kind) {
  const vf =
    kind === "hero"
      ? "scale='min(1920,iw)':-2"
      : "scale='min(1280,iw)':-2";
  const crf = kind === "hero" ? "24" : "26";
  const audioArgs =
    kind === "hero" ? ["-c:a", "aac", "-b:a", "128k"] : ["-an"];

  execFileSync(
    "ffmpeg",
    [
      "-y",
      "-i",
      inputPath,
      "-vf",
      vf,
      "-c:v",
      "libx264",
      "-preset",
      "medium",
      "-crf",
      crf,
      "-pix_fmt",
      "yuv420p",
      ...audioArgs,
      "-movflags",
      "+faststart",
      outputPath,
    ],
    { stdio: "inherit" }
  );
}

async function main() {
  loadEnvLocal();

  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
  const token = process.env.SANITY_API_WRITE_TOKEN;

  const r2AccountId = process.env.R2_ACCOUNT_ID;
  const r2AccessKeyId = process.env.R2_ACCESS_KEY_ID;
  const r2SecretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
  const r2Bucket = process.env.R2_BUCKET_NAME;
  const r2PublicUrl = process.env.R2_PUBLIC_URL?.replace(/\/+$/, "");

  if (!projectId) throw new Error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID");
  if (!DRY_RUN && !token) throw new Error("Missing SANITY_API_WRITE_TOKEN");
  if (
    !DRY_RUN &&
    (!r2AccountId || !r2AccessKeyId || !r2SecretAccessKey || !r2Bucket || !r2PublicUrl)
  ) {
    throw new Error(
      "Missing R2 env vars (R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME, R2_PUBLIC_URL)"
    );
  }

  const sanity = createClient({
    projectId,
    dataset,
    apiVersion: "2025-05-01",
    token,
    useCdn: false,
  });

  const s3 = DRY_RUN
    ? null
    : new S3Client({
        region: "auto",
        endpoint: `https://${r2AccountId}.r2.cloudflarestorage.com`,
        credentials: {
          accessKeyId: r2AccessKeyId,
          secretAccessKey: r2SecretAccessKey,
        },
      });

  const canCompress = !NO_COMPRESS && hasFfmpeg();
  console.log(
    `Migration mode: ${DRY_RUN ? "DRY RUN" : "LIVE"} | ffmpeg compression: ${
      canCompress ? "ENABLED" : "DISABLED"
    }`
  );

  const data = await sanity.fetch(`{
    "site": *[_type == "siteSettings" && _id == "siteSettings"][0]{
      _id,
      "asset": heroVideo.asset->{ _id, url, originalFilename, size }
    },
    "films": *[_type == "film" && defined(previewClip.asset)]{
      _id,
      title,
      "asset": previewClip.asset->{ _id, url, originalFilename, size }
    }
  }`);

  const jobs = [];
  if (data.site?.asset?.url) {
    jobs.push({
      docId: data.site._id,
      label: "Site Settings · Hero Video",
      kind: "hero",
      folder: "hero",
      urlField: "heroVideoUrl",
      legacyField: "heroVideo",
      asset: data.site.asset,
    });
  }
  for (const film of data.films || []) {
    if (film.asset?.url) {
      jobs.push({
        docId: film._id,
        label: `Film · ${film.title}`,
        kind: "preview",
        folder: "previews",
        urlField: "previewClipUrl",
        legacyField: "previewClip",
        asset: film.asset,
      });
    }
  }

  if (jobs.length === 0) {
    console.log("No Sanity-hosted video assets found. Nothing to migrate.");
    return;
  }

  console.log(`Found ${jobs.length} video(s) to migrate:\n`);
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "r2-migrate-"));

  try {
    for (const job of jobs) {
      const safeName = sanitizeFilename(job.asset.originalFilename);
      const key = `videos/${job.folder}/${Date.now()}-${safeName}`;
      const publicUrl = `${r2PublicUrl || "https://<R2_PUBLIC_URL>"}/${key}`;

      console.log(
        `→ ${job.label}: ${job.asset.originalFilename} (${mb(job.asset.size)})`
      );
      if (DRY_RUN) {
        console.log(`  [dry-run] Would upload to ${publicUrl}\n`);
        continue;
      }

      const rawPath = path.join(tmpDir, `raw-${safeName}`);
      const finalPath = path.join(tmpDir, `opt-${safeName}`);

      const res = await fetch(job.asset.url);
      if (!res.ok) throw new Error(`Failed to download ${job.asset.url}`);
      fs.writeFileSync(rawPath, Buffer.from(await res.arrayBuffer()));

      let uploadPath = rawPath;
      if (canCompress) {
        compressVideo(rawPath, finalPath, job.kind);
        const origSize = fs.statSync(rawPath).size;
        const optSize = fs.statSync(finalPath).size;
        console.log(`  Compressed: ${mb(origSize)} → ${mb(optSize)}`);
        uploadPath = finalPath;
      }

      await s3.send(
        new PutObjectCommand({
          Bucket: r2Bucket,
          Key: key,
          Body: fs.createReadStream(uploadPath),
          ContentType: "video/mp4",
          CacheControl: "public, max-age=31536000, immutable",
        })
      );

      let patch = sanity.patch(job.docId).set({ [job.urlField]: publicUrl });
      if (!KEEP_SANITY_FILES) {
        patch = patch.unset([job.legacyField]);
      }
      await patch.commit();

      console.log(`  Uploaded & updated Sanity → ${publicUrl}\n`);
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  console.log("Done!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
