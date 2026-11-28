import type { Product } from "@/lib/products";

// Stand-in artwork until real product photos are shot.
export function ProductArt({ product, large = false }: { product: Product; large?: boolean }) {
  const [a, b] = product.colors;
  return (
    <div
      className={`product-art ${large ? "large" : ""}`}
      style={{ background: `radial-gradient(circle at 30% 25%, ${b}, ${a})` }}
      role="img"
      aria-label={`${product.name} placeholder image`}
    >
      <span className="product-emoji" aria-hidden>{product.emoji}</span>
      <span className="product-bag" aria-hidden>
        <span className="bag-label">PrepperEats</span>
        <span className="bag-name">{product.name}</span>
      </span>
    </div>
  );
}
