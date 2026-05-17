"use client";

import { useState } from "react";
import { ChapterMark, useReveal } from "./primitives";

const ITEMS = [
  {
    q: "¿El copago que me da es vinculante con la aseguradora?",
    a: "No. La cifra es una estimación calibrada con tarifas reales y la cobertura de tu plan, pero el copago final lo emite la aseguradora al momento de la atención. Sirve para que llegues al hospital sabiendo el orden de magnitud, no la cifra grabada en piedra.",
  },
  {
    q: "¿Qué pasa si mi síntoma no está en su diccionario?",
    a: "El agente cuenta con un diccionario base de 70+ síntomas mapeados a 17 especialidades. Cuando algo cae fuera de esa lista, lo dice abiertamente y te sugiere medicina general como punto de entrada — sin inventarse una respuesta.",
  },
  {
    q: "¿Guardan mi historial de consultas?",
    a: "No. La conversación vive solo en tu navegador, en memoria. Al cerrar la pestaña desaparece. No tenemos base de datos de usuarios, ni cookies de tracking, ni perfilamiento por síntoma.",
  },
  {
    q: "¿Funciona para emergencias reales?",
    a: "Si describes algo que el agente detecta como urgencia (dolor de pecho, dificultad para respirar, pérdida de consciencia), corta la conversación y te dice que vayas al hospital más cercano o llames al 911. No es un triaje médico, pero sabe cuándo callarse.",
  },
  {
    q: "¿Puedo usarlo con un seguro distinto a estos tres planes?",
    a: "Hoy hay tres planes ilustrativos precargados. La arquitectura permite añadir cualquier aseguradora cuyo tarifario y red estén digitalizados — esa es la siguiente fase del proyecto.",
  },
  {
    q: "¿Quién hizo esto y por qué?",
    a: "Lo construimos porque un asegurado privado casi nunca sabe cuánto va a pagar antes de presentarse al hospital, y eso genera ansiedad innecesaria. Funciona sobre modelos de IA abiertos (Llama de Meta, vía Groq Cloud). Código MIT.",
  },
];

export function FAQ() {
  const ref = useReveal<HTMLDivElement>();
  const [open, setOpen] = useState<number>(0);

  return (
    <section className="faq-section" id="faq">
      <div className="container-l reveal" ref={ref}>
        <div className="section-head-2 centered">
          <ChapterMark glyph="§ vi" title="Preguntas honestas" centered />
          <h2>Preguntas honestas.</h2>
          <p className="lede">Respuestas igual de honestas.</p>
        </div>

        <div className="faq">
          {ITEMS.map((item, i) => {
            const isOpen = open === i;
            const numStr = String(i + 1).padStart(2, "0");
            return (
              <div className={`faq-item ${isOpen ? "open" : ""}`} key={i}>
                <button
                  className="faq-q"
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  type="button"
                >
                  <span className="faq-q-num">{numStr}</span>
                  <span>{item.q}</span>
                  <span className="faq-q-toggle">
                    {isOpen ? "cerrar ↑" : "leer →"}
                  </span>
                </button>
                <div
                  className="faq-a"
                  id={`faq-a-${i}`}
                  style={{ maxHeight: isOpen ? "400px" : "0px" }}
                >
                  <div className="faq-a-inner">
                    <span className="quote" aria-hidden="true" />
                    <span className="text">{item.a}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
