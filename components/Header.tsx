"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";

const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/find-us", label: "Find Us" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const path = usePathname();
  const { count, ready } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [path]);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <div className="header-pill">
        <Link href="/" className="brand" aria-label="PrepperEats home">
          <span className="brand-dot" aria-hidden />
          <span className="brand-name" translate="no">
            Prepper<em>Eats</em>
          </span>
        </Link>

        <nav id="main-nav" className="nav" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={path.startsWith(n.href) ? "active" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link href="/shop" className="btn btn-pop btn-sm header-cta">Shop Now</Link>
          <Link href="/cart" className="cart-link" aria-label={`Cart, ${ready ? count : 0} items`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M5.5 8h13l-1.2 12.2a1 1 0 0 1-1 .8H7.7a1 1 0 0 1-1-.8L5.5 8Z" />
              <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
            </svg>
            {ready && count > 0 && <span className="cart-count">{count}</span>}
          </Link>
          <button
            className="menu-btn"
            aria-expanded={open}
            aria-controls="main-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
