"use client";

import React, { useEffect, useRef } from "react";

interface GoldDustCanvasProps {
  density?: number;
  darkSurface?: boolean;
  connectLines?: boolean;
}

/**
 * React Bits-style interactive Particles background (gold grain & constellation links)
 * with depth parallax, pointer reactivity, and viewport IntersectionObserver gating.
 */
export function GoldDustCanvas({
  density = 52,
  darkSurface = false,
  connectLines = false,
}: GoldDustCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let w = 0;
    let h = 0;
    let isVisible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles = Array.from({ length: density }, () => {
      const depth = 0.45 + Math.random() * 0.9;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: (0.8 + Math.random() * 1.6) * depth,
        depth,
        vx: (Math.random() - 0.5) * 0.28 * depth,
        vy: (-0.1 - Math.random() * 0.26) * depth,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.25 + Math.random() * 0.48,
      };
    });

    let mx = -9999;
    let my = -9999;
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "120px" }
    );
    io.observe(canvas);

    let raf = 0;
    let frameCount = 0;
    const draw = (t: number) => {
      if (!reduced) {
        raf = requestAnimationFrame(draw);
      }
      if (!isVisible && frameCount > 2) return;
      frameCount += 1;

      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reduced) {
          p.x += p.vx + Math.sin(t * 0.0008 + p.phase) * 0.14;
          p.y += p.vy;

          const dx = p.x - mx;
          const dy = p.y - my;
          const dist = Math.hypot(dx, dy);
          if (dist < 110 && dist > 1) {
            const push = (1 - dist / 110) * 0.85 * p.depth;
            p.x += (dx / dist) * push;
            p.y += (dy / dist) * push;
          }

          if (p.y < -12) {
            p.y = h + 12;
            p.x = Math.random() * w;
          }
          if (p.x < -12) p.x = w + 12;
          if (p.x > w + 12) p.x = -12;
        }

        // Delicate gold constellation lines between close particles
        if (connectLines) {
          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            const d = Math.hypot(p.x - q.x, p.y - q.y);
            if (d < 120) {
              const lineAlpha = (1 - d / 120) * (darkSurface ? 0.16 : 0.1);
              ctx.strokeStyle = darkSurface
                ? `rgba(223, 192, 108, ${lineAlpha.toFixed(3)})`
                : `rgba(180, 134, 34, ${lineAlpha.toFixed(3)})`;
              ctx.lineWidth = 0.75;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.stroke();
            }
          }
        }

        const twinkle =
          p.alpha * (0.62 + 0.38 * Math.sin(t * 0.0022 + p.phase));
        ctx.fillStyle = darkSurface
          ? `rgba(223, 192, 108, ${twinkle.toFixed(3)})`
          : `rgba(168, 122, 24, ${(twinkle * 0.75).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [density, darkSurface, connectLines]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 1,
      }}
    />
  );
}
