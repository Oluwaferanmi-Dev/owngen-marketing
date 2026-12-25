import { product } from "@/lib/product";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", product.site).href,
  };
}
