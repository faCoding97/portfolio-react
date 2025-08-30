// src/components/ProgressBar.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";

export default function ProgressBar({
  sections,
  mode = "fixed",
  activeIndex: externalActive,
}) {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const springCfg = prefersReduced
    ? { stiffness: 200, damping: 40, mass: 1 }
    : { stiffness: 40, damping: 30, mass: 0.9 };
  const eased = useSpring(scrollYProgress, springCfg);
  const width = useTransform(eased, [0, 1], ["0%", "100%"]);

  const pathRef = useRef(null);
  const [len, setLen] = useState(0);
  useEffect(() => {
    if (!pathRef.current) return;
    const svg = pathRef.current.closest("svg");
    const update = () => setLen(pathRef.current.getTotalLength());
    update();
    const ro = new ResizeObserver(update);
    if (svg) ro.observe(svg);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  const dashOffset = useTransform(eased, [0, 1], [len, 0]);

  const [percent, setPercent] = useState(0);
  useMotionValueEvent(eased, "change", (v) => setPercent(Math.round(v * 100)));

  const [activeIndex, setActiveIndex] = useState(0);
  useEffect(() => {
    if (typeof externalActive === "number") {
      setActiveIndex(externalActive);
      return;
    }
    const unsub = eased.on("change", (v) => {
      const p = v * 100;
      if (p < 25) setActiveIndex(0);
      else if (p < 50) setActiveIndex(1);
      else if (p < 75) setActiveIndex(2);
      else setActiveIndex(3);
    });
    return () => unsub();
  }, [eased, externalActive]);

  const stations = useMemo(() => [0.1, 0.38, 0.66, 0.92], []);
  const [points, setPoints] = useState([]);
  useEffect(() => {
    if (!pathRef.current) return;
    const total = pathRef.current.getTotalLength();
    const arr = stations.map((t) =>
      pathRef.current.getPointAtLength(total * t)
    );
    setPoints(arr);
  }, [len, stations]);

  const positionClass =
    mode === "fixed" ? "fixed top-0 left-0 right-0" : "sticky top-0";

  return (
    <header
      role="progressbar"
      aria-label="Scroll progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      className={`${positionClass} z-[9999] w-full surface shadow-lg`}>
      {/* strip */}
      <div className="relative h-1.5 w-full overflow-hidden">
        <motion.div
          style={{ width, willChange: "transform" }}
          className="h-full progress-bg"
        />
      </div>

      <div className="relative">
        <svg viewBox="0 0 1200 160" className="mx-auto h-24 w-full">
          <motion.path
            ref={pathRef}
            d="M20,120 C200,40 360,200 560,90 C740,-10 920,160 1180,60"
            fill="none"
            stroke="url(#grad)"
            strokeWidth="4"
            strokeDasharray={len}
            style={
              prefersReduced ? undefined : { strokeDashoffset: dashOffset }
            }
          />
          <defs>
            <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="50%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#22c55e" />
            </linearGradient>
          </defs>

          {points.map((p, i) => (
            <g key={i}>
              <circle
                cx={p?.x || 0}
                cy={p?.y || 0}
                r="8"
                fill={i <= activeIndex ? "#22c55e" : "#374151"}
              />
              <circle
                cx={p?.x || 0}
                cy={p?.y || 0}
                r="18"
                fill={i <= activeIndex ? "#22c55e22" : "transparent"}
              />
            </g>
          ))}
        </svg>

        <nav
          aria-label="Sections"
          className="mx-auto grid max-w-5xl grid-cols-4 gap-2 px-4 pb-4 text-center text-xs md:text-sm">
          {sections.map((s, i) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-current={i === activeIndex ? "true" : undefined}
              className={`transition-colors focus:outline-none focus:ring-2 focus:ring-white/30 rounded ${
                i === activeIndex
                  ? "text-neutral-900 dark:text-white"
                  : "text-neutral-500 dark:text-neutral-400"
              }`}>
              {s.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
