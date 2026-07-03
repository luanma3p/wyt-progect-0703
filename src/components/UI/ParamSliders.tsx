import { useAppState } from '../../hooks/useAppState';

export default function ParamSliders() {
  const particleSize = useAppState((s) => s.particleSize);
  const setParticleSize = useAppState((s) => s.setParticleSize);
  const rotationSpeed = useAppState((s) => s.rotationSpeed);
  const setRotationSpeed = useAppState((s) => s.setRotationSpeed);
  const bloomIntensity = useAppState((s) => s.bloomIntensity);
  const setBloomIntensity = useAppState((s) => s.setBloomIntensity);

  return (
    <div className="param-sliders">
      <div className="slider-group">
        <label htmlFor="particleSize">Particle Size</label>
        <input
          id="particleSize"
          type="range"
          min="0.5"
          max="5.0"
          step="0.1"
          value={particleSize}
          onChange={(e) => setParticleSize(parseFloat(e.target.value))}
        />
        <span className="slider-value">{particleSize.toFixed(1)}</span>
      </div>

      <div className="slider-group">
        <label htmlFor="rotationSpeed">Rotation</label>
        <input
          id="rotationSpeed"
          type="range"
          min="0"
          max="2.0"
          step="0.05"
          value={rotationSpeed}
          onChange={(e) => setRotationSpeed(parseFloat(e.target.value))}
        />
        <span className="slider-value">{rotationSpeed.toFixed(2)}</span>
      </div>

      <div className="slider-group">
        <label htmlFor="bloomIntensity">Bloom</label>
        <input
          id="bloomIntensity"
          type="range"
          min="0"
          max="3.0"
          step="0.1"
          value={bloomIntensity}
          onChange={(e) => setBloomIntensity(parseFloat(e.target.value))}
        />
        <span className="slider-value">{bloomIntensity.toFixed(1)}</span>
      </div>
    </div>
  );
}