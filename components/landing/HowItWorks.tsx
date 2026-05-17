"use client";

import { ChapterMark, useReveal } from "./primitives";

type Step = {
  n: string;
  t: string;
  title: string;
  body: string;
  frag: React.ReactNode;
};

const STEPS: Step[] = [
  {
    n: "01",
    t: "t = 00:01",
    title: "Cuentas qué te pasa.",
    body: 'En tus palabras. Sin formularios. "Me duele la espalda hace tres días" es suficiente para empezar.',
    frag: <div className="frag user">&quot;Me duele la espalda hace 3 días.&quot;</div>,
  },
  {
    n: "02",
    t: "t = 00:02",
    title: "El agente piensa.",
    body: "Identifica la especialidad, lee tu plan, filtra hospitales en red. Todo en streaming, en menos de un segundo.",
    frag: (
      <div className="frag">
        <div>
          <span className="k">síntoma · </span>dolor de espalda
        </div>
        <div>
          <span className="k">especialidad · </span>
          <span className="v">traumatología</span>
        </div>
        <div>
          <span className="k">red · </span>
          <span className="vh">27 hospitales</span>
        </div>
      </div>
    ),
  },
  {
    n: "03",
    t: "t = 00:05",
    title: "Recibes el número.",
    body: "Copago exacto, hospital recomendado y comparación contra el precio sin seguro. Todo en una sola pantalla.",
    frag: (
      <div className="frag">
        <div>
          <span className="k">copago especialista</span>
        </div>
        <div className="num-result tab">$8</div>
        <div style={{ color: "var(--money)", marginTop: 8 }}>
          ahorras $47 <span className="k">·</span> 85%
        </div>
      </div>
    ),
  },
];

export function HowItWorks() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="method" id="metodo">
      <div className="container-l">
        <div className="section-head-2 centered reveal" ref={ref}>
          <ChapterMark glyph="§ i" title="El método" centered />
          <h2>
            Tres pasos.
            <br />
            Un número.
          </h2>
          <p className="lede">
            Sin formularios. Sin esperar a tu broker. Sin leer cuarenta páginas
            de póliza.
          </p>
        </div>

        <div className="method-timeline" aria-hidden="true">
          <svg viewBox="0 0 1100 50" preserveAspectRatio="none">
            <path
              className="line"
              d="M 60 25 C 220 5, 320 45, 470 25 S 720 5, 870 25 S 1020 45, 1050 25"
            />
            <circle className="tick" cx="60" cy="25" r="3.5" />
            <circle className="tick" cx="550" cy="25" r="3.5" />
            <circle className="tick" cx="1040" cy="25" r="3.5" />
          </svg>
        </div>

        <div className="method-grid">
          {STEPS.map((s) => (
            <article className="method-step" key={s.n}>
              <div className="num tab">
                {s.n}
                <span className="t">{s.t}</span>
              </div>
              <h3>{s.title}</h3>
              <p className="body">{s.body}</p>
              {s.frag}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
