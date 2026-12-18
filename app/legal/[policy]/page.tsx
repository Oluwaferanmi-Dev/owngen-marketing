import Link from "next/link";
import { notFound } from "next/navigation";
import { policies, product } from "@/lib/product";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ policy: string }> };
type Section = { title: string; paragraphs?: string[]; bullets?: string[] };

const common = {
  publisher: "OwnGen Limited",
  address: "12 Garki Road, Abuja, Nigeria",
  email: product.support,
};

const documents: Record<string, { updated: string; intro: string; sections: Section[] }> = {
  terms: {
    updated: "13 December 2026",
    intro: "These Terms govern your access to the OwnGen website and desktop software. By downloading, installing, activating or using OwnGen, you agree to these Terms. If you do not agree, do not use the software.",
    sections: [
      { title: "1. Publisher and eligibility", paragraphs: ["OwnGen is published by OwnGen Limited, " + common.address + ". You must be legally able to enter a binding agreement in your location. The software is intended for users who are at least 18 years old."] },
      { title: "2. Licence and activation", paragraphs: ["A completed purchase grants a personal, limited, non-exclusive, non-transferable licence to install and use the purchased release on one active PC, subject to the product page and applicable law. The licence is not a sale or transfer of ownership of the software.", "Initial activation requires an internet connection. The software may periodically contact the licensing service to validate the licence. You can move your licence yourself: open OwnGen on the old PC, choose Settings → Deactivate this PC, then activate the new PC with the same key. If the old PC is lost or broken, ask support to free the key; transfers through support are subject to verification and reasonable abuse-prevention controls, and a key can move between PCs only a limited number of times in a month. Do not share, resell, publish or sublicense your key.", "OwnGen rechecks your licence about once a week while online. Being offline, or the licensing service being unavailable, does not stop OwnGen working. A key stops working on a PC only when the service confirms that the purchase was refunded or charged back, that the key is now active on another PC, or that the key is not valid."] },
      { title: "3. Price, payment and delivery", paragraphs: ["The planned standard price is US$29.99 for a one-PC licence. The price, taxes (if applicable), payment terms and delivery details displayed at checkout control the transaction. Payments and key delivery are handled through the checkout provider identified on the purchase page. Do not purchase from unofficial sellers."] },
      { title: "4. Your content and responsibility", paragraphs: ["You are responsible for the prompts, input images and other material you submit, and for reviewing outputs before using or sharing them. You must have the rights and permissions needed for your inputs and intended uses. AI outputs may be inaccurate, unexpected, similar to existing works or unsuitable for a particular purpose; do not assume an output is unique, truthful or cleared for commercial use. Prompts, pictures and clips you make stay on your PC; we do not receive them."] },
      { title: "5. Acceptable use", paragraphs: ["You must comply with the Content Policy and all laws that apply to you. You may not use OwnGen to exploit or endanger a person, create or distribute child sexual abuse material, create non-consensual intimate imagery, impersonate or defraud others, infringe rights, or facilitate violence or other unlawful conduct. You may not try to switch off, bypass or trick OwnGen's safety filter.", "OwnGen checks each finished picture on your PC for adult content and does not save or show pictures it flags; if the check cannot run, no picture is shown or saved. The filter can be wrong in either direction: it may block a harmless picture, and it does not guarantee that nothing inappropriate is made or remove your responsibility under these Terms.", "Some features start from a picture you choose (starting-picture editing and Picture to video). Only use pictures you own or have permission to use, and do not use a picture of a real person without that person's consent."] },
      { title: "6. Software, models and third-party components", paragraphs: ["OwnGen, its software, branding and documentation are protected by intellectual-property laws. The software may download or use third-party models and components that are subject to separate licences and terms. Those terms govern the relevant third-party materials; you are responsible for reviewing and complying with them. The models OwnGen downloads are, as listed in the notices file shipped with the app, mostly published under the Apache-2.0 licence; those licences apply to the model files, and we do not promise that any particular output is free of third-party rights. We do not grant rights that belong to third parties."] },
      { title: "7. Updates, availability and security", paragraphs: ["We may provide updates, patches, model compatibility changes or discontinue features. Some features or licensing functions may require an internet connection or third-party services and may not always be available. Keep your operating system, drivers and security software up to date, and maintain backups of your files. Downloading an update requires an active licence on your PC; the copy you have installed keeps working without further updates.", "OwnGen needs a 64-bit Windows 10 or 11 PC with a supported NVIDIA graphics card, and whether a particular card works also depends on its driver and the rest of your PC. Picture to video is a beta feature that needs a graphics card with 8 GB of memory and a PC with 24 GB of RAM; OwnGen tells you if your PC is below that. Speed and quality vary between PCs."] },
      { title: "8. Suspension and termination", paragraphs: ["We may suspend or revoke a licence where reasonably necessary to address fraud, chargebacks, unauthorised key sharing, security risks or material breach of these Terms. Where practical, we will provide a reason and an opportunity to resolve an issue. A mistaken suspension can be raised with support. Termination does not remove rights or remedies that cannot lawfully be excluded."] },
      { title: "9. Disclaimers and liability", paragraphs: ["To the extent permitted by law, the software is provided on an as-available basis and we do not promise uninterrupted operation, error-free output, compatibility with every PC or that generated content will meet your requirements. Nothing in these Terms excludes a statutory consumer right or liability that cannot legally be excluded. Subject to that, OwnGen Limited is not liable for indirect or consequential loss, loss of profits, data or business opportunity arising from use of the software."] },
      { title: "10. Governing law and changes", paragraphs: ["These Terms are governed by the laws of the Federal Republic of Nigeria, subject to mandatory consumer protections that apply where you live. Disputes are subject to the jurisdiction of competent Nigerian courts, without limiting any mandatory rights. We may update these Terms by publishing a revised version with a new effective date. Material changes will be communicated where reasonably practicable."] },
      { title: "11. Contact", paragraphs: ["Questions or complaints about these Terms: " + common.email + "."] },
    ],
  },
  privacy: {
    updated: "13 December 2026",
    intro: "This notice explains how OwnGen Limited handles personal information in connection with the OwnGen website, desktop application, licence activation and customer support. It is intended to be read with the Nigeria Data Protection Act 2023 and applicable Nigeria Data Protection Commission requirements.",
    sections: [
      { title: "1. Who is responsible", paragraphs: ["Data controller: OwnGen Limited, " + common.address + ". Privacy contact: " + common.email + "."] },
      { title: "2. Information we may process", bullets: ["Purchase and entitlement information supplied through the checkout provider, such as an order or receipt reference, product purchased and licence status. Payment card and bank details are handled by the checkout provider; OwnGen does not ask you to email payment credentials.", "Licence information. When you activate, and about once a week afterwards while online, the app sends the licensing service your licence key and a device identifier. The device identifier is a one-way hash made from a Windows machine ID; it does not contain your PC's name, your username or your files. The service checks the key with the checkout provider and keeps a hash of the key (not the key itself), the device identifier hash, the sale reference, the app version, and the times of activations, deactivations and refunds, to allow one active PC per key, stop refunded or charged-back keys and process a device transfer. Your key is saved on your PC, encrypted with Windows where Windows allows it.", "Support and complaint information you choose to send, including your email address, message, attachments and correspondence history.", "Basic technical and security information generated when you visit the website or use online licensing endpoints, such as request metadata, timestamps and diagnostic information, to the extent collected by the relevant hosting or service providers. The precise fields depend on the service configuration."] },
      { title: "3. Prompts, images and local processing", paragraphs: ["OwnGen is designed to run image generation on your own computer. Prompts, input images and generated images are processed and saved locally by the desktop application as part of normal generation. Do not send prompts or images to support unless they are necessary to explain an issue. Licensing requests are separate from image generation. This notice does not claim that every optional feature or future release has identical data flows; consult in-app notices and release documentation for any feature that changes processing."] },
      { title: "4. What the app sends, and to whom", paragraphs: ["The app has no analytics, advertising or crash-reporting service, and nothing about your prompts, pictures, clips or history is sent to us. The content safety filter runs entirely on your PC; no picture is uploaded to check it.", "To check for an update, the app asks the licensing service for the newest version, which does not identify you. To download an update it sends the signed licence pass saved on your PC; the service checks the pass and redirects you to a short-lived download link.", "The engine and the AI models you choose to download come from third-party services, mainly Hugging Face and GitHub, and a Microsoft runtime may come from Microsoft. Like any download, those services can see your internet address and what you downloaded under their own privacy policies; we do not receive that information. Logs and settings stay in OwnGen's data folder on your PC unless you choose to send a log to support."] },
      { title: "5. Purposes and lawful bases", paragraphs: ["We use information to provide the purchased licence and software, verify purchases and activations, manage device transfers, provide support, secure our systems, prevent fraud and comply with legal obligations. Depending on the activity, the lawful basis may be performance of a contract, compliance with a legal obligation, legitimate interests balanced against your rights, or consent where consent is required. We will not treat consent as the basis where another lawful basis applies."] },
      { title: "6. Service providers and international transfers", paragraphs: ["We may share relevant information with service providers that help operate the website, checkout and payment, licence validation, email and customer support, and with professional advisers or public authorities where legally required. The checkout provider processes payment and purchase information under its own privacy notice. The licensing service runs on Cloudflare, which processes requests (including internet addresses) to deliver them and to limit abuse. Some providers may process information outside Nigeria. Where a cross-border transfer occurs, we will use a transfer mechanism and safeguards required by applicable data-protection law. We do not sell personal information."] },
      { title: "7. Retention", paragraphs: ["We keep personal information only for as long as reasonably necessary for the purposes described above, including the duration of the licence, support and dispute handling, security and fraud prevention, and applicable accounting or legal recordkeeping requirements. Retention periods depend on the type of record and legal obligations. You may ask us for more information about the retention period applicable to your information. Because we hold only a hash of your key, include the key from your receipt when you ask us to find or delete your licence records; deleting them means a key may need to be reactivated."] },
      { title: "8. Security", paragraphs: ["We use reasonable technical and organisational measures intended to protect information against unauthorised access, loss, alteration or disclosure. No internet transmission or storage system can be guaranteed completely secure. Please do not send passwords, full payment-card details or one-time codes to support."] },
      { title: "9. Your rights", paragraphs: ["Subject to applicable law and its conditions, you may request access to your personal data, correction, erasure, restriction or objection to processing, withdraw consent where processing is based on consent, and exercise applicable data-portability rights. You may also complain to the Nigeria Data Protection Commission. Contact " + common.email + " to make a request. We may need to verify your identity and will respond within the time required by law."] },
      { title: "10. Children", paragraphs: ["OwnGen is not designed for children and is intended for adults. We do not knowingly seek to collect children's personal information. If you believe a child has provided personal information to us, contact support so we can assess and take appropriate action."] },
      { title: "11. Changes and contact", paragraphs: ["We may update this notice when our practices or legal requirements change. The updated date appears above. Privacy requests and questions: " + common.email + "."] },
    ],
  },
  refunds: {
    updated: "17 December 2026",
    intro: "You can have your money back within 14 days of buying OwnGen, for any reason. If OwnGen will not run properly on a PC that meets its stated requirements and we cannot fix it, you can have a refund for up to 30 days. This policy does not remove any consumer rights that apply by law.",
    sections: [
      { title: "1. How to ask", paragraphs: ["Use the refund option on your Gumroad purchase receipt or in your Gumroad library for the transaction. If you cannot reach the purchase page, email " + common.email + " with your order or receipt reference and, if you can, a line about what went wrong. A reason is welcome because it helps us improve OwnGen, but it is not required for a refund within 14 days. Do not send full card numbers or banking passwords.", "We aim to reply within a few business days. The refund goes back to the payment method you used, through Gumroad; how soon it appears depends on your bank or card provider."] },
      { title: "2. The 14-day refund", paragraphs: ["Within 14 days of purchase we will refund you for any reason, without needing you to prove a fault."] },
      { title: "3. If OwnGen does not run on your PC (up to 30 days)", paragraphs: ["OwnGen needs a 64-bit Windows 10 or 11 PC with a supported NVIDIA graphics card and enough memory and disk space. If your PC meets the requirements on the website and OwnGen still will not install, activate or make pictures after we have tried to help, we will refund you up to 30 days after purchase. Please contact us first so that we can try to fix the problem; this is not required if you would simply rather have a refund within the first 14 days.", "Video is a beta feature. It works from a 4 GB graphics card, but works best with 6 GB or more (8 GB or more for Picture to video, higher quality text video and video with sound, which also need 24 GB of RAM). OwnGen warns you when your card is below that, and slow, poor or failed video on a smaller card is not by itself a fault."] },
      { title: "4. After the refund window", paragraphs: ["Outside those windows, contact us anyway. We look at each case, for example a duplicate or mistaken purchase, non-delivery, or a problem that began later, but we cannot promise a refund. We may decline a refund where a key has clearly been shared or sold on, or where the same buyer has repeatedly bought and refunded OwnGen."] },
      { title: "5. Statutory rights", paragraphs: ["Nothing in this policy limits mandatory rights or remedies available under applicable consumer-protection law, including rights relating to misleading representations, defective or non-conforming digital products, or other circumstances where a refund or remedy is legally required. Where this policy conflicts with a mandatory legal right, the law prevails."] },
      { title: "6. Your licence after a refund", paragraphs: ["When a purchase is refunded, its key stops working. OwnGen notices the next time it rechecks the key, which happens about weekly while online, so the app may keep working on that PC for up to about a week. Please uninstall OwnGen once you have been refunded. Pictures and clips you already made remain yours."] },
      { title: "7. Chargebacks and access", paragraphs: ["If something is wrong with your purchase, please email us first: we can usually fix it faster than your bank can. If a payment is disputed or reversed, the licence may be suspended while the transaction is reviewed, in the same way a refund ends it. If a dispute is resolved in your favour and the purchase remains valid, contact support with the outcome so access can be reviewed. We will not treat a payment reversal as proof of misconduct without considering the available transaction information."] },
      { title: "8. Contact", paragraphs: ["Gumroad is the purchase channel for refund requests. For help locating the correct transaction or resolving an issue, contact " + common.email + "."] },
    ],
  },
  "content-policy": {
    updated: "13 December 2026",
    intro: "OwnGen is a creative tool. You are responsible for how you use it and for ensuring that your prompts, input material and generated outputs comply with this policy and applicable law.",
    sections: [
      { title: "1. Prohibited content and conduct", bullets: ["Any sexual or exploitative content involving a minor, including fictional depictions; never upload, generate, possess or distribute child sexual abuse material.", "Non-consensual intimate imagery, sexual deepfakes, or sexual content depicting an identifiable person without their freely given permission.", "Threats, targeted harassment, stalking, doxxing, or content intended to intimidate or endanger a real person.", "Fraud, scams, impersonation, identity theft, deceptive evidence, or content intended to facilitate unlawful activity.", "Content that infringes copyright, trademarks, privacy, publicity or other rights, where you do not have the necessary permission or legal basis.", "Content that promotes or facilitates violence, exploitation, trafficking, or other serious unlawful harm."] },
      { title: "2. The safety filter and adult content", paragraphs: ["OwnGen checks every finished picture on your own PC for adult content. Pictures it flags are not saved or shown, and if the check cannot run, no picture is shown or saved. OwnGen is not designed to make adult content. The filter is automatic: it can wrongly block a harmless picture and it can miss things, so it does not replace your responsibility under this policy. Trying to switch off, bypass or trick the filter is a breach of this policy."] },
      { title: "3. Pictures of real people", paragraphs: ["Some features start from a picture you choose (starting-picture editing and Picture to video). Use only pictures that you own or have permission to use. Do not use a photo of a real person to make sexual content, to deceive others about what that person said or did, or to harass them, and do not use a photo of a real person at all without their consent."] },
      { title: "4. Consent, rights and accuracy", paragraphs: ["Obtain permission before using another person's likeness, private material or protected work where required. Do not present synthetic images as authentic documentary evidence or use them to mislead people. You are responsible for checking outputs and for complying with laws and platform rules before publishing or commercialising them."] },
      { title: "5. Reporting and enforcement", paragraphs: ["Report suspected policy violations, non-consensual intimate imagery or child-safety concerns through our reporting page at /report-intimate-image or by emailing " + common.email + ". Include the relevant URL or file context, a description of the concern and a safe way to contact you. Do not attach illegal sexual imagery involving minors. We may preserve relevant information, restrict access, disable a licence or refer matters to competent authorities where appropriate and lawful."] },
      { title: "6. Limits of moderation", paragraphs: ["OwnGen is primarily a locally run desktop tool. We may not see or review content created or stored only on your device. This policy does not mean every generated output is monitored. We will review reports and information brought to our attention and take action within our control."] },
      { title: "7. Contact", paragraphs: ["Policy questions and reports: " + common.email + "."] },
    ],
  },
  complaints: {
    updated: "13 December 2026",
    intro: "We want to hear about problems with OwnGen, purchases, licensing, privacy or support. This page explains how to raise a complaint with OwnGen Limited.",
    sections: [
      { title: "1. How to complain", paragraphs: ["Email " + common.email + " with the subject “OwnGen complaint”. Include a clear description of the issue, relevant dates, your preferred outcome and any order or support reference. Please do not include passwords, one-time codes or full payment-card details."] },
      { title: "2. What happens next", paragraphs: ["We aim to acknowledge a complaint within 5 business days and to give you a clear written response, with any next steps, within 30 days. Complex matters may take longer; we will tell you if more time is needed. If you are not satisfied with the response you may reply and ask for it to be looked at again by someone other than the person who first answered, where that is practicable."] },
      { title: "3. Privacy complaints", paragraphs: ["If your complaint concerns personal data, identify the information and processing you are concerned about and the action you are requesting. You may also lodge a complaint with the Nigeria Data Protection Commission where permitted by law."] },
      { title: "4. Refund and licence problems", paragraphs: ["A request for a refund is handled under the Refund Policy and, for most purchases, through Gumroad. A key that stopped working, or that is shown as already in use, can usually be solved faster by support than through a formal complaint: email us the key from your receipt."] },
      { title: "5. Safety and content concerns", paragraphs: ["A concern about intimate imagery or the safety of a child is not a complaint about our service: use the reporting page at /report-intimate-image, which is handled with priority."] },
      { title: "6. Consumer complaints", paragraphs: ["This internal process does not prevent you from exercising statutory consumer rights or contacting a competent consumer-protection authority."] },
      { title: "7. Publisher details", paragraphs: [common.publisher + ", " + common.address + ". Email: " + common.email + "."] },
    ],
  },
};

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(policies).map((policy) => ({ policy }));
}
export async function generateMetadata({ params }: Props) {
  const { policy } = await params;
  const p = policies[policy as keyof typeof policies];
  return p ? pageMeta(p[0], p[1], "/legal/" + policy) : {};
}
export default async function Policy({ params }: Props) {
  const { policy } = await params;
  const meta = policies[policy as keyof typeof policies];
  const doc = documents[policy];
  if (!meta || !doc) notFound();
  return (
    <div className="wrap inner">
      <div className="intro">
        <span className="eyebrow"><i /> OwnGen Limited · Effective {doc.updated}</span>
        <h1>{meta[0]}</h1>
        <p>{doc.intro}</p>
      </div>
      <div className="reading">
        {doc.sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.bullets && <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
          </section>
        ))}
        <div className="related">
          <Link href="/support">Support →</Link>
          <Link href="/report-intimate-image">Report a safety concern →</Link>
        </div>
      </div>
    </div>
  );
}
