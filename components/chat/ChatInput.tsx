"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Square } from "lucide-react";
import { ModelSelector } from "./ModelSelector";
import type { Model } from "./models";

export function ChatInput({
  value,
  onChange,
  onSubmit,
  onStop,
  isStreaming = false,
  disabled = false,
  modelId,
  onModelChange,
  placeholder = "Describe tu síntoma… ej. dolor de pecho desde ayer",
}: {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  onStop?: () => void;
  isStreaming?: boolean;
  disabled?: boolean;
  modelId: string;
  onModelChange: (model: Model) => void;
  placeholder?: string;
}) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${Math.min(ta.scrollHeight, 220)}px`;
  }, [value]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!disabled && value.trim()) onSubmit();
    }
  };

  return (
    <div className="chat-input-wrap">
      <div className="chat-input">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          rows={1}
          aria-label="Describe tu síntoma"
          className="chat-input-textarea"
        />

        <div className="chat-input-foot">
          <ModelSelector
            selectedModelId={modelId}
            onModelChange={onModelChange}
          />

          {isStreaming && onStop ? (
            <button
              type="button"
              onClick={onStop}
              className="chat-input-stop"
              title="Detener generación"
            >
              <Square size={12} strokeWidth={2} fill="currentColor" />
              <span>Detener</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onSubmit}
              disabled={disabled || !value.trim()}
              className="chat-input-submit"
            >
              <span>Consultar</span>
              <ArrowRight size={15} strokeWidth={2} />
            </button>
          )}
        </div>
      </div>

      <p className="chat-input-hint">
        El agente puede equivocarse — verifica la información con tu aseguradora antes de actuar.
      </p>
    </div>
  );
}
