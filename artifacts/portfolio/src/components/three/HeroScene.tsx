import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Stars } from "@react-three/drei";
import ParticleField from "./ParticleField";
import FloatingObjects from "./FloatingObjects";
import ComputerModel from "./ComputerModel";

interface HeroSceneProps {
  scrollProgress: number;
}

export default function HeroScene({ scrollProgress }: HeroSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 55 }}
      style={{ background: "transparent" }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} color="#ffffff" />
        <pointLight position={[-5, 3, -3]} intensity={0.5} color="#8888ff" />
        <pointLight position={[5, -3, 3]} intensity={0.3} color="#ff8844" />

        <Stars radius={80} depth={60} count={2000} factor={3} saturation={0} fade speed={0.5} />

        <ParticleField count={600} />
        <FloatingObjects />

        <ComputerModel scrollProgress={scrollProgress} />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
          maxPolarAngle={Math.PI / 1.8}
          minPolarAngle={Math.PI / 3}
        />
      </Suspense>
    </Canvas>
  );
}
