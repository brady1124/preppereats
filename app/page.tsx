import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { Newsletter } from "@/components/Newsletter";
import { img } from "@/lib/images";
import { events, retailers } from "@/lib/places";
import { products } from "@/lib/products";

export default function Home() {
  const featured = products.filter((p) => p.featured);

  return (
    <>
      <section className="hero">
        <div className="hero-bg" aria-hidden>
          <Image src={img("logoCamp")} alt="" fill priority sizes="100vw" className="hero-img" />
        </div>
        <div className="wrap hero-inner">
          <p className="eyebrow">Small batch · Eastern NC · Since 2021</p>
          <h1>
            Candy, <span className="pop">freeze dried.</span>
            <br />
            Twice the crunch.
          </h1>
          <p className="lead">
            We take the candy you already love and run it through our freeze dryers until it&apos;s light, airy and
            loud when you bite it. Made in our own commercial kitchen and sold at festivals all over North Carolina.
          </p>
          <div className="hero-ctas">
            <Link href="/shop" className="btn btn-candy btn-lg">Shop the candy</Link>
            <Link href="/find-us" className="btn btn-ghost btn-lg">Find us near you</Link>
          </div>
        </div>
      </section>

      <section className="strip" aria-label="Highlights">
        <div className="wrap strip-row">
          <span>🍬 Made in Eastern NC</span>
          <span>📦 Ships in sealed bags</span>
          <span>🛻 Pickup at 6 local shops</span>
          <span>🎪 Free samples at our booth</span>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow dark">Fan favorites</p>
              <h2>Grab a bag</h2>
            </div>
            <Link href="/shop" className="link-arrow">See everything →</Link>
          </div>
          <div className="grid products">
            {featured.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section how">
        <div className="wrap how-grid">
          <div className="how-photo">
            <Image src={img("candyJars")} alt="Jars and bags of colorful freeze-dried candy on a market table" fill sizes="(max-width: 800px) 100vw, 50vw" />
          </div>
          <div>
            <p className="eyebrow dark">How it works</p>
            <h2>What freeze drying does to candy</h2>
            <ol className="steps">
              <li><strong>Freeze.</strong> Candy goes into the freeze dryer and gets cold. Really cold.</li>
              <li><strong>Vacuum.</strong> The pressure drops and the moisture leaves as vapor, so the candy puffs up.</li>
              <li><strong>Crunch.</strong> What&apos;s left is the same flavor in a crisp, airy shape that melts on your tongue.</li>
            </ol>
            <p className="muted">
              The same process keeps fruit, veggies and even meals good for years, which is where the &ldquo;prepper&rdquo; in
              PrepperEats comes from.
            </p>
          </div>
        </div>
      </section>

      <section className="section dark-band">
        <div className="wrap find-grid">
          <div>
            <p className="eyebrow">Buy local</p>
            <h2>Pick some up in town</h2>
            <p className="lead small-lead">Our bags are on the shelf at these Eastern NC shops.</p>
            <ul className="retailers">
              {retailers.map((r) => (
                <li key={r.name}>
                  <strong>{r.name}</strong>
                  <span>{r.town}, NC</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">On the road</p>
            <h2>Festival season</h2>
            <ul className="event-list">
              {events.map((e) => (
                <li key={e.name}>
                  <span className="when">{e.when}</span>
                  <div>
                    <strong>{e.name}</strong>
                    <span className="muted-light">{e.town}</span>
                  </div>
                </li>
              ))}
            </ul>
            <Link href="/find-us" className="btn btn-ghost">All stores &amp; events</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap signup">
          <div>
            <h2>Be first for new flavors</h2>
            <p className="muted">One email when a new batch drops or we&apos;re headed to a festival near you.</p>
          </div>
          <Newsletter />
        </div>
      </section>
    </>
  );
}
