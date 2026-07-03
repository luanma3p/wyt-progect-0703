import Environment from './Environment';
import Lighting from './Lighting';
import Star from './Star';
import Particles from './Particles';
import PostProcessing from './PostProcessing';

export default function ChristmasTreeScene() {
  return (
    <>
      <Environment />
      <Lighting />
      <Star />
      <Particles />
      <PostProcessing />
    </>
  );
}