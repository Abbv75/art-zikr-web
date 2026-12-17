"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Razor-thin matte gold reading progress bar gliding under the fixed navbar.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: "fixed",
        top: "calc(var(--nav-h) - 1px)",
        left: 0,
        right: 0,
        height: "2px",
        background: "var(--gold)",
        transformOrigin: "0% 50%",
        scaleX,
        zIndex: 110,
        pointerEvents: "none",
      }}
    />
  );
}

interface ParallaxLayerProps {
  children: React.ReactNode;
  className?: string;
  offsetY?: number;
  scaleRange?: [number, number];
}

/**
 * Smooth spring-damped scroll parallax wrapper using Framer Motion useScroll + useTransform.
 */
export function ParallaxLayer({
  children,
  className = "",
  offsetY = 32,
  scaleRange,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [offsetY, -offsetY]);
  const y = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.4 });
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    scaleRange ? [scaleRange[0], scaleRange[1], scaleRange[0]] : [1, 1, 1]
  );

  return (
    <motion.div ref={ref} className={className} style={{ y, scale }}>
      {children}
    </motion.div>
  );
}

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Flat architectural scroll entrance reveal (clean vertical glide + opacity, no bounce).
 */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  y = 22,
}: ScrollRevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.58,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
