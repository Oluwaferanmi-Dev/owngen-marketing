import Link from "next/link";
import { product } from "@/lib/product";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Report intimate imagery or a safety concern", "How to report non-consensual intimate imagery, child-safety concerns or other harmful content connected with OwnGen.", "/report-intimate-image");

export default function ReportPage() {
  return (
    <div className="wrap inner">
      <div className="intro">
        <span className="eyebrow"><i /> Safety and reporting</span>
        <h1>Report intimate imagery or a safety concern</h1>
        <p>If you believe OwnGen has been used to create or distribute non-consensual intimate imagery, exploitative material or other harmful content, contact us so we can assess the report.</p>
      </div>
      <div className="reading">
        <h2>How to report</h2>
        <ol>
          <li>Email <a className="mail" href={"mailto:" + product.support + "?subject=Urgent%20OwnGen%20Safety%20Report"}>{product.support}</a> with the subject “Urgent OwnGen Safety Report”.</li>
          <li>Describe the concern, identify the relevant OwnGen page, account, transaction or publicly accessible URL where possible, and explain why it should be reviewed.</li>
          <li>Tell us whether you are the person depicted, an authorised representative, or reporting another concern, and provide a safe contact method.</li>
        </ol>
        <h2>Important safety guidance</h2>
        <ul>
          <li>Do not email, upload or forward child sexual abuse material or other illegal sexual imagery. Provide contextual details and links only where safe and lawful.</li>
          <li>Do not redistribute intimate imagery as evidence. Share only the minimum information needed to identify the concern.</li>
          <li>If someone is in immediate danger, contact local emergency services or law enforcement.</li>
        </ul>
        <h2>What we do</h2>
        <p>We assess reports within the scope of services we operate, may request clarification, and may restrict access, disable a licence, preserve relevant records or refer matters to competent authorities where appropriate and lawful. OwnGen is primarily a locally run desktop application, so we may not have access to images or prompts stored only on a user&apos;s device.</p>
        <p>We will handle reporter information in line with our <Link href="/legal/privacy">Privacy Notice</Link>. For other product questions, visit <Link href="/support">Support</Link>.</p>
        <p>Publisher: OwnGen Limited, 12 Garki Road, Abuja, Nigeria.</p>
      </div>
    </div>
  );
}
