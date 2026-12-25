// Buy buttons across the site use this link.
export const checkout =
  process.env.NEXT_PUBLIC_GUMROAD_PRODUCT_URL ||
  "https://beckybot.gumroad.com/l/dqhgid";
export const product = {
  name: "OwnGen",
  price: "$29.99",
  support: "support@owngen.app",
  system: {
    os: "Windows 10 or 11 · 64-bit",
    gpu: "NVIDIA GTX 900 series or newer",
    driver: "527.41 or newer",
    vram: "4 GB",
    vramBest: "6 GB",
    ram: "16 GB",
    disk: "20 GB",
  },
  logo: "/brand/owngen-logo-horizontal-on-dark.svg",
  mark: "/brand/owngen-mark-small-on-dark.svg",
  socialImage: "/brand/og-image-1200x630.png",
  site: process.env.NEXT_PUBLIC_SITE_URL || "https://owngen.app",
};
export const nav = [
  ["Features", "/features"],
  ["How it works", "/how-it-works"],
  ["Requirements", "/system-requirements"],
  ["Pricing", "/pricing"],
] as const;
export const policies = {
  terms: [
    "Terms of use",
    "The terms for using the desktop software and activating a purchase key.",
  ],
  "content-policy": [
    "Content policy",
    "Guidance on the permitted use of OwnGen and how to raise a concern.",
  ],
  privacy: [
    "Privacy notice",
    "Details about licensing data, purchases and contact with support.",
  ],
  refunds: [
    "Refund policy",
    "Information for buyers who need help with a purchase or want to request a refund.",
  ],
  complaints: [
    "Complaints",
    "How to contact the publisher about the software, a purchase or a support concern.",
  ],
};
export const faqs = [
  [
    "What does one payment cover?",
    "OwnGen version 1 for Windows and a license key for one PC, for " +
      product.price +
      ". There is no monthly fee and you do not pay for each picture. Future major versions are not promised as part of this purchase.",
  ],
  [
    "Which PCs can run OwnGen?",
    "A 64-bit Windows 10 or 11 PC with an NVIDIA graphics card (GTX 900 series or newer) and driver 527.41 or newer. We recommend a card with 6 GB of memory or more and 16 GB of RAM. OwnGen checks your PC the first time you open it.",
  ],
  [
    "Does OwnGen need the internet?",
    "Yes, to buy it, activate it and download the AI models inside the app. After that it works offline. When you are online, it rechecks your license about once a week. Being offline does not stop it working.",
  ],
  [
    "Where do my prompts and pictures go?",
    "They stay on your PC. OwnGen sends your license key, a scrambled code that stands for your PC and the app version, only to check your license. The app has no analytics or advertising.",
  ],
  [
    "Is a 4 GB graphics card enough?",
    "OwnGen can run on 4 GB, using smaller picture sizes, but we don’t advise buying it for a card that small. A card with 6 GB or more gives you better results.",
  ],
  [
    "Which cards have you tested?",
    "Two so far, both in laptops: an RTX 3050 with 4 GB, for pictures only, and an RTX 4060 with 8 GB. Other supported cards pass the app’s own check but have not been tested yet.",
  ],
  [
    "Can OwnGen make video?",
    "Yes. Video is an optional download and still in beta. We recommend a card with 6 GB or more and 16 GB of RAM. Short clips can run on a 4 GB card, but they may be slow, look poor or fail. Picture to video, higher quality and sound work best with 8 GB and need 24 GB of RAM. Video has been tested far less than pictures.",
  ],
  [
    "How do I get the installer and my key?",
    "Both come from Gumroad. Open the link in your receipt, or open OwnGen in your Gumroad Library. If the receipt is missing, check your spam folder, then contact support.",
  ],
  [
    "Can I move my license to another PC?",
    "Yes. On the old PC, open Settings and choose Deactivate this PC, then enter the same key on the new one. If the old PC is lost or broken, support can free your key. There is a limit on how often a key can move in a month.",
  ],
  [
    "Does it run on Mac, Linux or mobile?",
    "No. OwnGen runs on Windows PCs only, and it does not work with AMD-only or Intel-only graphics.",
  ],
  [
    "Is there anything I cannot make?",
    "OwnGen is not made for adult content. A filter on your PC checks every finished picture, and does not show or save the ones it flags. It can be wrong both ways. Only use pictures you own or have permission to use.",
  ],
  [
    "How do refunds work?",
    "If OwnGen will not run properly on a PC that meets the requirements and we cannot fix it, you can have your money back for up to 30 days after buying. Use the refund option on your Gumroad receipt, or contact support. See the Refund policy for details.",
  ],
];
export const stages = [
  [
    "Buy it on Gumroad",
    "Pay " + product.price + " once. Gumroad emails you a receipt.",
  ],
  [
    "Open your receipt",
    "It leads to the Windows installer and your license key. Both are also in your Gumroad Library.",
  ],
  [
    "Install it",
    "Run the installer. You do not need Python. OwnGen checks your card, memory and free space.",
  ],
  [
    "Enter your key",
    "Do this once while you are online. One key runs one PC, and you can move it later.",
  ],
  [
    "Download an AI model",
    "Choose one that suits your card, inside the app. Stay online until it finishes.",
  ],
  [
    "Make a picture",
    "Write a prompt, choose a style and press Generate. Watch the progress and save the result. From here on, OwnGen works offline.",
  ],
];
