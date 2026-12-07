// src/components/landingPage/HugeHero.tsx

'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

import { HOME_CTA, HOME_HERO } from '@/data/home-page-content';

interface HugeHeroProps {
  visible: boolean;
}

const words = HOME_HERO.heading.split(' ');
// Gradient on the closing words ("Custom Business Solutions").
const GRADIENT_FROM = words.length - 3;

export function HugeHero({ visible }: HugeHeroProps) {
  return (
    <section className="relative min-h-screen w-full overflow-hidden text-white">
      {/* Background video */}
      <video
        src="/video/ai.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* Overlays */}
      <div aria-hidden className="absolute inset-0 z-[1] bg-black/60" />
      <div
        aria-hidden
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.2) 40%, rgba(0,0,0,0.9) 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 z-[2] opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Hero content */}
      <div className="relative z-10 min-h-screen flex flex-col justify-center px-6 md:px-12 py-24">
        <h1
          aria-label={HOME_HERO.heading}
          className={`hero-heading text-[9vw] lg:text-[5vw] leading-[1.25] font-semibold tracking-tighter max-w-[1200px]${visible ? " is-in" : ""}`}
        >
          {words.map((word, index) => (
            <span key={`${word}-${index}`}>
              <span className="hero-word">
                <span
                  className={index >= GRADIENT_FROM ? "hero-word-inner hero-word-gradient" : "hero-word-inner"}
                  style={{ animationDelay: `${0.25 + index * 0.1}s` }}
                >
                  {word}
                </span>
              </span>
              {index < words.length - 1 ? " " : null}
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-8 max-w-4xl space-y-4"
        >
          {HOME_HERO.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-base md:text-lg text-white/80 leading-relaxed">
              {paragraph}
            </p>
          ))}

          <p className="pt-2 text-lg md:text-2xl font-semibold text-white">
            {HOME_HERO.tagline}
          </p>
          <p className="text-base md:text-lg font-medium text-white/90">
            {HOME_HERO.price}
          </p>

          <div className="pt-4">
            <Link
              href={HOME_CTA.href}
              className="inline-flex items-center gap-3 bg-white text-black rounded-full px-8 py-4 text-sm font-medium hover:opacity-90 transition-opacity"
            >
              {HOME_CTA.label} <span aria-hidden>→</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
