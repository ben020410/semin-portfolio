import { userAgent } from "next/server";
import { homeViews } from "@/lib/view-counter";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(data: object, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET() {
  if (process.env.VERCEL_ENV !== "production" && process.env.LOCAL_VIEW_SNAPSHOT) {
    return json({ views: Number(process.env.LOCAL_VIEW_SNAPSHOT) });
  }
  try {
    return json({ views: await homeViews() });
  } catch {
    return json({ error: "View count is temporarily unavailable" }, 503);
  }
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (request.headers.get("x-view-counter") !== "1" ||
      (origin && origin !== new URL(request.url).origin)) {
    return json({ error: "Forbidden" }, 403);
  }
  if (process.env.VERCEL_ENV !== "production" ||
      /(?:^|;\s*)semin_excluded=1(?:;|$)/.test(request.headers.get("cookie") ?? "") ||
      /prefetch|prerender/i.test([request.headers.get("purpose"),request.headers.get("sec-purpose")].join(" "))) {
    return GET();
  }
  // Automated previews may execute JavaScript just like a browser.
  const ua = request.headers.get("user-agent") ?? "";
  if (!ua.trim() || /headless|phantomjs|lighthouse|prerender|screenshot|crawler|spider|bot\b/i.test(ua) || userAgent(request).isBot) {
    return GET();
  }
  let visitId: unknown;
  try {
    ({ visitId } = await request.json());
  } catch {
    return json({ error: "Invalid request" }, 400);
  }
  if (typeof visitId !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(visitId)) {
    return json({ error: "Invalid visit ID" }, 400);
  }
  try {
    return json({ views: await homeViews(visitId) });
  } catch {
    return json({ error: "View count is temporarily unavailable" }, 503);
  }
}
