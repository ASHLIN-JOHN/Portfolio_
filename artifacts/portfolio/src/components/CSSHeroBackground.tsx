import { useEffect, useRef } from "react";

function FloatingShape({
  className,
  style,
}: {
  className: string;
  style?: React.CSSProperties;
}) {
  return <div className={className} style={style} />;
}

export default function CSSHeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let particles: { x: number; y: number; vx: number; vy: number; r: number; a: number }[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Create particles
    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.5 + 0.5,
        a: Math.random() * 0.5 + 0.1,
      });
    }

    const draw = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(255,255,255,${(1 - dist / 100) * 0.06})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${p.a})`;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
      });

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Floating wireframe shapes via CSS */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large rotating cube wireframe */}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute border border-white/5 rounded-sm"
            style={{
              width: `${80 + i * 40}px`,
              height: `${80 + i * 40}px`,
              top: `${10 + i * 12}%`,
              left: `${5 + i * 8}%`,
              animation: `rotate-slow ${8 + i * 2}s linear infinite`,
              animationDelay: `${i * -2}s`,
              transform: `rotate(${i * 15}deg)`,
            }}
          />
        ))}
        {/* Right side shapes */}
        {[...Array(4)].map((_, i) => (
          <div
            key={`r${i}`}
            className="absolute border border-white/4 rounded-full"
            style={{
              width: `${60 + i * 50}px`,
              height: `${60 + i * 50}px`,
              top: `${20 + i * 15}%`,
              right: `${5 + i * 7}%`,
              animation: `rotate-slow ${10 + i * 3}s linear infinite reverse`,
              animationDelay: `${i * -3}s`,
            }}
          />
        ))}
      </div>

      {/* Computer CSS illustration */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{ animation: "float-y 4s ease-in-out infinite" }}
      >
        {/* Monitor */}
        <div className="relative">
          <div className="w-48 h-32 border border-gray-700 bg-gray-950/80 rounded-lg flex items-center justify-center">
            {/* Screen content */}
            <div className="w-40 h-24 bg-black rounded relative overflow-hidden">
              {/* Circuit lines */}
              <div className="absolute inset-0 opacity-60">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute bg-green-500/30 h-px"
                    style={{
                      top: `${15 + i * 12}%`,
                      left: `${Math.random() * 20}%`,
                      right: `${Math.random() * 20}%`,
                      animation: `draw-line ${1 + i * 0.3}s ease-out infinite`,
                      animationDelay: `${i * 0.4}s`,
                    }}
                  />
                ))}
                {/* Dots */}
                {[...Array(8)].map((_, i) => (
                  <div
                    key={`d${i}`}
                    className="absolute w-1 h-1 rounded-full bg-green-400/60"
                    style={{
                      top: `${10 + Math.random() * 80}%`,
                      left: `${10 + Math.random() * 80}%`,
                      animation: `pulse-dot ${1 + Math.random()}s ease-in-out infinite`,
                      animationDelay: `${Math.random() * 2}s`,
                    }}
                  />
                ))}
              </div>
              {/* Center chip */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 border border-blue-500/40 bg-blue-950/30" />
            </div>
          </div>
          {/* Stand */}
          <div className="w-10 h-4 bg-gray-800 mx-auto rounded-b" />
          <div className="w-20 h-1 bg-gray-700 mx-auto rounded" />
        </div>
      </div>

      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 20%, rgba(0,0,0,0.6) 100%)",
        }}
      />
    </div>
  );
}
