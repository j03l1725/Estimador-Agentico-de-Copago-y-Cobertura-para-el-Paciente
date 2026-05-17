import { groq } from "@ai-sdk/groq";
import { streamText, convertToModelMessages, type UIMessage } from "ai";
import { buildSystemPrompt } from "@/lib/system-prompt";

export const maxDuration = 30;

const ALLOWED_MODELS = new Set([
  "llama-3.3-70b-versatile",
  "llama-3.1-8b-instant",
  "meta-llama/llama-4-scout-17b-16e-instruct",
]);

export async function POST(req: Request) {
  const body = (await req.json()) as {
    messages: UIMessage[];
    planId?: string;
    modelId?: string;
  };
  const planId = body.planId ?? "plan-basico";
  const modelId = ALLOWED_MODELS.has(body.modelId ?? "")
    ? (body.modelId as string)
    : "llama-3.3-70b-versatile";

  const modelMessages = await convertToModelMessages(body.messages);

  const result = streamText({
    model: groq(modelId),
    system: buildSystemPrompt(planId),
    messages: modelMessages,
  });

  return result.toUIMessageStreamResponse();
}
