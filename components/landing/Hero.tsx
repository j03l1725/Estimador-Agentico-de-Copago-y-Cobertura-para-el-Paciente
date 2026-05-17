"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CountUp, useReveal } from "./primitives";

function ReceiptArtifact({ active }: { active: boolean }) {
  return (
    <div
      className="receipt"
      role="img"
      aria-label="Comprobante de copago estimado: 8 dólares en Hospital Vozandes con plan Salud Plus, ahorro de 47 dólares."
    >
      <svg
        className="receipt-edge top"
        viewBox="0 0 280 10"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,10 L0,5 Q5,0 10,5 Q15,10 20,5 Q25,0 30,5 Q35,10 40,5 Q45,0 50,5 Q55,10 60,5 Q65,0 70,5 Q75,10 80,5 Q85,0 90,5 Q95,10 100,5 Q105,0 110,5 Q115,10 120,5 Q125,0 130,5 Q135,10 140,5 Q145,0 150,5 Q155,10 160,5 Q165,0 170,5 Q175,10 180,5 Q185,0 190,5 Q195,10 200,5 Q205,0 210,5 Q215,10 220,5 Q225,0 230,5 Q235,10 240,5 Q245,0 250,5 Q255,10 260,5 Q265,0 270,5 Q275,10 280,5 L280,10 Z" />
      </svg>

      <div className="receipt-inner">
        <div className="receipt-header">
          <span className="receipt-stamp">
            <span className="dot" /> ESTIMACIÓN · 21:14
          </span>
          <span className="receipt-num tab">N° 00482</span>
        </div>

        <div className="receipt-label">Copago previsto</div>
        <div className="receipt-amount tab">
          <span className="cur">$</span>
          <CountUp end={8} active={active} duration={600} />
        </div>
        <div className="receipt-amount-meta">consulta especialista</div>

        <div className="receipt-rule" aria-hidden="true" />

        <dl className="receipt-rows">
          <div>
            <dt>Plan</dt>
            <dd>Salud Plus</dd>
          </div>
          <div>
            <dt>Especialidad</dt>
            <dd>Odontología</dd>
          </div>
          <div>
            <dt>Centro recomendado</dt>
            <dd>Hospital Vozandes · Quito</dd>
          </div>
          <div>
            <dt>Sin seguro</dt>
            <dd className="strike tab">$55</dd>
          </div>
        </dl>

        <div className="receipt-rule dashed" aria-hidden="true" />

        <div className="receipt-savings">
          <span className="receipt-savings-label">Ahorras</span>
          <span className="receipt-savings-amt tab">$47</span>
          <span className="receipt-savings-pct">· 85%</span>
        </div>

        <div className="receipt-footer">
          Estimación generada por agente IA.
          <br />
          No constituye factura ni vinculación contractual.
        </div>
      </div>

      <svg
        className="receipt-edge bottom"
        viewBox="0 0 280 10"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,0 L0,5 Q5,10 10,5 Q15,0 20,5 Q25,10 30,5 Q35,0 40,5 Q45,10 50,5 Q55,0 60,5 Q65,10 70,5 Q75,0 80,5 Q85,10 90,5 Q95,0 100,5 Q105,10 110,5 Q115,0 120,5 Q125,10 130,5 Q135,0 140,5 Q145,10 150,5 Q155,0 160,5 Q165,10 170,5 Q175,0 180,5 Q185,10 190,5 Q195,0 200,5 Q205,10 210,5 Q215,0 220,5 Q225,10 230,5 Q235,0 240,5 Q245,10 250,5 Q255,0 260,5 Q265,10 270,5 Q275,0 280,5 L280,0 Z" />
      </svg>
    </div>
  );
}

export function Hero() {
  const ref = useReveal<HTMLDivElement>();
  const [active, setActive] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setActive(true), 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="hero" id="top">
      <svg
        className="hero-curve"
        viewBox="0 0 1400 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="curveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0A6FD8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#3D7A6B" stopOpacity="0.22" />
          </linearGradient>
        </defs>
        <path
          d="M -40 520 C 200 460, 360 700, 620 580 S 1000 380, 1200 460 S 1500 620, 1480 800"
          fill="none"
          stroke="url(#curveGrad)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M -40 560 C 220 520, 380 740, 640 640 S 1020 460, 1240 540"
          fill="none"
          stroke="#3D7A6B"
          strokeOpacity="0.10"
          strokeWidth="1"
          strokeDasharray="2 6"
          strokeLinecap="round"
        />
      </svg>

      <div className="container-l hero-stage reveal" ref={ref}>
        <div className="edition-mark" aria-hidden="true">
          <span className="rule" />
          <span>El Estimador · Ed. 01 · Quito, mayo 2026</span>
          <span className="rule" />
        </div>

        <div className="hero-layout">
          <div className="hero-words">
            <h1 className="hero-h1">
              <span className="line">Sabes el copago</span>
              <span className="line line-2">
                <em className="hero-italic">antes</em> de salir
              </span>
              <span className="line line-3">
                de{" "}
                <span className="hero-underline">
                  casa.
                  <svg
                    className="underline-svg"
                    viewBox="0 0 240 22"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 16 C 50 8, 110 6, 175 12 S 225 18, 237 8"
                      fill="none"
                      stroke="#3D7A6B"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </h1>

            <p className="hero-sub">
              Describe el síntoma como se lo dirías a un amigo.
              <br />
              Recibe la cifra en cinco segundos. Sin formularios.
            </p>

            <div className="hero-cta-row">
              <Link href="#planes" className="btn-primary">
                Estimar mi copago
                <ArrowRight size={16} strokeWidth={2} />
              </Link>
              <a href="#metodo" className="hero-ghost">
                <span className="hero-ghost-arrow">↓</span>
                ver cómo se calcula
              </a>
            </div>

            <ul className="hero-trust" aria-label="Garantías">
              <li>
                <span className="num tab">00</span>
                <span>tarjeta requerida</span>
              </li>
              <li>
                <span className="num tab">05s</span>
                <span>respuesta promedio</span>
              </li>
              <li>
                <span className="num tab">∅</span>
                <span>datos almacenados</span>
              </li>
            </ul>
          </div>

          <div className="hero-art">
            <ReceiptArtifact active={active} />
            <svg className="art-annot" viewBox="0 0 120 80" aria-hidden="true">
              <path
                d="M 10 70 Q 40 30, 90 18"
                fill="none"
                stroke="#6E757E"
                strokeWidth="1"
                strokeDasharray="2 3"
                strokeLinecap="round"
              />
              <polygon points="90,18 84,17 87,23" fill="#6E757E" />
            </svg>
            <div className="art-annot-label">tu pregunta termina aquí</div>
          </div>
        </div>
      </div>
    </section>
  );
}
