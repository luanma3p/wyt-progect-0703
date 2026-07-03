import { useRef, useMemo, useCallback, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useAppState } from '../../hooks/useAppState';
import { generateTreePositions, generateScatterPositions, lerpPositions } from '../../utils/geometry';
import { generateParticleColor } from '../../utils/colors';
import { easeInOutCubic } from '../../utils/easing';
import {
  PARTICLE_COUNT_DESKTOP,
  PARTICLE_COUNT_MOBILE,
  TRANSITION_DURATION,
} from '../../constants';
import particleVert from '../../shaders/particle.vert?raw';
import particleFrag from '../../shaders/particle.frag?raw';

/**
 * Detects mobile devices for particle count optimization.
 */
function isMobileDevice(): boolean {
  return /Android|iPhone|iPad|iPod|webOS/i.test(navigator.userAgent);
}

export default function Particles() {
  const meshRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const geometryRef = useRef<THREE.BufferGeometry>(null);

  // Transition progress ref (0 = scatter, 1 = tree)
  const progressRef = useRef(0);
  const targetModeRef = useRef<'SCATTERED' | 'TREE_SHAPE'>('SCATTERED');

  const particleCount = useMemo(
    () => (isMobileDevice() ? PARTICLE_COUNT_MOBILE : PARTICLE_COUNT_DESKTOP),
    [],
  );

  // Subscribe to mode changes and global parameters
  const mode = useAppState((s) => s.mode);
  const particleSize = useAppState((s) => s.particleSize);
  const rotationSpeed = useAppState((s) => s.rotationSpeed); // Bug2 fix: read global rotationSpeed

  // Update target when mode changes
  useEffect(() => {
    targetModeRef.current = mode;
  }, [mode]);

  // Generate positions and colors once
  const { scatterPositions, treePositions, colors, sizes } = useMemo(() => {
    const scatter = generateScatterPositions(particleCount);
    const tree = generateTreePositions(particleCount);

    const colorArr = new Float32Array(particleCount * 3);
    const sizeArr = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const c = generateParticleColor(i, particleCount);
      const ci = i * 3;
      colorArr[ci] = c.r;
      colorArr[ci + 1] = c.g;
      colorArr[ci + 2] = c.b;

      // Random size variation per particle
      sizeArr[i] = 0.6 + Math.random() * 1.4;
    }

    return {
      scatterPositions: scatter,
      treePositions: tree,
      colors: colorArr,
      sizes: sizeArr,
    };
  }, [particleCount]);

  // Initial positions: start scattered
  const initialPositions = useMemo(() => {
    return new Float32Array(scatterPositions);
  }, [scatterPositions]);

  // Create geometry
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(initialPositions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    return geo;
  }, [initialPositions, colors, sizes]);

  // Bug3 fix: create ShaderMaterial without particleSize dependency,
  // update uniform directly instead of recreating material.
  // This prevents GPU memory leaks from repeated material creation.
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
        uParticleSize: { value: particleSize },
      },
      vertexShader: particleVert,
      fragmentShader: particleFrag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
  }, []); // Bug3 fix: empty deps — material created once, never recreated on slider drag

  // Bug3 fix: dispose ShaderMaterial on unmount to release GPU resources
  useEffect(() => {
    const mat = material;
    return () => {
      mat.dispose();
    };
  }, [material]);

  // Update particle size uniform when it changes (instead of recreating material)
  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.uParticleSize.value = particleSize;
    }
  }, [particleSize]);

  // Handle resize
  const handleResize = useCallback(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio, 2);
    }
  }, []);

  useEffect(() => {
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [handleResize]);

  // Animation loop
  useFrame((state) => {
    if (!geometryRef.current || !materialRef.current) return;

    // Bug1 fix: cache getDelta() result once — Clock.getDelta() resets
    // the internal timestamp on each call, so the second call returns ~0.
    const delta = state.clock.getDelta();

    const target = targetModeRef.current === 'TREE_SHAPE' ? 1 : 0;
    const current = progressRef.current;

    // Smooth transition using cached delta
    const step = delta / TRANSITION_DURATION;
    const next = target > current
      ? Math.min(current + step, target)
      : Math.max(current - step, target);

    // Only update if still transitioning
    if (next !== current) {
      progressRef.current = next;
      const eased = easeInOutCubic(next);

      const posAttr = geometryRef.current.attributes.position;
      const posArray = posAttr.array as Float32Array;

      lerpPositions(posArray, scatterPositions, treePositions, eased, particleCount);
      posAttr.needsUpdate = true;
    }

    // Update shader time uniform
    materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;

    // Bug1 + Bug2 fix: use cached delta + global rotationSpeed from useAppState
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * rotationSpeed;
    }
  });

  return (
    <points ref={meshRef}>
      <primitive object={geometry} ref={geometryRef} attach="geometry" />
      <primitive object={material} ref={materialRef} attach="material" />
    </points>
  );
}