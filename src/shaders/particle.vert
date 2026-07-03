attribute float size;
attribute vec3 color;

varying vec3 vColor;
varying float vAlpha;

uniform float uTime;
uniform float uPixelRatio;
uniform float uParticleSize;

void main() {
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);

  // Distance-based size attenuation for perspective
  gl_PointSize = size * uParticleSize * uPixelRatio * (300.0 / -mvPosition.z);
  gl_PointSize = clamp(gl_PointSize, 0.5, 8.0);

  gl_Position = projectionMatrix * mvPosition;

  vColor = color;

  // Subtle time-based shimmer, varies per particle
  vAlpha = 0.7 + 0.3 * sin(position.x * 10.0 + uTime * 2.0 + position.y * 5.0);
}