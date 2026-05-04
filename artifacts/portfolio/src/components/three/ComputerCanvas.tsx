import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import ComputerModel from "./ComputerModel";
import ParticleField from "./ParticleField";

export default function ComputerCanvas({ openProgress }: { openProgress: number }) {
  return (
    <Canvas
      camera={{ position: [0, 2, 7], fov: 45 }}
      style={{ background: "transparent" }}
      gl={{ alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[3, 5, 3]} intensity={1} />
        <pointLight position={[-3, 2, 2]} intensity={0.5} color="#4488ff" />
        <pointLight position={[3, -2, 2]} intensity={0.3} color="#ff4444" />
        <Stars radius={50} depth={30} count={500} factor={2} saturation={0} fade speed={0.3} />
        <ParticleField count={200} />
        <ComputerModel scrollProgress={Math.min(openProgress * 1.5, 1)} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={1.5}
        />
      </Suspense>
    </Canvas>
  );
}
