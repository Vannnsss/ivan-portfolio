"use client";

import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  targetAlpha: number;
  twinkleSpeed: number;
  vx: number;
  vy: number;
  color: string;
}

const STAR_COLORS = ["#ffffff", "#fef3c7", "#fde68a", "#fbbf24", "#fed7aa"];

export default function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const nebulaY = useTransform(scrollY, [0, 3000], [0, -180]);
  const orb1Y = useTransform(scrollY, [0, 3000], [0, -260]);
  const orb2Y = useTransform(scrollY, [0, 3000], [0, -140]);
  const orb3Y = useTransform(scrollY, [0, 3000], [0, -220]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Responsive star count
    const starCount = Math.min(180, Math.floor((width * height) / 8000));
    const stars: Star[] = [];

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.4 + 0.3,
        alpha: Math.random() * 0.7 + 0.2,
        targetAlpha: Math.random() * 0.8 + 0.2,
        twinkleSpeed: Math.random() * 0.015 + 0.005,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    let isVisible = true;
    const handleVisibility = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const render = () => {
      if (!isVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Render stars
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];

        if (!prefersReducedMotion) {
          // Twinkle effect
          if (Math.abs(star.alpha - star.targetAlpha) < 0.02) {
            star.targetAlpha = Math.random() * 0.85 + 0.15;
          }
          star.alpha += (star.targetAlpha - star.alpha) * star.twinkleSpeed;

          // Slow drift
          star.x += star.vx;
          star.y += star.vy;

          if (star.x < 0) star.x = width;
          if (star.x > width) star.x = 0;
          if (star.y < 0) star.y = height;
          if (star.y > height) star.y = 0;
        }

        ctx.beginPath();
        const parallaxOffset = prefersReducedMotion
          ? 0
          : (window.scrollY * star.radius * 0.14) % height;
        const drawY = ((star.y - parallaxOffset) % height + height) % height;
        ctx.arc(star.x, drawY, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.globalAlpha = star.alpha;
        ctx.shadowBlur = star.radius > 1 ? 6 : 0;
        ctx.shadowColor = star.color;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Dynamic Starfield Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Subtle Deep Space Warm Gold Nebula Glow */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: nebulaY }}
        className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[520px] sm:w-[820px] h-[420px] sm:h-[580px] rounded-full bg-amber-600/10 blur-[130px] pointer-events-none will-change-transform"
      />

      {/* Ambient Cosmic Lights throughout the page with Differential Parallax */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: orb1Y }}
        className="absolute top-[45%] -left-[15%] w-[500px] h-[500px] bg-amber-600/10 rounded-full blur-[140px] will-change-transform"
      />
      <motion.div
        style={shouldReduceMotion ? undefined : { y: orb2Y }}
        className="absolute top-[75%] -right-[15%] w-[600px] h-[600px] bg-orange-700/10 rounded-full blur-[160px] will-change-transform"
      />
      <motion.div
        style={shouldReduceMotion ? undefined : { y: orb3Y }}
        className="absolute bottom-[5%] left-[20%] w-[450px] h-[450px] bg-yellow-600/8 rounded-full blur-[130px] will-change-transform"
      />
    </div>
  );
}

