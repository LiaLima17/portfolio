"use client";

import { useEffect, useRef } from "react";
import { HYPERSPACE_EVENT, THEME_EVENT, readTheme, type NebulaTheme } from "@/lib/space-events";

/**
 * Fundo espacial em Canvas 2D:
 * - nebulosa e faixa de poeira estelar pré-renderizadas (custo zero por frame);
 * - galáxia espiral: desenhada UMA vez numa imagem separada e depois só girada a cada frame,
 *   então milhares de estrelas custam o mesmo que uma única imagem;
 * - estrelas em camadas com paralaxe e cintilação;
 * - estrelas cadentes;
 * - dobra espacial: as estrelas viram riscos quando a página rola rápido;
 * - salto no hiperespaço (evento disparado pelo easter egg);
 * - temas de nebulosa (azul, rosa, verde);
 * - tudo reage suavemente ao ponteiro e ao scroll.
 *
 * Dois modos:
 * - "sky" (padrão): céu em tela cheia, fixo atrás do site (tema escuro);
 * - "lens": o mesmo céu dentro do elemento pai, como se visto por uma luneta (tema claro).
 */

type Star = {
  x: number;
  y: number;
  depth: number;
  size: number;
  alpha: number;
  speed: number;
  phase: number;
  color: string;
};

type Meteor = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  length: number;
};

type SpaceBackgroundProps = {
  variant?: "sky" | "lens";
};

const TAU = Math.PI * 2;
const STAR_COLORS = ["255,255,255", "219,234,254", "186,230,253", "165,180,252", "125,211,252"];

/** Nuvens de cada tema de nebulosa: posição (0–1), raio, cor "r,g,b" e opacidade. */
const NEBULAS: Record<NebulaTheme, { x: number; y: number; r: number; color: string; alpha: number }[]> = {
  // Azul: as mesmas cores da entrada (preto-azulado, halo azul e ciano).
  azul: [
    { x: 0.72, y: 0.4, r: 0.5, color: "37,99,235", alpha: 0.14 },
    { x: 0.2, y: 0.8, r: 0.5, color: "30,58,138", alpha: 0.14 },
    { x: 0.06, y: 0.12, r: 0.4, color: "56,189,248", alpha: 0.05 },
    { x: 0.92, y: 0.92, r: 0.38, color: "99,102,241", alpha: 0.06 },
  ],
  rosa: [
    { x: 0.7, y: 0.4, r: 0.55, color: "192,38,211", alpha: 0.15 },
    { x: 0.18, y: 0.78, r: 0.5, color: "225,29,72", alpha: 0.12 },
    { x: 0.08, y: 0.1, r: 0.42, color: "124,58,237", alpha: 0.12 },
    { x: 0.92, y: 0.92, r: 0.38, color: "251,113,133", alpha: 0.06 },
  ],
  verde: [
    { x: 0.7, y: 0.4, r: 0.55, color: "13,148,136", alpha: 0.17 },
    { x: 0.18, y: 0.78, r: 0.5, color: "37,99,235", alpha: 0.13 },
    { x: 0.08, y: 0.1, r: 0.42, color: "5,150,105", alpha: 0.11 },
    { x: 0.92, y: 0.92, r: 0.38, color: "163,230,53", alpha: 0.05 },
  ],
};

/** Cores da galáxia: núcleo quente (âmbar/branco), braços frios (azul/ciano) e berçários rosados. */
const CORE_COLORS = ["255,244,230", "253,224,180", "255,255,255"];
const ARM_COLORS = ["186,230,253", "147,197,253", "125,211,252", "199,210,254", "255,255,255"];
const NURSERY_COLOR = "244,114,182";

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const pick = <T,>(items: readonly T[]): T => items[Math.floor(Math.random() * items.length)];
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

/**
 * Desenha uma galáxia espiral vista de frente numa imagem quadrada.
 * Depois, a cada frame, essa imagem é girada e achatada para parecer inclinada.
 */
function buildGalaxy(radius: number, dpr: number) {
  const size = Math.ceil(radius * 2 * dpr);
  const layer = document.createElement("canvas");
  layer.width = size;
  layer.height = size;
  const g = layer.getContext("2d");
  if (!g) return null;

  g.scale(dpr, dpr);
  g.translate(radius, radius);
  g.globalCompositeOperation = "lighter";

  // Brilho difuso do disco
  const disk = g.createRadialGradient(0, 0, 0, 0, 0, radius);
  disk.addColorStop(0, "rgba(253,224,180,0.35)");
  disk.addColorStop(0.18, "rgba(186,230,253,0.12)");
  disk.addColorStop(0.55, "rgba(59,130,246,0.05)");
  disk.addColorStop(1, "rgba(59,130,246,0)");
  g.fillStyle = disk;
  g.beginPath();
  g.arc(0, 0, radius, 0, TAU);
  g.fill();

  const arms = 2;
  const windings = 0.85; // quanto cada braço gira até a borda (menos voltas = espiral mais aberta e visível)
  const total = Math.floor(clamp(radius * 34, 4000, 12000));

  /** Ponto no centro de um braço, a uma distância t (0 = centro, 1 = borda). */
  const armPoint = (arm: number, t: number) => {
    const angle = (arm / arms) * TAU + t * windings * TAU;
    return { angle, r: t * radius * 0.95 };
  };

  // Nuvens de luz ao longo dos braços: dão o brilho difuso de uma galáxia de verdade.
  for (let i = 0; i < 70; i++) {
    const t = 0.12 + Math.random() * 0.8;
    const { angle, r } = armPoint(i % arms, t);
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    const size = radius * rand(0.08, 0.16) * (1 - t * 0.4);
    const glow = g.createRadialGradient(x, y, 0, x, y, size);
    glow.addColorStop(0, `rgba(96,165,250,${rand(0.05, 0.1)})`);
    glow.addColorStop(1, "rgba(96,165,250,0)");
    g.fillStyle = glow;
    g.fillRect(x - size, y - size, size * 2, size * 2);
  }

  for (let i = 0; i < total; i++) {
    const arm = i % arms;
    const t = Math.random() ** 0.8;
    const point = armPoint(arm, t);
    // Espalhamento: largo perto do centro, mais fino nas pontas dos braços.
    const angle = point.angle + gauss() * 0.22 * (1 - t * 0.5);
    const r = point.r + gauss() * radius * 0.06;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;

    const isCore = t < 0.16;
    const isNursery = !isCore && Math.random() < 0.015;
    const color = isCore ? pick(CORE_COLORS) : isNursery ? NURSERY_COLOR : pick(ARM_COLORS);
    const alpha = isCore ? rand(0.3, 0.85) : rand(0.2, 0.85) * (1 - t * 0.5);
    const dot = isNursery ? rand(1.4, 2.6) : rand(0.5, 1.6);

    g.fillStyle = `rgba(${color},${alpha})`;
    g.fillRect(x, y, dot, dot);
  }

  // Poeira fora dos braços: dá volume ao disco
  for (let i = 0; i < total * 0.3; i++) {
    const r = Math.random() ** 0.7 * radius * 0.85;
    const angle = Math.random() * TAU;
    g.fillStyle = `rgba(${pick(ARM_COLORS)},${rand(0.05, 0.22)})`;
    g.fillRect(Math.cos(angle) * r, Math.sin(angle) * r, 0.8, 0.8);
  }

  return layer;
}

export default function SpaceBackground({ variant = "sky" }: SpaceBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const lens = variant === "lens";
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const NEBULA_MARGIN = 40;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let galaxyRadius = 0;
    let stars: Star[] = [];
    let meteors: Meteor[] = [];
    let nebula: HTMLCanvasElement | null = null;
    let galaxy: HTMLCanvasElement | null = null;

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    // Na luneta o céu não acompanha o scroll: ele se move junto com o hero.
    let scrollY = lens ? 0 : window.scrollY;
    let frame = 0;
    let last = 0;
    let time = 0;
    let nextMeteor = 1.4;
    let theme: NebulaTheme = readTheme();
    let lastScrollY = scrollY;
    let warp = 0; // dobra espacial: velocidade do scroll suavizada, com sinal
    let burst = 0; // salto no hiperespaço: 1 no disparo, cai até 0

    /* ---------- construção da cena ---------- */

    const buildNebula = () => {
      const layer = document.createElement("canvas");
      layer.width = Math.ceil(width + NEBULA_MARGIN * 2);
      layer.height = Math.ceil(height + NEBULA_MARGIN * 2);
      const g = layer.getContext("2d");
      if (!g) return null;

      g.fillStyle = "#020208";
      g.fillRect(0, 0, layer.width, layer.height);

      const reach = Math.max(layer.width, layer.height);
      g.globalCompositeOperation = "lighter";
      for (const cloud of NEBULAS[theme]) {
        const cx = cloud.x * layer.width;
        const cy = cloud.y * layer.height;
        const gradient = g.createRadialGradient(cx, cy, 0, cx, cy, cloud.r * reach);
        gradient.addColorStop(0, `rgba(${cloud.color},${cloud.alpha})`);
        gradient.addColorStop(1, `rgba(${cloud.color},0)`);
        g.fillStyle = gradient;
        g.fillRect(0, 0, layer.width, layer.height);
      }

      // Faixa de poeira estelar atravessando a tela na diagonal (a Via Láctea ao fundo).
      const startX = -0.1 * layer.width;
      const startY = 0.98 * layer.height;
      const endX = 1.1 * layer.width;
      const endY = 0.08 * layer.height;
      const bandLength = Math.hypot(endX - startX, endY - startY);
      const normalX = -(endY - startY) / bandLength;
      const normalY = (endX - startX) / bandLength;
      const spread = layer.height * 0.13;
      const grains = Math.min(1800, Math.floor((layer.width * layer.height) / 700));

      for (let i = 0; i < grains; i++) {
        const along = Math.random();
        const offset = gauss() * spread;
        const x = startX + (endX - startX) * along + normalX * offset;
        const y = startY + (endY - startY) * along + normalY * offset;
        const density = 1 - Math.min(1, Math.abs(offset) / (spread * 1.2));
        g.fillStyle = `rgba(${pick(STAR_COLORS)},${rand(0.04, 0.3) * density})`;
        const size = rand(0.4, 1.4);
        g.fillRect(x, y, size, size);
      }

      return layer;
    };

    const buildStars = () => {
      const count = clamp(Math.floor((width * height) / 5200), lens ? 60 : 120, 320);
      stars = Array.from({ length: count }, () => {
        const depth = Math.random() ** 2 * 0.9 + 0.1; // maioria distante, poucas próximas
        return {
          x: rand(-0.05, 1.05),
          y: Math.random(),
          depth,
          size: 0.5 + depth * 1.5,
          alpha: rand(0.35, 1),
          speed: rand(0.6, 2.4),
          phase: rand(0, TAU),
          color: pick(STAR_COLORS),
        };
      });
    };

    const resize = (force = false) => {
      // Céu: tamanho da janela. Luneta: tamanho do elemento onde o canvas está.
      const rect = canvas.getBoundingClientRect();
      const nextWidth = lens ? Math.round(rect.width) : window.innerWidth;
      const nextHeight = lens ? Math.round(rect.height) : window.innerHeight;
      // Escondido (display: none) mede 0: não há o que desenhar ainda.
      if (nextWidth === 0 || nextHeight === 0) return;
      // No celular a barra de endereço muda a altura o tempo todo: ignore variações pequenas.
      if (!force && nextWidth === width && Math.abs(nextHeight - height) < 140) return;

      width = nextWidth;
      height = nextHeight;
      // Até 1,5x: acima disso a diferença não aparece, mas o custo de desenhar dobra.
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // A galáxia é a protagonista do hero: grande no computador, contida no celular.
      galaxyRadius = lens
        ? Math.min(width, height) * 0.47
        : width < 768
          ? clamp(width * 0.3, 100, 190)
          : clamp(Math.min(width, height) * 0.4, 200, 420);
      nebula = buildNebula();
      galaxy = buildGalaxy(galaxyRadius, dpr);
      buildStars();
      if (reducedMotion) draw(0);
    };

    /* ---------- desenho ---------- */

    const spawnMeteor = () => {
      const heading = Math.PI * 0.75 + rand(-0.22, 0.22); // desce para a esquerda
      const speed = rand(650, 1150);
      meteors.push({
        x: rand(width * 0.25, width * 1.15),
        y: rand(-60, height * 0.35),
        vx: Math.cos(heading) * speed,
        vy: Math.sin(heading) * speed,
        age: 0,
        life: rand(0.55, 1.05),
        length: rand(110, 260),
      });
    };

    const draw = (dt: number) => {
      time += dt;
      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;

      // Dobra espacial: quanto mais rápido o scroll, mais as estrelas se esticam.
      const velocity = dt > 0 ? (scrollY - lastScrollY) / dt : 0;
      lastScrollY = scrollY;
      warp += (clamp(velocity / 2600, -1, 1) - warp) * 0.16;
      if (Math.abs(warp) < 0.01) warp = 0;
      burst = Math.max(0, burst - dt / 1.7);
      const surge = burst * burst;

      const compact = width < 768;
      // Na luneta a galáxia fica no centro do círculo.
      const centerX = lens ? width / 2 + pointer.x * 8 : width * (compact ? 0.8 : 0.75) + pointer.x * 28;
      const centerY = lens
        ? height / 2 + pointer.y * 6
        : height * (compact ? 0.2 : 0.42) + pointer.y * 20 - scrollY * 0.18;

      // 1. Nebulosa + faixa de poeira estelar
      ctx.globalCompositeOperation = "source-over";
      if (nebula) {
        ctx.drawImage(nebula, -NEBULA_MARGIN - pointer.x * 14, -NEBULA_MARGIN - pointer.y * 14);
      } else {
        ctx.fillStyle = "#020208";
        ctx.fillRect(0, 0, width, height);
      }

      ctx.globalCompositeOperation = "lighter";

      // 2. Estrelas
      const span = height * 1.1;
      for (const star of stars) {
        const x = star.x * width - pointer.x * star.depth * 26;
        const y =
          ((((star.y * span - scrollY * 0.05 * star.depth - pointer.y * star.depth * 18) % span) + span) % span) -
          height * 0.05;

        const twinkle = 0.62 + 0.38 * Math.sin(time * star.speed + star.phase);
        const alpha = Math.min(1, star.alpha * twinkle);

        // Riscos: verticais na dobra do scroll, radiais (a partir do centro) no hiperespaço.
        const streakY = warp * (0.3 + star.depth) * 150;
        const radial = surge * star.depth * 0.55;
        const tailX = (x - width / 2) * radial;
        const tailY = (y - height / 2) * radial + streakY;
        if (Math.abs(tailX) + Math.abs(tailY) > 2) {
          ctx.strokeStyle = `rgba(${star.color},${alpha * 0.85})`;
          ctx.lineWidth = Math.max(0.6, star.size * 0.7);
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + tailX, y + tailY);
          ctx.stroke();
          continue;
        }

        ctx.fillStyle = `rgba(${star.color},${alpha})`;
        if (star.size < 1.3) {
          ctx.fillRect(x, y, star.size, star.size);
        } else {
          ctx.beginPath();
          ctx.arc(x, y, star.size * 0.6, 0, TAU);
          ctx.fill();
        }
      }

      // 3. Galáxia: a imagem pronta, inclinada, achatada e girando devagar.
      // Fora da tela (depois de rolar a página), não desenha o que ninguém vê.
      if (galaxy && centerY + galaxyRadius > 0) {
        const tilt = -0.42 + pointer.x * 0.1;
        const squash = clamp(0.58 + pointer.y * 0.06, 0.45, 0.7);

        // Halo azul em volta, as mesmas cores da entrada
        const halo = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, galaxyRadius * 1.25);
        halo.addColorStop(0, "rgba(56,189,248,0.16)");
        halo.addColorStop(0.45, "rgba(99,102,241,0.07)");
        halo.addColorStop(1, "rgba(99,102,241,0)");
        ctx.fillStyle = halo;
        ctx.fillRect(centerX - galaxyRadius * 1.25, centerY - galaxyRadius * 1.25, galaxyRadius * 2.5, galaxyRadius * 2.5);

        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(tilt);
        ctx.scale(1, squash);
        ctx.rotate(-time * 0.035); // uma volta a cada ~3 minutos
        ctx.drawImage(galaxy, -galaxyRadius, -galaxyRadius, galaxyRadius * 2, galaxyRadius * 2);
        ctx.restore();

        // Núcleo brilhante (âmbar), por cima, sem achatar
        const core = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, galaxyRadius * 0.22);
        core.addColorStop(0, "rgba(255,250,240,0.95)");
        core.addColorStop(0.2, "rgba(253,224,180,0.55)");
        core.addColorStop(0.6, "rgba(251,191,36,0.12)");
        core.addColorStop(1, "rgba(251,191,36,0)");
        ctx.fillStyle = core;
        ctx.beginPath();
        ctx.arc(centerX, centerY, galaxyRadius * 0.22, 0, TAU);
        ctx.fill();
      }

      // Clarão do salto no hiperespaço
      if (burst > 0.72) {
        ctx.fillStyle = `rgba(199,210,254,${(burst - 0.72) * 0.55})`;
        ctx.fillRect(0, 0, width, height);
      }

      // 4. Estrelas cadentes
      if (!reducedMotion) {
        if (time >= nextMeteor) {
          spawnMeteor();
          nextMeteor = time + rand(1.6, 5.2);
        }
        ctx.lineCap = "round";
        meteors = meteors.filter((meteor) => meteor.age < meteor.life);
        for (const meteor of meteors) {
          meteor.age += dt;
          meteor.x += meteor.vx * dt;
          meteor.y += meteor.vy * dt;

          const fade = Math.sin(Math.PI * clamp(meteor.age / meteor.life, 0, 1));
          const speed = Math.hypot(meteor.vx, meteor.vy);
          const tailX = meteor.x - (meteor.vx / speed) * meteor.length;
          const tailY = meteor.y - (meteor.vy / speed) * meteor.length;

          const trail = ctx.createLinearGradient(meteor.x, meteor.y, tailX, tailY);
          trail.addColorStop(0, `rgba(255,255,255,${0.95 * fade})`);
          trail.addColorStop(0.25, `rgba(147,197,253,${0.55 * fade})`);
          trail.addColorStop(1, "rgba(99,102,241,0)");
          ctx.strokeStyle = trail;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(meteor.x, meteor.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          ctx.fillStyle = `rgba(255,255,255,${fade})`;
          ctx.beginPath();
          ctx.arc(meteor.x, meteor.y, 1.5, 0, TAU);
          ctx.fill();
        }
      }
    };

    /* ---------- loop e eventos ---------- */

    // Escondido pelo tema (display: none): não gasta processamento desenhando.
    const isHidden = () => canvas.getClientRects().length === 0;

    // No topo da página: 60 quadros por segundo. Depois de rolar: 30, que é suficiente para o fundo.
    const tick = (now: number) => {
      const minFrame = !lens && scrollY > height * 0.8 ? 1000 / 30 : 0;
      if (now - last >= minFrame - 1) {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        if (width > 0 && !isHidden()) draw(dt);
      }
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (reducedMotion || frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.targetX = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = (event.clientY / window.innerHeight) * 2 - 1;
    };
    const onScroll = () => {
      if (!lens) scrollY = window.scrollY;
    };
    const onResize = () => resize();
    const onTheme = (event: Event) => {
      theme = (event as CustomEvent<NebulaTheme>).detail;
      nebula = buildNebula();
      if (reducedMotion) draw(0);
    };
    const onHyperspace = () => {
      if (!reducedMotion) burst = 1;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    resize(true);
    start();

    // Quando o tema troca, o canvas aparece ou some e muda de tamanho: redesenha a cena.
    const observer = new ResizeObserver(() => resize());
    observer.observe(canvas);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener(THEME_EVENT, onTheme);
    window.addEventListener(HYPERSPACE_EVENT, onHyperspace);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener(THEME_EVENT, onTheme);
      window.removeEventListener(HYPERSPACE_EVENT, onHyperspace);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [variant]);

  const position = variant === "lens" ? "absolute" : "fixed z-0";
  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none ${position} inset-0 h-full w-full`} />;
}
