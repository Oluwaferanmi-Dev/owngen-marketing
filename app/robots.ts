import { indexable } from "@/lib/indexing";
import { product } from "@/lib/product";
export default function robots() {
  return {
    rules: indexable
      ? { userAgent: "*", allow: "/" }
      : { userAgent: "*", disallow: "/" },
    sitemap: new URL("/sitemap.xml", product.site).href,
  };
}
