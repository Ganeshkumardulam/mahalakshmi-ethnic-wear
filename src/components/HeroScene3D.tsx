"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface PointerRef {
  x: number;
  y: number;
}

/**
 * Translucent shader-driven silk fabric ribbon reacting softly to mouse movement.
 */
function FlowingSilkPlane({ pointer, lite }: { pointer: React.MutableRefObject<PointerRef>; lite: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uWine: { value: new THREE.Color("#4A1028") },
      uGold: { value: new THREE.Color("#F3DFB8") },
    }),
    []
  );

  useFrame((state, delta) => {
    uniforms.uTime.value += delta * 0.55;
    uniforms.uMouse.value.x = THREE.MathUtils.lerp(
      uniforms.uMouse.value.x,
      pointer.current.x,
      0.04
    );
    uniforms.uMouse.value.y = THREE.MathUtils.lerp(
      uniforms.uMouse.value.y,
      pointer.current.y,
      0.04
    );

    if (meshRef.current) {
      meshRef.current.rotation.z =
        -0.14 + Math.sin(state.clock.elapsedTime * 0.15) * 0.03;
    }
  });

  const vertexShader = `
    uniform float uTime;
    uniform vec2 uMouse;
    varying vec2 vUv;
    varying float vElevation;

    void main() {
      vUv = uv;
      vec3 pos = position;

      float wave1 = sin(pos.x * 1.15 + uTime * 0.9 + uMouse.x * 1.4) * 0.28;
      float wave2 = cos(pos.y * 1.45 - uTime * 0.7 + uMouse.y * 1.1) * 0.22;
      float ripple = sin((pos.x + pos.y) * 2.1 + uTime * 1.2) * 0.10;

      float elevation = wave1 + wave2 + ripple;
      pos.z += elevation;
      vElevation = elevation;

      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `;

  const fragmentShader = `
    uniform vec3 uWine;
    uniform vec3 uGold;
    varying vec2 vUv;
    varying float vElevation;

    void main() {
      // Soft edge fade so silk melts seamlessly into the hero cinema backdrop
      float edgeX = smoothstep(0.0, 0.24, vUv.x) * (1.0 - smoothstep(0.76, 1.0, vUv.x));
      float edgeY = smoothstep(0.0, 0.24, vUv.y) * (1.0 - smoothstep(0.76, 1.0, vUv.y));
      float mask = edgeX * edgeY;

      // Iridescent gold highlights along silk crests
      float sheen = smoothstep(-0.15, 0.42, vElevation);
      vec3 color = mix(uWine, uGold, sheen * 0.58);

      // Fine woven thread shimmer lines
      float thread = sin(vUv.x * 95.0 + vElevation * 8.0) * 0.5 + 0.5;
      color += uGold * pow(thread, 10.0) * 0.18 * sheen;

      float alpha = mask * (0.06 + sheen * 0.16);
      gl_FragColor = vec4(color, alpha);
    }
  `;

  return (
    <mesh ref={meshRef} position={[0.4, -0.2, -1.6]} rotation={[-0.35, 0.1, -0.14]}>
      <planeGeometry args={lite ? [12, 7.5, 30, 20] : [12, 7.5, 56, 36]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

/**
 * Floating golden zari dust particles drifting softly through the frame.
 */
function GoldenZariParticles({
  pointer,
  lite,
}: {
  pointer: React.MutableRefObject<PointerRef>;
  lite: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const count = lite ? 55 : 110;

  const { positions, phases } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const ph = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 11;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 3.5;
      ph[i] = Math.random() * Math.PI * 2;
    }
    return { positions: pos, phases: ph };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color("#E6C995") },
    }),
    []
  );

  useFrame((state, delta) => {
    uniforms.uTime.value += delta;
    if (pointsRef.current) {
      pointsRef.current.rotation.y = THREE.MathUtils.lerp(
        pointsRef.current.rotation.y,
        pointer.current.x * 0.12,
        0.03
      );
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(
        pointsRef.current.rotation.x,
        -pointer.current.y * 0.08,
        0.03
      );
      pointsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.12;
    }
  });

  const vertexShader = `
    attribute float aPhase;
    uniform float uTime;
    varying float vAlpha;

    void main() {
      vec3 pos = position;
      pos.y += mod(uTime * 0.16 + aPhase, 6.5) - 3.25;
      pos.x += sin(uTime * 0.45 + aPhase) * 0.18;

      vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
      gl_PointSize = (22.0 / -mvPosition.z) * (0.7 + 0.3 * sin(uTime * 1.4 + aPhase));
      vAlpha = 0.28 + 0.45 * (0.5 + 0.5 * sin(uTime * 1.3 + aPhase));
      gl_Position = projectionMatrix * mvPosition;
    }
  `;

  const fragmentShader = `
    uniform vec3 uColor;
    varying float vAlpha;

    void main() {
      float dist = length(gl_PointCoord - vec2(0.5));
      if (dist > 0.5) discard;
      float glow = pow(1.0 - dist * 2.0, 2.0);
      gl_FragColor = vec4(uColor, glow * vAlpha);
    }
  `;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-aPhase"
          args={[phases, 1]}
        />
      </bufferGeometry>
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/**
 * Delicate orbiting gold filigree rings echoing handloom embroidery frames.
 */
function GoldFiligreeRings({
  pointer,
}: {
  pointer: React.MutableRefObject<PointerRef>;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y = t * 0.08 + pointer.current.x * 0.18;
    groupRef.current.rotation.x = 0.35 + Math.sin(t * 0.25) * 0.08 - pointer.current.y * 0.12;
  });

  return (
    <group ref={groupRef} position={[2.2, 0.2, -1.8]}>
      <mesh>
        <torusGeometry args={[1.65, 0.008, 12, 96]} />
        <meshBasicMaterial color="#C9A45C" transparent opacity={0.28} />
      </mesh>
      <mesh rotation={[Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[1.25, 0.006, 12, 80]} />
        <meshBasicMaterial color="#E6C995" transparent opacity={0.2} />
      </mesh>
    </group>
  );
}

/** On touch screens there is no mouse — let the scene drift gently by itself, or follow phone tilt. */
function AutoDrift({ pointer, enabled }: { pointer: React.MutableRefObject<PointerRef>; enabled: boolean }) {
  useFrame((state) => {
    if (!enabled) return;
    const t = state.clock.elapsedTime;
    pointer.current.x = Math.sin(t * 0.35) * 0.6;
    pointer.current.y = Math.cos(t * 0.27) * 0.4;
  });
  return null;
}

export default function HeroScene3D({
  pointer,
  lite = false,
  active = true,
  autoDrift = false,
}: {
  pointer: React.MutableRefObject<PointerRef>;
  lite?: boolean;
  active?: boolean;
  autoDrift?: boolean;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 z-[2]" aria-hidden="true">
      <Canvas
        dpr={lite ? [1, 1.3] : [1, 1.75]}
        frameloop={active ? "always" : "never"}
        camera={{ position: [0, 0, lite ? 5.4 : 4.6], fov: 45 }}
        gl={{ alpha: true, antialias: !lite, powerPreference: lite ? "low-power" : "high-performance" }}
      >
        <AutoDrift pointer={pointer} enabled={autoDrift} />
        <FlowingSilkPlane pointer={pointer} lite={lite} />
        <GoldenZariParticles pointer={pointer} lite={lite} />
        <GoldFiligreeRings pointer={pointer} />
      </Canvas>
    </div>
  );
}
