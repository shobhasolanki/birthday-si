import { motion } from "framer-motion";

export function TransitionText({
  text,
  emoji,
}: {
  text: string;
  emoji?: string;
}) {
  return (
    <section className="relative flex items-center justify-center px-6 py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="text-center"
      >
        <p className="font-script text-3xl text-rose md:text-5xl">
          {text} {emoji}
        </p>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 1 }}
          className="mx-auto mt-6 h-[1px] w-32 origin-left bg-gradient-to-r from-transparent via-primary to-transparent"
        />
      </motion.div>
    </section>
  );
}
