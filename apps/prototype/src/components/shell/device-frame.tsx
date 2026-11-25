import { useEffect, useState, type ReactNode } from "react";
import { Guilloche } from "@/components/brand/guilloche";

const FRAME_W = 390 + 24;
const FRAME_H = 844 + 24;

function useFitScale(sidePanel: boolean): number {
  const [scale, setScale] = useState(1);
  useEffect(
    function trackSize() {
      function update() {
        const availableH = window.innerHeight - 48;
        const availableW = window.innerWidth - (sidePanel ? 420 : 48);
        setScale(Math.min(1, availableH / FRAME_H, availableW / FRAME_W));
      }
      update();
      window.addEventListener("resize", update);
      return function stop() {
        window.removeEventListener("resize", update);
      };
    },
    [sidePanel],
  );
  return scale;
}

// A realistic but minimal phone, so desktop viewers judge the design at true mobile scale.
export function DeviceFrame({ children, side }: { children: ReactNode; side?: ReactNode }) {
  const scale = useFitScale(Boolean(side));
  return (
    <div className="relative flex min-h-dvh items-center justify-center gap-10 overflow-hidden bg-paper-2 px-6">
      <Guilloche seed="frame-backdrop" variant="rosette" width={1400} height={1400} color="var(--ink)" opacity={0.045} strokeWidth={0.6} className="pointer-events-none absolute top-1/2 left-1/2 size-[1400px] -translate-x-1/2 -translate-y-1/2" />
      {side ? <aside className="relative z-10 w-[340px] shrink-0">{side}</aside> : null}
      <div className="relative z-10 shrink-0" style={{ width: FRAME_W * scale, height: FRAME_H * scale }}>
        <div className="absolute top-0 left-0 origin-top-left rounded-[60px] bg-[oklch(0.17_0.01_262)] p-3 shadow-[0_0_0_1.5px_oklch(0.34_0.01_262),0_40px_80px_-24px_oklch(0.2_0.02_262/0.45),0_12px_24px_-8px_oklch(0.2_0.02_262/0.25)]" style={{ width: FRAME_W, height: FRAME_H, transform: `scale(${scale})` }}>
          <div className="relative h-[844px] w-[390px] overflow-hidden rounded-[48px] bg-paper">
            {children}
            <div aria-hidden className="pointer-events-none absolute top-[11px] left-1/2 z-[60] h-[34px] w-[122px] -translate-x-1/2 rounded-full bg-black" />
          </div>
        </div>
      </div>
    </div>
  );
}
