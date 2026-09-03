import { type NextRequest, NextResponse } from "next/server";

const SERVER_URL = process.env.API_URL ?? "http://localhost:4000";
const COOKIE_NAME = "portfolio_admin_token";

async function handler(req: NextRequest): Promise<NextResponse> {
  // Extract the path after /api/proxy/
  const proxyPath = req.nextUrl.pathname.replace(/^\/api\/proxy/, "");
  const search = req.nextUrl.search ?? "";
  const targetUrl = `${SERVER_URL}${proxyPath}${search}`;

  // Forward the auth cookie from browser → Express
  const token = req.cookies.get(COOKIE_NAME)?.value;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers["Cookie"] = `${COOKIE_NAME}=${token}`;
  }

  const body =
    req.method !== "GET" && req.method !== "HEAD"
      ? await req.text()
      : undefined;

  const upstream = await fetch(targetUrl, {
    method: req.method,
    headers,
    body,
  });

  const responseBody = upstream.status === 204 ? null : await upstream.text();

  const response = new NextResponse(responseBody, {
    status: upstream.status,
    headers: { "Content-Type": "application/json" },
  });

  // Forward Set-Cookie from Express back to the browser (same-origin now)
  const setCookie = upstream.headers.get("set-cookie");
  if (setCookie) {
    // Strip SameSite=None and Secure since it's now same-origin
    const cleaned = setCookie
      .replace(/;\s*SameSite=None/gi, "")
      .replace(/;\s*Secure/gi, "");
    response.headers.set("Set-Cookie", cleaned);
  }

  return response;
}

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const DELETE = handler;
export const PATCH = handler;
export const OPTIONS = handler;
