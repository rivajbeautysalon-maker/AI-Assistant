"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Float, Sphere, TorusKnot, Octahedron } from "@react-three/drei";
import * as THREE from "three";

function ParticleField() {
  const points = useRef<THREE.Points>(null!);
  const count = 600;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.02;
      points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.1;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#8b5cf6" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

function FloatingBlob({ position, color, speed = 1 }: { position: [number, number, number]; color: string; speed?: number }) {
  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1.5}>
      <Sphere args={[1, 64, 64]} position={position}>
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={0.5}
          speed={2}
          roughness={0}
          metalness={0.1}
          transparent
          opacity={0.85}
        />
      </Sphere>
    </Float>
  );
}

function FloatingGeometry() {
  const torusRef = useRef<THREE.Mesh>(null!);
  const octaRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (torusRef.current) {
      torusRef.current.rotation.x = state.clock.elapsedTime * 0.3;
      torusRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
    if (octaRef.current) {
      octaRef.current.rotation.x = state.clock.elapsedTime * -0.2;
      octaRef.current.rotation.z = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <>
      <Float speed={1.5} rotationIntensity={1} floatIntensity={2} position={[-3, 2, -2]}>
        <TorusKnot ref={torusRef} args={[0.4, 0.12, 128, 16]}>
          <meshStandardMaterial color="#a855f7" wireframe />
        </TorusKnot>
      </Float>
      <Float speed={2} rotationIntensity={1.2} floatIntensity={1.5} position={[3.5, -1.5, -1]}>
        <Octahedron ref={octaRef} args={[0.6]}>
          <meshStandardMaterial color="#6366f1" wireframe />
        </Octahedron>
      </Float>
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#8b5cf6" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#6366f1" />
        <FloatingBlob position={[2, 1, 0]} color="#7c3aed" speed={1.5} />
        <FloatingBlob position={[-2.5, -0.5, -1]} color="#4f46e5" speed={1} />
        <FloatingBlob position={[0, -2, -2]} color="#9333ea" speed={2} />
        <FloatingGeometry />
        <ParticleField />
      </Canvas>
    </div>
  );
}
