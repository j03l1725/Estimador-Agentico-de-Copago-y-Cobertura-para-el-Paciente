"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(cb: () => void) {
  const mm = window.matchMedia(REDUCED_MOTION_QUERY);
  mm.addEventListener("change", cb);
  return () => mm.removeEventListener("change", cb);
}
function getReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}
function getReducedMotionServer() {
  return false;
}

export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getReducedMotionServer,
  );
}

/** Hook: adds `.in` to a ref'd element when it enters the viewport. */
export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) {
      el.classList.add("in");
      return;
    }
    let done = false;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !done) {
            done = true;
            el.classList.add("in");
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    const fallback = setTimeout(() => {
      if (!done) {
        done = true;
        el.classList.add("in");
        io.disconnect();
      }
    }, 1600);
    return () => {
      io.disconnect();
      clearTimeout(fallback);
    };
  }, [reduced]);
  return ref;
}

/** Animates an integer from 0 → end when `active` flips true. */
export function CountUp({
  end,
  duration = 500,
  active,
}: {
  end: number;
  duration?: number;
  active: boolean;
}) {
  const reduced = useReducedMotion();
  const [v, setV] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!active || startedRef.current || reduced) return;
    startedRef.current = true;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(Math.round(eased * end));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, end, duration, reduced]);

  if (reduced && active) return <>{end}</>;
  return <>{v}</>;
}

export function ChapterMark({
  glyph,
  title,
  centered,
}: {
  glyph: string;
  title: string;
  centered?: boolean;
}) {
  return (
    <div
      className="chapter-mark"
      style={centered ? { justifyContent: "center" } : undefined}
    >
      <span className="rule" />
      <span className="glyph">{glyph}</span>
      <span>{title}</span>
      <span className="rule" />
    </div>
  );
}

export function Seal({
  text,
  center,
  tilted,
  size = 144,
  variant,
}: {
  text: string;
  center: string;
  tilted?: boolean;
  size?: number;
  variant?: "brand";
}) {
  const r = size * 0.36;
  const id = `sp-${text.length}-${Math.round(r)}-${size}`;
  return (
    <div
      className={`seal ${tilted ? "tilted " : ""}${variant ?? ""}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <path
            id={id}
            d={`M ${size / 2},${size / 2} m -${r},0 a ${r},${r} 0 1,1 ${r * 2},0 a ${r},${r} 0 1,1 -${r * 2},0`}
          />
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={size * 0.46}
          className="seal-ring seal-ring-outer"
        />
        <circle cx={size / 2} cy={size / 2} r={size * 0.4} className="seal-ring" />
        <circle cx={size / 2} cy={size / 2} r={size * 0.22} className="seal-ring" />
        <text className="seal-text">
          <textPath href={`#${id}`} startOffset="0%">
            {text}
          </textPath>
        </text>
        <text className="seal-center" x={size / 2} y={size / 2 + 5}>
          {center}
        </text>
      </svg>
    </div>
  );
}
