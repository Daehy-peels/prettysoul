"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { BIRTHDAY_DATA } from "../data/birthdayContent";
import { BotanicalSprig } from "./BotanicalMotifs";

export function OpeningCurtain() {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    setOpened(true);
    const heroEl = document.getElementById("birthday-hero");
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      aria-label="Birthday Gift Opening"
      className="relative min-h-[100svh] w-full bg-[#0E1F18] text-[#F7F5EE] flex flex-col justify-between px-6 py-10 sm:px-12 sm:py-14 overflow-hidden"
    >
      {/* Subtle radial ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(115,138,125,0.22),transparent_68%)]"
      />

      {/* Top Editorial Header */}
      <div className="relative z-10 flex items-center justify-between text-[11px] sm:text-xs tracking-[0.24em] uppercase text-[#C6A969]/90 border-b border-[#F7F5EE]/10 pb-4">
        <span>{BIRTHDAY_DATA.opening.eyebrow}</span>
        <span>No. 26</span>
      </div>

      {/* Center Composition */}
      <div className="relative z-10 my-auto max-w-2xl mx-auto text-center py-12">
        <BotanicalSprig className="w-12 h-16 sm:w-14 sm:h-20 mx-auto mb-6 text-[#C6A969]/75 animate-float-slow" />

        <p className="font-serif italic text-lg sm:text-2xl text-[#C6A969] mb-4 tracking-wide">
          {BIRTHDAY_DATA.opening.headline}
        </p>

        <h1 className="font-serif font-light text-4xl sm:text-6xl md:text-7xl tracking-tight leading-[1.08] text-[#F7F5EE] mb-6">
          {BIRTHDAY_DATA.recipientName}
        </h1>

        <div className="w-12 h-[1px] bg-[#C6A969]/60 mx-auto mb-6" />

        <p className="text-sm sm:text-base text-[#F7F5EE]/75 font-light tracking-wide max-w-md mx-auto mb-10">
          {BIRTHDAY_DATA.opening.subtext}
        </p>

        <button
          type="button"
          onClick={handleOpen}
          className="group inline-flex items-center gap-3 border border-[#C6A969]/60 bg-[#F7F5EE]/[0.04] hover:bg-[#C6A969] hover:text-[#0E1F18] text-[#F7F5EE] px-7 py-3.5 text-xs sm:text-sm uppercase tracking-[0.2em] transition-all duration-500 cursor-pointer"
        >
          <span>{BIRTHDAY_DATA.opening.cta}</span>
          <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
        </button>
      </div>

      {/* Bottom Metadata */}
      <div className="relative z-10 flex items-center justify-between text-[11px] tracking-[0.2em] uppercase text-[#F7F5EE]/50 pt-4 border-t border-[#F7F5EE]/10">
        <span>{BIRTHDAY_DATA.zodiac}</span>
        <span>{opened ? "Scroll to continue" : "A digital keepsake"}</span>
      </div>
    </section>
  );
}
