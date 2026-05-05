import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const sequence = [
  { text: "Hey Vinu…", duration: 2200, className: "font-script text-5xl md:text-7xl text-rose" },
  { text: "This is for you", duration: 2200, className: "font-display text-4xl md:text-6xl text-foreground/80" },
];

export function Hero() {
  const [step, setStep] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 600], [0, 160]);
  const scaleBg = useTransform(scrollY, [0, 600], [1.05, 1.2]);
  const opacityContent = useTransform(scrollY, [0, 400], [1, 0]);

  useEffect(() => {
    if (step < sequence.length) {
      const t = setTimeout(() => setStep((s) => s + 1), sequence[step].duration);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setRevealed(true), 200);
    return () => clearTimeout(t);
  }, [step]);

  const finalTitle = "Happy Birthday Vinaya";
  const letters = Array.from(finalTitle);

  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">
      {/* Parallax background */}
      <motion.div
        style={{
          y: yBg,
          scale: scaleBg,
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className="absolute inset-0 z-0"
      />
      {/* Soft overlays */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-background/40 via-background/15 to-background/85" />
      <div
        className="pointer-events-none absolute inset-0 z-10 mix-blend-soft-light"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 35%, oklch(0.95 0.08 350 / 0.6), transparent 70%)",
        }}
      />

      {/* Glow orbs */}
      <div className="pointer-events-none absolute inset-0 z-10">
        <div className="animate-drift absolute left-[10%] top-[20%] h-64 w-64 rounded-full bg-blush/40 blur-3xl" />
        <div className="animate-drift absolute right-[8%] top-[55%] h-80 w-80 rounded-full bg-lavender/40 blur-3xl" style={{ animationDelay: "3s" }} />
        <div className="animate-drift absolute left-[40%] bottom-[10%] h-72 w-72 rounded-full bg-cream/50 blur-3xl" style={{ animationDelay: "6s" }} />
      </div>

      <motion.div
        style={{ opacity: opacityContent }}
        className="relative z-20 mx-auto flex min-h-screen w-full max-w-5xl items-center justify-center px-6 text-center"
      >
        <div className="w-full">
          {/* Cinematic intro */}
          <AnimatePresence mode="wait">
            {!revealed && step < sequence.length && (
              <motion.p
                key={step}
                initial={{ opacity: 0, scale: 1.15, filter: "blur(12px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.92, filter: "blur(10px)" }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className={sequence[step].className}
              >
                {sequence[step].text}
              </motion.p>
            )}
          </AnimatePresence>

          {/* Big reveal */}
          <AnimatePresence>
            {revealed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="flex flex-col items-center"
              >
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 1 }}
                  className="font-script mb-4 text-2xl text-rose md:text-3xl"
                >
                  with all my heart…
                </motion.p>

                <motion.h1
                  initial={{ scale: 0.7, opacity: 0, filter: "blur(20px)" }}
                  animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display flex flex-wrap items-center justify-center gap-x-2 text-5xl font-bold leading-tight md:text-7xl lg:text-8xl"
                >
                  {letters.map((char, i) => (
                    <motion.span
                      key={i}
                      initial={{ y: 60, opacity: 0, rotate: -8 }}
                      animate={{ y: 0, opacity: 1, rotate: 0 }}
                      transition={{
                        delay: 0.5 + i * 0.04,
                        type: "spring",
                        damping: 13,
                        stiffness: 110,
                      }}
                      className={
                        char === " "
                          ? "w-2 md:w-4"
                          : "text-gradient inline-block"
                      }
                    >
                      {char === " " ? "\u00A0" : char}
                    </motion.span>
                  ))}
                  <motion.span
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 1.6, type: "spring", damping: 10 }}
                    className="ml-2 inline-block animate-glow-pulse"
                  >
                    🎂
                  </motion.span>
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.8, type: "spring", damping: 8 }}
                    className="inline-block animate-glow-pulse"
                  >
                    💖
                  </motion.span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2, duration: 1.2 }}
                  className="font-script mt-8 text-3xl text-foreground/80 md:text-4xl"
                >
                  to my favorite human, my Vinu 💕
                </motion.p>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2.8, duration: 1 }}
                  className="mt-14 flex flex-col items-center gap-2"
                >
                  <span className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
                    scroll, my love
                  </span>
                  <motion.div
                    animate={{ y: [0, 12, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="h-10 w-[2px] bg-gradient-to-b from-primary to-transparent"
                  />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}