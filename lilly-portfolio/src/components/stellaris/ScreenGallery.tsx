"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { fmt } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";

type Screen = { src: string; caption: string };

const roundButton =
  "rounded-full border border-white/15 bg-white/10 p-3 text-slate-200 transition hover:border-white/30 hover:text-white";

export default function ScreenGallery({ screens }: { screens: readonly Screen[] }) {
  const { t } = useI18n();
  const labels = t.stellaris.gallery;
  // null = fechado; número = índice da tela aberta
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (direction: 1 | -1) =>
      setActive((current) => (current === null ? null : (current + direction + screens.length) % screens.length)),
    [screens.length],
  );

  // Com uma tela aberta: trava o scroll da página e escuta Esc e as setas
  useEffect(() => {
    if (active === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  return (
    <>
      {/* Celular: carrossel com deslize. Computador: 5 colunas. */}
      <ul className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-5">
        {screens.map((screen, index) => (
          <li key={screen.src} className="w-[60%] shrink-0 snap-center sm:w-auto">
            <button
              type="button"
              onClick={() => setActive(index)}
              className="group block w-full text-left"
              aria-label={fmt(labels.zoom, { caption: screen.caption })}
            >
              <span
                className="glass relative block aspect-[9/20] overflow-hidden rounded-[1.6rem] p-1.5 transition duration-500 group-hover:-translate-y-1.5 group-hover:border-accent/40 group-hover:shadow-[0_0_40px_rgb(var(--accent)/0.3)]"
              >
                <span className="relative block h-full w-full overflow-hidden rounded-[1.2rem] bg-black">
                  <Image
                    src={screen.src}
                    alt={screen.caption}
                    fill
                    sizes="(min-width: 1024px) 220px, (min-width: 640px) 30vw, 60vw"
                    className="object-cover"
                  />
                </span>
              </span>
              <span className="mt-3 block text-xs leading-snug text-subtle transition group-hover:text-fg">
                {screen.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Tela ampliada */}
      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={screens[active].caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <button type="button" onClick={close} aria-label={t.a11y.close} autoFocus className={`absolute right-4 top-4 ${roundButton}`}>
            <X aria-hidden="true" className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => step(-1)}
            aria-label={labels.prev}
            className={`absolute left-3 top-1/2 -translate-y-1/2 sm:left-8 ${roundButton}`}
          >
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          </button>

          <figure className="flex flex-col items-center">
            <div className="relative aspect-[9/20] h-[min(78vh,760px)] overflow-hidden rounded-[2rem] border border-white/15 bg-black shadow-2xl shadow-purple-950/50">
              <Image src={screens[active].src} alt={screens[active].caption} fill sizes="400px" className="object-contain" priority />
            </div>
            <figcaption className="mt-4 text-sm text-slate-300">
              <span className="tabular-nums text-slate-500">
                {String(active + 1).padStart(2, "0")} / {String(screens.length).padStart(2, "0")}
              </span>{" "}
              · {screens[active].caption}
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={() => step(1)}
            aria-label={labels.next}
            className={`absolute right-3 top-1/2 -translate-y-1/2 sm:right-8 ${roundButton}`}
          >
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      )}
    </>
  );
}