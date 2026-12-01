import { useEffect, useRef } from "react";

/**
 * Animates an element's text from the last shown value to `to` (450 ms, ease-out cubic).
 * Returns a ref for the element. Respects prefers-reduced-motion.
 */
export function useCountUp(to, format) {
  const ref = useRef(null), shown = useRef(0), frame = useRef(0);
  useEffect(() => {
    const from = shown.current, start = performance.now();
    const instant = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const step = (now) => {
      const p = instant ? 1 : Math.min(1, (now - start) / 450);
      if (ref.current) ref.current.textContent = format(from + (to - from) * (1 - (1 - p) ** 3));
      if (p < 1) frame.current = requestAnimationFrame(step); else shown.current = to;
    };
    frame.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame.current);
  }, [to, format]);
  return ref;
}
