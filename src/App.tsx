import { Canvas } from '@react-three/fiber';
import Controls from './components/UI/Controls';
import ChristmasTreeScene from './components/Scene/ChristmasTreeScene';
import { CAMERA_POSITION, CAMERA_FOV } from './constants';
import './App.css';

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      {/* UI overlay — rendered in React DOM tree */}
      <Controls />

      {/* 3D Canvas — rendered in separate R3F reconciler */}
      <Canvas
        camera={{ position: CAMERA_POSITION, fov: CAMERA_FOV }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
        }}
      >
        <ChristmasTreeScene />
      </Canvas>
    </div>
  );
}