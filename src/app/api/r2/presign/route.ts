import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { NextResponse, type NextRequest } from "next/server";

const ALLOWED_CONTENT_TYPES = new Set([
  "video/mp4",
  "video/webm",
  "video/quicktime",
]);

const ALLOWED_FOLDERS = new Set(["hero", "previews"]);
const MAX_FILE_SIZE_BYTES = 150 * 1024 * 1024; // 150 MB

function getR2Config() {
  const accountId = process.env.R2_ACCOUNT_ID;
  const accessKeyId = process.env.R2_ACCESS_KEY_ID;
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
  const bucket = process.env.R2_BUCKET_NAME;
  const publicUrl = process.env.R2_PUBLIC_URL?.replace(/\/+$/, "");

  if (!accountId || !accessKeyId || !secretAccessKey || !bucket || !publicUrl) {
    return null;
  }

  return { accountId, accessKeyId, secretAccessKey, bucket, publicUrl };
}

function sanitizeFilename(name: string): string {
  const base = name.split(/[/\\]/).pop() || "video.mp4";
  const cleaned = base
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return cleaned || "video.mp4";
}

function isSameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host;
    const requestHost = req.headers.get("host");
    return Boolean(requestHost && originHost === requestHost);
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  if (!isSameOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  const requiredSecret = process.env.R2_UPLOAD_SECRET;
  if (requiredSecret) {
    const provided = req.headers.get("x-r2-upload-secret");
    if (provided !== requiredSecret) {
      return NextResponse.json(
        { error: "Upload passphrase required", requiresSecret: true },
        { status: 401 }
      );
    }
  }

  const config = getR2Config();
  if (!config) {
    return NextResponse.json(
      {
        error:
          "Cloudflare R2 is not configured. Set R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME, and R2_PUBLIC_URL.",
      },
      { status: 503 }
    );
  }

  let body: {
    filename?: string;
    contentType?: string;
    size?: number;
    folder?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const contentType = (body.contentType || "").toLowerCase();
  if (!ALLOWED_CONTENT_TYPES.has(contentType)) {
    return NextResponse.json(
      { error: "Unsupported video format. Please upload MP4 or WebM." },
      { status: 400 }
    );
  }

  if (
    typeof body.size !== "number" ||
    body.size <= 0 ||
    body.size > MAX_FILE_SIZE_BYTES
  ) {
    return NextResponse.json(
      { error: "File size must be between 1 byte and 150 MB." },
      { status: 400 }
    );
  }

  const folder = ALLOWED_FOLDERS.has(body.folder || "")
    ? (body.folder as string)
    : "previews";

  const safeName = sanitizeFilename(body.filename || "video.mp4");
  const key = `videos/${folder}/${Date.now()}-${safeName}`;

  const client = new S3Client({
    region: "auto",
    endpoint: `https://${config.accountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: config.accessKeyId,
      secretAccessKey: config.secretAccessKey,
    },
  });

  const command = new PutObjectCommand({
    Bucket: config.bucket,
    Key: key,
    ContentType: contentType,
    CacheControl: "public, max-age=31536000, immutable",
  });

  const uploadUrl = await getSignedUrl(client, command, { expiresIn: 300 });
  const publicUrl = `${config.publicUrl}/${key}`;

  return NextResponse.json({ uploadUrl, publicUrl, key });
}
