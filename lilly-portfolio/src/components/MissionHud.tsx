"use client";

import { Trophy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { sections } from "@/lib/site";
import { jumpToHyperspace } from "@/lib/space-events";

/**
 * Camada de jogo do site:
 * - barra de XP no topo, que enche conforme a página é explorada;
 * - minimapa lateral (telas grandes) mostrando o setor atual;
 * - avisos de "setor descoberto" na primeira visita a cada seção;
 * - easter egg: o código Konami (↑ ↑ ↓ ↓ ← → ← → B A) ativa um salto no hiperespaço.
 */

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

type Toast = { id: number; title: string; detail: string };

export default function MissionHud() {
  const barRef = useRef<HTMLDivElement>(null);
  const discovered = useRef(new Set<string>());
  const [active, setActive] = useState<string | null>(null);
  const [level, setLevel] = useState(0);
  const [toast, setToast] = useState<Toast | null>(null);

  // Barra de XP: acompanha o scroll sem re-renderizar o componente.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Setor atual: a seção que cruza o meio da tela.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.id;
          setActive(id);
          if (discovered.current.has(id)) continue;
          discovered.current.add(id);
          setLevel(discovered.current.size);
          const label = sections.find((section) => section.id === id)?.label ?? id;
          setToast({
            id: Date.now(),
            title: `Setor descoberto: ${label}`,
            detail: `+100 XP · ${discovered.current.size}/${sections.length} setores`,
          });
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const section of sections) {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  // Código Konami
  useEffect(() => {
    let position = 0;
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      position = key === KONAMI[position] ? position + 1 : key === KONAMI[0] ? 1 : 0;
      if (position < KONAMI.length) return;
      position = 0;
      jumpToHyperspace();
      setToast({ id: Date.now(), title: "Hiperespaço ativado", detail: "Conquista secreta desbloqueada" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Os avisos somem sozinhos.
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  return (
    <div data-observatory-hide>
      {/* Barra de XP */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-white/5">
        <div
          ref={barRef}
          className="h-full origin-left bg-gradient-to-r from-sky-400 via-violet-400 to-fuchsia-400 shadow-[0_0_12px_rgba(167,139,250,0.9)]"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* Minimapa */}
      <nav
        aria-label="Mapa da página"
        className="fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-start gap-1 2xl:flex"
      >
        <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.2em] text-slate-400">
          LV <span className="tabular-nums text-sky-300">{level}</span>
        </p>
        {sections.map((section) => {
          const current = active === section.id;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-current={current ? "location" : undefined}
              className="group flex items-center gap-3 py-1.5"
            >
              <span
                aria-hidden="true"
                className={`block rounded-full transition-all duration-300 ${
                  current
                    ? "h-2.5 w-2.5 bg-sky-300 shadow-[0_0_12px_rgba(125,211,252,0.95)]"
                    : "h-1.5 w-1.5 bg-white/30 group-hover:bg-white/80"
                }`}
              />
              <span
                className={`text-xs font-medium transition duration-300 ${
                  current ? "text-white" : "text-slate-400 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                }`}
              >
                {section.label}
              </span>
            </a>
          );
        })}
      </nav>

      {/* Avisos de conquista */}
      <div aria-live="polite" className="pointer-events-none fixed bottom-20 left-4 z-40 sm:bottom-24 sm:left-6">
        {toast && (
          <div
            key={toast.id}
            className="flex animate-modal-in items-center gap-3 rounded-2xl border border-sky-300/25 bg-[#0a0a18]/90 px-4 py-3 shadow-[0_0_30px_rgba(56,189,248,0.2)]"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-400/15 text-sky-300">
              <Trophy aria-hidden="true" className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">{toast.title}</p>
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-sky-300/90">{toast.detail}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
