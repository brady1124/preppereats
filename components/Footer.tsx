import Link from "next/link";
import { social } from "@/lib/places";
import { Newsletter } from "./Newsletter";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-brand" translate="no">
            Prepper<span>Eats</span>
          </p>
          <p className="muted">
            Freeze-dried candy and treats, made in small batches in our commercial kitchen in Eastern NC since 2021.
          </p>
          <p className="badge-nc">Proud member of Got to Be NC</p>
        </div>
        <div>
          <h2 className="footer-h">Visit</h2>
          <ul className="plain">
            <li><Link href="/shop">Shop online</Link></li>
            <li><Link href="/find-us">Stores &amp; events</Link></li>
            <li><Link href="/about">Our story</Link></li>
            <li><Link href="/contact">Contact &amp; wholesale</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="footer-h">Follow Along</h2>
          <ul className="plain">
            <li><a href={social.facebook} target="_blank" rel="noreferrer">Facebook</a></li>
            <li><a href={social.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
            <li><a href={social.tiktok} target="_blank" rel="noreferrer">TikTok</a></li>
          </ul>
        </div>
        <div>
          <h2 className="footer-h">Get the Drop</h2>
          <p className="muted small">New flavors and where we&apos;ll be next.</p>
          <Newsletter compact />
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} PrepperEats LLC</span>
        <span>Wilson · Goldsboro · Smithfield · Clayton · Selma · Nashville</span>
      </div>
    </footer>
  );
}
