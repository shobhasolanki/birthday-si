import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { Gallery } from "@/components/Gallery";
import { VideoSection } from "@/components/VideoSection";
import { Journey } from "@/components/Journey";
import { Message } from "@/components/Message";
import { Finale } from "@/components/Finale";
import { TransitionText } from "@/components/TransitionText";
import { SurprisePopup } from "@/components/SurprisePopup";
import { FloatingHearts } from "@/components/FloatingHearts";
import { MusicToggle } from "@/components/MusicToggle";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Happy Birthday Vinaya 💖 | A Letter for Vinu" },
      {
        name: "description",
        content:
          "A cinematic, dreamy birthday surprise for my favorite human, Vinaya — memories, music, reels and a love letter, all in one place.",
      },
      { property: "og:title", content: "Happy Birthday Vinaya 💖" },
      {
        property: "og:description",
        content: "A heartfelt cinematic birthday surprise made with love, just for Vinu.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Dancing+Script:wght@500;600;700&family=Quicksand:wght@400;500;600&display=swap",
      },
    ],
  }),
});

function Index() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <FloatingHearts count={22} />
      <div className="relative z-10">
        <Hero />
        <TransitionText text="From strangers… to everything" emoji="✨" />
        <Gallery />
        <TransitionText text="You stayed" emoji="🤍" />
        <VideoSection />
        <TransitionText text="Some bonds are forever" emoji="💞" />
        <Journey />
        <TransitionText text="You became my home" emoji="🏠💖" />
        <Message />
        <Finale />
        <footer className="px-6 pb-16 pt-8 text-center">
          <p className="font-script text-2xl text-rose">
            made with all my heart, for you 💖
          </p>
        </footer>
      </div>
      <MusicToggle />
      <SurprisePopup />
    </main>
  );
}
