import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getDatabase } from "@/lib/db";
import { safeUrl } from "@/lib/opportunities";
import { sameOrigin } from "@/lib/request-security";
export async function PUT(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Invalid origin." }, { status: 403 });
  try {
    if (!(await isAdmin())) return NextResponse.json({ error: "Only the main administrator can change settings." }, { status: 403 });
    const body = await request.json().catch(() => null);
    if (!Array.isArray(body?.socials) || body.socials.length > 12 || body.socials.some((s: { name?: unknown; url?: unknown }) => typeof s?.name !== "string" || !s.name.trim() || s.name.length > 40 || !safeUrl(s.url))) return NextResponse.json({ error: "Provide valid social names and http/https links." }, { status: 400 });
    const db = await getDatabase();
    if (!db) throw Error();
    await db.collection("platform_settings").updateOne({ key: "dream-alive" }, { $set: { socials: body.socials.map((s: {name: string; url: string}) => ({ name: s.name.trim(), url: s.url.trim() })) } }, { upsert: true });
    return NextResponse.json({ success: true });
  } catch { return NextResponse.json({ error: "Unable to save settings." }, { status: 503 }); }
}
