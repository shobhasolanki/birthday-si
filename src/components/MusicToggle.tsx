import { useEffect, useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";
import { motion } from "framer-motion";

// Soft emotional piano loop (royalty-free)
const TRACK_URL =
  "https://cdn.pixabay.com/audio/2024/02/14/audio_d62cf36cf2.mp3";

export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio(TRACK_URL);
    audio.loop = true;
    audio.volume = 0.25;
    audioRef.current = audio;

    // Try autoplay
    audio
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  return (
    <motion.button
      onClick={toggle}
      whileHover={{ scale: 1.1, rotate: 8 }}
      whileTap={{ scale: 0.95 }}
      aria-label={playing ? "Pause music" : "Play music"}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-sunset text-primary-foreground shadow-dreamy backdrop-blur-sm"
    >
      {playing ? (
        <Music className={`h-6 w-6 ${playing ? "animate-pulse-glow" : ""}`} />
      ) : (
        <VolumeX className="h-6 w-6" />
      )}
    </motion.button>
  );
}
