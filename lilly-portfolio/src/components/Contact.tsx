import QuoteButton from "./QuoteButton";

export default function Contact() {
  return (
    <section id="contato" className="px-4 pb-28 pt-12 sm:pb-36">
      <div className="glass relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] px-6 py-16 text-center sm:px-12 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-72 w-[38rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/60 to-transparent"
        />

        <div className="relative">
          <p className="hud-label text-sky-300/90">06 · contato</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            Tem uma ideia em órbita? Vamos colocá-la em rota.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Sites, sistemas, apps e artes sob medida. Conte o que você precisa e eu retorno com um orçamento.
          </p>
          <div className="mt-9">
            <QuoteButton />
          </div>
        </div>
      </div>
    </section>
  );
}
