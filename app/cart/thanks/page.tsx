import type { Metadata } from "next";
import Link from "next/link";
import { ClearCart } from "./ClearCart";

export const metadata: Metadata = { title: "Thank you", robots: { index: false } };

export default function Thanks() {
  return (
    <section className="section">
      <div className="wrap narrow center">
        <ClearCart />
        <p className="big-emoji" aria-hidden>🎉</p>
        <h1>Thanks for Your Order!</h1>
        <p className="lead dark-lead">
          Square will email your receipt. We&apos;ll pack your bags and send tracking as soon as they ship.
        </p>
        <Link href="/shop" className="btn btn-candy">Keep Shopping</Link>
      </div>
    </section>
  );
}
