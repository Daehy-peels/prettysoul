"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { BIRTHDAY_DATA } from "../data/birthdayContent";
import { BotanicalSprig } from "./BotanicalMotifs";

const CURTAIN_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
      className="relative min-h-svh w-full bg-[#0E1F18] text-[#F7F5EE] flex flex-col justify-between px-6 py-10 sm:px-12 sm:py-14 overflow-hidden"
    >
      {/* Subtle radial ambient glow */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.75, 1, 0.75] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(115,138,125,0.22),transparent_68%)]"
      />

      {/* Top Editorial Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: CURTAIN_EASE }}
        className="relative z-10 flex items-center justify-between text-[11px] sm:text-xs tracking-[0.24em] uppercase text-[#C6A969]/90 border-b border-[#F7F5EE]/10 pb-4"
      >
        <span>{BIRTHDAY_DATA.opening.eyebrow}</span>
        <span>No. 26</span>
      </motion.div>

      {/* Center Composition */}
      <div className="relative z-10 my-auto max-w-2xl mx-auto text-center py-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: CURTAIN_EASE }}
        >
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="inline-block mb-6"
          >
            <BotanicalSprig className="w-12 h-16 sm:w-14 sm:h-20 mx-auto text-[#C6A969]/75" />
          </motion.div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.3, ease: CURTAIN_EASE }}
          className="font-serif italic text-lg sm:text-2xl text-[#C6A969] mb-4 tracking-wide"
        >
          {BIRTHDAY_DATA.opening.headline}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.4, ease: CURTAIN_EASE }}
          className="font-serif font-light text-4xl sm:text-6xl md:text-7xl tracking-tight leading-[1.08] text-[#F7F5EE] mb-6"
        >
          {BIRTHDAY_DATA.recipientName}
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.52, ease: CURTAIN_EASE }}
          className="w-12 h-px bg-[#C6A969]/60 mx-auto mb-6 origin-center"
        />

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.6, ease: CURTAIN_EASE }}
          className="text-sm sm:text-base text-[#F7F5EE]/75 font-light tracking-wide max-w-md mx-auto mb-10"
        >
          {BIRTHDAY_DATA.opening.subtext}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.7, ease: CURTAIN_EASE }}
        >
          <motion.button
            type="button"
            onClick={handleOpen}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.25, ease: CURTAIN_EASE }}
            className="group inline-flex items-center gap-3 border border-[#C6A969]/60 bg-[#F7F5EE]/4 hover:bg-[#C6A969] hover:text-[#0E1F18] text-[#F7F5EE] px-7 py-3.5 text-xs sm:text-sm uppercase tracking-[0.2em] transition-colors duration-500 cursor-pointer"
          >
            <span>{BIRTHDAY_DATA.opening.cta}</span>
            <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </motion.button>
        </motion.div>
      </div>

      {/* Bottom Metadata */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.78, ease: CURTAIN_EASE }}
        className="relative z-10 flex items-center justify-between text-[11px] tracking-[0.2em] uppercase text-[#F7F5EE]/50 pt-4 border-t border-[#F7F5EE]/10"
      >
        <span>{BIRTHDAY_DATA.zodiac}</span>
        <span>{opened ? "Scroll to continue" : "A digital keepsake"}</span>
      </motion.div>
    </section>
  );
}
