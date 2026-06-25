'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles, Float } from '@react-three/drei';
import * as THREE from 'three';

function FloatingHeart({ position, scale, speed, color }: { position: [number, number, number]; scale: number; speed: number; color: string }) {
  const mesh = useRef<THREE.Mesh>(null);
  
  const heartShape = useMemo(() => {
    const shape = new THREE.Shape();
    const x = 0, y = 0;
    shape.moveTo(x + 0.25, y + 0.25);
    shape.bezierCurveTo(x + 0.25, y + 0.25, x + 0.2, y, x, y);
    shape.bezierCurveTo(x - 0.3, y, x - 0.3, y + 0.35, x - 0.3, y + 0.35);
    shape.bezierCurveTo(x - 0.3, y + 0.55, x - 0.1, y + 0.77, x + 0.25, y + 0.95);
    shape.bezierCurveTo(x + 0.6, y + 0.77, x + 0.8, y + 0.55, x + 0.8, y + 0.35);
    shape.bezierCurveTo(x + 0.8, y + 0.35, x + 0.8, y, x + 0.5, y);
    shape.bezierCurveTo(x + 0.35, y, x + 0.25, y + 0.25, x + 0.25, y + 0.25);
    return shape;
  }, []);

  const extrudeSettings = useMemo(() => ({
    depth: 0.2,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.05,
    bevelSegments: 3,
  }), []);

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed + position[0]) * 0.4;
    mesh.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
    mesh.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3 + position[2]) * 0.1;
  });

  return (
    <mesh ref={mesh} position={position} scale={scale} rotation={[0, 0, Math.PI]}>
      <extrudeGeometry args={[heartShape, extrudeSettings]} />
      <meshStandardMaterial
        color={new THREE.Color(color)}
        emissive={new THREE.Color(color)}
        emissiveIntensity={0.35}
        metalness={0.2}
        roughness={0.25}
        transparent
        opacity={0.8}
      />
    </mesh>
  );
}

function HeartScene() {
  const heartColors = ['#ff758f', '#ffb3c1', '#a2d2ff', '#ffffff'];

  const hearts = useMemo(() => {
    return Array.from({ length: 14 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 5 - 3,
      ] as [number, number, number],
      scale: 0.25 + Math.random() * 0.45,
      speed: 0.4 + Math.random() * 0.7,
      color: heartColors[i % heartColors.length],
    }));
  }, []);

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={2.5} color="#ff758f" />
      <pointLight position={[-5, -5, 5]} intensity={2} color="#a2d2ff" />
      <pointLight position={[0, 0, 8]} intensity={1.5} color="#ffffff" />
      {hearts.map((h, i) => (
        <FloatingHeart key={i} position={h.position} scale={h.scale} speed={h.speed} color={h.color} />
      ))}
      <Sparkles count={70} scale={18} size={3} speed={0.3} opacity={0.6} color="#ffb3c1" />
      <Sparkles count={50} scale={16} size={2.5} speed={0.2} opacity={0.5} color="#a2d2ff" />
    </>
  );
}

export default function HeartsCanvas() {
  return (
    <div className="canvas-container" aria-hidden="true" style={{ filter: 'blur(8px)', opacity: 0.65 }}>
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
        <HeartScene />
      </Canvas>
    </div>
  );
}
