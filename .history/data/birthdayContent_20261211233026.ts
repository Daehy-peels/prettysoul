export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  subLabel: string;
  category: "grace" | "playful" | "candid";
  aspectClass: string;
  gridSpanClass: string;
  objectPosition?: string;
}

export interface QualityReminder {
  number: string;
  title: string;
  note: string;
}

export const BIRTHDAY_DATA = {
  recipientName: "Aye Chan Hsu",
  senderName: "Myat Bhone Kyaw",
  dateLabel: "December 12",
  age: 26,
  zodiac: "Sagittarius ♐",

  opening: {
    eyebrow: "December 12 · A Celebration of You",
    headline: "To the most beautiful soul...",
    subtext: "26 looks extraordinary on you.",
    cta: "Open your little surprise",
  },

  hero: {
    eyebrow: "Chapter Twenty-Six",
    headline: "To the girl who makes the world a little more beautiful.",
    supporting:
      "Today is all about celebrating you, your quiet strength, your effortless grace, your radiant smile, and every little detail that makes you who you are.",
    featuredPhoto: {
      src: "/photos/sunset.jpg",
      alt: "Aye Chan Hsu watching the sunset over the ocean",
      caption:
        "Golden hour by the water — calm, strong, and endlessly captivating.",
    },
  },

  letter: {
    salutation: "Dearest Aye Chan Hsu,",
    date: "December 12, 2026",
    paragraphs: [
      "Happy 26th birthday. As you step into this new year of your life, I wanted to create something quiet and lasting—a small space dedicated entirely to celebrating the woman you are.",
      "There is a rare kind of beauty in the way you move through the world. It isn’t just how pretty you are, though you effortlessly take my breath away; it is the resilience you carry, the warmth you bring into every room, and the kindness you show without ever asking for recognition.",
      "I am endlessly grateful that I get to walk beside you—through peaceful sunsets, spontaneous matcha runs, quiet conversations, and the hilarious, unscripted moments where you make me laugh harder than anyone else ever could.",
      "You deserve a year that gives back even a fraction of the light you give to the people around you. May 26 bring you deep peace, bold adventures, earned successes, and every single thing your heart quietly wishes for.",
    ],
    signOff: "With all my love,",
    signature: "Myat Bhone Kyaw",
  },

  galleryIntro: {
    eyebrow: "An Archive of You",
    headline: "Her Beautiful Moments",
    description:
      "From serene ocean horizons to unfiltered 0.5x angles—every side of you is my favorite.",
  },

  photos: [
    {
      id: "beach-portrait",
      src: "/photos/beach.jpg",
      alt: "Portrait of Aye Chan Hsu by the beach at dusk",
      caption: "Simply, effortlessly beautiful.",
      subLabel: "Dusk by the Shore",
      category: "grace",
      aspectClass: "aspect-[3/4]",
      gridSpanClass: "md:col-span-7",
      objectPosition: "object-top",
    },
    {
      id: "matcha-moment",
      src: "/photos/matcha.jpg",
      alt: "Aye Chan Hsu holding an iced matcha latte",
      caption: "A little bit of green for the girl who wears it best.",
      subLabel: "Matcha & Quiet Afternoons",
      category: "candid",
      aspectClass: "aspect-[3/4]",
      gridSpanClass: "md:col-span-5 md:mt-16",
      objectPosition: "object-top",
    },
    {
      id: "goofy-closeup",
      src: "/photos/goofy1.jpg",
      alt: "Playful close-up selfie of Aye Chan Hsu",
      caption: "Proof that being silly is also an art form.",
      subLabel: "Unfiltered & Iconic",
      category: "playful",
      aspectClass: "aspect-[4/5]",
      gridSpanClass: "md:col-span-5",
      objectPosition: "object-center",
    },
    {
      id: "radiant-smile",
      src: "/photos/smile.jpg",
      alt: "Aye Chan Hsu smiling warmly",
      caption: "A smile that makes every ordinary day feel lighter.",
      subLabel: "Pure Warmth",
      category: "grace",
      aspectClass: "aspect-[3/4]",
      gridSpanClass: "md:col-span-7 md:-mt-8",
      objectPosition: "object-top",
    },
    {
      id: "roadtrip-cardigan",
      src: "/photos/bus.jpg",
      alt: "Aye Chan Hsu wearing a heart-button cardigan on a trip",
      caption: "Pretty without even trying.",
      subLabel: "On the Road",
      category: "candid",
      aspectClass: "aspect-[3/4]",
      gridSpanClass: "md:col-span-4",
      objectPosition: "object-top",
    },
    {
      id: "peace-vibe",
      src: "/photos/peace.jpg",
      alt: "Aye Chan Hsu posing with a peace sign",
      caption: "The girl with a million expressions—and every one is magic.",
      subLabel: "Twenty-Six Energy",
      category: "candid",
      aspectClass: "aspect-[4/3]",
      gridSpanClass: "md:col-span-8 md:mt-10",
      objectPosition: "object-center",
    },
    {
      id: "goofy-angle",
      src: "/photos/goofy2.jpg",
      alt: "Funny upward angle selfie of Aye Chan Hsu",
      caption: "My favorite kind of chaos.",
      subLabel: "The 0.5x Classic",
      category: "playful",
      aspectClass: "aspect-[16/10]",
      gridSpanClass: "md:col-span-10 md:col-start-2",
      objectPosition: "object-center",
    },
  ] as PhotoItem[],

  reminders: {
    eyebrow: "A Little Reminder",
    headline: "Never forget how wonderful you are.",
    items: [
      {
        number: "01",
        title: "Your Quiet Strength",
        note: "You handle life’s weight with a grace and resilience that inspires me every single day.",
      },
      {
        number: "02",
        title: "Your Unfiltered Joy",
        note: "You never take yourself too seriously—your laugh and playful spirit turn simple moments into memories.",
      },
      {
        number: "03",
        title: "Your Genuine Heart",
        note: "The care, thoughtfulness, and warmth you bring into my life is something I never take for granted.",
      },
      {
        number: "04",
        title: "Your Effortless Beauty",
        note: "Inside and out, in dressed-up evenings or messy-hair mornings, you are truly one of a kind.",
      },
    ] as QualityReminder[],
  },

  chapter26: {
    eyebrow: "Sagittarius Season · 2026",
    headline: "Chapter 26",
    intro:
      "Born under the archer’s stars, you carry curiosity, courage, and a spirit meant for wide horizons. Here is what I wish for you in your twenty-sixth year:",
    wishes: [
      "Mornings filled with calm, clarity, and reasons to smile.",
      "Courage to chase every ambition without ever doubting your worth.",
      "New horizons, spontaneous trips, and sunlit afternoons.",
      "Strength that carries you gently through every challenge.",
      "Everything your heart has been quietly hoping for.",
    ],
  },

  closing: {
    eyebrow: "December 12 · Forever Grateful",
    headline: "And if there’s one thing I hope you never forget...",
    message:
      "You are strong, you are beautiful, and you are worthy of every wonderful thing this world has to offer. And I am so, so grateful that I get to have you in my life.",
    finalLine: "Happy 26th Birthday, Beautiful.",
    date: "December 12",
    signOff: "With love,",
    sender: "Myat Bhone Kyaw",
  },
};
