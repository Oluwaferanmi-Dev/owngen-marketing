// Policy text for /legal/<policy>. Facts here must match the desktop app and the licence service (see the notes in each section).
// Drafted for the publisher's approval: the page shows them as "effective when sales open" until the publisher publishes them.
export type PolicyBody = { updated: string; sections: [heading: string, paragraphs: string[]][] };

const SUPPORT = "the OwnGen support address";

export const policyText: Record<string, PolicyBody> = {
  terms: {
    updated: "17 December 2026",
    sections: [
      ["About these terms", [
        "OwnGen is a Windows program that makes pictures and short video clips on your own computer. It is published by the seller of OwnGen on Gumroad (“we”, “us”). By activating OwnGen you agree to these terms. If you do not agree, do not activate it, and ask for a refund under the Refund policy.",
      ]],
      ["Your licence", [
        "When you buy OwnGen you pay once and receive a licence key. The key gives you a personal, non-exclusive, non-transferable licence to use OwnGen on one PC at a time, for personal or business use.",
        "To move OwnGen to another PC, open it on the old PC and choose Settings → Deactivate this PC, then activate the new PC with the same key. If the old PC is lost or broken, contact support and we will free the key. A key can move between PCs a limited number of times in a month; support can help beyond that.",
        "You may not share or sell your key, resell or redistribute the installer or the app, or remove or work around the licence check. You may not reverse engineer the app except where the law gives you that right regardless of this clause.",
      ]],
      ["Your pictures and videos", [
        "As between you and us, you own what you create with OwnGen. We claim no rights in it and we never receive it: prompts, pictures and clips stay on your PC.",
        "You are responsible for what you create and how you use it, including the rights of other people and the laws that apply to you. OwnGen downloads AI models made by other people. Their licences (mostly Apache-2.0) are listed in the notices file that comes with the app, and they apply to those model files. We do not promise that any particular output is free of third-party rights.",
      ]],
      ["What you must not do", [
        "You must not use OwnGen to make or try to make: sexual content involving anyone under 18; intimate or sexual images of a real person without their consent; images or video that falsely present a real person as saying or doing something, in order to deceive or harm; content that harasses, threatens or defrauds anyone; or anything else that is illegal where you live.",
        "You must not try to switch off, bypass or trick OwnGen’s safety filter.",
        "OwnGen is intended for adults aged 18 or over.",
      ]],
      ["The safety filter", [
        "OwnGen checks each finished picture on your PC for adult content and does not save or show pictures it flags. If the check cannot run, no picture is shown or saved. The filter can be wrong in both directions: it may block a harmless picture, and it is not a guarantee that nothing inappropriate is made. It does not remove your responsibility under these terms.",
      ]],
      ["Pictures of real people", [
        "Some features start from a picture you choose (starting-picture editing and Picture to video). Only use pictures that you own or have permission to use, and do not use a picture of a real person without that person’s consent.",
      ]],
      ["Requirements and beta features", [
        "OwnGen needs a 64-bit Windows 10 or 11 PC with a supported NVIDIA graphics card. The memory and disk figures on the website and in the app are what we tested or aim for, and whether a particular card works also depends on its driver and the rest of your PC. Picture to video is a beta feature that needs a graphics card with 8 GB of memory and a PC with 24 GB of RAM. Speed and quality vary between PCs.",
        "If OwnGen will not run on a PC that meets its stated requirements and we cannot fix it, you can have a refund (see the Refund policy).",
      ]],
      ["Internet use", [
        "OwnGen uses the internet to activate your key and check it again from time to time, to download the engine and models you ask for (from third-party services such as Hugging Face and GitHub), to check for updates, and to download a Microsoft runtime if your PC lacks it. The Privacy notice lists what is sent. Once set up, making pictures and clips works offline.",
      ]],
      ["Updates", [
        "We publish updates for OwnGen as we see fit, and updates to the current version are included in the price. We do not promise any particular feature, release date or support period. The copy you have installed keeps working without further updates.",
      ]],
      ["Licence checks, refunds and ending the licence", [
        "OwnGen rechecks your key about once a week when it is online. Being offline, or the licence service being unavailable, never stops OwnGen working. A key stops working on a PC only when the service confirms that the purchase was refunded or charged back, that the key is now active on another PC, or that the key is not valid.",
        "We may end your licence if you seriously or repeatedly break these terms. If we end it for any other reason, we will refund you.",
      ]],
      ["No warranty and limits on our liability", [
        "OwnGen is provided “as is”. The law of your country may give you rights that cannot be removed by a contract, and nothing here removes them. Subject to that, we are not liable for lost profits, lost data or indirect losses, and our total liability for anything arising from OwnGen is limited to the price you paid for it. Nothing here limits liability that the law does not allow to be limited, such as for death or personal injury caused by negligence, or for fraud.",
        "AI models can produce wrong, odd or unwelcome results. Check what you make before you rely on it or share it.",
      ]],
      ["Changes to these terms", [
        "We may update these terms for future use of OwnGen. The date at the top of this page shows the latest version. A change that matters will not apply to a purchase you have already made if it makes your position worse, unless the law requires the change.",
      ]],
      ["Law and contact", [
        "These terms are governed by the law of the place where the publisher is based, without taking away the protection of mandatory consumer law where you live. Questions about these terms go to " + SUPPORT + ".",
      ]],
    ],
  },

  privacy: {
    updated: "17 December 2026",
    sections: [
      ["The short version", [
        "OwnGen runs on your own PC. Your prompts, pictures, video clips and history stay on your PC and are never sent to us. The app has no analytics, advertising or crash-reporting service. We only handle the small amount of data needed to sell you OwnGen, check that your key is valid on one PC, and deliver updates.",
      ]],
      ["Who is responsible", [
        "The publisher of OwnGen (the seller on the Gumroad product page) decides how the data below is used. Contact " + SUPPORT + " with any question or request about it.",
      ]],
      ["Your purchase (Gumroad)", [
        "You buy OwnGen from Gumroad. Gumroad takes your payment and handles your payment details; we never see your card. Gumroad gives us purchase information, which can include your email address, your name, the sale reference and whether the sale was refunded or disputed. Gumroad’s own privacy policy applies to what it collects.",
        "We use this to give support, handle refunds and prevent misuse. We do not sell it or use it for advertising.",
      ]],
      ["Activation and licence checks", [
        "When you activate, and about once a week afterwards while online, the app sends our licence service your licence key and a device identifier. The device identifier is a one-way hash made from a Windows machine ID: it does not contain your PC’s name, your username or your files.",
        "The service checks the key with Gumroad and keeps: a hash of the key (not the key itself), the device identifier hash, the Gumroad sale reference, the app version, and the times of activations, deactivations and refunds. It uses these to allow one active PC per key, to stop keys that were refunded or charged back, and to help you if you move PCs.",
        "Your key is saved on your PC and is encrypted with Windows where Windows allows it.",
      ]],
      ["Updates", [
        "When the app checks for an update it asks our service for the newest version, which does not identify you. To download an update it sends the signed licence pass saved on your PC. The service checks the pass, then sends you to a short-lived download link.",
      ]],
      ["Downloads from other services", [
        "The engine and AI models you choose to download come from third-party services, mainly Hugging Face and GitHub, and a Microsoft runtime may come from Microsoft. Like any download, these services can see your internet address and what you downloaded, under their own privacy policies. We do not receive that information.",
      ]],
      ["What the app keeps on your PC", [
        "Your history, settings, logs and downloaded models are stored in OwnGen’s data folder on your PC. Logs stay on your PC. If you contact support you may choose to send us a log, and then we will use it only to help you.",
        "The safety filter runs entirely on your PC. No picture is uploaded to check it.",
      ]],
      ["Internet infrastructure", [
        "The licence service runs on Cloudflare. Like any web service, Cloudflare processes requests, including internet addresses, to deliver them and to limit abuse. We do not use internet addresses to identify you.",
      ]],
      ["How long we keep it", [
        "We keep licence records while your key is in use and for as long afterwards as we need for support, refunds and preventing misuse. You can ask us to delete them. Because we hold only a hash of your key, send the key from your receipt so that we can find your records. Deleting them ends your ability to prove that the key is active, so a deleted key may need to be reactivated.",
      ]],
      ["Your rights", [
        "Depending on where you live, you may have rights to see, correct or delete the data we hold about you, and to object to or complain about how it is used. Contact " + SUPPORT + " and we will respond. You can also contact your local data protection authority.",
      ]],
      ["Children", [
        "OwnGen is for adults aged 18 or over, and we do not knowingly collect data from children.",
      ]],
      ["Changes", [
        "If we change what we collect, we will update this page and its date before the change takes effect.",
      ]],
    ],
  },

  refunds: {
    updated: "17 December 2026",
    sections: [
      ["The short version", [
        "You can have your money back within 14 days of buying OwnGen, for any reason. If OwnGen will not run properly on a PC that meets its stated requirements and we cannot fix it, you can have a refund for up to 30 days.",
      ]],
      ["How to ask", [
        "Email " + SUPPORT + " with your Gumroad receipt reference and, if you can, a line about what went wrong. You can also ask through Gumroad using the link on your receipt. A reason is welcome (it helps us improve OwnGen) but not required for a refund within 14 days.",
        "We aim to reply within a few business days. The refund goes back to the payment method you used, through Gumroad. How soon it appears depends on your bank or card provider.",
      ]],
      ["Does not run on your PC", [
        "OwnGen needs a supported NVIDIA graphics card, a 64-bit Windows 10 or 11 PC, and enough memory and disk space. If your PC meets the requirements on the website and OwnGen still will not install, activate or make pictures after we have tried to help, we will refund you up to 30 days after purchase. Please contact us first so that we can try to fix the problem; this is not a condition if you would simply rather have a refund within the first 14 days.",
        "Picture to video is a beta feature that needs an 8 GB graphics card and 24 GB of RAM. If your PC is below that, OwnGen tells you so, and that alone is not a fault.",
      ]],
      ["What happens to your licence", [
        "When a purchase is refunded, its key stops working. OwnGen notices the next time it rechecks the key, which happens about weekly while online, so a refunded PC may keep working for up to a week or so. Please uninstall OwnGen once you have been refunded. Pictures and clips you already made are yours to keep.",
      ]],
      ["After the refund window", [
        "Outside the windows above, contact us anyway. We look at each case, for example if the software never worked for you or you were charged twice, but we cannot promise a refund. Your rights under the law where you live are not affected by this policy.",
      ]],
      ["Please contact us before a chargeback", [
        "If something is wrong with your purchase, email us first: we can usually fix it faster than your bank can. A chargeback or dispute ends the licence for that key in the same way a refund does.",
      ]],
      ["Misuse", [
        "We may decline a refund where a key has clearly been shared or sold on, or where the same buyer has repeatedly bought and refunded OwnGen.",
      ]],
    ],
  },
};
