import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { COLOR_GOLD, STAR_POSITION_Y, STAR_SIZE, STAR_HALO_SIZE } from '../../constants';
import { useAppState } from '../../hooks/useAppState';

export default function Star() {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const rotationSpeed = useAppState((s) => s.rotationSpeed);
  const mode = useAppState((s) => s.mode); // Bug6 fix: read global mode for visibility control

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += state.clock.getDelta() * rotationSpeed;
    }
    if (meshRef.current) {
      // Subtle pulsing
      const s = 1 + Math.sin(state.clock.elapsedTime * 2.5) * 0.08;
      meshRef.current.scale.setScalar(s);
    }
  });

  // Bug6 fix: hide star in SCATTERED mode, show only in TREE_SHAPE
  return (
    <group ref={groupRef} position={[0, STAR_POSITION_Y, 0]} visible={mode === 'TREE_SHAPE'}>
      {/* Main star body — icosahedron looks like a faceted gem */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[STAR_SIZE, 1]} />
        <meshStandardMaterial
          color={COLOR_GOLD}
          metalness={1.0}
          roughness={0.2}
          emissive={COLOR_GOLD}
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Glow halo */}
      <mesh>
        <sphereGeometry args={[STAR_HALO_SIZE, 16, 16]} />
        <meshBasicMaterial
          color="#FFD700"
          transparent
          opacity={0.12}
          depthWrite={false}
        />
      </mesh>

      {/* Own light source to illuminate nearby tree particles */}
      <pointLight
        color={COLOR_GOLD}
        intensity={2.5}
        distance={6}
        decay={2}
      />
    </group>
  );
}