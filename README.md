<div align="center">

# RETO 3 · Estimador Agéntico de Copago y Cobertura

**Agente conversacional que ayuda al paciente a entender su beneficio antes de atenderse.**
Describe un síntoma, identifica la especialidad, cruza datos con tu plan de seguro y devuelve copago exacto y hospital recomendado.

![Next.js 16](https://img.shields.io/badge/Next.js-16-black?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8?style=flat-square)
![AI SDK](https://img.shields.io/badge/AI%20SDK-v6-7e5de1?style=flat-square)
![Groq](https://img.shields.io/badge/Groq-Llama%203.3%2070B-1488fc?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-22c55e?style=flat-square)

Repositorio entregable de hackIAthon · Reto número 3 · Viamatica · Aseguradora del Sur

</div>

---

## <img src="./public/icons/docs.svg" width="20" align="center" alt=""> &nbsp;Problema

En Ecuador, una persona con seguro privado raras veces sabe **cuánto va a pagar realmente** por una consulta antes de presentarse en el hospital. La diferencia entre red y fuera de red, los copagos por especialidad, el deducible y los topes anuales son información dispersa en folletos. El resultado: consultas innecesariamente costosas, citas duplicadas y desconfianza en el sistema.

El Reto 3 del hackIAthon pide:

> Un agente conversacional que ayude al paciente a entender su beneficio antes de atenderse. El paciente ingresa su síntoma, el agente sugiere la especialidad y, cruzando datos con su plan de seguro, le indica exactamente cuánto será su copago y qué hospital de la red le conviene más económicamente.

---

## <img src="./public/icons/flow.svg" width="20" align="center" alt=""> &nbsp;Solución

Una aplicación web servida en Vercel que recibe el síntoma en lenguaje natural, lo procesa con **Llama 3.3 70B** vía **Groq Cloud** (gratuito), inyecta el plan elegido y la red de hospitales en el contexto del modelo, y devuelve por streaming la recomendación. Al final de la respuesta el agente emite un bloque estructurado `[COPAGO_RESULT]` que la interfaz parsea y renderiza como una tarjeta visual con el copago, el hospital y el ahorro.

### Flujo de la persona usuaria

![Flujo de usuario](./public/diagrams/user-flow.svg)

---

## <img src="./public/icons/stack.svg" width="20" align="center" alt=""> &nbsp;Stack

| Capa | Tecnología | Versión | Motivo |
|------|-----------|---------|--------|
| Gestor de paquetes | pnpm | 10 | Sin postinstall scripts en CI por defecto, sin phantom deps |
| Framework | Next.js | 16 (App Router) | Server Components, Turbopack, Vercel-nativo |
| Lenguaje | TypeScript | 5 | Type safety completo |
| Estilos | Tailwind CSS | v4 | Sin `tailwind.config`, `@theme` y `@plugin` en CSS |
| Componentes | shadcn/ui base | latest | Código en tu repo, sin riesgo de supply chain |
| Tipografías | Inter + Source Serif 4 | Google Fonts | Una sans para UI, una serif para confianza |
| IA | Groq Cloud · Llama 3.3 70B | — | Open source, free tier permanente, sin tarjeta |
| AI SDK | Vercel AI SDK | v6 | `useChat` + transport + streaming UIMessage |
| Provider | @ai-sdk/groq | v3 | Cambio de modelo en 2 líneas |
| Datos | JSON estático | — | Suficiente para demo funcional |
| Render Markdown | react-markdown + remark-gfm | — | Negritas, listas y tablas en cada respuesta del agente |
| Deploy | Vercel | — | git push = deploy |

---

## <img src="./public/icons/design.svg" width="20" align="center" alt=""> &nbsp;Arquitectura

![Arquitectura](./public/diagrams/architecture.svg)

Una sola Route Handler (`/api/chat`) que:

1. Recibe `{messages, planId, modelId}` desde el cliente.
2. Construye un *system prompt* con el plan completo del usuario, la red de 8 hospitales y un diccionario de 70+ síntomas mapeados a 17 especialidades.
3. Llama a `streamText` del AI SDK v6 con el provider de Groq.
4. Devuelve la respuesta como `UIMessageStreamResponse` que el cliente consume vía `useChat` con `DefaultChatTransport`.

El estado de la conversación se mantiene íntegramente en el cliente. El servidor es *stateless*: no hay base de datos.

---

## <img src="./public/icons/data.svg" width="20" align="center" alt=""> &nbsp;Datos del modelo

Todos los datos viven en `data/*.json` y se inyectan en el system prompt en cada petición. Editar el JSON modifica el comportamiento del agente sin tocar código.

### Planes de seguro · `data/planes.json`

| Plan | Prima | Deducible | Copago especialista | Copago emergencia | Tope anual | Áreas |
|------|-------|-----------|---------------------|--------------------|------------|-------|
| **Plan Salud Esencial** | $28/mes | $120 | $15 | $25 | $25.000 | 5 |
| **Plan Salud Plus** | $65/mes | $60 | $8 | $15 | $80.000 | 21 |
| **Plan Salud Total** | $145/mes | $0 | $4 | $10 | $250.000 | 27 |

Valores calibrados con la realidad del mercado ecuatoriano (Saludsa Plan Esencial 3D, Confiamed, BMI, Ecuasanitas y Humana — mayo 2026). Cada plan incluye además porcentaje de cobertura ambulatoria, coinsurance en red y fuera de red, copago de hospitalización y días de carencia.

### Red de hospitales · `data/hospitales.json`

| Hospital | Ciudad | Costo base | Complejidad |
|----------|--------|------------|-------------|
| Hospital Metropolitano | Quito | $55 | alta |
| Hospital Vozandes Quito | Quito | $40 | media |
| Hospital de los Valles | Cumbayá | $52 | alta |
| Clínica Pichincha | Quito | $42 | media |
| Hospital Axxis | Quito | $58 | alta |
| Hospital Clínica Kennedy | Guayaquil | $50 | alta |
| Hospital Alcívar | Guayaquil | $48 | alta |
| Torre Médica Vitalia | Guayaquil | $45 | media |

Cada hospital declara qué especialidades ofrece y su costo base de consulta sin seguro, usados por el agente para elegir el más conveniente.

### Diccionario de síntomas · `data/especialidades.json`

70+ entradas que mezclan lenguaje coloquial (`"dolor de muela"`, `"gripe"`) y términos médicos (`"hipertension"`, `"insuficiencia renal"`) mapeados a 17 especialidades.

---

## <img src="./public/icons/flow.svg" width="20" align="center" alt=""> &nbsp;Lógica del agente

![Flujo del agente](./public/diagrams/agent-flow.svg)

Reglas no negociables que viven en `lib/system-prompt.ts`:

1. Da siempre un número concreto en USD, nunca rangos.
2. Filtra hospitales por `en_red === true ∧ especialidad presente`, ordena por costo base ascendente.
3. Si el síntoma describe una urgencia, antepone la alerta antes del cálculo.
4. Si la especialidad no está cubierta, lo dice y sugiere un plan superior.
5. No usa emojis (la interfaz ya muestra íconos visuales).
6. Cierra con `[COPAGO_RESULT]{...}[/COPAGO_RESULT]` cuando puede calcular un copago concreto.

---

## <img src="./public/icons/install.svg" width="20" align="center" alt=""> &nbsp;Cómo correr en local

### Requisitos

- Node.js 20.9 o superior
- pnpm 10 (instalable con `npm install -g pnpm`)
- Una API key gratuita de Groq Cloud — [console.groq.com](https://console.groq.com) — sin tarjeta de crédito

### Pasos

```bash
git clone https://github.com/j03l1725/RETO-3-Estimador-agentico-copago-cobertura.git
cd RETO-3-Estimador-agentico-copago-cobertura

pnpm install

cp .env.example .env.local
# Edita .env.local y reemplaza el valor de GROQ_API_KEY

pnpm dev
# Abre http://localhost:3000
```

### Build de producción

```bash
pnpm run build
pnpm start
```

---

## <img src="./public/icons/shield.svg" width="20" align="center" alt=""> &nbsp;Variables de entorno

| Nombre | Tipo | Requerido | Descripción |
|--------|------|-----------|-------------|
| `GROQ_API_KEY` | string | Sí | Token personal de Groq Cloud. Obtenlo gratis en console.groq.com. |

Ejemplo de `.env.local`:

```env
GROQ_API_KEY=gsk_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

Este archivo está en `.gitignore`. Si lo expones por accidente, regenera la API key en el dashboard de Groq inmediatamente.

---

## <img src="./public/icons/deploy.svg" width="20" align="center" alt=""> &nbsp;Despliegue en Vercel

1. Crea un proyecto en [vercel.com/new](https://vercel.com/new) e importa este repositorio.
2. En **Settings → Environment Variables** agrega `GROQ_API_KEY` con el mismo valor que usaste en local.
3. Vercel detecta Next.js automáticamente y construye con Turbopack.
4. Promueve a producción.
5. La URL pública resultante es el primer entregable del reto.

Alternativa: la integración oficial de Groq en el Marketplace de Vercel sincroniza la variable automáticamente.

---

## <img src="./public/icons/design.svg" width="20" align="center" alt=""> &nbsp;Decisiones de diseño

- **pnpm sobre npm.** A partir de v10, pnpm bloquea por defecto los lifecycle scripts en CI y no genera dependencias fantasma — los dos vectores más comunes de los ataques de supply chain del 2025 al ecosistema npm.
- **Datos en JSON estático.** Una base de datos sería sobre-ingeniería para una demo. El JSON es legible, versionable y se inyecta en cada prompt.
- **Bloque `[COPAGO_RESULT]` en lugar de tool-calling.** El tool-calling exige modelos potentes y agrega latencia. Pedir un bloque marcado al final del texto funciona con cualquier modelo, es robusto frente a streaming parcial y es trivial de parsear.
- **Tema oscuro únicamente.** Coherencia visual con la estética de un dashboard fintech moderno; menos ruido cromático para destacar el copago y la alerta de emergencia.
- **Inter + Source Serif 4.** Inter resuelve la legibilidad en pantalla; Source Serif 4 aporta peso y oficialidad en titulares y cifras grandes — patrón usado por Stripe y Vercel.
- **Sin emojis.** La sustitución por íconos de Lucide y SVG estáticos mantiene la lectura del agente clínica y profesional.
- **Stateless por diseño.** Cero persistencia de datos del paciente: la conversación vive solo en el navegador.

---

## <img src="./public/icons/shield.svg" width="20" align="center" alt=""> &nbsp;Limitaciones conocidas

### De producto

- No modela preexistencias. Se asume póliza activa, sin condiciones previas.
- Asume que el deducible anual ya fue cubierto (no lo descuenta en el primer cálculo).
- Datos de planes y hospitales son ilustrativos: valores plausibles inspirados en el mercado real pero no representan tarifas oficiales vigentes.
- El cálculo de hospitalización está simplificado a un copago fijo + coinsurance, sin distinguir entre habitación, UCI, medicamentos y honorarios médicos.
- Sin autenticación: cualquiera con el link puede usar el agente.
- No es consejo médico. La UI muestra el aviso `El agente puede equivocarse — verifica la información con tu aseguradora antes de actuar`.

### Del agente (modelos open source)

El selector de modelos del chat ofrece tres opciones servidas en Groq Cloud bajo el free tier. Tienen un **trade-off explícito** entre capacidad y disponibilidad:

| Modelo | Calidad de razonamiento | Rate limit diario (free tier) |
|--------|--------------------------|-------------------------------|
| **Llama 3.3 70B** (default) | Alta — respeta mejor la lista de coberturas y las reglas de emergencia | Más restrictivo (≈100K tokens/día) |
| **Llama 4 Scout 17B** | Media — más rápido, ocasionalmente alucina coberturas en planes pequeños | Más holgado |
| **Llama 3.1 8B** | Más baja — útil como fallback cuando los otros agotan cuota | El más holgado |

En la práctica eso significa que el modelo más preciso es el primero en quedarse sin cuota, y el más accesible es el que más se equivoca — porque es un modelo menos capaz. Si la respuesta queda extraña, abre el selector y cambia de modelo: la UI detecta el rate limit y sugiere uno alternativo.

Errores típicos observados en los modelos más pequeños:
- Afirmar que una especialidad está cubierta cuando no aparece en la lista del plan (sobre todo en el Plan Salud Esencial, que tiene sólo 5 coberturas).
- Filtrar el razonamiento al usuario ("verifico paso 1… paso 2…").
- Verbosidad fuera del límite de 8 líneas.

Estos errores se mitigan con el system prompt actual (`lib/system-prompt.ts`) pero no se eliminan al 100 % sin un modelo más grande o sin tool-calling estructurado.

---

## <img src="./public/icons/flow.svg" width="20" align="center" alt=""> &nbsp;Roadmap

- Migrar de `[COPAGO_RESULT]` a tool-calling estructurado con `generateObject` cuando se use un modelo con esa capacidad estable.
- Persistir conversaciones por usuario (Vercel Postgres o Neon) con autenticación.
- Integrar la base de datos de Notion del reto 1 para reusar la póliza del paciente.
- Multi-tenant: cada aseguradora carga sus propios planes y red.
- Agente de seguimiento que recuerde citas, prescripciones y deducible consumido en el año.

---

## <img src="./public/icons/docs.svg" width="20" align="center" alt=""> &nbsp;Estructura del repositorio

```
estimador-copago/
├── app/
│   ├── layout.tsx                # Tipografías (Inter + Source Serif 4) + metadata
│   ├── globals.css               # Tailwind v4 + plugin typography + variables
│   ├── page.tsx                  # Landing con cards de planes y prima visible
│   ├── chat/page.tsx             # Chat conversacional con streaming
│   └── api/chat/route.ts         # Route handler Groq · streamText
├── components/
│   ├── chat/                     # ChatInput, ModelSelector, definición de modelos
│   ├── landing/                  # Hero, Plans, FAQ, Stack, Nav, Footer y demás
│   ├── MessageBubble.tsx         # Burbujas usuario/agente (right/left) con markdown
│   └── ResultCard.tsx            # Tarjeta visual del copago con cifras tipo serif
├── data/
│   ├── planes.json               # 3 planes con prima/deducible/coinsurance/tope/carencia
│   ├── hospitales.json           # 8 hospitales con especialidades y costo base
│   └── especialidades.json       # 70+ síntomas mapeados a 17 especialidades
├── lib/
│   └── system-prompt.ts          # buildSystemPrompt(planId) — reglas del agente
├── public/
│   ├── diagrams/                 # 3 diagramas SVG embebidos en este README
│   └── icons/                    # íconos SVG monocromos para los headings del README
├── .env.example
├── package.json
├── pnpm-lock.yaml
└── README.md
```

---

## <img src="./public/icons/github.svg" width="20" align="center" alt=""> &nbsp;Entregables hackIAthon

| Entregable | Estado |
|------------|--------|
| Enlace público del agente funcional | Publicado en Vercel |
| Enlace del repositorio en GitHub | Este mismo repositorio |
| Correo de entrega | `hackiathon@viamatica.com` |

---

## Licencia

MIT.

Datos de hospitales y aseguradoras usados con fines ilustrativos. Aseguradora del Sur figura como auspiciante del hackIAthon. Este proyecto no constituye consejo médico ni asesoría aseguradora vinculante.
