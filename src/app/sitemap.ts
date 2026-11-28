import type { MetadataRoute } from "next";
import { products } from "@/content/products";
import { audiences } from "@/content/audiences";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/products",
    "/pricing",
    "/about",
    "/contact",
    ...products.map((p) => `/products/${p.slug}`),
    ...audiences.map((a) => `/solutions/${a.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
