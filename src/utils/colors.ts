import * as THREE from 'three';
import { COLOR_EMERALD, COLOR_GOLD, COLOR_WARM_WHITE } from '../constants';

/**
 * Generate a per-particle color from the emerald-gold-warmwhite palette.
 * Distribution: ~70% emerald, ~20% gold, ~10% warm white accent
 */
export function generateParticleColor(_index: number, _total: number): THREE.Color {
  const rand = Math.random();

  if (rand < 0.70) {
    // Emerald with slight gold tint
    const t = Math.random() * 0.3;
    return COLOR_EMERALD.clone().lerp(COLOR_GOLD, t);
  } else if (rand < 0.90) {
    // Gold with slight warm white tint
    const t = Math.random() * 0.5;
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