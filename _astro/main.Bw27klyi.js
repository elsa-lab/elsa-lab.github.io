var e=`
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
`,t=1.1,n=`#version 300 es
precision highp float; precision highp int;
uniform float uSize, uLight; out vec4 outColor;
${e}
vec3 nd(vec2 p) { vec2 i = floor(p), f = p - i, u = f * f * f * (f * (f * 6. - 15.) + 10.), v = 30. * f * f * (f * (f - 2.) + 1.);
  float a = hash(i), b = hash(i + vec2(1., 0.)), c = hash(i + vec2(0., 1.)), d = hash(i + vec2(1., 1.)), k = a - b - c + d;
  return vec3(a + (b - a) * u.x + (c - a) * u.y + k * u.x * u.y, v * (vec2(b - a, c - a) + k * u.yx)); }
const mat2 M = mat2(.8, -.6, .6, .8);
float rock(vec2 p, int oct) { float a = 0., b = 1.; vec2 d = vec2(0.); for (int i = 0; i < oct; i++) { vec3 n = nd(p); d += n.yz; a += b * n.x / (1. + dot(d, d)); b *= .5; p = M * p * 2.; } return a; }
/* 山的高度：右後方一座主峰，左邊一排矮的，前面是湖 */
float H(vec2 p, int oct) {
  vec2 q = p - vec2(1.3, 17.); float n = rock(p * .21 + vec2(3.7, 9.2), oct);
  float peak = 8.6 * exp(-pow(length(q * vec2(1., .72)) / 4.1, 1.15)), second = 4.6 * exp(-pow(length((p - vec2(-6.2, 19.)) * vec2(1., .7)) / 3.6, 1.3));
  float range = 2.1 * smoothstep(9., 20., p.y), shore = smoothstep(7.2, 12.5, p.y + 1.5 * (nd(vec2(p.x * .32, 7.)).x - .5));
  return shore * ((peak + second) * (.30 + .72 * n) + range * n + .25) - .28 + .25 * shore;
}
vec3 norm(vec3 p, float e) { float h = H(p.xz, 9); return normalize(vec3(h - H(p.xz + vec2(e, 0.), 9), e, h - H(p.xz + vec2(0., e), 9))); }
float march(vec3 o, vec3 d, float t, int steps, int oct) {
  for (int i = 0; i < steps; i++) { vec3 p = o + d * t; if (p.y > 10. && d.y > 0.) return -1.; float h = p.y - H(p.xz, oct); if (h < .0012 * t) return t; t += max(.004 * t, h * .38); if (t > 42.) break; }
  return -1.;
}
const vec3 SUN = vec3(-.856, .345, -.385);
float shade(vec3 p) { float t = .12, s = 1.; for (int i = 0; i < 26; i++) { vec3 q = p + SUN * t; float h = q.y - H(q.xz, 5); s = min(s, 9. * h / t); if (s < .01 || q.y > 10.) break; t += clamp(h * .8, .08, 1.2); } return smoothstep(0., 1., s); }
const vec2 MOON = vec2(.352, .462);
/* 四格各多少：青、珊瑚、冰白、深藍 */
vec4 sky(vec3 d) {
  float v = max(d.y / max(d.z, .05), 0.), a = d.x / max(d.z, .05); vec2 m = vec2(a, v) - MOON; float r = length(m), disc = smoothstep(.0645, .0620, r), sea = rock(m * 17. + 3.1, 5);
  if (uLight > .5) {
    vec4 c = vec4(.10 + .16 * exp(-v * 5.), .30 * exp(-v * 7.) * exp(-pow(a + .5, 2.) * 2.) + .06 * exp(-r * 6.), 0., .10 + .26 * smoothstep(.05, .75, v));
    return mix(c, vec4(0., .84 - .22 * sea, 0., .02), disc);
  }
  vec4 c = vec4(.36 * exp(-v * 6.) + .035, .46 * exp(-v * 7.5) * exp(-pow(a + .62, 2.) * 2.2), .10 * exp(-v * 9.), .46 * exp(-v * 2.4) + .10);
  vec2 g = vec2(a, v) * 58., id = floor(g); float h = hash(id + 11.3), b = fract(h * 91.7); vec2 at = vec2(fract(h * 37.1), fract(h * 71.9)) * .6 + .2;
  c.b += step(.90, h) * (.25 + .95 * b * b) * smoothstep(.16, .03, length(g - id - at)) * smoothstep(.10, .34, v) * (1. - disc);
  c += vec4(.20, .02, .10, .16) * exp(-r * 7.) * (1. - disc);
  return mix(c, vec4(.10, .20, .62 + .42 * (1. - sea), .10), disc);
}
vec4 land(vec3 p, vec3 d, float t) {
  float e = .0016 * t; vec3 n = norm(p, e), big = norm(p, .22); float lit = max(dot(n, SUN), 0.) * shade(p + n * .02) * mix(.50, 1., smoothstep(.2, 3.4, p.y)), up = .5 + .5 * n.y, high = smoothstep(.7, 4.2, p.y);
  float snow = smoothstep(.44, .70, n.y + .20 * (nd(p.xz * 5.).x - .5) + .12 * smoothstep(1., 6., p.y)), al = mix(.095, 1., snow), fog = 1. - exp(-t * t / 1900.), mist = exp(-max(p.y, 0.) * 2.4) * .42;
  if (uLight > .5) {
    float dark = 1. - lit; vec4 c = vec4(al * dark * .30 * up + (1. - al) * .22, al * lit * .62 * high + (1. - al) * lit * .30, (1. - al) * (.38 + .50 * dark) + al * dark * dark * .10, al * dark * .34 + (1. - al) * .20);
    return mix(c, vec4(.18, .07, 0., .16), clamp(fog * .6 + mist, 0., .92));
  }
  float moon = max(dot(n, vec3(.62, .60, -.50)), 0.);
  vec4 c = vec4(al * (up * .05 + moon * .16), al * lit * 1.55 * mix(.45, 1., high), al * lit * .80 + al * moon * .05, al * (up * .20 + moon * .24) + .012);
  return mix(c, vec4(.26, .04, .05, .26), clamp(fog * .50 + mist, 0., .95));
}
/* 一棵樅樹：從樹腳往上的一片剪影 */
float fir(vec2 p, vec2 b, float h, float px) {
  vec2 q = (p - b) / h; if (q.y < -.02 || q.y > 1.02 || abs(q.x) > .3) return 0.; float a = abs(q.x), y = q.y + a * .55, n = 13., s = fract(y * n + .15 * sin(b.x * 40. + floor(y * n) * 2.4)), w = .205 * pow(max(1. - y, 0.), .86) * (.42 + .62 * (1. - s)) + .004;
  w *= .82 + .36 * nd(p * vec2(150., 46.) / (1. + h)).x + .16 * nd(p * 90. + 5.).x; float body = smoothstep(w + px / h, w - px / h, a) * smoothstep(.10, .115, y + .012 * sin(q.x * 90.));
  return max(body, smoothstep(.011 + px / h, .011, a) * step(q.y, .3));
}
/* 遠岸的一排樹 */
float line(vec2 p, float px) { float a = 0.; for (int k = 0; k < 2; k++) { float g = k == 0 ? 34. : 21.; float i = floor(p.x * g + float(k) * .37); for (float j = -1.; j < 2.; j++) { float r = hash(vec2(i + j, 5. + float(k))); a = max(a, fir(p, vec2((i + j + .5 - float(k) * .37 + (r - .5) * .5) / g, -.004), (.030 + .052 * r) * (.55 + .9 * nd(vec2((i + j) * .17, 3.)).x), px)); } } return a; }

vec4 look(vec3 o, vec3 d, float from) { float t = march(o, d, from, 150, 6); return t > 0. ? land(o + d * t, d, t) : sky(d); }
const float FOV = .56, TILT = .27, SHORE = .046;
/* 對岸的小屋：兩扇亮著的窗 */
vec4 hut(vec2 p, float px, out float m) {
  vec2 q = p - vec2(.455, 0.); float e = px * .8, a = abs(q.x), wall = smoothstep(e, -e, a - .052) * smoothstep(-e, e, q.y + .012) * smoothstep(e, -e, q.y - .046), roof = smoothstep(e, -e, a * .82 + q.y - .096) * smoothstep(-e, e, q.y - .040), cap = roof * smoothstep(-e, e, a * .82 + q.y - .080);
  float pipe = smoothstep(e, -e, abs(q.x - .027) - .006) * smoothstep(-e, e, q.y - .05) * smoothstep(e, -e, q.y - .098), glass = smoothstep(e, -e, max(abs(a - .024) - .0095, abs(q.y - .023) - .0105)) * (1. - .75 * smoothstep(e, -e, min(abs(a - .024), abs(q.y - .023)) - .0012));
  m = max(max(wall, roof), pipe); vec4 c = mix(vec4(.015, .03, .01, .03), uLight > .5 ? vec4(.10, .02, 0., .12) : vec4(.20, .10, .24, .26), cap); if (uLight > .5) c = mix(vec4(.10, .22, .62, .16), c, cap);
  return mix(c, uLight > .5 ? vec4(0., .55, 0., 0.) : vec4(.0, 1.25, .85, 0.), glass); }

void main() {
  vec2 uv = (gl_FragCoord.xy / uSize * 2. - 1.) * ${t.toFixed(1)}; float px = 2. * ${t.toFixed(1)} / uSize, up = uv.y + TILT + SHORE, m; vec3 o = vec3(0., .30, 0.), d = normalize(vec3(uv.x * FOV, (uv.y + TILT) * FOV, 1.)); vec4 c, bark = uLight > .5 ? vec4(.26, 0., .70, .36) : vec4(.020, .008, .003, .022);
  if (up < 0.) {
    // 湖：把視線反射上去再看一次
    float t = -o.y / d.y; vec3 p = o + d * t; float near = smoothstep(.0, .7, -up), amp = .0045 + .030 * near;
    vec2 w1 = nd(p.xz * vec2(2.4, 9.)).yz, w2 = nd(p.xz * vec2(7., 27.) + 4.).yz, w3 = nd(p.xz * vec2(19., 80.) + 9.).yz;
    vec3 n = normalize(vec3((w1.x * .5 + w2.x * .35) * amp, 1., (w1.y * .7 + w2.y * .5 + w3.y * .22) * amp)), r = reflect(d, n); r.y = abs(r.y);
    float F = mix(.42, .97, pow(1. - max(dot(-d, n), 0.), 3.)); c = look(vec3(p.x, .004, p.z), r, .6); vec2 q = r.xy / r.z / FOV; q.x = mix(uv.x, q.x, .55); q.y -= SHORE; c = mix(c, bark, line(q, px * 2.) * .94); vec4 h = hut(q, px * 1.6, m); c = mix(c, h, m);
    c = uLight > .5 ? c * F + vec4(.20, 0., .10, .16) * (1. - F) * 1.5 : c * F * vec4(.74, .60, .56, .80) + vec4(.040, 0., 0., .045) * (1. - F);
    float edge = exp(up * 60.); c = mix(c, uLight > .5 ? vec4(.06, .02, 0., .05) : vec4(.20, .06, .16, .20), edge * .55);
  } else { c = look(o, d, 6.4); c = mix(c, bark, line(vec2(uv.x, up), px) * .97); vec4 h = hut(vec2(uv.x, up), px, m); c = mix(c, h, m); }
  if (uLight < .5) { vec2 q = vec2(uv.x - .455, abs(up) - .02); c += vec4(0., .12, .04, 0.) * exp(-dot(q, q) * 150.); }
  // 近岸：左下角一塊積雪的坡與幾棵大樹
  float bank = -.70 + .22 * smoothstep(-.35, -1.05, uv.x) - .62 * smoothstep(-.42, .30, uv.x) + .025 * nd(uv * 9.).x + .012 * nd(uv * 40.).x, g = smoothstep(px, -px, uv.y - bank);
  float a = max(max(fir(uv, vec2(-.70, -.62), 1.26, px), fir(uv, vec2(-.93, -.60), .86, px)), max(fir(uv, vec2(-.47, -.70), .66, px), fir(uv, vec2(-.30, -.76), .34, px))); a = max(a, g);
  float body = max(max(fir(uv, vec2(-.70, -.62), 1.26, px), fir(uv, vec2(-.93, -.60), .86, px)), max(fir(uv, vec2(-.47, -.70), .66, px), fir(uv, vec2(-.30, -.76), .34, px)));
  float rim = body * (1. - max(max(fir(uv + vec2(.008, .012), vec2(-.70, -.62), 1.26, px), fir(uv + vec2(.007, .011), vec2(-.93, -.60), .86, px)), max(fir(uv + vec2(.006, .009), vec2(-.47, -.70), .66, px), fir(uv + vec2(.004, .006), vec2(-.30, -.76), .34, px))));
  float drift = rock(uv * vec2(3., 7.) + 2., 6), lip = exp(-(bank - uv.y) * 22.), deepen = smoothstep(.0, .45, bank - uv.y);
  vec4 white = uLight > .5 ? vec4(.16, .03, .02, .22) * (.5 + .9 * drift) : (vec4(.12, .035, .07, .17) * (.35 + .9 * drift) + vec4(.20, .06, .22, .22) * lip) * (1. - .55 * deepen);
  vec4 wood = uLight > .5 ? mix(vec4(.34, 0., .95, .46), vec4(.12, 0., .06, .16), rim * .8) : vec4(.012, .004, .002, .014) + vec4(.24, .05, .20, .28) * rim * (.35 + .9 * nd(uv * 46.).x);
  c = mix(mix(c, white, g), wood, body);
  outColor = clamp(c, 0., 1.);
}`,r=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
#define TAU 6.28318530718
uniform vec2 uRes, uMid; uniform float uR, uFar, uLight, uTurn; uniform mat3 uEye;
${e}`,i=r+`
out vec4 outColor; uniform sampler2D uPic; uniform vec3 uInk[4], uSpark; uniform vec4 uScan; uniform float uGap, uMelt, uSpoil, uPitch, uWave, uTick, uTicks, uTexel, uArm;
const vec2 DIR[4] = vec2[4](vec2(1., 0.), vec2(.70710678, .70710678), vec2(0., 1.), vec2(-.70710678, .70710678));
/* 線化成畫：從右邊往左邊推過去。化開的地方四張也貼在一起 */
float fuse(vec2 p) { p = clamp(p, -1.1, 1.1); return smoothstep(-.17, .17, uMelt * 1.70 - .35 - (.5 - .42 * p.x - .20 * p.y)); }
/* 薄片像絲一樣微微起伏 */
float swell(vec2 p, float k, out vec2 g) { float a = p.x * 2.1 + p.y * 1.2 + k * 1.9 + uTurn, b = p.y * 2.5 - p.x * 1.5 + k * 2.7 - 2. * uTurn; g = vec2(2.1 * cos(a) - .9 * cos(b), 1.2 * cos(a) + 1.5 * cos(b)) * uWave; return (sin(a) + .6 * sin(b)) * uWave; }

void main() {
  vec2 q = (gl_FragCoord.xy - uMid) / uR; vec3 o = uEye[2] * uFar, d = normalize(uEye[0] * q.x + uEye[1] * q.y - uEye[2] * uFar); float px = 1. / uR;
  vec3 col = vec3(0.); float see = 1.; if (dot(q, q) > 5.) { outColor = vec4(0.); return; }
  vec3 V = -d, L = normalize(vec3(-.35, .62, .70)), Hv = normalize(L + V);
  for (int i = 0; i < 4; i++) {
    float k = float(i), z0 = (1.5 - k) * uGap, m; vec2 g, p = o.xy + d.xy * (-o.z / d.z); m = fuse(p); p = o.xy + d.xy * ((z0 * (1. - m) - o.z) / d.z);
    for (int j = 0; j < 3; j++) { m = 1. - fuse(p); p = o.xy + d.xy * ((z0 * m + swell(p, k, g) * (.12 + .88 * m) - o.z) / d.z); }
    vec2 t = DIR[i], n = vec2(-t.y, t.x); float s = dot(p, t), w = dot(p, n), id = floor(w / uPitch), wc = (id + .5) * uPitch; if (abs(wc) > 1.) continue;
    float odd = mod(id, 2.), r1 = hash(vec2(id, 7. * k + 1.)), r2 = hash(vec2(id, 7. * k + 2.)), end = min(1., 1.41421356 - abs(wc)), over = abs(s) - end, out1 = smoothstep(-px, px, over), sc = clamp(s, -end, end);
    float loose = (.50 + .22 * r2) * uArm, arm = over > 0. ? exp(-over / uArm * (3.2 + 2.2 * r1)) * (1. - smoothstep(loose * .66, loose, over)) : 1.; if (arm < .004) continue;
    float melt = (1. - m) * (1. - out1), f = w - wc;
    // 掃描：一條接一條，去一趟、再從另一頭回一趟
    float row = wc * .5 + .5; if (i > 0) row = 1. - row; float u = .80 * row + .20 * (clamp(s / end, -1.2, 1.2) * .5 + .5), go = uScan[i] - u, back = uScan[i] - 1.03 - (1. - u), done = smoothstep(0., .008, go), twice = smoothstep(0., .008, back);
    vec2 pos = t * sc + n * mix(wc, w, melt); float spoil = smoothstep(-.10, .10, uSpoil * 1.5 - .25 - (.5 + .30 * pos.x + .22 * pos.y + .16 * sin(pos.x * 5. + pos.y * 3.) * .5)), once = done * (1. - spoil), clean = twice * (1. - spoil);
    // 湖面輕輕晃：只晃水，不晃近岸的樹跟雪坡
    float deep = smoothstep(0., .05, -.330 - pos.y) * smoothstep(0., .10, pos.x + .17 - 1.25 * max(0., -.60 - pos.y));
    vec2 uv = (pos + vec2((sin(pos.y * 74. + 22. * uTurn) + .7 * sin(pos.y * 131. - 31. * uTurn + pos.x * 5.)) * (.0016 + .006 * max(0., -.33 - pos.y)) * deep, 0.)) / ${(2*t).toFixed(1)} + .5; float good = textureLod(uPic, uv, max(log2(uTexel * px), 0.))[i], low = textureLod(uPic, uv, 4.8)[i], mid = textureLod(uPic, uv, 3.4)[i]; good = mix(good, low, out1); // 線頭用糊掉的顏色，邊上剛好有一顆星也不會拖成一條亮線
    // 髒的時候：每條線斷成一截一截，粗細亂跳，蓋著一層霧
    float cell = sc / (uPitch * 1.5) + r1 * 9., h0 = hash(vec2(id + 61. * k, floor(cell) + 17. * mod(floor(uTick), uTicks))), h1 = hash(vec2(id + 61. * k, floor(cell) + 17. * mod(floor(uTick) + 1., uTicks))), h = mix(h0, h1, smoothstep(0., 1., fract(uTick)));
    float grain = pow(h, 3.2), bad = low * .74 + .03 + (.16 + .62 * low) * grain, val = mix(mix(bad, mid * .92 + .16 * grain, once), good, clean); f += (h - .5) * uPitch * .5 * (1. - max(clean, .7 * once)) * (1. - melt);
    float wide = mix(.13 + .77 * sqrt(clamp(val, 0., 1.)), 1.02, melt), hw = uPitch * .5 * wide, cov = mix(smoothstep(hw + px * .7, hw - px * .7, abs(f)), 1., melt), x = clamp(f / hw, -1., 1.);
    float cyl = mix(1.27 * sqrt(max(1. - x * x, 0.)), 1., .86 * melt), lum = val / wide * cyl;
    // 絲光：沿著線的方向看反光
    vec3 T = normalize(vec3(t, dot(g, t))); float th = dot(T, Hv), sheen = pow(max(1. - th * th, 0.), 40.) * (1. - .75 * melt) * (.25 + .75 * clean);
    lum *= 1. + .85 * sheen;
    // 掃描的亮頭與後面拖的一小段
    float tail = done * exp(-max(go, 0.) * 26.) + twice * exp(-max(back, 0.) * 26.), head = done * exp(-max(go, 0.) * 120.) + twice * exp(-max(back, 0.) * 120.);
    vec3 c = uInk[i] * lum + (uInk[i] * tail * mix(1.1, .8, uLight) + uSpark * 2.4 * head) * (1. - melt) * (1. - melt);
    c *= arm * (1. - .45 * out1); col += c * cov * see; see *= 1. - cov * (.52 - .22 * uArm) * (1. - melt) * (1. - out1 * .7) * (1. - uLight);
  }
  outColor = vec4(col, 1.);
}`,a=r+`
out vec4 outColor; uniform sampler2D uCloth; uniform float uGlow, uBaked, uGrain; uniform vec3 cBg, cSky; uniform vec4 uKeep;
float edge(vec2 k, float v) { float t = clamp((v - k.x) / (k.y - k.x), 0., 1.); return t * t * (3. - 2. * t); }
vec3 cubic(vec2 uv, float lod) {
  vec2 sz = vec2(textureSize(uCloth, int(lod))), x = uv * sz - .5, f = fract(x), i = x - f, f2 = f * f, f3 = f2 * f;
  vec2 w0 = (1. - f) * (1. - f) * (1. - f) / 6., w1 = (4. - 6. * f2 + 3. * f3) / 6., w3 = f3 / 6., w2 = 1. - w0 - w1 - w3, g0 = w0 + w1, g1 = w2 + w3, a = (i - .5 + w1 / g0) / sz, b = (i + 1.5 + w3 / g1) / sz;
  return ((textureLod(uCloth, a, lod) * g0.x + textureLod(uCloth, vec2(b.x, a.y), lod) * g1.x) * g0.y + (textureLod(uCloth, vec2(a.x, b.y), lod) * g0.x + textureLod(uCloth, b, lod) * g1.x) * g1.y).rgb; }
void main() {
  vec2 uv = gl_FragCoord.xy / uRes; vec3 c = textureLod(uCloth, uv, 0.).rgb; float e = uRes.y > uRes.x ? .055 : .09, rim = smoothstep(0., e, uv.y) * smoothstep(0., e, 1. - uv.y) * smoothstep(0., .035, uv.x) * smoothstep(0., .035, 1. - uv.x), hem = rim * edge(uKeep.xy, uv.x) * edge(uKeep.zw, 1. - uv.y), alpha; c *= hem;
  if (uLight < .5) {
    float far = length((gl_FragCoord.xy - uMid) / uR); vec3 glow = far < 2.6 ? (cubic(uv, 3.) * .45 + cubic(uv, 5.) * .75 + cubic(uv, 6.) * .8) / 2. : vec3(0.);
    glow = glow * glow / (glow + .22); c += glow * uGlow * hem + cSky * exp(-far * far * 1.3) * .07 * rim;
    c = c / (1. + max(vec3(0.), c - .55) * .58); c = pow(max(c, 0.), vec3(1. / 2.2)); alpha = min(1., max(c.r, max(c.g, c.b)));
  } else {
    // 淺色底是印在紙上：四格顏色一層一層吃掉光
    vec3 T = exp(-c); float least = min(T.r, min(T.g, T.b)); alpha = 1. - least; vec3 paper = cBg; c = pow(paper * T, vec3(1. / 2.2)) - pow(paper, vec3(1. / 2.2)) * least; alpha = 1. - least;
    vec3 want = pow(paper * T, vec3(1. / 2.2)), base = pow(paper, vec3(1. / 2.2)); vec3 keep = want / base; least = min(keep.r, min(keep.g, keep.b)); alpha = 1. - least; c = want - base * least;
  }
  c += (hash(gl_FragCoord.xy) - .5) / 255. * uGrain * step(.002, alpha);
  if (uBaked > .5) { c += pow(cBg, vec3(1. / 2.2)) * (1. - alpha); alpha = 1.; }
  outColor = vec4(c, alpha);
}`,o=18,s=10,c=[{dpr:2,most:24e5},{dpr:1.6,most:17e5},{dpr:1.3,most:11e5},{dpr:1,most:75e4},{dpr:.8,most:42e4}],l={dark:{"--c-bg":`#05080F`,"--topic-cv":`#5FD4E8`,"--c-hot":`#FF9077`,"--sky-horizon":`#0D3355`,"--sky-halo":`#3E86D8`},light:{"--c-bg":`#F1F4F8`,"--topic-cv":`#0A6F88`,"--c-hot":`#B2402A`,"--sky-horizon":`#C9D8E8`,"--sky-halo":`#8FB2DC`},both:{"--elsa-accent":`#2F53A0`,"--elsa-accent-lt":`#BFE0FF`,"--elsa-hot":`#E0664C`,"--elsa-info":`#3FA9C4`}},u=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),d=(e,t)=>e.map(e=>e*t),f=(e,t,n)=>Math.min(n,Math.max(t,e)),p=(e,t,n)=>{let r=f((n-e)/(t-e),0,1);return r*r*(3-2*r)},m=(e,t,n)=>{let r=f((n-e)/(t-e),0,1);return r*r*r*(r*(r*6-15)+10)},h=`opacity 700ms ease`;function g(e=64){let t=e,n=0,r=!1,i=0;return a=>(i+=a,a>14?(n||=a,t>e/4?t/=2:a>n*.7&&(r=!0)):(n=0,a<6&&(t*=2)),t=Math.min(256,r||i>1200?Math.max(192,t):t))}function ee(e,t){let n=e,r=0,i=0,a=0,o=null,s=!1,c=8,l=0,u=12;return(d,f=d)=>{if(o){let e=d>o.ms*.92&&d<40;return e&&++a<2||(e&&(n=o.tier,l=u,u=Math.min(108,u*3)),o=null,a=r=0),n}if(l&&l--,i=d<18||f<10?i+1:d>21?0:i,s&&i>8&&(c=8),i>c&&(i=0,s=n>e)&&n--,d<=21||f<d*.5)return r=0,n;if(++r<2)return n;if(n<t&&(!l||s||d>55))o={tier:n,ms:d},s&&(c=Math.min(216,c*3)),s=!1,n=d>55?t:n+1;else if(d>55&&r>8)return-1;return n}}var _=(e,t)=>e.map(e=>-Math.log(Math.max(e,.012))*t);function te(e){let t=getComputedStyle(e),n=Object.assign(document.createElement(`canvas`),{width:1,height:1}).getContext(`2d`,{willReadFrequently:!0}),r=(e,t)=>(n.fillStyle=t,n.fillStyle=e||t,n.fillRect(0,0,1,1),[...n.getImageData(0,0,1,1).data.slice(0,3)].map(e=>(e/255)**2.2)),i=e.closest(`[data-theme]`)?.dataset.theme===`light`?`light`:`dark`,a=e=>r(t.getPropertyValue(e).trim(),l[i][e]??l.both[e]),o=a(`--c-bg`),s=o[0]*.21+o[1]*.72+o[2]*.07<.18,c=[1,1,1],f=a(`--elsa-accent-lt`),p=a(`--topic-cv`),m=a(`--c-hot`),h=u(a(`--sky-horizon`),a(`--sky-halo`),.55);return s?{light:0,bg:o,inks:[d(p,1.05),d(m,1.05),u(f,c,.5),d(h,1.25)],spark:u(f,c,.4),sky:a(`--sky-horizon`),glow:.26}:{light:1,bg:o,inks:[_(u(a(`--elsa-info`),p,.4),1),_(u(a(`--elsa-hot`),m,.15),1.1),_([.03,.055,.1],.62),_(u(a(`--elsa-accent`),f,.2),.9)],spark:_(a(`--elsa-hot`),1.1),sky:a(`--sky-horizon`),glow:0}}function v(e,r={}){let o=r.at??(matchMedia(`(prefers-reduced-motion: reduce)`).matches?10:void 0),s=o!==void 0,l=document.createElement(`canvas`);l.setAttribute(`aria-hidden`,`true`),l.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:${h}`;let u={ready:Promise.resolve(!1),setProgress(){},pause(){},resume(){},dispose(){},seek(){},stats:()=>({})},d=l.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`,preserveDrawingBuffer:s}),_=()=>(l.remove(),d?.getExtension(`WEBGL_lose_context`)?.loseContext(),setTimeout(()=>e.dispatchEvent(new Event(`fx:gone`))),u);if(!d||!(d.getExtension(`EXT_color_buffer_float`)||d.getExtension(`EXT_color_buffer_half_float`)))return _();let v=d.getExtension(`WEBGL_debug_renderer_info`),y=String(d.getParameter(v?v.UNMASKED_RENDERER_WEBGL:d.RENDERER));if(!s&&/swiftshader|llvmpipe|software|basic render/i.test(y))return _();getComputedStyle(e).position===`static`&&(e.style.position=`relative`),e.append(l);let b=d.getExtension(`KHR_parallel_shader_compile`),x=e=>{let t=d.createProgram();for(let[n,r]of[[d.VERTEX_SHADER,`#version 300 es
void main() { vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2. - 1., 0., 1.); }`],[d.FRAGMENT_SHADER,e]]){let e=d.createShader(n);d.shaderSource(e,r),d.compileShader(e),d.attachShader(t,e)}return d.linkProgram(t),{p:t,u:{}}},S=x(n),C=x(i),w=x(a),ne=[S,C,w];d.flush();let re=()=>!b||ne.every(({p:e})=>d.getProgramParameter(e,b.COMPLETION_STATUS_KHR));function T(){for(let e of ne){if(!d.getProgramParameter(e.p,d.LINK_STATUS))throw Error(d.getAttachedShaders(e.p).map(e=>d.getShaderInfoLog(e)).join(`
`)||d.getProgramInfoLog(e.p)||`link`);for(let t=d.getProgramParameter(e.p,d.ACTIVE_UNIFORMS);t--;){let n=d.getActiveUniform(e.p,t).name.replace(`[0]`,``);e.u[n]=d.getUniformLocation(e.p,n)}}d.bindVertexArray(d.createVertexArray())}let ie=matchMedia(`(max-width: 47.99rem)`).matches,ae=matchMedia(`(pointer: coarse)`).matches,E=ie?896:1536,oe=d.createTexture(),se=d.createFramebuffer(),ce=d.createTexture(),le=d.createFramebuffer(),D=0,O=64,ue=null,k=null,A=0,j=0,M=r.level??(!s&&(ie||ae||(navigator.hardwareConcurrency||8)<=4)?1:0),de=ee(M,c.length-1),N=te(e),P=0,F=0,I=o??r.from??10,et=!1,tt=``,L=0,R=0,z=!0,B=!0,V=!document.hidden,H=!1,U=!1,W=0,nt=0,G=0,K=0,q=16.7,rt,it=0,at=0,ot=0,st=0,J,ct=new Promise(e=>J=e),lt=(e,t,n,r)=>{d.bindTexture(d.TEXTURE_2D,e),d.texImage2D(d.TEXTURE_2D,0,d.RGBA16F,n,r,0,d.RGBA,d.HALF_FLOAT,null);for(let[e,t]of[[d.TEXTURE_MIN_FILTER,d.LINEAR_MIPMAP_LINEAR],[d.TEXTURE_MAG_FILTER,d.LINEAR],[d.TEXTURE_WRAP_S,d.CLAMP_TO_EDGE],[d.TEXTURE_WRAP_T,d.CLAMP_TO_EDGE]])d.texParameteri(d.TEXTURE_2D,e,t);if(d.bindFramebuffer(d.FRAMEBUFFER,t),d.framebufferTexture2D(d.FRAMEBUFFER,d.COLOR_ATTACHMENT0,d.TEXTURE_2D,e,0),d.checkFramebufferStatus(d.FRAMEBUFFER)!==d.FRAMEBUFFER_COMPLETE&&!d.isContextLost())throw Error(`framebuffer`)};function ut(){if(k){let e=performance.now()-A;if(d.getSyncParameter(k,d.SYNC_STATUS)!==d.SIGNALED&&e<250)return!1;d.deleteSync(k),k=null,A&&(O=ue(e))}return D>=E||(D||(lt(oe,se,E,E),O=64,ue=g(O)),d.bindFramebuffer(d.FRAMEBUFFER,se),d.viewport(0,0,E,E),d.disable(d.BLEND),d.enable(d.SCISSOR_TEST),d.useProgram(S.p),d.uniform1f(S.u.uSize,E),d.uniform1f(S.u.uLight,N.light),d.scissor(0,D,E,O),d.drawArrays(d.TRIANGLES,0,3),d.disable(d.SCISSOR_TEST),(D+=O)<E?(k=d.fenceSync(d.SYNC_GPU_COMMANDS_COMPLETE,0),d.flush(),A=performance.now(),!1):(d.bindTexture(d.TEXTURE_2D,oe),d.generateMipmap(d.TEXTURE_2D),!0))}function Y(){let t=e.getBoundingClientRect();if(P=t.width,F=t.height,!P||!F)return!1;let n=c[M],r=devicePixelRatio||1,i=s?r:Math.min(Math.max(r,1.5),n.dpr,Math.sqrt(n.most/(P*F))),a=Math.max(2,Math.round(P*i)),o=Math.max(2,Math.round(F*i));return tt===`${a}×${o}`||(l.width=a,l.height=o,tt=`${a}×${o}`,lt(ce,le,a,o)),!0}function dt(){let e=P/F,t=e<1&&r.focus!==`center`?`low`:r.focus??(e>1.8?`right`:`center`);return t===`right`||t===`left`?{x:t===`left`?.305:.695,y:.5,r:Math.min(F*.365,Math.max(P*.1825,e>1.1?Math.min(F*.292,P*.232):0)),gap:1,arm:1,keep:t===`left`?[.615,.545,-2,-1]:[.385,.455,-2,-1]}:t===`low`?{x:.5,y:.7,r:Math.min(F*.25,P*.335),gap:.86,arm:.6,keep:[-2,-1,.385,.45]}:{x:.5,y:.5,r:Math.min(F*.385,P*.24),gap:1,arm:1,keep:[-2,-1,-2,-1]}}function en(){if(!P||!F)return;let e=N,n=I/18*Math.PI*2,i=dt(),a=l.height/F,o=I,s=p(0,.7,R),c=1-p(0,.55,s),u=m(.8,3.6,o)*(1-.76*m(4.4,8.4,o))*(1-m(12.2,14.2,o))*c,h=m(.8,3.8,o)*(1-m(4.6,8.8,o))*c,g=m(.8,3.6,o)*(1-m(10.2,13.8,o))*c,ee=Math.max(p(8,11.8,o)*(1-p(14.5,17,o)),p(.35,1,s)),_=m(14.7,17.9,o)*(1-s),te=[0,1,2,3].map(e=>Math.max(2.48*f((o-1.4-e*.22)/9.9,0,1),2.48*f(s*1.5-e*.03,0,1))-.06),v=-.1-.5*g-.2*h+.03*Math.sin(n)+it*.06,y=.05+.15*g+.012*Math.cos(n)-at*.04,b=[Math.sin(v)*Math.cos(y),Math.sin(y),Math.cos(v)*Math.cos(y)],x=Math.hypot(b[2],b[0]),S=[b[2]/x,0,-b[0]/x],ne=[b[1]*S[2]-b[2]*S[1],b[2]*S[0]-b[0]*S[2],b[0]*S[1]-b[1]*S[0]],re=t=>{d.useProgram(t.p);let r=t.u;d.uniform2f(r.uRes,l.width,l.height),d.uniform2f(r.uMid,i.x*l.width,(1-i.y)*l.height+.05*u*i.r*a),d.uniform1f(r.uR,i.r*a*(1+.06*s-.09*u)),d.uniform1f(r.uFar,5.2),d.uniform1f(r.uLight,e.light),d.uniform1f(r.uTurn,n),d.uniformMatrix3fv(r.uEye,!1,[...S,...ne,...b])};d.viewport(0,0,l.width,l.height),d.disable(d.BLEND),d.activeTexture(d.TEXTURE0),d.bindFramebuffer(d.FRAMEBUFFER,le),re(C);let T=C.u;d.bindTexture(d.TEXTURE_2D,oe),d.uniform1i(T.uPic,0),d.uniform3fv(T.uInk,e.inks.flat()),d.uniform3fv(T.uSpark,e.spark),d.uniform4fv(T.uScan,te),d.uniform1f(T.uGap,.04+.56*u*i.gap),d.uniform1f(T.uArm,i.arm*(1-.78*h)),d.uniform1f(T.uMelt,ee),d.uniform1f(T.uSpoil,_),d.uniform1f(T.uPitch,2/Math.round(f(i.r/3.6,36,76))),d.uniform1f(T.uWave,.022*(.35+.65*g)),d.uniform1f(T.uTick,o*6),d.uniform1f(T.uTicks,108),d.uniform1f(T.uTexel,E/(2*t)),d.drawArrays(d.TRIANGLES,0,3),d.bindFramebuffer(d.FRAMEBUFFER,null),d.bindTexture(d.TEXTURE_2D,ce),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,e.light?d.LINEAR:d.LINEAR_MIPMAP_LINEAR),e.light||d.generateMipmap(d.TEXTURE_2D),re(w),T=w.u,d.uniform1i(T.uCloth,0),d.uniform1f(T.uGlow,e.glow),d.uniform1f(T.uBaked,+!!r.baked),d.uniform1f(T.uGrain,r.grain??1),d.uniform3fv(T.cBg,e.bg),d.uniform3fv(T.cSky,e.sky),d.uniform4fv(T.uKeep,i.keep),d.drawArrays(d.TRIANGLES,0,3)}let tn=()=>z&&!s,nn=()=>{l.style.opacity!==`1`&&(l.style.transition=h,l.style.opacity=`1`)};function rn(){if(j=0,!H&&B&&V){try{if(!et){if(!re())return an();T(),et=!0}if(!P&&!Y())return;if(!ut())return an();if(!Y())return;en(),nn(),U||(U=!0,J(!0))}catch(e){return X(e)}Z()}}let an=()=>{j||=setTimeout(rn,1)};function on(e){if(W=0,H||D<E)return;let t=Math.min(e-nt,100),n=1-Math.exp(-t/300);nt=e,I=(I+t/1e3)%18,it+=(ot-it)*n,at+=(st-at)*n,R+=(L-R)*n;try{let e=sn(t);if(H)return;en(),e&&cn()}catch(e){return X(e)}tn()&&B&&V&&!H&&(W=requestAnimationFrame(on))}function sn(e){if(K+=e,++G<45&&(K<900||G<4))return!1;q=K/G,K=G=0;let t=de(q,rt);return rt=void 0,t<0?X():t!==M&&(M=t,Y()),q>21}function cn(){let e=d.fenceSync(d.SYNC_GPU_COMMANDS_COMPLETE,0),t=performance.now();d.flush();let n=()=>{if(H||!e)return;let r=performance.now()-t;if(d.getSyncParameter(e,d.SYNC_STATUS)!==d.SIGNALED&&r<400)return void setTimeout(n,1);d.deleteSync(e),rt=r};setTimeout(n,1)}function X(t){H||(t&&console.warn(`eamamba`,t),H=!0,J(!1),e.dispatchEvent(new Event(`fx:gone`)))}let Z=()=>{!H&&B&&V&&(!U||D<E?an():tn()&&!W&&(nt=performance.now(),W=requestAnimationFrame(on)))},Q=()=>{cancelAnimationFrame(W),clearTimeout(j),W=j=A=0},$=()=>{if(!H){if(!U||D<E)return Z();try{Y()&&en()}catch(e){X(e)}}},ln=new MutationObserver(()=>{let t=N.light;N=te(e),t!==N.light&&!H&&(D=0,l.style.transition=`none`,l.style.opacity=`0`),$()});for(let t=e;t;t=t.parentElement)(t===e||t===document.documentElement||t.dataset.theme)&&ln.observe(t,{attributes:!0,attributeFilter:[`data-theme`,`class`,`style`]});let un=new ResizeObserver($);un.observe(e);let dn=new IntersectionObserver(e=>{(B=e[e.length-1].isIntersecting)?Z():Q()});dn.observe(e),l.addEventListener(`webglcontextlost`,()=>{Q(),setTimeout(X)});let er=()=>{(V=!document.hidden)?Z():Q()};document.addEventListener(`visibilitychange`,er);let tr=e=>{e.pointerType===`mouse`&&(ot=e.clientX/innerWidth*2-1,st=e.clientY/innerHeight*2-1)};return s||addEventListener(`pointermove`,tr,{passive:!0}),Z(),{ready:ct,setProgress(e){L=f(e||0,0,1),(s||!z)&&(R=L,$())},pause(){z=!1,U&&D>=E&&Q()},resume(){z=!0,Z()},seek(e){I=(e%18+18)%18,$()},stats:()=>({fps:Math.round(1e3/q),tier:M,time:+I.toFixed(2),pixels:`${l.width}×${l.height}`,card:y}),dispose(){H||(H=!0,J(!1)),Q(),ln.disconnect(),un.disconnect(),dn.disconnect(),document.removeEventListener(`visibilitychange`,er),removeEventListener(`pointermove`,tr),d.getExtension(`WEBGL_lose_context`)?.loseContext(),l.remove()}}}export{o as LOOP,s as POSTER,ee as keeper,v as mount,g as slicer};