import { motion } from "framer-motion";
import { Sparkles, Laugh, CloudRain, Heart } from "lucide-react";

const moments = [
  {
    icon: Sparkles,
    label: "when we first met",
    text: "i didn't know that day would change everything. one hello, and somehow you became home.",
  },
  {
    icon: Laugh,
    label: "our funniest memory",
    text: "we laughed until we couldn't breathe — i can't even remember the joke, but i'll never forget the feeling.",
  },
  {
    icon: CloudRain,
    label: "the toughest time",
    text: "when the world got loud, you were the quiet that held me together. i'll never forget that you stayed.",
  },
  {
    icon: Heart,
    label: "why you mean everything",
    text: "because some people are friends, and some people are forever. you, Vinu, are forever.",
  },
];

export function Journey() {
  return (
    <section className="relative px-6 py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mx-auto mb-16 max-w-3xl text-center"
      >
        <p className="font-script text-2xl text-rose">us, in chapters</p>
        <h2 className="text-gradient mt-2 text-4xl font-bold md:text-6xl">
          our journey
        </h2>
      </motion.div>

      <div className="relative mx-auto max-w-3xl">
        {/* Center line */}
        <div className="absolute left-6 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/60 via-accent to-primary/20 md:left-1/2 md:-translate-x-1/2" />

        <div className="space-y-16">
          {moments.map((m, i) => {
            const Icon = m.icon;
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: isLeft ? -50 : 50, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, type: "spring", damping: 18 }}
                className={`relative flex items-center gap-4 md:gap-8 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-6 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-sunset text-primary-foreground shadow-glow md:left-1/2">
                  <Icon className="h-5 w-5" />
                </div>

                {/* Spacer for desktop */}
                <div className="hidden md:block md:w-1/2" />

                {/* Card */}
                <motion.div
                  whileHover={{ y: -4, scale: 1.02 }}
                  transition={{ type: "spring", damping: 20 }}
                  className="ml-16 flex-1 rounded-2xl glass p-6 md:ml-0 md:w-1/2 md:p-8"
                >
                  <p className="font-script text-xl text-rose md:text-2xl">
                    {m.label}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-foreground/80 md:text-lg">
                    {m.text}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
