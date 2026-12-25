import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import { checkout, faqs, nav, policies, product } from "@/lib/product";
import { MobileMenu } from "./Menu";
export function Logo({ eager = false }: { eager?: boolean }) {
  return (
    <Link href="/" className="logo">
      <Image
        src={product.logo}
        width={150}
        height={38}
        alt="OwnGen home"
        loading={eager ? "eager" : "lazy"}
        unoptimized
      />
    </Link>
  );
}
export function Header() {
  return (
    <header>
      <div className="wrap header-inner">
        <Logo eager />
        <nav className="desktop-nav" aria-label="Primary">
          {nav.map(([t, p]) => (
            <Link key={p} href={p}>
              {t}
            </Link>
          ))}
        </nav>
        <a className="header-cta" href={checkout}>
          Buy OwnGen <ArrowUpRight size={16} />
        </a>
        <MobileMenu />
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap foot-grid">
        <div>
          <Logo />
          <p>AI images and videos, made on your own PC.</p>
        </div>
        {[
          ["Product", nav],
          [
            "Help",
            [
              ["Download", "/download"],
              ["FAQ", "/faq"],
              ["Support", "/support"],
            ],
          ],
          [
            "Policies",
            [
              ...Object.entries(policies).map(([k, [v]]) => [v, "/legal/" + k]),
              ["Report an intimate image", "/report-intimate-image"],
            ],
          ],
        ].map(([title, items]) => (
          <div key={String(title)}>
            <strong>{String(title)}</strong>
            {(items as readonly (readonly string[])[]).map(([t, p]) => (
              <Link href={p} key={p}>
                {t}
              </Link>
            ))}
          </div>
        ))}
      </div>
      <p className="wrap foot-note">
        Published by OwnGen Limited, for people aged 18 and over. Windows is a
        trademark of Microsoft. NVIDIA is a trademark of NVIDIA Corporation.
        OwnGen is not affiliated with either.
      </p>
    </footer>
  );
}
export function Button({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
}) {
  const className = secondary ? "btn secondary" : "btn primary";
  return href.startsWith("https://") ? (
    <a className={className} href={href}>
      {children}
      <ArrowUpRight size={16} />
    </a>
  ) : (
    <Link className={className} href={href}>
      {children}
      <ArrowRight size={16} />
    </Link>
  );
}
export function PricePanel() {
  return (
    <div className="price-panel">
      <div>
        <span className="eyebrow">
          <i /> OwnGen for Windows
        </span>
        <h2>One PC. One purchase.</h2>
        <p>
          Make images and videos on your own PC. No subscription, no credits
          and no cloud.
        </p>
        <ul className="included">
          <li>
            <Check size={15} aria-hidden="true" /> Windows installer
          </li>
          <li>
            <Check size={15} aria-hidden="true" /> License key for one PC, movable
          </li>
          <li>
            <Check size={15} aria-hidden="true" /> No subscription or credits
          </li>
          <li>
            <Check size={15} aria-hidden="true" /> Prompts stay on your PC
          </li>
        </ul>
      </div>
      <div className="price-action">
        <div>
          <b>{product.price}</b>
          <small> USD · one-time</small>
        </div>
        <Button href={checkout}>Buy on Gumroad</Button>
        <small>
          See the <Link href="/legal/refunds">refund policy</Link>
        </small>
      </div>
    </div>
  );
}
export function FAQ({ short = false }: { short?: boolean }) {
  return (
    <div className="accordion">
      {(short ? faqs.slice(0, 4) : faqs).map(([q, a]) => (
        <details key={q}>
          <summary>
            {q}
            <Plus size={19} />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
