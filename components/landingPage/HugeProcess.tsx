"use client";

import { motion } from "framer-motion";
import ExpandOnHover from "@/components/ui/expand-card";
import { HOME_PROCESS } from "@/data/home-page-content";

import process1 from "@/assets/process-1.jpg";
import process2 from "@/assets/process-2.jpg";
import process3 from "@/assets/process-3.jpg";
import process4 from "@/assets/process-4.jpg";
import process5 from "@/assets/process-5.jpg";
import process6 from "@/assets/process-6.jpg";
import process7 from "@/assets/process-7.jpg";
import process8 from "@/assets/process-8.jpg";
import process9 from "@/assets/process-9.jpg";
import process10 from "@/assets/process-10.jpg";

const images = [
  process1,
  process2,
  process3,
  process4,
  process5,
  process6,
  process7,
  process8,
  process9,
  process10,
];

const steps = HOME_PROCESS.steps.map((step, index) => ({
  n: String(index + 1),
  title: step.title,
  desc: step.desc,
  image: images[index % images.length],
}));

export function HugeProcess() {
  return (
    <section className="relative px-4 sm:px-6 md:px-12 py-16 sm:py-24 md:py-32 border-t border-border/30">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 sm:mb-16 max-w-2xl"
        >
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-semibold tracking-tight leading-[1.1] sm:leading-[1.02]">
            {HOME_PROCESS.heading}
          </h2>
          <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed">
            {HOME_PROCESS.intro}
          </p>
        </motion.div>

        {/* EXPAND ON HOVER */}
        <ExpandOnHover items={steps} />
      </div>
    </section>
  );
}