"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { FiDownload, FiArrowRight } from "react-icons/fi";
import { BsStars } from "react-icons/bs";
import { Button } from "@/components/ui/button";
import Social from "@/components/Social";
import Photo from "@/components/Photo";
import { personalInfo, stats } from "@/lib/data";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import CountUp from "react-countup";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.3,
  });

  const textY = useTransform(smoothProgress, [0, 1], [0, 60]);
  const textOpacity = useTransform(smoothProgress, [0, 0.85], [1, 0.25]);
  const photoY = useTransform(smoothProgress, [0, 1], [0, -45]);
  const photoScale = useTransform(smoothProgress, [0, 1], [1, 0.94]);
  const statsY = useTransform(smoothProgress, [0, 1], [0, 30]);
  const blackholeY = useTransform(smoothProgress, [0, 1], [0, 90]);

  return (
    <section
      ref={heroRef}
      className="relative flex flex-col justify-center pt-24 pb-8 xl:pt-28 xl:pb-10 overflow-hidden"
    >
      {/* Centered Gargantua Blackhole Video Backdrop (Feathered Radial Mask) */}
      <motion.div
        style={
          shouldReduceMotion
            ? {
                maskImage:
                  "radial-gradient(ellipse 68% 66% at 50% 48%, black 35%, transparent 78%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 68% 66% at 50% 48%, black 35%, transparent 78%)",
              }
            : {
                y: blackholeY,
                maskImage:
                  "radial-gradient(ellipse 68% 66% at 50% 48%, black 35%, transparent 78%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 68% 66% at 50% 48%, black 35%, transparent 78%)",
              }
        }
        className="pointer-events-none absolute inset-x-0 -top-[68px] sm:-top-[60px] xl:-top-[68px] 2xl:-top-[52px] h-[520px] sm:h-[660px] xl:h-[800px] 2xl:h-[860px] z-0 flex items-center justify-center overflow-hidden will-change-transform"
        aria-hidden="true"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          style={{
            filter: "hue-rotate(135deg) saturate(1.35) contrast(1.12) brightness(0.96)",
          }}
          className="w-full h-full object-cover object-center mix-blend-screen opacity-90"
        >
          <source src="/blackhole.webm" type="video/webm" />
        </video>
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col xl:flex-row items-center justify-between gap-8 xl:gap-8">
          {/* Left Text Intro */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            style={
              shouldReduceMotion
                ? undefined
                : { y: textY, opacity: textOpacity }
            }
            className="text-center xl:text-left order-2 xl:order-none max-w-[580px] will-change-transform"
          >
            {/* Space Portfolio Sparkle Role Badges */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center justify-center xl:justify-start gap-2 sm:gap-2.5 mb-5"
            >
              {[
                "Fullstack Developer",
                "Linux Server & SysAdmin",
                "API & Real-Time Systems",
              ].map((badge) => (
                <div
                  key={badge}
                  className="Welcome-box py-1.5 px-3 border border-amber-500/40 opacity-95 gap-1.5"
                >
                  <BsStars className="text-amber-300 text-xs sm:text-sm shrink-0" />
                  <span className="Welcome-text text-[11px] sm:text-xs font-medium">
                    {badge}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Main Space Headline */}
            <motion.h1 variants={fadeInUp} className="mb-3 break-words">
              Hello, I&apos;m <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500">
                {personalInfo.name}
              </span>
            </motion.h1>

            <motion.div variants={fadeInUp} className="text-base sm:text-lg xl:text-xl font-semibold text-amber-200/90 mb-4 leading-snug">
              {personalInfo.role}
            </motion.div>

            <motion.p
              variants={fadeInUp}
              className="text-muted-foreground text-xs sm:text-sm md:text-base leading-relaxed mb-6 font-mono"
            >
              {personalInfo.shortBio}
            </motion.p>

            {/* CTAs & Socials */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row items-center justify-center xl:justify-start gap-3.5 sm:gap-4 mb-6 sm:mb-8 w-full"
            >
              <a href={personalInfo.cvUrl} download className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto rounded-lg button-primary text-amber-50 font-semibold gap-2 cursor-pointer h-11 px-6 text-xs sm:text-sm"
                >
                  <span>Download CV</span>
                  <FiDownload className="text-base" />
                </Button>
              </a>

              <a href="#projects" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto rounded-lg border-amber-500/45 bg-[#05040a]/60 text-amber-200 hover:bg-amber-500/20 hover:text-white hover:border-amber-400 transition-all duration-300 gap-2 cursor-pointer h-11 px-6 text-xs sm:text-sm"
                >
                  <span>Explore Work</span>
                  <FiArrowRight />
                </Button>
              </a>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              variants={fadeInUp}
              className="flex items-center justify-center xl:justify-start gap-4"
            >
              <span className="text-xs text-muted-foreground uppercase tracking-widest mr-2">
                Connect:
              </span>
              <Social />
            </motion.div>
          </motion.div>

          {/* Right Visual Photo with Cosmic Rings */}
          <motion.div
            style={
              shouldReduceMotion
                ? undefined
                : { y: photoY, scale: photoScale }
            }
            className="order-1 xl:order-none w-full xl:w-auto flex justify-center will-change-transform"
          >
            <Photo />
          </motion.div>
        </div>

        {/* Dynamic Metric Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          style={shouldReduceMotion ? undefined : { y: statsY }}
          className="mt-6 sm:mt-8 xl:mt-8 pt-5 sm:pt-6 border-t border-amber-500/15 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 will-change-transform"
        >
          {stats.map((item, index) => (
            <div
              key={index}
              className="p-3 sm:p-4 rounded-xl cosmic-glass flex flex-col items-center xl:items-start text-center xl:text-left"
            >
              <div className="text-2xl sm:text-3xl xl:text-4xl font-extrabold text-white flex items-center mb-1">
                {typeof item.num === "number" ? (
                  <CountUp end={item.num} duration={3} delay={0.5} />
                ) : (
                  <span>{item.num}</span>
                )}
                <span className="text-accent">{item.suffix}</span>
                {item.suffixEnd && <span>{item.suffixEnd}</span>}
              </div>
              <p className="text-[11px] sm:text-xs text-muted-foreground font-mono leading-tight">
                {item.text}
              </p>
              {item.subtext && (
                <p className="text-[10px] sm:text-[11px] text-muted-foreground/75 font-mono leading-tight mt-1">
                  {item.subtext}
                </p>
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

