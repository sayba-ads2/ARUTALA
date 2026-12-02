"use client";

import { useEffect, useRef } from "react";

/**
 * Threads ala React Bits: untaian garis emas yang mengalir pelan di latar.
 * Canvas 2D ringan: DPR dibatasi 2, berhenti saat tab tersembunyi atau
 * elemen keluar layar, dan membeku pada satu frame untuk reduced-motion.
 */
type Props = {
  className?: string;
  color?: string;
  amplitude?: number;
  lines?: number;
};

export default function Threads({
  className = "",
  color = "217,183,124",
  amplitude = 46,
  lines = 24,
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let raf = 0;
    let t = 0;
    let visible = true;

    const resize = () => {
      const r = cv.getBoundingClientRect();
      w = r.width;
      h = r.height;
      cv.width = Math.max(1, Math.round(w * dpr));
      cv.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint();
    };

    const paint = () => {
      ctx.clearRect(0, 0, w, h);
      const base = h * 0.58;
      for (let i = 0; i < lines; i++) {
        const p = lines > 1 ? i / (lines - 1) : 0.5;
        const yBase = base + p * h * 0.42;
        ctx.beginPath();
        for (let x = 0; x <= w + 8; x += 6) {
          const k = x / Math.max(w, 1);
          const wave =
            Math.sin(k * Math.PI * 2.05 + t * 0.32 + p * 2.4) * amplitude * (0.3 + 0.7 * p) +
            Math.sin(k * Math.PI * 4.2 - t * 0.19 + p * 1.3) * amplitude * 0.24 +
            Math.sin(k * Math.PI * 1.2 + t * 0.11) * amplitude * 0.42;
          const y = yBase - wave;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const a = 0.07 + (1 - Math.abs(p - 0.5) * 2) * 0.15;
        ctx.strokeStyle = `rgba(${color},${a.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    const loop = () => {
      t += 0.014;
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
    start();

    const ro = new ResizeObserver(resize);
    ro.observe(cv);

    const io = new IntersectionObserver(
      (es) => {
        visible = es.some((e) => e.isIntersecting);
        if (visible && !document.hidden) start();
        else stop();
      },
      { rootMargin: "120px" },
    );
    io.observe(cv);

    const onVis = () => (document.hidden ? stop() : visible && start());
    document.addEventListener("visibilitychange", onVis);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [color, amplitude, lines]);

  return <canvas ref={ref} className={`rb-threads ${className}`} aria-hidden="true" />;
}
