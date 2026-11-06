import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/db";
import { clientKey, rateLimited, sameOrigin } from "@/lib/request-security";
export async function POST(request: Request) {
  if (!sameOrigin(request))
    return NextResponse.json(
      { error: "Request origin is not allowed." },
      { status: 403 },
    );
  if (rateLimited(`contact:${clientKey(request)}`, 5, 600000))
    return NextResponse.json(
      { error: "Please wait a few minutes before sending another message." },
      { status: 429 },
    );
  if (Number(request.headers.get("content-length") || 0) > 20000)
    return NextResponse.json(
      { error: "Message is too large." },
      { status: 413 },
    );
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object")
    return NextResponse.json({ error: "Invalid message." }, { status: 400 });
  const { name, email, subject, message, website } = body;
  if (website) return NextResponse.json({ success: true });
  if (
    typeof name !== "string" ||
    !name.trim() ||
    name.length > 100 ||
    typeof email !== "string" ||
    email.length > 254 ||
    !/^\S+@\S+\.\S+$/.test(email) ||
    typeof message !== "string" ||
    message.trim().length < 10 ||
    message.length > 5000 ||
    typeof subject !== "string" ||
    subject.length > 200
  )
    return NextResponse.json(
      {
        error:
          "Enter your name, a valid email and a message of 10-5,000 characters.",
      },
      { status: 400 },
    );
  try {
    const db = await getDatabase();
    if (!db) throw Error();
    await db
      .collection("messages")
      .insertOne({
        name: name.trim(),
        email: email.trim(),
        subject,
        message: message.trim(),
        createdAt: new Date().toISOString(),
      });
    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      {
        error:
          "The inbox is temporarily unavailable. Please email ndreamalive@gmail.com or call +211 926 000 165 / +256 777 500 775.",
      },
      { status: 503 },
    );
  }
}
