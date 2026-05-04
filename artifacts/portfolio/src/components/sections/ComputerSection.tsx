import { useEffect, useRef, useState } from "react";
import Interactive3DCanvas from "@/components/Interactive3DCanvas";
import ComputerCanvas from "@/components/three/ComputerCanvas";

export default function ComputerSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [openProgress, setOpenProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const viewH = window.innerHeight;
      const progress = Math.max(0, Math.min(1, (viewH - rect.top) / (viewH * 0.8)));
      setOpenProgress(progress);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section ref={sectionRef} id="computer" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-auto">
        <Interactive3DCanvas count={180} variant="circuit" />
      </div>
      <div className="absolute inset-0 bg-black/60 z-0 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16 reveal">
          <span className="text-xs font-mono text-gray-600 tracking-widest uppercase">∞</span>
          <div className="h-px flex-1 max-w-12 bg-gray-800" />
          <span className="text-xs font-mono text-gray-500 tracking-widest uppercase">Inside the Machine</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* 3D computer asset */}
          <div className="h-96 reveal-left">
            <ComputerCanvas openProgress={openProgress} />
          </div>

          {/* Text content */}
          <div className="reveal-right space-y-8">
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Built to
              <br />
              <span className="text-gray-600">understand machines</span>
            </h2>
            <p className="text-gray-500 leading-relaxed text-lg">
              From low-level circuit simulation with{" "}
              <span className="text-white font-medium">ELabs</span> to high-level AI
              pipelines — a deep passion for understanding how things work from silicon up.
            </p>

            <div className="space-y-4">
              {[
                { label: "ELabs — Circuit Simulation AI", value: "Built & Deployed" },
                { label: "AI Message Classifier", value: "Production Ready" },
                { label: "Smart Attendance System", value: "Face Recognition" },
                { label: "Roblox Game Engine (Lua)", value: "Multiplayer PvP" },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between border-b border-gray-900 pb-3">
                  <span className="text-sm text-gray-400">{label}</span>
                  <span className="text-xs font-mono text-gray-600">{value}</span>
                </div>
              ))}
            </div>

            {/* Scroll-driven progress */}
            <div>
              <div className="flex justify-between text-xs font-mono text-gray-600 mb-2">
                <span>Circuit Reveal</span>
                <span>{Math.round(openProgress * 100)}%</span>
              </div>
              <div className="h-px bg-gray-900 relative overflow-hidden rounded-full">
                <div
                  className="absolute inset-y-0 left-0 transition-all duration-150"
                  style={{
                    width: `${openProgress * 100}%`,
                    background: "linear-gradient(90deg, #555, #ffffff)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
