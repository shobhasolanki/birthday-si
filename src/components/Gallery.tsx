import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart, X } from "lucide-react";
import img1 from "@/assets/img1.jpeg";
import img2 from "@/assets/img2.jpeg";
import img3 from "@/assets/img3.jpeg";
import img4 from "@/assets/img4.jpeg";
import img5 from "@/assets/img5.jpeg";
import img6 from "@/assets/img6.jpeg";
import img7 from "@/assets/img7.jpeg";
import img8 from "@/assets/img8.jpeg";
import img9 from "@/assets/img9.jpeg";
import img10 from "@/assets/img10.jpeg";
import img11 from "@/assets/img11.jpeg";
import img12 from "@/assets/img12.jpeg";
import img13 from "@/assets/img13.jpeg";
import img14 from "@/assets/img14.jpeg";
import img15 from "@/assets/img15.jpeg";

const photos = [
  { src: img1, caption: "where it all started 💫" },
  { src: img2, caption: "we were so normal here 😂" },
  { src: img3, caption: "still laughing at nothing" },
  { src: img4, caption: "our little happy place ☕" },
  { src: img5, caption: "chaos but make it us 💕" },
  { src: img6, caption: "no idea what we were doing 😭" },
  { src: img7, caption: "but we were happy" },
  { src: img8, caption: "and that’s what mattered" },
  { src: img9, caption: "through everything…" },
  { src: img10, caption: "you stayed 🤍" },
  { src: img11, caption: "and made everything better" },
  { src: img12, caption: "my constant person 💖" },
  { src: img13, caption: "my safe place" },
  { src: img14, caption: "my favorite human" },
  { src: img15, caption: "Vinu & me forever 🫶" },
];

export function Gallery() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (paused || open !== null) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % photos.length);
    }, 4200);
    return () => clearInterval(id);
  }, [paused, open]);

  const go = (dir: -1 | 1) =>
    setIndex((i) => (i + dir + photos.length) % photos.length);

  return (
    <section className="relative px-6 pt-0 pb-24 md:pb-32">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mx-auto mb-14 max-w-3xl text-center"
      >
        <p className="font-script text-2xl text-rose">our little gallery</p>
        <h2 className="text-gradient mt-2 text-4xl font-bold md:text-6xl">
          frozen moments, forever ours
        </h2>
        <p className="mt-4 text-muted-foreground">
          swipe through our memories, Vinaya 💖
        </p>
      </motion.div>

      <div
        className="relative mx-auto max-w-5xl"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          if (Math.abs(dx) > 50) go(dx > 0 ? -1 : 1);
          touchStartX.current = null;
        }}
      >
        <div className="relative w-full h-[500px] md:h-[600px] overflow-hidden rounded-[2rem] glass glow-ring bg-gradient-to-br from-pink-100 to-purple-200 flex items-center justify-center shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.button
              key={index}
              onClick={() => setOpen(index)}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="group absolute inset-0 h-full w-full"
            >
              {/* Blurred background – fills gaps elegantly */}
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src={photos[index].src}
                  alt=""
                  className="h-full w-full object-cover scale-110 blur-2xl opacity-60"
                />
              </div>

              {/* Main image with object-contain */}
              <img
                src={photos[index].src}
                alt={photos[index].caption}
                className="relative z-10 max-h-full max-w-full object-contain transition-transform duration-[1200ms] ease-out group-hover:scale-105"
              />

              {/* Gradient overlay (sits below caption) */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/10 to-transparent" />
              
              {/* Caption - now properly above the image (z-20) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="absolute bottom-0 left-0 right-0 z-20 p-6 text-left md:p-10"
              >
                <Heart className="mb-2 h-5 w-5 fill-white text-white drop-shadow" />
                <p className="font-script text-2xl text-white drop-shadow md:text-4xl">
                  {photos[index].caption}
                </p>
              </motion.div>
            </motion.button>
          </AnimatePresence>

          {/* Navigation arrows */}
          <button
            onClick={() => go(-1)}
            aria-label="previous"
            className="absolute left-3 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full glass text-foreground transition-all duration-300 hover:scale-110 hover:bg-white/20 md:left-5"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="next"
            className="absolute right-3 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full glass text-foreground transition-all duration-300 hover:scale-110 hover:bg-white/20 md:right-5"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {photos.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`slide ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === index
                  ? "w-8 bg-gradient-sunset"
                  : "w-2 bg-foreground/20 hover:bg-foreground/40"
              }`}
            />
          ))}
        </div>

        {/* Thumbnails */}
        <div className="no-scrollbar mt-6 flex gap-3 overflow-x-auto pb-2">
          {photos.map((p, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`group relative h-20 w-20 shrink-0 overflow-hidden rounded-xl transition-all duration-300 md:h-24 md:w-24 ${
                i === index
                  ? "ring-2 ring-primary scale-105 shadow-lg"
                  : "opacity-70 hover:opacity-100 hover:shadow-md"
              }`}
            >
              <img
                src={p.src}
                alt={p.caption}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", damping: 20 }}
              className="relative max-h-[90vh] max-w-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={photos[open].src}
                alt={photos[open].caption}
                className="max-h-[80vh] rounded-2xl object-contain shadow-glow"
              />
              <p className="font-script mt-4 text-center text-2xl text-cream">
                {photos[open].caption}
              </p>
              <button
                onClick={() => setOpen(null)}
                className="absolute -top-4 -right-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-dreamy transition-transform hover:scale-110"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}