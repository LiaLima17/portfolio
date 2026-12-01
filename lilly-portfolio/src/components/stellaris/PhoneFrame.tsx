import type { ReactNode } from "react";

/** Moldura de celular para vídeos e prints verticais. */
export default function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-[300px]">
      {/* brilho atrás do celular */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 rounded-full bg-gradient-to-b from-accent/25 via-accent-2/20 to-transparent blur-3xl"
      />
      {/* corpo do celular */}
      <div className="relative rounded-[2.75rem] border border-line/15 bg-line/[0.04] p-2.5 shadow-2xl shadow-black/40">
        {/* tela na proporção de celular (9:20) */}
        <div className="relative aspect-[9/20] overflow-hidden rounded-[2.2rem] bg-black">{children}</div>
      </div>
    </div>
  );
}