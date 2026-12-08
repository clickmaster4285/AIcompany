// src/components/landingPage/HugeHero.tsx

'use client';

import { motion } from 'framer-motion';

const HEADING = "AI Development Company for Custom Business Solutions";

const CONTACT_URL = "https://clickmastersartificialintelligencecompany.com/contact";

interface HugeHeroProps {
  visible: boolean;
}

const words = HEADING.split(" ");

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
          aria-label={HEADING}
          className={`hero-heading text-[9vw] lg:text-[4.5vw] leading-[1.25] font-semibold tracking-tighter max-w-[1200px]${visible ? " is-in" : ""}`}
        >
          {words.map((word, index) => (
            <span key={`${word}-${index}`}>
              <span className="hero-word">
                <span
                  className={index >= words.length - 3 ? "hero-word-inner hero-word-gradient" : "hero-word-inner"}
                  style={{ animationDelay: `${0.25 + index * 0.12}s` }}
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
          className="mt-8 max-w-4xl space-y-4 text-base md:text-lg text-white/80 leading-relaxed"
        >
          <p>
            ClickMasters is an AI development company that designs and builds custom AI software for businesses across the United States. We develop AI applications, intelligent agents, machine learning systems, and generative AI solutions that fit your business needs.
          </p>
          <p>
            Whether you want to automate a complex workflow, build an AI-powered product, improve customer support, or make better use of business data, we help turn your idea into working software.
          </p>
          <p>
            Our approach brings product strategy, design, and engineering together. We focus on the problem your business needs to solve, the data and systems involved, and the requirements for a solution that can work in practice.
          </p>
          <p className="pt-2 text-lg md:text-2xl font-semibold text-white">
            Custom AI software that fits your business.
          </p>
          <p className="text-white/90 font-medium">
            Custom AI development projects start at $20,000.
          </p>
          <div className="pt-4">
            <a
              href={CONTACT_URL}
              className="inline-flex items-center rounded-full bg-white px-7 py-3 text-sm md:text-base font-semibold text-black transition hover:bg-white/85"
            >
              Discuss Your AI Project
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
