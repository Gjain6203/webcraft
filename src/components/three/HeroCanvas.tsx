"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import type { Mesh } from "three";

function GeometricCore() {
  const meshRef = useRef<Mesh>(null);
  const ringRef = useRef<Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.2;
      meshRef.current.rotation.y = t * 0.28;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.35;
      ringRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.5) * 0.15;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.5} floatIntensity={0.7}>
      <group>
        <mesh ref={meshRef} scale={1.35}>
          <icosahedronGeometry args={[1, 1]} />
          <MeshDistortMaterial
            color="#0ea5e9"
            emissive="#0284c7"
            emissiveIntensity={0.45}
            roughness={0.15}
            metalness={0.85}
            wireframe
            distort={0.2}
            speed={1.5}
          />
        </mesh>
        <mesh ref={ringRef} scale={1.85}>
          <torusGeometry args={[1, 0.035, 16, 100]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={0.7}
            roughness={0.2}
            metalness={0.9}
          />
        </mesh>
      </group>
    </Float>
  );
}

function StaticWebGLFallback() {
  return (
    <div
      className="flex h-full w-full items-center justify-center rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900 via-slate-950 to-sky-950/40 p-8"
      aria-label="Interactive 3D visual fallback"
    >
      <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-sky-500/30 bg-sky-500/10 shadow-[0_0_60px_rgba(56,189,248,0.2)]">
        <div className="h-28 w-28 rotate-12 rounded-2xl border border-indigo-400/40 bg-gradient-to-br from-sky-400/30 to-indigo-500/30 backdrop-blur-sm" />
      </div>
    </div>
  );
}

export default function HeroCanvas() {
  const [webglSupported] = useState(() => {
    if (typeof document === "undefined") return true;
    try {
      const canvas = document.createElement("canvas");
      return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
    } catch {
      return false;
    }
  });

  if (!webglSupported) {
    return <StaticWebGLFallback />;
  }

  return (
    <div className="h-full w-full overflow-hidden rounded-2xl border border-slate-800/70 bg-slate-950/60">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 4, 4]} intensity={1.6} color="#e0f2fe" />
        <pointLight position={[-4, -3, -2]} intensity={1.2} color="#818cf8" />
        <GeometricCore />
      </Canvas>
    </div>
  );
}

