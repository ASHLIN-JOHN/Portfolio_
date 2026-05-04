import ParticleCanvas from "./ParticleCanvas";

export default function CSS3DHero() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Particle canvas */}
      <ParticleCanvas />

      {/* 3D rotating shapes */}
      <div className="absolute inset-0 pointer-events-none" style={{ perspective: "600px" }}>
        {/* Floating wireframe cubes */}
        {[
          { size: 80, top: "12%", left: "8%", dur: 12, delay: 0, color: "rgba(255,255,255,0.07)" },
          { size: 55, top: "20%", right: "12%", dur: 9, delay: -3, color: "rgba(255,255,255,0.05)" },
          { size: 100, bottom: "20%", left: "15%", dur: 15, delay: -6, color: "rgba(255,255,255,0.04)" },
          { size: 65, bottom: "25%", right: "8%", dur: 11, delay: -2, color: "rgba(255,255,255,0.06)" },
          { size: 40, top: "40%", left: "5%", dur: 8, delay: -4, color: "rgba(255,255,255,0.05)" },
          { size: 50, top: "60%", right: "20%", dur: 13, delay: -1, color: "rgba(255,255,255,0.04)" },
        ].map((cube, i) => (
          <div
            key={i}
            className="absolute border"
            style={{
              width: `${cube.size}px`,
              height: `${cube.size}px`,
              top: (cube as any).top,
              left: (cube as any).left,
              right: (cube as any).right,
              bottom: (cube as any).bottom,
              borderColor: cube.color,
              animation: `rotate-slow ${cube.dur}s linear infinite`,
              animationDelay: `${cube.delay}s`,
            }}
          />
        ))}

        {/* Circles */}
        {[
          { size: 120, top: "5%", right: "20%", dur: 18, delay: 0 },
          { size: 80, bottom: "10%", left: "25%", dur: 22, delay: -8 },
          { size: 60, top: "50%", right: "5%", dur: 14, delay: -3 },
        ].map((circle, i) => (
          <div
            key={`c${i}`}
            className="absolute rounded-full border"
            style={{
              width: `${circle.size}px`,
              height: `${circle.size}px`,
              top: (circle as any).top,
              right: (circle as any).right,
              bottom: (circle as any).bottom,
              left: (circle as any).left,
              borderColor: "rgba(255,255,255,0.05)",
              animation: `rotate-slow ${circle.dur}s linear infinite reverse`,
              animationDelay: `${circle.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Central 3D computer illustration */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{ animation: "float-y 5s ease-in-out infinite" }}
      >
        <div style={{ transform: "perspective(400px) rotateY(-15deg) rotateX(8deg)" }}>
          {/* Computer case */}
          <div className="relative w-52 h-36 border border-gray-700/60 bg-black/70 rounded-lg shadow-2xl backdrop-blur-sm">
            {/* Screen area */}
            <div className="absolute inset-2 bg-black rounded overflow-hidden border border-gray-800/50">
              {/* Animated circuit traces */}
              <div className="absolute inset-0">
                {[0,1,2,3,4,5].map(i => (
                  <div key={i} className="absolute h-px bg-gradient-to-r from-transparent via-green-500/40 to-transparent"
                    style={{
                      top: `${12 + i * 14}%`, left: "5%", right: "5%",
                      animation: `draw-line ${1.2 + i * 0.3}s ease-in-out ${i * 0.5}s infinite`,
                    }}
                  />
                ))}
                {[0,1,2].map(i => (
                  <div key={`v${i}`} className="absolute w-px bg-gradient-to-b from-transparent via-blue-500/30 to-transparent"
                    style={{
                      left: `${20 + i * 30}%`, top: "5%", bottom: "5%",
                      animation: `draw-line ${1.5 + i * 0.4}s ease-in-out ${i * 0.7}s infinite`,
                    }}
                  />
                ))}
                {/* CPU block */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 border border-blue-500/30 bg-blue-950/20 flex items-center justify-center">
                  <div className="w-4 h-4 border border-blue-400/30 bg-blue-900/20" />
                </div>
                {/* Glowing dots */}
                {[[15,20],[80,30],[70,75],[25,70],[50,15]].map(([l,t],i)=>(
                  <div key={`dot${i}`} className="absolute w-1 h-1 rounded-full bg-green-400/60"
                    style={{ left: `${l}%`, top: `${t}%`, animation: `pulse-dot ${1+i*0.3}s ease-in-out ${i*0.4}s infinite` }}
                  />
                ))}
              </div>
            </div>
            {/* Front bezel */}
            <div className="absolute bottom-0 left-0 right-0 h-6 flex items-center px-3 gap-1.5">
              <div className="w-3 h-1 bg-gray-800 rounded-sm" />
              <div className="w-3 h-1 bg-gray-800 rounded-sm" />
              <div className="w-2 h-2 rounded-full bg-gray-800 ml-auto" style={{ animation: "pulse-dot 2s ease-in-out infinite" }} />
            </div>
            {/* Side vent */}
            <div className="absolute right-0 top-4 bottom-6 w-1 flex flex-col gap-0.5 pr-0.5">
              {[0,1,2,3,4].map(i=>(
                <div key={i} className="flex-1 bg-gray-800/60 rounded-l" />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Radial vignette */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(0,0,0,0.7) 100%)" }}
      />
    </div>
  );
}
