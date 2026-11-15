import { Layers, Orbit, PenTool, Rocket } from "lucide-react";
import SectionHeading from "./SectionHeading";

const focus = [
  { icon: Rocket, title: "Web moderna", text: "Interfaces rápidas e bem construídas, de ponta a ponta." },
  { icon: Layers, title: "Arquitetura de sistemas", text: "Estruturas claras que crescem sem perder a forma." },
  { icon: PenTool, title: "Design UI/UX", text: "Cada tela pensada para quem vai usá-la." },
  { icon: Orbit, title: "Astronomia & tecnologia", text: "O hiperfoco atual, e a origem deste universo visual." },
];

export default function About() {
  return (
    <section id="sobre" className="px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="01" label="sobre mim" title="Entre o código e o cosmos" />

        <div className="grid gap-6 lg:grid-cols-5">
          <article className="glass relative overflow-hidden rounded-3xl p-7 sm:p-10 lg:col-span-3">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-blue-600/15 blur-3xl"
            />
            <div className="relative space-y-5 text-[17px] leading-relaxed text-slate-300">
              <p className="text-2xl font-medium leading-snug tracking-tight text-white">
                Sou a Lilly: desenvolvedora full-stack e designer de interfaces.
              </p>
              <p>
                Sou apaixonada por desenvolvimento web moderno e por construir produtos de ponta a ponta, da arquitetura
                que sustenta o sistema ao último pixel que a pessoa toca.
              </p>
              <p>
                Trato código e design como a mesma disciplina. Uma arquitetura bem pensada deixa o produto leve; um
                design bem resolvido deixa a tecnologia invisível.
              </p>
              <p>
                Meu hiperfoco do momento é{" "}
                <span className="bg-gradient-to-r from-sky-300 to-violet-300 bg-clip-text font-medium text-transparent">
                  astronomia e tecnologia
                </span>
                . Olhar para o céu me lembra de projetar com escala, precisão e um pouco de assombro.
              </p>
            </div>
          </article>

          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
            {focus.map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className="glass group flex items-start gap-4 rounded-2xl p-5 transition duration-300 hover:border-white/20 hover:bg-white/[0.05]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-sky-300 transition duration-300 group-hover:text-white group-hover:shadow-[0_0_24px_rgba(129,140,248,0.45)]">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-medium tracking-tight text-white">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
