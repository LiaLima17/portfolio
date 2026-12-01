// Rota do servidor: recebe a conversa, chama o modelo de IA e devolve a resposta.
// A chave da API fica só aqui (variável de ambiente), nunca no navegador.

import { NextResponse } from "next/server";
import { isLocale, type Locale } from "@/i18n/config";
import { pages, sections } from "@/lib/site";
import { buildStellaPrompt } from "@/lib/stella-knowledge";

export const runtime = "nodejs";

// Qualquer provedor compatível com o formato "chat completions" da OpenAI funciona.
// Para trocar de provedor, mude só as variáveis de ambiente.
const API_URL = process.env.STELLA_API_URL ?? "https://api.groq.com/openai/v1/chat/completions";
const MODEL = process.env.STELLA_MODEL ?? "openai/gpt-oss-120b";
const API_KEY = process.env.STELLA_API_KEY;

// Limites para proteger a cota gratuita
const MAX_HISTORY = 12; // mensagens enviadas ao modelo
const MAX_CHARS = 500; // tamanho de cada mensagem
const WINDOW_MS = 10 * 60 * 1000; // janela de 10 minutos
const MAX_PER_WINDOW = 15; // mensagens por visitante na janela

// Limite simples em memória. Em serverless ele zera quando a função reinicia,
// então é uma proteção básica, não uma garantia.
const hits = new Map<string, number[]>();

function isLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

// Destinos que a Stella pode abrir: seções da página inicial e outras páginas.
const TARGETS: readonly string[] = [...sections.map((s) => s.id), ...pages.map((p) => p.id)];

// Mensagens de erro nos dois idiomas.
const ERRORS: Record<Locale, Record<"offline" | "limited" | "unreadable" | "empty" | "network" | "busy" | "provider" | "unclear" | "moving", string>> = {
  pt: {
    offline: "Meus sistemas ainda não foram ligados. Tente mais tarde.",
    limited: "Muitas transmissões em pouco tempo. Aguarde alguns minutos e tente de novo.",
    unreadable: "Não consegui ler a mensagem.",
    empty: "Não recebi nenhuma mensagem.",
    network: "Perdi o sinal por um instante. Tente de novo.",
    busy: "Estou com muitas transmissões agora. Tente de novo em instantes.",
    provider: "Tive uma interferência nos sistemas. Tente de novo.",
    unclear: "Não captei essa. Pode repetir?",
    moving: "Ajustando a rota.",
  },
  en: {
    offline: "My systems aren't online yet. Please try again later.",
    limited: "Too many transmissions in a short time. Wait a few minutes and try again.",
    unreadable: "I couldn't read the message.",
    empty: "I didn't receive any message.",
    network: "I lost the signal for a moment. Please try again.",
    busy: "I'm handling a lot of transmissions right now. Try again in a moment.",
    provider: "I had some interference in my systems. Please try again.",
    unclear: "I didn't catch that. Could you say it again?",
    moving: "Adjusting course.",
  },
};

type ChatMessage = { role: "user" | "assistant"; content: string };

function isChatMessage(m: unknown): m is ChatMessage {
  if (typeof m !== "object" || m === null) return false;
  const { role, content } = m as Record<string, unknown>;
  return (role === "user" || role === "assistant") && typeof content === "string" && content.trim().length > 0;
}

function reply(text: string, status = 200, extra: Record<string, unknown> = {}) {
  return NextResponse.json({ reply: text, navigate: null, orcamento: null, ...extra }, { status });
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return reply(ERRORS.pt.unreadable, 400);
  }

  const { messages: raw, lang, page } = (body ?? {}) as { messages?: unknown; lang?: string; page?: unknown };
  const locale: Locale = isLocale(lang) ? lang : "pt";
  const errors = ERRORS[locale];

  if (!API_KEY) {
    console.error("[stella] STELLA_API_KEY não configurada");
    return reply(errors.offline, 500);
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anon";
  if (isLimited(ip)) return reply(errors.limited, 429);

  const messages: ChatMessage[] = (Array.isArray(raw) ? raw : [])
    .filter(isChatMessage)
    .slice(-MAX_HISTORY)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));

  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return reply(errors.empty, 400);
  }

  const currentPage = typeof page === "string" ? page.slice(0, 120) : "/";

  let res: Response;
  try {
    res = await fetch(API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: "system", content: buildStellaPrompt(locale, currentPage) }, ...messages],
        temperature: 0.6,
        max_tokens: 1000,
      }),
    });
  } catch (err) {
    console.error("[stella] falha de rede", err);
    return reply(errors.network, 502);
  }

  if (!res.ok) {
    console.error("[stella] erro do provedor", res.status, await res.text().catch(() => ""));
    return reply(res.status === 429 ? errors.busy : errors.provider, res.status === 429 ? 429 : 502);
  }

  const data = await res.json();
  let text: string = data?.choices?.[0]?.message?.content ?? "";

  // Alguns modelos devolvem o raciocínio entre <think>...</think>; removemos.
  text = text.replace(/<think>[\s\S]*?<\/think>/gi, "");

  // Comandos especiais definidos no prompt
  const target = text.match(/\[\[\s*ir:\s*([a-z-]+)\s*\]\]/i)?.[1]?.toLowerCase();
  const navigate = target && TARGETS.includes(target) ? target : null;
  const orcamento = text.match(/\[\[\s*orcamento:\s*([\s\S]*?)\]\]/i)?.[1]?.trim() ?? null;
  text = text.replace(/\[\[[\s\S]*?\]\]/g, "").trim();

  if (!text) text = navigate ? errors.moving : errors.unclear;

  return reply(text, 200, { navigate, orcamento });
}
