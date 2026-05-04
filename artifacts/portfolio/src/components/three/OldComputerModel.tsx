import { useLayoutEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, useGLTF } from "@react-three/drei";
import * as THREE from "three";

interface OldComputerModelProps {
  openProgress: number;
  pointer: { x: number; y: number };
}

export default function OldComputerModel({ openProgress, pointer }: OldComputerModelProps) {
  const group = useRef<THREE.Group>(null);
  const modelRef = useRef<THREE.Group>(null);
  const gltf = useGLTF("/old_computer.glb") as any;
  const [scale, setScale] = useState(1.7);

  useLayoutEffect(() => {
    if (!modelRef.current) return;

    const box = new THREE.Box3().setFromObject(modelRef.current);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const targetScale = 2.0 / Math.max(size.x, size.y, size.z);

    modelRef.current.position.set(-center.x, -center.y, -center.z);
    setScale(targetScale);
  }, [gltf]);

  useFrame(({ clock }) => {
    if (!group.current) return;

    const elapsed = clock.getElapsedTime();
    const targetY = Math.sin(elapsed * 0.4) * 0.05 - 0.02;
    const targetRotationY = -Math.PI / 2 + pointer.x * 0.35;
    const targetRotationX = -0.12 + THREE.MathUtils.clamp(pointer.y * 0.08, -0.08, 0.08);

    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetRotationY, 0.08);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetRotationX, 0.08);
    group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, targetY, 0.08);
  });

  return (
    <group ref={group} scale={scale} position={[0, 0, 0]} rotation={[0, 0, 0]}>
      <group ref={modelRef}>
        <primitive object={gltf.scene} />
      </group>

      {/* Monitor screen text */}
      <group position={[0, 0.45, 0.08]} rotation={[-0.12, Math.PI, 0]}>
        <mesh>
          <planeGeometry args={[1.1, 0.45]} />
          <meshStandardMaterial
            color="#02070b"
            emissive="#002233"
            emissiveIntensity={0.6}
            toneMapped={false}
          />
        </mesh>
        <Text
          color="#7fffd4"
          fontSize={0.08}
          maxWidth={1}
          lineHeight={1.2}
          textAlign="center"
          anchorX="center"
          anchorY="middle"
          position={[0, 0, 0.01]}
        >
          {"Hi, I am Ashlin John"}
        </Text>
      </group>
    </group>
  );
}

useGLTF.preload("/old_computer.glb");
