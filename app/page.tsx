import Image from "next/image";
import Link from "next/link";
import { Orbs } from "@/components/Orbs";
import { ProductArt } from "@/components/ProductArt";
import { ProductCard } from "@/components/ProductCard";
import { img } from "@/lib/images";
import { events, retailers } from "@/lib/places";
import { getProduct, products } from "@/lib/products";

const heroOrbs = [
  { x: 6, y: 18, s: 54, c: 0, d: 0 },
  { x: 14, y: 72, s: 30, c: 2, d: 1.2 },
  { x: 44, y: 8, s: 22, c: 5, d: 2.1 },
  { x: 88, y: 14, s: 40, c: 3, d: 0.6 },
  { x: 93, y: 62, s: 66, c: 4, d: 1.8 },
  { x: 70, y: 86, s: 26, c: 1, d: 0.3 },
  { x: 52, y: 92, s: 44, c: 0, d: 2.6 },
];

const flavors = ["Rainbow Crunch", "Watermelon Gummies", "Taffy Puffs", "Peppermint Puffs", "Caramel Crunch", "Sour Rainbow", "Strawberry Slices", "Apple Crisps"];

export default function Home() {
  const featured = products.filter((p) => p.featured);
  const fan = ["watermelon-gummies", "rainbow-crunch", "peppermint-puffs"].map((s) => getProduct(s)!);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-grain" aria-hidden />
        <div className="hero-aura" aria-hidden />
        <Orbs items={heroOrbs} />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="kicker kicker-light">
              <span className="dot" /> Small batch · Eastern North Carolina · Est. 2021
            </p>
            <h1 className="hero-title">
              Candy,
              <br />
              <em>reborn</em> in
              <br />
              the cold.
            </h1>
            <p className="hero-lead">
              We freeze-dry the candy you already love until it turns light, airy and impossibly loud. Same flavor.
              A whole new crunch.
            </p>
            <div className="hero-ctas">
              <Link href="/shop" className="btn btn-pop btn-lg">
                Shop the Collection <span aria-hidden>→</span>
              </Link>
              <Link href="/find-us" className="btn btn-glass btn-lg">Find a Store</Link>
            </div>
            <dl className="hero-facts">
              <div><dt>6</dt><dd>NC shops stock us</dd></div>
              <div><dt>2021</dt><dd>First festival table</dd></div>
              <div><dt>NC</dt><dd>Got to Be NC member</dd></div>
            </dl>
          </div>
          <div className="hero-stage" aria-hidden>
            {fan.map((p, i) => (
              <div key={p.slug} className={`fan fan-${i}`}>
                <ProductArt product={p} large />
              </div>
            ))}
            <span className="stage-ring" />
          </div>
        </div>
        <a href="#collection" className="scroll-cue">
          <span>Scroll</span>
        </a>
      </section>

      {/* MARQUEE */}
      <section className="marquee" aria-label="Flavors">
        <div className="marquee-track">
          {[...flavors, ...flavors].map((f, i) => (
            <span key={i} aria-hidden={i >= flavors.length}>
              {f} <i>✦</i>
            </span>
          ))}
        </div>
      </section>

      {/* COLLECTION */}
      <section id="collection" className="section">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div>
              <p className="kicker">The Collection</p>
              <h2 className="display">
                Fan favorites, <em>freshly puffed.</em>
              </h2>
            </div>
            <Link href="/shop" className="link-arrow">Shop all {products.length} <span aria-hidden>→</span></Link>
          </div>
          <div className="bento">
            {featured.map((p, i) => (
              <ProductCard key={p.slug} product={p} feature={i === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section process">
        <div className="wrap">
          <div className="process-head" data-reveal>
            <p className="kicker">The Process</p>
            <h2 className="display">
              Three steps. <em>One</em> very loud crunch.
            </h2>
          </div>
          <ol className="process-steps">
            <li data-reveal>
              <span className="step-no">01</span>
              <h3>Deep freeze</h3>
              <p>Every batch goes into our freeze dryers and drops far below zero. The candy locks in its shape and flavor.</p>
            </li>
            <li data-reveal>
              <span className="step-no">02</span>
              <h3>Vacuum lift</h3>
              <p>We pull the air out. Moisture turns straight to vapor, and the candy expands as it leaves.</p>
            </li>
            <li data-reveal>
              <span className="step-no">03</span>
              <h3>Seal the crunch</h3>
              <p>What&apos;s left is crisp, airy and melts on your tongue. We bag it right away to keep it that way.</p>
            </li>
          </ol>
          <div className="process-photo" data-reveal>
            <Image src={img("candyJars")} alt="Jars and bags of freeze-dried candy at a PrepperEats market table" fill sizes="(max-width: 900px) 100vw, 1100px" />
            <p className="photo-tag">At the market · Eastern NC</p>
          </div>
        </div>
      </section>

      {/* STATEMENT */}
      <section className="statement">
        <div className="wrap">
          <p className="statement-text" data-reveal>
            Born at <em>festival tables</em>, built in a <em>commercial kitchen</em>, and still handed out as
            free samples by the people who make it.
          </p>
          <Link href="/about" className="link-arrow light" data-reveal>Read our story <span aria-hidden>→</span></Link>
        </div>
      </section>

      {/* FIND US */}
      <section className="section find">
        <div className="wrap find-grid">
          <div data-reveal>
            <p className="kicker">Buy Local</p>
            <h2 className="display">
              On the shelf in <em>six</em> NC towns.
            </h2>
            <ul className="town-list">
              {retailers.map((r, i) => (
                <li key={r.name}>
                  <span className="town-no">{String(i + 1).padStart(2, "0")}</span>
                  <span className="town-name">{r.name}</span>
                  <span className="town">{r.town}</span>
                </li>
              ))}
            </ul>
            <Link href="/find-us" className="btn btn-dark">Get Directions</Link>
          </div>
          <div className="events-card" data-reveal>
            <div className="events-photo">
              <Image src={img("boothHoliday")} alt="The PrepperEats booth at a holiday market" fill sizes="(max-width: 900px) 100vw, 45vw" />
            </div>
            <div className="events-body">
              <p className="kicker kicker-light">On the Road</p>
              <ul className="event-list">
                {events.map((e) => (
                  <li key={e.name}>
                    <span className="when">{e.when}</span>
                    <span className="ev-name">{e.name}</span>
                  </li>
                ))}
              </ul>
              <p className="events-note">Free samples at every booth.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
