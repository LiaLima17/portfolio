import type { ReactNode } from "react";

/** Moldura de celular para vídeos e prints verticais. */
export default function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-[300px]">
      {/* brilho atrás do celular */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 rounded-full bg-gradient-to-b from-sky-500/25 via-violet-600/20 to-transparent blur-3xl"
      />
      {/* corpo do celular */}
      <div className="relative rounded-[2.75rem] border border-white/15 bg-white/[0.04] p-2.5 shadow-2xl shadow-purple-950/40 backdrop-blur-md">
        {/* tela na proporção de celular (9:20) */}
        <div className="relative aspect-[9/20] overflow-hidden rounded-[2.2rem] bg-black">{children}</div>
      </div>
    </div>
  );
}