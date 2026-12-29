"use client";

import { useEffect, useRef } from "react";

type Mode = "rise" | "fall";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  phase: number;
  swayAmp: number;
  alpha: number;
  kind: "ivory" | "rose" | "sage" | "gold";
};

function pickEdgeBiasedX(w: number, mode: Mode): number {
  if (mode === "rise" || Math.random() < 0.28) return Math.random() * w;
  return Math.random() < 0.5 ? Math.random() * w * 0.24 : w * (0.76 + Math.random() * 0.24);
}

function makeParticles(w: number, h: number, mode: Mode): Particle[] {
  const count = mode === "rise" ? 16 : 20;
  return Array.from({ length: count }, (_, i) => {
    const mod = i % 4;
    const kind: Particle["kind"] =
      mod === 0 ? "gold" : mod === 1 ? "ivory" : mod === 2 ? "rose" : "sage";
    return {
      x: pickEdgeBiasedX(w, mode),
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.12,
      vy: mode === "rise" ? -(0.24 + Math.random() * 0.36) : 0.28 + Math.random() * 0.42,
      size: kind === "gold" ? 1.8 + Math.random() * 2.2 : 10 + Math.random() * 8,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.012,
      phase: Math.random() * Math.PI * 2,
      swayAmp: 0.2 + Math.random() * 0.32,
      alpha: kind === "gold" ? 0.3 + Math.random() * 0.38 : 0.38 + Math.random() * 0.3,
      kind,
    };
  });
}

/** Gentle 60fps edge-biased watercolor petals & antique-gold shimmer motes. */
export default function AmbientCanvas({ mode }: { mode: Mode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const imgs: Record<"ivory" | "rose" | "sage", HTMLImageElement | null> = {
      ivory: null,
      rose: null,
      sage: null,
    };
    const ready: Record<"ivory" | "rose" | "sage", boolean> = {
      ivory: false,
      rose: false,
      sage: false,
    };

    (["ivory", "rose", "sage"] as const).forEach((k) => {
      const im = new Image();
      im.src = `/art/petal-${k}.webp`;
      im.onload = () => {
        ready[k] = true;
      };
      imgs[k] = im;
    });

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = window.innerWidth;
    let h = window.innerHeight;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const particles = makeParticles(w, h, mode);
    let lastScroll = window.scrollY;
    let scrollBoost = 0;
    const onScroll = () => {
      const dy = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      scrollBoost = Math.max(-2.0, Math.min(2.0, scrollBoost + dy * 0.018));
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    let raf = 0;
    let t = 0;
    const tick = () => {
      t += 0.016;
      scrollBoost *= 0.94;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        p.x += p.vx + Math.sin(t + p.phase) * p.swayAmp;
        p.y += p.vy - (mode === "fall" ? scrollBoost * 0.2 : 0);
        p.rot += p.vRot;

        if (mode === "rise" && p.y < -30) {
          p.y = h + 26;
          p.x = pickEdgeBiasedX(w, mode);
        } else if (mode === "fall" && p.y > h + 30) {
          p.y = -26;
          p.x = pickEdgeBiasedX(w, mode);
        } else if (mode === "fall" && p.y < -36) {
          p.y = h + 26;
        }
        if (p.x < -30) p.x = w + 24;
        if (p.x > w + 30) p.x = -24;

        ctx.save();
        ctx.translate(p.x, p.y);
        if (p.kind === "gold") {
          const twinkle = 0.6 + 0.4 * Math.sin(t * 2.0 + p.phase);
          ctx.globalAlpha = p.alpha * twinkle;
          ctx.fillStyle = "#d6be86";
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (ready[p.kind] && imgs[p.kind]) {
          ctx.globalAlpha = p.alpha;
          ctx.rotate(p.rot);
          const flutter = 0.65 + 0.35 * Math.cos(t * 1.4 + p.phase);
          ctx.scale(1, flutter);
          ctx.drawImage(imgs[p.kind]!, -p.size / 2, -p.size * 0.625, p.size, p.size * 1.25);
        }
        ctx.restore();
      }
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, [mode]);

  return <canvas ref={canvasRef} className="ambient-canvas" aria-hidden />;
}
