varying vec3 vColor;
varying float vAlpha;

void main() {
  // Distance from center of the point sprite
  float dist = length(gl_PointCoord - vec2(0.5));

  // Soft circular falloff
  float alpha = 1.0 - smoothstep(0.35, 0.5, dist);

  // Brighter center, fading edges — creates a glow dot
  float brightness = 1.0 - smoothstep(0.0, 0.4, dist);
  vec3 finalColor = vColor * (0.5 + 0.5 * brightness);

  // Metallic highlight: tiny bright core
  float core = 1.0 - smoothstep(0.0, 0.15, dist);
  finalColor = mix(finalColor, vec3(1.0), core * 0.15);

  gl_FragColor = vec4(finalColor, alpha * vAlpha);
}