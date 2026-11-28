import type { MetadataRoute } from "next";
import { products } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://preppereats.com";
  const pages = ["", "/shop", "/find-us", "/about", "/contact"].map((p) => ({ url: `${base}${p}` }));
  return [...pages, ...products.map((p) => ({ url: `${base}/shop/${p.slug}` }))];
}
