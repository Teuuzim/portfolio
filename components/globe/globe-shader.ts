/** Fresnel glow plus latitude/longitude lines, so the planet reads as a globe without a texture. */
export const globeVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

export const globeFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uGlow;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec2 vUv;

  float line(float value, float count, float width) {
    float cell = abs(fract(value * count - 0.5) - 0.5) / fwidth(value * count);
    return 1.0 - clamp(cell / width, 0.0, 1.0);
  }

  void main() {
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), normalize(vView)), 0.0), 2.4);
    float grid = max(line(vUv.x, 24.0, 0.9), line(vUv.y, 12.0, 0.9));
    vec3 color = uColor * (0.12 + grid * 0.55) + uGlow * fresnel * 1.15;
    float alpha = clamp(0.28 + grid * 0.35 + fresnel * 0.9, 0.0, 1.0);
    gl_FragColor = vec4(color, alpha);
  }
`;
