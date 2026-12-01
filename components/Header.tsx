"use client";

import React, { useState, useEffect } from "react";
import Nav from "./Nav";
import MobileNav from "./MobileNav";
import { Button } from "./ui/button";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "py-3 bg-[#05040a]/85 backdrop-blur-md border-b border-amber-500/20 shadow-lg shadow-amber-950/30"
          : "py-4 bg-[#05040a]/25 backdrop-blur-md shadow-lg shadow-amber-950/20"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 flex justify-between items-center">
        {/* Space Logo */}
        <a href="#" className="group flex items-center gap-2 focus:outline-none">
          <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-amber-300 to-amber-500 shadow-[0_0_12px_#f59e0b] inline-block animate-pulse" />
          <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-white group-hover:text-amber-200 transition-colors duration-200">
            Ivan<span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">.</span>
          </span>
        </a>

        {/* Desktop Floating Space Pill Navigation */}
        <div className="hidden xl:flex items-center border border-amber-500/30 bg-[#05040a]/60 px-6 py-2 rounded-full backdrop-blur-md shadow-[0_0_20px_rgba(245,158,11,0.12)]">
          <Nav />
        </div>

        {/* Desktop CTA */}
        <div className="hidden xl:flex items-center gap-4">
          <a href="#contact" className="no-underline">
            <Button
              variant="outline"
              size="sm"
              className="rounded-full border-amber-500/45 text-amber-200 bg-[#05040a]/60 hover:bg-amber-500/20 hover:text-white hover:border-amber-400 hover:shadow-[0_0_20px_rgba(245,158,11,0.35)] transition-all duration-300 font-medium px-5 cursor-pointer"
            >
              Reach Me
            </Button>
          </a>
        </div>

        {/* Mobile Nav */}
        <div className="xl:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
