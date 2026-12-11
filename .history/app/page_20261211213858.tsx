"use client";

import { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { Heart, Sparkles, Send, Waves, MessageCircleHeart } from "lucide-react";

interface PhotoMemory {
  src: string;
  caption: string;
  tag: string;
  rotate: string;
}

const MEMORIES: PhotoMemory[] = [
  {
    src: "/photos/sunset.jpg",
    caption: "Chasing sunsets by the ocean—just like your favorite whales and dolphins.",
    tag: "Golden Hour",
    rotate: "-rotate-1",
  },
  {
    src: "/photos/matcha.jpg",
    caption: "Green matcha for the girl whose favorite color is green 💚",
    tag: "Matcha Date",
    rotate: "rotate-1",
  },
  {
    src: "/photos/beach.jpg",
    caption: "Ocean breeze, round glasses, and effortless beauty.",
    tag: "By the Sea",
    rotate: "-rotate-1",
  },
  {
    src: "/photos/smile.jpg",
    caption: "That radiant smile that makes every single day brighter.",
    tag: "Pure Joy",
    rotate: "rotate-1",
  },
  {
    src: "/photos/peace.jpg",
    caption: "26 looks so good on you! Always bringing the best energy.",
    tag: "Vibes",
    rotate: "-rotate-1",
  },
  {
    src: "/photos/bus.jpg",
    caption: "Cute heart cardigan & road trip memories.",
    tag: "Adventures",
    rotate: "rotate-1",
  },
  {
    src: "/photos/goofy1.jpg",
    caption: "10/10 camera angle. Nobody does goofy better than you 😂",
    tag: "Playful Side",
    rotate: "-rotate-2",
  },
  {
    src: "/photos/goofy2.jpg",
    caption: "Strong, graceful, and completely unafraid to be silly.",
    tag: "Iconic",
    rotate: "rotate-2",
  },
];

interface Wish {
  id: number;
  author: string;
  text: string;
}

const INITIAL_WISHES: Wish[] = [
  {
    id: 1,
    author: "From Me to You 💚",
    text: "Happy 26th Birthday, Aye Chan Hsu! Watching you grow into the strong, resilient, and breathtakingly beautiful woman you are today is my greatest privilege. Thank you for every laugh, every matcha run, and every memory. Here's to Chapter 26!",
  },
  {
    id: 2,
    author: "A Little Reminder",
    text: "Never lose your playful spirit or your gentle heart. Whether you're conquering the world or taking 0.5x forehead selfies, I love every side of you endlessly.",
  },
];

function WhaleSVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 60" fill="none" className={className}>
      <path
        d="M15 35C15 20 35 12 60 12C82 12 96 22 100 32C105 28 112 22 116 24C114 30 109 35 104 37C109 40 113 45 114 50C109 49 103 44 99 40C90 48 72 50 52 50C30 50 15 44 15 35Z"
        fill="currentColor"
      />
      <circle cx="32" cy="31" r="2.5" fill="#ecfdf5" />
      <path d="M55 12C55 6 51 3 48 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M60 12C61 6 65 3 68 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function DolphinSVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 60" fill="none" className={className}>
      <path
        d="M10 38C22 22 45 14 68 18C71 11 76 8 79 9C77 14 76 18 77 20C90 25 100 33 105 40C110 37 115 35 118 37C115 41 110 44 106 45C109 49 111 53 110 56C106 54 102 50 100 46C85 42 68 36 52 38C36 40 24 46 14 44C9 43 7 41 10 38Z"
        fill="currentColor"
      />
      <circle cx="26" cy="35" r="2" fill="#ecfdf5" />
    </svg>
  );
}

export default function AyeChanHsuBirthday() {
  const [wishes, setWishes] = useState<Wish[]>(INITIAL_WISHES);
  const [newAuthor, setNewAuthor] = useState("");
  const [newText, setNewText] = useState("");

  const fireGreenConfetti = () => {
    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.65 },
      colors: ["#10b981", "#059669", "#34d399", "#0d9488", "#a7f3d0"],
    });
  };

  useEffect(() => {
    fireGreenConfetti();
  }, []);

  const handleAddWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newText.trim()) return;
    setWishes([
      {
        id: Date.now(),
        author: newAuthor.trim() || "Birthday Wish 💚",
        text: newText.trim(),
      },
      ...wishes,
    ]);
    setNewAuthor("");
    setNewText("");
    fireGreenConfetti();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-teal-50/70 to-emerald-100 text-emerald-950 overflow-x-hidden selection:bg-emerald-200">
      {/* Swimming Whale & Dolphin Background Layer */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-20">
        <div className="absolute top-24 left-0 animate-swim text-emerald-700">
          <WhaleSVG className="w-28 h-14" />
        </div>
        <div className="absolute bottom-36 left-0 animate-swim-delayed text-teal-700">
          <DolphinSVG className="w-24 h-12" />
        </div>
      </div>

      {/* Hero Section (Mobile-First) */}
      <header className="relative z-10 px-5 pt-12 pb-10 max-w-lg mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-600/10 border border-emerald-600/20 text-emerald-800 text-xs font-semibold tracking-wide uppercase mb-5">
          <Waves className="w-3.5 h-3.5 text-emerald-600" />
          <span>December 12 • Chapter 26</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-serif font-bold text-emerald-950 leading-tight mb-4">
          Happy 26th Birthday,{" "}
          <span className="block text-emerald-600 mt-1">Aye Chan Hsu</span>
        </h1>

        <p className="text-base sm:text-lg text-emerald-900/80 leading-relaxed mb-7 px-2">
          To a breathtakingly beautiful, strong, and inspiring woman. Thank you
          for filling life with warmth, laughter, and magic.
        </p>

        <button
          onClick={fireGreenConfetti}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 active:scale-95 hover:bg-emerald-700 text-white font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-emerald-600/25 transition-all cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>Tap for Birthday Magic</span>
          <Heart className="w-4 h-4 fill-current" />
        </button>
      </header>

      {/* Photo Gallery Section */}
      <section className="relative z-10 px-5 py-8 max-w-lg mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-serif font-bold text-emerald-950">
            Moments of You
          </h2>
          <span className="text-xs font-medium text-emerald-700 bg-emerald-200/60 px-3 py-1 rounded-full">
            Grace & Goofiness
          </span>
        </div>

        <div className="grid grid-cols-1 gap-7">
          {MEMORIES.map((item, idx) => (
            <div
              key={idx}
              className={`bg-white p-3.5 pb-5 rounded-2xl shadow-md border border-emerald-100 transition-transform duration-300 ${item.rotate}`}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-emerald-100 mb-3.5">
                <img
                  src={item.src}
                  alt={item.tag}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 bg-emerald-950/70 backdrop-blur-sm text-emerald-50 text-xs font-medium px-3 py-1 rounded-full">
                  {item.tag}
                </span>
              </div>
              <p className="text-sm sm:text-base text-emerald-950/90 font-medium px-1">
                {item.caption}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Love Notes & Interactive Wish Wall */}
      <section className="relative z-10 px-5 py-10 max-w-lg mx-auto">
        <div className="flex items-center gap-2 mb-5">
          <MessageCircleHeart className="w-6 h-6 text-emerald-600" />
          <h2 className="text-2xl font-serif font-bold text-emerald-950">
            Birthday Wishes
          </h2>
        </div>

        {/* Add a Message Form */}
        <form
          onSubmit={handleAddWish}
          className="bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-sm border border-emerald-200/80 mb-6"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 mb-3">
            Leave a Birthday Note or Wish
          </p>
          <input
            type="text"
            placeholder="Your name or title (e.g. My 26th Wish)"
            value={newAuthor}
            onChange={(e) => setNewAuthor(e.target.value)}
            className="w-full mb-3 px-3.5 py-2.5 text-sm rounded-xl bg-emerald-50/70 border border-emerald-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <textarea
            rows={3}
            placeholder="Write a sweet message or birthday wish..."
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            className="w-full mb-3 px-3.5 py-2.5 text-sm rounded-xl bg-emerald-50/70 border border-emerald-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            required
          />
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white text-sm font-semibold py-2.5 rounded-xl transition-all cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Post Message</span>
          </button>
        </form>

        {/* Displayed Messages */}
        <div className="space-y-4">
          {wishes.map((wish) => (
            <div
              key={wish.id}
              className="bg-white/85 backdrop-blur-sm p-5 rounded-2xl border border-emerald-100 shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-emerald-700">
                  {wish.author}
                </span>
                <Heart className="w-3.5 h-3.5 text-emerald-500 fill-current" />
              </div>
              <p className="text-sm sm:text-base text-emerald-950/85 leading-relaxed">
                {wish.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-10 px-5 text-center text-emerald-800/70 text-xs">
        <div className="flex justify-center gap-4 mb-3 text-emerald-600 animate-float">
          <WhaleSVG className="w-10 h-5" />
          <DolphinSVG className="w-10 h-5" />
        </div>
        <p>Made with love for Aye Chan Hsu • December 12, 2026</p>
      </footer>
    </div>
  );
}
