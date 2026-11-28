import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { img } from "@/lib/images";
import { events, retailers, social } from "@/lib/places";

export const metadata: Metadata = {
  title: "Stores & events",
  description: "Find PrepperEats freeze-dried candy at shops in Wilson, Goldsboro, Nashville, Smithfield, Clayton and Selma, NC, and at festivals across Eastern NC.",
};

export default function FindUs() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="kicker kicker-light">We Love NC</p>
          <h1>Find Us <em>Near You</em></h1>
          <p className="lead">Pick up a bag at a local shop, or come see us at a festival and try a free sample.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="display">Local <em>Shops</em></h2>
          <p className="muted">These stores carry our bags. Stock changes, so give them a call before you drive over.</p>
          <div className="grid stores">
            {retailers.map((r) => (
              <a
                key={r.name}
                className="store-card"
                href={`https://www.google.com/maps/search/${encodeURIComponent(`${r.name} ${r.town} NC`)}`}
                target="_blank"
                rel="noreferrer"
              >
                <span className="pin" aria-hidden>📍</span>
                <strong>{r.name}</strong>
                <span className="muted">{r.town}, NC</span>
                <span className="link-arrow small">Directions →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap events-grid">
          <div>
            <h2 className="display">Festivals &amp; <em>Markets</em></h2>
            <ul className="event-list light">
              {events.map((e) => (
                <li key={e.name}>
                  <span className="when">{e.when}</span>
                  <div>
                    <strong>{e.name}</strong>
                    <span className="muted">{e.town} · {e.note}</span>
                  </div>
                </li>
              ))}
            </ul>
            <p className="muted">
              We post every stop on <a href={social.facebook} target="_blank" rel="noreferrer">Facebook</a> the week before.
            </p>
          </div>
          <div className="photo-stack">
            <div className="photo"><Image src={img("boothHoliday")} alt="The PrepperEats booth at a holiday market, shelves full of candy bags" fill sizes="(max-width: 800px) 100vw, 40vw" /></div>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="callout">
            <div>
              <h2>Own a Shop?</h2>
              <p>We supply boutiques, hardware stores and markets across Eastern NC. Ask us about wholesale.</p>
            </div>
            <Link href="/contact?topic=wholesale" className="btn btn-candy">Talk Wholesale</Link>
          </div>
        </div>
      </section>
    </>
  );
}
