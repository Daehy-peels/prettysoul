"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { BIRTHDAY_DATA, type PhotoItem } from "../data/birthdayContent";
import { RevealOnScroll } from "./RevealOnScroll";

const GALLERY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function EditorialGallery() {
  const photos = BIRTHDAY_DATA.photos;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<number>(1);
  const touchStartX = useRef<number | null>(null);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setDirection(-1);
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length,
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setDirection(1);
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length,
    );
  }, [photos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activePhoto: PhotoItem | null =
    selectedIndex !== null ? photos[selectedIndex] : null;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) {
        showNext();
      } else {
        showPrev();
      }
    }
  };

  return (
    <section
      id="gallery"
      className="py-20 sm:py-28 px-5 sm:px-10 max-w-6xl mx-auto"
    >
      {/* Gallery Header */}
      <RevealOnScroll className="max-w-xl mb-14 sm:mb-20">
        <p className="text-xs uppercase tracking-[0.24em] text-[#3D5245] mb-3">
          {BIRTHDAY_DATA.galleryIntro.eyebrow}
        </p>
        <h2 className="font-serif text-3xl sm:text-5xl text-[#0E1F18] font-normal tracking-tight mb-4">
          {BIRTHDAY_DATA.galleryIntro.headline}
        </h2>
        <p className="text-sm sm:text-base text-[#0E1F18]/70 leading-relaxed">
          {BIRTHDAY_DATA.galleryIntro.description}
        </p>
      </RevealOnScroll>

      {/* Asymmetric Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-8 lg:gap-x-12 items-start">
        {photos.map((photo, index) => (
          <RevealOnScroll
            key={photo.id}
            delayMs={(index % 2) * 120}
            className={photo.gridSpanClass}
          >
            <figure className="group">
              <motion.button
                type="button"
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.25, ease: GALLERY_EASE }}
                onClick={() => {
                  setDirection(1);
                  setSelectedIndex(index);
                }}
                aria-label={`View full photograph: ${photo.caption}`}
                className="relative block w-full overflow-hidden bg-[#EFECE2] border border-[#0E1F18]/10 hover:border-[#C6A969]/60 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E1F18] transition-colors duration-300"
              >
                <div className={`relative w-full ${photo.aspectClass}`}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 60vw"
                    className={`object-cover ${
                      photo.objectPosition || "object-center"
                    } transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                  />
                </div>

                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-[#0E1F18]/75 backdrop-blur-sm text-[#F7F5EE] text-[10px] uppercase tracking-[0.18em] px-2.5 py-1.5 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                  <Maximize2 className="w-3 h-3" />
                  <span>View</span>
                </span>
              </motion.button>

              <figcaption className="mt-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 border-b border-[#0E1F18]/10 pb-3">
                <span className="font-serif italic text-base sm:text-lg text-[#0E1F18] transition-colors duration-300 group-hover:text-[#3D5245]">
                  {photo.caption}
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#3D5245]/80 shrink-0">
                  0{index + 1} · {photo.subLabel}
                </span>
              </figcaption>
            </figure>
          </RevealOnScroll>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && selectedIndex !== null && (
          <motion.div
            key="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Photograph lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: GALLERY_EASE }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-50 bg-[#0E1F18]/95 backdrop-blur-md text-[#F7F5EE] flex flex-col justify-between p-4 sm:p-8 overflow-hidden"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#F7F5EE]/70">
              <span>
                {selectedIndex + 1} / {photos.length} — {activePhoto.subLabel}
              </span>
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
                className="inline-flex items-center gap-2 border border-[#F7F5EE]/25 px-3.5 py-2 text-[#F7F5EE] hover:bg-[#F7F5EE] hover:text-[#0E1F18] transition-colors cursor-pointer"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Image Stage */}
            <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={showPrev}
                aria-label="Previous photograph"
                className="absolute left-1 sm:left-4 z-10 p-3 bg-[#0E1F18]/75 border border-[#F7F5EE]/20 text-[#F7F5EE] hover:bg-[#C6A969] hover:text-[#0E1F18] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>

              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activePhoto.src}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 28, scale: 0.985 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: direction * -28, scale: 0.985 }}
                  transition={{ duration: 0.34, ease: GALLERY_EASE }}
                  className="relative w-[88vw] sm:w-[75vw] h-[72svh]"
                >
                  <Image
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    fill
                    sizes="90vw"
                    priority
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>

              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={showNext}
                aria-label="Next photograph"
                className="absolute right-1 sm:right-4 z-10 p-3 bg-[#0E1F18]/75 border border-[#F7F5EE]/20 text-[#F7F5EE] hover:bg-[#C6A969] hover:text-[#0E1F18] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Caption Bar */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`caption-${activePhoto.src}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: GALLERY_EASE }}
                className="text-center max-w-xl mx-auto pb-2"
              >
                <p className="font-serif italic text-lg sm:text-xl text-[#F7F5EE]">
                  {activePhoto.caption}
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
