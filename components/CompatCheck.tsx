"use client";
import { useState } from "react";
import { CircleAlert, CircleCheck, CircleHelp, CircleX } from "lucide-react";
import { product } from "@/lib/product";

const questions = [
  {
    id: "os",
    label: "Operating system",
    options: [
      ["win", "Windows 10 / 11 (64-bit)"],
      ["other", "Mac, Linux or other"],
    ],
  },
  {
    id: "gpu",
    label: "Graphics card",
    options: [
      ["nvidia", "NVIDIA (GTX / RTX)"],
      ["amd", "AMD"],
      ["intel", "Intel only"],
      ["unsure", "Not sure"],
    ],
  },
  {
    id: "vram",
    label: "Dedicated GPU memory",
    options: [
      ["lt4", "Under 4 GB"],
      ["4", "4–5 GB"],
      ["6", "6 GB or more"],
      ["unsure", "Not sure"],
    ],
  },
] as const;

type Answers = Partial<Record<(typeof questions)[number]["id"], string>>;
type Verdict = {
  tone: "good" | "warn" | "bad" | "info";
  title: string;
  body: string;
};

function verdict(a: Answers): Verdict | null {
  if (a.os === "other")
    return {
      tone: "bad",
      title: "Not supported",
      body: "OwnGen runs on 64-bit Windows 10 and 11 only.",
    };
  if (a.gpu === "amd" || a.gpu === "intel")
    return {
      tone: "bad",
      title: "You need an NVIDIA card",
      body: "OwnGen does not run on PCs that only have AMD or Intel graphics.",
    };
  if (a.vram === "lt4")
    return {
      tone: "bad",
      title: "Not enough graphics memory",
      body: `OwnGen needs a card with at least ${product.system.vram}, and we recommend ${product.system.vramBest} or more.`,
    };
  if (a.gpu === "unsure" || a.vram === "unsure")
    return {
      tone: "info",
      title: "Let’s find out",
      body: "Press Ctrl + Shift + Esc, open Performance → GPU, and note the card name and dedicated GPU memory.",
    };
  if (!a.os || !a.gpu || !a.vram) return null;
  return a.vram === "6"
    ? {
        tone: "good",
        title: "Your PC looks ready",
        body: "This meets what we recommend for pictures and short videos. Picture to video works best with 8 GB and needs 24 GB of RAM.",
      }
    : {
        tone: "warn",
        title: "It can run, but we don’t advise it",
        body: `OwnGen can make smaller pictures on ${product.system.vram}, but we recommend ${product.system.vramBest} or more. Video may be slow, look poor or fail.`,
      };
}

const icons = {
  good: CircleCheck,
  warn: CircleAlert,
  bad: CircleX,
  info: CircleHelp,
};

export function CompatCheck() {
  const [answers, setAnswers] = useState<Answers>({});
  const v = verdict(answers);
  const Icon = v ? icons[v.tone] : CircleHelp;
  return (
    <div className="compat">
      {questions.map((q) => (
        <fieldset key={q.id}>
          <legend>{q.label}</legend>
          <div className="chips">
            {q.options.map(([value, label]) => (
              <label key={value}>
                <input
                  type="radio"
                  name={q.id}
                  value={value}
                  checked={answers[q.id] === value}
                  onChange={() => setAnswers({ ...answers, [q.id]: value })}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <div
        className={"verdict " + (v ? v.tone : "idle")}
        role="status"
        aria-live="polite"
      >
        <Icon aria-hidden="true" />
        <div>
          <strong>{v ? v.title : "Answer three quick questions"}</strong>
          <p>
            {v
              ? v.body
              : "See whether your PC can run OwnGen."}
          </p>
        </div>
      </div>
      <small className="compat-note">
        A guide, not a guarantee. You’ll also need {product.system.ram} of RAM,
        about {product.system.disk} of free space and NVIDIA driver{" "}
        {product.system.driver}. OwnGen checks your PC the first time you open
        it.
      </small>
    </div>
  );
}
