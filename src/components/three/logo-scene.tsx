"use client";

import { Float, useTexture } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

function Scales() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.7) * 0.08;
  });

  const gold = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#e5c284",
        metalness: 0.82,
        roughness: 0.22,
      }),
    [],
  );

  return (
    <group ref={group} position={[0, 0.08, 0.18]} scale={0.42}>
      <mesh material={gold} position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 1.15, 16]} />
      </mesh>
      <mesh material={gold} position={[0, 1.12, 0]}>
        <sphereGeometry args={[0.07, 16, 16]} />
      </mesh>
      <mesh material={gold} rotation={[0, 0, Math.PI / 2]} position={[0, 0.92, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 1.35, 12]} />
      </mesh>
      {[-0.62, 0.62].map((x) => (
        <group key={x} position={[x, 0.92, 0]}>
          <mesh material={gold} position={[0, -0.28, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.52, 8]} />
          </mesh>
          <mesh material={gold} position={[0, -0.56, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.22, 0.12, 24]} />
          </mesh>
        </group>
      ))}
      <mesh material={gold} position={[0, -0.08, 0]}>
        <cylinderGeometry args={[0.28, 0.34, 0.08, 24]} />
      </mesh>
    </group>
  );
}

function Medallion({ intro }: { intro: number }) {
  const group = useRef<THREE.Group>(null);
  const texture = useTexture("/logo.webp");
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    const targetY = THREE.MathUtils.lerp(0.55, Math.sin(t * 0.45) * 0.28, intro);
    const targetX = THREE.MathUtils.lerp(0.18, Math.sin(t * 0.35) * 0.08, intro);
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetY, 0.08);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetX, 0.08);
    const scale = THREE.MathUtils.lerp(0.72, 1, intro);
    group.current.scale.setScalar(
      THREE.MathUtils.lerp(group.current.scale.x || 0.72, scale, 0.08),
    );
  });

  return (
    <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.35}>
      <group ref={group}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.42, 1.42, 0.16, 80]} />
          <meshStandardMaterial color="#c4a46a" metalness={0.78} roughness={0.24} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.28, 1.28, 0.18, 80]} />
          <meshStandardMaterial color="#0b3b2d" metalness={0.35} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0, 0.1]}>
          <circleGeometry args={[1.18, 80]} />
          <meshStandardMaterial map={texture} roughness={0.45} metalness={0.08} />
        </mesh>
        <mesh position={[0, 0, -0.1]} rotation={[0, Math.PI, 0]}>
          <circleGeometry args={[1.18, 80]} />
          <meshStandardMaterial color="#0d4333" roughness={0.5} />
        </mesh>
        <Scales />
      </group>
    </Float>
  );
}

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 5, 6]} intensity={1.7} color="#fff6e4" />
      <directionalLight position={[-4, -2, 3]} intensity={0.5} color="#9cd2bb" />
      <spotLight position={[0, 4, 5]} intensity={1.2} angle={0.5} penumbra={0.8} />
    </>
  );
}

function ReadySignal({ onReady }: { onReady?: () => void }) {
  useFrame(() => {
    onReady?.();
  });
  return null;
}

export function LogoScene({
  intro = 1,
  onReady,
}: {
  intro?: number;
  onReady?: () => void;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.4], fov: 38 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true }}
      style={{ width: "100%", height: "100%", background: "transparent" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
    >
      <SceneLights />
      <Suspense fallback={null}>
        <Medallion intro={intro} />
        <ReadySignal onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}

export function HeroEmblem() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.2], fov: 40 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
      style={{ width: "100%", height: "100%", background: "transparent" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
    >
      <SceneLights />
      <Suspense fallback={null}>
        <Medallion intro={1} />
      </Suspense>
    </Canvas>
  );
}
