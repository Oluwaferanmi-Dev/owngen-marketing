"use client";
import {
  useEffect,
  useReducer,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import {
  Aperture,
  ArrowLeft,
  ArrowRight,
  Cpu,
  Pause,
  Play,
  ScanLine,
} from "lucide-react";
import { artFallback, artSizes, artSrcSet, artThumb } from "@/lib/art";

const samples = [
  {
    title: "Jade after dark",
    img: "jade-after-dark",
    widths: [480, 750, 960, 1280],
    prompt: "A crystal mountain beneath a ribbon of northern light.",
    style: "Cinematic",
    alt: "Mint aurora over a jade crystal mountain reflected in a dark fjord",
  },
  {
    title: "Sun room",
    img: "sun-room",
    widths: [480, 750, 880],
    prompt: "An ochre archway catches the last light of the desert.",
    style: "Architectural",
    alt: "Sunlight crossing sculptural ochre archways in the desert",
  },
  {
    title: "Velvet iris",
    img: "velvet-iris",
    widths: [480, 750, 880],
    prompt: "A velvet iris in bloom, photographed against midnight blue.",
    style: "Macro",
    alt: "Detailed mauve iris petals against a dark studio background",
  },
];

const CHARS = 2; // Letters typed per update.
const TYPE_MS = 60;
const GEN_MS = 2800;
const HOLD_MS = 4200;
const STEPS = 25;

type State = {
  idx: number;
  phase: "typing" | "generating" | "done";
  // Letters typed, or the generation step.
  n: number;
};
type Action = { type: "next" } | { type: "go"; idx: number };

// Start on a finished picture, so the first thing people see is the artwork.
const start: State = { idx: 0, phase: "done", n: 0 };

function reducer(s: State, a: Action): State {
  // Manual navigation shows the finished artwork straight away.
  if (a.type === "go") return { idx: a.idx, phase: "done", n: 0 };
  if (s.phase === "typing") {
    const { length } = samples[s.idx].prompt;
    return s.n < length
      ? { ...s, n: Math.min(length, s.n + CHARS) }
      : { ...s, phase: "generating", n: 1 };
  }
  if (s.phase === "generating")
    return s.n < STEPS ? { ...s, n: s.n + 1 } : { ...s, phase: "done", n: 0 };
  return { idx: (s.idx + 1) % samples.length, phase: "typing", n: 0 };
}

// How long each state stays on screen.
function duration({ idx, phase, n }: State) {
  if (phase === "done") return HOLD_MS;
  if (phase === "generating") return GEN_MS / STEPS;
  return n < samples[idx].prompt.length ? TYPE_MS : 350;
}

function subscribeMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
function useReducedMotion() {
  return useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

export function Studio() {
  const [state, dispatch] = useReducer(reducer, start);
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(true);
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = !reduced && !paused && !focused && visible;
  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => dispatch({ type: "next" }), duration(state));
    return () => clearTimeout(id);
  }, [running, state]);

  const { idx } = state;
  // With reduced motion, always show the finished frame.
  const phase = reduced ? "done" : state.phase;
  const s = samples[idx];
  const done = phase === "done";
  const typed = phase === "typing" ? state.n : s.prompt.length;
  const status =
    phase === "typing"
      ? "Writing prompt"
      : done
        ? "Done · ready to save"
        : `Generating · step ${String(state.n).padStart(2, "0")} / ${STEPS}`;

  return (
    <figure
      className="studio"
      data-phase={phase}
      data-running={running}
      style={{ "--gen": `${GEN_MS}ms` } as CSSProperties}
      ref={ref}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      <div className="studio-top">
        <span>
          <Aperture size={16} /> OwnGen Studio
        </span>
        <small>Concept preview</small>
      </div>
      <div
        className="art"
        style={{ backgroundImage: `url(${artThumb(s.img)})` }}
      >
        <picture key={s.img}>
          <source
            type="image/avif"
            srcSet={artSrcSet(s.img, s.widths)}
            sizes={artSizes}
          />
          <img
            src={artFallback(s.img)}
            alt={s.alt}
            width={750}
            height={500}
            fetchPriority="high"
          />
        </picture>
        {!done && <div className="noise" aria-hidden="true" />}
        <div className="gpu-chip" aria-hidden="true">
          <i className={done ? "" : "live"} />
          <Cpu size={12} /> Local GPU · no upload
        </div>
        <div className="art-title" style={{ opacity: done ? 1 : 0 }}>
          <small>Style study / 0{idx + 1}</small>
          <strong>{s.title}</strong>
        </div>
      </div>
      <div className="meter" aria-hidden="true">
        <span />
      </div>
      <div className="prompt">
        <span>
          <ScanLine size={14} /> Sample prompt
          <em aria-hidden="true">{status}</em>
        </span>
        <p>
          <span className="sr-only">{s.prompt}</span>
          <span aria-hidden="true">
            {s.prompt.slice(0, typed)}
            {typed < s.prompt.length && (
              <>
                <b className="caret" />
                <span className="untyped">{s.prompt.slice(typed)}</span>
              </>
            )}
          </span>
        </p>
      </div>
      <figcaption>
        <div className="swatches" role="group" aria-label="Artwork selection">
          {samples.map((v, i) => (
            <button
              key={v.img}
              type="button"
              onClick={() => dispatch({ type: "go", idx: i })}
              aria-label={"View " + v.title}
              aria-pressed={i === idx}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img width={37} height={26} src={artThumb(v.img)} alt="" />
            </button>
          ))}
        </div>
        <span>{s.style}</span>
        <div className="arrows">
          {!reduced && (
            <button
              type="button"
              aria-label={paused ? "Play demo" : "Pause demo"}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play size={14} /> : <Pause size={14} />}
            </button>
          )}
          <button
            type="button"
            aria-label="Previous artwork"
            onClick={() =>
              dispatch({
                type: "go",
                idx: (idx + samples.length - 1) % samples.length,
              })
            }
          >
            <ArrowLeft size={15} />
          </button>
          <button
            type="button"
            aria-label="Next artwork"
            onClick={() =>
              dispatch({ type: "go", idx: (idx + 1) % samples.length })
            }
          >
            <ArrowRight size={15} />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
