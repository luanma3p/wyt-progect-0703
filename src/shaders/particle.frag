varying vec3 vColor;
varying float vAlpha;

void main() {
  // ── Point sprite UV → centered coordinates ([-0.5, 0.5] range) ──
  vec2 centered = gl_PointCoord - vec2(0.5);
  float dist = length(centered);

  // ── Soft circular mask ──
  float alpha = 1.0 - smoothstep(0.35, 0.5, dist);

  // ── Bug8: Simulated spherical normal for metallic reflections ──
  // Treat the point sprite as a hemisphere: z = sqrt(r² - x² - y²)
  float rSq = 0.25; // radius squared = 0.5²
  float zSq = rSq - dist * dist;
  float z = sqrt(max(0.0, zSq));
  vec3 normal = normalize(vec3(centered.x, centered.y, z));

  // ── Fresnel / Rim lighting (metallic edge glow) ──
  // View direction is along +Z (looking at the point sprite)
  vec3 viewDir = vec3(0.0, 0.0, 1.0);
  float fresnel = pow(1.0 - abs(normal.z), 2.5);

  // ── Specular highlight (Blinn-Phong) ──
  // Simulated light coming from upper-right
  vec3 lightDir = normalize(vec3(0.6, 0.4, 0.8));
  vec3 halfVec = normalize(lightDir + viewDir);
  float specular = pow(max(0.0, dot(normal, halfVec)), 48.0);

  // ── Diffuse lighting ──
  float diffuse = max(0.3, dot(normal, lightDir));

  // ── Compose final color with metallic layers ──
  // Base: diffuse-lit color with soft center brightness
  vec3 baseColor = vColor * diffuse * (0.6 + 0.4 * (1.0 - smoothstep(0.0, 0.4, dist)));

  // Fresnel: gold-tinted edge glow (jewel reflection)
  vec3 fresnelColor = mix(vec3(1.0, 0.95, 0.7), vec3(0.3, 0.8, 0.5), 0.5);
  baseColor += fresnelColor * fresnel * 0.35;

  // Specular: bright metallic highlight at the light reflection point
  baseColor += vec3(1.0, 0.95, 0.8) * specular * 0.6;

  // Core highlight: tiny bright center for metallic sparkle
  float core = 1.0 - smoothstep(0.0, 0.12, dist);
  baseColor = mix(baseColor, vec3(1.0), core * 0.2);

  gl_FragColor = vec4(baseColor, alpha * vAlpha);
}