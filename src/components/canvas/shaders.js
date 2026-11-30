/*
  Shaders GLSL de la scène.
  - Blob : sphère déformée par du bruit simplex, reflets irisés sur les bords
  - Glow : halo lumineux derrière le blob (faux bloom, très léger)
  - Particles : poussière qui flotte et réagit au scroll
  - Plane : image de projet qui suit la souris et se tord selon sa vitesse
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

varying vec3 vNormal;
varying vec3 vView;
varying float vNoise;

${simplex}

float displacement(vec3 p){
  float t = uTime * 0.22;
  vec3 q = p * uFrequency + vec3(uMouse * 0.45, 0.0);
  float n = snoise(q + vec3(t, t * 0.8, -t * 1.1));
  n += 0.35 * snoise(q * 2.3 - vec3(t * 1.6));
  return n * uDistort;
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
  vec3 p0 = displace(position);
  vec3 p1 = displace(position + t * eps);
  vec3 p2 = displace(position + b * eps);
  vec3 dn = normalize(cross(p1 - p0, p2 - p0));
  if (dot(dn, n) < 0.0) dn = -dn;

  vNoise = displacement(position);
  vNormal = normalize(normalMatrix * dn);
  vec4 mv = modelViewMatrix * vec4(p0, 1.0);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}
`

export const blobFragment = /* glsl */ `
uniform float uTime;
uniform float uOpacity;
uniform float uHue;

varying vec3 vNormal;
varying vec3 vView;
varying float vNoise;

void main(){
  vec3 normal = normalize(vNormal);
  float facing = max(dot(normal, vView), 0.0);
  float fresnel = pow(1.0 - facing, 2.2);

  // Palette irisée : violet → cyan → citron
  vec3 violet = vec3(0.48, 0.36, 1.0);
  vec3 cyan   = vec3(0.24, 0.86, 1.0);
  vec3 lime   = vec3(0.78, 1.0, 0.35);
  float k = 0.5 + 0.5 * sin(vNoise * 5.0 + fresnel * 3.2 + uHue * 6.2831 + uTime * 0.15);
  vec3 irid = mix(mix(violet, cyan, smoothstep(0.0, 0.6, k)), lime, smoothstep(0.65, 1.0, k));

  vec3 lightDir = normalize(vec3(-0.5, 0.8, 0.6));
  float diffuse = max(dot(normal, lightDir), 0.0);
  float spec = pow(max(dot(reflect(-lightDir, normal), vView), 0.0), 48.0);

  vec3 core = vec3(0.025, 0.025, 0.04);
  vec3 cool = mix(violet, cyan, 0.45);
  vec3 color = core + irid * fresnel * 1.35 + cool * diffuse * 0.1 + spec * 0.75;
  color += cool * smoothstep(0.08, 0.35, vNoise) * 0.16;

  gl_FragColor = vec4(color, uOpacity);
}
`

/* ---------------------------------- GLOW ---------------------------------- */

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
  float a = pow(smoothstep(1.0, 0.0, d), 2.4);
  gl_FragColor = vec4(uColor * a, a * uOpacity);
}
`

/* -------------------------------- PARTICLES ------------------------------- */

export const particlesVertex = /* glsl */ `
uniform float uTime;
uniform float uPixelRatio;
uniform float uSize;
uniform float uScroll;
attribute float aRandom;
varying float vAlpha;

void main(){
  vec3 p = position;
  p.x += sin(uTime * 0.2 + aRandom * 6.2831) * 0.18;
  p.y += cos(uTime * 0.15 + aRandom * 12.0) * 0.18;
  // Parallaxe : les particules proches montent plus vite, et bouclent
  p.y = mod(p.y + uScroll * (0.4 + aRandom * 0.9) + 4.0, 8.0) - 4.0;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * uPixelRatio * (0.4 + aRandom) * (1.0 / -mv.z);
  vAlpha = 0.25 + 0.75 * aRandom;
}
`

export const particlesFragment = /* glsl */ `
uniform float uOpacity;
varying float vAlpha;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  gl_FragColor = vec4(vec3(0.93, 0.92, 0.89), a * vAlpha * uOpacity);
}
`

/* ------------------------------ PROJECT PLANE ----------------------------- */

export const planeVertex = /* glsl */ `
uniform vec2 uVelocity;
uniform float uAlpha;
varying vec2 vUv;
const float PI = 3.14159265;

void main(){
  vUv = uv;
  vec3 p = position;
  // L'image se courbe dans le sens du mouvement
  p.x -= sin(uv.y * PI) * uVelocity.x * 0.12;
  p.y -= sin(uv.x * PI) * uVelocity.y * 0.12;
  p.z += sin(uv.x * PI) * sin(uv.y * PI) * (1.0 - uAlpha) * 0.4;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`

export const planeFragment = /* glsl */ `
uniform sampler2D uTexture;
uniform float uAlpha;
uniform vec2 uVelocity;
uniform float uImageAspect;
uniform float uPlaneAspect;
varying vec2 vUv;

void main(){
  // "object-fit: cover" en shader
  vec2 ratio = vec2(
    min(uPlaneAspect / uImageAspect, 1.0),
    min(uImageAspect / uPlaneAspect, 1.0)
  );
  vec2 uv = vUv * ratio + (1.0 - ratio) * 0.5;
  uv = (uv - 0.5) * mix(0.78, 1.0, uAlpha) + 0.5;

  // Aberration chromatique liée à la vitesse
  vec2 shift = uVelocity * 0.025;
  float r = texture2D(uTexture, uv + shift).r;
  float g = texture2D(uTexture, uv).g;
  float b = texture2D(uTexture, uv - shift).b;

  // Révélation du bas vers le haut
  float edge = uAlpha * 1.2;
  float mask = 1.0 - smoothstep(edge - 0.2, edge, 1.0 - vUv.y);

  gl_FragColor = vec4(vec3(r, g, b), mask * min(uAlpha * 1.5, 1.0));
}
`
