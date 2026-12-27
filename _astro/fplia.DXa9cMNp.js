var e=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
#define TAU 6.28318530718
#define LW 1.38629436112
#define NS 16.
uniform vec2 uRes, uMid; uniform float uR, uFar, uTau, uLip, uLight; uniform mat3 uEye;
uniform vec3 cCool, cHot, cIce, cDeep, cSky, cWhite;

void ray(vec2 f, out vec3 o, out vec3 d) { vec2 s = (f - uMid) / uR; o = uEye[2] * uFar; d = normalize(uEye[0] * s.x + uEye[1] * s.y - uEye[2] * uFar); }
vec2 onPlane(vec3 o, vec3 d) { return o.xy - d.xy * (o.z / d.z); }
vec2 toScreen(vec2 p) { vec3 d = vec3(p, 0.) - uEye[2] * uFar; return uMid + uR * uFar * vec2(dot(d, uEye[0]), dot(d, uEye[1])) / -dot(d, uEye[2]); }
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }

/* 平面上一點落在殼的哪裡：u 第幾圈（殼口是 0，往裡愈來愈負）、y 從內壁到外壁、r 離中心多遠、R 這個方向的外壁半徑、dO 離外壁多遠、q 第幾格、gq 是 q 的斜率 */
struct Shell { float u, y, r, R, dO, q; vec2 gq, er; };
const float BU = .042, SL = -.03;
Shell make(vec2 p, float r, float u) {
  Shell s; s.r = r; s.u = u; s.R = exp(LW * u); float k = r / s.R; s.y = (k - .25) / .75; s.dO = (s.R - r) * .9765;
  float b = 4. * BU, c = b * (1. - 2. * s.y) + SL; s.er = p / r;
  s.q = NS * (u - uTau + b * s.y * (1. - s.y) + SL * s.y);
  s.gq = NS * (vec2(-s.er.y, s.er.x) * ((1. / TAU - c * k * LW / (TAU * .75)) / r) + s.er * (c / (.75 * s.R)));
  return s;
}
float turnOf(vec2 p) { float a = (atan(p.y, p.x) - uLip) / TAU; return a - ceil(a); }
Shell at(vec2 p) { float r = max(length(p), 1e-5), a = turnOf(p); return make(p, r, a - floor(a - log(r) / LW)); }
/* 同一件事，但指定留在 u0 那一圈，跨過牆也不跳 */
Shell on(vec2 p, float u0) { float a = turnOf(p); return make(p, max(length(p), 1e-5), a + floor(u0 - a + .5)); }
/* 殼口那一條邊的形狀 */
float rim(float y) { y = clamp(y, 0., 1.); return -.012 - .05 * (1. - y) * (1. - y) - .03 * sin(3.14159 * y); }
/* 這一格是紋理多的，還是平滑的（每八格一輪，半圈剛好接上） */
float rich(float q) { int j = int(mod(floor(q), 8.)); return j == 0 || j == 2 || j == 3 || j == 5 ? 1. : 0.; }
`,t=e+`
out vec4 outColor;
const float KD = .30, TO = .030, TS = .0105, MID = .6096, HALF = .3596; // 腔室多深、外壁與隔板多厚；管心與半寬（以外壁半徑計）
float floorZ(Shell s) { float x = (s.r / s.R - MID) / HALF; return -KD * s.R * sqrt(max(1. - x * x, 0.)); }
float septH(float u) { return 1. - smoothstep(-.29, -.19, u); }
float septD(Shell s) { return abs(fract(s.q + .5) - .5) / length(s.gq); }
float vnoise(vec2 p, float per) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  float a = hash(vec2(mod(i.x, per), i.y)), b = hash(vec2(mod(i.x + 1., per), i.y)), c = hash(vec2(mod(i.x, per), i.y + 1.)), d = hash(vec2(mod(i.x + 1., per), i.y + 1.)); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }

/* 珠光：冰藍與青為主，邊上帶一點珊瑚 */
vec3 nacre(float t) { float a = .5 + .5 * cos(TAU * t), b = .5 + .5 * cos(TAU * (t + .40)); return mix(mix(mix(cIce, cWhite, .22), cCool, a * a * .86), mix(cHot, cIce, .40), b * b * b * .70); }
/* 外殼的花紋：一道一道的火焰紋，跟著殼長 */
float flame(float q, float v) { return smoothstep(.10, .55, sin(TAU * q * 1.25 + 1.3 * sin(v * 3.1) + .8 * sin(TAU * q * .5))); }

/* 切面以外看得到的外殼側面 */
vec4 skin(vec2 p0, vec2 k, float u1, vec3 V, vec3 L, vec3 H, float px) {
  float z = 0., edge = 1.; Shell c = on(p0, u1); vec2 nn = vec2(0.);
  for (int i = 0; i < 3; i++) {
    float A = (1. - MID) * c.R, B = (KD + TO) * c.R, m = dot(k, c.er) / A, x0 = (c.r - MID * c.R) / A - m * z, a = m * m + 1. / (B * B), b = x0 * m;
    edge = (abs(x0) / sqrt(1. + m * m * B * B) - 1.) * A; if (b <= 0. || edge > px) return vec4(0.);
    z = -(b - sqrt(max(b * b - a * (x0 * x0 - 1.), 0.))) / a; c = on(p0 + k * z, u1); nn = vec2((x0 + m * z) / A, z / (B * B));
  }
  float cov = smoothstep(px, -px, edge) * smoothstep(-px, px, (rim(c.y) - c.u) * TAU * c.r), v = clamp(-z / ((KD + TO) * c.R), 0., 1.);
  vec3 n = normalize(vec3(c.er * nn.x, nn.y)); float ndl = max(dot(n, L), 0.), fres = pow(1. - max(dot(n, V), 0.), 3.);
  vec3 base = mix(mix(cIce, cWhite, .5), cHot * .85, flame(c.q, v * 2.) * .85) * (1. - .12 * sin(TAU * c.q * 9.));
  return vec4((base * (.13 + .8 * ndl) + cSky * .25 + mix(cCool, cIce, .5) * fres * .5 + cWhite * pow(max(dot(n, H), 0.), 30.) * .5) * mix(1., .4, v), 1.) * cov;
}

void main() {
  vec3 o, d; ray(gl_FragCoord.xy, o, d); vec2 p0 = onPlane(o, d), k = d.xy / d.z; float px = 1.1 / uR;
  if (length(p0) > 1.08) { outColor = vec4(0.); return; }
  Shell s = at(p0); vec3 V = -d, L = normalize(vec3(-.42, .50, .76)), H = normalize(L + V); vec4 acc = vec4(0.);
  if (s.u > 0.) acc = skin(p0, k, s.u - 1., V, L, H, px);
  Shell w = s; if (s.u > 0. && s.y < .2) w = on(p0, s.u - 1.); // 剛好在外壁外面一點：邊要跟外壁一起柔掉
  float tO = TO * w.R, open = smoothstep(-px, px, (rim(w.y) - w.u) * TAU * w.r), wall = smoothstep(-px, px, tO - w.dO) * smoothstep(-px, px, w.u > -1. ? w.dO : 1.) * step(w.u, 0.);
  float h0 = septH(s.u), sept = step(.999, h0) * step(s.u, 0.) * step(tO * .5, s.dO) * smoothstep(-px, px, TS * s.R - septD(s)), face = max(wall, sept) * open;
  if (s.u < .05 && face < 1.) {
    // 往下看到腔底：橢圓管的交點，順著殼的彎曲修兩次
    float z = 0.; Shell c = s;
    for (int i = 0; i < 3; i++) {
      float A = HALF * c.R, B = KD * c.R, m = dot(k, c.er) / A, x0 = (c.r - MID * c.R) / A - m * z, a = m * m + 1. / (B * B), b = x0 * m;
      z = min(0., -(b + sqrt(max(b * b - a * (x0 * x0 - 1.), 0.))) / a); c = on(p0 + k * z, s.u);
    }
    // 半路有沒有先碰到隔板：側面是 3，剛長出來還矮的那片的頂是 4
    int hit = 1; float up = c.q > s.q ? 1. : -1., near = floor(s.q + .5), e = TS * s.R * length(s.gq), room = floor(c.q); bool in0 = abs(s.q - near) < e; float N = in0 ? near : floor(s.q) + .5 + .5 * up;
    if (in0 || (c.q - N) * up + e > 0.) {
      float z1 = in0 ? 0. : z * (N - up * e - s.q) / (c.q - s.q); Shell t = s;
      if (!in0) { t = on(p0 + k * z1, s.u); z1 = clamp(z1 + (N - up * TS * t.R * length(t.gq) - t.q) / dot(t.gq, k), z, 0.); t = on(p0 + k * z1, s.u); }
      float top = (1. - septH(t.u)) * floorZ(t), zo = in0 ? -abs((N + up * e - s.q) / dot(s.gq, k)) : z1 - 2. * TS * t.R * length(t.gq) / abs(dot(t.gq, k));
      if (septH(t.u) > .012) { if (!in0 && z1 <= top) { hit = 3; z = z1; c = t; room = floor(s.q); } else if (zo < top) { hit = 4; z = top; c = on(p0 + k * top, s.u); } }
    }
    vec2 p = p0 + k * z, gn = normalize(c.gq); float h = septH(c.u), body = smoothstep(-.29, -.16, c.u), A = mix(rich(room + .5), 1., body);
    float zf = floorZ(c), rise = smoothstep(.0, .05, (z - zf) / c.R) * step(3.5, float(hit)); // 矮隔板的頂：愈高愈像切面
    vec3 n = hit == 3 ? normalize(vec3(-gn * up, .12)) : normalize(mix(vec3(-c.er * (c.r / c.R - MID) / (HALF * HALF * c.R), -zf / (KD * KD * c.R * c.R)), vec3(0., 0., 4.), rise));
    // 生長紋：一條一條跟隔板平行；紋理多的格子多一層細的
    float per = 1. / (length(c.gq) * px), n1 = vnoise(vec2(c.q * 3., c.y * 7.), 24.) - .5, n2 = vnoise(vec2(c.q * 12., c.y * 26.), 96.) - .5, warp = .10 * n1 + .02 * n2;
    const float f1 = 5., f2 = 13., f3 = 37.;
    float p1 = c.q + warp, p2 = c.q + warp * 1.6 + .012 * n2, k1 = smoothstep(2.5, 7., per / f1), k2 = smoothstep(2.5, 7., per / f2) * A, k3 = smoothstep(3., 7., per / f3) * A;
    if (hit != 3) n = normalize(n - (1. - rise) * vec3(gn * (k1 * .14 * (.35 + .65 * A) * cos(TAU * p1 * f1) + k2 * .24 * cos(TAU * p2 * f2) * (.6 + 1.2 * (n1 + .5)) + k3 * .22 * cos(TAU * p2 * f3)), 0.));
    // 影子：光從切面進來，看它進來的那一點是不是還在同一格裡
    float far = -z / L.z; Shell t = on(p + L.xy * far, c.u); float eT = TS * t.R * length(t.gq), dS = min(t.q - room - eT, room + 1. - eT - t.q) / length(t.gq);
    float dL = min(min(t.y, .959 - t.y) * .75 * t.R, mix(1., dS, septH(t.u))), soft = .15 * far + .004, sh = mix(smoothstep(-soft, soft, dL), 1., rise);
    float dw = hit == 1 ? mix(1., septD(c) - TS * c.R, h) : hit == 3 ? max(z - zf, .15 * (1. - h) * c.R) : 1., deep = -z / (KD * c.R), ao = mix(.30, 1., smoothstep(0., .12 * c.R, dw)) * mix(.55, 1., smoothstep(0., .18, c.y));
    float ndv = max(dot(n, V), 0.), ndl = max(dot(n, L), 0.), hh = max(dot(n, H), 0.), sp = pow(hh, 60.), sp2 = pow(hh, 10.), tt = c.q * .125 + c.y * 1.15 + (1. - ndv) * 1.3 + warp * 1.6;
    vec3 base = nacre(tt); float stripe = smoothstep(.1, .95, sin(TAU * p2 * f2)) * k2; base *= mix(vec3(1.), mix(cHot, cCool, .5 + .5 * sin(TAU * (c.y * 1.5 + c.q * .125))), stripe * .34);
    vec3 col = base * (.17 + .09 * uLight - .06 * deep + .74 * ndl * mix(.12, 1., sh) + (hit == 3 ? .30 * (1. - h) : 0.)) * ao;
    col += cDeep * (.46 + .10 * uLight - .26 * deep) * ao;                                  // 腔底透上來的藍
    col += mix(nacre(tt + .3), cWhite, .35) * (sp * .9 + sp2 * .10) * mix(.06, 1., sh);
    if (hit == 3) col += mix(cHot, cIce, .25) * .30 * exp(z / (.09 * c.R)) * h;           // 隔板上緣透光
    col += mix(cIce, cWhite, .4) * .45 * h * rise;
    float mouth = smoothstep(-px, px, (rim(c.y) - c.u) * TAU * c.r); float lip = smoothstep(.0, .026, (rim(c.y) - c.u) * TAU * c.r); lip = (1. - lip) * step(float(hit), 1.); col = uLight > .5 ? mix(col, cDeep * .55, lip * .62) : col + mix(cIce, cWhite, .5) * lip * .5; // 殼口的薄邊：深色底發亮、淺色底壓深
    acc = mix(acc, vec4(col, 1.), mouth * step(tO * .5, s.dO));
  }
  if (face > 0.) {
    bool sheet = sept > wall; float e = sheet ? 1. : clamp(w.dO / tO, 0., 1.); vec3 n = normalize(vec3(w.er * (sheet ? 0. : mix(1., -.35, smoothstep(0., .6, e))), 1.)); float ndl = max(dot(n, L), 0.);
    vec3 cut = mix(cIce, cWhite, .55) * (.22 + .82 * ndl) + cWhite * pow(max(dot(n, H), 0.), 24.) * .6;
    if (!sheet) cut = mix(cut, cut * mix(vec3(1.), cHot, .9), flame(w.q, 0.) * (1. - smoothstep(.55, .9, e)) * .85);
    acc = mix(acc, vec4(cut, 1.), face);
  }
  outColor = acc;
}`,n=e+`
out vec4 outColor; uniform sampler2D uShell; uniform float uGrow, uCell, uFront, uGlow, uBaked, uGrain; uniform vec3 cBg;
vec4 pick(vec2 p, float lod) { return textureLod(uShell, toScreen(p) / uRes, lod); }
/* 平滑的放大取樣，光暈才不會一格一格的 */
vec4 cubic(vec2 uv, float lod) {
  vec2 sz = vec2(textureSize(uShell, int(lod))), x = uv * sz - .5, f = fract(x), i = x - f, f2 = f * f, f3 = f2 * f;
  vec2 w0 = (1. - f) * (1. - f) * (1. - f) / 6., w1 = (4. - 6. * f2 + 3. * f3) / 6., w3 = f3 / 6., w2 = 1. - w0 - w1 - w3, g0 = w0 + w1, g1 = w2 + w3, a = (i - .5 + w1 / g0) / sz, b = (i + 1.5 + w3 / g1) / sz;
  return (textureLod(uShell, a, lod) * g0.x + textureLod(uShell, vec2(b.x, a.y), lod) * g1.x) * g0.y + (textureLod(uShell, vec2(a.x, b.y), lod) * g0.x + textureLod(uShell, b, lod) * g1.x) * g1.y; }

void main() {
  vec3 o, d; ray(gl_FragCoord.xy, o, d); vec2 p = onPlane(o, d), uv = gl_FragCoord.xy / uRes;
  vec4 fine = textureLod(uShell, uv, 0.), acc = fine; const float SPAN = .40;
  float radius = max(length(p), 1e-5), angle = turnOf(p), turn = angle - floor(angle - log(radius) / LW);
  // 先用圈數和徑向位置判斷這個像素會不會翻面，再算格子的紋路。
  float y = (radius / exp(LW * turn) - .25) / .75;
  if (turn - (y < .16 ? 1. : 0.) < uFront + 2. * SPAN) {
    Shell me = make(p, radius, turn);
    // 方塊長在殼上：跟著殼一起轉、一起放大，大到一個程度就裂成四塊
    float ang = uGrow * 3.14159265, sc = exp2(uGrow); mat2 rot = mat2(cos(ang), sin(ang), -sin(ang), cos(ang));
    vec2 m = (p * rot) / sc, id = vec2(0.), e = vec2(0.), P = vec2(0.); float size = uCell, sgn = 1., a = -9., side = 0.; bool there = false; Shell c = me;
    for (int g = 0; g < 5; g++) {
      id = floor(m / size) + .5; e = m / size - id; P = rot * (id * size * sc); side = size * sc;
      c = at(P); a = (c.u + (hash(id * sgn + 71.3) - .5) * .16 - uFront) / SPAN;
      if (side < uCell * 1.46 * exp2(-2.1 * smoothstep(-.35, .55, a)) * (.78 + .5 * hash(id * sgn + 7.7)) || g == 4) { there = a < 1.; break; }
      size *= .5; sgn = -sgn;
    }
    if (there) {
      float px = side * uR, h2 = hash(id * sgn + 3.1); vec4 low = pick(P, max(log2(max(px, 1.)) - 1.8, 0.));
      vec3 tone = mix(cCool, cHot, rich(c.q) * step(.13, c.y) * step(c.y, .93));
      float al = smoothstep(.0, .42, a) * 3.14159265, cs = cos(al), wd = max(abs(cs), .06); vec2 q = h2 < .5 ? vec2(e.x / wd, e.y) : vec2(e.x, e.y / wd);
      float edge = max(abs(q.x), abs(q.y)), gap = .5 - 1.1 / max(px, 4.), soft = 1. / max(px, 4.), box = smoothstep(gap + soft, gap - soft, edge / mix(1., .25, smoothstep(.62, 1., a)));
      float lift = smoothstep(.36, .5, edge) * dot(normalize(rot * q + 1e-5), normalize(vec2(-.6, .8))), lu = dot(low.rgb, vec3(.3, .55, .15)); // 倒角：迎光的邊亮
      vec3 front = max(mix(vec3(lu), low.rgb, 2.3), 0.) * mix(.62, 1.5, smoothstep(.10, .62, lu)) * (.86 + .34 * h2) * (1. + .55 * lift);
      float when = (a - .46 - .26 * hash(id * sgn + 19.9)) / .03; // 決定的那一下，各自亮一次
      vec3 back = tone * (.22 + 1.5 * lu) * (1. + .4 * lift) + tone * .40 * smoothstep(.38, .52, a) * (1. - smoothstep(.55, .8, a)) + mix(tone, cWhite, .35 * (1. - uLight)) * exp(-when * when) * mix(1.5, .5, uLight);
      vec3 seen = cs > 0. ? front * mix(.55, 1., cs) : back * mix(.55, 1., -cs);
      acc.rgb = mix(acc.rgb * mix(1., mix(.10, .30, smoothstep(-.1, .3, a)), (1. - smoothstep(.40, .62, a)) * low.a), seen, box * (1. - smoothstep(.70, 1., a)) * smoothstep(.2, .6, low.a)); acc.a = max(acc.a, box * (1. - smoothstep(.70, 1., a)) * smoothstep(.2, .6, low.a));
    }
    // 選完之後，顏色慢慢退成真正的樣子
    float af = (me.u - uFront) / SPAN, keep = smoothstep(.55, 1., af) * (1. - smoothstep(1., 1.9, af));
    acc.rgb = mix(acc.rgb, acc.rgb * mix(cCool, cHot, rich(me.q)) * 1.9, keep * .42 * fine.a * smoothstep(.02, .30, me.y) * (1. - smoothstep(.90, .97, me.y)));
  }
  float far = length((gl_FragCoord.xy - uMid - vec2(.13, -.15) * uR) / uR / vec2(1.05, .85)), halo = exp(-far * far * 2.6) * smoothstep(0., .22, uv.x) * smoothstep(0., .22, 1. - uv.x) * smoothstep(0., .18, uv.y) * smoothstep(0., .18, 1. - uv.y), hem = smoothstep(0., .13, uv.y) * smoothstep(0., .10, 1. - uv.y) * smoothstep(0., .07, uv.x) * smoothstep(0., .07, 1. - uv.x); // 框的四邊淡回底色，接到頁面、放進卡片都沒有一條線
  vec3 col = acc.rgb; float alpha = acc.a;
  if (uLight < .5) {
    // 光暈：借縮小的那幾層
    vec3 glow = far < 2. ? (cubic(uv, 3.).rgb * .5 + cubic(uv, 5.).rgb * .8 + cubic(uv, 6.).rgb * .8) / 2.1 : vec3(0.); glow *= glow * 2.2 + .12;
    col += glow * uGlow * mix(hem, 1., acc.a) + cSky * halo * .30 * (1. - acc.a) * hem;
  } else { float sha = (cubic(uv + vec2(-.012, .035), 5.).a * .5 + cubic(uv + vec2(-.02, .06), 6.).a * .5) * (1. - acc.a) * .34 * hem; col += cDeep * sha * .25; alpha = max(alpha, sha); }
  float un = uLight > .5 ? max(alpha, 1e-3) : 1.; col /= un; // 淺色底：先除掉透明度再轉，邊才不會發白
  col = col / (1. + max(vec3(0.), col - .55) * .62);
  col = pow(max(col, 0.), vec3(1. / 2.2)) * un; if (uLight < .5) alpha = max(acc.a, max(col.r, max(col.g, col.b)));
  col += (hash(gl_FragCoord.xy) - .5) / 255. * uGrain * step(.002, alpha);
  if (uBaked > .5) { col += pow(cBg, vec3(1. / 2.2)) * (1. - alpha); alpha = 1.; }
  outColor = vec4(col, alpha);
}`,r=`#version 300 es
void main() { vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2. - 1., 0., 1.); }`,i=9.4,a=[{dpr:2,most:26e5},{dpr:1.6,most:18e5},{dpr:1.3,most:12e5},{dpr:1,most:8e5},{dpr:.8,most:45e4}],o={dark:{"--c-bg":`#05080F`,"--topic-cv":`#5FD4E8`,"--c-hot":`#FF9077`,"--sky-horizon":`#0D3355`,"--sky-halo":`#3E86D8`},light:{"--c-bg":`#F1F4F8`,"--topic-cv":`#0A6F88`,"--c-hot":`#B2402A`,"--sky-horizon":`#C9D8E8`,"--sky-halo":`#8FB2DC`},both:{"--elsa-accent":`#2F53A0`,"--elsa-accent-lt":`#BFE0FF`,"--elsa-hot":`#E0664C`,"--elsa-info":`#3FA9C4`}},s=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),c=(e,t,n)=>Math.min(n,Math.max(t,e));function l(e){let t=getComputedStyle(e),n=Object.assign(document.createElement(`canvas`),{width:1,height:1}).getContext(`2d`,{willReadFrequently:!0}),r=(e,t)=>(n.fillStyle=t,n.fillStyle=e||t,n.fillRect(0,0,1,1),[...n.getImageData(0,0,1,1).data.slice(0,3)].map(e=>(e/255)**2.2)),i=e.closest(`[data-theme]`)?.dataset.theme===`light`?`light`:`dark`,a=e=>r(t.getPropertyValue(e).trim(),o[i][e]??o.both[e]),c=a(`--c-bg`),l=c[0]*.21+c[1]*.72+c[2]*.07<.18,u=[1,1,1],d=a(`--elsa-accent-lt`);return l?{light:0,bg:c,cCool:a(`--topic-cv`),cHot:a(`--c-hot`),cIce:d,cDeep:s(a(`--sky-horizon`),a(`--sky-halo`),.3),cSky:a(`--sky-horizon`),cWhite:u,glow:.27}:{light:1,bg:c,cCool:s(a(`--elsa-info`),a(`--topic-cv`),.25),cHot:a(`--elsa-hot`),cIce:s(d,u,.35),cDeep:s(a(`--elsa-accent`),d,.45),cSky:a(`--sky-horizon`),cWhite:u,glow:0}}function u(e,i={}){let o=i.at??(matchMedia(`(prefers-reduced-motion: reduce)`).matches?9.4:void 0),s=o!==void 0,u=document.createElement(`canvas`);u.setAttribute(`aria-hidden`,`true`),u.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity 700ms ease`;let d={ready:Promise.resolve(!1),setProgress(){},pause(){},resume(){},dispose(){},seek(){},stats:()=>({})},f=u.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`,preserveDrawingBuffer:s}),p=()=>(u.remove(),f?.getExtension(`WEBGL_lose_context`)?.loseContext(),setTimeout(()=>e.dispatchEvent(new Event(`fx:gone`))),d);if(!f||!(f.getExtension(`EXT_color_buffer_float`)||f.getExtension(`EXT_color_buffer_half_float`)))return p();let m=f.getExtension(`WEBGL_debug_renderer_info`),h=String(f.getParameter(m?m.UNMASKED_RENDERER_WEBGL:f.RENDERER));if(!s&&/swiftshader|llvmpipe|software|basic render/i.test(h))return p();getComputedStyle(e).position===`static`&&(e.style.position=`relative`),e.append(u);let g=f.getExtension(`KHR_parallel_shader_compile`),ee=e=>{let t=f.createProgram();for(let[n,i]of[[f.VERTEX_SHADER,r],[f.FRAGMENT_SHADER,e]]){let e=f.createShader(n);f.shaderSource(e,i),f.compileShader(e),f.attachShader(t,e)}return f.linkProgram(t),{p:t,u:{}}},te=ee(t),_=ee(n),v=[te,_];f.flush();let ne=()=>!g||v.every(({p:e})=>f.getProgramParameter(e,g.COMPLETION_STATUS_KHR));function re(){for(let e of v){if(!f.getProgramParameter(e.p,f.LINK_STATUS))throw Error(f.getAttachedShaders(e.p).map(e=>f.getShaderInfoLog(e)).join(`
`)||f.getProgramInfoLog(e.p)||`link`);for(let t=f.getProgramParameter(e.p,f.ACTIVE_UNIFORMS);t--;){let{name:n}=f.getActiveUniform(e.p,t);e.u[n]=f.getUniformLocation(e.p,n)}}f.bindVertexArray(f.createVertexArray())}let y=f.createTexture(),b=f.createFramebuffer(),ie=matchMedia(`(max-width: 47.99rem)`).matches,ae=matchMedia(`(pointer: coarse)`).matches,x=i.level??(!s&&(ie||ae||(navigator.hardwareConcurrency||8)<=4)?1:0),S=x,C=[],oe=l(e),w=0,T=0,E=o??i.from??9.4,D=!1,O=``,k=0,A=0,j=!0,M=!0,N=!document.hidden,P=!1,F=!1,I=0,L=0,R=0,z=0,B=16.7,se=0,V=!1,H=0,U=0,W=0,G=0,K,ce=new Promise(e=>K=e);function q(){let t=e.getBoundingClientRect();if(w=t.width,T=t.height,!w||!T)return!1;let n=a[x],r=devicePixelRatio||1,i=s?r:Math.min(Math.max(r,1.5),n.dpr,Math.sqrt(n.most/(w*T))),o=Math.max(2,Math.round(w*i)),c=Math.max(2,Math.round(T*i));if(O===`${o}×${c}`)return!0;if(u.width=o,u.height=c,O=`${o}×${c}`,f.bindTexture(f.TEXTURE_2D,y),f.texImage2D(f.TEXTURE_2D,0,f.RGBA16F,o,c,0,f.RGBA,f.HALF_FLOAT,null),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.LINEAR_MIPMAP_LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE),f.bindFramebuffer(f.FRAMEBUFFER,b),f.framebufferTexture2D(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,y,0),f.checkFramebufferStatus(f.FRAMEBUFFER)!==f.FRAMEBUFFER_COMPLETE&&!f.isContextLost())throw Error(`framebuffer`);return!0}function le(){let e=w/T,t=e<1&&i.focus!==`center`?`low`:i.focus??(e>1.8?`right`:`center`);return t===`right`||t===`left`?{x:t===`left`?.262:.612,y:.372,r:Math.min(T*.765,w*.3825)}:t===`low`?{x:.373,y:.618,r:Math.min(T*.53,w*.655)}:{x:.408,y:.345,r:Math.min(T*.85,w*.54)}}function J(){if(!w||!T)return;let e=oe,t=E/18*Math.PI*2,n=le(),r=u.height/T,a=E/18%1,o=-.2+.055*Math.sin(t)+H*.07,s=.4+.03*Math.cos(t)-U*.05,l=[Math.sin(o)*Math.cos(s),-Math.sin(s),Math.cos(o)*Math.cos(s)],d=Math.hypot(l[2],l[0]),p=[l[2]/d,0,-l[0]/d],m=[l[1]*p[2]-l[2]*p[1],l[2]*p[0]-l[0]*p[2],l[0]*p[1]-l[1]*p[0]],h=t=>{f.useProgram(t.p);let i=t.u;f.uniform2f(i.uRes,u.width,u.height),f.uniform2f(i.uMid,n.x*u.width,(1-n.y)*u.height),f.uniform1f(i.uR,n.r*r*(1+.05*A)),f.uniform1f(i.uFar,3.4),f.uniform1f(i.uTau,a*.5),f.uniform1f(i.uLip,.42),f.uniform1f(i.uLight,e.light),f.uniformMatrix3fv(i.uEye,!1,[...p,...m,...l]);for(let t of[`cCool`,`cHot`,`cIce`,`cDeep`,`cSky`,`cWhite`,`cBg`])i[t]&&f.uniform3fv(i[t],t===`cBg`?e.bg:e[t])};f.viewport(0,0,u.width,u.height),f.disable(f.BLEND),f.bindFramebuffer(f.FRAMEBUFFER,b),h(te),f.drawArrays(f.TRIANGLES,0,3),f.bindFramebuffer(f.FRAMEBUFFER,null),f.bindTexture(f.TEXTURE_2D,y),f.generateMipmap(f.TEXTURE_2D),h(_);let g=_.u;f.uniform1i(g.uShell,0),f.uniform1f(g.uGrow,a),f.uniform1f(g.uCell,.034*c(420/n.r,1,1.5)),f.uniform1f(g.uFront,-.84-.75*A),f.uniform1f(g.uGlow,e.glow),f.uniform1f(g.uBaked,+!!i.baked),f.uniform1f(g.uGrain,i.grain??1),f.drawArrays(f.TRIANGLES,0,3)}function Y(e){if(I=0,!P){try{if(F){let t=Math.min(e-L,100);L=e,E=(E+t/1e3)%18;let n=1-Math.exp(-t/300);H+=(W-H)*n,U+=(G-U)*n,A+=(k-A)*n,J(),ue(t)}else{if(!D){if(!ne()){I=requestAnimationFrame(Y);return}re(),D=!0}if(!q()||(s||(E%=18),J(),F=!0,u.style.opacity=`1`,K(!0),L=e,s))return;ue(0)}}catch(e){Z(e);return}j&&M&&N&&!s&&(I=requestAnimationFrame(Y))}}function ue(e){if(B+=(e-B)*.05,!(++R<40)){if((z=B>(V?60:22)?z+1:Math.max(0,z-2))>=45){if(V)return Z();x===S&&(se=B),x<a.length-1?(C[x]=(C[x]??0)+1,X(x+1)):B>60?Z():B>se*.9?(V=!0,X(S)):z=0}else R>900&&B<17.4&&x>S&&(C[x-1]??0)<2&&X(x-1)}}function X(e){x=e,z=R=0,B=16.7,q()}function Z(t){P||(t&&console.warn(`fplia`,t),P=!0,K(!1),e.dispatchEvent(new Event(`fx:gone`)))}let Q=()=>{!I&&!P&&M&&N&&(j||!F)&&(L=performance.now(),I=requestAnimationFrame(Y))},$=()=>{if(!P){if(!F)return Q();try{q()&&J()}catch(e){Z(e)}}},de=new MutationObserver(()=>{oe=l(e),$()});for(let t=e;t;t=t.parentElement)(t===e||t===document.documentElement||t.dataset.theme)&&de.observe(t,{attributes:!0,attributeFilter:[`data-theme`,`class`,`style`]});let et=new ResizeObserver($);et.observe(e);let tt=new IntersectionObserver(e=>{(M=e[e.length-1].isIntersecting)?Q():(cancelAnimationFrame(I),I=0)});tt.observe(e),u.addEventListener(`webglcontextlost`,()=>{cancelAnimationFrame(I),I=0,setTimeout(Z)});let nt=()=>{N=!document.hidden,Q()};document.addEventListener(`visibilitychange`,nt);let rt=e=>{e.pointerType===`mouse`&&(W=e.clientX/innerWidth*2-1,G=e.clientY/innerHeight*2-1)};return s||addEventListener(`pointermove`,rt,{passive:!0}),Q(),{ready:ce,setProgress(e){k=c(e||0,0,1),(s||!j)&&(A=k,$())},pause(){j=!1,cancelAnimationFrame(I),I=0},resume(){j=!0,Q()},seek(e){E=(e%18+18)%18,$()},stats:()=>({fps:Math.round(1e3/B),tier:x,time:+E.toFixed(2),pixels:`${u.width}×${u.height}`,card:h}),dispose(){P||(P=!0,K(!1)),cancelAnimationFrame(I),de.disconnect(),et.disconnect(),tt.disconnect(),document.removeEventListener(`visibilitychange`,nt),removeEventListener(`pointermove`,rt),f.getExtension(`WEBGL_lose_context`)?.loseContext(),u.remove()}}}var d=(e,t)=>u(e,{...t,from:i,get focus(){return e.clientWidth<e.clientHeight?void 0:`right`}});export{d as mount};