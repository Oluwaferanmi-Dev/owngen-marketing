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
      title: "Not planned for V1",
      body: "OwnGen V1 is planned for 64-bit Windows 10 and 11 only.",
    };
  if (a.gpu === "amd" || a.gpu === "intel")
    return {
      tone: "bad",
      title: "V1 needs an NVIDIA GPU",
      body: "AMD-only and Intel-only graphics are outside the planned V1 release.",
    };
  if (a.vram === "lt4")
    return {
      tone: "warn",
      title: "Below the planned target",
      body: `The V1 target is ${product.system.vram} of dedicated VRAM, so this card is unlikely to be supported.`,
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
        title: "Looks promising",
        body: "Your setup is above the planned minimum targets.",
      }
    : {
        tone: "good",
        title: "Meets the planned minimum",
        body: `${product.system.vram} is the target under test, so performance will depend on the exact card and model.`,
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
              : "See how your PC compares with the planned V1 targets."}
          </p>
        </div>
      </div>
      <small className="compat-note">
        A guide to planned targets, not a guarantee. You’ll also need{" "}
        {product.system.ram} RAM and {product.system.disk} free space
        (provisional). Tested cards and drivers will be listed before sales
        open.
      </small>
    </div>
  );
}
