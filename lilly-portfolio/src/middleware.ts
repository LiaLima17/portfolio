import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, type Locale } from "@/i18n/config";

/**
 * Garante que toda página tenha o idioma na URL.
 * Quem entra em "/" vai para /pt ou /en, nesta ordem de preferência:
 * 1. o idioma que a pessoa escolheu antes (cookie "lang");
 * 2. o idioma do navegador (português -> pt, qualquer outro com inglês -> en);
 * 3. português.
 */
function preferredLocale(request: NextRequest): Locale {
  const saved = request.cookies.get("lang")?.value;
  if (isLocale(saved)) return saved;

  const accepted = (request.headers.get("accept-language") ?? "").toLowerCase();
  const first = accepted.split(",")[0]?.trim() ?? "";
  if (first.startsWith("pt")) return "pt";
  if (accepted.includes("en")) return "en";
  return defaultLocale;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split("/")[1];
  if (isLocale(firstSegment)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Não passa pela API, pelos arquivos do Next nem por arquivos com extensão (imagens, vídeo, pdf...).
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
