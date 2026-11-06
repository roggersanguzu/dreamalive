import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { sameOrigin, rateLimited, clientKey } from "@/lib/request-security";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Invalid origin." }, { status: 403 });
  if (!(await getSessionUser())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (rateLimited(`upload:${clientKey(request)}`, 30, 600000)) return NextResponse.json({ error: "Too many uploads. Please try again later." }, { status: 429 });

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !apiSecret) {
    return NextResponse.json({ error: "Cloudinary is not configured in .env." }, { status: 503 });
  }

  const incoming = await request.formData();
  const file = incoming.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "Choose an image first." }, { status: 400 });
  const isPdf = file.type === "application/pdf";
  if ((!["image/jpeg","image/png","image/webp","image/avif"].includes(file.type) && !isPdf) || file.size > 8 * 1024 * 1024) {
    return NextResponse.json({ error: "Use an image or PDF smaller than 8 MB." }, { status: 400 });
  }

  const timestamp = Math.floor(Date.now() / 1000).toString();
  const folder = isPdf ? "dream-alive/documents" : "dream-alive/opportunities";
  const signature = createHash("sha1").update(`folder=${folder}&timestamp=${timestamp}${apiSecret}`).digest("hex");
  const payload = new FormData();
  payload.set("file", file);
  payload.set("api_key", apiKey);
  payload.set("timestamp", timestamp);
  payload.set("folder", folder);
  payload.set("signature", signature);

  const cloudinaryResponse = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/${isPdf ? "raw" : "image"}/upload`, {
    method: "POST",
    body: payload,
  });
  const result = (await cloudinaryResponse.json()) as { secure_url?: string; error?: { message?: string } };
  if (!cloudinaryResponse.ok || !result.secure_url) {
    return NextResponse.json({ error: result.error?.message || "Image upload failed." }, { status: 502 });
  }
  const imageTransform = "f_auto,q_auto:good,c_limit,w_1600";
  const normalizedUrl = isPdf ? result.secure_url : result.secure_url.replace("/upload/", `/upload/${imageTransform}/`);
  return NextResponse.json({ url: normalizedUrl });
}
