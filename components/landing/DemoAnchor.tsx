"use client";

import { useEffect, useRef, useState } from "react";
import { ChapterMark, CountUp, Seal, useReveal } from "./primitives";

export function DemoAnchor() {
  const ref = useReveal<HTMLDivElement>();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!cardRef.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setActive(true);
      },
      { threshold: 0.3 },
    );
    io.observe(cardRef.current);
    return () => io.disconnect();
  }, []);

  return (
    <section className="expediente" id="expediente">
      <div className="container-l reveal" ref={ref}>
        <div className="section-head-2">
          <ChapterMark glyph="§ ii" title="El expediente" />
          <h2>Así se ve una consulta real.</h2>
          <p className="lede">
            Cuatro turnos, cinco segundos. La forma en que el agente convierte
            una frase en una decisión.
          </p>
        </div>

        <div className="expediente-meta">
          <span>Expediente N° 00482</span>
          <span>14 mayo 2026 · 21:14</span>
          <span>Quito · Pichincha</span>
        </div>

        <div className="expediente-grid" ref={cardRef}>
          {/* Transcript */}
          <div className="transcript">
            <div className="turn">
              <div className="stamp">00:00</div>
              <div>
                <div className="speaker">Paciente</div>
                <div className="text">
                  &quot;Buenas, tengo el ojo rojo desde ayer y me arde.&quot;
                </div>
              </div>
            </div>
            <div className="turn agent">
              <div className="stamp">00:01</div>
              <div>
                <div className="speaker">Agente · Llama 3.3</div>
                <div className="text">
                  Eso suena a una consulta con <strong>oftalmología</strong>.
                  ¿Tienes algún plan con nosotros?
                </div>
              </div>
            </div>
            <div className="turn">
              <div className="stamp">00:03</div>
              <div>
                <div className="speaker">Paciente</div>
                <div className="text">&quot;Sí, Salud Plus.&quot;</div>
              </div>
            </div>
            <div className="turn agent">
              <div className="stamp">00:05</div>
              <div>
                <div className="speaker">Agente · Llama 3.3</div>
                <div className="text">
                  Listo. Con tu plan Salud Plus, oftalmología está cubierta en
                  veintiún áreas. Tu copago estimado y el hospital más cercano
                  de tu red están en la receta a la derecha.
                </div>
              </div>
            </div>
          </div>

          {/* Rx pad */}
          <div style={{ position: "relative" }}>
            <div className="rx-pad">
              <div className="rx-pad-head">
                <div className="rx-symbol">℞</div>
                <div className="rx-pad-issuer">
                  <strong>Copago</strong>
                  <br />
                  Recetario de estimación
                </div>
              </div>

              <div className="rx-fields">
                <div className="rx-field">
                  <span className="label">Paciente</span>
                  <span className="value">Juan M. · 34 años</span>
                </div>
                <div className="rx-field">
                  <span className="label">Síntoma</span>
                  <span className="value">Ojo rojo, ardor</span>
                </div>
                <div className="rx-field">
                  <span className="label">Especialidad</span>
                  <span className="value">Oftalmología</span>
                </div>
                <div className="rx-field">
                  <span className="label">Plan</span>
                  <span className="value">Salud Plus</span>
                </div>
              </div>

              <div className="rx-result">
                <div>
                  <div className="copago-label">Copago previsto</div>
                  <div className="amount tab">
                    <span className="cur">$</span>
                    <CountUp end={8} active={active} duration={600} />
                  </div>
                </div>
                <div className="savings">
                  vs $55 sin seguro
                  <span className="strong-money tab">−$47</span>
                </div>
              </div>

              <div className="rx-hospital-label">Hospital recomendado</div>
              <div className="rx-hospital-value">
                Hospital Vozandes · Quito · 2.3 km
              </div>

              <div className="rx-footer">
                <div>
                  <div className="rx-signature">Agente IA · Llama 3.3 70B</div>
                  <span className="rx-signature-label">Firma digital</span>
                </div>
                <Seal
                  text="ESTIMACIÓN · GENERADA · 05 SEG ·"
                  center="ok"
                  size={78}
                  tilted
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
