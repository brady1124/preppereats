import Link from "next/link";
import { formatPrice, type Product } from "@/lib/products";
import { AddToCart } from "./AddToCart";
import { ProductArt } from "./ProductArt";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <Link href={`/shop/${product.slug}`} className="product-link">
        {product.badge && <span className="ribbon">{product.badge}</span>}
        <ProductArt product={product} />
        <div className="product-meta">
          <h3>{product.name}</h3>
          <p className="muted small">{product.blurb}</p>
        </div>
      </Link>
      <div className="product-foot">
        <span className="price">
          {formatPrice(product.price)} <span className="muted small">/ {product.size}</span>
        </span>
        <AddToCart slug={product.slug} />
      </div>
    </article>
  );
}
