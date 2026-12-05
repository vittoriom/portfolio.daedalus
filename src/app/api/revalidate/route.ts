import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  const provided =
    req.nextUrl.searchParams.get("secret") ||
    req.headers.get("x-sanity-secret");

  if (secret && provided !== secret) {
    return NextResponse.json({ error: "Invalid secret" }, { status: 401 });
  }

  revalidateTag("films", "max");
  revalidateTag("siteSettings", "max");

  return NextResponse.json({
    revalidated: true,
    timestamp: new Date().toISOString(),
  });
}
