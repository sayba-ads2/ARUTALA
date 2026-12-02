"use client";

import { useEffect, useState } from "react";

/**
 * RotatingText ala React Bits: satu frasa berganti dengan kenaikan halus.
 * Area dikunci setinggi satu baris supaya tata letak tidak melompat.
 */
type Props = {
  words: string[];
  className?: string;
  intervalMs?: number;
};

export default function RotatingText({ words, className = "", intervalMs = 2600 }: Props) {
  const [i, setI] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (words.length < 2) return;
    setReady(true);
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((v) => (v + 1) % words.length), intervalMs);
    return () => window.clearInterval(t);
  }, [words, intervalMs]);

  return (
    <span className={`rb-rotate ${ready ? "is-ready" : ""} ${className}`} aria-label={words[i]}>
      <span className="rb-rotate__inner" style={{ ["--ri" as string]: String(i) }} aria-hidden="true">
        {words.map((w, idx) => (
          <span className="rb-rotate__w" data-on={idx === i ? "1" : undefined} key={w + idx}>
            {w}
          </span>
        ))}
      </span>
    </span>
  );
}
