export interface Model {
  id: string;
  name: string;
  description: string;
  badge?: string;
}

export const GROQ_MODELS: Model[] = [
  {
    id: "llama-3.3-70b-versatile",
    name: "Llama 3.3 70B",
    description: "Mejor calidad · open source",
    badge: "Default",
  },
  {
    id: "llama-3.1-8b-instant",
    name: "Llama 3.1 8B",
    description: "Ultra rápido · open source",
  },
  {
    id: "meta-llama/llama-4-scout-17b-16e-instruct",
    name: "Llama 4 Scout",
    description: "Modelo más reciente",
    badge: "Nuevo",
  },
];
