import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X } from "lucide-react";

export function SurprisePopup() {
  const [open, setOpen] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setOpen(true), 6000);
    const t2 = setTimeout(() => setShowButton(true), 1500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {showButton && !open && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setOpen(true)}
            className="fixed bottom-6 left-6 z-50 flex items-center gap-2 rounded-full bg-gradient-sunset px-5 py-3 text-sm font-semibold text-primary-foreground shadow-dreamy"
          >
            <Sparkles className="h-4 w-4 animate-pulse-glow" />
            open your surprise
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/70 p-6 backdrop-blur-xl"
          >
            {/* confetti hearts */}
            {Array.from({ length: 30 }).map((_, i) => (
              <motion.span
                key={i}
                initial={{
                  y: 0,
                  x: 0,
                  opacity: 0,
                  scale: 0,
                }}
                animate={{
                  y: [0, -200 - Math.random() * 300],
                  x: [(Math.random() - 0.5) * 400, (Math.random() - 0.5) * 600],
                  opacity: [0, 1, 0],
                  scale: [0, 1 + Math.random(), 0.5],
                  rotate: Math.random() * 360,
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                  ease: "easeOut",
                }}
                className="absolute text-3xl"
                style={{ left: "50%", top: "60%" }}
              >
                {["💖", "💕", "🌸", "✨", "🎀"][i % 5]}
              </motion.span>
            ))}

            <motion.div
              initial={{ scale: 0.5, opacity: 0, rotate: -8 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: "spring", damping: 14, stiffness: 120 }}
              className="relative w-full max-w-lg rounded-3xl bg-gradient-dream p-1 shadow-glow"
            >
              <div className="rounded-3xl bg-card p-10 text-center md:p-14">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="mx-auto mb-6 text-6xl"
                >
                  💖
                </motion.div>
                <h3 className="font-display text-gradient text-3xl font-bold md:text-5xl">
                  Vinu, you mean the world to me 💖
                </h3>
                <p className="font-script mt-6 text-2xl text-rose">
                  always & forever yours, Vinaya
                </p>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="close"
                  className="absolute -top-3 -right-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-dreamy"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
