import {
  COLOR_AMBIENT,
  COLOR_GOLD,
  COLOR_EMERALD,
  AMBIENT_INTENSITY,
  GOLD_LIGHT_INTENSITY,
  EMERALD_LIGHT_INTENSITY,
  TREE_HEIGHT,
} from '../../constants';

export default function Lighting() {
  return (
    <>
      {/* Warm ambient fill */}
      <ambientLight intensity={AMBIENT_INTENSITY} color={COLOR_AMBIENT} />

      {/* Gold spotlight at tree center — makes gold particles glow */}
      <pointLight
        position={[0, TREE_HEIGHT / 2 - 1, 0]}
        intensity={GOLD_LIGHT_INTENSITY}
        color={COLOR_GOLD}
        distance={20}
        decay={2}
      />

      {/* Emerald accent from below */}
      <pointLight
        position={[5, -2, 5]}
        intensity={EMERALD_LIGHT_INTENSITY}
        color={COLOR_EMERALD}
        distance={15}
        decay={2}
      />
    </>
  );
}