import { NextResponse } from "next/server";
import { getProduct } from "@/lib/products";
import { createPaymentLink, squareConfigured } from "@/lib/square";

export async function POST(req: Request) {
  if (!squareConfigured()) {
    // Placeholder mode: Square account not connected yet.
    return NextResponse.json(
      { error: "not_configured", message: "Online checkout is coming soon." },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }
  const raw = (body as { lines?: unknown })?.lines;
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 50) {
    return NextResponse.json({ error: "empty_cart" }, { status: 400 });
  }
  const lines = raw
    .map((l) => ({ slug: String((l as { slug?: unknown }).slug ?? ""), qty: Number((l as { qty?: unknown }).qty) }))
    .filter((l) => getProduct(l.slug) && Number.isInteger(l.qty) && l.qty > 0 && l.qty <= 24);
  if (lines.length === 0) return NextResponse.json({ error: "empty_cart" }, { status: 400 });

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;
  try {
    const url = await createPaymentLink(lines, siteUrl);
    return NextResponse.json({ url });
  } catch {
    return NextResponse.json({ error: "square_error", message: "Checkout is unavailable right now." }, { status: 502 });
  }
}
