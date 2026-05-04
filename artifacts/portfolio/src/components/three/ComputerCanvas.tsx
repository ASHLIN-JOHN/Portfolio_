import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import OldComputerModel from "./OldComputerModel";
import ParticleField from "./ParticleField";

export default function ComputerCanvas({ openProgress }: { openProgress: number }) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 2;
      const y = (event.clientY / window.innerHeight - 0.5) * 2;
      setPointer({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 1.1, 3], fov: 45 }}
      style={{ background: "transparent" }}
      gl={{ alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.55} />
        <directionalLight position={[2, 3, 2]} intensity={1} />
        <pointLight position={[-2, 1.5, 1]} intensity={0.65} color="#4488ff" />
        <pointLight position={[2, -1, 1]} intensity={0.4} color="#ff4444" />
        <Stars radius={40} depth={20} count={300} factor={2} saturation={0} fade speed={0.15} />
        <ParticleField count={120} />
        <OldComputerModel
          openProgress={Math.min(openProgress * 1.5, 1)}
          pointer={pointer}
        />
      </Suspense>
    </Canvas>
  );
}
