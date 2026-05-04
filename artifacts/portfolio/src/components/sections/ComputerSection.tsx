import { useEffect, useRef, useState } from "react";
import Interactive3DCanvas from "@/components/Interactive3DCanvas";

function AnimatedComputer({ openProgress }: { openProgress: number }) {
  return (
    <div className="h-full flex items-center justify-center">
      <div style={{ perspective: "700px" }}>
        <div style={{ transform: "perspective(700px) rotateY(-20deg) rotateX(5deg)", animation: "float-y 4s ease-in-out infinite" }}>
          {/* Main computer case */}
          <div className="relative w-72 h-52 border border-gray-700 bg-zinc-950 rounded-xl shadow-2xl overflow-hidden">

            {/* Interior — revealed as openProgress increases */}
            <div
              className="absolute inset-0 transition-opacity duration-700"
              style={{ opacity: openProgress }}
            >
              {/* PCB green tint */}
              <div className="absolute inset-2 border border-green-900/20 rounded-lg bg-zinc-950/90">

                {/* Horizontal circuit traces */}
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="absolute h-px"
                    style={{
                      top: `${10 + i * 14}%`,
                      left: "5%",
                      right: "5%",
                      background: i % 3 === 0
                        ? "rgba(0,255,120,0.35)"
                        : i % 3 === 1
                        ? "rgba(0,120,255,0.3)"
                        : "rgba(255,160,0,0.25)",
                      animation: `draw-line ${0.9 + i * 0.25}s ease-out ${i * 0.4}s infinite`,
                    }}
                  />
                ))}

                {/* Vertical circuit traces */}
                {[20, 50, 80].map((l, i) => (
                  <div
                    key={`v${i}`}
                    className="absolute w-px"
                    style={{
                      left: `${l}%`, top: "5%", bottom: "5%",
                      background: "rgba(0,200,255,0.2)",
                      animation: `draw-line ${1.2 + i * 0.3}s ease-out ${i * 0.5}s infinite`,
                    }}
                  />
                ))}

                {/* CPU — center chip */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 border border-blue-600/40 bg-blue-950/30 flex items-center justify-center"
                  style={{ boxShadow: "0 0 20px rgba(59,130,246,0.15)" }}>
                  <div className="w-6 h-6 border border-blue-500/40 bg-blue-900/30 flex items-center justify-center">
                    <div className="w-2 h-2 bg-blue-400/50 rounded-sm" />
                  </div>
                  {/* CPU pins */}
                  {[-2, -1, 0, 1, 2].map(n => (
                    <div key={n} className="absolute w-px h-2 bg-gray-600"
                      style={{ top: "100%", left: `${50 + n * 15}%` }} />
                  ))}
                </div>

                {/* RAM sticks */}
                {[-25, -10, 5, 20].map((dx, i) => (
                  <div key={`ram${i}`} className="absolute border border-blue-900/30 bg-gray-900/60"
                    style={{ width: "6px", height: "32px", top: "8%", left: `calc(50% + ${dx}px)` }}>
                    <div className="w-full h-1 bg-blue-800/30 mt-1" />
                  </div>
                ))}

                {/* Capacitors */}
                {[[78, 20], [82, 32], [78, 44], [82, 56], [78, 68]].map(([l, t], i) => (
                  <div key={`cap${i}`} className="absolute w-3 h-5 bg-gray-800 border border-gray-700 rounded-t-sm"
                    style={{ left: `${l}%`, top: `${t}%` }} />
                ))}

                {/* Heatsink on CPU */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mt-10 w-10 h-2 bg-gray-700"
                  style={{ marginTop: "30px" }}>
                  {[0,1,2,3,4].map(i => (
                    <div key={i} className="absolute w-px h-4 bg-gray-600" style={{ left: `${i * 25}%`, bottom: 0 }} />
                  ))}
                </div>

                {/* Glowing LEDs */}
                {[[8, 8], [90, 8], [8, 85], [90, 85]].map(([l, t], i) => (
                  <div key={`led${i}`} className="absolute w-1.5 h-1.5 rounded-full"
                    style={{
                      left: `${l}%`, top: `${t}%`,
                      background: i % 2 === 0 ? "rgba(74,222,128,0.8)" : "rgba(96,165,250,0.8)",
                      boxShadow: i % 2 === 0 ? "0 0 8px rgba(74,222,128,0.6)" : "0 0 8px rgba(96,165,250,0.6)",
                      animation: `pulse-dot ${1.2 + i * 0.4}s ease-in-out ${i * 0.5}s infinite`,
                      opacity: openProgress,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Case lid — opens with scroll */}
            <div
              className="absolute top-0 left-0 right-0 h-2 bg-gray-800 border-b border-gray-700/50 rounded-t-xl origin-top transition-transform duration-500"
              style={{
                transform: `perspective(400px) rotateX(${openProgress * -80}deg)`,
                transformOrigin: "top center",
                background: `linear-gradient(180deg, #333 0%, #1a1a1a 100%)`,
              }}
            />

            {/* Front I/O panel */}
            <div className="absolute bottom-0 left-0 right-0 h-8 border-t border-gray-800/50 flex items-center px-4 gap-2 bg-zinc-900/80">
              {[0, 1, 2].map(i => (
                <div key={i} className="w-4 h-2 bg-gray-800 rounded-sm border border-gray-700" />
              ))}
              <div className="ml-auto flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-gray-800" />
                <div className="w-2 h-2 rounded-full bg-blue-500/60"
                  style={{ animation: "pulse-dot 2.5s ease-in-out infinite", boxShadow: "0 0 6px rgba(96,165,250,0.4)" }} />
              </div>
            </div>

            {/* Side vents */}
            <div className="absolute right-0 top-3 bottom-8 w-1.5 flex flex-col gap-0.5 pr-0.5">
              {[0,1,2,3,4,5,6].map(i => (
                <div key={i} className="flex-1 bg-gray-800/70 rounded-l" />
              ))}
            </div>

            {/* Top status LED strip */}
            <div
              className="absolute top-2 left-8 right-8 h-px"
              style={{
                background: openProgress > 0.3
                  ? `linear-gradient(90deg, transparent, rgba(74,222,128,${openProgress * 0.6}), transparent)`
                  : "transparent",
                boxShadow: openProgress > 0.3 ? `0 0 8px rgba(74,222,128,${openProgress * 0.4})` : "none",
                transition: "all 0.5s ease",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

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
          {/* Animated computer */}
          <div className="h-96 reveal-left">
            <AnimatedComputer openProgress={openProgress} />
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
