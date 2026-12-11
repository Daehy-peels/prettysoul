import Image from "next/image";
import { BIRTHDAY_DATA } from "../data/birthdayContent";
import { OpeningCurtain } from "../components/OpeningCurtain";
import { EditorialGallery } from "../components/EditorialGallery";
import { RevealOnScroll } from "../components/RevealOnScroll";
import {
  BotanicalSprig,
  SagittariusConstellation,
} from "../components/BotanicalMotifs";

export default function BirthdayExperiencePage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#F7F5EE] text-[#0E1F18]">
      {/* SECTION 1 — THE OPENING EXPERIENCE */}
      <OpeningCurtain />

      {/* SECTION 2 — THE BIRTHDAY HERO */}
      <section
        id="birthday-hero"
        className="py-20 sm:py-32 px-5 sm:px-10 max-w-6xl mx-auto border-b border-[#0E1F18]/10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Editorial Text Column */}
          <RevealOnScroll className="lg:col-span-6 order-2 lg:order-1">
            <p className="text-xs uppercase tracking-[0.24em] text-[#3D5245] mb-4">
              {BIRTHDAY_DATA.hero.eyebrow} · {BIRTHDAY_DATA.dateLabel}
            </p>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-[54px] leading-[1.12] font-normal tracking-tight text-[#0E1F18] mb-6">
              {BIRTHDAY_DATA.hero.headline}
            </h2>

            <div className="w-14 h-px bg-[#3D5245]/40 mb-6" />

            <p className="text-base sm:text-lg text-[#0E1F18]/75 leading-relaxed font-light mb-8">
              {BIRTHDAY_DATA.hero.supporting}
            </p>

            <div className="inline-flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-[#3D5245]">
              <span>{BIRTHDAY_DATA.recipientName}</span>
              <span className="w-1 h-1 rounded-full bg-[#C6A969]" />
              <span>{BIRTHDAY_DATA.age} Years</span>
            </div>
          </RevealOnScroll>

          {/* Featured Sunset Portrait */}
          <RevealOnScroll
            delayMs={150}
            className="lg:col-span-6 order-1 lg:order-2"
          >
            <figure className="relative bg-[#EFECE2] p-3 sm:p-5 border border-[#0E1F18]/10">
              <div className="relative aspect-4/5 w-full overflow-hidden">
                <Image
                  src={BIRTHDAY_DATA.hero.featuredPhoto.src}
                  alt={BIRTHDAY_DATA.hero.featuredPhoto.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="mt-3 text-right font-serif italic text-sm text-[#3D5245]">
                {BIRTHDAY_DATA.hero.featuredPhoto.caption}
              </figcaption>
            </figure>
          </RevealOnScroll>
        </div>
      </section>

      {/* SECTION 3 — A LETTER FROM ME */}
      <section
        id="letter"
        className="py-20 sm:py-32 px-5 sm:px-10 bg-[#EFECE2]/65 border-b border-[#0E1F18]/10"
      >
        <RevealOnScroll className="max-w-2xl mx-auto bg-[#F7F5EE] border border-[#0E1F18]/12 px-7 py-12 sm:px-14 sm:py-16 shadow-[0_20px_50px_rgba(14,31,24,0.05)]">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#3D5245] pb-6 mb-8 border-b border-[#0E1F18]/10">
            <span>A Personal Note</span>
            <span>{BIRTHDAY_DATA.letter.date}</span>
          </div>

          <h3 className="font-serif italic text-2xl sm:text-3xl text-[#0E1F18] mb-8">
            {BIRTHDAY_DATA.letter.salutation}
          </h3>

          <div className="space-y-5 font-serif text-lg sm:text-xl leading-[1.85] text-[#0E1F18]/85">
            {BIRTHDAY_DATA.letter.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-[#0E1F18]/10 flex items-end justify-between">
            <div>
              <p className="font-serif italic text-base text-[#3D5245] mb-1">
                {BIRTHDAY_DATA.letter.signOff}
              </p>
              <p className="font-serif text-xl sm:text-2xl text-[#0E1F18]">
                {BIRTHDAY_DATA.letter.signature}
              </p>
            </div>
            <BotanicalSprig className="w-9 h-12 text-[#3D5245]/60" />
          </div>
        </RevealOnScroll>
      </section>

      {/* SECTION 4 — HER BEAUTIFUL MOMENTS (PHOTO GALLERY) */}
      <EditorialGallery />

      {/* SECTION 5 — A LITTLE REMINDER */}
      <section
        id="reminders"
        className="py-20 sm:py-28 px-5 sm:px-10 bg-[#EFECE2]/55 border-y border-[#0E1F18]/10"
      >
        <div className="max-w-5xl mx-auto">
          <RevealOnScroll className="text-center max-w-xl mx-auto mb-14 sm:mb-20">
            <p className="text-xs uppercase tracking-[0.24em] text-[#3D5245] mb-3">
              {BIRTHDAY_DATA.reminders.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#0E1F18] font-normal">
              {BIRTHDAY_DATA.reminders.headline}
            </h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0E1F18]/12 border border-[#0E1F18]/12">
            {BIRTHDAY_DATA.reminders.items.map((item, idx) => (
              <RevealOnScroll
                key={item.number}
                delayMs={idx * 90}
                className="bg-[#F7F5EE] p-8 sm:p-11 flex flex-col justify-between"
              >
                <div>
                  <span className="font-serif italic text-sm text-[#C6A969] block mb-4">
                    {item.number}
                  </span>
                  <h3 className="font-serif text-2xl text-[#0E1F18] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#0E1F18]/75 leading-relaxed font-light">
                    {item.note}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 — CHAPTER 26 */}
      <section
        id="chapter-26"
        className="py-24 sm:py-32 px-5 sm:px-10 max-w-5xl mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <RevealOnScroll className="lg:col-span-5 text-center lg:text-left">
            <SagittariusConstellation className="w-56 h-28 mx-auto lg:mx-0 text-[#3D5245] mb-6" />
            <p className="text-xs uppercase tracking-[0.24em] text-[#3D5245] mb-3">
              {BIRTHDAY_DATA.chapter26.eyebrow}
            </p>
            <h2 className="font-serif text-4xl sm:text-6xl text-[#0E1F18] font-normal mb-5">
              {BIRTHDAY_DATA.chapter26.headline}
            </h2>
            <p className="text-sm sm:text-base text-[#0E1F18]/75 leading-relaxed font-light">
              {BIRTHDAY_DATA.chapter26.intro}
            </p>
          </RevealOnScroll>

          <div className="lg:col-span-7 border-t border-[#0E1F18]/15">
            {BIRTHDAY_DATA.chapter26.wishes.map((wish, idx) => (
              <RevealOnScroll
                key={idx}
                delayMs={idx * 80}
                className="py-5 sm:py-6 border-b border-[#0E1F18]/15 flex items-baseline gap-5"
              >
                <span className="font-serif italic text-sm text-[#3D5245]">
                  0{idx + 1}
                </span>
                <p className="font-serif text-lg sm:text-xl text-[#0E1F18]">
                  {wish}
                </p>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 — THE FINAL BIRTHDAY MESSAGE */}
      <footer className="bg-[#0E1F18] text-[#F7F5EE] py-24 sm:py-36 px-6 sm:px-12 text-center relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(198,169,105,0.12),transparent_65%)]"
        />

        <RevealOnScroll className="relative z-10 max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.25em] text-[#C6A969] mb-6">
            {BIRTHDAY_DATA.closing.eyebrow}
          </p>

          <h2 className="font-serif italic font-light text-2xl sm:text-4xl text-[#F7F5EE]/90 mb-8 leading-snug">
            {BIRTHDAY_DATA.closing.headline}
          </h2>

          <p className="text-base sm:text-xl text-[#F7F5EE]/80 font-light leading-relaxed mb-12">
            {BIRTHDAY_DATA.closing.message}
          </p>

          <div className="w-16 h-px bg-[#C6A969]/50 mx-auto mb-10" />

          <p className="font-serif text-3xl sm:text-5xl text-[#F7F5EE] mb-4">
            {BIRTHDAY_DATA.closing.finalLine}
          </p>

          <p className="text-xs uppercase tracking-[0.25em] text-[#C6A969] mb-12">
            {BIRTHDAY_DATA.closing.date}
          </p>

          <div className="font-serif">
            <p className="italic text-base text-[#F7F5EE]/65 mb-1">
              {BIRTHDAY_DATA.closing.signOff}
            </p>
            <p className="text-xl sm:text-2xl text-[#F7F5EE]">
              {BIRTHDAY_DATA.closing.sender}
            </p>
          </div>
        </RevealOnScroll>
        <RevealOnScroll className="lg:col-span-5 text-center lg:text-left">
          <div className="max-w-[290px] sm:max-w-[330px] mx-auto lg:mx-0 mb-8">
            <SagittariusConstellation className="w-full" />
          </div>
          <p className="text-xs uppercase tracking-[0.24em] text-[#3D5245] mb-3">
            {BIRTHDAY_DATA.chapter26.eyebrow}
          </p>
          <h2 className="font-serif text-4xl sm:text-6xl text-[#0E1F18] font-normal mb-5">
            {BIRTHDAY_DATA.chapter26.headline}
          </h2>
          <p className="text-sm sm:text-base text-[#0E1F18]/75 leading-relaxed font-light">
            {BIRTHDAY_DATA.chapter26.intro}
          </p>
        </RevealOnScroll>
      </footer>
    </main>
  );
}
