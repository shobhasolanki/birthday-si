import { motion } from "framer-motion";

const lines = [
  "Vinaya,",
  "if love had a name, it would sound a lot like yours.",
  "you've held my heart on its softest days and its loudest ones —",
  "you've been my safe place, my sunshine, my every-day-magic.",
  "today, the world celebrates you,",
  "but i celebrate you every single day.",
  "thank you for being you. thank you for being mine.",
  "happiest birthday, my forever person 💖",
];

export function Message() {
  return (
    <section className="relative px-6 py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="relative mx-auto max-w-3xl rounded-3xl bg-gradient-dream p-1 shadow-dreamy"
      >
        <div className="absolute -inset-8 -z-10 rounded-[3rem] bg-gradient-dream opacity-50 blur-3xl" />
        <div className="glass rounded-3xl p-8 md:p-14">
          <p className="font-script mb-6 text-center text-2xl text-rose md:text-3xl">
            a letter, from me to you
          </p>
          <div className="space-y-5 text-center">
            {lines.map((l, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.25, duration: 1 }}
                className={
                  i === 0
                    ? "font-display text-3xl text-gradient md:text-4xl"
                    : i === lines.length - 1
                      ? "font-script text-2xl text-rose md:text-3xl"
                      : "text-base leading-relaxed text-foreground/85 md:text-lg"
                }
              >
                {l}
              </motion.p>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
