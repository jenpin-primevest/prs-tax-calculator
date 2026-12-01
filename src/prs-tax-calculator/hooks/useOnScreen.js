import { useEffect, useState } from "react";

/** True while any part of the referenced element is in the viewport. */
export function useOnScreen(ref, initial = true) {
  const [onScreen, setOnScreen] = useState(initial);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return onScreen;
}
