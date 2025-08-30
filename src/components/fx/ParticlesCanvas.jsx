import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export default function ParticlesCanvas({ count = 80 }) {
  const prefersReduced = useReducedMotion();
  const ref = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d", { alpha: true });
    let w,
      h,
      device = window.devicePixelRatio || 1;

    const particles = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0006,
      vy: (Math.random() - 0.5) * 0.0006,
      r: 1 + Math.random() * 2,
    }));

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * device;
      canvas.height = h * device;
      ctx.setTransform(device, 0, 0, device, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = 0.9;
      particles.forEach((p) => {
        p.x += prefersReduced ? 0 : p.vx;
        p.y += prefersReduced ? 0 : p.vy;
        if (p.x < 0 || p.x > 1) p.vx *= -1;
        if (p.y < 0 || p.y > 1) p.vy *= -1;

        const X = p.x * w;
        const Y = p.y * h;

        // نقطه
        ctx.fillStyle = "rgba(125, 211, 252, 0.6)"; // sky-300
        ctx.beginPath();
        ctx.arc(X, Y, p.r, 0, Math.PI * 2);
        ctx.fill();

        // خطوط نزدیک
        particles.forEach((q) => {
          const qX = q.x * w,
            qY = q.y * h;
          const dx = X - qX,
            dy = Y - qY;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < 120 * 120) {
            const a = 1 - dist2 / (120 * 120);
            ctx.strokeStyle = `rgba(99,102,241,${0.12 * a})`; // indigo-500 faint
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(X, Y);
            ctx.lineTo(qX, qY);
            ctx.stroke();
          }
        });
      });

      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [count, prefersReduced]);

  return (
    <canvas
      ref={ref}
      className="pointer-events-none fixed inset-0 z-0"
      style={{ width: "100%", height: "100%" }}
    />
  );
}
