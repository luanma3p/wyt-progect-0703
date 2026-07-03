import * as THREE from 'three';

// ── Color Palette ──
export const COLOR_EMERALD = new THREE.Color('#006B3C');
export const COLOR_GOLD = new THREE.Color('#D4AF37');
export const COLOR_WARM_WHITE = new THREE.Color('#FFF8E7');

// Bug7 fix: background and fog infused with deep emerald tone (#006B3C)
// instead of pure black (#0a0a0f), creating a luxurious dark-green ambiance.
export const COLOR_BG = '#020d08';
export const COLOR_FOG = '#021208';
export const COLOR_AMBIENT = '#2a4a3a';

// ── Particle System ──
export const PARTICLE_COUNT_DESKTOP = 4000;
export const PARTICLE_COUNT_MOBILE = 2500;

// ── Tree Dimensions ──
export const TREE_HEIGHT = 8.0;
export const TREE_BASE_RADIUS = 3.5;
export const SPIRAL_FACTOR = 3.0;

// ── Scatter ──
export const SCATTER_RADIUS = 10.0;

// ── Animation ──
export const TRANSITION_DURATION = 2.0; // seconds

// ── Star ──
export const STAR_POSITION_Y = TREE_HEIGHT / 2 + 0.5;
export const STAR_SIZE = 0.4;
export const STAR_HALO_SIZE = 0.55;

// ── Default Parameters ──
export const DEFAULT_PARTICLE_SIZE = 2.0;
export const DEFAULT_ROTATION_SPEED = 0.3;
export const DEFAULT_BLOOM_INTENSITY = 1.5;

// ── Camera ──
export const CAMERA_POSITION: [number, number, number] = [0, 1.5, 15];
export const CAMERA_FOV = 50;

// ── Lighting ──
export const AMBIENT_INTENSITY = 0.3;
export const GOLD_LIGHT_INTENSITY = 1.5;
export const EMERALD_LIGHT_INTENSITY = 0.5;