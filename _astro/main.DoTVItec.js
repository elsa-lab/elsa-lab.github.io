var e=16,t=[[3,6,15.1,16.9],[6,3,.5,2.1],[7,7,1.5,3.2],[2,4,2.5,4],[5,5,3.4,5.1],[8,7,4.4,7.4],[7,4,5,7]],n=`#version 300 es
precision highp float; precision highp int;
const float N = ${10 .toFixed(1)}, TE = .8, EP = 20.; // 每 0.8 秒重擲一次，一圈剛好 20 次
uniform float uT, uLight, uDpr, uBeat; uniform vec3 uBurst[${t.length}];
uniform vec3 cCool, cHot, cIce, cDeep, cSky, cInk;
float hash(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
vec4 four(vec2 id, float e, float s) { vec3 p = vec3(id + 3.7, e * 1.7 + s); return vec4(hash(p), hash(p + 17.3), hash(p + 41.9), hash(p + 73.1)); }
float soft(float x) { x = clamp(x, 0., 1.); return x * x * (3. - 2. * x); }
float grow(float a, float b, float x) { return soft((x - a) / (b - a)); }
// 轉正了沒（0 亂、1 正）。從離小圖最近的左下角掃到右上角，最後一起放掉
float knowAt(float d, float j, float lag) { return soft((uT - 4.1 - lag - (d * .82 + j * .18) * 3.1) / .75) * (1. - soft((uT - 13.7 - lag * .5 - j * .9) / .4)); }
float know(vec2 id, float lag) { return knowAt((id.x + id.y) / (2. * N - 2.), hash(vec3(id, 5.)), lag); }
// 這一塊現在擲到什麼。每塊重擲的時刻錯開，換的那一下轉過去
void roll(vec2 id, out vec4 a, out vec4 b) {
  float x = uT / TE + hash(vec3(id, 7.)), e = floor(x), k = soft((x - e) / .3), e1 = mod(e, EP), e0 = mod(e - 1. + EP, EP);
  a = mix(four(id, e0, 0.), four(id, e1, 0.), k); b = mix(four(id, e0, 200.), four(id, e1, 200.), k);
}
float boom(vec2 id) { float s = 0.; for (int i = 0; i < ${t.length}; i++) s = max(s, uBurst[i].z * step(abs(id.x - uBurst[i].x) + abs(id.y - uBurst[i].y), .5)); return s; }
float ill(float k) { return 1. - smoothstep(.12, .5, k); } // 炸掉的格子轉正時約 0.2 秒退掉，不是一格就不見
// 玻璃表面的波：給斜率（光往哪偏）與彎曲（光聚不聚）
void wave(vec2 q, vec4 a, float amp, float t, out vec2 slope, out vec3 bend) {
  slope = vec2(0); bend = vec3(0);
  for (int m = 0; m < 3; m++) {
    float fm = float(m), th = a.x * 6.283 + fm * 2.1, F = 5.6 + 2.6 * fm, w = amp / (1. + .35 * fm); vec2 d = vec2(cos(th), sin(th));
    float ph = F * dot(d, q) + (m == 0 ? a.y : m == 1 ? a.z : a.w) * 6.283 + uT * .39269908 * (t + fm); // 每圈轉整數次，頭尾才接得上
    slope += d * (w / F * cos(ph)); bend -= vec3(d.x * d.x, d.y * d.y, d.x * d.y) * (w * sin(ph));
  }
}
float gather(vec3 bend) { float det = (1. + bend.x) * (1. + bend.y) - bend.z * bend.z; return 1. / (abs(det) + .10); }
// 一塊光落在牆上的哪裡：歪、斜、挪開一點。正的時候原封不動，邊跟隔壁剛好接上
mat2 skew(vec4 a, vec4 b, float r) { float th = (b.x - .5) * .54 * r; return mat2(cos(th), sin(th), -sin(th), cos(th)) * mat2(1. + (a.x - .5) * .34 * r, (a.y - .5) * .46 * r, (a.z - .5) * .46 * r, 1. + (a.w - .5) * .34 * r) * (1. - .05 * r); }
vec2 land(vec2 id, vec2 q, mat2 M, vec4 b, float r) { return (id + .5 + M * q + (b.yz - .5) * .46 * r) / N * 2. - 1.; }
float crest(float k) { return uT < 12. ? pow(max(4. * k * (1. - k), 0.), 1.5) : 0.; } // 正在轉正的那一刻最亮，兩端都是零；放開的時候沒有
float within(vec2 x) { return 1. - smoothstep(.96, 1.04, abs(x.x)); } // 翅膀收窄時，圖外面是空的，不要拉長邊上那一排
vec2 look(vec2 x) { return vec2(x.x, -x.y) * .5 + .5; }
vec2 fold(vec2 p) { return vec2(p.x / (1. - uBeat * .30), p.y); } // 翅膀拍下去：左右收窄
// 圖上的一點 → 顏色。深色底是光（顏色先平方，疊亮之後才不會洗白），淺色底是墨
vec3 tint(vec3 s) { vec3 c = mix(cDeep * cDeep * 1.1, cCool * cCool, smoothstep(.04, .42, s.r)); c = mix(c, mix(cIce, vec3(1), .45), s.b * .85); return mix(c, cHot * cHot * 1.12, clamp(s.g * 1.3, 0., 1.)); }
vec3 stain(vec3 s) { vec3 c = mix(cCool, cInk, clamp(s.b * .7 + s.r * .25, 0., 1.)); return mix(c, cHot, clamp(s.g * 1.25, 0., 1.)); }
vec3 film(vec3 c) { c = 1. - exp(-c * 1.25); return mix(c, c * c * (3. - 2. * c), .35); }
float room(vec2 p) { return 1. - smoothstep(.72, 1.06, pow(dot(pow(abs(p), vec2(5.)), vec2(1)), .2)); } // 牆的邊淡掉
`,r=`
uniform mat3 uEye; uniform vec2 uMid, uK; uniform float uFar; uniform vec3 uLamp;
vec4 proj(vec3 X) { vec3 c = uEye * X; float w = 1. - c.z / uFar; return vec4(uMid * w + uK * c.xy, 0., w); }
vec3 stage(vec2 p, float g) { return uLamp * (1. - g) + vec3(p, 0.) * g; }
`,i=(e,t)=>`${n}${r}
uniform float uS; out vec2 p; void main() { p = (vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.) * ${t}; gl_Position = proj(stage(p, ${e})); }`,a={vs:`${n}
out vec2 s; void main() { s = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.; gl_Position = vec4(s, 0., 1.); }`,fs:`${n}
uniform vec2 uMid, uK; in vec2 s; out vec4 o;
void main() {
  vec2 d = (s - uMid) / uK; float r = exp(-dot(d, d) * .62), n = hash(vec3(gl_FragCoord.xy, 1.)) - .5;
  if (uLight < .5) { vec3 c = cSky * r * .42; c += n / 255.; o = vec4(max(c, 0.), 0.); } else { float a = r * .10 + n / 255.; o = vec4(cDeep * a, a); }
}`},o={vs:`${n}${r}
out vec2 p; flat out float vBurstWeight[${t.length}];
void main() {
  p = (vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.) * 1.5;
  gl_Position = proj(stage(p, 1.));
  for (int i = 0; i < ${t.length}; i++) vBurstWeight[i] = uBurst[i].z * ill(know(uBurst[i].xy, .4));
}`,fs:`${n}
uniform sampler2D uPic; in vec2 p; flat in float vBurstWeight[${t.length}]; out vec4 o;
void main() {
  vec2 f = smoothstep(1.04, .66, abs(fold(p))); float v = 1. - smoothstep(.30, 1.16, length(p)), k = knowAt((p.x + p.y) * .25 + .5, .5, .5), fade = f.x * f.y, near = 1. - smoothstep(.7, 1.45, length(p)); vec2 sl; vec3 be; wave(p * .55, vec4(.13, .2, .6, .9), .30, 1., sl, be);
  vec2 u = look(fold(p)); vec3 bloom = textureLod(uPic, u, 3.4).rgb * .34 + textureLod(uPic, u, 4.6).rgb * .46 + textureLod(uPic, u, 5.6).rgb * .40; float glare = 0., wide = 0.;
  for (int i = 0; i < ${t.length}; i++) { float w = vBurstWeight[i]; if (w == 0.) continue; vec2 d = p - ((uBurst[i].xy + .5) / N * 2. - 1.); glare += w * exp(-dot(d, d) * 34.); wide += w * exp(-length(d) * 4.2); }
  if (uLight < .5) {
    vec3 c = mix(cSky, cDeep * cDeep, .4) * (.20 + .34 * exp(-dot(p, p) * 1.1)) * v * mix(1., min(gather(be), 4.), .6);
    c += tint(bloom) * bloom.r * mix(.10, .62, k) * fade + (cIce * glare * .75 + cDeep * wide * .30) * near;
    c = film(c); o = vec4(c, max(c.r, max(c.g, c.b)));
  } else {
    float g = v * (.34 + .26 * exp(-dot(p, p) * 1.1)), sh = bloom.r * .20 * k * fade; vec3 c = mix(vec3(1), cSky, .30) * g; c = c * (1. - sh) + cDeep * sh; float al = g + (1. - g) * sh;
    float ga = clamp((glare * .5 + wide * .12) * near, 0., .6); o = vec4(c * (1. - ga) + mix(cCool, vec3(1), .35) * ga, al + (1. - al) * ga);
  }
}`},s={vs:`${n}${r}
out vec2 p, q; flat out vec2 id; flat out vec4 a, b; flat out float k, burst, dens;
void main() {
  int n = gl_InstanceID, m = n - 100; id = m < 0 ? vec2(n % 10, n / 10) : uBurst[m].xy; k = know(id, .4); roll(id, a, b); burst = m < 0 ? -1. : uBurst[m].z * ill(k); float r = 1. - k;
  q = (vec2(gl_VertexID & 1, gl_VertexID >> 1) - .5) * (m < 0 ? 1. + .1 * step(.0005, r) : 2.4 * step(.002, burst)); mat2 M = skew(a, b, r); dens = 1. / max(abs(determinant(M)), .4); p = land(id, q, M, b, r); gl_Position = proj(vec3(p, 0.));
}`,fs:`${n}
uniform sampler2D uPic; in vec2 p, q; flat in vec2 id; flat in vec4 a, b; flat in float k, burst, dens; out vec4 o;
void main() {
  float r = 1. - k; vec2 px = fwidth(q), e = (.5 - abs(q)) / px + .5;
  if (burst >= 0.) { // 炸掉：一格一格的雜訊，中間密、往外濺開
    vec2 x = (q + .5) * 15., cell = floor(x), g = (.5 - abs(x - cell - .5)) / (px * 15.) + .5; float far = length((cell + .5) / 15. - .5) / mix(.5, 1., burst), h = hash(vec3(cell * 1.37 + id * 17.3 + 50., floor(uT * 14.) * 3.1)), h2 = hash(vec3(cell.yx * 2.11 + id * 9.1 + 90., floor(uT * 14.) * 1.7 + 9.7));
    if (hash(vec3(cell + 40., id.x * 3. + id.y + floor(uT * 5.) * 7.)) > 1. - smoothstep(.24, 1.12, far)) discard;
    vec3 grain = h < .32 ? cCool : h < .52 ? cHot : h < .72 ? cDeep : h < .88 ? cIce : vec3(1); float al = mix(1., clamp(min(g.x, g.y), 0., 1.), smoothstep(.2, .45, far)) * smoothstep(0., .5, burst) * mix(1., room(p), .8);
    o = vec4(uLight < .5 ? grain * (.24 + .92 * h2) : mix(h < .74 ? grain : cInk, vec3(1), h2 * .4), 1.) * al; return;
  }
  float cov = r < .0005 ? 1. : clamp(min(e.x, e.y), 0., 1.); if (cov <= 0.) discard;
  vec2 slope, sl; vec3 bend, be; wave(q, a, (.36 + .62 * b.w) * r, 4., slope, bend); wave(p * .55, vec4(.13, .2, .6, .9), .30, 1., sl, be);
  float light = min(gather(bend) * dens, 7.), still = min(gather(be), 3.), v = room(p), vp = mix(1., v, smoothstep(0., .6, r)), front = crest(k) * mix(v, 1., .2);
  // 亂的時候看到的是歪掉、糊掉的一小塊；正的時候就是圖本身
  vec2 at = (id + .5 + q + slope * 1.5 * r) / N * 2. - 1.; at = fold(at + sl * .006 * k); vec3 fine = texture(uPic, look(at), -.4).rgb, blur = textureLod(uPic, look(at), 4.6).rgb, pic = mix(blur * 1.3 + fine * .45, fine, k);
  float sheen = exp(-pow(((p.x + p.y) * .5 - mix(-1.3, 1.5, (uT - 7.7) / 1.7)) * 4.2, 2.)) * k;
  pic *= within(at); pic.r *= 1. - uBeat * .40 * smoothstep(.02, .7, abs(p.x));
  float edge = 1. - smoothstep(.6, 2.6, min(e.x, e.y));
  if (uLight < .5) {
    vec3 c = tint(pic) * pow(max(pic.r, 0.), mix(1., 1.3, k)) * mix(1.6 * mix(1., still, .45) * (1. + 1.7 * sheen), mix(1., light, .6) * .85, r) + mix(cSky, cDeep * cDeep, .5) * (.10 + .34 * light) * r * v;
    c += cHot * cHot * front * (.07 + 2.4 * edge); c = film(c);
    c *= vp * cov; o = vec4(c, max(c.r, max(c.g, c.b)));
  } else {
    float ink = clamp(pow(max(pic.r, 0.), .92) * mix(1.25 * mix(1., still, .22) * (1. + .5 * sheen), clamp(mix(1., light, .5), .5, 1.35), r), 0., .97), ga = r * .55 * v; vec3 c = mix(vec3(1), cSky, .35 + .25 * clamp(1. - light * .5, 0., 1.)) * ga; float al = ga;
    c = c * (1. - ink) + stain(pic) * ink; al += (1. - al) * ink; float fa = front * (.07 + .85 * edge); c = c * (1. - fa) + cHot * fa; al += (1. - al) * fa; o = vec4(c, al) * vp * cov;
  }
}`},c={vs:`${n}${r}
uniform float uG; out vec2 q; flat out vec2 id; flat out vec4 a, b; flat out float k, burst, back; flat out vec3 face;
void main() {
  int n = gl_InstanceID; back = n < 100 ? 1. : 0.; n %= 100; id = vec2(n % 10, n / 10); k = know(id, 0.); roll(id, a, b); burst = boom(id) * ill(k); float r = 1. - k;
  q = (vec2(gl_VertexID & 1, gl_VertexID >> 1) - .5) * 1.08; float s = 2. / N; vec2 mid = (id + .5) * s - 1.;
  vec2 tip = (b.xy - .5) * 1.9 * r; float z = (b.z - .5) * .20 * r + sin(uT * 1.5707963 + id.x * .7 + id.y) * .006;
  float cx = cos(tip.x), sx = sin(tip.x), cy = cos(tip.y), sy = sin(tip.y); mat3 R = mat3(cy, 0., -sy, 0., 1., 0., sy, 0., cy) * mat3(1., 0., 0., 0., cx, sx, 0., -sx, cx); face = R * vec3(0., 0., 1.);
  vec3 X = R * vec3(q * s * mix(.985, .90, r), -back * .04); X.xy += mid; X.z += z; gl_Position = proj(uLamp * (1. - uG) + X * uG); }`,fs:`${n}
uniform sampler2D uPic; uniform mat3 uEye; in vec2 q; flat in vec2 id; flat in vec4 a, b; flat in float k, burst, back; flat in vec3 face; out vec4 o;
void main() {
  vec2 px = fwidth(q), e2 = (.5 - abs(q)) / px; float e = min(e2.x, e2.y), cov = clamp(e + .5, 0., 1.); if (cov <= 0.) discard;
  float r = 1. - k; vec2 slope; vec3 bend; wave(q, a, (.36 + .62 * b.w) * r, 4., slope, bend);
  // 轉正之後的形狀：從那張圖的明暗讀出來的一片浮雕，跨過每一塊的邊
  vec2 at = fold((id + .5 + q) / N * 2. - 1.); const float d = .024; vec3 here = textureLod(uPic, look(at), 2.4).rgb * within(at);
  float hx = textureLod(uPic, look(at + vec2(d, 0)), 3.).r - textureLod(uPic, look(at - vec2(d, 0)), 3.).r, hy = textureLod(uPic, look(at + vec2(0, d)), 3.).r - textureLod(uPic, look(at - vec2(0, d)), 3.).r;
  vec3 v = uEye * normalize(face + vec3(-slope * 5. - vec2(hx, hy) * 2.1 * k, 0.)); float w = .9 * uDpr, line = 1. - smoothstep(w * .7, w * 1.7, e), near = min(.5 - abs(q.x), .5 - abs(q.y)), bevel = 1. - smoothstep(0., .11, near);
  float key = pow(max(dot(v, normalize(vec3(-.45, .62, .65))), 0.), 24.), kick = pow(max(dot(v, normalize(vec3(.7, -.35, .6))), 0.), 16.), rim = pow(1. - clamp(v.z, 0., 1.), 2.), caust = min(gather(bend), 5.) - 1., front = crest(k); vec3 c; float al;
  if (uLight < .5) {
    if (back > .5) { float t = (line * .55 + bevel * .10) * cov; o = vec4(cCool * cCool * t * .7, t * .3); return; }
    c = mix(cSky, cDeep * cDeep, .35) * (.26 + .42 * max(v.y, 0.)) + cCool * cCool * (.08 + .13 * r * caust) + mix(cIce, vec3(1), .6) * (key * mix(.72, 1.05, r) + line * mix(.26, .74, r) + bevel * .15 * r) + cCool * kick * .5 + cIce * rim * .35;
    c += tint(here) * here.r * .62 * k; c = mix(c, cHot * (.22 + 1.1 * line + .5 * bevel), front * mix(.45, 1., line)) + vec3(1) * burst * 1.3; al = clamp(mix(.44, .54, r) + .3 * key + .3 * line + front * .2 + burst * .4, 0., 1.);
  } else {
    if (back > .5) { float t = (line * .5 + bevel * .12) * cov; o = vec4(cDeep * t * .7, t * .8); return; }
    c = mix(vec3(1), cSky, .42 + .5 * clamp(.62 - v.y * .9 - key, 0., 1.)); al = mix(.46, .72, r); c = mix(c, cDeep, clamp(line * mix(.38, .8, r) + bevel * .16 * r + kick * .25 + max(caust, 0.) * .05 * r, 0., 1.)); al = max(al, line * .85); c = mix(c, vec3(1), clamp(key * 1.1, 0., 1.)); al = max(al, key * .9);
    float i = here.r * .55 * k; c = mix(c, stain(here), i); al = max(al, i * 1.1); c = mix(c, cHot, front * mix(.34, 1., line)); al = max(al, front * mix(.6, 1., line)); c = mix(c, cInk, burst * .8);
  }
  o = vec4(c * al, al) * cov;
}`},l={vs:`${n}${r}
uniform sampler2D uPic; uniform float uG, uS, uSide; uniform vec2 uRes; out vec3 tone; out float side, along;
void main() {
  int n = gl_InstanceID, m = int(uSide); vec2 c = (vec2(n % m, n / m) + .5 + (vec2(hash(vec3(n, 1., 2.)), hash(vec3(n, 3., 4.))) - .5) * .8) / uSide, p = c * 2. - 1.;
  vec2 g = c * N, id = floor(g), q = g - id - .5, slope; vec4 a, b; vec3 bend; roll(id, a, b); float k = know(id, .2), r = 1. - k; wave(q, a, (.36 + .62 * b.w) * r, 4., slope, bend);
  vec2 to = land(id, q, skew(a, b, r), b, r) + slope * .5 * r; vec3 s = textureLod(uPic, look(fold(p)), 3.).rgb; tone = uLight < .5 ? tint(s) : stain(s); tone *= smoothstep(.10, .5, s.r); // 黑的地方沒有光
  int j = gl_VertexID >> 1; float t = float(j) / 6.; side = float(gl_VertexID & 1) * 2. - 1.; along = t;
  // 前三段：小圖到玻璃；後三段：玻璃到牆
  float d = t < .5 ? mix(uS, uG, t * 2.) : mix(uG, 1., t * 2. - 1.); vec4 A = proj(stage(t < .5 ? p : mix(p, to, t * 2. - 1.), d)), B = proj(stage(t < .5 ? p : mix(p, to, t * 2. - .98), d + .02)); vec2 u = normalize((B.xy / B.w - A.xy / A.w) * uRes);
  gl_Position = A; gl_Position.xy += vec2(-u.y, u.x) * side * (1.1 * uDpr) / uRes * 2. * A.w; }`,fs:`${n}
in vec3 tone; in float side, along; out vec4 o;
void main() {
  // 小圖先開口：一道珊瑚色的光沿著光束走到玻璃
  float go = (uT - 3.35) / 1.25, pulse = exp(-pow((along - go) * 6.5, 2.)) * grow(-.3, .1, go) * (1. - smoothstep(.45, .62, along)), hush = 1. - grow(8.2, 9.6, uT) * (1. - grow(13.6, 14.6, uT)) * .45;
  float body = (1. - side * side) * smoothstep(0., .06, along) * (.17 * hush * (1. - smoothstep(.5, .98, along) * .85) + 1.1 * pulse); vec3 c = mix(tone, cHot * step(.02, max(tone.r, max(tone.g, tone.b))), clamp(pulse * 1.6, 0., 1.));
  if (uLight < .5) o = vec4(c * body, body * .3); else { float al = clamp(max(tone.r, max(tone.g, tone.b)) > .001 ? body * .88 : 0., 0., 1.); o = vec4(c * al, al); }
}`},u={vs:i(`uS`,`1.6`),fs:`${n}
uniform sampler2D uPic; uniform float uLod; in vec2 p; out vec4 o;
void main() {
  vec2 g = (p * .5 + .5) * 16., id = clamp(floor(g), 0., 15.), q = abs(fract(g) - .5); vec2 e = (1. - abs(p)) / fwidth(p) + .5; float in_ = clamp(min(e.x, e.y), 0., 1.);
  vec3 s = textureLod(uPic, look(fold((id + .5) / 8. - 1.)), uLod).rgb * within(fold((id + .5) / 8. - 1.)); float tile = 1. - smoothstep(.38, .47, max(q.x, q.y));
  float say = exp(-pow((uT - 3.3) * 2.4, 2.)), glow = exp(-length(max(abs(p) - 1., 0.)) * 6.5) * (1. - in_) * smoothstep(1.6, 1.3, max(abs(p.x), abs(p.y))); vec3 lit = mix(cCool, cHot, clamp(say * 1.5, 0., 1.));
  if (uLight < .5) { vec3 c = (cSky * .55 + tint(s) * pow(s.r, .8) * 2.6 * (1. + say * .8)) * mix(.5, 1., tile); c = (1. - exp(-c * 1.3)) * in_ + lit * glow * (.14 + .55 * say); o = vec4(c, in_ * .97); }
  else { vec3 c = mix(mix(vec3(1), cSky, .6), stain(s), clamp(pow(s.r, .8) * 1.8, 0., 1.)); c = mix(mix(c, cDeep, .22), c, tile); float ga = glow * (.08 + .45 * say); o = vec4(c * in_ + lit * ga, in_ + ga); }
}`},d=Math.PI*2,f=`M.035-.12C.2-.44 .52-.73 .885-.735C.95-.735 .955-.68 .915-.62C.82-.47 .76-.3 .735-.09C.725 0 .66.03 .58.012C.38-.03 .18 0 .04.035Z`,p=`M.03-.03C.25-.08 .5-.05 .63.055C.72.14 .655.29 .53.375C.45.435 .435.53 .475.65C.52.775 .57.87 .5.945C.44 1 .395.92 .375.81C.345.655 .285.53 .2.425C.12.32 .05.19 .03.08Z`,m=[[.62,-.665,.3,-.46],[.84,-.71,.38,-.42],[.9,-.6,.42,-.36],[.83,-.46,.42,-.29],[.775,-.32,.4,-.22],[.74,-.18,.36,-.15],[.72,-.04,.34,-.08],[.52,0,.26,-.03]],h=[[.56,.01,.3,-.035],[.665,.13,.34,.03],[.6,.31,.34,.11],[.485,.405,.3,.17],[.47,.66,.33,.3],[.5,.9,.36,.5],[.3,.55,.2,.27],[.13,.32,.08,.15]];function g(e){let t=e;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function*_(e){let t=()=>Object.assign(document.createElement(`canvas`),{width:e,height:e}),n=t(),r=n.getContext(`2d`),i=e/2,a=g(20240617),o=(e,t=0,n=0,r=1)=>`rgba(${Math.round(e*255)},${Math.round(t*255)},${Math.round(n*255)},${r})`;r.setTransform(i,0,0,i,i,i),r.lineCap=`round`,r.lineJoin=`round`;let s=new Path2D(f),c=new Path2D(p),l=(e,t,n)=>{r.strokeStyle=t,r.lineWidth=n,r.stroke(e)};function*u(e,t,[n,s],c,u,f){let p=r.createRadialGradient(n,s,.02,n,s,c);p.addColorStop(0,o(.46,0,.35)),p.addColorStop(.35,o(.27*f,0,.08)),p.addColorStop(.8,o(.17*f,0,0)),p.addColorStop(1,o(.32*f,0,.1)),r.fillStyle=`black`,r.fill(e),r.fillStyle=p,r.fill(e);let m=Array.from({length:7},()=>new Path2D),h=0;for(let t=.075;t<c;t+=.0165,h++){let i=.0098/t,o=-1.35+(h&1?i/2:0),c=.5+.5*Math.sin(t*46+Math.sin(t*9)*1.4);for(let l=o;l<1.62;l+=i){let i=n+Math.cos(l)*t,o=s+Math.sin(l)*t;if(r.setTransform(1,0,0,1,0,0),!r.isPointInPath(e,i,o))continue;let u=l+.16*Math.sin(l*5+t*3)+(a()-.5)*.12,d=.0115+a()*.009,f=Math.min(6,Math.max(0,Math.floor((.12+.52*c+.42*a())*6.6)));m[f].moveTo(i,o),m[f].lineTo(i+Math.cos(u)*d,o+Math.sin(u)*d)}h%6==5&&(yield)}r.setTransform(i,0,0,i,i,i),r.save(),r.clip(e),m.forEach((e,t)=>l(e,o(.16+t*.095,0,.04+t*.05),.0034)),yield;for(let[t,i,a]of[[.965,.009,.62],[.93,.004,.55],[.885,.013,.28],[.84,.0035,.42]])r.save(),r.translate(n,s),r.scale(t,t),r.translate(-n,-s),l(e,o(a,0,.2),i),r.restore();for(let[e,r,i,a]of t){let t=new Path2D(`M${n} ${s}Q${i} ${a} ${e} ${r}`);l(t,o(.05,0,0,.55),.014),l(t,o(.86,0,.32),.0052)}r.restore(),l(e,o(.95,0,.45),.0075),yield;let[g,_,v]=u,y=(e,t,n=0,i=0)=>{r.fillStyle=t,r.beginPath(),r.arc(g+n*v,_+i*v,e*v,0,d),r.fill()};y(1.42,o(.12)),y(1.22,o(.95,0,.75)),y(1.05,o(.9,1,0)),y(.76,o(.05)),y(.56,o(.7,0,.2)),y(.4,o(.03)),y(.17,o(1,0,1),-.16,-.2);for(let e=0;e<40;e++){let t=e/40*d;l(new Path2D(`M${g+Math.cos(t)*v*.44} ${_+Math.sin(t)*v*.44}L${g+Math.cos(t)*v*.72} ${_+Math.sin(t)*v*.72}`),o(.95,.15,.6),.0026)}yield}yield*u(c,h,[.03,.02],1.05,[.375,.165,.05],.92),yield*u(s,m,[.035,-.06],1.12,[.5,-.375,.049],1);let _=e=>{let t=1-e;return[t**3*.035+3*t*t*e*.2+3*t*e*e*.52+e**3*.885,-(t**3*.12+3*t*t*e*.44+3*t*e*e*.73+e**3*.735)]};for(let[e,t]of[[.026,o(.98,1,0)],[.006,o(1,.45,.6)]])for(let n=0;n<48;n++)r.strokeStyle=t,r.lineWidth=e*(1-(n/48)**2.2*.86),r.beginPath(),r.moveTo(..._(n/48)),r.lineTo(..._((n+1)/48)),r.stroke();let v=e=>{let t=1-e;return[t*t*.016+2*t*e*.05+e*e*.27,t*t*-.17+2*t*e*-.5+e*e*-.71]},y=new Path2D,b=new Path2D;y.moveTo(...v(0));for(let e=1;e<=60;e++){let t=e/60,[n,r]=v(t),[i,a]=v(t-.01),o=Math.atan2(r-a,n-i),s=.074*Math.sin(Math.PI*Math.min(1,t*.94+.05))**.8;if(y.lineTo(n,r),!(e<5))for(let e of[-1,1]){let t=o+e*1.02;b.moveTo(n,r),b.quadraticCurveTo(n+Math.cos(t)*s*.6,r+Math.sin(t)*s*.6,n+Math.cos(t-e*.35)*s,r+Math.sin(t-e*.35)*s)}}l(b,o(.78,0,.55),.0038),l(y,o(1,.2,.8),.0085),yield;let ee=t(),x=ee.getContext(`2d`);x.fillStyle=`black`,x.fillRect(0,0,e,e),x.drawImage(n,0,0),x.setTransform(-1,0,0,1,e,0),x.drawImage(n,0,0),yield,x.setTransform(i,0,0,i,i,i),x.lineCap=`round`;let S=(e,t,n,r,i)=>{x.fillStyle=i,x.beginPath(),x.ellipse(e,t,n,r,0,0,d),x.fill()};S(0,.13,.05,.2,o(.5,0,.6));for(let e=0;e<9;e++){x.strokeStyle=o(e&1?.95:.2,e&1?0:.5,.8),x.lineWidth=.009,x.beginPath();let t=.02+e*.033,n=.048*Math.sqrt(Math.max(0,1-((t-.13)/.2)**2));x.moveTo(-n,t),x.quadraticCurveTo(0,t+.018,n,t),x.stroke()}S(0,-.055,.066,.105,o(.62,0,.8)),yield;let C=Array.from({length:4},()=>new Path2D);for(let e=0;e<1500;e++){let e=a()*d,t=Math.sqrt(a()),n=Math.cos(e)*t*.062,r=-.055+Math.sin(e)*t*.1,i=.022+a()*.02,o=Math.atan2(r+.1,n*1.6)+(a()-.5)*.7,s=C[Math.floor(a()*4)];s.moveTo(n,r),s.lineTo(n+Math.cos(o)*i,r+Math.sin(o)*i)}C.forEach((e,t)=>{x.strokeStyle=o(.55+t*.15,0,.7+t*.1),x.lineWidth=.0034,x.stroke(e)}),S(0,-.165,.036,.034,o(.8,0,.8));for(let e of[-1,1])S(e*.027,-.172,.0155,.0185,o(.04)),S(e*.031,-.178,.005,.006,o(1,0,1));return ee}var v=6.4,y=[{dpr:2,most:44e5,rays:40},{dpr:1.5,most:22e5,rays:34},{dpr:1.2,most:13e5,rays:28},{dpr:1,most:8e5,rays:22}],b={dark:{"--c-bg":`#05080F`,"--topic-cv":`#5FD4E8`,"--c-hot":`#FF9077`,"--c-trail":`#BFE0FF`,"--c-core":`#FFFFFF`,"--sky-horizon":`#0D3355`,"--sky-halo":`#3E86D8`},light:{"--c-bg":`#F1F4F8`,"--topic-cv":`#0A6F88`,"--c-hot":`#B2402A`,"--c-trail":`#3E5F86`,"--c-core":`#0D1524`,"--sky-horizon":`#C9D8E8`,"--sky-halo":`#8FB2DC`}},ee=[`cCool`,`cHot`,`cIce`,`cInk`,`cDeep`,`cSky`],x=(e,t,n)=>Math.min(n,Math.max(t,e)),S=(e,t,n)=>{let r=x((n-e)/(t-e),0,1);return r*r*(3-2*r)};function C(e){let t=getComputedStyle(e),n=Object.assign(document.createElement(`canvas`),{width:1,height:1}).getContext(`2d`,{willReadFrequently:!0}),r=e.closest(`[data-theme]`)?.dataset.theme===`light`?`light`:`dark`,i=e=>{let i=b[r][e];return n.fillStyle=i,n.fillStyle=t.getPropertyValue(e).trim()||i,n.fillRect(0,0,1,1),[...n.getImageData(0,0,1,1).data.slice(0,3)].map(e=>e/255)},a=i(`--c-bg`),o=a[0]*.21+a[1]*.72+a[2]*.07<.45?0:1;return{light:o,bg:a,cCool:i(`--topic-cv`),cHot:i(`--c-hot`),cIce:i(`--c-trail`),cInk:i(`--c-core`),cSky:i(`--sky-horizon`),cDeep:i(o?`--c-trail`:`--sky-halo`)}}function w(e,n={}){let r=matchMedia(`(prefers-reduced-motion: reduce)`),i=n.at??(r.matches?6.4:void 0),d=i!==void 0,f=document.createElement(`canvas`);f.setAttribute(`aria-hidden`,`true`),f.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity 700ms ease`;let p={ready:Promise.resolve(!1),setProgress(){},pause(){},resume(){},dispose(){},seek(){},stats:()=>({})},m=f.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`,preserveDrawingBuffer:d}),h=()=>(m?.getExtension(`WEBGL_lose_context`)?.loseContext(),setTimeout(()=>e.dispatchEvent(new Event(`fx:gone`))),p);if(!m)return h();let g=m.getExtension(`WEBGL_debug_renderer_info`),v=String(m.getParameter(g?g.UNMASKED_RENDERER_WEBGL:m.RENDERER));if(!d&&/swiftshader|llvmpipe|software|basic render/i.test(v))return h();getComputedStyle(e).position===`static`&&(e.style.position=`relative`),e.append(f);let b=m.getExtension(`KHR_parallel_shader_compile`),w=({vs:e,fs:t})=>{let n=m.createProgram();for(let[r,i]of[[m.VERTEX_SHADER,e],[m.FRAGMENT_SHADER,t]]){let e=m.createShader(r);m.shaderSource(e,i),m.compileShader(e),m.attachShader(n,e)}return m.linkProgram(n),{p:n,u:{}}},te=w(a),ne=w(o),re=w(s),ie=w(l),ae=w(c),oe=w(u),se=[te,ne,re,ie,ae,oe];m.flush();let ce=()=>!b||se.every(({p:e})=>m.getProgramParameter(e,b.COMPLETION_STATUS_KHR)),le=matchMedia(`(max-width: 47.99rem)`).matches,ue=matchMedia(`(pointer: coarse)`).matches,de=1024;function et(){for(let e of se){if(!m.getProgramParameter(e.p,m.LINK_STATUS))throw Error(m.getAttachedShaders(e.p).map(e=>m.getShaderInfoLog(e)).join(`
`)||m.getProgramInfoLog(e.p)||`link`);for(let t=m.getProgramParameter(e.p,m.ACTIVE_UNIFORMS);t--;){let{name:n}=m.getActiveUniform(e.p,t);e.u[n]=m.getUniformLocation(e.p,n)}m.useProgram(e.p);let t=e.u;t.uFar&&m.uniform1f(t.uFar,7),t.uLamp&&m.uniform3f(t.uLamp,-1.2,-.8,1.7),t.uG&&m.uniform1f(t.uG,.48),t.uS&&m.uniform1f(t.uS,.2),t.uLod&&m.uniform1f(t.uLod,Math.log2(de/16))}m.bindVertexArray(m.createVertexArray())}let T=_(de),tt=!1;function nt(e){m.bindTexture(m.TEXTURE_2D,m.createTexture()),m.texImage2D(m.TEXTURE_2D,0,m.RGBA8,m.RGBA,m.UNSIGNED_BYTE,e),m.generateMipmap(m.TEXTURE_2D),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_MIN_FILTER,m.LINEAR_MIPMAP_LINEAR),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_WRAP_S,m.CLAMP_TO_EDGE),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_WRAP_T,m.CLAMP_TO_EDGE);let t=m.getExtension(`EXT_texture_filter_anisotropic`);t&&m.texParameterf(m.TEXTURE_2D,t.TEXTURE_MAX_ANISOTROPY_EXT,4)}let rt=n.level??(!d&&(le||ue||(navigator.hardwareConcurrency||8)<=4)?1:0),it=n.level===void 0&&!d,E=rt,at=C(e),ot,D=0,O=0,k=i??n.from??6.4,A=x(+n.progress||0,0,1),j=A,M=0,st=d&&n.at===void 0?1e4:0,N=!0,P=!0,F=!document.hidden,I=!1,L=!1,R=0,z=0,ct=performance.now(),lt=0,B,ut=new Promise(e=>B=e);function V(){if(D=e.clientWidth,O=e.clientHeight,!D||!O)return!1;let t=y[E],n=devicePixelRatio||1,r=d?n:Math.min(Math.max(n,1.25),t.dpr,Math.sqrt(t.most/(D*O))),i=Math.max(2,Math.round(D*r)),a=Math.max(2,Math.round(O*r));return(f.width!==i||f.height!==a)&&(f.width=i,f.height=a),M=x(e.getBoundingClientRect().right-document.documentElement.clientWidth,0,D/2),!0}function dt(){let e=D/O,t=O>innerHeight*.7;if(e<=.9){let e=D*.338;return{x:D/2+.45*e,y:O/2+D*.0973,r:e}}let r=n.focus??(e>1.8?`right`:`center`);if(r===`center`||e<1.8&&!t){let e=Math.min(O*.42,D*.335);return{x:D/2+.45*e,y:O*.44,r:e}}let i=t?e>=1.95?Math.max(D,O*2):Math.max(D,innerHeight*1.6):O*2,a=i*.193,o=(D-i)*.7+i*.778;if(r===`left`)return{x:D-Math.min(o,D-.96*a)+.9*a,y:O/2-.1658*a,r:a};let s=D-M,c=M||o+.94*a+8>D?S(1e3,2600,st):0,l=x((s-.4*D-14)/2.72,a*.45,a),u=a+(l-a)*c;return{x:o+(Math.min(o,s-.94*l-8)-o)*c,y:O/2-.1658*u,r:u}}let en=e=>{let t=0;for(let[n,r]of[[8.6,1],[10.1,.8],[11.9,1]])t+=r*S(n,n+.5,e)*(1-S(n+.5,n+1.35,e));return t},H=new Float32Array(t.length*3),tn=e=>(t.forEach(([t,n,r,i],a)=>{let o=e<r&&i>16?e+16:e;H.set([t,n,S(r,r+.1,o)*(1-S(i-.16,i,o))],a*3)}),H);function nn(){if(!D||!O)return;let e=dt(),r=at,i=k/16*Math.PI*2,a=.42+.035*Math.sin(i)-.16*j,o=.26+.018*Math.cos(i)-.05*j,s=e.r*(1+.06*j),c=[Math.sin(a)*Math.cos(o),Math.sin(o),Math.cos(a)*Math.cos(o)],l=[Math.cos(a),0,-Math.sin(a)],u=[c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0]],d=[l[0],u[0],c[0],l[1],u[1],c[1],l[2],u[2],c[2]],p=y[E],h=en(k);tn(k);let g=t=>{m.useProgram(t.p);let n=t.u;if(ot!==r){n.uLight&&m.uniform1f(n.uLight,r.light);for(let e of ee)n[e]&&m.uniform3fv(n[e],r[e])}n.uT&&m.uniform1f(n.uT,k),n.uDpr&&m.uniform1f(n.uDpr,f.width/D),n.uBeat&&m.uniform1f(n.uBeat,h),n[`uBurst[0]`]&&m.uniform3fv(n[`uBurst[0]`],H),n.uEye&&m.uniformMatrix3fv(n.uEye,!1,d),n.uMid&&m.uniform2f(n.uMid,e.x/D*2-1,1-e.y/O*2),n.uK&&m.uniform2f(n.uK,s*2/D,s*2/O),n.uRes&&m.uniform2f(n.uRes,f.width,f.height),n.uSide&&m.uniform1f(n.uSide,p.rays)};m.viewport(0,0,f.width,f.height),n.baked?m.clearColor(...r.bg,1):m.clearColor(0,0,0,0),m.clear(m.COLOR_BUFFER_BIT),m.enable(m.BLEND),m.blendFunc(m.ONE,m.ONE_MINUS_SRC_ALPHA),g(te),m.drawArrays(m.TRIANGLE_STRIP,0,4),g(ne),m.drawArrays(m.TRIANGLE_STRIP,0,4),g(re),m.drawArraysInstanced(m.TRIANGLE_STRIP,0,4,100+t.length),g(ie),m.drawArraysInstanced(m.TRIANGLE_STRIP,0,14,p.rays*p.rays),g(ae),m.drawArraysInstanced(m.TRIANGLE_STRIP,0,4,200),g(oe),m.drawArrays(m.TRIANGLE_STRIP,0,4),ot=r}function rn(e){if(R=0,!I){try{if(!L){let t=performance.now();for(;T&&performance.now()-t<7;){let{value:e,done:t}=T.next();t&&(T=null,nt(e))}if(T||!ce()){R=requestAnimationFrame(rn);return}if(tt||=(et(),!0),!V()||(nn(),L=!0,lt=performance.now()-ct,f.style.opacity=`1`,B(!0),z=e,d))return}let t=e-z;z=e,k=(k+Math.min(t,80)/1e3)%16,st+=Math.min(t,80),j+=(A-j)*(1-Math.exp(-Math.min(t,80)/260)),nn(),sn(t)}catch(e){Z(e);return}N&&P&&F&&!d&&(R=requestAnimationFrame(rn))}}let U={n:0,sum:0,ms:16.7,worst:0},W=0,G=0,an=0,K=null,q=!1,J=8,Y=0,on=12;function sn(e){if(e>400||(U.sum+=e,U.worst=Math.max(U.worst,e),++U.n<45&&!(U.sum>900&&U.n>3)))return;let t=U.ms=U.sum/U.n,n=y.length-1;if(U.n=U.sum=0,K){let e=t>K.before*.92&&t<40;if(e&&++an<2)return;e&&(X(K.from),Y=on,on*=3),K=null,an=W=0}else Y&&Y--,G=t<18?G+1:t>21?0:G,q&&G>8&&(J=8),it&&G>J&&(G=0,q=E>rt)&&X(E-1),t<=21?W=0:++W<2||(it&&E<n&&(!Y||q||t>55)?(K={from:E,before:t},q&&(J*=3),q=!1,X(t>55?n:E+1)):t>55&&W>2&&Z())}function X(e){E=e,V()}function Z(t){I||(t&&console.warn(`flowsr`,t),I=!0,cancelAnimationFrame(R),R=0,B(!1),e.dispatchEvent(new Event(`fx:gone`)))}let Q=()=>{!R&&!I&&P&&F&&(!L||N&&!d)&&(z=performance.now(),U.n=U.sum=W=G=an=0,K=null,R=requestAnimationFrame(rn))},$=()=>{if(!I){if(!L)return Q();try{V()&&nn()}catch(e){Z(e)}}},cn=new MutationObserver(()=>{at=C(e),$()});for(let t=e;t;t=t.parentElement)cn.observe(t,{attributes:!0,attributeFilter:[`data-theme`]});let ln=new ResizeObserver($);ln.observe(e),addEventListener(`resize`,$);let un=new IntersectionObserver(e=>{(P=e[e.length-1].isIntersecting)?Q():(cancelAnimationFrame(R),R=0)},{rootMargin:`60px`});un.observe(e);let dn=e=>{e.preventDefault(),cancelAnimationFrame(R),R=0,setTimeout(Z)};f.addEventListener(`webglcontextlost`,dn);let er=()=>{(F=!document.hidden)?Q():(cancelAnimationFrame(R),R=0)};return document.addEventListener(`visibilitychange`,er),Q(),{ready:ut,setProgress(e){A=x(+e||0,0,1),(d||!N)&&(j=A,$())},pause(){N=!1,cancelAnimationFrame(R),R=0},resume(){N=!0,Q()},seek(e){k=(e%16+16)%16,$()},stats:()=>({fps:Math.round(1e3/U.ms),worst:Math.round(U.worst),tier:E,time:+k.toFixed(2),first:Math.round(lt),pixels:`${f.width}×${f.height}`,card:v,running:!!R}),dispose(){I||(I=!0,B(!1)),cancelAnimationFrame(R),cn.disconnect(),ln.disconnect(),un.disconnect(),document.removeEventListener(`visibilitychange`,er),removeEventListener(`resize`,$),f.removeEventListener(`webglcontextlost`,dn),m.getExtension(`WEBGL_lose_context`)?.loseContext(),f.remove()}}}export{e as LOOP,v as POSTER,w as default,w as mount};