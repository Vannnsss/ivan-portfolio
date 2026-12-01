"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";

interface ParallaxLayerProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
  innerClassName?: string;
  scaleRange?: [number, number];
}

export default function ParallaxLayer({
  children,
  offset = 40,
  className = "",
  innerClassName = "",
  scaleRange,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.3,
  });

  const y = useTransform(smoothProgress, [0, 1], [offset, -offset]);
  const scale = useTransform(
    smoothProgress,
    [0, 1],
    scaleRange ?? [1, 1]
  );

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{
          y,
          ...(scaleRange ? { scale } : {}),
        }}
        className={`will-change-transform ${innerClassName}`}
      >
        {children}
      </motion.div>
    </div>
  );
}
