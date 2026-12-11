"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";
import { Heart, Sparkles } from "lucide-react";

export default function BirthdayPage() {
  useEffect(() => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
  }, []);

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.6 },
    });
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-50 via-amber-50 to-rose-100 text-stone-800 flex flex-col items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-8 md:p-12 text-center border border-rose-100">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100 text-rose-700 text-sm font-medium mb-6">
          <Sparkles className="w-4 h-4" />
          <span>Chapter 26</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-serif font-bold text-stone-900 tracking-tight mb-4">
          Happy 26th Birthday, <br />
          <span className="text-rose-600">Aye Chan Hsu</span>
        </h1>

        <p className="text-lg md:text-xl text-stone-600 leading-relaxed mb-8">
          To the most beautiful, strong, and inspiring woman I know. Watching you
          grow, lead with grace, and shine every single day is the greatest
          privilege of my life.
        </p>

        <button
          onClick={triggerConfetti}
          className="inline-flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white font-medium px-6 py-3 rounded-full transition-all shadow-md hover:shadow-lg cursor-pointer"
        >
          <Heart className="w-4 h-4 fill-current" />
          <span>Celebrate Her</span>
        </button>
      </div>
    </main>
  );
}
