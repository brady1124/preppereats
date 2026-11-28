import Link from "next/link";
import { social } from "@/lib/places";
import { Newsletter } from "./Newsletter";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-cta" data-reveal>
          <p className="kicker">The Drop List</p>
          <h2>
            New flavors land <em>here first.</em>
          </h2>
          <p className="footer-sub">One short email when a fresh batch drops or we&apos;re rolling into a festival near you.</p>
          <Newsletter />
        </div>

        <div className="footer-grid">
          <div>
            <p className="footer-about">
              Small-batch freeze-dried candy, made in our own commercial kitchen in Eastern North Carolina since 2021.
            </p>
            <p className="badge-nc">Proud member · Got to Be NC</p>
          </div>
          <div>
            <h2 className="footer-h">Explore</h2>
            <ul className="plain">
              <li><Link href="/shop">Shop</Link></li>
              <li><Link href="/find-us">Stores &amp; Events</Link></li>
              <li><Link href="/about">Our Story</Link></li>
              <li><Link href="/contact">Contact &amp; Wholesale</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="footer-h">Follow</h2>
            <ul className="plain">
              <li><a href={social.facebook} target="_blank" rel="noreferrer">Facebook ↗</a></li>
              <li><a href={social.instagram} target="_blank" rel="noreferrer">Instagram ↗</a></li>
              <li><a href={social.tiktok} target="_blank" rel="noreferrer">TikTok ↗</a></li>
            </ul>
          </div>
        </div>
      </div>
      <p className="footer-word" aria-hidden translate="no">
        Prepper<em>Eats</em>
      </p>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} PrepperEats LLC · Eastern North Carolina</span>
        <span>Secure checkout by Square</span>
      </div>
    </footer>
  );
}
