"use client";

import Link from "next/link";
import { useState } from "react";
import { ProductArt } from "@/components/ProductArt";
import { useCart } from "@/lib/cart";
import { formatPrice, getProduct } from "@/lib/products";

export function CartView() {
  const { lines, subtotal, setQty, remove, add, ready } = useCart();
  const [status, setStatus] = useState<"idle" | "loading" | "soon" | "error">("idle");
  const [removed, setRemoved] = useState<{ slug: string; qty: number } | null>(null);

  const undoBar = removed && (
    <div className="notice undo" role="status" aria-live="polite">
      Removed {getProduct(removed.slug)?.name}.{" "}
      <button className="text-btn" onClick={() => { add(removed.slug, removed.qty); setRemoved(null); }}>Undo</button>
    </div>
  );

  if (!ready) return <p className="muted">Loading your cart…</p>;
  if (lines.length === 0)
    return (
      <div className="empty">
        {undoBar}
        <p>Your cart is empty. Time to fix that.</p>
        <Link href="/shop" className="btn btn-candy">Go to the Shop</Link>
      </div>
    );

  async function checkout() {
    setStatus("loading");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines }),
      });
      if (res.status === 503) return setStatus("soon");
      const data = (await res.json()) as { url?: string };
      if (res.ok && data.url) {
        window.location.href = data.url;
        return;
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="cart">
      <div>
      {undoBar}
      <ul className="cart-lines">
        {lines.map((l) => {
          const p = getProduct(l.slug);
          if (!p) return null;
          return (
            <li key={l.slug}>
              <div className="cart-thumb"><ProductArt product={p} /></div>
              <div className="cart-info">
                <Link href={`/shop/${p.slug}`}><strong>{p.name}</strong></Link>
                <span className="muted small">{p.size} · {formatPrice(p.price)}</span>
                <button className="text-btn" onClick={() => { setRemoved({ slug: l.slug, qty: l.qty }); remove(l.slug); }}>Remove</button>
              </div>
              <div className="qty">
                <button aria-label={`Fewer ${p.name}`} onClick={() => { if (l.qty === 1) setRemoved({ slug: l.slug, qty: 1 }); setQty(l.slug, l.qty - 1); }}>−</button>
                <span aria-live="polite">{l.qty}</span>
                <button aria-label={`More ${p.name}`} onClick={() => setQty(l.slug, l.qty + 1)}>+</button>
              </div>
              <span className="line-total">{formatPrice(p.price * l.qty)}</span>
            </li>
          );
        })}
      </ul>
      </div>

      <div className="cart-summary">
        <div className="row"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
        <p className="muted small">Shipping and tax are added at checkout.</p>
        <button className="btn btn-candy btn-lg full" onClick={checkout} disabled={status === "loading"}>
          {status === "loading" ? "Opening Secure Checkout…" : "Check Out"}
        </button>
        <p className="muted small center">Secure payment by Square</p>

        {status === "soon" && (
          <div className="notice" role="status">
            <strong>Online checkout opens soon.</strong> We&apos;re finishing setup with our payment provider. In the
            meantime, grab a bag at one of our <Link href="/find-us">local shops</Link> or{" "}
            <Link href="/contact">send us a message</Link> to order.
          </div>
        )}
        {status === "error" && (
          <div className="notice error" role="alert">
            Checkout didn&apos;t open. Try again in a minute, or <Link href="/contact?topic=order">send us your order</Link> and we&apos;ll take it from there.
          </div>
        )}
      </div>
    </div>
  );
}
