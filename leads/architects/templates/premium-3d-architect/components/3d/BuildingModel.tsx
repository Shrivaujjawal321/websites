"use client";

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface BuildingModelProps {
  mousePosition: { x: number; y: number };
}

export function BuildingModel({ mousePosition }: BuildingModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const time = useRef(0);

  const targetRotation = useMemo(() => ({
    x: mousePosition.y * 0.15,
    y: mousePosition.x * 0.25,
  }), [mousePosition.x, mousePosition.y]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    time.current += delta;

    // Floating oscillation
    groupRef.current.position.y = Math.sin(time.current * 0.5) * 0.15;

    // Smooth interpolation toward target rotation
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotation.x,
      delta * 2
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotation.y + time.current * 0.05,
      delta * 2
    );
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]} scale={1.2}>
      {/* Main Tower */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.5, 4, 1.5]} />
        <meshStandardMaterial
          color="#1a1a1a"
          metalness={0.9}
          roughness={0.15}
        />
      </mesh>

      {/* Secondary Tower */}
      <mesh position={[1.3, -0.5, 0.3]}>
        <boxGeometry args={[1, 3, 1]} />
        <meshStandardMaterial
          color="#242424"
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>

      {/* Third Structure */}
      <mesh position={[-0.9, -1, -0.5]}>
        <boxGeometry args={[0.8, 2, 0.8]} />
        <meshStandardMaterial
          color="#2a2a2a"
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      {/* Gold Accent Bands - Main Tower */}
      <mesh position={[0, 1.5, 0.76]}>
        <boxGeometry args={[1.6, 0.08, 0.02]} />
        <meshStandardMaterial
          color="#C9A961"
          metalness={1}
          roughness={0.1}
          emissive="#C9A961"
          emissiveIntensity={0.3}
        />
      </mesh>
      <mesh position={[0, 0.5, 0.76]}>
        <boxGeometry args={[1.6, 0.05, 0.02]} />
        <meshStandardMaterial
          color="#C9A961"
          metalness={1}
          roughness={0.1}
          emissive="#C9A961"
          emissiveIntensity={0.2}
        />
      </mesh>
      <mesh position={[0, -0.5, 0.76]}>
        <boxGeometry args={[1.6, 0.05, 0.02]} />
        <meshStandardMaterial
          color="#C9A961"
          metalness={1}
          roughness={0.1}
          emissive="#C9A961"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Gold Vertical Accent */}
      <mesh position={[0.76, 0, 0.76]}>
        <boxGeometry args={[0.03, 4.1, 0.03]} />
        <meshStandardMaterial
          color="#C9A961"
          metalness={1}
          roughness={0.1}
          emissive="#C9A961"
          emissiveIntensity={0.25}
        />
      </mesh>
      <mesh position={[-0.76, 0, 0.76]}>
        <boxGeometry args={[0.03, 4.1, 0.03]} />
        <meshStandardMaterial
          color="#C9A961"
          metalness={1}
          roughness={0.1}
          emissive="#C9A961"
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* Secondary Tower Gold Accents */}
      <mesh position={[1.3, 0.8, 0.81]}>
        <boxGeometry args={[1.1, 0.06, 0.02]} />
        <meshStandardMaterial
          color="#C9A961"
          metalness={1}
          roughness={0.1}
          emissive="#C9A961"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Window Grids - Main Tower Front */}
      {[...Array(6)].map((_, row) => (
        [...Array(4)].map((_, col) => (
          <mesh
            key={`window-front-${row}-${col}`}
            position={[-0.45 + col * 0.3, -1.3 + row * 0.55, 0.76]}
          >
            <planeGeometry args={[0.18, 0.4]} />
            <meshStandardMaterial
              color="#1a1a1a"
              emissive="#C9A961"
              emissiveIntensity={0.08 + Math.random() * 0.05}
              metalness={0.5}
              roughness={0.3}
            />
          </mesh>
        ))
      ))}

      {/* Window Grids - Main Tower Side */}
      {[...Array(6)].map((_, row) => (
        [...Array(4)].map((_, col) => (
          <mesh
            key={`window-side-${row}-${col}`}
            position={[0.76, -1.3 + row * 0.55, -0.45 + col * 0.3]}
            rotation={[0, Math.PI / 2, 0]}
          >
            <planeGeometry args={[0.18, 0.4]} />
            <meshStandardMaterial
              color="#1a1a1a"
              emissive="#C9A961"
              emissiveIntensity={0.06 + Math.random() * 0.04}
              metalness={0.5}
              roughness={0.3}
            />
          </mesh>
        ))
      ))}

      {/* Secondary Tower Windows */}
      {[...Array(4)].map((_, row) => (
        [...Array(3)].map((_, col) => (
          <mesh
            key={`window-sec-${row}-${col}`}
            position={[1.0 + col * 0.25, -1.5 + row * 0.6, 0.81]}
          >
            <planeGeometry args={[0.15, 0.35]} />
            <meshStandardMaterial
              color="#1a1a1a"
              emissive="#C9A961"
              emissiveIntensity={0.05 + Math.random() * 0.03}
              metalness={0.5}
              roughness={0.3}
            />
          </mesh>
        ))
      ))}

      {/* Rooftop Details */}
      <mesh position={[0, 2.1, 0]}>
        <boxGeometry args={[0.4, 0.3, 0.4]} />
        <meshStandardMaterial
          color="#1a1a1a"
          metalness={0.9}
          roughness={0.15}
        />
      </mesh>
      <mesh position={[0, 2.35, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.3, 8]} />
        <meshStandardMaterial
          color="#C9A961"
          metalness={1}
          roughness={0.1}
          emissive="#C9A961"
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* Base Platform */}
      <mesh position={[0.2, -2.15, -0.1]}>
        <boxGeometry args={[3.5, 0.15, 3]} />
        <meshStandardMaterial
          color="#0f0f0f"
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>

      {/* Gold Edge on Base */}
      <mesh position={[0.2, -2.05, 1.4]}>
        <boxGeometry args={[3.6, 0.05, 0.05]} />
        <meshStandardMaterial
          color="#C9A961"
          metalness={1}
          roughness={0.1}
          emissive="#C9A961"
          emissiveIntensity={0.15}
        />
      </mesh>
    </group>
  );
}
