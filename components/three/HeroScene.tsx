"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Icosahedron, Torus } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";

const GOLD = "#c9a96a";
const GOLD_BRIGHT = "#e0c181";

function Core() {
  const inner = useRef<THREE.Mesh>(null);
  const wire = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (inner.current) inner.current.rotation.y += dt * 0.18;
    if (wire.current) {
      wire.current.rotation.y -= dt * 0.1;
      wire.current.rotation.x += dt * 0.05;
    }
  });
  return (
    <group>
      <Icosahedron ref={inner} args={[1.15, 0]}>
        <meshStandardMaterial
          color={GOLD}
          metalness={1}
          roughness={0.22}
          emissive={GOLD}
          emissiveIntensity={0.12}
          flatShading
        />
      </Icosahedron>
      <Icosahedron ref={wire} args={[1.55, 1]}>
        <meshBasicMaterial color={GOLD_BRIGHT} wireframe transparent opacity={0.18} />
      </Icosahedron>
    </group>
  );
}

function Rings() {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (g.current) g.current.rotation.z += dt * 0.05;
  });
  return (
    <group ref={g}>
      {[
        { r: 2.4, rot: [Math.PI / 2.2, 0, 0] as const, op: 0.9 },
        { r: 2.9, rot: [Math.PI / 1.7, Math.PI / 6, 0] as const, op: 0.6 },
        { r: 3.5, rot: [Math.PI / 3, Math.PI / 3, 0] as const, op: 0.4 },
      ].map((ring, i) => (
        <Torus key={i} args={[ring.r, 0.012, 16, 140]} rotation={ring.rot}>
          <meshStandardMaterial
            color={GOLD}
            metalness={1}
            roughness={0.3}
            emissive={GOLD}
            emissiveIntensity={0.4}
            transparent
            opacity={ring.op}
          />
        </Torus>
      ))}
    </group>
  );
}

function Dust() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const n = 420;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const r = 4 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = (Math.random() - 0.5) * 9;
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return arr;
  }, []);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.02;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.022}
        color={GOLD_BRIGHT}
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  );
}

function Rig() {
  const { camera, pointer } = useThree();
  const scroll = useRef(0);
  useFrame((_, dt) => {
    if (typeof window !== "undefined") {
      scroll.current = window.scrollY / (window.innerHeight || 1);
    }
    // Frame-rate-independent exponential damping → identical, fluid easing
    // whether the display runs at 60Hz or 120Hz.
    const a = 1 - Math.exp(-5 * Math.min(dt, 0.1));
    const targetX = pointer.x * 0.9;
    const targetY = -pointer.y * 0.6 - scroll.current * 1.6;
    camera.position.x += (targetX - camera.position.x) * a;
    camera.position.y += (targetY - camera.position.y) * a;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 7.5], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.25} />
      <pointLight position={[6, 6, 6]} intensity={120} color={GOLD_BRIGHT} />
      <pointLight position={[-7, -3, 4]} intensity={70} color="#d98a4f" />
      <pointLight position={[0, 4, -6]} intensity={40} color="#ffffff" />

      <Float speed={1.4} rotationIntensity={0.5} floatIntensity={0.7}>
        <Core />
      </Float>
      <Rings />
      <Dust />
      <Rig />

      <EffectComposer>
        <Bloom
          intensity={0.9}
          luminanceThreshold={0.18}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
        <Vignette eskil={false} offset={0.25} darkness={0.85} />
      </EffectComposer>
    </Canvas>
  );
}
