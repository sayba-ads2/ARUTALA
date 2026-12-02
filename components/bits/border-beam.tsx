import type { ReactNode } from "react";

/**
 * BorderBeam ala React Bits: satu titik cahaya berputar mengelilingi tepi.
 * Murni CSS (conic-gradient + mask), aman untuk SSR dan hemat GPU.
 */
export default function BorderBeam({
  children,
  className = "",
  duration = 7,
  radius = "var(--r)",
}: {
  children: ReactNode;
  className?: string;
  duration?: number;
  radius?: string;
}) {
  return (
    <div
      className={`rb-beam ${className}`}
      style={{ ["--rb-beam-d" as string]: `${duration}s`, ["--rb-beam-r" as string]: radius }}
    >
      <span className="rb-beam__ring" aria-hidden="true" />
      {children}
    </div>
  );
}
