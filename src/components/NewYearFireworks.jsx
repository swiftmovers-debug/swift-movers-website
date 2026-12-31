"use client";

import { useEffect, useRef } from "react";

const COLORS = ["#FDB913", "#F7941D", "#38BDF8", "#34D399", "#F8FAFC", "#FB7185"];

export default function NewYearFireworks({ durationMs = 3600 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = Math.min(window.innerHeight * 0.72, 640));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = Math.min(window.innerHeight * 0.72, 640);
    };
    window.addEventListener("resize", onResize, { passive: true });

    const particles = [];
    const spawnBurst = (cx, cy, count = 34) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 1.6 + Math.random() * 4.2;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.6,
          alpha: 1,
          decay: 0.014 + Math.random() * 0.012,
          radius: 1.6 + Math.random() * 2.2,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        });
      }
    };

    const startMs = performance.now();
    spawnBurst(width * 0.25, height * 0.34, 32);
    const t1 = window.setTimeout(() => spawnBurst(width * 0.72, height * 0.28, 36), 450);
    const t2 = window.setTimeout(() => spawnBurst(width * 0.5, height * 0.24, 42), 950);
    const t3 = window.setTimeout(() => spawnBurst(width * 0.35, height * 0.4, 26), 1550);

    const tick = (now) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.055;
        p.vx *= 0.988;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (now - startMs < durationMs || particles.length > 0) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, [durationMs]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-40 w-full"
    />
  );
}
