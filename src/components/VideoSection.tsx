import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

import v1 from "@/assets/v1.mp4";
import v2 from "@/assets/v2.mp4";
import v3 from "@/assets/v3.mp4";
import v4 from "@/assets/v4.mp4";
import v5 from "@/assets/v5.mp4";
import v6 from "@/assets/v6.mp4";

const reels = [
  { src: v1, caption: "this is where it all felt real 💫" },
  { src: v2, caption: "your laugh = my favorite sound" },
  { src: v3, caption: "chaos, but with you 🤍" },
  { src: v4, caption: "every moment felt right" },
  { src: v5, caption: "you made everything better" },
  { src: v6, caption: "my Vinu, always 💕" },
];


export function VideoSection() {
  const stripRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: -1 | 1) => {
    const el = stripRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <section className="relative px-6 py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mx-auto mb-12 max-w-3xl text-center"
      >
        <p className="font-script text-2xl text-rose">a moving memory</p>
        <h2 className="text-gradient mt-2 text-4xl font-bold md:text-6xl">
          press play, Vinu 🎥💕
        </h2>
        <p className="mt-4 text-muted-foreground">
          tiny reels, big feelings — swipe through them
        </p>
      </motion.div>

      <div className="relative mx-auto max-w-6xl">
        <button
          onClick={() => scroll(-1)}
          aria-label="scroll left"
          className="absolute -left-2 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full glass md:flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={() => scroll(1)}
          aria-label="scroll right"
          className="absolute -right-2 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full glass md:flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div
          ref={stripRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 pb-4"
        >
          {reels.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.8, type: "spring", damping: 18 }}
              whileHover={{ y: -6 }}
              className="relative w-[78%] shrink-0 snap-center sm:w-[55%] md:w-[40%] lg:w-[32%]"
            >
              <div className="relative aspect-[9/16] overflow-hidden rounded-3xl bg-gradient-dream p-[2px] shadow-dreamy">
                <div className="relative h-full w-full overflow-hidden rounded-3xl bg-foreground">
                  <video
  playsInline
  loop
  onMouseEnter={(e) => e.currentTarget.play()}
  onMouseLeave={(e) => {
    e.currentTarget.pause();
    e.currentTarget.currentTime = 0;
  }}
  onClick={(e) => {
    e.currentTarget.muted = false;
    e.currentTarget.play();
  }}
  muted
  className="h-full w-full object-contain bg-black rounded-3xl cursor-pointer"
>
  <source src={r.src} type="video/mp4" />
</video>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/85 to-transparent p-4">
                    <p className="font-script text-lg text-white drop-shadow md:text-xl">
                      {r.caption}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Play className="h-3 w-3 fill-current" />
          <span>made with the softest love</span>
        </div>
      </div>
    </section>
  );
}
