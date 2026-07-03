import * as THREE from 'three';
import { COLOR_EMERALD, COLOR_GOLD, COLOR_WARM_WHITE } from '../constants';

/**
 * Deterministic pseudo-random hash based on index.
 * Uses multiplicative sine hash — same index always produces the same value.
 * Returns a float in [0, 1).
 */
function hash(index: number, seed: number = 0): number {
  const x = Math.sin((index + seed) * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Generate a per-particle color from the emerald-gold-warmwhite palette.
 * Distribution: ~70% emerald, ~20% gold, ~10% warm white accent.
 *
 * Bug5 fix: uses deterministic hash(index) instead of Math.random(),
 * ensuring the same particle always gets the same color across renders.
 */
export function generateParticleColor(index: number, _total: number): THREE.Color {
  // Category selection: deterministic based on index
  const category = hash(index, 0);

  if (category < 0.70) {
    // Emerald with slight gold tint — controlled by hash(index, 1)
    const t = hash(index, 1) * 0.3;
    return COLOR_EMERALD.clone().lerp(COLOR_GOLD, t);
  } else if (category < 0.90) {
    // Gold with slight warm white tint — controlled by hash(index, 2)
    const t = hash(index, 2) * 0.5;
    return COLOR_GOLD.clone().lerp(COLOR_WARM_WHITE, t);
  } else {
    // Warm white accent / sparkle
    return COLOR_WARM_WHITE.clone();
  }
}

/**
 * Convert a THREE.Color to a flat [r, g, b] array (0-1 range)
 */
export function colorToArray(color: THREE.Color): [number, number, number] {
  return [color.r, color.g, color.b];
}