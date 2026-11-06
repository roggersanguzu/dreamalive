import { NextResponse } from "next/server";
import {
  authenticate,
  createSessionToken,
  SESSION_COOKIE,
  sessionCookieOptions,
} from "@/lib/auth";
import { clientKey, rateLimited, sameOrigin } from "@/lib/request-security";
export async function POST(request: Request) {
  if (!sameOrigin(request))
    return NextResponse.json(
      { error: "Request origin is not allowed." },
      { status: 403 },
    );
  if (rateLimited(`login:${clientKey(request)}`, 10, 600000))
    return NextResponse.json(
      { error: "Too many attempts. Please wait ten minutes." },
      { status: 429 },
    );
  const body = await request.json().catch(() => null);
  if (
    !body ||
    typeof body.email !== "string" ||
    typeof body.password !== "string"
  ) {
    await new Promise((resolve) => setTimeout(resolve, 450));
    return NextResponse.json(
      { error: "Email or password is incorrect." },
      { status: 401 },
    );
  }
  try {
    if (!(await authenticate(body.email, body.password))) {
      await new Promise((resolve) => setTimeout(resolve, 450));
      return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
    }
    const token = createSessionToken(body.email);
    const response = NextResponse.json({ success: true });
    response.cookies.set(SESSION_COOKIE, token, sessionCookieOptions);
    return response;
  } catch {
    return NextResponse.json(
      {
        error:
          "Sign-in is temporarily unavailable. Check database access and server configuration.",
      },
      { status: 503 },
    );
  }
}
