import type { Product } from "@/lib/products";

// Studio-style stand-in until real product photography exists:
// a matte pouch on a colored backdrop with glossy candy around it.
export function ProductArt({ product, large = false }: { product: Product; large?: boolean }) {
  const [a, b] = product.colors;
  return (
    <div
      className={`product-art ${large ? "large" : ""}`}
      style={{ ["--a" as string]: a, ["--b" as string]: b }}
      role="img"
      aria-label={`${product.name} placeholder image`}
    >
      <span className="pa-glow" aria-hidden />
      <span className="pa-candy c1" aria-hidden />
      <span className="pa-candy c2" aria-hidden />
      <span className="pa-candy c3" aria-hidden />
      <span className="pa-pouch" aria-hidden>
        <span className="pa-notch" />
        <span className="pa-brand" translate="no">PrepperEats</span>
        <span className="pa-name">{product.name}</span>
        <span className="pa-size">{product.size}</span>
        <span className="pa-window"><span>{product.emoji}</span></span>
      </span>
    </div>
  );
}
