import type { ReactNode } from "react";

/** GradientText ala React Bits: gradien emas bergerak pelan di atas teks. */
export default function GradientText({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <span className={`rb-gradient-text ${className}`}>{children}</span>;
}
