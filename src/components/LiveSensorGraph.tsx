"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const SAMPLES = 140;
const WIDTH = 560;
const HEIGHT = 210;
const BASELINE = 128;
const THRESHOLD_Y = 66;

export function LiveSensorGraph() {
  const { lang } = useLanguage();
  const [pathD, setPathD] = useState<string>(
    `M 0 ${BASELINE} L ${WIDTH} ${BASELINE}`
  );
  const [areaD, setAreaD] = useState<string>(
    `M 0 ${BASELINE} L ${WIDTH} ${BASELINE} L ${WIDTH} ${HEIGHT} L 0 ${HEIGHT} Z`
  );
  const [tapCount, setTapCount] = useState<number>(3);
  const [lastEvent, setLastEvent] = useState<{
    id: number;
    type: "tap" | "wrist";
  } | null>({ id: 1, type: "tap" });
  const [pulsePeak, setPulsePeak] = useState<{ x: number; y: number } | null>(
    null
  );

  // Ring buffer of normalized acceleration values (-1 .. +1.2)
  const bufferRef = useRef<number[]>(new Array(SAMPLES).fill(0));
  const pendingEventRef = useRef<{
    type: "tap" | "wrist";
    step: number;
  } | null>(null);
  const tickRef = useRef<number>(0);

  const triggerTap = () => {
    pendingEventRef.current = { type: "tap", step: 0 };
  };

  const triggerWrist = () => {
    pendingEventRef.current = { type: "wrist", step: 0 };
  };

  useEffect(() => {
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let lastTime = performance.now();
    const STEP_MS = 28; // ~35Hz smooth scroll

    const buildPaths = (buf: number[]) => {
      const dx = WIDTH / (SAMPLES - 1);
      let d = "";
      let peakX = 0;
      let peakY = BASELINE;
      let foundPeak = false;

      for (let i = 0; i < SAMPLES; i++) {
        const x = i * dx;
        const y = BASELINE - buf[i] * 92;
        d += i === 0 ? `M ${x.toFixed(1)} ${y.toFixed(1)}` : ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
        if (y < THRESHOLD_Y - 6 && y < peakY) {
          peakY = y;
          peakX = x;
          foundPeak = true;
        }
      }
      setPathD(d);
      setAreaD(`${d} L ${WIDTH} ${HEIGHT} L 0 ${HEIGHT} Z`);
      setPulsePeak(foundPeak ? { x: peakX, y: peakY } : null);
    };

    if (reducedMotion) {
      // Render a crisp static tap pulse for reduced-motion users
      const buf = new Array(SAMPLES).fill(0);
      for (let i = 0; i < SAMPLES; i++) {
        buf[i] = Math.sin(i * 0.14) * 0.08;
      }
      const p = 66;
      buf[p - 2] = 0.25;
      buf[p - 1] = 0.68;
      buf[p] = 1.05;
      buf[p + 1] = -0.35;
      buf[p + 2] = 0.14;
      buildPaths(buf);
      return;
    }

    const loop = (now: number) => {
      rafId = requestAnimationFrame(loop);
      if (now - lastTime < STEP_MS) return;
      lastTime = now;

      tickRef.current += 1;
      const t = tickRef.current;

      // Auto-trigger a realistic finger tap every ~95 ticks (~2.6s) and occasional wrist sway
      if (!pendingEventRef.current) {
        if (t % 140 === 20) {
          pendingEventRef.current = { type: "tap", step: 0 };
        } else if (t % 140 === 86) {
          pendingEventRef.current = { type: "wrist", step: 0 };
        }
      }

      // Subtle live ambient sensor noise
      let sample =
        Math.sin(t * 0.16) * 0.06 +
        Math.cos(t * 0.07) * 0.045 +
        (Math.random() - 0.5) * 0.03;

      const ev = pendingEventRef.current;
      if (ev) {
        if (ev.type === "tap") {
          // Sharp <=160ms finger impulse + 280ms damped recoil
          const tapShape = [0.22, 0.72, 1.06, 0.45, -0.36, -0.14, 0.16, 0.06, -0.04];
          sample += tapShape[ev.step] ?? 0;
          if (ev.step === 2) {
            setTapCount((c) => (c >= 33 ? 1 : c + 1));
            setLastEvent({ id: Date.now(), type: "tap" });
          }
          ev.step += 1;
          if (ev.step >= tapShape.length) {
            pendingEventRef.current = null;
          }
        } else {
          // Slow wide wrist sway (>400ms) staying below impulse criteria -> rejected
          const len = 24;
          const progress = ev.step / len;
          sample += Math.sin(progress * Math.PI) * 0.42;
          if (ev.step === 10) {
            setLastEvent({ id: Date.now(), type: "wrist" });
          }
          ev.step += 1;
          if (ev.step >= len) {
            pendingEventRef.current = null;
          }
        }
      }

      const buf = bufferRef.current;
      buf.shift();
      buf.push(sample);
      buildPaths(buf);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const labels =
    lang === "ar"
      ? {
          tapBtn: "تجربة نقرة",
          wristBtn: "حركة معصم",
          tapBadge: "+1 ذكر · اهتزاز",
          wristBadge: "تم تجاهل حركة المعصم",
        }
      : lang === "en"
        ? {
            tapBtn: "Trigger tap",
            wristBtn: "Wrist sway",
            tapBadge: "+1 ZIKR · HAPTIC",
            wristBadge: "WRIST MOTION REJECTED",
          }
        : {
            tapBtn: "Simuler tap",
            wristBtn: "Geste poignet",
            tapBadge: "+1 ZIKR · HAPTIQUE",
            wristBadge: "GESTE POIGNET IGNORÉ",
          };

  return (
    <div className="az-wave-card">
      <div className="az-wave-meta">
        <span>TYPE_LINEAR_ACCELERATION · 50 Hz</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
          <motion.span
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }}
            style={{
              width: "7px",
              height: "7px",
              borderRadius: "50%",
              background: "#c99a2e",
              display: "inline-block",
            }}
          />
          {tapCount} / 33
        </span>
      </div>

      <div style={{ position: "relative" }}>
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          width="100%"
          role="img"
          aria-label="Live animated finger tap accelerometer waveform"
        >
          <defs>
            <linearGradient id="azWaveGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#c99a2e" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#0b281b" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Subtle horizontal grid */}
          <line
            x1="0"
            y1={BASELINE}
            x2={WIDTH}
            y2={BASELINE}
            stroke="#0B281B"
            strokeOpacity="0.12"
            strokeDasharray="4 6"
          />

          {/* Gold detection threshold line */}
          <line
            x1="0"
            y1={THRESHOLD_Y}
            x2={WIDTH}
            y2={THRESHOLD_Y}
            stroke="#C99A2E"
            strokeOpacity="0.65"
            strokeDasharray="6 6"
          />
          <text
            x="10"
            y={THRESHOLD_Y - 8}
            fill="#8C6610"
            fontFamily="JetBrains Mono, monospace"
            fontSize="11"
            fontWeight="600"
          >
            THRESHOLD (72%) · ≤ 160 ms
          </text>

          {/* Soft gradient fill under live curve */}
          <path d={areaD} fill="url(#azWaveGrad)" />

          {/* Live scrolling oscilloscope path */}
          <path
            d={pathD}
            fill="none"
            stroke="#0B281B"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Live gold highlight dot tracking the peak across the screen */}
          {pulsePeak && (
            <g>
              <circle
                cx={pulsePeak.x}
                cy={pulsePeak.y}
                r="14"
                fill="none"
                stroke="#C99A2E"
                strokeWidth="1.5"
                strokeOpacity="0.5"
              />
              <circle cx={pulsePeak.x} cy={pulsePeak.y} r="6" fill="#C99A2E" />
            </g>
          )}
        </svg>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            marginTop: "14px",
            paddingTop: "14px",
            borderTop: "1px solid var(--line)",
          }}
        >
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              type="button"
              onClick={triggerTap}
              className="az-btn az-btn--gold"
              style={{ height: "34px", padding: "0 14px", fontSize: "12.5px" }}
            >
              {labels.tapBtn}
            </button>
            <button
              type="button"
              onClick={triggerWrist}
              className="az-btn az-btn--ghost"
              style={{ height: "34px", padding: "0 14px", fontSize: "12.5px" }}
            >
              {labels.wristBtn}
            </button>
          </div>

          <AnimatePresence mode="wait">
            {lastEvent && (
              <motion.span
                key={lastEvent.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "12px",
                  fontWeight: 600,
                  color:
                    lastEvent.type === "tap" ? "#8c6610" : "var(--ink-muted)",
                }}
              >
                {lastEvent.type === "tap" ? labels.tapBadge : labels.wristBadge}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
