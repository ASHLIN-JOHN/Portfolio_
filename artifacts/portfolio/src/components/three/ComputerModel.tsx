import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

function CircuitTrace({ start, end, color = "#00ff88" }: {
  start: [number, number, number];
  end: [number, number, number];
  color?: string;
}) {
  const midX = (start[0] + end[0]) / 2;
  const length = Math.sqrt(
    Math.pow(end[0] - start[0], 2) +
    Math.pow(end[1] - start[1], 2) +
    Math.pow(end[2] - start[2], 2)
  );

  return (
    <mesh position={[midX, start[1], start[2]]}>
      <boxGeometry args={[length, 0.005, 0.005]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
    </mesh>
  );
}

function CPUChip({ position, label }: { position: [number, number, number]; label: string }) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const mat = mesh.current.material as THREE.MeshStandardMaterial;
    mat.emissiveIntensity = 0.3 + Math.sin(clock.getElapsedTime() * 3 + position[0]) * 0.2;
  });

  return (
    <group position={position}>
      <mesh ref={mesh}>
        <boxGeometry args={[0.25, 0.04, 0.25]} />
        <meshStandardMaterial color="#111" emissive="#2244ff" emissiveIntensity={0.3} />
      </mesh>
      {/* Pin rows */}
      {[-0.1, -0.05, 0, 0.05, 0.1].map((x, i) => (
        <mesh key={i} position={[x, -0.03, 0.14]}>
          <boxGeometry args={[0.01, 0.02, 0.02]} />
          <meshStandardMaterial color="#888" />
        </mesh>
      ))}
    </group>
  );
}

function Capacitor({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh>
        <cylinderGeometry args={[0.025, 0.025, 0.1, 8]} />
        <meshStandardMaterial color="#334" />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.01, 8]} />
        <meshStandardMaterial color="#222" />
      </mesh>
    </group>
  );
}

function Motherboard({ open }: { open: boolean }) {
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!glowRef.current || !open) return;
    const mat = glowRef.current.material as THREE.MeshStandardMaterial;
    mat.emissiveIntensity = open ? 0.05 + Math.sin(clock.getElapsedTime() * 2) * 0.03 : 0;
  });

  return (
    <group>
      {/* PCB board */}
      <mesh ref={glowRef}>
        <boxGeometry args={[1.2, 0.02, 0.8]} />
        <meshStandardMaterial
          color="#0a1a0a"
          emissive="#003300"
          emissiveIntensity={open ? 0.05 : 0}
        />
      </mesh>

      {/* Circuit traces - horizontal */}
      {open && (
        <>
          <CircuitTrace start={[-0.55, 0.015, -0.1]} end={[0.55, 0.015, -0.1]} color="#00ff88" />
          <CircuitTrace start={[-0.55, 0.015, 0]} end={[0.55, 0.015, 0]} color="#0088ff" />
          <CircuitTrace start={[-0.55, 0.015, 0.1]} end={[0.55, 0.015, 0.1]} color="#ff8800" />
          <CircuitTrace start={[-0.3, 0.015, -0.3]} end={[-0.3, 0.015, 0.3]} color="#00ff88" />
          <CircuitTrace start={[0.3, 0.015, -0.3]} end={[0.3, 0.015, 0.3]} color="#0088ff" />
          <CircuitTrace start={[0, 0.015, -0.35]} end={[0, 0.015, 0.35]} color="#ff88ff" />

          {/* CPU */}
          <CPUChip position={[0, 0.03, 0]} label="CPU" />

          {/* RAM sticks */}
          {[-0.2, -0.1, 0.1, 0.2].map((x, i) => (
            <group key={i} position={[x, 0.035, -0.3]}>
              <mesh>
                <boxGeometry args={[0.06, 0.06, 0.01]} />
                <meshStandardMaterial color="#111" emissive="#001133" emissiveIntensity={0.5} />
              </mesh>
            </group>
          ))}

          {/* Capacitors */}
          {[
            [0.4, 0.06, 0.2] as [number, number, number],
            [0.4, 0.06, 0] as [number, number, number],
            [0.4, 0.06, -0.2] as [number, number, number],
            [-0.4, 0.06, 0.2] as [number, number, number],
            [-0.4, 0.06, -0.2] as [number, number, number],
          ].map((pos, i) => (
            <Capacitor key={i} position={pos} />
          ))}

          {/* GPU slot */}
          <mesh position={[0, 0.025, 0.25]}>
            <boxGeometry args={[0.8, 0.02, 0.08]} />
            <meshStandardMaterial color="#1a1a2a" emissive="#111133" emissiveIntensity={0.4} />
          </mesh>
        </>
      )}
    </group>
  );
}

export default function ComputerModel({ scrollProgress }: { scrollProgress: number }) {
  const group = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);

  // Opening animation based on scroll
  const isOpen = scrollProgress > 0.05;
  const openAngle = Math.min(scrollProgress * 3, 1) * Math.PI * 0.75;

  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.rotation.y = clock.getElapsedTime() * 0.15;
    group.current.position.y = Math.sin(clock.getElapsedTime() * 0.5) * 0.08;

    if (lidRef.current) {
      lidRef.current.rotation.x = -openAngle;
    }
  });

  return (
    <group ref={group} scale={1.6}>
      {/* Case base */}
      <mesh position={[0, -0.15, 0]}>
        <boxGeometry args={[1.4, 0.3, 0.9]} />
        <meshStandardMaterial color="#111" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Case interior (visible when open) */}
      {isOpen && (
        <group position={[0, -0.02, 0]}>
          <Motherboard open={isOpen} />
        </group>
      )}

      {/* Case lid (top panel that opens) */}
      <group ref={lidRef} position={[0, 0, -0.45]}>
        <mesh position={[0, 0, 0.45]}>
          <boxGeometry args={[1.4, 0.05, 0.9]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Logo on lid */}
        <mesh position={[0, 0.025, 0.45]}>
          <boxGeometry args={[0.2, 0.005, 0.2]} />
          <meshStandardMaterial
            color="#333"
            emissive="#ffffff"
            emissiveIntensity={0.1}
          />
        </mesh>
      </group>

      {/* Side panel */}
      <mesh position={[0.73, -0.05, 0]}>
        <boxGeometry args={[0.06, 0.4, 0.9]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Front panel */}
      <mesh position={[0, -0.05, 0.47]}>
        <boxGeometry args={[1.4, 0.4, 0.06]} />
        <meshStandardMaterial color="#141414" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* USB ports on front */}
      {[-0.3, -0.1, 0.1].map((x, i) => (
        <mesh key={i} position={[x, -0.05, 0.5]}>
          <boxGeometry args={[0.1, 0.04, 0.01]} />
          <meshStandardMaterial color="#222" />
        </mesh>
      ))}

      {/* LED strip */}
      <mesh position={[0, 0.08, 0.47]}>
        <boxGeometry args={[0.8, 0.01, 0.01]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#ffffff"
          emissiveIntensity={isOpen ? 1.5 : 0.3}
        />
      </mesh>

      {/* Fan grill on side */}
      <mesh position={[0.74, 0.0, 0.1]}>
        <circleGeometry args={[0.1, 16]} />
        <meshStandardMaterial color="#1a1a1a" wireframe />
      </mesh>
    </group>
  );
}
