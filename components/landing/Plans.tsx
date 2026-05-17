"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChapterMark, CountUp, Seal, useReveal } from "./primitives";
import planes from "@/data/planes.json";

type DisplayPlan = {
  id: string;
  code: string;
  shortName: string;
  fullName: string;
  tagline: string;
  price: number;
  featured: boolean;
  rows: Array<{ k: string; v: string }>;
};

/** Map the project's real plan data into the editorial display shape. */
function toDisplay(): DisplayPlan[] {
  const fmt = (n: number) => n.toLocaleString("de-DE");
  const meta: Record<
    string,
    { code: string; shortName: string; tagline: string; featured: boolean }
  > = {
    "plan-basico": {
      code: "01",
      shortName: "Esencial",
      tagline:
        "Cobertura base, accesible. Para quien recién entra al seguro privado.",
      featured: false,
    },
    "plan-premium": {
      code: "02",
      shortName: "Plus",
      tagline:
        "Equilibrio entre prima y cobertura. El plan más elegido en Quito.",
      featured: true,
    },
    "plan-empresarial": {
      code: "03",
      shortName: "Total",
      tagline:
        "Cobertura amplia, sin deducible. Para familias y condiciones crónicas.",
      featured: false,
    },
  };
  return planes.map((p) => {
    const m = meta[p.id] ?? {
      code: "··",
      shortName: p.nombre,
      tagline: "",
      featured: false,
    };
    return {
      id: p.id,
      code: m.code,
      shortName: m.shortName,
      fullName: p.nombre,
      tagline: m.tagline,
      price: p.prima_mensual,
      featured: m.featured,
      rows: [
        { k: "Copago especialista", v: `$${p.copago_especialista}` },
        { k: "Copago emergencia", v: `$${p.copago_emergencia}` },
        { k: "Deducible anual", v: `$${p.deducible_anual}` },
        { k: "Tope anual", v: `$${fmt(p.tope_anual)}` },
        { k: "Áreas médicas", v: String(p.coberturas.length) },
      ],
    };
  });
}

function Credencial({ p, active }: { p: DisplayPlan; active: boolean }) {
  return (
    <article
      className={`credencial ${p.featured ? "featured" : ""}`}
      aria-label={`Plan Salud ${p.shortName}`}
    >
      {p.featured && (
        <div className="credencial-seal">
          <Seal
            text="MÁS ELEGIDO · QUITO 2026 ·"
            center="★"
            size={108}
            tilted
            variant="brand"
          />
        </div>
      )}

      <div className="credencial-head">
        <div className="issuer">
          <span>Credencial N° {p.code}</span>
          <strong>Plan de salud</strong>
        </div>
        <div className="num">
          Cobertura
          <br />
          <strong style={{ color: "var(--ink)", fontWeight: 700 }}>
            Salud {p.shortName}
          </strong>
        </div>
      </div>

      <h3 className="credencial-name">Salud {p.shortName}</h3>
      <p className="credencial-tagline">{p.tagline}</p>

      <div className="credencial-price">
        <div>
          <span className="amt tab">
            <span className="cur">$</span>
            <CountUp end={p.price} duration={500} active={active} />
          </span>
        </div>
        <span className="per">/ mes</span>
      </div>

      <ul className="credencial-rows">
        {p.rows.map((r, i) => (
          <li key={i}>
            <span className="label">{r.k}</span>
            <span className="val tab">{r.v}</span>
          </li>
        ))}
      </ul>

      <Link href={`/chat?plan=${p.id}`} className="credencial-cta">
        Empezar consulta
        <span className="arrow">→</span>
      </Link>
    </article>
  );
}

export function Plans() {
  const ref = useReveal<HTMLDivElement>();
  const [active, setActive] = useState(false);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const data = toDisplay();

  useEffect(() => {
    if (!gridRef.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setActive(true);
      },
      { threshold: 0.25 },
    );
    io.observe(gridRef.current);
    return () => io.disconnect();
  }, []);

  return (
    <section className="credenciales" id="planes">
      <div className="container-l reveal" ref={ref}>
        <div className="section-head-2 centered">
          <ChapterMark glyph="§ iii" title="Las credenciales" centered />
          <h2>
            Elige tu plan <em>y empieza</em>.
          </h2>
          <p className="lede">
            Tres niveles. Datos reales del mercado ecuatoriano. Cifras
            transparentes.
          </p>
        </div>

        <div className="credenciales-grid" ref={gridRef}>
          {data.map((p) => (
            <Credencial key={p.id} p={p} active={active} />
          ))}
        </div>
      </div>
    </section>
  );
}
