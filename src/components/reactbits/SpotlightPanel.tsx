"use client";

import React, { useRef, useState } from "react";

interface SpotlightPanelProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  as?: "div" | "article";
}

export function SpotlightPanel({
  children,
  className = "",
  spotlightColor = "rgba(196, 151, 50, 0.14)",
  as = "div",
}: SpotlightPanelProps) {
  const ref = useRef<HTMLElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  const handleMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const Tag = as;

  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`rb-spotlight ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      style={
        {
          "--spot-x": `${pos.x}px`,
          "--spot-y": `${pos.y}px`,
          "--spot-color": spotlightColor,
          "--spot-op": pos.active ? 1 : 0,
        } as React.CSSProperties
      }
    >
      {children}
    </Tag>
  );
}
