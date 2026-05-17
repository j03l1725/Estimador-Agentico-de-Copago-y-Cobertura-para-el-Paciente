"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Menu } from "lucide-react";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav ${scrolled ? "nav-scrolled" : ""}`} aria-label="Principal">
      <div className="container-l nav-inner">
        <a href="#top" className="nav-logo">
          <span className="nav-logo-dot" aria-hidden="true" />
          <span>Copago</span>
        </a>

        <div className="nav-anchors">
          <a href="#metodo">Método</a>
          <a href="#expediente">Expediente</a>
          <a href="#planes">Planes</a>
          <a href="#faq">FAQ</a>
        </div>

        <div className="nav-right">
          <span className="nav-chip" aria-label="Funciona con Groq">
            <span className="dot" /> Powered by Groq
          </span>
          <a href="#planes" className="nav-cta">
            Calcular copago
            <ArrowRight size={14} strokeWidth={2} />
          </a>
          <button className="nav-menu-btn" aria-label="Abrir menú">
            <Menu size={22} strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </nav>
  );
}
