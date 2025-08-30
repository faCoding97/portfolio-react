// src/components/fx/CursorPro.jsx
import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * CursorPro — یک trail نرم با اسموت‌سازی Catmull–Rom و محو تدریجی.
 * - به تم احترام می‌ذاره (light/dark)
 * - روی دستگاه‌های تاچ غیر فعال می‌شه
 * - reduced-motion: حرکت کم/خاموش
 */
export default function CursorPro({
  length = 24, // تعداد نقاط trail
  baseSize = 8, // ضخامت پایه
  colorLight = "rgba(2, 132, 199, 0.9)", // sky-600
  colorDark = "rgba(56, 189, 248, 0.9)", // sky-400
  glowLight = "rgba(99, 102, 241, 0.28)", // indigo-500/28
  glowDark = "rgba(59, 130, 246, 0.25)", // blue-500/25
  smoothing = 0.18, // اینرسی حرکت
}) {
  const prefersReduced = useReducedMotion();
  const canvasRef = useRef(null);
  const rafRef = useRef(0);
  const pointsRef = useRef([]);
  const targetRef = useRef({ x: 0, y: 0 });
  const posRef = useRef({ x: 0, y: 0 });
  const coarse =
    typeof window !== "undefined" &&
    window.matchMedia?.("(pointer: coarse)").matches;

  // Catmull–Rom interpolation
  const catmullRom = (p0, p1, p2, p3, t) => {
    const v0 = (p2 - p0) * 0.5;
    const v1 = (p3 - p1) * 0.5;
    const t2 = t * t;
    const t3 = t2 * t;
    return (
      (2 * p1 - 2 * p2 + v0 + v1) * t3 +
      (-3 * p1 + 3 * p2 - 2 * v0 - v1) * t2 +
      v0 * t +
      p1
    );
  };

  useEffect(() => {
    if (coarse) return; // روی تاچ خاموش
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { alpha: true });
    let w,
      h,
      dpr = window.devicePixelRatio || 1;

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    // مقدار اولیه نقاط
    pointsRef.current = Array.from({ length }, () => ({ x: w / 2, y: h / 2 }));
    posRef.current = { x: w / 2, y: h / 2 };
    targetRef.current = { x: w / 2, y: h / 2 };

    const move = (e) => {
      targetRef.current.x = e.clientX;
      targetRef.current.y = e.clientY;
    };
    window.addEventListener("pointermove", move, { passive: true });

    const tick = () => {
      // ease به سمت target
      const pos = posRef.current;
      const trg = targetRef.current;
      const ease = prefersReduced ? 0.35 : smoothing;
      pos.x += (trg.x - pos.x) * ease;
      pos.y += (trg.y - pos.y) * ease;

      // shift trail
      const pts = pointsRef.current;
      pts.pop();
      pts.unshift({ x: pos.x, y: pos.y });

      // ترسیم
      ctx.clearRect(0, 0, w, h);

      const isDark = document.documentElement.classList.contains("dark");
      const col = isDark ? colorDark : colorLight;
      const glow = isDark ? glowDark : glowLight;

      // هاله نرم دور نوک
      ctx.globalCompositeOperation = "lighter";
      const g = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, 160);
      g.addColorStop(0, glow);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 160, 0, Math.PI * 2);
      ctx.fill();

      // مسیر اسموت
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = col;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // برای نرمی بیشتر، بین هر 3 نقطه، چند نمونه بینابینی می‌گیریم
      const seg = 8; // نمونه‌برداری هر سگمنت
      for (let i = 0; i < pts.length - 3; i++) {
        for (let t = 0; t < 1; t += 1 / seg) {
          const x = catmullRom(
            pts[i].x,
            pts[i + 1].x,
            pts[i + 2].x,
            pts[i + 3].x,
            t
          );
          const y = catmullRom(
            pts[i].y,
            pts[i + 1].y,
            pts[i + 2].y,
            pts[i + 3].y,
            t
          );

          // ضخامت داینامیک: سرِ trail ضخیم‌تر
          const headFactor = 1 - i / (pts.length - 1);
          const width = Math.max(
            1,
            baseSize * headFactor * (prefersReduced ? 0.5 : 1)
          );
          ctx.lineWidth = width;

          // استروک قطعه‌ای کوتاه (برای جلوگیری از پلی‌لاین سنگین)
          if (t === 0) {
            ctx.beginPath();
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x, y);
          }
        }
      }

      // نوک کرسر (دایره کوچک)
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, Math.max(2, baseSize * 0.4), 0, Math.PI * 2);
      ctx.fill();

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, [
    length,
    baseSize,
    colorLight,
    colorDark,
    glowLight,
    glowDark,
    smoothing,
    prefersReduced,
    coarse,
  ]);

  if (coarse) return null;
  if (prefersReduced) {
    // نسخه‌ی خیلی مینیمال (یک نقطه ساده)
    return (
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[9000]"
        style={{ width: "100%", height: "100%" }}
        aria-hidden
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[9000]"
      style={{ width: "100%", height: "100%" }}
      aria-hidden
    />
  );
}
