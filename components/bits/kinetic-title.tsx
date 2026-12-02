"use client";

import { useEffect, useRef } from "react";

/**
 * KineticTitle ala React Bits: tiap huruf naik-memutar dari balik garis.
 * Teks asli tetap ada di DOM (aria-label) sehingga pembaca layar dan
 * tanpa-JS mendapat judul utuh.
 */
type Props = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "span";
  startDelay?: number;
};

export default function KineticTitle({
  text,
  className = "",
  as = "h1",
  startDelay = 120,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-on");
      return;
    }
    const id = window.setTimeout(() => el.classList.add("is-on"), startDelay);
    return () => window.clearTimeout(id);
  }, [startDelay, text]);

  const Tag = as as "h1";
  const words = text.split(" ");

  return (
    <Tag ref={ref as React.Ref<HTMLHeadingElement>} className={`rb-kinetic ${className}`} aria-label={text}>
      {words.map((word, wi) => (
        <span className="rb-kinetic__w" key={`${word}-${wi}`} aria-hidden="true">
          {Array.from(word).map((ch, ci) => (
            <span
              className="rb-kinetic__c"
              style={{ ["--ci" as string]: String(wi * 3 + ci) }}
              key={ci}
            >
              {ch}
            </span>
          ))}
          {wi < words.length - 1 ? <span className="rb-kinetic__sp" aria-hidden="true"> </span> : null}
        </span>
      ))}
    </Tag>
  );
}
