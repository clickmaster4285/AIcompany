import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useRef } from "react";

import { HOME_ABOUT } from "@/data/home-page-content";

export function HugeAbout() {
  const ref = useRef<HTMLDivElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const yImg = useTransform(scrollYProgress, [0, 1], ["-8%", "12%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);
  const scaleImg = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 1, 1.05]);
  const rotateImg = useTransform(scrollYProgress, [0, 1], [-2, 2]);

  // hover tilt
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 18 });
  const sy = useSpring(my, { stiffness: 80, damping: 18 });

  const rotateY = useTransform(sx, [-1, 1], [-14, 14]);
  const rotateX = useTransform(sy, [-1, 1], [10, -10]);

  const onMove = (e: React.MouseEvent) => {
    const el = imgWrapRef.current;
    if (!el) return;

    const r = el.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      ref={ref}
      className="relative px-6 md:px-12 py-24 md:py-36 border-t border-border/30"
    >
      <div
        className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        style={{ perspective: "1400px" }}
      >
        {/* LEFT CONTENT */}
        <motion.div style={{ y: yText }} className="lg:col-span-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-2xl md:text-4xl lg:text-5xl font-semibold tracking-tight max-w-3xl leading-tight"
          >
            {HOME_ABOUT.heading}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-8 space-y-5 max-w-2xl"
          >
            {HOME_ABOUT.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base md:text-lg text-muted-foreground leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT VIDEO */}
      <motion.div style={{ y: yImg }} className="lg:col-span-6">
  <motion.div
    ref={imgWrapRef}
    onMouseMove={onMove}
    onMouseLeave={onLeave}
    style={{
      rotateX,
      rotateY,
      scale: scaleImg,
      rotate: rotateImg,
      transformStyle: "preserve-3d",
    }}
    className="relative w-full aspect-[4/5] max-w-[560px] mx-auto"
  >
    {/* glow */}
    <div
      className="absolute -inset-10 blur-3xl opacity-30 pointer-events-none"
      style={{
        background:
          "radial-gradient(circle, oklch(0.6 0.2 290 / 0.35), transparent 70%)",
      }}
    />

    {/* VIDEO */}
    <motion.video
        src="/video/heroVideo.mp4"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      className="relative w-full h-full object-cover rounded-2xl"
      style={{
        transform: "translateZ(40px)",
      }}
    />

    {/* BLACK OVERLAY */}
    <div
      className="absolute inset-0 rounded-2xl pointer-events-none z-10"
      style={{
        background:
          "linear-gradient(to top, rgba(0,0,0,0.5), rgba(0,0,0,0.1))",
      }}
    />

    {/* FLOATING CARD 1 */}
    {/* <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      className="absolute -top-4 -left-4 z-20 bg-background/80 backdrop-blur-md border border-border/60 rounded-2xl px-4 py-3 shadow-2xl"
    >
      <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
        Building
      </p>
      <p className="text-sm font-semibold">3 active product launches</p>
    </motion.div> */}

    {/* FLOATING CARD 2 */}
    {/* <motion.div
      animate={{ y: [0, 10, 0] }}
      transition={{
        duration: 6,
        repeat: Infinity,
        delay: 1,
        ease: "easeInOut",
      }}
      className="absolute -bottom-4 -right-2 z-20 bg-background/80 backdrop-blur-md border border-border/60 rounded-2xl px-4 py-3 shadow-2xl"
    >
      <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
        Client success
      </p>
      <p className="text-sm font-semibold">98% repeat collaborations</p>
            </motion.div> */}
            

  </motion.div>
</motion.div>
      </div>
    </section>
  );
}