import { useEffect, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRef } from "react";
import Confetti from "react-confetti";

export function Finale() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-30%", once: true });
  const [showBlack, setShowBlack] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setShowBlack(true), 3500);
    return () => clearTimeout(t);
  }, [inView]);

  return (
    <section ref={ref} className="relative px-6 py-28 md:py-40">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-2xl"
      >
        {/* Glow halo */}
        <div className="absolute -inset-10 -z-10 rounded-[3rem] bg-gradient-dream opacity-60 blur-3xl" />
        <div className="glass glow-ring rounded-[2.5rem] p-10 text-center md:p-16">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="mx-auto mb-6 text-6xl animate-glow-pulse"
          >
            💖
          </motion.div>
          <p className="font-script text-2xl text-rose md:text-3xl">
            for you, Vinaya
          </p>
          <h2 className="font-display text-gradient mt-4 text-3xl font-bold leading-tight md:text-5xl">
            you are the kind of love the world writes poems about
          </h2>
          <p className="mt-6 text-base leading-relaxed text-foreground/80 md:text-lg">
            thank you for every laugh, every silence, every 3am call,
            every "i'm here". today i wish you a life as soft and beautiful
            as the way you love the people around you.
          </p>
          <p className="font-script mt-8 text-2xl text-rose md:text-3xl">
            forever in your corner — always 🤍
          </p>
        </div>
      </motion.div>

      {/* Fade to black ending */}
      <AnimatePresence>
        {showBlack && (
          <motion.div
          
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
            className="fixed inset-0 z-[55] flex items-center justify-center bg-black px-6 text-center"
            onClick={() => setShowBlack(false)}
          >
            <Confetti
  width={window.innerWidth}
  height={window.innerHeight}
  numberOfPieces={400}
  recycle={true}
  gravity={0.2}
wind={0.01}
/>
            <div>
              <motion.h3
                initial={{ opacity: 0, y: 30, filter: "blur(14px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.8, duration: 1.6 }}
                className="font-display text-3xl font-bold text-white md:text-6xl"
                style={{
                  background: "linear-gradient(135deg, #ffd1dc, #e6d5ff, #fff5e1)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Happy Birthday once again, Vinaya 💖
              </motion.h3>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.4, duration: 1.6 }}
                className="font-script mt-6 text-2xl text-white/85 md:text-3xl"
              >
                Always with you 🤍
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 4, duration: 1 }}
                className="mt-10 text-xs uppercase tracking-[0.4em] text-white/40"
              >
                tap anywhere to close
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
