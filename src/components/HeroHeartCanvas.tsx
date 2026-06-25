'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function PulsingHeart() {
  const groupRef = useRef<THREE.Group>(null);

  const heartShape = useMemo(() => {
    const shape = new THREE.Shape();
    const x = 0, y = 0;
    shape.moveTo(x + 0.5, y + 0.5);
    shape.bezierCurveTo(x + 0.5, y + 0.5, x + 0.4, y, x, y);
    shape.bezierCurveTo(x - 0.6, y, x - 0.6, y + 0.7, x - 0.6, y + 0.7);
    shape.bezierCurveTo(x - 0.6, y + 1.1, x - 0.2, y + 1.54, x + 0.5, y + 1.9);
    shape.bezierCurveTo(x + 1.2, y + 1.54, x + 1.6, y + 1.1, x + 1.6, y + 0.7);
    shape.bezierCurveTo(x + 1.6, y + 0.7, x + 1.6, y, x + 1, y);
    shape.bezierCurveTo(x + 0.7, y, x + 0.5, y + 0.5, x + 0.5, y + 0.5);
    return shape;
  }, []);

  const extrudeSettings = useMemo(() => ({
    depth: 0.4,
    bevelEnabled: true,
    bevelThickness: 0.15,
    bevelSize: 0.1,
    bevelSegments: 5,
  }), []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const pulse = 1 + Math.sin(t * 1.5) * 0.06;
    groupRef.current.scale.set(pulse, pulse, pulse);
    groupRef.current.rotation.y = Math.sin(t * 0.5) * 0.3;
    groupRef.current.position.y = Math.sin(t * 0.8) * 0.15;
  });

  return (
    <group ref={groupRef} position={[-0.5, -0.95, 0]} rotation={[0, 0, Math.PI]}>
      <mesh>
        <extrudeGeometry args={[heartShape, extrudeSettings]} />
        <meshStandardMaterial
          color={new THREE.Color('#ff4b72')}
          emissive={new THREE.Color('#ff758f')}
          emissiveIntensity={0.85}
          metalness={0.4}
          roughness={0.15}
        />
      </mesh>
    </group>
  );
}

function OrbitRing() {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.z = state.clock.elapsedTime * 0.4;
    ringRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.3;
  });

  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[2.2, 0.04, 8, 60]} />
      <meshStandardMaterial
        color="#a2d2ff"
        emissive="#a2d2ff"
        emissiveIntensity={0.9}
        metalness={0.8}
        roughness={0.1}
      />
    </mesh>
  );
}

function OrbitRing2() {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.z = -state.clock.elapsedTime * 0.25;
    ringRef.current.rotation.y = state.clock.elapsedTime * 0.2;
  });

  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[2.8, 0.03, 8, 60]} />
      <meshStandardMaterial
        color="#ffffff"
        emissive="#ffffff"
        emissiveIntensity={0.7}
        metalness={0.8}
        roughness={0.1}
      />
    </mesh>
  );
}

function HeroScene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 2, 4]} intensity={4.5} color="#ff758f" />
      <pointLight position={[-4, -2, 3]} intensity={2.5} color="#a2d2ff" />
      <pointLight position={[4, 2, 3]} intensity={2} color="#ffffff" />
      <pointLight position={[0, -4, 2]} intensity={1.5} color="#ffb3c1" />
      <PulsingHeart />
      <OrbitRing />
      <OrbitRing2 />
      <Sparkles count={120} scale={8} size={4} speed={0.4} opacity={0.7} color="#ffb3c1" />
      <Sparkles count={60} scale={6} size={3} speed={0.2} opacity={0.5} color="#a2d2ff" />
    </>
  );
}

export default function HeroHeartCanvas() {
  return (
    <div style={{ width: '100%', height: '100%' }}>
      <Canvas camera={{ position: [0, 0, 6], fov: 55 }}>
        <HeroScene />
      </Canvas>
    </div>
  );
}
