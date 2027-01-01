"use client";

import { Float, useTexture } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useRef } from "react";
import * as THREE from "three";

const EMBLEM_ASPECT = 1096 / 646;

function fittedSize(viewWidth: number, viewHeight: number) {
  const maxW = viewWidth * 0.9;
  const maxH = viewHeight * 0.82;
  let width = maxW;
  let height = width / EMBLEM_ASPECT;
  if (height > maxH) {
    height = maxH;
    width = height * EMBLEM_ASPECT;
  }
  return { width, height };
}

function EmblemPlaque({ intro }: { intro: number }) {
  const group = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const { width, height } = fittedSize(viewport.width, viewport.height);
  const texture = useTexture("/images/logo-emblem.png");
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    const targetY = THREE.MathUtils.lerp(0.42, Math.sin(t * 0.45) * 0.22, intro);
    const targetX = THREE.MathUtils.lerp(0.12, Math.sin(t * 0.35) * 0.06, intro);
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      targetY,
      0.08,
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      targetX,
      0.08,
    );
  });

  return (
    <Float speed={1.05} rotationIntensity={0.08} floatIntensity={0.22}>
      <group ref={group}>
        <mesh>
          <planeGeometry args={[width, height]} />
          <meshBasicMaterial
            map={texture}
            transparent
            alphaTest={0.08}
            side={THREE.DoubleSide}
            toneMapped={false}
          />
        </mesh>
      </group>
    </Float>
  );
}

function SceneLights() {
  return (
    <>
      <ambientLight intensity={1} />
      <directionalLight position={[4, 5, 6]} intensity={0.35} color="#fff6e4" />
    </>
  );
}

function ReadySignal({ onReady }: { onReady?: () => void }) {
  const sent = useRef(false);

  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    onReady?.();
  }, [onReady]);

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
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ width: "100%", height: "100%", background: "transparent" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
    >
      <SceneLights />
      <Suspense fallback={null}>
        <EmblemPlaque intro={intro} />
        <ReadySignal onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}

export function HeroEmblem({ onReady }: { onReady?: () => void }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.4], fov: 38 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ width: "100%", height: "100%", background: "transparent" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
    >
      <SceneLights />
      <Suspense fallback={null}>
        <EmblemPlaque intro={1} />
        <ReadySignal onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}
