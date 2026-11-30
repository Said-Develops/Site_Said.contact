/*
  Shaders GLSL de la scène d'accueil.
  - Blob : sphère douce déformée par du bruit simplex, dégradé pastel
    (bleu → violet → rose, les couleurs de l'ancien site) avec un bord nacré
  - Glow : halo pastel flou derrière le blob
*/

// Simplex noise 3D — Ian McEwan, Ashima Arts (licence MIT)
const simplex = /* glsl */ `
vec3 mod289(vec3 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x){ return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v){
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
`

/* ---------------------------------- BLOB ---------------------------------- */

export const blobVertex = /* glsl */ `
uniform float uTime;
uniform float uDistort;
uniform float uFrequency;
uniform vec2 uMouse;
uniform vec3 uPokeDir;  // direction of the cursor, in the shape's local space
uniform float uPoke;    // strength of the bulge toward the cursor
uniform float uRipple;  // ripple after a click

varying vec3 vNormal;
varying vec3 vView;
varying float vNoise;

${simplex}

float displacement(vec3 p){
  float t = uTime * 0.16;
  vec3 q = p * uFrequency + vec3(uMouse * 0.45, 0.0);
  float n = snoise(q + vec3(t, t * 0.8, -t * 1.1));
  n += 0.35 * snoise(q * 2.3 - vec3(t * 1.6));
  float d = n * uDistort;
  // The shape bulges toward the cursor
  float facing = max(dot(normalize(p), uPokeDir), 0.0);
  d += uPoke * pow(facing, 3.0);
  // Click: a wave that runs across the surface
  d += uRipple * sin(facing * 14.0 - uTime * 9.0) * 0.08;
  return d;
}

vec3 displace(vec3 p){
  return p + normalize(p) * displacement(p);
}

vec3 orthogonal(vec3 v){
  return normalize(abs(v.x) > abs(v.z) ? vec3(-v.y, v.x, 0.0) : vec3(0.0, -v.z, v.y));
}

void main(){
  vec3 n = normalize(position);
  vec3 t = orthogonal(n);
  vec3 b = normalize(cross(n, t));

  // On recalcule la normale à partir de deux points voisins déplacés
  float eps = 0.01;
  // The current point's deformation is computed once and reused
  float d0 = displacement(position);
  vec3 p0 = position + n * d0;
  vec3 p1 = displace(position + t * eps);
  vec3 p2 = displace(position + b * eps);
  vec3 dn = normalize(cross(p1 - p0, p2 - p0));
  if (dot(dn, n) < 0.0) dn = -dn;

  vNoise = d0;
  vNormal = normalize(normalMatrix * dn);
  vec4 mv = modelViewMatrix * vec4(p0, 1.0);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}
`

export const blobFragment = /* glsl */ `
uniform float uOpacity;
uniform float uShift;

varying vec3 vNormal;
varying vec3 vView;
varying float vNoise;

void main(){
  vec3 normal = normalize(vNormal);
  float facing = max(dot(normal, vView), 0.0);
  float fresnel = pow(1.0 - facing, 2.0);

  // Palette pastel de l'ancien site
  vec3 pink   = vec3(0.976, 0.659, 0.831); // #f9a8d4
  vec3 violet = vec3(0.769, 0.710, 0.992); // #c4b5fd
  vec3 blue   = vec3(0.576, 0.773, 0.992); // #93c5fd
  vec3 cyan   = vec3(0.647, 0.953, 0.988); // #a5f3fc

  // uShift décale la palette : < 0 plus rose, > 0 plus bleu
  float t = clamp(normal.y * 0.5 + 0.5 + uShift, 0.0, 1.0);
  vec3 color = mix(pink, violet, smoothstep(0.0, 0.55, t));
  color = mix(color, blue, smoothstep(0.45, 1.0, t));
  color = mix(color, cyan, smoothstep(0.05, 0.35, vNoise) * 0.4);

  vec3 lightDir = normalize(vec3(-0.4, 0.8, 0.6));
  float diffuse = dot(normal, lightDir) * 0.5 + 0.5;
  float spec = pow(max(dot(reflect(-lightDir, normal), vView), 0.0), 36.0);

  color *= 0.78 + 0.3 * diffuse;
  color += spec * 0.3;
  color = mix(color, vec3(1.0), fresnel * 0.6);

  gl_FragColor = vec4(color, uOpacity);
}
`

export const glowVertex = /* glsl */ `
varying vec2 vUv;
void main(){
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

export const glowFragment = /* glsl */ `
uniform float uOpacity;
uniform vec3 uColor;
varying vec2 vUv;
void main(){
  float d = length(vUv - 0.5) * 2.0;
  float a = pow(smoothstep(1.0, 0.0, d), 2.0);
  gl_FragColor = vec4(uColor, a * uOpacity);
}
`
