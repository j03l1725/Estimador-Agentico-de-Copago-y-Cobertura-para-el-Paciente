"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { GROQ_MODELS, type Model } from "./models";

export function ModelSelector({
  selectedModelId,
  onModelChange,
}: {
  selectedModelId: string;
  onModelChange: (model: Model) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const selected =
    GROQ_MODELS.find((m) => m.id === selectedModelId) ?? GROQ_MODELS[0];

  const handleSelect = (model: Model) => {
    setIsOpen(false);
    onModelChange(model);
  };

  return (
    <div className="chat-model">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="chat-model-btn"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <span className="chat-model-label">modelo</span>
        <span className="chat-model-name">{selected.name}</span>
        <ChevronDown
          size={14}
          strokeWidth={1.75}
          style={{
            transition: "transform 200ms",
            transform: isOpen ? "rotate(180deg)" : "rotate(0)",
          }}
        />
      </button>

      {isOpen && (
        <>
          <div
            className="chat-model-overlay"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          <div className="chat-model-menu" role="listbox">
            <div className="chat-model-menu-head">Modelo (gratis · Groq)</div>
            {GROQ_MODELS.map((model) => {
              const isSelected = selected.id === model.id;
              return (
                <button
                  key={model.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(model)}
                  className={`chat-model-item ${isSelected ? "selected" : ""}`}
                >
                  <div className="info">
                    <div className="title">
                      <span className="name">{model.name}</span>
                      {model.badge && (
                        <span
                          className={`badge ${model.badge === "Nuevo" ? "new" : ""}`}
                        >
                          {model.badge}
                        </span>
                      )}
                    </div>
                    <span className="desc">{model.description}</span>
                  </div>
                  {isSelected && <Check size={14} strokeWidth={2} />}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
