"use client";

import { useEffect, useRef } from "react";

type SpriteKind = "rose" | "jasmine" | "ivory" | "sage" | "gold";

type CelebrationParticle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity: number;
  drag: number;
  size: number;
  rot: number;
  vRot: number;
  tiltPhase: number;
  vTilt: number;
  swayFreq: number;
  swayAmp: number;
  phase: number;
  alpha: number;
  life: number;
  maxLife: number;
  kind: SpriteKind;
};

function pickKind(isBurst: boolean): SpriteKind {
  const r = Math.random();
  if (isBurst) {
    if (r < 0.24) return "rose";
    if (r < 0.48) return "jasmine";
    if (r < 0.68) return "ivory";
    if (r < 0.82) return "sage";
    return "gold";
  }
  if (r < 0.26) return "rose";
  if (r < 0.56) return "jasmine";
  if (r < 0.78) return "ivory";
  if (r < 0.9) return "sage";
  return "gold";
}

function sizeForKind(kind: SpriteKind, foreground: boolean): number {
  const boost = foreground ? 1.32 : 1;
  switch (kind) {
    case "rose":
      return (22 + Math.random() * 18) * boost;
    case "jasmine":
      return (16 + Math.random() * 14) * boost;
    case "ivory":
    case "sage":
      return (11 + Math.random() * 10) * boost;
    case "gold":
      return (2.2 + Math.random() * 3.0) * (foreground ? 1.2 : 1);
  }
}

function makeBurstParticle(w: number, h: number): CelebrationParticle {
  const angle = Math.random() * Math.PI * 2;
  const speed = 3.0 + Math.random() * (Math.min(w, h) * 0.014 + 6.0);
  const kind = pickKind(true);
  const foreground = Math.random() < 0.16;
  return {
    x: w * 0.5 + (Math.random() - 0.5) * 26,
    y: h * 0.5 + (Math.random() - 0.5) * 26,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed - 1.4,
    gravity: kind === "gold" ? 0.04 : 0.07,
    drag: 0.962,
    size: sizeForKind(kind, foreground),
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.08,
    tiltPhase: Math.random() * Math.PI * 2,
    vTilt: 0.04 + Math.random() * 0.05,
    swayFreq: 1.4 + Math.random() * 1.5,
    swayAmp: 0.32 + Math.random() * 0.5,
    phase: Math.random() * Math.PI * 2,
    alpha: kind === "gold" ? 0.85 : 0.88,
    life: 0,
    maxLife: 180 + Math.random() * 85,
    kind,
  };
}

function makeShowerParticle(w: number, h: number): CelebrationParticle {
  const mode = Math.random();
  let x: number;
  let y: number;
  let vx: number;
  let vy: number;

  if (mode < 0.25) {
    x = w * (0.04 + Math.random() * 0.24);
    y = h * (0.05 + Math.random() * 0.55);
    vx = 1.5 + Math.random() * 3.0;
    vy = 1.1 + Math.random() * 2.2;
  } else if (mode < 0.5) {
    x = w * (0.72 + Math.random() * 0.24);
    y = h * (0.05 + Math.random() * 0.55);
    vx = -(1.5 + Math.random() * 3.0);
    vy = 1.1 + Math.random() * 2.2;
  } else {
    x = Math.random() * w;
    y = -24 - Math.random() * 48;
    vx = (Math.random() - 0.5) * 1.3;
    vy = 1.6 + Math.random() * 2.4;
  }

  const kind = pickKind(false);
  const foreground = Math.random() < 0.15;
  return {
    x,
    y,
    vx,
    vy,
    gravity: kind === "gold" ? 0.016 : 0.03,
    drag: 0.992,
    size: sizeForKind(kind, foreground),
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.045,
    tiltPhase: Math.random() * Math.PI * 2,
    vTilt: 0.03 + Math.random() * 0.045,
    swayFreq: 1.2 + Math.random() * 1.3,
    swayAmp: 0.4 + Math.random() * 0.65,
    phase: Math.random() * Math.PI * 2,
    alpha: kind === "gold" ? 0.78 : 0.88,
    life: 0,
    maxLife: 165 + Math.random() * 90,
    kind,
  };
}

/** Graceful botanical blossom shower when the silk entrance curtain parts. */
export default function EntranceCelebration({
  active,
  onDone,
}: {
  active: boolean;
  onDone?: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onDoneRef = useRef(onDone);
  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  const spritesRef = useRef<Record<Exclude<SpriteKind, "gold">, HTMLImageElement | null>>({
    rose: null,
    jasmine: null,
    ivory: null,
    sage: null,
  });

  useEffect(() => {
    const sources: Record<Exclude<SpriteKind, "gold">, string> = {
      rose: "/art/blossom-rose.webp",
      jasmine: "/art/blossom-jasmine.webp",
      ivory: "/art/petal-ivory.webp",
      sage: "/art/petal-sage.webp",
    };
    (Object.keys(sources) as Array<Exclude<SpriteKind, "gold">>).forEach((key) => {
      const img = new Image();
      img.src = sources[key];
      img.decode?.().catch(() => undefined);
      spritesRef.current[key] = img;
    });
  }, []);

  useEffect(() => {
    if (!active) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      const t = window.setTimeout(() => onDoneRef.current?.(), 150);
      return () => window.clearTimeout(t);
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const particles: CelebrationParticle[] = Array.from({ length: 70 }, () =>
      makeBurstParticle(w, h)
    );

    const startTime = performance.now();
    const spawnDuration = 2100;
    let lastSpawn = startTime;
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = elapsed * 0.001;

      if (elapsed < spawnDuration && now - lastSpawn > 28 && particles.length < 175) {
        const batch = elapsed < 1050 ? 3 : 2;
        for (let i = 0; i < batch; i++) {
          particles.push(makeShowerParticle(w, h));
        }
        lastSpawn = now;
      }

      ctx.clearRect(0, 0, w, h);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx + Math.sin(t * p.swayFreq + p.phase) * p.swayAmp;
        p.y += p.vy;
        p.rot += p.vRot;
        p.tiltPhase += p.vTilt;

        if (p.life >= p.maxLife || p.y > h + 90) {
          particles.splice(i, 1);
          continue;
        }

        const lifeRatio = p.life / p.maxLife;
        const fadeOut = lifeRatio > 0.72 ? Math.max(0, 1 - (lifeRatio - 0.72) / 0.28) : 1;
        const globalFade = elapsed > 3000 ? Math.max(0, 1 - (elapsed - 3000) / 1100) : 1;
        const drawAlpha = p.alpha * fadeOut * globalFade;
        if (drawAlpha <= 0.01) continue;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.globalAlpha = drawAlpha;

        if (p.kind === "gold") {
          const twinkle = 0.55 + 0.45 * Math.sin(t * 7 + p.phase);
          ctx.globalAlpha = drawAlpha * twinkle;
          const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 1.4);
          grad.addColorStop(0, "#fdfaf2");
          grad.addColorStop(0.55, "#d8c088");
          grad.addColorStop(1, "rgba(216, 192, 136, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 1.4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const img = spritesRef.current[p.kind];
          if (img && img.complete && img.naturalWidth > 0) {
            ctx.rotate(p.rot);
            const flipY =
              p.kind === "rose" || p.kind === "jasmine"
                ? 0.58 + 0.42 * Math.abs(Math.cos(p.tiltPhase))
                : 0.45 + 0.55 * Math.cos(p.tiltPhase);
            ctx.scale(1, flipY);
            const aspect = img.naturalHeight / img.naturalWidth;
            const drawW = p.size;
            const drawH = p.size * aspect;
            ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
          }
        }
        ctx.restore();
      }

      if (particles.length > 0 && elapsed < 4300) {
        raf = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w, h);
        onDoneRef.current?.();
      }
    };

    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [active]);

  return <canvas ref={canvasRef} className="celebration-canvas" aria-hidden />;
}
