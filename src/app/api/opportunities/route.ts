import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { getDatabase } from "@/lib/db";
import { getOpportunities, postFields, validateOpportunity, type Opportunity } from "@/lib/opportunities";
import { sameOrigin } from "@/lib/request-security";

export async function GET() {
  try { return NextResponse.json({ posts: await getOpportunities() }); }
  catch { return NextResponse.json({ error: "Opportunities are temporarily unavailable." }, { status: 503 }); }
}
export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  try {
    const user = await getSessionUser();
    if (!user) return NextResponse.json({ error: "Sign in to manage posts." }, { status: 401 });
    const body = await request.json().catch(() => null);
    const error = validateOpportunity(body);
    if (error) return NextResponse.json({ error }, { status: 400 });
    const db = await getDatabase();
    if (!db) throw Error();
    const now = new Date().toISOString();
    const post = { ...postFields(body as Opportunity), id: crypto.randomUUID(), author: user.email, createdAt: now, updatedAt: now };
    await db.collection("opportunities").insertOne({ ...post });
    return NextResponse.json({ post }, { status: 201 });
  } catch { return NextResponse.json({ error: "Unable to save the post. Check the database connection." }, { status: 503 }); }
}
