import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useRef, useState } from "react";
import heroBg from "@/assets/hero-bg.jpg";

const sequence = [
  { text: "Hey Vinu…", className: "font-script text-5xl md:text-7xl text-rose" },
  { text: "I made something for you…", className: "font-display text-4xl md:text-6xl text-foreground/80" },
  { text: "something from my heart 💖", className: "font-display text-4xl md:text-6xl text-rose/90" },
];

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [showReveal, setShowReveal] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map scroll progress to a continuous value from 0 to 2.99
  // 0 -> 0,  0.33 -> 1,  0.66 -> 2,  1.0 -> 2.99
  

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
  // force HARD steps (no skipping)
  if (latest < 0.3) {
    if (step !== 0) setStep(0);
  } 
  else if (latest < 0.6) {
    if (step !== 1) setStep(1);
  } 
  else if (latest < 0.85) {
    if (step !== 2) setStep(2);
  }

  // final reveal ONLY at end
  if (latest > 0.9 && !showReveal) {
    setShowReveal(true);
  }
});

  // Background parallax (window scroll)
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 600], [0, 140]);
  const scaleBg = useTransform(scrollY, [0, 600], [1.05, 1.25]);
  const opacityContent = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    // 400vh gives enough room for 3 smooth transitions
    <div ref={containerRef} className="relative h-[500vh]">
      <section className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* Parallax background */}
        <motion.div
          style={{
            y: yBg,
            scale: scaleBg,
            backgroundImage: `url(${heroBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          className="absolute inset-0 z-0 will-change-transform"
        />

        {/* Gradients overlays */}
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-background/30 via-background/10 to-background/80" />
        <div
          className="pointer-events-none absolute inset-0 z-10 mix-blend-soft-light"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 35%, oklch(0.95 0.08 350 / 0.5), transparent 70%)",
          }}
        />

        {/* Glow orbs */}
        <div className="pointer-events-none absolute inset-0 z-10">
          <div className="animate-drift absolute left-[10%] top-[20%] h-64 w-64 rounded-full bg-blush/30 blur-3xl" />
          <div
            className="animate-drift absolute right-[8%] top-[55%] h-80 w-80 rounded-full bg-lavender/30 blur-3xl"
            style={{ animationDelay: "3s" }}
          />
          <div
            className="animate-drift absolute left-[40%] bottom-[10%] h-72 w-72 rounded-full bg-cream/40 blur-3xl"
            style={{ animationDelay: "6s" }}
          />
        </div>

        <motion.div
          style={{ opacity: opacityContent }}
          className="relative z-20 mx-auto flex h-full w-full max-w-5xl items-center justify-center px-4 sm:px-6 text-center"
        >
          <div className="w-full">
            <AnimatePresence mode="wait">
              {!showReveal && (
                <motion.p
                  key={step}
                  initial={{ opacity: 0, scale: 1.2, filter: "blur(16px)", y: 20 }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)", y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, filter: "blur(12px)", y: -10 }}
                 transition={{
  duration: 1.2,
  ease: [0.25, 0.1, 0.2, 1],
}} 
                 
                  className={`${sequence[step].className} drop-shadow-lg`}
                >
                  {sequence[step].text}
                </motion.p>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showReveal && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center"
                >
                  <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="font-script mb-3 text-xl text-rose/90 md:text-3xl drop-shadow"
                  >
                    with all my heart…
                  </motion.p>

                  <motion.h1
                    initial={{ scale: 0.8, opacity: 0, filter: "blur(20px)" }}
                    animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display flex flex-wrap items-center justify-center gap-x-1 md:gap-x-2 text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-tight"
                  >
                    {"Happy Birthday Vinaya".split("").map((char, i) => (
                      <motion.span
                        key={i}
                        initial={{ y: 60, opacity: 0, rotate: -10 }}
                        animate={{ y: 0, opacity: 1, rotate: 0 }}
                        transition={{
                          delay: 0.4 + i * 0.03,
                          type: "spring",
                          damping: 14,
                          stiffness: 100,
                        }}
                        className={
                          char === " "
                            ? "w-1 md:w-2"
                            : "text-gradient inline-block drop-shadow-md"
                        }
                      >
                        {char === " " ? "\u00A0" : char}
                      </motion.span>
                    ))}
                    <motion.span
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 1.4, type: "spring", damping: 12 }}
                      className="ml-1 inline-block animate-glow-pulse"
                    >
                      🎂
                    </motion.span>
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1.6, type: "spring", damping: 10 }}
                      className="inline-block animate-glow-pulse"
                    >
                      💖
                    </motion.span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.8, duration: 0.9 }}
                    className="font-script mt-6 text-2xl text-foreground/80 md:text-4xl drop-shadow"
                  >
                    to my favorite human, my Vinu 💕
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </section>
    </div>
  );
}