import type { Metadata } from "next";
import DevExplorer from "@/components/DevExplorer";
import { InstagramCta, PageShell, PageTitle } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Dev",
  description:
    "Projetos de desenvolvimento da Lia Lima feitos em casa e em sala de aula, com JavaScript, React e Next.js. Prévias e conceitos rotulados com honestidade.",
};

const stack = ["JavaScript", "React", "Next.js", "UI/UX", "TypeScript no portfólio", "Tailwind CSS"];

export default function DevPage() {
  return (
    <PageShell>
      <PageTitle
        kicker="Dev"
        title="Código com identidade, não template."
        intro="Desenvolvo desde 2024 com JavaScript, React e Next.js. Aqui ficam os projetos feitos em casa, as prévias que monto para negócios locais e a área dos projetos de sala de aula. Cada card diz exatamente o que é: no ar, prévia ou conceito."
      />

      <ul className="mt-8 flex flex-wrap gap-2" aria-label="Tecnologias">
        {stack.map((item) => (
          <li key={item} className="rounded-full border border-lilac/30 bg-plum px-3.5 py-1.5 text-sm text-mist/90">
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-12">
        <DevExplorer />
      </div>

      <p className="mt-10 max-w-3xl text-sm leading-relaxed text-mist/70">
        Prévia é o site que eu monto para apresentar a ideia a um negócio, antes de qualquer
        contrato. Não apresento prévia como cliente fechado: quando o projeto vira cliente e vai
        ao ar, o status do card muda junto.
      </p>

      <InstagramCta text="Quer um site com a cara da tua marca, e não de um template? Me chama no direct." />
    </PageShell>
  );
}
