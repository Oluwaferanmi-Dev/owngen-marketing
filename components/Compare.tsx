"use client";
import { useId, useState } from "react";
import { Check, Minus } from "lucide-react";
import { product } from "@/lib/product";

const rows: [string, string, string, boolean][] = [
  [
    "Where your prompt is processed",
    "On your own NVIDIA GPU",
    "On the provider’s servers",
    true,
  ],
  [
    "How you pay",
    product.price + " once for one PC",
    "Usually credits or a monthly plan",
    true,
  ],
  [
    "Internet for each image",
    "Not needed after setup",
    "Required every time",
    true,
  ],
  [
    "Where images are saved",
    "Your Pictures folder",
    "Usually your online account",
    true,
  ],
  [
    "What you need",
    "A supported Windows PC with NVIDIA graphics",
    "A browser on almost any device",
    false,
  ],
];

const price = parseFloat(product.price.replace(/[^0-9.]/g, ""));

export function Compare() {
  const [monthly, setMonthly] = useState(10);
  const id = useId();
  const months = Math.ceil(price / monthly);
  return (
    <>
      <div className="compare-wrap">
        <table className="compare">
          <caption className="sr-only">
            OwnGen compared with a typical cloud image generator
          </caption>
          <thead>
            <tr>
              <td />
              <th scope="col" className="us">
                OwnGen <small>planned V1</small>
              </th>
              <th scope="col">Typical cloud generator</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, ours, theirs, win]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td className="us">
                  {win ? (
                    <Check size={16} aria-hidden="true" />
                  ) : (
                    <Minus size={16} aria-hidden="true" />
                  )}
                  {ours}
                </td>
                <td>{theirs}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="calc">
        <label htmlFor={id}>
          If you’d otherwise pay <b>${monthly}</b> a month
        </label>
        <input
          id={id}
          type="range"
          min={5}
          max={30}
          step={1}
          value={monthly}
          onChange={(e) => setMonthly(Number(e.target.value))}
        />
        <p aria-live="polite">
          That’s <b>${monthly * 12}</b> a year. At the planned {product.price}{" "}
          one-time price, OwnGen would pay for itself in{" "}
          <b>
            {months} month{months === 1 ? "" : "s"}
          </b>
          .
        </p>
        <small>
          Illustration only. Excludes the cost of your PC and electricity.
        </small>
      </div>
    </>
  );
}
