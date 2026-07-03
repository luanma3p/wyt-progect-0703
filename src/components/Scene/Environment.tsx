import { COLOR_BG, COLOR_FOG } from '../../constants';

export default function Environment() {
  return (
    <>
      <color attach="background" args={[COLOR_BG]} />
      <fog attach="fog" args={[COLOR_FOG, 15, 40]} />
    </>
  );
}