# OwnGen marketing website

Next.js App Router, React, TypeScript and Tailwind CSS. The site uses the supplied OwnGen v1 logo, design tokens, self-hosted Poppins, Inter and JetBrains Mono fonts, favicon and social artwork. The interactive studio is a labeled illustration with three artworks, independent of the desktop app.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. No environment variables are required for preview. Run `npm run typecheck`, `npm run lint` and `npm run build` for release checks. Run `npm start` to serve the production build.

## Configuration

Edit `lib/product.ts` for the price, Buy link, support address, requirements, navigation and FAQ. No environment variables are needed; `.env.example` lists two optional overrides. A `vercel.app` address sends a `noindex` header, so only the real domain appears in Google (see `next.config.mjs`).

## Images and fonts

Artwork originals are in `assets/art`. Run `npm run art` to rebuild the sized copies in `public/art`, which browsers cache for a year; bump the version noted in the script when an original changes. Fonts in `app/fonts` are Latin subsets, loaded in `lib/fonts.ts`. The resized fallbacks at the top of `app/globals.css` stop the page moving while they load.

## Page map

Home, Features, How it works, System requirements, Pricing, Download, FAQ and Support. The /buy path redirects to /pricing. Addresses from the earlier owngen.app site, such as /terms and /privacy.html, redirect to the matching page here (see `next.config.mjs`). The footer links to Terms, Content policy, Privacy, Refunds, Complaints and intimate-image reporting. The site includes a custom 404, sitemap, robots rules, canonicals and social metadata.

## Deploy

owngen.app runs on Cloudflare Pages (project `owngen`, in the publisher's account). Run `npm run build:pages` and upload the `out` folder, or its contents as a zip, as a new production deployment. Every earlier deployment stays listed there, so rolling back is one click. Redirects and headers for that site are in `cloudflare/`; keep them in step with `next.config.mjs`.

Pushes to `main` also update the Vercel copy, which is hidden from Google.
