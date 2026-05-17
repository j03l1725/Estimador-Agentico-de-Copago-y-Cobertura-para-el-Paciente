"use client";

import type { UIMessage } from "ai";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Components } from "react-markdown";
import { ResultCard, extractResultBlock } from "./ResultCard";

function getTextFromMessage(message: UIMessage): string {
  return message.parts
    .filter((p): p is { type: "text"; text: string } => p.type === "text")
    .map((p) => p.text)
    .join("");
}

function stripResultBlock(text: string): string {
  return text.replace(/\[COPAGO_RESULT\][\s\S]*?\[\/COPAGO_RESULT\]/g, "").trim();
}

const mdComponents: Components = {
  p: ({ children }) => <p>{children}</p>,
  strong: ({ children }) => <strong>{children}</strong>,
  em: ({ children }) => <em>{children}</em>,
  ul: ({ children }) => <ul>{children}</ul>,
  ol: ({ children }) => <ol>{children}</ol>,
  li: ({ children }) => <li>{children}</li>,
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ),
  code: ({ children }) => <code>{children}</code>,
};

export function MessageBubble({
  message,
}: {
  message: UIMessage;
  index?: number;
}) {
  const isUser = message.role === "user";
  const rawText = getTextFromMessage(message);
  const result = !isUser ? extractResultBlock(rawText) : null;
  const visibleText = !isUser ? stripResultBlock(rawText) : rawText;

  return (
    <article className={`chat-turn ${isUser ? "user" : "agent"}`}>
      {!isUser && (
        <div className="chat-turn-meta">
          <span className="chat-turn-speaker">Agente · Llama</span>
        </div>
      )}

      {visibleText && (
        <div className="chat-turn-bubble">
          {isUser ? (
            <div className="chat-turn-text user-text">{visibleText}</div>
          ) : (
            <div className="chat-turn-text agent-text prose-editorial">
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={mdComponents}>
                {visibleText}
              </ReactMarkdown>
            </div>
          )}
        </div>
      )}

      {result && (
        <div className="chat-turn-result">
          <ResultCard data={result} />
        </div>
      )}
    </article>
  );
}

export function TypingBubble() {
  return (
    <article className="chat-turn agent typing">
      <div className="chat-turn-meta">
        <span className="chat-turn-speaker">Agente · Llama</span>
      </div>
      <div className="chat-turn-bubble">
        <div className="chat-typing">
          <span className="chat-typing-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="chat-typing-label">Analizando tu plan…</span>
        </div>
      </div>
    </article>
  );
}
