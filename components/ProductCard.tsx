import Link from "next/link";
import { formatPrice, type Product } from "@/lib/products";
import { AddToCart } from "./AddToCart";
import { ProductArt } from "./ProductArt";

export function ProductCard({ product, feature = false }: { product: Product; feature?: boolean }) {
  return (
    <article className={`product-card ${feature ? "feature" : ""}`} data-reveal>
      <Link href={`/shop/${product.slug}`} className="product-link">
        {product.badge && <span className="ribbon">{product.badge}</span>}
        <ProductArt product={product} large={feature} />
      </Link>
      <div className="product-body">
        <div className="product-meta">
          <h3>
            <Link href={`/shop/${product.slug}`}>{product.name}</Link>
          </h3>
          <span className="price">{formatPrice(product.price)}</span>
        </div>
        <p className="product-blurb">{product.blurb}</p>
        <div className="product-foot">
          <span className="size">{product.size}</span>
          <AddToCart slug={product.slug} />
        </div>
      </div>
    </article>
  );
}
