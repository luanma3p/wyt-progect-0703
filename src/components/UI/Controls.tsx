import { useState } from 'react';
import ToggleButton from './ToggleButton';
import ParamSliders from './ParamSliders';

export default function Controls() {
  const [showSliders, setShowSliders] = useState(false);

  return (
    <div className="controls-container">
      <ToggleButton />

      <button
        className="settings-toggle"
        onClick={() => setShowSliders((s) => !s)}
        aria-label="Toggle settings"
      >
        ⚙
      </button>

      {showSliders && <ParamSliders />}
    </div>
  );
}