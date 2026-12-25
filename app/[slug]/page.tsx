import Link from "next/link";
import { notFound } from "next/navigation";
import { Button, FAQ, PricePanel } from "@/components/Shell";
import { checkout, product, stages } from "@/lib/product";
import { pageMeta } from "@/lib/meta";
import { CompatCheck } from "@/components/CompatCheck";
import {
  Clapperboard,
  Gauge,
  HardDriveDownload,
  ImagePlus,
  Maximize2,
  Palette,
  ShieldCheck,
  WifiOff,
  type LucideIcon,
} from "lucide-react";
const features: [LucideIcon, string, string, string?][] = [
  [
    Palette,
    "Prompts and styles",
    "Describe a picture in your own words and pick a look: photo, cinematic, illustration, watercolor, anime, 3D render and more. Choose square, portrait or wide.",
  ],
  [
    ImagePlus,
    "Start from your own picture",
    "Use a picture you already have as the reference, then change it with a prompt.",
  ],
  [
    Maximize2,
    "Enlarge it four times",
    "Upscale a finished picture to four times its width and height, on your own PC.",
  ],
  [
    Clapperboard,
    "Make short videos",
    "Create a clip from a prompt, or bring a picture to life. An optional download that works best with 6 GB of graphics memory or more; picture to video needs 24 GB of RAM.",
    "Beta",
  ],
  [
    HardDriveDownload,
    "Models that fit your card",
    "OwnGen checks your PC, then offers AI models that suit it. You download them inside the app.",
  ],
  [
    Gauge,
    "Watch, save and revisit",
    "Follow the progress, keep what you like in your Pictures folder and find recent results in History.",
  ],
  [
    ShieldCheck,
    "Private, with a safety filter",
    "Your prompts and pictures stay on your PC. Every picture is checked for adult content there too, and flagged ones are not shown or saved.",
  ],
  [
    WifiOff,
    "Works offline",
    "Once you have activated it and downloaded a model, OwnGen runs without the internet. One key covers one PC, and you can move it later.",
  ],
];
const pages: Record<string, [string, string, string]> = {
  features: [
    "Features",
    "A closer look at the studio.",
    "Everything OwnGen does on your own Windows PC: pictures, styles, upscaling, short videos and more.",
  ],
  "how-it-works": [
    "Setup guide",
    "From purchase to first image.",
    "Six steps to set up OwnGen on your Windows PC. You need the internet for the first setup. After that, it works offline.",
  ],
  "system-requirements": [
    "System requirements",
    "Will it run on your PC?",
    "See what OwnGen needs: Windows 10 or 11, an NVIDIA graphics card, memory, free space and driver version.",
  ],
  pricing: [
    "Pricing",
    "Pay once. Create locally.",
    "OwnGen costs $29.99 once, for one Windows PC. No subscription, no image credits and no monthly fee.",
  ],
  download: [
    "Download guide",
    "Find your installer and key.",
    "Gumroad delivers the OwnGen installer and your license key with your receipt. Keep the receipt so you can get them again.",
  ],
  faq: [
    "FAQ",
    "Your questions, answered.",
    "Answers about graphics cards, video, privacy, working offline, moving your license and refunds.",
  ],
};
export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}
export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = pages[slug];
  return p ? pageMeta(p[0], p[2], "/" + slug) : {};
}
function Rows({
  items,
  numbered = false,
}: {
  items: string[][];
  numbered?: boolean;
}) {
  return (
    <div className="rows">
      {items.map(([t, p], i) => (
        <section className="row" key={t}>
          {numbered && <span className="step">0{i + 1}</span>}
          <div>
            <h2>{t}</h2>
            <p>{p}</p>
          </div>
        </section>
      ))}
    </div>
  );
}
function Requirements() {
  const sys = product.system;
  return (
    <>
      <h2>Quick check</h2>
      <CompatCheck />
      <h2>What OwnGen needs</h2>
      <dl className="specs">
        {[
          ["Operating system", sys.os],
          ["Graphics", sys.gpu],
          ["NVIDIA driver", sys.driver],
          ["Graphics memory", sys.vramBest + " or more · " + sys.vram + " can run it"],
          ["RAM", sys.ram + " or more · 24 GB for picture to video"],
          ["Free disk space", "About " + sys.disk],
          ["Internet", "For setup and downloads"],
        ].map(([t, v]) => (
          <div key={t}>
            <dt>{t}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <h2>Cards we have tested</h2>
      <p>
        Two so far, both in laptops: a GeForce RTX 3050 with 4 GB, for pictures
        only, and a GeForce RTX 4060 with 8 GB. Other NVIDIA cards from the GTX
        900 series up pass the app’s own check but have not been tested yet.
        Video is in beta and has been tested far less than pictures.
      </p>
      <h2>Find your PC’s specifications</h2>
      <Rows
        numbered
        items={[
          [
            "Windows version and RAM",
            "Open Settings → System → About. Check Windows specifications, System type and Installed RAM.",
          ],
          [
            "Graphics card and VRAM",
            "Press Ctrl + Shift + Esc to open Task Manager. Select Performance → GPU. Note the NVIDIA model name and the total dedicated GPU memory.",
          ],
          [
            "Free space",
            "Open File Explorer → This PC. Check available space on the drive where you plan to install OwnGen and its models.",
          ],
        ]}
      />
    </>
  );
}
function Body({ slug }: { slug: string }) {
  switch (slug) {
    case "features":
      return (
        <>
          <div className="feature-grid">
            {features.map(([Icon, t, body, tag]) => (
              <article className="value-card" key={t}>
                <Icon aria-hidden="true" />
                {tag && <span className="pill">{tag}</span>}
                <h2>{t}</h2>
                <p>{body}</p>
              </article>
            ))}
          </div>
          <div className="related">
            <Button href={checkout}>Buy for {product.price}</Button>
            <Link href="/system-requirements">Check your PC →</Link>
          </div>
        </>
      );
    case "how-it-works":
      return (
        <>
          <Rows numbered items={stages} />
          <div className="note">
            When you are online, OwnGen rechecks your key about once a week.
            Your prompts and pictures stay on your PC.
          </div>
          <div className="related">
            <Button href={checkout}>Buy for {product.price}</Button>
            <Link href="/system-requirements">Check your PC →</Link>
          </div>
        </>
      );
    case "system-requirements":
      return <Requirements />;
    case "pricing":
      return (
        <>
          <PricePanel />
          <h2>What the purchase covers</h2>
          <p>
            OwnGen version 1 for Windows, with images and videos from one
            window, and a license key for one PC that you can move later. You
            need the internet to activate it and download an AI model.
          </p>
          <p>
            Future major versions are not promised as part of this purchase. You
            pay and download on Gumroad.
          </p>
          <div className="related">
            <Link href="/download">How delivery works →</Link>
            <Link href="/legal/refunds">Refund policy →</Link>
          </div>
        </>
      );
    case "download":
      return (
        <>
          <Rows
            numbered
            items={[
              [
                "Open your Gumroad receipt",
                "Look for the receipt in the inbox used at checkout. Check spam if it’s missing. Follow the link to view the product content.",
              ],
              [
                "Retrieve the files and key",
                "Download the Windows installer from your purchased product. Keep the license key from the same Gumroad content page handy. You can also open the purchase from your Gumroad Library.",
              ],
              [
                "Activate and download a model",
                "Install on a supported PC and connect to the internet. If a key is missing or activation fails, contact support with your receipt reference and the error message. Keep the full key private.",
              ],
            ]}
          />
          <div className="related">
            <Button href="https://gumroad.com/library">
              Open Gumroad Library
            </Button>
            <Link href="/support">Get support →</Link>
          </div>
        </>
      );
    case "faq":
      return (
        <>
          <FAQ />
          <Button href="/support" secondary>
            Contact support
          </Button>
        </>
      );
  }
}
export default async function InformationPage({ params }: Props) {
  const { slug } = await params;
  const p = pages[slug];
  if (!p) notFound();
  return (
    <div className="wrap inner">
      <div className="intro">
        <span className="eyebrow">
          <i />
          {p[0]}
        </span>
        <h1>{p[1]}</h1>
        <p>{p[2]}</p>
      </div>
      <div className="reading">
        <Body slug={slug} />
      </div>
    </div>
  );
}
