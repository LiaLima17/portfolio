"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * O template é recriado a cada troca de página (o layout não), então a animação
 * de entrada roda de novo. Cada tipo de página entra de um jeito:
 * - início: "dobra espacial" (zoom + desfoque);
 * - cases de projeto: "órbita" (desliza de lado);
 * - freelas: "nebulosa" (sobe com cor saturada).
 */
export default function Template({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const animation = pathname.includes("/projetos/")
    ? "page-in-orbit"
    : pathname.endsWith("/freela")
      ? "page-in-nebula"
      : "page-in-warp";

  return <div className={animation}>{children}</div>;
}
