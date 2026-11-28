import type { Metadata } from "next";
import { CartView } from "./CartView";

export const metadata: Metadata = { title: "Cart", robots: { index: false } };

export default function CartPage() {
  return (
    <section className="section">
      <div className="wrap narrow">
        <h1>Your cart</h1>
        <CartView />
      </div>
    </section>
  );
}
