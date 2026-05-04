import { useEffect, useRef } from "react";

interface Point3D {
  x: number;
  y: number;
  z: number;
  baseX: number;
  baseY: number;
  baseZ: number;
  size: number;
  opacity: number;
  color: string;
}

interface Interactive3DCanvasProps {
  count?: number;
  variant?: "stars" | "circuit";
  starScale?: number;   // multiplier for star size (default 1)
  opacityScale?: number; // multiplier for opacity (default 1)
}

export default function Interactive3DCanvas({
  count = 320,
  variant = "stars",
  starScale = 1,
  opacityScale = 1,
}: Interactive3DCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = canvas.offsetWidth;
    let H = canvas.offsetHeight;
    canvas.width = W;
    canvas.height = H;

    // Camera state
    let rotX = 0.15;
    let rotY = 0;
    let targetRotX = 0.15;
    let targetRotY = 0;
    let camZ = 0;
    let targetCamZ = 0;

    // Drag state
    let isDragging = false;
    let lastMouseX = 0;
    let lastMouseY = 0;

    // STARS / points
    const SPREAD = 1000;
    const points: Point3D[] = Array.from({ length: count }, () => {
      const x = (Math.random() - 0.5) * SPREAD;
      const y = (Math.random() - 0.5) * SPREAD;
      const z = (Math.random() - 0.5) * SPREAD;
      return {
        x, y, z,
        baseX: x, baseY: y, baseZ: z,
        size: (Math.random() * 1.0 + 0.3) * starScale,
        opacity: (Math.random() * 0.4 + 0.2) * opacityScale,
        color: Math.random() > 0.85 ? "#88bbff" : Math.random() > 0.7 ? "#aaddff" : "#ffffff",
      };
    });

    // Connection lines (circuit variant uses more)
    const LINE_DIST = variant === "circuit" ? 80 : 55;

    // Perspective projection
    const FL = 600; // focal length
    function project(px: number, py: number, pz: number) {
      // Rotate around X
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
      const y1 = py * cosX - pz * sinX;
      const z1 = py * sinX + pz * cosX;

      // Rotate around Y
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const x2 = px * cosY + z1 * sinY;
      const z2 = -px * sinY + z1 * cosY;

      const depth = z2 + FL + 200;
      if (depth <= 0) return null;
      const scale = FL / depth;
      return {
        sx: x2 * scale + W / 2,
        sy: y1 * scale + H / 2,
        scale,
        depth,
      };
    }

    let rafId: number;
    function draw() {
      // Smooth lerp
      rotX += (targetRotX - rotX) * 0.06;
      rotY += (targetRotY - rotY) * 0.06;
      camZ += (targetCamZ - camZ) * 0.04;

      // Move points along Z (fly-through on scroll)
      const shift = camZ * 0.5;
      points.forEach((p) => {
        p.z = ((p.baseZ + shift) % SPREAD + SPREAD) % SPREAD - SPREAD / 2;
      });

      ctx.clearRect(0, 0, W, H);

      // Project all
      const projected = points.map((p) => ({
        p,
        proj: project(p.x, p.y, p.z),
      }));

      // Sort by depth (back to front)
      projected.sort((a, b) => {
        const da = a.proj ? a.proj.depth : 0;
        const db = b.proj ? b.proj.depth : 0;
        return db - da;
      });

      if (variant === "circuit") {
        // Draw connection lines
        ctx.lineWidth = 0.4;
        for (let i = 0; i < projected.length; i++) {
          const a = projected[i];
          if (!a.proj) continue;
          for (let j = i + 1; j < projected.length; j++) {
            const b = projected[j];
            if (!b.proj) continue;
            const dx = a.proj.sx - b.proj.sx;
            const dy = a.proj.sy - b.proj.sy;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < LINE_DIST) {
              const alpha = (1 - dist / LINE_DIST) * 0.35 * Math.min(a.proj.scale, b.proj.scale) * 2;
              ctx.beginPath();
              ctx.strokeStyle = `rgba(100,200,255,${alpha})`;
              ctx.moveTo(a.proj.sx, a.proj.sy);
              ctx.lineTo(b.proj.sx, b.proj.sy);
              ctx.stroke();
            }
          }
        }
      } else {
        // Stars: connect nearest with faint lines
        ctx.lineWidth = 0.3;
        for (let i = 0; i < Math.min(projected.length, 80); i++) {
          const a = projected[i];
          if (!a.proj) continue;
          for (let j = i + 1; j < Math.min(projected.length, 80); j++) {
            const b = projected[j];
            if (!b.proj) continue;
            const dx = a.proj.sx - b.proj.sx;
            const dy = a.proj.sy - b.proj.sy;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < LINE_DIST) {
              const alpha = (1 - dist / LINE_DIST) * 0.18;
              ctx.beginPath();
              ctx.strokeStyle = `rgba(200,220,255,${alpha})`;
              ctx.moveTo(a.proj.sx, a.proj.sy);
              ctx.lineTo(b.proj.sx, b.proj.sy);
              ctx.stroke();
            }
          }
        }
      }

      // Draw points
      projected.forEach(({ p, proj }) => {
        if (!proj) return;
        const { sx, sy, scale, depth } = proj;
        if (sx < -50 || sx > W + 50 || sy < -50 || sy > H + 50) return;

        const r = p.size * scale * 1.4;
        const a = Math.min(1, p.opacity * scale * 2.0);

        if (variant === "circuit") {
          // Square nodes
          ctx.fillStyle = `rgba(100,200,255,${a * 0.9})`;
          const s = Math.max(1, r * 1.1);
          ctx.fillRect(sx - s / 2, sy - s / 2, s, s);
          // glow
          if (r > 1.5) {
            ctx.beginPath();
            ctx.arc(sx, sy, r * 2.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(100,200,255,${a * 0.12})`;
            ctx.fill();
          }
        } else {
          // Star dot
          ctx.beginPath();
          ctx.arc(sx, sy, Math.max(0.4, r), 0, Math.PI * 2);
          ctx.fillStyle = `${p.color}${Math.round(a * 255).toString(16).padStart(2, "0")}`;
          ctx.fill();
          // Glow only for largest stars
          if (r > 0.9) {
            ctx.beginPath();
            ctx.arc(sx, sy, r * 2.5, 0, Math.PI * 2);
            const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, r * 2.5);
            grad.addColorStop(0, `rgba(200,230,255,${a * 0.15})`);
            grad.addColorStop(1, "rgba(200,230,255,0)");
            ctx.fillStyle = grad;
            ctx.fill();
          }
        }
      });

      rafId = requestAnimationFrame(draw);
    }

    // --- Scroll handler (fly through) ---
    function onScroll() {
      targetCamZ = window.scrollY * 0.8;
    }

    // --- Mouse drag handlers ---
    function onMouseDown(e: MouseEvent) {
      isDragging = true;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      canvas.style.cursor = "grabbing";
    }
    function onMouseMove(e: MouseEvent) {
      if (!isDragging) return;
      const dx = e.clientX - lastMouseX;
      const dy = e.clientY - lastMouseY;
      targetRotY += dx * 0.006;
      targetRotX += dy * 0.006;
      // Clamp pitch
      targetRotX = Math.max(-Math.PI / 2.2, Math.min(Math.PI / 2.2, targetRotX));
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    }
    function onMouseUp() {
      isDragging = false;
      canvas.style.cursor = "grab";
    }

    // Touch drag
    let lastTouchX = 0;
    let lastTouchY = 0;
    function onTouchStart(e: TouchEvent) {
      if (e.touches.length === 1) {
        lastTouchX = e.touches[0].clientX;
        lastTouchY = e.touches[0].clientY;
      }
    }
    function onTouchMove(e: TouchEvent) {
      if (e.touches.length === 1) {
        const dx = e.touches[0].clientX - lastTouchX;
        const dy = e.touches[0].clientY - lastTouchY;
        targetRotY += dx * 0.006;
        targetRotX += dy * 0.006;
        targetRotX = Math.max(-Math.PI / 2.2, Math.min(Math.PI / 2.2, targetRotX));
        lastTouchX = e.touches[0].clientX;
        lastTouchY = e.touches[0].clientY;
      }
    }

    // Resize
    function onResize() {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = W;
      canvas.height = H;
    }

    canvas.style.cursor = "grab";
    canvas.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    canvas.addEventListener("touchstart", onTouchStart, { passive: true });
    canvas.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      canvas.removeEventListener("touchstart", onTouchStart);
      canvas.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [count, variant]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ display: "block" }}
    />
  );
}
