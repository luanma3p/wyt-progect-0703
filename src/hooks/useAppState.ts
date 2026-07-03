import { create } from 'zustand';
import type { AppState, TreeMode } from '../types';
import {
  DEFAULT_PARTICLE_SIZE,
  DEFAULT_ROTATION_SPEED,
  DEFAULT_BLOOM_INTENSITY,
} from '../constants';

export const useAppState = create<AppState>((set) => ({
  mode: 'SCATTERED' as TreeMode,
  particleSize: DEFAULT_PARTICLE_SIZE,
  rotationSpeed: DEFAULT_ROTATION_SPEED,
  bloomIntensity: DEFAULT_BLOOM_INTENSITY,

  toggleMode: () =>
    set((state) => ({
      mode: state.mode === 'SCATTERED' ? 'TREE_SHAPE' : 'SCATTERED',
    })),

  setParticleSize: (particleSize: number) => set({ particleSize }),
  setRotationSpeed: (rotationSpeed: number) => set({ rotationSpeed }),
  setBloomIntensity: (bloomIntensity: number) => set({ bloomIntensity }),
}));