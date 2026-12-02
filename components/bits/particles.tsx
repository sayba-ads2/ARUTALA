"use client";

import { useEffect, useRef } from "react";

/**
 * Particles ala React Bits: kunang-kunang halus naik perlahan dengan
 * kedip lembut. Kanvas berhenti saat tidak terlihat / tab nonaktif.
 */
type Props = {
  className?: string;
  density?: number;
};

type Dot = { x: number; y: number; r: number; vy: number; vx: number; ph: number; sp: number };

export default function Particles({ className = "", density = 0.00006 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let raf = 0;
    let dots: Dot[] = [];

    const seed = () => {
      const n = Math.max(14, Math.min(90, Math.round(w * h * density)));
      dots = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.6 + Math.random() * 1.6,
        vy: 0.08 + Math.random() * 0.22,
        vx: (Math.random() - 0.5) * 0.12,
        ph: Math.random() * Math.PI * 2,
        sp: 0.004 + Math.random() * 0.01,
      }));
    };

    const resize = () => {
      const r = cv.getBoundingClientRect();
      w = r.width;
      h = r.height;
      cv.width = Math.max(1, Math.round(w * dpr));
      cv.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const paint = () => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        const a = 0.18 + (Math.sin(d.ph) * 0.5 + 0.5) * 0.55;
        ctx.beginPath();
        ctx.fillStyle = `rgba(240,214,164,${a.toFixed(3)})`;
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      for (const d of dots) {
        d.ph += d.sp;
        d.y -= d.vy;
        d.x += d.vx;
        if (d.y < -4) {
          d.y = h + 4;
          d.x = Math.random() * w;
        }
        if (d.x < -4) d.x = w + 4;
        if (d.x > w + 4) d.x = -4;
      }
      paint();
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reduce || raf) return;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    resize();
    paint();
    start();

    const ro = new ResizeObserver(resize);
    ro.observe(cv);
    const io = new IntersectionObserver(
      (es) => (es.some((e) => e.isIntersecting) && !document.hidden ? start() : stop()),
      { rootMargin: "100px" },
    );
    io.observe(cv);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [density]);

  return <canvas ref={ref} className={`rb-particles ${className}`} aria-hidden="true" />;
}
