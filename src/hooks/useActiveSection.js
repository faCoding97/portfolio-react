import { useEffect, useState } from "react";

export function useActiveSection(ids = []) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const opts = { root: null, rootMargin: "-40% 0px -60% 0px", threshold: 0 };
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (els.length === 0) return;

    const map = new Map(els.map((el, i) => [el, i]));

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const i = map.get(entry.target);
          if (i !== undefined) setActiveIndex(i);
        }
      });
    }, opts);

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids.join("|")]);

  return activeIndex;
}
