"use client";

import { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, Sparkles, Line, Stars } from '@react-three/drei';
import * as THREE from 'three';

// Animated wireframe grid floor
function WireframeGrid() {
  const gridRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.position.z = (state.clock.elapsedTime * 0.5) % 2;
    }
  });

  const lines = useMemo(() => {
    const linesArray = [];
    const size = 40;
    const divisions = 20;
    const step = size / divisions;

    for (let i = -divisions; i <= divisions; i++) {
      linesArray.push({
        points: [
          new THREE.Vector3(-size, 0, i * step),
          new THREE.Vector3(size, 0, i * step),
        ],
        opacity: Math.abs(i) < 5 ? 0.4 : 0.15,
      });
    }

    for (let i = -divisions; i <= divisions; i++) {
      linesArray.push({
        points: [
          new THREE.Vector3(i * step, 0, -size),
          new THREE.Vector3(i * step, 0, size),
        ],
        opacity: Math.abs(i) < 5 ? 0.4 : 0.15,
      });
    }

    return linesArray;
  }, []);

  return (
    <group ref={gridRef} position={[0, -4, 0]} rotation={[-Math.PI / 8, 0, 0]}>
      {lines.map((line, i) => (
        <Line
          key={i}
          points={line.points}
          color="#C9A961"
          lineWidth={1}
          transparent
          opacity={line.opacity}
        />
      ))}
    </group>
  );
}

// Floating geometric shapes - auto-animated, no cursor
function FloatingShapes() {
  const groupRef = useRef<THREE.Group>(null);

  const shapes = useMemo(() => [
    { position: [-8, 3, -5], size: 0.8, speed: 0.3, type: 'box' },
    { position: [9, -2, -8], size: 0.6, speed: 0.4, type: 'box' },
    { position: [-6, -3, -4], size: 0.5, speed: 0.5, type: 'octahedron' },
    { position: [7, 4, -6], size: 0.7, speed: 0.35, type: 'octahedron' },
    { position: [-10, 1, -10], size: 1, speed: 0.25, type: 'box' },
    { position: [11, -1, -12], size: 0.9, speed: 0.3, type: 'tetrahedron' },
    { position: [-4, 5, -8], size: 0.4, speed: 0.45, type: 'tetrahedron' },
    { position: [5, -4, -6], size: 0.6, speed: 0.4, type: 'box' },
    { position: [-12, -2, -15], size: 1.2, speed: 0.2, type: 'octahedron' },
    { position: [8, 2, -10], size: 0.5, speed: 0.35, type: 'box' },
  ], []);

  // Auto rotation animation
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
      groupRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.08) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {shapes.map((shape, i) => (
        <Float key={i} speed={shape.speed * 2} rotationIntensity={0.5} floatIntensity={0.5}>
          <mesh position={shape.position as [number, number, number]}>
            {shape.type === 'box' && <boxGeometry args={[shape.size, shape.size, shape.size]} />}
            {shape.type === 'octahedron' && <octahedronGeometry args={[shape.size]} />}
            {shape.type === 'tetrahedron' && <tetrahedronGeometry args={[shape.size]} />}
            <meshStandardMaterial
              color="#C9A961"
              wireframe
              transparent
              opacity={0.4}
              emissive="#C9A961"
              emissiveIntensity={0.2}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

// Animated connecting lines
function ConnectingLines() {
  const linesRef = useRef<THREE.Group>(null);

  const lineData = useMemo(() => [
    { start: [-15, 5, -10], end: [-8, 3, -5] },
    { start: [15, -3, -12], end: [9, -2, -8] },
    { start: [-10, -5, -8], end: [-6, -3, -4] },
    { start: [12, 6, -10], end: [7, 4, -6] },
    { start: [-8, 3, -5], end: [0, 0, 0] },
    { start: [9, -2, -8], end: [0, 0, 0] },
    { start: [-6, -3, -4], end: [-10, 1, -10] },
    { start: [7, 4, -6], end: [11, -1, -12] },
  ], []);

  useFrame((state) => {
    if (linesRef.current) {
      linesRef.current.children.forEach((child, i) => {
        const line = child as THREE.Line;
        if (line.material) {
          (line.material as THREE.LineBasicMaterial).opacity =
            0.2 + Math.sin(state.clock.elapsedTime * 0.5 + i) * 0.15;
        }
      });
    }
  });

  return (
    <group ref={linesRef}>
      {lineData.map((line, i) => (
        <Line
          key={i}
          points={[line.start, line.end] as [THREE.Vector3Tuple, THREE.Vector3Tuple]}
          color="#C9A961"
          lineWidth={1}
          transparent
          opacity={0.3}
          dashed
          dashSize={0.5}
          gapSize={0.3}
        />
      ))}
    </group>
  );
}

// Glowing orbs
function GlowingOrbs() {
  const orbsRef = useRef<THREE.Group>(null);

  const orbs = useMemo(() => [
    { position: [-7, 2, -6], size: 0.15 },
    { position: [8, -1, -7], size: 0.12 },
    { position: [-5, -2, -5], size: 0.1 },
    { position: [6, 3, -8], size: 0.18 },
    { position: [-9, 0, -9], size: 0.14 },
    { position: [10, 1, -10], size: 0.16 },
    { position: [0, 4, -6], size: 0.1 },
    { position: [0, -3, -5], size: 0.08 },
  ], []);

  useFrame((state) => {
    if (orbsRef.current) {
      orbsRef.current.children.forEach((orb, i) => {
        orb.position.y += Math.sin(state.clock.elapsedTime + i) * 0.002;
        const scale = 1 + Math.sin(state.clock.elapsedTime * 2 + i) * 0.2;
        orb.scale.setScalar(scale);
      });
    }
  });

  return (
    <group ref={orbsRef}>
      {orbs.map((orb, i) => (
        <mesh key={i} position={orb.position as [number, number, number]}>
          <sphereGeometry args={[orb.size, 16, 16]} />
          <meshStandardMaterial
            color="#C9A961"
            emissive="#C9A961"
            emissiveIntensity={2}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}
    </group>
  );
}

// Main building model - auto-animated, no cursor
function BuildingModel() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;

    // Floating oscillation
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.15;

    // Slow auto-rotation
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]} scale={1.2}>
      {/* Main Tower */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.5, 4, 1.5]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.15} />
      </mesh>

      {/* Secondary Tower */}
      <mesh position={[1.3, -0.5, 0.3]}>
        <boxGeometry args={[1, 3, 1]} />
        <meshStandardMaterial color="#242424" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* Third Structure */}
      <mesh position={[-0.9, -1, -0.5]}>
        <boxGeometry args={[0.8, 2, 0.8]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.8} roughness={0.25} />
      </mesh>

      {/* Gold Accent Bands */}
      <mesh position={[0, 1.5, 0.76]}>
        <boxGeometry args={[1.6, 0.08, 0.02]} />
        <meshStandardMaterial color="#C9A961" metalness={1} roughness={0.1} emissive="#C9A961" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[0, 0.5, 0.76]}>
        <boxGeometry args={[1.6, 0.05, 0.02]} />
        <meshStandardMaterial color="#C9A961" metalness={1} roughness={0.1} emissive="#C9A961" emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[0, -0.5, 0.76]}>
        <boxGeometry args={[1.6, 0.05, 0.02]} />
        <meshStandardMaterial color="#C9A961" metalness={1} roughness={0.1} emissive="#C9A961" emissiveIntensity={0.2} />
      </mesh>

      {/* Gold Vertical Accents */}
      <mesh position={[0.76, 0, 0.76]}>
        <boxGeometry args={[0.03, 4.1, 0.03]} />
        <meshStandardMaterial color="#C9A961" metalness={1} roughness={0.1} emissive="#C9A961" emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[-0.76, 0, 0.76]}>
        <boxGeometry args={[0.03, 4.1, 0.03]} />
        <meshStandardMaterial color="#C9A961" metalness={1} roughness={0.1} emissive="#C9A961" emissiveIntensity={0.25} />
      </mesh>

      {/* Secondary Tower Gold Accent */}
      <mesh position={[1.3, 0.8, 0.81]}>
        <boxGeometry args={[1.1, 0.06, 0.02]} />
        <meshStandardMaterial color="#C9A961" metalness={1} roughness={0.1} emissive="#C9A961" emissiveIntensity={0.2} />
      </mesh>

      {/* Window Grids - Main Tower Front */}
      {[...Array(6)].map((_, row) =>
        [...Array(4)].map((_, col) => (
          <mesh key={`window-front-${row}-${col}`} position={[-0.45 + col * 0.3, -1.3 + row * 0.55, 0.76]}>
            <planeGeometry args={[0.18, 0.4]} />
            <meshStandardMaterial color="#1a1a1a" emissive="#C9A961" emissiveIntensity={0.08} metalness={0.5} roughness={0.3} />
          </mesh>
        ))
      )}

      {/* Rooftop Details */}
      <mesh position={[0, 2.1, 0]}>
        <boxGeometry args={[0.4, 0.3, 0.4]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.15} />
      </mesh>
      <mesh position={[0, 2.35, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.3, 8]} />
        <meshStandardMaterial color="#C9A961" metalness={1} roughness={0.1} emissive="#C9A961" emissiveIntensity={0.4} />
      </mesh>

      {/* Base Platform */}
      <mesh position={[0.2, -2.15, -0.1]}>
        <boxGeometry args={[3.5, 0.15, 3]} />
        <meshStandardMaterial color="#0f0f0f" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Gold Edge on Base */}
      <mesh position={[0.2, -2.05, 1.4]}>
        <boxGeometry args={[3.6, 0.05, 0.05]} />
        <meshStandardMaterial color="#C9A961" metalness={1} roughness={0.1} emissive="#C9A961" emissiveIntensity={0.15} />
      </mesh>
    </group>
  );
}

// Architectural wireframe structures
function ArchitecturalElements() {
  const elementsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (elementsRef.current) {
      elementsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <group ref={elementsRef}>
      <group position={[-12, 0, -15]}>
        <mesh>
          <boxGeometry args={[4, 6, 4]} />
          <meshStandardMaterial color="#C9A961" wireframe transparent opacity={0.2} />
        </mesh>
      </group>

      <group position={[14, -1, -18]}>
        <mesh rotation={[0, Math.PI / 6, 0]}>
          <boxGeometry args={[5, 8, 5]} />
          <meshStandardMaterial color="#C9A961" wireframe transparent opacity={0.15} />
        </mesh>
      </group>

      <group position={[0, 6, -12]}>
        <mesh rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[3, 0.05, 16, 50]} />
          <meshStandardMaterial color="#C9A961" emissive="#C9A961" emissiveIntensity={0.5} transparent opacity={0.4} />
        </mesh>
      </group>

      {[-15, -10, 10, 15].map((x, i) => (
        <Line key={i} points={[[x, -8, -20], [x, 8, -20]]} color="#C9A961" lineWidth={1} transparent opacity={0.1} />
      ))}
    </group>
  );
}

// Particle field
function ParticleField() {
  const particlesRef = useRef<THREE.Points>(null);

  const particles = useMemo(() => {
    const positions = new Float32Array(500 * 3);
    for (let i = 0; i < 500; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30 - 10;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.01;
      particlesRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.1;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={500} array={particles} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#C9A961" size={0.05} transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <spotLight position={[10, 15, 10]} angle={0.2} penumbra={1} intensity={1.5} color="#C9A961" castShadow />
      <spotLight position={[-10, 10, -10]} angle={0.3} penumbra={1} intensity={0.8} color="#ffffff" />
      <pointLight position={[0, -5, 5]} intensity={0.3} color="#C9A961" />
      <pointLight position={[5, 5, -5]} intensity={0.2} color="#E6D5A8" />
      <pointLight position={[-8, 3, -5]} intensity={0.3} color="#C9A961" />
      <pointLight position={[8, -2, -8]} intensity={0.3} color="#C9A961" />
    </>
  );
}

export function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 12], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      <color attach="background" args={['#0a0a0a']} />

      <Lights />

      <Suspense fallback={null}>
        <WireframeGrid />
        <FloatingShapes />
        <ConnectingLines />
        <GlowingOrbs />
        <ArchitecturalElements />
        <ParticleField />

        <Stars radius={50} depth={50} count={1000} factor={3} saturation={0} fade speed={0.5} />

        <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.3}>
          <BuildingModel />
        </Float>

        <Sparkles count={100} scale={10} size={3} speed={0.3} color="#C9A961" opacity={0.5} />

        <Environment preset="city" />
      </Suspense>

      <fog attach="fog" args={['#0a0a0a', 10, 40]} />
    </Canvas>
  );
}
