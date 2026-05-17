"use client";

import { AlertTriangle, MapPin } from "lucide-react";

export interface CopagoResult {
  especialidad: string;
  copago: number;
  hospital: string;
  ciudad: string;
  ahorro: number;
  emergencia?: boolean;
}

export function extractResultBlock(text: string): CopagoResult | null {
  const match = text.match(/\[COPAGO_RESULT\]([\s\S]*?)\[\/COPAGO_RESULT\]/);
  if (!match) return null;
  try {
    const parsed = JSON.parse(match[1].trim()) as CopagoResult;
    if (
      typeof parsed.especialidad === "string" &&
      typeof parsed.copago === "number" &&
      typeof parsed.hospital === "string"
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function ResultCard({ data }: { data: CopagoResult }) {
  const especialidad = data.especialidad.replace(/_/g, " ");
  return (
    <div className="rx-card" role="figure" aria-label="Resultado de copago">
      {data.emergencia && (
        <div className="rx-alert" role="alert">
          <AlertTriangle size={16} strokeWidth={2} />
          <span>Indicios de emergencia · ve al hospital más cercano.</span>
        </div>
      )}

      <div className="rx-card-head">
        <div className="rx-symbol">℞</div>
        <div className="rx-card-issuer">
          <strong>Estimación de copago</strong>
          <br />
          Aseguradora del Sur
        </div>
      </div>

      <div className="rx-card-fields">
        <div className="rx-field">
          <span className="label">Especialidad</span>
          <span className="value">{especialidad}</span>
        </div>
        <div className="rx-field">
          <span className="label">Centro</span>
          <span className="value">{data.hospital}</span>
        </div>
        <div className="rx-field">
          <span className="label">Ciudad</span>
          <span className="value">{data.ciudad}</span>
        </div>
      </div>

      <div className="rx-card-result">
        <div>
          <div className="rx-card-result-label">Copago previsto</div>
          <div className="rx-card-amount tab">
            <span className="cur">$</span>
            {data.copago}
          </div>
        </div>
        <div className="rx-card-savings">
          ahorras
          <span className="strong-money tab">${data.ahorro}</span>
          <span className="vs">vs sin seguro</span>
        </div>
      </div>

      <div className="rx-card-foot">
        <span className="loc">
          <MapPin size={13} strokeWidth={1.75} />
          {data.hospital} · {data.ciudad}
        </span>
        <span className="caveat">
          Estimación. No constituye factura ni vinculación contractual.
        </span>
      </div>
    </div>
  );
}
