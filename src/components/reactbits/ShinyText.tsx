"use client";

import React from "react";

interface ShinyTextProps {
  children: React.ReactNode;
  className?: string;
  lang?: string;
  speed?: number;
  darkSurface?: boolean;
}

export function ShinyText({
  children,
  className = "",
  lang,
  speed = 5,
  darkSurface = false,
}: ShinyTextProps) {
  return (
    <span
      lang={lang}
      className={`rb-shiny ${darkSurface ? "rb-shiny--dark" : ""} ${className}`}
      style={{ animationDuration: `${speed}s` }}
    >
      {children}
    </span>
  );
}
