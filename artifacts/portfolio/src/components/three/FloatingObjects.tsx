import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function FloatingCube({ position, scale, speed, color }: {
  position: [number, number, number];
  scale: number;
  speed: number;
  color: string;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  const offset = Math.random() * Math.PI * 2;

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = clock.getElapsedTime() * speed + offset;
    mesh.current.rotation.x = t * 0.7;
    mesh.current.rotation.y = t * 0.5;
    mesh.current.position.y = position[1] + Math.sin(t) * 0.4;
  });

  return (
    <mesh ref={mesh} position={position} scale={scale}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color={color}
        wireframe
        transparent
        opacity={0.5}
      />
    </mesh>
  );
}

function FloatingTorus({ position, scale, speed }: {
  position: [number, number, number];
  scale: number;
  speed: number;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  const offset = Math.random() * Math.PI * 2;

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = clock.getElapsedTime() * speed + offset;
    mesh.current.rotation.x = t * 0.4;
    mesh.current.rotation.y = t * 0.6;
    mesh.current.position.y = position[1] + Math.sin(t * 0.8) * 0.5;
  });

  return (
    <mesh ref={mesh} position={position} scale={scale}>
      <torusGeometry args={[0.6, 0.15, 8, 20]} />
      <meshStandardMaterial
        color="#aaaaaa"
        wireframe
        transparent
        opacity={0.4}
      />
    </mesh>
  );
}

function FloatingOctahedron({ position, scale, speed }: {
  position: [number, number, number];
  scale: number;
  speed: number;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  const offset = Math.random() * Math.PI * 2;

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = clock.getElapsedTime() * speed + offset;
    mesh.current.rotation.x = t * 0.5;
    mesh.current.rotation.z = t * 0.3;
    mesh.current.position.y = position[1] + Math.cos(t * 0.6) * 0.6;
  });

  return (
    <mesh ref={mesh} position={position} scale={scale}>
      <octahedronGeometry args={[0.7]} />
      <meshStandardMaterial
        color="#888888"
        wireframe
        transparent
        opacity={0.45}
      />
    </mesh>
  );
}

function CircuitBoard({ position }: { position: [number, number, number] }) {
  const group = useRef<THREE.Group>(null);
  const offset = Math.random() * Math.PI * 2;

  useFrame(({ clock }) => {
    if (!group.current) return;
    const t = clock.getElapsedTime() * 0.3 + offset;
    group.current.rotation.y = t * 0.5;
    group.current.rotation.x = Math.sin(t * 0.4) * 0.3;
    group.current.position.y = position[1] + Math.sin(t * 0.7) * 0.4;
  });

  return (
    <group ref={group} position={position} scale={0.5}>
      {/* Board */}
      <mesh>
        <boxGeometry args={[2, 0.05, 1.5]} />
        <meshStandardMaterial color="#111" transparent opacity={0.8} />
      </mesh>
      {/* Chips */}
      {[
        [-0.5, 0.1, 0],
        [0.3, 0.1, 0.3],
        [0.3, 0.1, -0.3],
        [-0.3, 0.1, -0.5],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <boxGeometry args={[0.3, 0.08, 0.3]} />
          <meshStandardMaterial color="#222" />
        </mesh>
      ))}
      {/* Traces */}
      {[
        [-0.7, 0.04, 0],
        [0, 0.04, 0.5],
        [0.6, 0.04, -0.2],
      ].map((pos, i) => (
        <mesh key={`t${i}`} position={pos as [number, number, number]}>
          <boxGeometry args={[0.6, 0.02, 0.02]} />
          <meshStandardMaterial color="#444" emissive="#333" emissiveIntensity={0.5} />
        </mesh>
      ))}
    </group>
  );
}

export default function FloatingObjects() {
  return (
    <group>
      <FloatingCube position={[-6, 2, -5]} scale={0.4} speed={0.4} color="#555" />
      <FloatingCube position={[7, -1, -8]} scale={0.6} speed={0.3} color="#444" />
      <FloatingCube position={[-8, -3, -4]} scale={0.3} speed={0.5} color="#666" />
      <FloatingTorus position={[5, 3, -6]} scale={0.8} speed={0.35} />
      <FloatingTorus position={[-5, -2, -7]} scale={0.6} speed={0.45} />
      <FloatingOctahedron position={[3, -4, -5]} scale={0.5} speed={0.4} />
      <FloatingOctahedron position={[-7, 1, -9]} scale={0.7} speed={0.25} />
      <CircuitBoard position={[8, 2, -10]} />
      <CircuitBoard position={[-9, -1, -8]} />
    </group>
  );
}
