"use client";
import Image from "next/image";
import {
  useEffect,
  useReducer,
  useRef,
  useState,
  useSyncExternalStore,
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

const samples = [
  {
    title: "Jade after dark",
    img: "jade-after-dark",
    prompt: "A crystal mountain beneath a ribbon of northern light.",
    style: "Cinematic",
    alt: "Mint aurora over a jade crystal mountain reflected in a dark fjord",
  },
  {
    title: "Sun room",
    img: "sun-room",
    prompt: "An ochre archway catches the last light of the desert.",
    style: "Architectural",
    alt: "Sunlight crossing sculptural ochre archways in the desert",
  },
  {
    title: "Velvet iris",
    img: "velvet-iris",
    prompt: "A velvet iris in bloom, photographed against midnight blue.",
    style: "Macro",
    alt: "Detailed mauve iris petals against a dark studio background",
  },
];

const TYPE_MS = 30;
const GEN_MS = 2800;
const HOLD_MS = 4200;
const STEPS = 25;

function timing(i: number) {
  const typeEnd = samples[i].prompt.length * TYPE_MS + 350;
  const genEnd = typeEnd + GEN_MS;
  return { typeEnd, genEnd, total: genEnd + HOLD_MS };
}

type State = { idx: number; t: number };
type Action = { type: "tick"; dt: number } | { type: "go"; idx: number };
function reducer(s: State, a: Action): State {
  // Manual navigation shows the finished artwork straight away.
  if (a.type === "go") return { idx: a.idx, t: timing(a.idx).genEnd };
  const t = s.t + a.dt;
  return t >= timing(s.idx).total
    ? { idx: (s.idx + 1) % samples.length, t: 0 }
    : { idx: s.idx, t };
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

const ease = (x: number) => 1 - Math.pow(1 - x, 3);
const clamp = (x: number) => Math.min(1, Math.max(0, x));

export function Studio() {
  const [{ idx, t }, dispatch] = useReducer(reducer, { idx: 0, t: 0 });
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
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      dispatch({ type: "tick", dt: Math.min(now - last, 100) });
      last = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running]);

  const s = samples[idx];
  const { typeEnd, genEnd } = timing(idx);
  // With reduced motion, always show the finished frame.
  const time = reduced ? genEnd : t;
  const typed = Math.min(s.prompt.length, Math.floor(time / TYPE_MS));
  const raw = clamp((time - typeEnd) / GEN_MS);
  const p = ease(raw);
  const done = time >= genEnd;
  const step = Math.max(1, Math.ceil(raw * STEPS));
  const status =
    time < typeEnd
      ? "Writing prompt"
      : done
        ? "Done · ready to save"
        : `Generating · step ${step} / ${STEPS}`;

  return (
    <figure
      className="studio"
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
      <div className="art">
        <Image
          key={s.img}
          src={"/art/" + s.img + ".webp"}
          alt={s.alt}
          fill
          sizes="(max-width: 800px) 95vw, 48vw"
          priority={idx === 0}
          unoptimized
          style={{
            filter: done
              ? undefined
              : `blur(${(1 - p) * 26}px) saturate(${0.35 + 0.65 * p}) brightness(${0.7 + 0.3 * p})`,
            transform: done ? undefined : `scale(${1.08 - 0.08 * p})`,
          }}
        />
        <div
          className="noise"
          aria-hidden="true"
          style={{ opacity: done ? 0 : 0.55 * (1 - p) }}
        />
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
        <span style={{ transform: `scaleX(${done ? 1 : raw})` }} />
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
            {typed < s.prompt.length && <b className="caret" />}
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
              <Image
                width={39}
                height={30}
                src={"/art/" + v.img + ".webp"}
                alt=""
                unoptimized
              />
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
