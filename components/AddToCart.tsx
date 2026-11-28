"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";

export function AddToCart({ slug, withQty = false }: { slug: string; withQty?: boolean }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  return (
    <div className="add-row">
      {withQty && (
        <div className="qty">
          <button type="button" aria-label="Fewer" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
          <span aria-live="polite">{qty}</span>
          <button type="button" aria-label="More" onClick={() => setQty((q) => Math.min(24, q + 1))}>+</button>
        </div>
      )}
      <button
        type="button"
        className="btn btn-candy"
        onClick={() => {
          add(slug, withQty ? qty : 1);
          setAdded(true);
          setTimeout(() => setAdded(false), 1400);
        }}
      >
        <span aria-live="polite">{added ? "Added ✓" : "Add to Cart"}</span>
      </button>
    </div>
  );
}
