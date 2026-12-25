precision highp float;
uniform vec2 resolution;
uniform float seconds;
vec2 roundness = vec2(1.);

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(
    mix(hash(i), hash(i + vec2(1, 0)), f.x),
    mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x),
    f.y
  );
}

float softNoise(vec2 p) {
  return (noise(p) * 3. + noise(p * 2.02 + vec2(1.7, 9.2))) / 4.;
}

vec3 glow(vec3 c, vec2 p, vec3 color, float opacity, vec2 center, vec2 spread, vec2 drift, float growth, float duration) {
  float t = .5 - .5 * cos(3.14159 * seconds / duration);
  vec2 d = (p - center - drift * t) / (spread * roundness * mix(1., growth, t));
  return mix(c, color, opacity * exp(-.5 * dot(d, d)));
}

void main() {
  vec2 uv = vec2(gl_FragCoord.x, resolution.y - gl_FragCoord.y) / resolution;
  float aspect = resolution.x / resolution.y;
  vec2 field = vec2(uv.x * aspect * 1.5 + uv.y * .5, uv.y * 1.1);
  float s = seconds * .14;
  vec2 q = vec2(softNoise(field + vec2(0., s)), softNoise(field + vec2(5.2, 1.3) - s));
  vec2 w = vec2(
    softNoise(field + 1.6 * q + vec2(1.7, 9.2) + s * 1.3),
    softNoise(field + 1.6 * q + vec2(8.3, 2.8) - s)
  );

  // Moves less in the middle and at the bottom, where text sits, so it stays readable.
  float awayFromLogo = smoothstep(.08, .45, length((uv - .5) * vec2(aspect, 1.)));
  float awayFromSignOff = 1. - smoothstep(.6, 1., uv.y);
  vec2 bend = (w - .5) * .15 * awayFromLogo * awayFromSignOff;
  vec2 p = (uv + bend * vec2(1. / aspect, 1.)) * vec2(1180.000, 630.000);

  roundness = sqrt(vec2(1. / aspect, aspect) * vec2(1.873, 0.534));
  vec3 c = vec3(0.239, 0.098, 0.094);
  c = glow(c, p, vec3(0.455, 0.235, 0.235), 1.000, vec2(509.000, 3.500), vec2(230.700, 138.903), vec2(260.000, 70.000), 1.200, 8.000);
  c = glow(c, p, vec3(0.718, 0.557, 0.541), 0.620, vec2(1132.500, 13.000), vec2(178.834, 136.763), vec2(-220.000, 120.000), 0.850, 10.000);
  c = glow(c, p, vec3(0.725, 0.471, 0.345), 0.985, vec2(65.500, 502.000), vec2(231.355, 166.568), vec2(120.000, -110.000), 1.200, 9.000);
  c = glow(c, p, vec3(0.831, 0.627, 0.514), 0.815, vec2(239.000, 506.000), vec2(125.331, 121.519), vec2(-100.000, -130.000), 1.150, 11.000);
  c = glow(c, p, vec3(0.090, 0.086, 0.082), 0.680, vec2(877.000, 432.000), vec2(155.712, 120.136), vec2(-220.000, 120.000), 0.850, 10.000);
  c = glow(c, p, vec3(0.290, 0.173, 0.251), 0.395, vec2(650.500, 563.500), vec2(85.759, 100.560), vec2(260.000, 70.000), 1.200, 8.000);
  c = glow(c, p, vec3(0.718, 0.557, 0.541), 0.660, vec2(1142.500, 565.500), vec2(146.655, 122.892), vec2(-100.000, -130.000), 1.150, 11.000);
  c = glow(c, p, vec3(0.090, 0.086, 0.082), 0.407, vec2(493.500, 538.000), vec2(83.787, 110.641), vec2(120.000, -110.000), 1.200, 9.000);

  gl_FragColor = vec4(c, 1.);
}
