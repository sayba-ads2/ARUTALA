"use client";

import { useEffect, useRef } from "react";

/**
 * BlurText ala React Bits: kalimat muncul kata demi kata, dari kabur ke tajam,
 * dipicu saat elemen masuk layar.
 */
type Props = {
  text: string;
  className?: string;
  as?: "p" | "span" | "div" | "h1" | "h2" | "h3";
  delay?: number;
};

export default function BlurText({ text, className = "", as = "p", delay = 46 }: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll<HTMLElement>("[data-bw]");
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-on");
      return;
    }
    words.forEach((wd, i) => wd.style.setProperty("--bw-d", `${i * delay}ms`));

    const io = new IntersectionObserver(
      (es) => {
        if (!es.some((e) => e.isIntersecting)) return;
        el.classList.add("is-on");
        io.disconnect();
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [text, delay]);

  const Tag = as as "p";
  return (
    <Tag ref={ref as React.Ref<HTMLParagraphElement>} className={`rb-blurtext ${className}`}>
      {text.split(" ").map((wd, i) => (
        <span className="rb-blurtext__w" data-bw key={`${wd}-${i}`}>
          {wd}
          {" "}
        </span>
      ))}
    </Tag>
  );
}
