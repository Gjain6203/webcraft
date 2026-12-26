"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import type { Mesh } from "three";

function GeometricCore() {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.18;
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.25;
  });

  return (
    <Float speed={1.8} rotationIntensity={0.6} floatIntensity={0.8}>
      <mesh ref={meshRef} scale={1.85}>
        <icosahedronGeometry args={[1, 4]} />
        <MeshDistortMaterial
          color="#38bdf8"
          emissive="#0284c7"
          emissiveIntensity={0.35}
          roughness={0.2}
          metalness={0.8}
          distort={0.32}
          speed={1.8}
        />
      </mesh>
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

