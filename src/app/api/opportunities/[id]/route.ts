import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { getDatabase } from "@/lib/db";
import { postFields, validateOpportunity, type Opportunity } from "@/lib/opportunities";
import { sameOrigin } from "@/lib/request-security";
import { cataloguePost } from "@/data/scholarships";
async function mutate(request: Request, context: { params: Promise<{ id: string }> }, remove: boolean) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  try {
    if (!(await getSessionUser())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const db = await getDatabase();
    if (!db) throw Error();
    const { id } = await context.params;
    if (remove) {
      const catalogue = cataloguePost(id);
      if (catalogue) {
        await db.collection("opportunities").updateOne({ id }, { $set: { ...catalogue, status: "draft", deleted: true, updatedAt: new Date().toISOString() } }, { upsert: true });
        return NextResponse.json({ success: true });
      }
      const result = await db.collection("opportunities").deleteOne({ id });
      return NextResponse.json(result.deletedCount ? { success: true } : { error: "Post not found." }, { status: result.deletedCount ? 200 : 404 });
    }
    const body = await request.json().catch(() => null);
    const error = validateOpportunity(body);
    if (error) return NextResponse.json({ error }, { status: 400 });
    const catalogue = cataloguePost(id);
    const updatedFields = postFields(body as Opportunity);
    const initialFields = catalogue ? Object.fromEntries(Object.entries(catalogue).filter(([key]) => !(key in updatedFields) && key !== "updatedAt")) : {};
    const result = await db.collection("opportunities").updateOne({ id }, { $set: { ...updatedFields, updatedAt: new Date().toISOString() }, ...(catalogue ? { $setOnInsert: initialFields } : {}) }, { upsert: Boolean(catalogue) });
    const found = result.matchedCount || result.upsertedCount;
    return NextResponse.json(found ? { success: true } : { error: "Post not found." }, { status: found ? 200 : 404 });
  } catch { return NextResponse.json({ error: "Unable to update the post." }, { status: 503 }); }
}
export const PUT = (request: Request, context: { params: Promise<{ id: string }> }) => mutate(request, context, false);
export const DELETE = (request: Request, context: { params: Promise<{ id: string }> }) => mutate(request, context, true);
