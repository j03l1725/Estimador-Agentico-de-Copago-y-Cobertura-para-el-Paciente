"use client";

import {
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { ChatInput } from "@/components/chat/ChatInput";
import { GROQ_MODELS } from "@/components/chat/models";
import { MessageBubble, TypingBubble } from "@/components/MessageBubble";
import planes from "@/data/planes.json";

const MountainScene = dynamic(
  () => import("@/components/ui/mountain-scene").then((m) => m.GenerativeMountainScene),
  { ssr: false },
);

const VALID_PLAN_IDS = new Set(planes.map((p) => p.id));
const MODEL_STORAGE_KEY = "estimador-copago:modelId";
const MODEL_STORAGE_EVENT = "estimador-copago:modelId-change";

function subscribeModel(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(MODEL_STORAGE_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(MODEL_STORAGE_EVENT, cb);
  };
}
function readStoredModelId() {
  try {
    const s = window.localStorage.getItem(MODEL_STORAGE_KEY);
    if (s && GROQ_MODELS.some((m) => m.id === s)) return s;
  } catch {
    // ignore
  }
  return GROQ_MODELS[0].id;
}
function readDefaultModelId() {
  return GROQ_MODELS[0].id;
}

function todayMetaClient() {
  return `${new Date().toLocaleDateString("es-EC", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })} · Quito`;
}
function todayMetaServer() {
  return "Quito · Pichincha";
}
function subscribeNoop() {
  return () => {};
}

const SUGGESTIONS = [
  "Tengo dolor de pecho desde ayer en la mañana",
  "Necesito un Papanicolaou anual",
  "Mi hijo tiene fiebre y tos hace 3 días",
  "Soy hipertenso, vengo a control mensual",
];

function shortName(planId: string) {
  if (planId === "plan-basico") return "Esencial";
  if (planId === "plan-premium") return "Plus";
  if (planId === "plan-empresarial") return "Total";
  return planId;
}

function ChatContent() {
  const searchParams = useSearchParams();
  const planParam = searchParams.get("plan") ?? "plan-basico";
  const planId = VALID_PLAN_IDS.has(planParam) ? planParam : "plan-basico";
  const plan = planes.find((p) => p.id === planId)!;

  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  // Model id is sourced from localStorage and kept in sync via a custom event,
  // so the AI SDK transport always sees the current model without setState
  // inside an effect.
  const modelId = useSyncExternalStore(
    subscribeModel,
    readStoredModelId,
    readDefaultModelId,
  );

  // Today's date is client-only to avoid a server/client mismatch.
  const todayLabel = useSyncExternalStore(
    subscribeNoop,
    todayMetaClient,
    todayMetaServer,
  );

  const persistModelId = (next: string) => {
    try {
      window.localStorage.setItem(MODEL_STORAGE_KEY, next);
      window.dispatchEvent(new Event(MODEL_STORAGE_EVENT));
    } catch {
      // ignore
    }
  };

  // Transport is rebuilt when planId or modelId change. Cheap to construct,
  // and useChat handles the swap transparently for in-flight requests.
  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/chat",
        body: { planId, modelId },
      }),
    [planId, modelId],
  );

  const { messages, sendMessage, status, error, stop } = useChat({
    transport,
  });

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, status]);

  const isBusy = status === "submitted" || status === "streaming";
  const showWelcome = messages.length === 0;

  const handleSubmit = () => {
    const text = input.trim();
    if (!text || isBusy) return;
    sendMessage({ text });
    setInput("");
  };

  return (
    <div className="chat-root">
      <div className="chat-bg-scene" aria-hidden="true">
        <MountainScene className="chat-bg-canvas" color="#9bc7f0" />
        <div className="chat-bg-veil" />
      </div>

      {/* Header */}
      <header className="chat-header" aria-label="Cabecera de consulta">
        <div className="chat-header-inner">
          <Link href="/#planes" className="chat-back-link">
            <span className="arrow">←</span>
            <span>cambiar plan</span>
          </Link>

          <div
            className="chat-plan-chip"
            title={`${plan.nombre} — prima $${plan.prima_mensual}/mes`}
          >
            <span className="dot" aria-hidden="true" />
            <strong>Salud {shortName(plan.id)}</strong>
            <span className="price">· ${plan.prima_mensual}/mes</span>
          </div>

          <span className="chat-groq-chip" aria-label="Funciona con Groq">
            <span className="dot" /> Powered by Groq
          </span>
        </div>
      </header>

      {/* Conversation surface */}
      <div ref={scrollRef} className="chat-scroll">
        <div className="chat-stage">
          {showWelcome ? (
            <div className="chat-welcome">
              <h1>
                ¿Qué te <em>aqueja</em> hoy?
              </h1>
              <p>
                Cuéntame tu síntoma con tus propias palabras. Te diré cuánto pagarás
                y a qué hospital de tu red ir.
              </p>
              <div className="chat-suggestions">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setInput(s)}
                    className="chat-suggestion"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="chat-meta-strip" aria-hidden="true">
                <span>Expediente N° {(plan.id.length * 137).toString().padStart(5, "0")}</span>
                <span>{todayLabel}</span>
                <span>Plan Salud {shortName(plan.id)}</span>
              </div>
              <div className="chat-conversation">
              {messages.map((m, i) => (
                <MessageBubble key={m.id} message={m} index={i + 1} />
              ))}

              {status === "submitted" && <TypingBubble />}

              {error && (() => {
                const msg = error.message ?? "";
                const isRateLimit = /rate.limit|TPD|tokens per day/i.test(msg);
                const modelInError =
                  msg.match(/`([\w./-]+)`/)?.[1] ?? modelId;
                const fallback = GROQ_MODELS.find((m) => m.id !== modelInError);

                return (
                  <div className="chat-error" role="alert">
                    <div className="stamp">err · {new Date().toLocaleTimeString("es-EC", { hour: "2-digit", minute: "2-digit", hour12: false })}</div>
                    <div>
                      {isRateLimit ? (
                        <>
                          <p>
                            <strong>Cuota gratuita agotada</strong> para el modelo{" "}
                            <code>{modelInError}</code>.
                          </p>
                          <p style={{ marginTop: 6 }}>
                            Cambia a{" "}
                            <strong>{fallback?.name ?? "Llama 4 Scout"}</strong> en el
                            selector inferior y reenvía. La cuota se reinicia cada 24 h (UTC).
                          </p>
                        </>
                      ) : (
                        <p>
                          Ocurrió un error: {msg}. Verifica que{" "}
                          <code>GROQ_API_KEY</code> esté configurada.
                        </p>
                      )}
                    </div>
                  </div>
                );
              })()}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Input docked */}
      <div className="chat-input-dock">
        <ChatInput
          value={input}
          onChange={setInput}
          onSubmit={handleSubmit}
          onStop={stop}
          isStreaming={status === "streaming"}
          disabled={status === "submitted"}
          modelId={modelId}
          onModelChange={(m) => persistModelId(m.id)}
        />
      </div>
    </div>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<div className="chat-root" />}>
      <ChatContent />
    </Suspense>
  );
}
