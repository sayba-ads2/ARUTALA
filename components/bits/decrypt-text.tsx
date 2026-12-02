"use client";

import { useEffect, useRef } from "react";

/**
 * DecryptText ala React Bits: label teknis "terbaca" dari derau karakter
 * saat masuk layar. Tanpa-JS / reduced-motion: teks langsung final.
 */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\—:<>";

type Props = { text: string; className?: string; speed?: number };

export default function DecryptText({ text, className = "", speed = 34 }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let revealed = 0;
    let last = 0;

    const step = (now: number) => {
      if (now - last >= speed) {
        last = now;
        revealed = Math.min(text.length, revealed + 1);
        let out = text.slice(0, revealed);
        for (let i = revealed; i < text.length; i++) {
          out += /\s/.test(text[i]) ? text[i] : GLYPHS[(Math.random() * GLYPHS.length) | 0];
        }
        el.textContent = out;
      }
      if (revealed < text.length) raf = requestAnimationFrame(step);
      else el.textContent = text;
    };

    const io = new IntersectionObserver(
      (es) => {
        if (!es.some((e) => e.isIntersecting)) return;
        io.disconnect();
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [text, speed]);

  return (
    <span ref={ref} className={`rb-decrypt ${className}`}>
      {text}
    </span>
  );
}
