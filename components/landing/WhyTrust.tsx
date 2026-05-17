"use client";

import { ChapterMark, useReveal } from "./primitives";

const ITEMS = [
  {
    n: "i.",
    h: "Cero datos guardados.",
    body: "La conversación vive solo en tu navegador, en memoria volátil. Sin base de datos, sin perfilamiento por síntoma, sin cookies de tracking. Cierras la pestaña, desaparece.",
  },
  {
    n: "ii.",
    h: "Tecnología abierta.",
    body: "Llama 3.3 70B de Meta, código abierto, corriendo en Groq Cloud. Cada respuesta es auditable. Ningún modelo propietario opaco entre tú y tu copago.",
  },
  {
    n: "iii.",
    h: "Datos del mercado real.",
    body: "Tarifas y red de hospitales calibradas con el ecosistema asegurador ecuatoriano. Cifras actualizadas a mayo de 2026 — no inventos.",
  },
  {
    n: "iv.",
    h: "No reemplaza al médico.",
    body: "Calcula tu copago, no tu diagnóstico. Si describes una urgencia real, corta y te manda al hospital más cercano. Honestidad antes que utilidad.",
  },
];

export function WhyTrust() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="principios" id="principios">
      <div className="container-l reveal" ref={ref}>
        <div className="section-head-2 centered">
          <ChapterMark glyph="§ iv" title="Los principios" centered />
          <h2>
            Construido con principios, <em>no con humo</em>.
          </h2>
          <p className="lede">Cuatro decisiones que tomamos a propósito.</p>
        </div>
        <div className="principios-grid">
          {ITEMS.map((p, i) => (
            <div className="principio" key={i}>
              <div className="principio-num">{p.n}</div>
              <h3>{p.h}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
