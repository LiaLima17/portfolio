import SpaceBackground from "./SpaceBackground";

/** Marcações da mira: um traço a cada 15°, mais longos nos pontos cardeais. */
const ticks = Array.from({ length: 24 }, (_, i) => i * 15);

/**
 * Luneta do tema claro: a mesma galáxia do tema escuro, vista por um telescópio.
 * Fica exatamente onde a galáxia aparece no céu escuro:
 * no celular, 80% da largura e 20% da altura; no computador, 75% e 42%.
 */
export default function Telescope({ label }: { label: string }) {
  return (
    <div
      data-light-only
      aria-hidden="true"
      className="pointer-events-none absolute left-[80%] top-[20%] -translate-x-1/2 -translate-y-1/2 lg:left-[75%] lg:top-[42%]"
    >
      <div className="relative h-[clamp(110px,32vw,190px)] w-[clamp(110px,32vw,190px)] animate-fade-in lg:h-[clamp(240px,44vmin,480px)] lg:w-[clamp(240px,44vmin,480px)]">
        {/* Janela para a noite */}
        <div className="absolute inset-0 overflow-hidden rounded-full shadow-[0_40px_90px_-30px_rgba(30,41,59,0.55)]">
          <SpaceBackground variant="lens" />
          {/* Reflexo do vidro */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 via-transparent to-transparent" />
        </div>

        {/* Aro e mira do instrumento */}
        <svg viewBox="0 0 100 100" className="absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)] text-line/25">
          <circle cx="50" cy="50" r="49.4" fill="none" stroke="currentColor" strokeWidth="0.25" />
          <circle cx="50" cy="50" r="46.2" fill="none" stroke="rgb(var(--accent))" strokeOpacity="0.5" strokeWidth="0.4" />
          {ticks.map((angle) => {
            const long = angle % 90 === 0;
            return (
              <line
                key={angle}
                x1="50"
                y1="0.6"
                x2="50"
                y2={long ? 3.4 : 2}
                stroke="currentColor"
                strokeWidth={long ? 0.4 : 0.25}
                transform={`rotate(${angle} 50 50)`}
              />
            );
          })}
        </svg>

        <p className="hud-label absolute -bottom-12 left-1/2 hidden w-max -translate-x-1/2 lg:block">
          {label}
        </p>
      </div>
    </div>
  );
}
