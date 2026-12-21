"use client";

import { useEffect, useRef } from "react";

type Strand = {
  sx: number;
  sy: number;
  cx: number;
  cy: number;
  ex: number;
  ey: number;
  color: string;
  width: number;
  alpha: number;
  blur: number;
  speed: number;
  phase: number;
  pull: number;
};

function makeStrands(w: number, h: number): Strand[] {
  const cxp = w * 0.5;
  const cyp = h * 0.52;
  const gold = "229,168,60";
  const violet = "75,67,233";
  const defs: Array<[number, number, number, number, string, number, number, number, number, number]> = [
    // from upper corners toward center
    [-0.08 * w, -0.06 * h, 0.24 * w, 0.22 * h, gold, 2.2, 0.42, 14, 0.00026, 0],
    [1.08 * w, -0.06 * h, 0.76 * w, 0.22 * h, gold, 2.2, 0.4, 14, 0.00024, 1.2],
    [-0.12 * w, 0.1 * h, 0.22 * w, 0.34 * h, violet, 1.5, 0.28, 10, 0.00032, 2.1],
    [1.12 * w, 0.1 * h, 0.78 * w, 0.34 * h, gold, 1.5, 0.28, 10, 0.0003, 0.6],
    [-0.05 * w, 0.34 * h, 0.28 * w, 0.44 * h, gold, 1.1, 0.2, 8, 0.00034, 1.7],
    [1.05 * w, 0.34 * h, 0.72 * w, 0.44 * h, violet, 1.1, 0.2, 8, 0.00036, 2.8],
    // from lower corners toward center
    [-0.1 * w, 1.06 * h, 0.26 * w, 0.72 * h, violet, 2.0, 0.34, 13, 0.00022, 0.9],
    [1.1 * w, 1.06 * h, 0.74 * w, 0.72 * h, violet, 2.0, 0.34, 13, 0.00021, 2.4],
    [0.1 * w, 1.12 * h, 0.38 * w, 0.78 * h, violet, 1.2, 0.18, 8, 0.00028, 1.4],
    [0.9 * w, 1.12 * h, 0.62 * w, 0.78 * h, violet, 1.2, 0.18, 8, 0.00029, 3.1],
    // inner accent strands
    [0.06 * w, 0.02 * h, 0.34 * w, 0.3 * h, gold, 0.9, 0.16, 6, 0.00038, 0.3],
    [0.94 * w, 0.02 * h, 0.66 * w, 0.3 * h, violet, 0.9, 0.16, 6, 0.00037, 1.9],
  ];

  return defs.map(([sx, sy, cpx, cpy, color, width, alpha, blur, speed, phase]) => ({
    sx,
    sy,
    cx: cpx,
    cy: cpy,
    ex: cxp + (sx < w / 2 ? -w * 0.03 : w * 0.03),
    ey: cyp + (sy < h / 2 ? -h * 0.02 : h * 0.02),
    color,
    width,
    alpha,
    blur,
    speed,
    phase,
    pull: w * 0.012,
  }));
}

function drawFrame(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, strands: Strand[]) {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#040205";
  ctx.fillRect(0, 0, w, h);

  const cx = w * 0.5;
  const cy = h * 0.52;

  const bloom = 0.82 + (Math.sin(t * 0.00016) + 1) * 0.18;
  const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.42);
  glow.addColorStop(0, `rgba(255,244,220,${0.24 * bloom})`);
  glow.addColorStop(0.07, `rgba(229,168,60,${0.26 * bloom})`);
  glow.addColorStop(0.18, `rgba(75,67,233,${0.2 * bloom})`);
  glow.addColorStop(0.42, "rgba(75,67,233,0.08)");
  glow.addColorStop(1, "rgba(4,2,5,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 3; i += 1) {
    const cloudX = w * (0.18 + i * 0.34) + Math.sin(t * 0.000025 + i * 2.1) * w * 0.08;
    const cloudY = h * (0.78 + (i % 2) * 0.08) + Math.cos(t * 0.00002 + i) * h * 0.025;
    const cloud = ctx.createRadialGradient(cloudX, cloudY, 0, cloudX, cloudY, w * 0.36);
    cloud.addColorStop(0, "rgba(75,67,233,0.19)");
    cloud.addColorStop(0.42, "rgba(29,22,78,0.14)");
    cloud.addColorStop(1, "rgba(4,2,5,0)");
    ctx.fillStyle = cloud;
    ctx.fillRect(0, h * 0.48, w, h * 0.52);
  }

  ctx.globalCompositeOperation = "screen";
  for (const s of strands) {
    const drift = Math.sin(t * s.speed + s.phase) * s.pull;
    const driftY = Math.cos(t * s.speed * 0.8 + s.phase) * s.pull * 0.35;
    for (let fiber = -2; fiber <= 2; fiber += 1) {
      const offset = fiber * Math.max(1, w * 0.0015);
      const alpha = s.alpha * (fiber === 0 ? 1 : 0.34);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(s.sx + offset * 0.25, s.sy);
      ctx.quadraticCurveTo(s.cx + drift + offset, s.cy + driftY + offset * 0.8, s.ex - offset * 0.2, s.ey + offset * 0.15);
      ctx.lineCap = "round";
      ctx.shadowColor = `rgba(${s.color},${alpha})`;
      ctx.shadowBlur = s.blur * 2.1;
      ctx.strokeStyle = `rgba(${s.color},${alpha * 0.3})`;
      ctx.lineWidth = s.width * 5;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = `rgba(${s.color},${alpha})`;
      ctx.lineWidth = s.width;
      ctx.stroke();
      ctx.restore();
    }
  }
  ctx.globalCompositeOperation = "source-over";

  // soft core haze to hide convergence point
  const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.16);
  core.addColorStop(0, "rgba(255,244,220,0.2)");
  core.addColorStop(0.35, "rgba(75,67,233,0.11)");
  core.addColorStop(1, "rgba(4,2,5,0)");
  ctx.fillStyle = core;
  ctx.fillRect(0, 0, w, h);
}

export default function HeroConvergingBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let strands: Strand[] = [];
    let raf = 0;
    let scrollResumeTimer = 0;
    let tabVisible = document.visibilityState !== "hidden";
    let inView = false;
    let scrolling = false;
    let running = false;
    let observer: IntersectionObserver | null = null;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const nextW = Math.floor(width * dpr);
      const nextH = Math.floor(height * dpr);
      strands = makeStrands(width, height);
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame(ctx, width, height, 0, strands);
    };

    const stop = () => {
      canvas.classList.add("is-paused");
      if (!running) return;
      running = false;
      window.cancelAnimationFrame(raf);
    };

    const render = (time: number) => {
      if (!running) return;
      drawFrame(ctx, width, height, time, strands);
      raf = window.requestAnimationFrame(render);
    };

    const canAnimate = () => !reduceMotion.matches && tabVisible && inView && !scrolling;

    const start = () => {
      if (running || !canAnimate()) return;
      canvas.classList.remove("is-paused");
      running = true;
      raf = window.requestAnimationFrame(render);
    };

    const sync = () => {
      if (!canAnimate()) {
        stop();
      } else {
        start();
      }
    };

    const onMotionChange = () => {
      if (reduceMotion.matches) {
        stop();
        drawFrame(ctx, width, height, 0, strands);
      } else {
        sync();
      }
    };

    const onVisibility = () => {
      tabVisible = document.visibilityState !== "hidden";
      sync();
    };

    const onScroll = () => {
      if (!inView || reduceMotion.matches || !tabVisible) return;
      scrolling = true;
      stop();
      window.clearTimeout(scrollResumeTimer);
      scrollResumeTimer = window.setTimeout(() => {
        scrolling = false;
        sync();
      }, 140);
    };

    const updateVisibility = () => {
      const rect = canvas.getBoundingClientRect();
      const visible = rect.bottom > 0 && rect.top < window.innerHeight;
      if (visible === inView) return;
      inView = visible;
      sync();
    };

    const onResize = () => {
      resize();
      sync();
    };

    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(([entry]) => {
        const visible = entry.isIntersecting;
        if (visible === inView) return;
        inView = visible;
        sync();
      });
      observer.observe(canvas);
    } else {
      window.addEventListener("scroll", updateVisibility, { passive: true });
      updateVisibility();
    }

    reduceMotion.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    onResize();

    return () => {
      stop();
      window.clearTimeout(scrollResumeTimer);
      observer?.disconnect();
      reduceMotion.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", updateVisibility);
    };
  }, []);

  return <canvas ref={ref} className="art swaniki-hero-backdrop" aria-hidden="true" />;
}
