"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { siteConfig } from "@/config/siteConfig";
import { useInView } from "@/hooks/useInView";

function GoldEmblemCoin() {
  const coinRef = useRef<THREE.Group>(null);
  const logoTex = useTexture(siteConfig.brand.logoFallback);
  logoTex.colorSpace = THREE.SRGBColorSpace;

  useFrame((state) => {
    if (!coinRef.current) return;
    const t = state.clock.elapsedTime;
    coinRef.current.rotation.y = t * 0.55;
    coinRef.current.rotation.x = Math.sin(t * 0.7) * 0.14;
  });

  return (
    <group ref={coinRef}>
      {/* Gold coin rim */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.45, 1.45, 0.14, 64]} />
        <meshStandardMaterial
          color="#D9B26F"
          metalness={0.85}
          roughness={0.22}
        />
      </mesh>

      {/* Outer gold bezel ring */}
      <mesh>
        <torusGeometry args={[1.46, 0.045, 16, 64]} />
        <meshStandardMaterial
          color="#F3DFB8"
          metalness={0.9}
          roughness={0.18}
        />
      </mesh>

      {/* Front circular logo face */}
      <mesh position={[0, 0, 0.075]}>
        <circleGeometry args={[1.36, 64]} />
        <meshStandardMaterial map={logoTex} metalness={0.25} roughness={0.35} />
      </mesh>

      {/* Back circular logo face */}
      <mesh position={[0, 0, -0.075]} rotation={[0, Math.PI, 0]}>
        <circleGeometry args={[1.36, 64]} />
        <meshStandardMaterial map={logoTex} metalness={0.25} roughness={0.35} />
      </mesh>
    </group>
  );
}

export default function BulkCoin3D() {
  const { ref, inView } = useInView<HTMLDivElement>("80px");
  return (
    <div ref={ref} className="h-40 w-40 sm:h-44 sm:w-44" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={inView ? "always" : "never"}
        camera={{ position: [0, 0, 4.2], fov: 42 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.35} />
        <directionalLight position={[4, 4, 5]} intensity={2.2} color="#FFF3D6" />
        <directionalLight position={[-4, -2, 3]} intensity={0.9} color="#D9B26F" />
        <GoldEmblemCoin />
      </Canvas>
    </div>
  );
}
