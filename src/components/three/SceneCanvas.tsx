"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial, Sparkles } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

function CameraRig() {
  useFrame((state, delta) => {
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, state.pointer.x * 0.22, 3.2, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, state.pointer.y * 0.14, 3.2, delta);
    state.camera.lookAt(0.8, 0, 0);
  });

  return null;
}

function Core() {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.12;
      group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.32) * 0.08;
    }
    if (inner.current) {
      inner.current.rotation.x -= delta * 0.18;
      inner.current.rotation.y += delta * 0.25;
    }
  });

  return (
    <group ref={group} position={[1.25, 0.15, 0]} rotation={[0.15, -0.2, -0.15]}>
      <Float speed={1.35} rotationIntensity={0.22} floatIntensity={0.35}>
        <mesh>
          <torusKnotGeometry args={[1.12, 0.28, 180, 20, 2, 3]} />
          <MeshTransmissionMaterial
            backside samples={4} resolution={256} transmission={0.96}
            thickness={0.5} roughness={0.12} chromaticAberration={0.08}
            anisotropy={0.25} distortion={0.12} distortionScale={0.2}
            temporalDistortion={0.05} color="#98b8ff"
          />
        </mesh>

        <mesh ref={inner} scale={0.72}>
          <icosahedronGeometry args={[0.78, 1]} />
          <meshStandardMaterial
            color="#78f2bd" emissive="#266d59" emissiveIntensity={1.2}
            metalness={0.55} roughness={0.18} wireframe
          />
        </mesh>

        <mesh rotation={[Math.PI / 2.6, 0.2, 0]}>
          <torusGeometry args={[1.75, 0.012, 8, 160]} />
          <meshBasicMaterial color="#d9e5ff" transparent opacity={0.4} />
        </mesh>
        <mesh rotation={[-Math.PI / 3.1, 0.15, 0.35]}>
          <torusGeometry args={[1.95, 0.008, 8, 160]} />
          <meshBasicMaterial color="#77efbc" transparent opacity={0.28} />
        </mesh>
      </Float>
    </group>
  );
}

function OrbitingDots() {
  const points = useMemo(() => {
    const result: [number, number, number][] = [];
    for (let i = 0; i < 18; i += 1) {
      const angle = (i / 18) * Math.PI * 2;
      const radius = 2.35 + Math.sin(i * 1.7) * 0.2;
      result.push([1.25 + Math.cos(angle) * radius, 0.15 + Math.sin(angle) * radius * 0.55, Math.sin(angle * 2) * 0.45]);
    }
    return result;
  }, []);

  return (
    <group rotation={[0.2, 0.1, -0.2]}>
      {points.map((position, index) => (
        <mesh key={index} position={position} scale={index % 4 === 0 ? 1.8 : 1}>
          <sphereGeometry args={[0.018, 10, 10]} />
          <meshBasicMaterial color={index % 3 === 0 ? "#7af0be" : "#dce5ff"} />
        </mesh>
      ))}
    </group>
  );
}

function Scene() {
  return (
    <>
      <CameraRig />
      <ambientLight intensity={0.38} />
      <directionalLight position={[4, 5, 4]} intensity={3} color="#c9d8ff" />
      <pointLight position={[-3, -1, 2]} intensity={8} distance={8} color="#53e8aa" />
      <pointLight position={[4, 0, 2]} intensity={10} distance={7} color="#7d8fff" />
      <Core />
      <OrbitingDots />
      <Sparkles count={34} scale={[9, 5, 3]} size={1.4} speed={0.14} opacity={0.35} color="#b9c8ef" />
    </>
  );
}

export default function SceneCanvas() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6.6], fov: 41 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      shadows={false}
      fallback={<div className="scene-fallback" />}
    >
      <Suspense fallback={null}><Scene /></Suspense>
    </Canvas>
  );
}
