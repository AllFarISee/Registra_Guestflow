import { useEffect, useRef, useState } from "react";

export default function AnimatedNumber({
  value,
  format = (v) => String(v),
  duration = 700,
  startFromZero = false,
}) {
  const [display, setDisplay] = useState(startFromZero ? 0 : value);
  const from = useRef(startFromZero ? 0 : value);

  useEffect(() => {
    const a = from.current;
    const b = value;
    if (a === b) return;
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(b);
      from.current = b;
      return;
    }
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const v = a + (b - a) * eased;
      setDisplay(v);
      from.current = v;
      if (t < 1) raf = requestAnimationFrame(tick);
      else from.current = b;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);

  return <>{format(Math.round(display))}</>;
}
