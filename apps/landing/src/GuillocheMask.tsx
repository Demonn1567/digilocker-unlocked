import type { CSSProperties } from "react";

// A pre-rendered guilloché (public/g/<name>.svg) used as a mask, so it is painted in a token
// colour and costs nothing on the main thread.
export function GuillocheMask({ name, color, opacity, className, style }: { name: string; color: string; opacity: number; className?: string; style?: CSSProperties }) {
  const url = `url(${import.meta.env.BASE_URL}g/${name}.svg)`;
  return (
    <div
      aria-hidden
      className={className}
      style={{ backgroundColor: color, opacity, maskImage: url, WebkitMaskImage: url, maskSize: "100% 100%", WebkitMaskSize: "100% 100%", ...style }}
    />
  );
}
