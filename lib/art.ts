// Files are built by scripts/optimize-art.mjs. Keep VERSION and widths in step.
const VERSION = "v2";
const path = (file: string) => `/art/${VERSION}/${file}`;

export const artSizes =
  "(max-width: 580px) calc(100vw - 38px), (max-width: 800px) min(678px, 100vw - 46px), (max-width: 1368px) 47vw, 630px";
export const artSrcSet = (name: string, widths: readonly number[]) =>
  widths.map((w) => `${path(`${name}-${w}.avif`)} ${w}w`).join(", ");
export const artFallback = (name: string) => path(`${name}-750.webp`);
export const artThumb = (name: string) => path(`${name}-thumb.webp`);
