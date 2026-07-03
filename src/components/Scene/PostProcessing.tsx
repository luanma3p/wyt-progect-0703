import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { useAppState } from '../../hooks/useAppState';

export default function PostProcessing() {
  const bloomIntensity = useAppState((s) => s.bloomIntensity);

  return (
    <EffectComposer>
      <Bloom
        luminanceThreshold={0.2}
        luminanceSmoothing={0.9}
        intensity={bloomIntensity}
        mipmapBlur
      />
    </EffectComposer>
  );
}