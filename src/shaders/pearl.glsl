precision highp float;
uniform vec2 resolution;
uniform float seconds;

float h(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float n(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(
    mix(h(i), h(i + vec2(1, 0)), f.x),
    mix(h(i + vec2(0, 1)), h(i + 1.), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float v = 0., a = .5;
  for (int i = 0; i < 5; i++) {
    v += a * n(p);
    p = p * 2.02 + vec2(1.7, 9.2);
    a *= .5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / resolution.y;
  uv = vec2(uv.x * 1.1 + uv.y * .35, uv.y * .55) * 1.21;
  float s = seconds * .035;
  vec2 q = vec2(fbm(uv + vec2(0., s)), fbm(uv + vec2(5.2, 1.3) - s));
  vec2 w = vec2(
    fbm(uv + 3.2 * q + vec2(1.7, 9.2) + s * 1.3),
    fbm(uv + 3.2 * q + vec2(8.3, 2.8) - s)
  );
  float f = fbm(uv + 3.6 * w);
  float sheen = pow(smoothstep(.42, .9, f), 2.2);
  float ridge = pow(1. - abs(sin(f * 9. + w.x * 4.)), 6.);
  vec3 base = mix(
    vec3(.80, .78, .745),
    vec3(.96, .95, .93),
    smoothstep(.15, .85, f)
  );
  vec3 ir = .5 + .5 * cos(6.2831 * (f * 1.3 + w.y * .8 + vec3(0., .33, .67)));
  vec3 c = base + (ir - .5) * .022 * (.3 + ridge) + sheen * .2 + ridge * .06;
  gl_FragColor = vec4(c * vec3(1., .99, .975), 1.);
}
