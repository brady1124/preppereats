// Square checkout, server side only.
// Uses Square's Payment Links API so card data never touches this site:
// https://developer.squareup.com/reference/square/checkout-api/create-payment-link
import { getProduct } from "./products";
import type { CartLine } from "./cart";

const SQUARE_VERSION = "2025-10-16";

export function squareConfigured(): boolean {
  return Boolean(process.env.SQUARE_ACCESS_TOKEN && process.env.SQUARE_LOCATION_ID);
}

function baseUrl(): string {
  return process.env.SQUARE_ENVIRONMENT === "production"
    ? "https://connect.squareup.com"
    : "https://connect.squareupsandbox.com";
}

export async function createPaymentLink(lines: CartLine[], siteUrl: string): Promise<string> {
  // Prices always come from the server-side catalog, never from the browser.
  const lineItems = lines.map((l) => {
    const p = getProduct(l.slug);
    if (!p) throw new Error(`Unknown product: ${l.slug}`);
    return {
      name: `${p.name} (${p.size})`,
      quantity: String(l.qty),
      base_price_money: { amount: p.price, currency: "USD" },
    };
  });

  const res = await fetch(`${baseUrl()}/v2/online-checkout/payment-links`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.SQUARE_ACCESS_TOKEN}`,
      "Content-Type": "application/json",
      "Square-Version": SQUARE_VERSION,
    },
    body: JSON.stringify({
      idempotency_key: crypto.randomUUID(),
      order: { location_id: process.env.SQUARE_LOCATION_ID, line_items: lineItems },
      checkout_options: {
        redirect_url: `${siteUrl}/cart/thanks`,
        ask_for_shipping_address: true,
      },
    }),
    cache: "no-store",
  });

  if (!res.ok) {
    const text = await res.text();
    console.error("Square payment link failed", res.status, text);
    throw new Error("Square checkout failed");
  }
  const data = (await res.json()) as { payment_link?: { url?: string } };
  if (!data.payment_link?.url) throw new Error("Square returned no checkout URL");
  return data.payment_link.url;
}
