import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { categories, products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop",
  description: "Shop freeze-dried candy, seasonal treats and freeze-dried fruit from PrepperEats.",
};

export default function ShopPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="kicker kicker-light">The Shop</p>
          <h1>Freeze-Dried <em>Goods</em></h1>
          <p className="lead">Every bag is packed and sealed in our Eastern NC kitchen.</p>
          <nav className="chips" aria-label="Categories">
            {categories.map((c) => (
              <a key={c.id} href={`#${c.id}`} className="chip">{c.label}</a>
            ))}
          </nav>
        </div>
      </section>
      {categories.map((c) => (
        <section key={c.id} id={c.id} className="section tight">
          <div className="wrap">
            <div className="section-head" data-reveal>
              <div>
                <h2 className="display">{c.label}</h2>
                <p className="muted">{c.tagline}</p>
              </div>
            </div>
            <div className="grid products">
              {products.filter((p) => p.category === c.id).map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
