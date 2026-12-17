"use client";

import React from "react";
import { motion } from "framer-motion";

interface SplitTextProps {
  text: string;
  className?: string;
  delayStep?: number;
}

export function SplitText({
  text,
  className = "",
  delayStep = 0.045,
}: SplitTextProps) {
  const words = text.split(" ");

  return (
    <span className={className} style={{ display: "inline" }}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          style={{
            display: "inline-block",
            overflow: "hidden",
            verticalAlign: "bottom",
            marginInlineEnd: idx < words.length - 1 ? "0.26em" : 0,
            paddingBottom: "0.06em",
          }}
        >
          <motion.span
            style={{ display: "inline-block" }}
            initial={{ y: "105%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.55,
              delay: idx * delayStep,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
