"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { ReactNode } from "react";

import {
  HOME_CASE_STUDIES,
  HOME_CONTACT,
  HOME_CTA,
  HOME_FAQS,
  HOME_SERVICES,
  HOME_WHY,
} from "@/data/home-page-content";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const gradientText = {
  background: "linear-gradient(135deg, oklch(0.78 0.22 290), oklch(0.82 0.2 30))",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
} as const;

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHeader({ heading, intro }: { heading: string; intro?: string }) {
  return (
    <Reveal className="mb-12 sm:mb-16 max-w-3xl">
      <h2 className="text-3xl sm:text-4xl md:text-6xl font-semibold tracking-tight leading-[1.1] sm:leading-[1.02]">
        {heading}
      </h2>
      {intro ? (
        <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed">
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}

export function HomeServices() {
  return (
    <section
      id="services"
      className="relative px-4 sm:px-6 md:px-12 py-16 sm:py-24 md:py-32 border-t border-border/30"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader heading={HOME_SERVICES.heading} intro={HOME_SERVICES.intro} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {HOME_SERVICES.services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 2) * 0.08}>
              <article className="group h-full rounded-3xl border border-border bg-card/40 p-6 md:p-8 transition-colors hover:border-foreground/30">
                <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">
                  <Link
                    href={service.href}
                    className="inline-flex items-baseline gap-3 hover:underline underline-offset-4 decoration-1"
                  >
                    <span className="text-sm font-mono text-muted-foreground">{service.n}.</span>{" "}
                    <span>{service.title}</span>
                  </Link>
                </h3>
                <p className="mt-4 text-muted-foreground leading-relaxed">{service.intro}</p>
                <p className="mt-5 font-medium">{service.listIntro}</p>
                <ul className="mt-3 space-y-2">
                  {service.items.map((item) => (
                    <li key={item} className="flex gap-3 text-muted-foreground">
                      <span
                        aria-hidden
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ background: "oklch(0.7 0.25 290)" }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-muted-foreground leading-relaxed">{service.outro}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeWhyChoose() {
  return (
    <section className="relative px-4 sm:px-6 md:px-12 py-16 sm:py-24 md:py-32 border-t border-border/30 overflow-hidden">
      <div
        aria-hidden
        className="absolute -top-32 right-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, oklch(0.65 0.25 290), transparent 70%)" }}
      />
      <div className="relative max-w-7xl mx-auto">
        <SectionHeader heading={HOME_WHY.heading} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {HOME_WHY.reasons.map((reason, i) => (
            <Reveal key={reason.title} delay={(i % 3) * 0.08} className="border-t border-border/40 pt-6">
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight">{reason.title}</h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">{reason.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeCaseStudies() {
  return (
    <section className="relative px-4 sm:px-6 md:px-12 py-16 sm:py-24 md:py-32 border-t border-border/30">
      <div className="max-w-7xl mx-auto">
        <SectionHeader heading={HOME_CASE_STUDIES.heading} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {HOME_CASE_STUDIES.studies.map((study, i) => (
            <Reveal key={study.title} delay={(i % 2) * 0.08}>
              <article className="h-full rounded-3xl border border-border bg-card/40 p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-semibold tracking-tight">
                  <span className="mr-2 text-sm font-mono text-muted-foreground">{study.n}.</span>{" "}
                  {study.title}
                </h3>
                <dl className="mt-6 space-y-5">
                  {(
                    [
                      ["Challenge:", study.challenge],
                      ["Solution:", study.solution],
                      ["Outcome:", study.outcome],
                    ] as const
                  ).map(([label, text]) => (
                    <div key={label}>
                      <dt className="font-semibold" style={label === "Outcome:" ? gradientText : undefined}>
                        {label}
                      </dt>
                      <dd className="mt-1 text-muted-foreground leading-relaxed">{text}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeFaqs() {
  return (
    <section className="relative px-4 sm:px-6 md:px-12 py-16 sm:py-24 md:py-32 border-t border-border/30">
      <div className="max-w-4xl mx-auto">
        <SectionHeader heading={HOME_FAQS.heading} />

        <div className="divide-y divide-border/40 border-y border-border/40">
          {HOME_FAQS.faqs.map((faq) => (
            <details key={faq.question} className="group py-6">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg md:text-xl font-semibold tracking-tight">
                  <span className="mr-2 text-sm font-mono text-muted-foreground">{faq.n}.</span>{" "}
                  {faq.question}
                </h3>
                <span
                  aria-hidden
                  className="mt-1 text-2xl leading-none text-muted-foreground transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div className="mt-4 space-y-4 text-muted-foreground leading-relaxed">
                {faq.answer.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {faq.list ? (
                  <ul className="list-disc pl-6 space-y-1">
                    {faq.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
                {faq.answerAfterList ? <p>{faq.answerAfterList}</p> : null}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeContactCta() {
  return (
    <section className="relative bg-background text-foreground py-32 md:py-40 px-6 md:px-12 overflow-hidden border-t border-border/30">
      <motion.div
        aria-hidden
        className="absolute inset-0 opacity-30"
        style={{
          background: "radial-gradient(ellipse at center, oklch(0.65 0.25 290) 0%, transparent 60%)",
        }}
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative max-w-4xl mx-auto text-center">
        <Reveal>
          <h2 className="text-4xl md:text-7xl font-semibold tracking-tighter leading-[1]">
            {HOME_CONTACT.heading}
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-8 space-y-4">
          {HOME_CONTACT.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-base md:text-lg text-muted-foreground leading-relaxed">
              {paragraph}
            </p>
          ))}
        </Reveal>
        <Reveal delay={0.2} className="mt-12 flex flex-col items-center gap-5">
          <Link
            href={HOME_CTA.href}
            className="inline-flex items-center gap-3 bg-foreground text-background rounded-full px-8 py-4 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            {HOME_CTA.label} <span aria-hidden>→</span>
          </Link>
          <p className="text-sm md:text-base">
            <span className="text-muted-foreground">{HOME_CONTACT.emailLabel}</span>{" "}
            <a
              href={`mailto:${HOME_CONTACT.email}`}
              className="font-medium break-all border-b border-foreground/40 hover:border-foreground"
            >
              {HOME_CONTACT.email}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
