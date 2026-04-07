'use client';
import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function MetricOrb({ position, color, value, scale = 1 }: { position: [number, number, number]; color: string; value: number; scale?: number }) {
  const mesh = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.5;
      mesh.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + value) * 0.15;
    }
    if (ring.current) {
      ring.current.rotation.z = state.clock.elapsedTime * 0.3;
      ring.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
    }
  });

  return (
    <group position={position}>
      <mesh ref={mesh} scale={scale}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color={color} transparent opacity={0.6} emissive={color} emissiveIntensity={0.3} />
      </mesh>
      <mesh ref={ring} scale={scale * 1.3}>
        <torusGeometry args={[0.6, 0.02, 16, 100]} />
        <meshBasicMaterial color={color} transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

function FloatingGrid() {
  const grid = useRef<THREE.Group>(null);
  const lines = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    const positions: number[] = [];
    for (let i = -5; i <= 5; i++) {
      positions.push(-5, 0, i, 5, 0, i);
      positions.push(i, 0, -5, i, 0, 5);
    }
    geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    return geom;
  }, []);

  useFrame((state) => {
    if (grid.current) {
      grid.current.position.y = -2 + Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <group ref={grid} rotation={[-0.3, 0.2, 0]}>
      <lineSegments geometry={lines}>
        <lineBasicMaterial color="#6c5ce7" transparent opacity={0.1} />
      </lineSegments>
    </group>
  );
}

export default function DashboardScene() {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
      <Canvas camera={{ position: [0, 1, 6], fov: 50 }} style={{ background: 'transparent' }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={0.6} color="#6c5ce7" />
        <pointLight position={[-5, 3, 3]} intensity={0.4} color="#fd79a8" />
        <MetricOrb position={[-3, 0.5, 0]} color="#6c5ce7" value={1} scale={0.8} />
        <MetricOrb position={[0, 1, -1]} color="#00cec9" value={2} scale={1} />
        <MetricOrb position={[3, 0.3, 0]} color="#fd79a8" value={3} scale={0.7} />
        <FloatingGrid />
      </Canvas>
    </div>
  );
}
