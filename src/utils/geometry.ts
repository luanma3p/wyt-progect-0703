import {
  TREE_HEIGHT,
  TREE_BASE_RADIUS,
  SCATTER_RADIUS,
  SPIRAL_FACTOR,
} from '../constants';

/**
 * Generate tree-shaped positions (cone with spiral).
 * More particles near the bottom for denser branches.
 *
 * Returns a Float32Array of length N * 3 (x, y, z).
 */
export function generateTreePositions(count: number): Float32Array {
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const idx = i * 3;

    // Weighted height: more particles near the bottom
    // Use sqrt of random to bias toward lower values
    const rawH = Math.random();
    const h = (1 - Math.sqrt(rawH)) * TREE_HEIGHT;

    // Cone radius at this height
    const radius = TREE_BASE_RADIUS * (1 - h / TREE_HEIGHT) + 0.05;

    // Spiral angle
    const theta = Math.random() * Math.PI * 2 + SPIRAL_FACTOR * (h / TREE_HEIGHT) * Math.PI * 2;

    // Add some noise for natural look
    const noiseX = (Math.random() - 0.5) * 0.4;
    const noiseY = (Math.random() - 0.5) * 0.3;
    const noiseZ = (Math.random() - 0.5) * 0.4;

    const x = Math.cos(theta) * radius + noiseX;
    const z = Math.sin(theta) * radius + noiseZ;
    const y = h - TREE_HEIGHT / 2 + noiseY; // Center vertically

    positions[idx] = x;
    positions[idx + 1] = y;
    positions[idx + 2] = z;
  }

  return positions;
}

/**
 * Generate scattered positions (random inside a sphere).
 * Uses rejection sampling for uniform volume distribution.
 *
 * Returns a Float32Array of length N * 3 (x, y, z).
 */
export function generateScatterPositions(count: number): Float32Array {
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const idx = i * 3;

    // Rejection sampling for uniform sphere distribution
    let x: number, y: number, z: number;
    do {
      x = (Math.random() - 0.5) * 2 * SCATTER_RADIUS;
      y = (Math.random() - 0.5) * 2 * SCATTER_RADIUS;
      z = (Math.random() - 0.5) * 2 * SCATTER_RADIUS;
    } while (x * x + y * y + z * z > SCATTER_RADIUS * SCATTER_RADIUS);

    positions[idx] = x;
    positions[idx + 1] = y;
    positions[idx + 2] = z;
  }

  return positions;
}

/**
 * Linearly interpolate between two Float32Arrays.
 * result[i] = a[i] * (1 - t) + b[i] * t
 */
export function lerpPositions(
  result: Float32Array,
  a: Float32Array,
  b: Float32Array,
  t: number,
  count: number,
): void {
  const len = count * 3;
  const invT = 1 - t;
  for (let i = 0; i < len; i++) {
    result[i] = a[i] * invT + b[i] * t;
  }
}