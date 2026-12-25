import localFont from "next/font/local";

// The files are Latin subsets. Matching fallbacks live in app/globals.css, so
// text takes up the same space before and after a font arrives.
export const poppins = localFont({
  src: [
    { path: "../app/fonts/Poppins-Medium.woff2", weight: "500" },
    { path: "../app/fonts/Poppins-SemiBold.woff2", weight: "600" },
  ],
  variable: "--font-poppins",
  display: "swap",
  adjustFontFallback: false,
});
export const inter = localFont({
  src: [
    { path: "../app/fonts/Inter-Regular.woff2", weight: "400" },
    { path: "../app/fonts/Inter-SemiBold.woff2", weight: "600" },
  ],
  variable: "--font-inter",
  display: "swap",
  adjustFontFallback: false,
});
export const mono = localFont({
  src: "../app/fonts/JetBrainsMono-Regular.woff2",
  weight: "400",
  variable: "--font-jetbrains",
  display: "swap",
  adjustFontFallback: false,
});
