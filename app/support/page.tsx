import Link from "next/link";
import { product } from "@/lib/product";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Support", "Contact OwnGen Limited for installation, activation, licence transfers, purchases and product support.", "/support");

const topics = [
  ["Installation and compatibility", "Tell us your Windows version, GPU model, driver version and the step where installation or generation fails."],
  ["Licence and activation", "Include your order reference and the exact activation message. Never send your full licence key in a public post."],
  ["Device transfer", "Explain why you need to move your one-PC licence. We may ask for reasonable purchase verification."],
  ["Purchase and refunds", "Use your Gumroad receipt or account to submit a refund request. Email us if you cannot locate the purchase."],
];

export default function SupportPage() {
  return (
    <div className="wrap inner">
      <div className="intro">
        <span className="eyebrow"><i /> OwnGen Limited</span>
        <h1>How can we help?</h1>
        <p>Contact our support team for help with OwnGen, your licence or a purchase.</p>
      </div>
      <div className="reading">
        {topics.map(([title, body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}
        <h2>Contact support</h2>
        <p>Email us with a short description of the issue and any relevant order or support reference.</p>
        <p><a className="mail" href={"mailto:" + product.support + "?subject=OwnGen%20Support"}>{product.support}</a></p>
        <p>Publisher: OwnGen Limited, 12 Garki Road, Abuja, Nigeria.</p>
        <p>For refund requests, please use Gumroad first. See our <Link href="/legal/refunds">Refund Policy</Link>.</p>
        <p>For privacy requests, see our <Link href="/legal/privacy">Privacy Notice</Link>.</p>
      </div>
    </div>
  );
}
