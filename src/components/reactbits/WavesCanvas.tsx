"use client";

import React, { useEffect, useRef } from "react";

interface WavesCanvasProps {
  lineColor?: string;
  accentLineColor?: string;
  waveSpeedX?: number;
  waveSpeedY?: number;
  waveAmpX?: number;
  waveAmpY?: number;
  xGap?: number;
  yGap?: number;
}

interface WavePoint {
  x: number;
  y: number;
  waveX: number;
  waveY: number;
  cx: number;
  cy: number;
  vx: number;
  vy: number;
}

/**
 * React Bits-style interactive flowing Waves background (desert sand / silk ripples)
 * with spring-physics cursor interaction and viewport IntersectionObserver gating.
 */
export function WavesCanvas({
  lineColor = "rgba(196, 151, 50, 0.24)",
  accentLineColor = "rgba(9, 36, 24, 0.08)",
  waveSpeedX = 0.012,
  waveSpeedY = 0.008,
  waveAmpX = 28,
  waveAmpY = 14,
  xGap = 24,
  yGap = 32,
}: WavesCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let lines: WavePoint[][] = [];
    let isVisible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = {
      x: -9999,
      y: -9999,
      lx: -9999,
      ly: -9999,
      vx: 0,
      vy: 0,
    };

    const buildGrid = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      lines = [];
      const rows = Math.ceil((height + yGap * 2) / yGap);
      const cols = Math.ceil((width + xGap * 2) / xGap);

      for (let r = 0; r <= rows; r++) {
        const row: WavePoint[] = [];
        for (let c = 0; c <= cols; c++) {
          row.push({
            x: c * xGap - xGap,
            y: r * yGap - yGap,
            waveX: 0,
            waveY: 0,
            cx: 0,
            cy: 0,
            vx: 0,
            vy: 0,
          });
        }
        lines.push(row);
      }
    };

    buildGrid();

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= -100 && x <= width + 100 && y >= -100 && y <= height + 100) {
        mouse.vx = Math.max(-24, Math.min(24, x - (mouse.lx === -9999 ? x : mouse.lx)));
        mouse.vy = Math.max(-24, Math.min(24, y - (mouse.ly === -9999 ? y : mouse.ly)));
        mouse.lx = x;
        mouse.ly = y;
        mouse.x = x;
        mouse.y = y;
      } else {
        mouse.x = -9999;
        mouse.y = -9999;
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    const ro = new ResizeObserver(buildGrid);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "120px" }
    );
    io.observe(canvas);

    let rafId = 0;
    let t = 0;

    const draw = () => {
      rafId = requestAnimationFrame(draw);
      if (!isVisible && t > 2) return;

      t += reducedMotion ? 0 : 1;
      mouse.vx *= 0.9;
      mouse.vy *= 0.9;

      ctx.clearRect(0, 0, width, height);

      for (let r = 0; r < lines.length; r++) {
        const row = lines[r];
        ctx.beginPath();
        ctx.strokeStyle = r % 3 === 0 ? accentLineColor : lineColor;
        ctx.lineWidth = r % 3 === 0 ? 1 : 1.15;

        for (let c = 0; c < row.length; c++) {
          const p = row[c];
          const phase =
            (p.x + t * waveSpeedX * 42) * 0.0045 +
            (p.y + t * waveSpeedY * 32) * 0.0055;
          p.waveX = Math.cos(phase) * waveAmpX * 0.55;
          p.waveY =
            Math.sin(phase * 1.15 + Math.cos(p.x * 0.003 + t * 0.006)) *
            waveAmpY;

          // Spring cursor ripple interaction
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          const radius = 165;
          if (dist < radius && dist > 0.1) {
            const force = (1 - dist / radius) * 0.28;
            p.vx += (dx / dist) * force * 6 + mouse.vx * force * 0.18;
            p.vy += (dy / dist) * force * 6 + mouse.vy * force * 0.18;
          }

          // Hooke's law spring return + friction
          p.vx += -p.cx * 0.028;
          p.vy += -p.cy * 0.028;
          p.vx *= 0.88;
          p.vy *= 0.88;
          p.cx += p.vx;
          p.cy += p.vy;

          const px = p.x + p.waveX + p.cx;
          const py = p.y + p.waveY + p.cy;

          if (c === 0) {
            ctx.moveTo(px, py);
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.stroke();
      }

      if (reducedMotion) {
        cancelAnimationFrame(rafId);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [lineColor, accentLineColor, waveSpeedX, waveSpeedY, waveAmpX, waveAmpY, xGap, yGap]);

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
        zIndex: 0,
      }}
    />
  );
}
