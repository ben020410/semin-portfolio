// Public aggregate only. No visitor cookies or identifying headers are forwarded.
export async function GET() {
  try {
    const result = await fetch("https://3nu.vercel.app/api/public/visitor-count", {
      next: { revalidate: 300 }, signal: AbortSignal.timeout(3500),
    });
    if (result.ok) {
      const { count } = await result.json();
      if (Number.isSafeInteger(count) && count >= 0) {
        return Response.json({ count }, {headers: {"Cache-Control": "public, max-age=60"}});
      }
    }
  } catch { /* Keep the verified static snapshot when the source is offline. */ }
  return Response.json({ count: null }, { status: 503 });
}
