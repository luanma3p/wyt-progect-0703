import { useState } from 'react';
import { useAppState } from '../../hooks/useAppState';

export default function ToggleButton() {
  const mode = useAppState((s) => s.mode);
  const toggleMode = useAppState((s) => s.toggleMode);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = () => {
    setIsAnimating(true);
    toggleMode();
    setTimeout(() => setIsAnimating(false), 300);
  };

  return (
    <button
      className={`gold-toggle-button ${isAnimating ? 'pulse' : ''}`}
      onClick={handleClick}
      aria-label={`Switch to ${mode === 'SCATTERED' ? 'tree' : 'scattered'} mode`}
    >
      <span className="toggle-icon">
        {mode === 'SCATTERED' ? '🎄' : '✨'}
      </span>
      <span className="toggle-label">
        {mode === 'SCATTERED' ? 'Form Tree' : 'Scatter'}
      </span>
    </button>
  );
}