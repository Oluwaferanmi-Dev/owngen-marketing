import { product } from "./product";

// Let search engines in only on the live site at its real address. Previews and
// the vercel.app address stay out of Google, so they never compete with it.
// SITE_INDEXING=true or false overrides this.
const override = process.env.SITE_INDEXING;
export const indexable = override
  ? override === "true"
  : process.env.VERCEL_ENV === "production" &&
    process.env.VERCEL_PROJECT_PRODUCTION_URL === new URL(product.site).host;
