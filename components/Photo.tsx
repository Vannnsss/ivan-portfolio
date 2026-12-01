"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  SiPhp,
  SiYii,
  SiJavascript,
  SiTypescript,
  SiJquery,
  SiHtml5,
  SiCss3,
  SiGit,
  SiGitlab,
  SiGitkraken,
  SiProxmox,
  SiNginx,
  SiApache,
  SiCloudflare,
  SiFirebase,
  SiAmazons3,
  SiComposer,
  SiPostman,
  SiDocker,
  SiLinux,
  SiMysql,
  SiPython,
  SiXampp,
} from "react-icons/si";
import {
  FaServer,
  FaTerminal,
  FaNetworkWired,
  FaDatabase,
  FaLock,
  FaClock,
  FaBroadcastTower,
  FaFileAlt,
  FaSearch,
  FaExchangeAlt,
  FaGlobe,
  FaCreditCard,
  FaCubes,
} from "react-icons/fa";

const orbitNodes = [
  {
    icon: SiPhp,
    label: "PHP",
    pos: "-top-1 left-1/4",
    color: "text-amber-200",
    delay: 0,
  },
  {
    icon: SiYii,
    label: "Yii2",
    pos: "-top-1 right-1/4",
    color: "text-amber-300",
    delay: 0.4,
  },
  {
    icon: SiJavascript,
    label: "JavaScript",
    pos: "top-1/4 -left-2 sm:-left-3",
    color: "text-amber-300",
    delay: 0.8,
  },
  {
    icon: SiTypescript,
    label: "TypeScript",
    pos: "top-1/4 -right-2 sm:-right-3",
    color: "text-amber-200",
    delay: 1.2,
  },
  {
    icon: SiLinux,
    label: "Linux",
    pos: "bottom-1/4 -left-2 sm:-left-3",
    color: "text-amber-200",
    delay: 1.6,
  },
  {
    icon: SiDocker,
    label: "Docker",
    pos: "bottom-1/4 -right-2 sm:-right-3",
    color: "text-amber-300",
    delay: 2.0,
  },
  {
    icon: SiMysql,
    label: "MySQL",
    pos: "-bottom-1 left-1/4",
    color: "text-amber-300",
    delay: 2.4,
  },
  {
    icon: SiPython,
    label: "Python",
    pos: "-bottom-1 right-1/4",
    color: "text-amber-200",
    delay: 2.8,
  },
];

const techRow1 = [
  { name: "PHP", icon: SiPhp },
  { name: "Yii2", icon: SiYii },
  { name: "JavaScript", icon: SiJavascript },
  { name: "TypeScript", icon: SiTypescript },
  { name: "jQuery", icon: SiJquery },
  { name: "HTML5", icon: SiHtml5 },
  { name: "CSS3", icon: SiCss3 },
  { name: "AJAX", icon: FaExchangeAlt },
  { name: "REST API", icon: FaServer },
  { name: "MySQL", icon: SiMysql },
  { name: "Python", icon: SiPython },
  { name: "Git", icon: SiGit },
  { name: "GitLab", icon: SiGitlab },
  { name: "GitKraken", icon: SiGitkraken },
  { name: "Composer", icon: SiComposer },
  { name: "Postman", icon: SiPostman },
  { name: "XAMPP", icon: SiXampp },
  { name: "OAuth 2.0", icon: FaLock },
  { name: "WebSocket", icon: FaNetworkWired },
  { name: "JasperReports", icon: FaFileAlt },
  { name: "Sphinx Search", icon: FaSearch },
];

const techRow2 = [
  { name: "Linux Server Administration", icon: SiLinux },
  { name: "SSH", icon: FaTerminal },
  { name: "Proxmox VE", icon: SiProxmox },
  { name: "Nginx", icon: SiNginx },
  { name: "Apache", icon: SiApache },
  { name: "Cloudflare", icon: SiCloudflare },
  { name: "Docker", icon: SiDocker },
  { name: "Cron", icon: FaClock },
  { name: "Firebase", icon: SiFirebase },
  { name: "Firestore", icon: FaDatabase },
  { name: "Firebase Cloud Messaging (FCM)", icon: SiFirebase },
  { name: "LiveKit", icon: FaBroadcastTower },
  { name: "S3-Compatible Storage", icon: SiAmazons3 },
  { name: "Faspay", icon: FaCreditCard },
  { name: "TCP/IP", icon: FaNetworkWired },
  { name: "DNS", icon: FaGlobe },
  { name: "Virtualization", icon: FaCubes },
  { name: "Server Deployment", icon: FaServer },
  { name: "Data Center Migration", icon: FaServer },
];

export default function Photo() {
  return (
    <div className="w-full h-full relative flex flex-col items-center justify-center gap-5">
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{
          opacity: 1,
          scale: 1,
          transition: { delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] },
        }}
        className="relative flex items-center justify-center"
      >
        {/* Soft Space Gold-Amber Backlight Behind Photo */}
        <div className="absolute w-[230px] h-[230px] sm:w-[290px] sm:h-[290px] xl:w-[370px] xl:h-[370px] rounded-full bg-gradient-to-tr from-amber-500/25 via-orange-500/15 to-yellow-300/15 blur-3xl pointer-events-none" />

        {/* Orbiting Space SVG Circles */}
        <motion.svg
          className="w-[240px] h-[240px] sm:w-[300px] sm:h-[300px] xl:w-[390px] xl:h-[390px] pointer-events-none max-w-full"
          fill="transparent"
          viewBox="0 0 506 506"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Inner Warm Ivory-Gold Ring */}
          <motion.circle
            cx="253"
            cy="253"
            r="236"
            stroke="rgba(253, 230, 138, 0.5)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="24 160 70 80"
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 24,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          {/* Outer Gold Orbit Ring */}
          <motion.circle
            cx="253"
            cy="253"
            r="250"
            stroke="rgba(245, 158, 11, 0.6)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="45 110 20 200"
            animate={{
              rotate: [360, 0],
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </motion.svg>

        {/* Personal Photo Container */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{
            opacity: 1,
            y: 0,
            transition: { delay: 0.7, duration: 0.8, ease: "easeInOut" },
          }}
          className="w-[196px] h-[196px] sm:w-[248px] sm:h-[248px] xl:w-[326px] xl:h-[326px] absolute rounded-full overflow-hidden border border-amber-400/45 shadow-[0_0_45px_rgba(245,158,11,0.28)] bg-gradient-to-b from-amber-950/30 to-[#05040a]"
        >
          <Image
            src="/assets/ivan.jpeg"
            priority
            quality={100}
            fill
            alt="Ivan Septa Adi Pratama, Fullstack Developer"
            className="object-cover object-center scale-105 select-none drop-shadow-[0_10px_20px_rgba(0,0,0,0.85)]"
          />
        </motion.div>

        {/* 8 Floating Space Tech Orbit Nodes */}
        {orbitNodes.map((node, idx) => {
          const Icon = node.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, -5, 0],
              }}
              transition={{
                opacity: { delay: 0.8 + idx * 0.08, duration: 0.45 },
                scale: { delay: 0.8 + idx * 0.08, duration: 0.45 },
                y: {
                  delay: node.delay,
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
              title={node.label}
              className={`absolute ${node.pos} z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#05040a]/90 backdrop-blur-md border border-amber-400/45 shadow-[0_0_16px_rgba(245,158,11,0.35)] flex items-center justify-center ${node.color}`}
            >
              <Icon className="text-sm sm:text-lg" />
            </motion.div>
          );
        })}
      </motion.div>

      {/* Tech Stack Constellation Marquee under Photo */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: { delay: 1.0, duration: 0.6 },
        }}
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
        className="marquee-container w-full max-w-[310px] sm:max-w-[380px] xl:max-w-[420px] overflow-hidden space-y-2 py-1"
      >
        {/* Row 1 */}
        <div className="animate-marquee-left gap-2">
          {[...techRow1, ...techRow1].map((item, idx) => {
            const Icon = item.icon;
            return (
              <span
                key={`r1-${idx}`}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0c0912]/80 border border-amber-500/25 text-[10px] sm:text-[11px] font-mono text-amber-100/90 whitespace-nowrap shrink-0 hover:border-amber-400/70 transition-colors"
              >
                <Icon className="text-amber-300 text-xs shrink-0" />
                <span>{item.name}</span>
              </span>
            );
          })}
        </div>

        {/* Row 2 */}
        <div className="animate-marquee-right gap-2">
          {[...techRow2, ...techRow2].map((item, idx) => {
            const Icon = item.icon;
            return (
              <span
                key={`r2-${idx}`}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0c0912]/80 border border-amber-500/25 text-[10px] sm:text-[11px] font-mono text-amber-100/90 whitespace-nowrap shrink-0 hover:border-amber-400/70 transition-colors"
              >
                <Icon className="text-amber-300 text-xs shrink-0" />
                <span>{item.name}</span>
              </span>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
