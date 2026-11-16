"use client";

import { useEffect, useRef } from "react";
import { HYPERSPACE_EVENT, THEME_EVENT, readTheme, type NebulaTheme } from "@/lib/space-events";

/**
 * Fundo espacial em Canvas 2D:
 * - nebulosa e faixa galáctica pré-renderizadas (custo zero por frame);
 * - estrelas em camadas com paralaxe e cintilação;
 * - buraco negro com disco de acreção em órbita e lente gravitacional
 *   (as estrelas próximas são desviadas ao redor do horizonte);
 * - estrelas cadentes;
 * - dobra espacial: as estrelas viram riscos quando a página rola rápido;
 * - salto no hiperespaço (evento disparado pelo easter egg);
 * - temas de nebulosa (azul, rosa, verde);
 * - tudo reage suavemente ao ponteiro e ao scroll.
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

type Dust = {
  orbit: number; // raio da órbita, em múltiplos do horizonte
  angle: number;
  speed: number;
  size: number;
  alpha: number;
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

const TAU = Math.PI * 2;
const STAR_COLORS = ["255,255,255", "219,234,254", "165,180,252", "216,180,254", "125,211,252"];

/** Nuvens de cada tema de nebulosa: posição (0–1), raio, cor "r,g,b" e opacidade. */
const NEBULAS: Record<NebulaTheme, { x: number; y: number; r: number; color: string; alpha: number }[]> = {
  azul: [
    { x: 0.7, y: 0.4, r: 0.55, color: "37,99,235", alpha: 0.2 },
    { x: 0.18, y: 0.78, r: 0.5, color: "147,51,234", alpha: 0.16 },
    { x: 0.08, y: 0.1, r: 0.42, color: "79,70,229", alpha: 0.12 },
    { x: 0.92, y: 0.92, r: 0.38, color: "34,211,238", alpha: 0.06 },
  ],
  rosa: [
    { x: 0.7, y: 0.4, r: 0.55, color: "192,38,211", alpha: 0.17 },
    { x: 0.18, y: 0.78, r: 0.5, color: "225,29,72", alpha: 0.13 },
    { x: 0.08, y: 0.1, r: 0.42, color: "124,58,237", alpha: 0.13 },
    { x: 0.92, y: 0.92, r: 0.38, color: "251,113,133", alpha: 0.07 },
  ],
  verde: [
    { x: 0.7, y: 0.4, r: 0.55, color: "13,148,136", alpha: 0.19 },
    { x: 0.18, y: 0.78, r: 0.5, color: "37,99,235", alpha: 0.14 },
    { x: 0.08, y: 0.1, r: 0.42, color: "5,150,105", alpha: 0.12 },
    { x: 0.92, y: 0.92, r: 0.38, color: "163,230,53", alpha: 0.05 },
  ],
};

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const pick = <T,>(items: readonly T[]): T => items[Math.floor(Math.random() * items.length)];
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

export default function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const NEBULA_MARGIN = 40;

    let width = 0;
    let height = 0;
    let horizon = 0;
    let stars: Star[] = [];
    let dust: Dust[] = [];
    let meteors: Meteor[] = [];
    let nebula: HTMLCanvasElement | null = null;

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollY = window.scrollY;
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
      const clouds = NEBULAS[theme];
      g.globalCompositeOperation = "lighter";
      for (const cloud of clouds) {
        const cx = cloud.x * layer.width;
        const cy = cloud.y * layer.height;
        const gradient = g.createRadialGradient(cx, cy, 0, cx, cy, cloud.r * reach);
        gradient.addColorStop(0, `rgba(${cloud.color},${cloud.alpha})`);
        gradient.addColorStop(1, `rgba(${cloud.color},0)`);
        g.fillStyle = gradient;
        g.fillRect(0, 0, layer.width, layer.height);
      }

      // Faixa galáctica: poeira estelar densa atravessando a tela na diagonal.
      const startX = -0.1 * layer.width;
      const startY = 0.98 * layer.height;
      const endX = 1.1 * layer.width;
      const endY = 0.08 * layer.height;
      const bandLength = Math.hypot(endX - startX, endY - startY);
      const normalX = -(endY - startY) / bandLength;
      const normalY = (endX - startX) / bandLength;
      const spread = layer.height * 0.13;
      const grains = Math.min(2600, Math.floor((layer.width * layer.height) / 520));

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
      const count = clamp(Math.floor((width * height) / 4200), 140, 460);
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

    const buildDust = () => {
      const count = width < 768 ? 420 : 1100;
      dust = Array.from({ length: count }, () => {
        const orbit = 1.45 + Math.random() ** 1.7 * 3.9;
        const heat = 1 - (orbit - 1.45) / 3.9; // 1 = borda interna, quente
        // Borda interna quente (âmbar), esfriando para azul e violeta nas órbitas de fora.
        const color =
          heat > 0.9
            ? "253,186,116"
            : heat > 0.76
              ? "255,237,213"
              : heat > 0.5
                ? "125,211,252"
                : heat > 0.24
                  ? "129,140,248"
                  : "192,132,252";
        return {
          orbit: orbit + gauss() * 0.08,
          angle: rand(0, TAU),
          speed: 0.34 * (1.45 / orbit) ** 1.5 * rand(0.85, 1.15),
          size: rand(0.6, 1.9) + heat * 0.6,
          alpha: rand(0.3, 1) * (0.4 + heat * 0.6),
          color,
        };
      });
    };

    const resize = (force = false) => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      // No celular a barra de endereço muda a altura o tempo todo: ignore variações pequenas.
      if (!force && nextWidth === width && Math.abs(nextHeight - height) < 140) return;

      width = nextWidth;
      height = nextHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // O buraco negro é o protagonista do hero: grande no desktop, contido no celular.
      horizon = width < 768 ? clamp(width * 0.095, 34, 60) : clamp(Math.min(width, height) * 0.12, 70, 140);
      nebula = buildNebula();
      buildStars();
      buildDust();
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
      const holeX = width * (compact ? 0.8 : 0.75) + pointer.x * 28;
      const holeY = height * (compact ? 0.2 : 0.42) + pointer.y * 20 - scrollY * 0.18;
      const tilt = -0.36 + pointer.x * 0.12;
      const squash = clamp(0.3 + pointer.y * 0.06, 0.18, 0.42);
      const cosTilt = Math.cos(tilt);
      const sinTilt = Math.sin(tilt);

      // 1. Nebulosa + faixa galáctica
      ctx.globalCompositeOperation = "source-over";
      if (nebula) {
        ctx.drawImage(nebula, -NEBULA_MARGIN - pointer.x * 14, -NEBULA_MARGIN - pointer.y * 14);
      } else {
        ctx.fillStyle = "#020208";
        ctx.fillRect(0, 0, width, height);
      }

      ctx.globalCompositeOperation = "lighter";

      // 2. Estrelas, com lente gravitacional perto do buraco negro
      const span = height * 1.1;
      const lensRange = horizon * 7;
      const einstein = horizon * 0.95;
      for (const star of stars) {
        let x = star.x * width - pointer.x * star.depth * 26;
        let y =
          ((((star.y * span - scrollY * 0.05 * star.depth - pointer.y * star.depth * 18) % span) + span) % span) -
          height * 0.05;
        let boost = 1;

        const dx = x - holeX;
        const dy = y - holeY;
        const distance = Math.max(Math.hypot(dx, dy), 1);
        if (distance < lensRange) {
          const falloff = (1 - distance / lensRange) ** 2;
          const bent = distance + ((einstein * einstein) / distance) * falloff;
          const scale = bent / distance;
          x = holeX + dx * scale;
          y = holeY + dy * scale;
          boost = 1 + falloff * 0.9; // a luz se concentra perto do anel
        }

        const twinkle = 0.62 + 0.38 * Math.sin(time * star.speed + star.phase);
        const alpha = Math.min(1, star.alpha * twinkle * boost);

        // Riscos: verticais na dobra do scroll, radiais (a partir do centro) no hiperespaço.
        const streakY = warp * (0.3 + star.depth) * 150;
        const fromCenterX = x - width / 2;
        const fromCenterY = y - height / 2;
        const radial = surge * star.depth * 0.55;
        const tailX = fromCenterX * radial;
        const tailY = fromCenterY * radial + streakY;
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

      // 3. Halo do buraco negro
      const halo = ctx.createRadialGradient(holeX, holeY, horizon * 0.9, holeX, holeY, horizon * 5.2);
      halo.addColorStop(0, "rgba(99,102,241,0.34)");
      halo.addColorStop(0.35, "rgba(124,58,237,0.13)");
      halo.addColorStop(1, "rgba(124,58,237,0)");
      ctx.fillStyle = halo;
      ctx.fillRect(holeX - horizon * 5.2, holeY - horizon * 5.2, horizon * 10.4, horizon * 10.4);

      // Brilho difuso do disco de acreção (metade de trás ou da frente).
      const discGlow = (front: boolean) => {
        ctx.save();
        ctx.translate(holeX, holeY);
        ctx.rotate(tilt);
        ctx.scale(1, squash);
        ctx.beginPath();
        ctx.rect(-horizon * 6, front ? 0 : -horizon * 6, horizon * 12, horizon * 6);
        ctx.clip();
        const glow = ctx.createRadialGradient(0, 0, horizon * 1.15, 0, 0, horizon * 4.6);
        glow.addColorStop(0, "rgba(255,237,213,0)");
        glow.addColorStop(0.035, "rgba(255,241,224,0.9)");
        glow.addColorStop(0.1, "rgba(253,186,116,0.42)");
        glow.addColorStop(0.2, "rgba(125,211,252,0.26)");
        glow.addColorStop(0.42, "rgba(96,165,250,0.15)");
        glow.addColorStop(0.72, "rgba(139,92,246,0.07)");
        glow.addColorStop(1, "rgba(139,92,246,0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, 0, horizon * 4.6, 0, TAU);
        ctx.fill();
        ctx.restore();
      };

      // Poeira em órbita: metade de trás antes do horizonte, metade da frente depois.
      const drawDust = (front: boolean) => {
        for (const grain of dust) {
          if (Math.sin(grain.angle) > 0 !== front) continue;
          const radius = grain.orbit * horizon;
          const ex = Math.cos(grain.angle) * radius;
          const ey = Math.sin(grain.angle) * radius * squash;
          const x = holeX + ex * cosTilt - ey * sinTilt;
          const y = holeY + ex * sinTilt + ey * cosTilt;
          // Efeito Doppler: o lado que vem na nossa direção brilha mais.
          const doppler = 0.7 + 0.3 * Math.cos(grain.angle);
          ctx.fillStyle = `rgba(${grain.color},${grain.alpha * doppler})`;
          ctx.fillRect(x, y, grain.size, grain.size);
        }
      };

      for (const grain of dust) grain.angle = (grain.angle + grain.speed * dt) % TAU;

      discGlow(false);
      drawDust(false);

      // 4. Sombra do horizonte de eventos + anel de fótons
      ctx.globalCompositeOperation = "source-over";
      const shadow = ctx.createRadialGradient(holeX, holeY, horizon * 0.85, holeX, holeY, horizon * 1.18);
      shadow.addColorStop(0, "rgba(0,0,0,1)");
      shadow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = shadow;
      ctx.beginPath();
      ctx.arc(holeX, holeY, horizon * 1.18, 0, TAU);
      ctx.fill();

      ctx.globalCompositeOperation = "lighter";

      // Anel de fótons: brilho difuso colado ao horizonte, sem contorno duro.
      const ring = ctx.createRadialGradient(holeX, holeY, horizon * 0.96, holeX, holeY, horizon * 1.55);
      ring.addColorStop(0, "rgba(255,237,213,0)");
      ring.addColorStop(0.08, "rgba(255,237,213,0.5)");
      ring.addColorStop(0.2, "rgba(186,230,253,0.22)");
      ring.addColorStop(0.5, "rgba(129,140,248,0.08)");
      ring.addColorStop(1, "rgba(129,140,248,0)");
      ctx.fillStyle = ring;
      ctx.beginPath();
      ctx.arc(holeX, holeY, horizon * 1.55, 0, TAU);
      ctx.fill();

      // Linha fina do anel, mais intensa no lado do disco que gira na nossa direção (Doppler).
      ctx.save();
      const beam = ctx.createLinearGradient(
        holeX - cosTilt * horizon,
        holeY - sinTilt * horizon,
        holeX + cosTilt * horizon,
        holeY + sinTilt * horizon,
      );
      beam.addColorStop(0, "rgba(255,255,255,0.06)");
      beam.addColorStop(0.5, "rgba(255,244,230,0.3)");
      beam.addColorStop(1, "rgba(255,255,255,0.85)");
      ctx.shadowColor = "rgba(253,186,116,0.9)";
      ctx.shadowBlur = horizon * 0.22;
      ctx.strokeStyle = beam;
      ctx.lineWidth = Math.max(1, horizon * 0.011);
      ctx.beginPath();
      ctx.arc(holeX, holeY, horizon * 1.02, 0, TAU);
      ctx.stroke();
      ctx.restore();

      discGlow(true);
      drawDust(true);

      // Clarão do salto no hiperespaço
      if (burst > 0.72) {
        ctx.fillStyle = `rgba(199,210,254,${(burst - 0.72) * 0.55})`;
        ctx.fillRect(0, 0, width, height);
      }

      // 5. Estrelas cadentes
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
          const velocity = Math.hypot(meteor.vx, meteor.vy);
          const tailX = meteor.x - (meteor.vx / velocity) * meteor.length;
          const tailY = meteor.y - (meteor.vy / velocity) * meteor.length;

          const trail = ctx.createLinearGradient(meteor.x, meteor.y, tailX, tailY);
          trail.addColorStop(0, `rgba(255,255,255,${0.95 * fade})`);
          trail.addColorStop(0.25, `rgba(147,197,253,${0.55 * fade})`);
          trail.addColorStop(1, "rgba(168,85,247,0)");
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

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      draw(dt);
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
      pointer.targetX = (event.clientX / width) * 2 - 1;
      pointer.targetY = (event.clientY / height) * 2 - 1;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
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

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener(THEME_EVENT, onTheme);
    window.addEventListener(HYPERSPACE_EVENT, onHyperspace);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener(THEME_EVENT, onTheme);
      window.removeEventListener(HYPERSPACE_EVENT, onHyperspace);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 h-full w-full" />;
}
