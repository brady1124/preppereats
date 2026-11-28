import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/AddToCart";
import { ProductArt } from "@/components/ProductArt";
import { ProductCard } from "@/components/ProductCard";
import { categories, formatPrice, getProduct, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? { title: p.name, description: p.blurb } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const cat = categories.find((c) => c.id === product.category);
  const more = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <section className="section">
        <div className="wrap pdp">
          <ProductArt product={product} large />
          <div className="pdp-info">
            <p className="crumbs">
              <Link href="/shop">Shop</Link> / <Link href={`/shop#${product.category}`}>{cat?.label}</Link>
            </p>
            {product.badge && <span className="ribbon static">{product.badge}</span>}
            <h1>{product.name}</h1>
            <p className="pdp-price">
              {formatPrice(product.price)} <span className="muted">· {product.size}</span>
            </p>
            <p className="lead dark-lead">{product.description}</p>
            <AddToCart slug={product.slug} withQty />
            <ul className="pdp-notes">
              <li>Store sealed in a cool, dry place. Once opened, close the bag tight to keep the crunch.</li>
              <li>Local? Look for it at one of our <Link href="/find-us">pickup shops</Link>.</li>
              {/* TODO: confirm the real allergen statement with the client. */}
              <li>Made in a kitchen that also handles nuts, milk, soy and wheat.</li>
            </ul>
          </div>
        </div>
      </section>
      {more.length > 0 && (
        <section className="section tight">
          <div className="wrap">
            <h2>You Might Also Like</h2>
            <div className="grid products">
              {more.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
