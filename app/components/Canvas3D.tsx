'use client';

import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, Sphere } from '@react-three/drei';
import * as THREE from 'three';

const AnimatedSphere = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.001;
      meshRef.current.rotation.y += 0.002;
      meshRef.current.position.z = Math.sin(state.clock.elapsedTime) * 0.5;
    }
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1, 4]} />
      <meshPhongMaterial
        color="#6366f1"
        emissive="#4f46e5"
        shininess={100}
      />
    </mesh>
  );
};

const PointLights = () => (
  <>
    <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
    <pointLight position={[-10, -10, 10]} intensity={0.5} color="#6366f1" />
    <ambientLight intensity={0.5} />
  </>
);

export default function Canvas3D() {
  return (
    <Canvas className="w-full h-screen" dpr={[1, 2]}>
      <PerspectiveCamera makeDefault position={[0, 0, 3]} />
      <PointLights />
      <AnimatedSphere />
    </Canvas>
  );
}
