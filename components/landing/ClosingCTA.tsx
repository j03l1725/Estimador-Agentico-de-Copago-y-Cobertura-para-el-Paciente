"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useReveal } from "./primitives";

const STAMP_TEXT =
  "  ·  ESTIMACIÓN VÁLIDA  ·  30 SEGUNDOS  ·  GRATIS  ·  SIN REGISTRO  ·  SIEMPRE  ";

export function ClosingCTA() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="close-cta">
      <div
        className="container-l reveal"
        ref={ref}
        style={{ position: "relative" }}
      >
        <div className="close-stamp" aria-hidden="true">
          <svg viewBox="0 0 320 320">
            <defs>
              <path
                id="stamp-path"
                d="M 160,160 m -130,0 a 130,130 0 1,1 260,0 a 130,130 0 1,1 -260,0"
              />
            </defs>
            <circle cx="160" cy="160" r="148" className="stamp-ring" />
            <circle cx="160" cy="160" r="132" className="stamp-ring" />
            <circle
              cx="160"
              cy="160"
              r="80"
              className="stamp-ring-inner"
              fill="none"
            />
            <text className="stamp-text">
              <textPath href="#stamp-path" startOffset="0%">
                {STAMP_TEXT + STAMP_TEXT}
              </textPath>
            </text>
          </svg>
        </div>

        <h2>
          Tu próximo copago no debería ser <em>una sorpresa</em>.
        </h2>
        <Link href="/chat?plan=plan-premium" className="btn-primary-lg">
          Estimar mi copago ahora
          <ArrowRight size={18} strokeWidth={2} />
        </Link>
        <div className="small">Toma 30 segundos. Es gratis. Siempre.</div>
      </div>
    </section>
  );
}
