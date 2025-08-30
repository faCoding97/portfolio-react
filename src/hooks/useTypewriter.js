import { useEffect, useState } from "react";

export function useTypewriter(strings = [], speed = 90, pause = 1000) {
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const [index, setIndex] = useState(0);
  const [sub, setSub] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      // بدون انیمیشن: مستقیم رشته‌ها را نمایش بده
      setSub(strings[index % strings.length] || "");
      const t = setTimeout(
        () => setIndex((i) => (i + 1) % strings.length),
        pause
      );
      return () => clearTimeout(t);
    }
    const current = strings[index % strings.length];
    if (!deleting && sub.length < current.length) {
      const t = setTimeout(
        () => setSub(current.slice(0, sub.length + 1)),
        speed
      );
      return () => clearTimeout(t);
    }
    if (!deleting && sub.length === current.length) {
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }
    if (deleting && sub.length > 0) {
      const t = setTimeout(
        () => setSub(current.slice(0, sub.length - 1)),
        speed / 1.6
      );
      return () => clearTimeout(t);
    }
    if (deleting && sub.length === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % strings.length);
    }
  }, [strings, index, sub, deleting, speed, pause, prefersReduced]);

  return sub;
}
