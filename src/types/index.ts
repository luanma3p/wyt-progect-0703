export type TreeMode = 'SCATTERED' | 'TREE_SHAPE';

export interface AppState {
  mode: TreeMode;
  particleSize: number;
  rotationSpeed: number;
  bloomIntensity: number;
  toggleMode: () => void;
  setParticleSize: (size: number) => void;
  setRotationSpeed: (speed: number) => void;
  setBloomIntensity: (intensity: number) => void;
}

export interface ParticleData {
  positions: Float32Array;       // current positions (N * 3)
  scatterPositions: Float32Array; // target scatter positions
  treePositions: Float32Array;    // target tree positions
  colors: Float32Array;           // per-particle colors (N * 3)
  sizes: Float32Array;            // per-particle sizes (N)
}