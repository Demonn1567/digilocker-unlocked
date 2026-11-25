import { useEffect, useState } from "react";

function readNow(): number {
  return Date.now();
}

// A ticking clock for countdowns. Reading Date.now() directly during render is impure.
export function useNow(intervalMs = 30000): number {
  const [now, setNow] = useState(readNow);
  useEffect(
    function tick() {
      const timer = window.setInterval(function update() {
        setNow(readNow());
      }, intervalMs);
      return function stop() {
        window.clearInterval(timer);
      };
    },
    [intervalMs],
  );
  return now;
}
