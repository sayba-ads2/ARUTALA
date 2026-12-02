import type { ReactNode } from "react";

/**
 * Marquee ala React Bits: pita berjalan mulus. Isi diduplikasi agar loop
 * tanpa celah; berhenti saat hover dan dimatikan untuk reduced-motion lewat CSS.
 */
type Props = {
  children: ReactNode;
  className?: string;
  reverse?: boolean;
  duration?: number;
  gap?: string;
};

export default function Marquee({
  children,
  className = "",
  reverse = false,
  duration = 38,
  gap = "2.5rem",
}: Props) {
  return (
    <div
      className={`rb-marquee ${reverse ? "rb-marquee--rev" : ""} ${className}`}
      style={{ ["--rb-mq-d" as string]: `${duration}s`, ["--rb-mq-gap" as string]: gap }}
    >
      <div className="rb-marquee__track">
        <div className="rb-marquee__group">{children}</div>
        <div className="rb-marquee__group" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
