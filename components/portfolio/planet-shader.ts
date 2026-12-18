/** Banded gas giant lit from one side, with a soft atmosphere, all computed on the GPU. */
export const planetVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vObject;
  void main() {
    vObject = position;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

export const planetFragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uLight;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vObject;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y),
      f.z
    );
  }

  float fbm(vec3 p) {
    float value = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amp * noise(p);
      p *= 2.0;
      amp *= 0.5;
    }
    return value;
  }

  void main() {
    vec3 p = normalize(vObject);
    float swirl = fbm(p * 3.0 + vec3(uTime * 0.02, 0.0, 0.0));
    float bands = sin(p.y * 7.0 + swirl * 1.8) * 0.5 + 0.5;
    vec3 deep = vec3(0.16, 0.08, 0.38);
    vec3 pink = vec3(0.95, 0.38, 0.62);
    vec3 teal = vec3(0.18, 0.78, 0.86);
    vec3 surface = mix(deep, pink, smoothstep(0.2, 0.7, bands));
    surface = mix(surface, teal, smoothstep(0.6, 0.95, swirl) * 0.4);

    vec3 normal = normalize(vNormal);
    float diffuse = clamp(dot(normal, normalize(uLight)) * 0.5 + 0.5, 0.0, 1.0);
    diffuse = pow(diffuse, 1.6);
    float rim = pow(1.0 - max(dot(normal, normalize(vView)), 0.0), 3.0);
    vec3 color = surface * (0.08 + diffuse * 1.15) + vec3(0.35, 0.75, 1.0) * rim * (0.35 + diffuse);
    gl_FragColor = vec4(color, 1.0);
  }
`;

export const ringVertex = /* glsl */ `
  varying vec2 vPos;
  void main() {
    vPos = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const ringFragment = /* glsl */ `
  varying vec2 vPos;
  void main() {
    float r = length(vPos);
    float stripes = sin(r * 60.0) * 0.5 + 0.5;
    float edge = smoothstep(1.35, 1.45, r) * (1.0 - smoothstep(2.05, 2.25, r));
    float gap = 1.0 - smoothstep(0.0, 0.05, abs(r - 1.82)) * 0.8;
    vec3 color = mix(vec3(0.55, 0.45, 0.95), vec3(0.95, 0.7, 0.85), stripes);
    gl_FragColor = vec4(color, edge * gap * (0.25 + stripes * 0.4));
  }
`;
