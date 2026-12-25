import Link from "next/link";
import {
  ArrowRight,
  CircuitBoard,
  Cpu,
  FolderDown,
  HardDrive,
  Image as ImageIcon,
  Monitor,
  SlidersHorizontal,
  SquareTerminal,
  Wallet,
  WifiOff,
} from "lucide-react";
import { Button, FAQ, PricePanel } from "@/components/Shell";
import { Studio } from "@/components/Studio";
import { Compare } from "@/components/Compare";
import { CompatCheck } from "@/components/CompatCheck";
import { checkout, product } from "@/lib/product";
import { pageMeta } from "@/lib/meta";
export const metadata = pageMeta(
  "OwnGen: AI images and videos, made on your own PC",
  "AI image and video generator that runs on your own Windows PC. Pay once. No subscription. No cloud. For Windows 10 and 11 with an NVIDIA GPU.",
  "/",
);
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                name: product.name,
                url: product.site,
              },
              {
                "@type": "SoftwareApplication",
                name: product.name,
                url: product.site,
                applicationCategory: "MultimediaApplication",
                operatingSystem: "Windows 10, Windows 11",
                image: new URL(product.socialImage, product.site).href,
                offers: {
                  "@type": "Offer",
                  price: product.price.replace(/[^0-9.]/g, ""),
                  priceCurrency: "USD",
                  availability: "https://schema.org/InStock",
                  url: checkout,
                },
              },
            ],
          }).replace(/</g, "\\u003c"),
        }}
      />
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <i /> Local AI studio for Windows
            </span>
            <h1>
              AI images and videos, made on <em>your own PC.</em>
            </h1>
            <p>
              Type what you want to see. OwnGen turns it into a picture or a
              short video on your own NVIDIA graphics card. Pay once, and your
              prompts never leave your PC.
            </p>
            <div className="actions">
              <Button href={checkout}>Buy for {product.price}</Button>
              <Link href="/system-requirements" className="text-link">
                Check your PC <ArrowRight size={15} />
              </Link>
            </div>
            <div className="hero-meta">
              <span className="win">
                <b />
                <b />
                <b />
                <b />
              </span>{" "}
              Windows 10 / 11 <span className="meta-divider">/</span>{" "}
              One-time payment
            </div>
          </div>
          <Studio />
        </div>
      </section>
      <div className="trust">
        <div className="wrap">
          <span>
            <Monitor /> Windows 10 / 11
          </span>
          <span>
            <Cpu /> Supported NVIDIA GPUs
          </span>
          <span>
            <Wallet /> One-time purchase
          </span>
          <span>
            <HardDrive /> Local generation
          </span>
        </div>
      </div>
      <section className="wrap section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Inside OwnGen</span>
            <h2>Your desktop studio.</h2>
          </div>
          <Link className="text-link" href="/features">
            All features <ArrowRight size={15} />
          </Link>
        </div>
        <div className="card-grid">
          {[
            [
              SquareTerminal,
              "Your words stay here",
              "Write a prompt and let your own graphics card do the work.",
            ],
            [
              SlidersHorizontal,
              "Find your style",
              "Photo, cinematic, illustration, watercolor, anime, 3D render and more.",
            ],
            [
              FolderDown,
              "Keep your artwork",
              "Save the images you like to your own Pictures folder.",
            ],
          ].map(([Icon, title, body]) => {
            const Symbol = Icon as typeof SquareTerminal;
            return (
              <article className="value-card" key={String(title)}>
                <Symbol />
                <h3>{String(title)}</h3>
                <p>{String(body)}</p>
              </article>
            );
          })}
        </div>
      </section>
      <section className="tint">
        <div className="wrap section local-grid">
          <div>
            <span className="eyebrow">How it works</span>
            <h2>From prompt to picture.</h2>
            <p>
              Activate online and download an AI model once. After that, OwnGen
              works offline, with a license check about once a week when you
              are connected.
            </p>
            <Link className="text-link" href="/how-it-works">
              See the setup guide <ArrowRight size={15} />
            </Link>
          </div>
          <ol className="process">
            {[
              [
                SquareTerminal,
                "Your prompt",
                "Describe the image you have in mind.",
              ],
              [
                CircuitBoard,
                "Your NVIDIA GPU",
                "A local model turns your words into an image.",
              ],
              [ImageIcon, "Your image", "Save your chosen result to your PC."],
            ].map(([Icon, t, p]) => {
              const Symbol = Icon as typeof WifiOff;
              return (
                <li key={String(t)}>
                  <Symbol />
                  <div>
                    <h3>{String(t)}</h3>
                    <p>{String(p)}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
      <section className="wrap section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Why local</span>
            <h2>Your GPU, not someone else’s server.</h2>
          </div>
        </div>
        <Compare />
      </section>
      <section className="tint">
        <div className="wrap section local-grid">
          <div>
            <span className="eyebrow">Compatibility</span>
            <h2>Will it run on your PC?</h2>
            <p>
              OwnGen runs on 64-bit Windows 10 and 11 with an NVIDIA card from
              the GTX 900 series or newer. We recommend {product.system.vramBest}{" "}
              of graphics memory or more and {product.system.ram} of RAM.
            </p>
            <Link className="text-link" href="/system-requirements">
              Full system requirements <ArrowRight size={15} />
            </Link>
          </div>
          <CompatCheck />
        </div>
      </section>
      <section className="wrap section faq-grid">
        <div>
          <span className="eyebrow">FAQ</span>
          <h2>Good to know.</h2>
          <Link className="text-link" href="/faq">
            All questions <ArrowRight size={15} />
          </Link>
        </div>
        <FAQ short />
      </section>
      <section className="wrap final">
        <PricePanel />
      </section>
    </>
  );
}
