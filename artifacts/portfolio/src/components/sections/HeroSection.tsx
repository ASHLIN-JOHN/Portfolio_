import { useEffect, useRef, useState } from "react";
import Interactive3DCanvas from "@/components/Interactive3DCanvas";

const TITLES = [
  "AI & Data Science Student",
  "Python Developer",
  "Machine Learning Engineer",
  "Game Developer",
  "Graphic Designer",
];

interface HeroSectionProps {
  scrollProgress: number;
}

export default function HeroSection({ scrollProgress }: HeroSectionProps) {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const current = TITLES[titleIndex];
    if (!deleting && displayed.length < current.length) {
      timeoutRef.current = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
    } else if (!deleting && displayed.length === current.length) {
      timeoutRef.current = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && displayed.length > 0) {
      timeoutRef.current = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 28);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setTitleIndex((i) => (i + 1) % TITLES.length);
    }
    return () => clearTimeout(timeoutRef.current);
  }, [displayed, deleting, titleIndex]);

  const opacity = Math.max(0, 1 - scrollProgress * 2.5);

  return (
    <section
      className="relative h-screen flex items-center justify-center overflow-hidden"
      style={{ opacity }}
    >
      <div className="absolute inset-0 z-0 pointer-events-auto">
        <Interactive3DCanvas count={300} variant="stars" />
      </div>
      <div className="absolute inset-0 grid-bg opacity-15 z-0 pointer-events-none" />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pointer-events-none">
        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-4 mb-8 animate-fade-up">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-gray-500" />
          <span className="text-xs tracking-[0.35em] uppercase font-mono" style={{ color: "#aaaaaa" }}>
            Portfolio · 2025
          </span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-gray-500" />
        </div>

        {/* Name */}
        <h1 className="text-7xl md:text-9xl font-black tracking-tight leading-none mb-6 glow-white">
          <span className="text-white">Ashlin</span>
          <br />
          <span style={{ color: "#c0c0c0", textShadow: "0 0 30px rgba(255,255,255,0.25), 0 0 60px rgba(255,255,255,0.1)" }}>John J</span>
        </h1>

        {/* Typing subtitle */}
        <div className="h-12 flex items-center justify-center mb-10">
          <span className="text-xl md:text-2xl font-mono tracking-wide" style={{ color: "#b0b0b0", textShadow: "0 0 16px rgba(255,255,255,0.2)" }}>
            {displayed}
            <span className="animate-blink ml-0.5" style={{ color: "#cccccc" }}>|</span>
          </span>
        </div>

        {/* Skill tags */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
          {["AI Developer", "Python", "Game Dev", "Figma", "ML Engineer", "Graphic Design"].map((tag) => (
            <span
              key={tag}
              className="px-4 py-1.5 text-xs tracking-widest uppercase font-mono border border-gray-700 rounded-full backdrop-blur-sm"
              style={{ color: "#999999", transition: "all 0.3s" }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Scroll hint */}
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] tracking-[0.3em] uppercase font-mono" style={{ color: "#777777" }}>Scroll to explore</span>
          <div className="w-px h-14 bg-gradient-to-b from-gray-600 to-transparent" style={{ animation: "float-y 2s ease-in-out infinite" }} />
        </div>
      </div>

      {/* Corner brackets */}
      {["top-8 left-8 border-t border-l", "top-8 right-8 border-t border-r",
        "bottom-8 left-8 border-b border-l", "bottom-8 right-8 border-b border-r"].map((cls, i) => (
        <div key={i} className={`absolute ${cls} border-gray-700 w-8 h-8 z-10 pointer-events-none`} />
      ))}
    </section>
  );
}
