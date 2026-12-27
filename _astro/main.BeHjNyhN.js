var e=`#version 300 es
precision highp float; precision highp sampler2D;
const float TAU = 6.2831853;
float sq(float x) { return x * x; }                                            // 負數不能丟給 pow，有的晶片會變成壞點
float fall(float hi, float lo, float x) { return 1. - smoothstep(lo, hi, x); } // 倒過來的 smoothstep 規格上沒有定義，正著算再反過來
float dice(uint n) { n = n * 747796405u + 2891336453u; n = ((n >> ((n >> 28u) + 4u)) ^ n) * 277803737u; return float((n >> 22u) ^ n) / 4294967296.; } // 整數亂數：每種晶片都算出同一個值
`,t=`
uniform vec4 uCard;   // 半寬、半高、孔距、孔半徑
uniform float uRows;
float cell(int j, vec4 a, vec4 b) { return j < 4 ? a[j] : b[j - 4]; }
float plate(vec2 q) { vec2 d = abs(q) - uCard.xy + .016; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - .016; }
/** 離最近那一格孔心多遠；row 是第幾格（0 在最上面），範圍外給 -1 */
float hole(vec2 q, out int row) {
  float top = .5 * (uRows - 1.) * uCard.z, f = (top - q.y) / uCard.z;
  float j = clamp(floor(f + .5), 0., uRows - 1.);
  row = int(j);
  return length(q - vec2(0., top - j * uCard.z));
}
/** 孔往外暈開的光：最近的那一格加上它上面或下面那一格，格與格的交界才不會被切一刀。x＝兩格加起來，y＝只算第 row 格 */
vec2 halo(vec2 q, int j, float h, vec4 a, vec4 b, float s, float row) {
  float top = .5 * (uRows - 1.) * uCard.z; int i = (top - q.y) / uCard.z > float(j) ? j + 1 : j - 1;
  float c = max(cell(j, a, b), 0.), e = i < 0 || i >= int(uRows) ? 0. : max(cell(i, a, b), 0.);
  float x = exp(-max(h - uCard.w * c, 0.) / s) * c, y = exp(-max(length(q - vec2(0., top - float(i) * uCard.z)) - uCard.w * e, 0.) / s) * e;
  return vec2(x + y, (float(j) == row ? x : 0.) + (float(i) == row ? y : 0.));
}
`,n=`
layout(location=0) in vec2 aQuad;
layout(location=1) in vec4 aPos;   // 中心、亮度（這個詞多常出現）
layout(location=2) in vec4 aRight; // 右、紅多少
layout(location=3) in vec4 aUp;    // 上、淡出
layout(location=4) in vec4 aA;
layout(location=5) in vec4 aB;     // 第 5 到 7 格、w＝是不是中間那張
`,r=`${e}${n}${t}
uniform float uL, uH, uShift;
out vec2 q; out float y; flat out vec4 vA, vB; flat out vec3 k;
void main() {
  if (aB.w > .5) { gl_Position = vec4(2., 2., 2., 1.); q = vec2(0.); y = 0.; vA = vB = vec4(0.); k = vec3(0.); return; } // 懸空那張不進光圖：它就在燈的正下方，方位沒有定義（atan(0,0) 每種晶片答案不同）
  q = aQuad * uCard.xy * 1.08;
  vec3 P = aPos.xyz + aRight.xyz * q.x + aUp.xyz * q.y; y = P.y;
  float c = atan(aPos.x, aPos.z), d = atan(P.x, P.z) - c; d -= TAU * floor(d / TAU + .5);
  float r = max(length(P.xz), .12);
  gl_Position = vec4((c + d) / 3.14159265 + uShift, ((uL + (P.y - uL) / r) / uH) * 2. - 1., 0., 1.);
  vA = aA; vB = aB; k = vec3(aPos.w, aRight.w, aUp.w);
}`,i=`${e}${t}
in vec2 q; in float y; flat in vec4 vA, vB; flat in vec3 k; out vec4 o;
void main() {
  int j; float d = hole(q, j), a = max(cell(j, vA, vB), 0.), r = uCard.w * a, w = max(fwidth(d), .002);
  float through = a > 0. ? fall(w, -w, d - r) : 0., solid = fall(.004, -.004, plate(q)) * (1. - through);
  o = vec4(vec2(1. - k.y, k.y) * through * k.x, solid, k.x * smoothstep(.0, .06, y)) * k.z * step(0., y);
}`,a=`${e}${n}${t}
uniform mat4 uVP; uniform vec3 uEye; uniform float uMirror;
out vec2 q; out vec3 P; flat out vec4 vA, vB; flat out vec3 k, N, X, Y;
void main() {
  vec3 flip = vec3(1., uMirror, 1.);
  X = aRight.xyz; Y = aUp.xyz; N = cross(X, Y);
  // 牌有厚度：剛好側著看的時候也留一條邊，不會斷成虛線
  vec3 V = normalize(uEye * flip - aPos.xyz); float c = dot(V, N), thin = .075;
  q = aQuad * (uCard.xy + vec2(.02 + .007 / max(abs(c), thin), .03));   // 側得越厲害，一個像素在牌面上越寬，外圈要留越多才不會有鋸齒
  if (abs(c) < thin) { float s = dot(V, X), e = asin(clamp((c < 0. ? -thin : thin) / max(length(vec2(c, s)), .2), -1., 1.)) - atan(c, abs(s) + 1e-5), g = s < 0. ? -e : e; vec3 x0 = X, n0 = N; X = x0 * cos(g) - n0 * sin(g); N = n0 * cos(g) + x0 * sin(g); }
  P = aPos.xyz + X * q.x + Y * q.y;
  gl_Position = uVP * vec4(P * flip, 1.);
  vA = aA; vB = aB; k = vec3(aPos.w, aRight.w, aUp.w);
}`,o=`${e}${t}
uniform vec3 uEye; uniform float uMirror, uL, uRow, uFlare, uThick, uGhost, uWake;
in vec2 q; in vec3 P; flat in vec4 vA, vB; flat in vec3 k, N, X, Y; out vec4 o;
void main() {
  float w = fwidth(q.x) + fwidth(q.y); if (P.y < 0.) discard;
  vec3 eye = uEye; eye.y *= uMirror;
  vec3 V = normalize(P - eye); float side1 = -dot(V, N);        // 正＝看到朝外的那一面（背光），負＝看到朝裡的那一面（被燈照著）
  vec3 n = side1 > 0. ? N : -N, v = vec3(dot(V, X), dot(V, Y), max(abs(side1), .10));
  float outer = smoothstep(-.12, .12, side1);
  vec2 back = q + v.xy / v.z * uThick;                          // 看穿到背面時落在牌面的哪裡
  int j, jb; float ghost = vB.w;
  float d = plate(q), db = plate(back), h = hole(q, j), hb = hole(back, jb), c = cell(j, vA, vB), cb = cell(jb, vA, vB);
  float r = uCard.w * max(c, 0.), rb = uCard.w * max(cb, 0.);
  float body = fall(w * .5, -w * .5, d), side = fall(w * .5, -w * .5, db) * (1. - body);
  float open = c > .02 ? fall(w * .5, -w * .5, h - r) * body : 0.;
  float through = open * (cb > .02 ? fall(w * .5, -w * .5, hb - rb) : 0.), wall = open - through;

  vec3 toL = vec3(0., uL, 0.) - P; float dl = length(toL); toL /= dl;
  float b = k.x, up = clamp(P.y / (2. * uCard.y), 0., 1.);
  float lamp = max(dot(-N, toL), 0.) / (.22 + dl * dl);          // 朝裡那一面被燈照到多少
  float glint = pow(max(dot(reflect(V, -N), toL), 0.), 18.) * (1. - outer);   // 反光：牌在飛、鏡頭在動的時候會一張一張閃過去
  float inside = .016 + b * (.05 + 1.05 * lamp * lamp + .32 * lamp * up) + glint * (.05 + .55 * b);
  float outside = .016 + b * (.05 + .20 * exp(-P.y * 7.)) + .05 * pow(1. - v.z, 3.);
  float face = mix(inside, outside, outer);
  float edge = exp(-sq(d / (.0030 + w * .5))) * mix(.07 + .70 * b, .10 + .42 * b * (.4 + up), outer);
  vec2 lip = halo(q, j, h, vA, vB, mix(.010, .016, outer), uRow) * b / (1. + .5 * b) * mix(.45, .80, outer);
  float zero = c < -.02 ? exp(-sq((h - uCard.w * .82) / (.0024 + w * .42))) * (.05 + .26 * b) * -c : 0.;
  float blaze = through * b / (1. + .35 * b) * mix(.05, 2.1, outer) + wall * b * mix(.9, 1.9, outer);
  float flare = float(j) == uRow ? uFlare : 0.;
  float I = (face + zero) * (body - open) + edge + lip.x * (body - open) + blaze + side * (.05 + b * .55) + (.25 + b) * (flare * (through * .9 + wall) + uFlare * lip.y * .8 * body);
  float A = (body - open) * .97 + wall * .9 + side * .95 + edge * .35;
  vec2 mixTone = vec2(1. - k.y, k.y);

  if (ghost > .5) {                                              // 中間那張：還沒看清的格子是霧面的，看清的才是亮孔或空圈
    float known = min(abs(c), 1.), fog = (1. - known) * fall(uCard.w, uCard.w * .5, h);
    ivec2 dot2 = ivec2(floor(q * 460.)) + 4096; float grain = dice(uint(dot2.x) * 8192u + uint(dot2.y));
    I = (body - open) * (.016 + .034 * up) * (.6 + .6 * uWake) + exp(-sq(d / (.0030 + w * .5))) * mix(.42, .95, uWake) + fog * (.04 + .22 * grain) * mix(.5, 1., uWake) + max(c, 0.) * fall(w, -w, h - r) * 1.9
      + (c < 0. ? exp(-sq((h - uCard.w * .82) / (.003 + w * .4))) * .85 * -c : 0.) + halo(q, j, h, vA, vB, .014, -1.).x * .55 * body + (uRow < 0. ? 0. : uFlare * exp(-max(length(q - vec2(0., (.5 * (uRows - 1.) - uRow) * uCard.z)) - uCard.w, 0.) / .024) * 1.25) * body + uGhost * (body * .10 + sq(fall(.024, -.006, d)) * .42);
    A = max(body * .84, exp(-sq(d / .004)) * .3);
  }
  float fade = k.z * (uMirror < 0. ? .42 * exp(-P.y * 3.6) : 1.);
  o = vec4(mixTone * max(I, 0.), 0., min(A, 1.)) * fade;
}`,s=`
uniform sampler2D uG; uniform float uL, uH;
/** 從光源經過這一點的那條線，穿過牌圈時的方位與高度 */
vec2 slot(vec3 P, float r) { return vec2(atan(P.x, P.z) / TAU + .5, (uL + (P.y - uL) / max(r, .02)) / uH); }
vec4 shine(vec3 P, float r, float lod) {
  vec2 g = slot(P, r); if (g.y < 0. || g.y > 1.) return vec4(0.);
  vec4 s = textureLod(uG, g, lod); s.rg *= 1.25 / (1. + .25 * (s.r + s.g)); return s;   // 兩張牌的光疊在一起時別爆掉
}
`,c=`
uniform vec3 uEye, uR, uU, uF; uniform vec4 uLens; // uLens：水平、垂直的張角，主體往右、往上移多少
vec3 ray(vec2 ndc) { return normalize(uF + uR * (ndc.x - uLens.z) * uLens.x + uU * (ndc.y - uLens.w) * uLens.y); }
`,l=`${e}out vec2 uv; void main() { uv = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.; gl_Position = vec4(uv * 2. - 1., 0., 1.); }`,u=`${e}${c}${s}
uniform vec4 uPulse; uniform vec2 uSlots; in vec2 uv; out vec4 o;
void main() {
  vec3 d = ray(uv * 2. - 1.); vec2 z = (uv * 2. - 1. - uLens.zw) * vec2(uLens.x / uLens.y, 1.);
  o = vec4(0., 0., .012 * exp(-dot(z, z) * 1.9), 1.);
  if (d.y > -1e-3) return;
  vec3 P = uEye - d * (uEye.y / d.y); float r = length(P.xz), w = fwidth(r); if (r > 2.7) return;
  float th = atan(P.x, P.z) / TAU + .5, away = max(r - 1., 0.);
  float far = fall(2.45, 1.2, r);
  vec2 beam = vec2(0.);
  if (r > 1.) {
    vec4 s = shine(P, r, clamp(.4 + away * 1.6, .4, 2.8)), soft = shine(P, r, 4.2);
    beam = (s.rg * 2.1 + soft.rg * .75) / (.45 + .55 * r * r);
  }
  vec4 foot = textureLod(uG, vec2(th, .12), 4.4);
  float shade = r < 1. ? foot.a * (.05 + .30 * r * r * r) : foot.a * .10 * exp(-away * 7.);   // 圈裡的地：亮的那一頭比較亮
  float contact = exp(-sq((r - 1.) / .03)) * .8;                                          // 牌腳踩到地的那一圈暗
  float pulse = exp(-sq((r - uPulse.x) / (.014 + .018 * uPulse.x))) * uPulse.y; vec4 all = textureLod(uG, vec2(th, .3), 5.); float warm = all.g / (all.r + all.g + 1e-4);
  // 台面上一圈插牌的細槽：牌退場之後還看得出原來有幾張
  float at = abs(fract((th - .5 - uSlots.y) * uSlots.x) - .5) - .40, slit = exp(-sq((r - 1.) / (.0045 + w * .6))) * fall(.02, -.02, at);
  o.rg = beam * far + vec2(slit * .09, 0.) + vec2(1. - warm, warm) * shade * (1. - contact) + vec2(0., pulse * .42 * far + exp(-r * r * 9.) * uPulse.z);
  o.b += far * .006 * exp(-r * r * .3);
}`,d=`${e}${c}${s}
uniform float uSteps, uAir, uCore; in vec2 uv; out vec4 o;
void main() {
  vec3 d = ray(uv * 2. - 1.); o = vec4(0.);
  // 只走「地面到光源、半徑 Rm 以內」這一塊
  const float Rm = 2.5; float a = dot(d.xz, d.xz), b = dot(uEye.xz, d.xz), c = dot(uEye.xz, uEye.xz), q = b * b - a * (c - Rm * Rm);
  if (q <= 0.) return; q = sqrt(q);
  float t0 = (-b - q) / a, t1 = (-b + q) / a, ya = (uL * .98 - uEye.y) / d.y, yb = -uEye.y / d.y;
  t0 = max(max(t0, min(ya, yb)), 0.); t1 = min(t1, max(ya, yb)); if (t1 <= t0) return;
  // 牌圈會擋住後面的光：視線穿進、穿出牌圈的那兩點各看一次有沒有牌
  float q1 = b * b - a * (c - 1.), in1 = 1e9, out1 = 1e9, T1 = 1., T2 = 1.;
  if (q1 > 0.) { q1 = sqrt(q1); in1 = (-b - q1) / a; out1 = (-b + q1) / a;
    vec3 p = uEye + d * in1; if (p.y > 0. && p.y < uH) T1 = 1. - .92 * min(textureLod(uG, slot(p, 1.), .5).b, 1.);
    p = uEye + d * out1; if (p.y > 0. && p.y < uH) T2 = 1. - .92 * min(textureLod(uG, slot(p, 1.), .5).b, 1.); }
  // 4×4 的規則抖動，後面剛好用 4×4 的方框抹平：等於多走 16 倍的步數，不留顆粒
  const float M[16] = float[16](0., 8., 2., 10., 12., 4., 14., 6., 3., 11., 1., 9., 15., 7., 13., 5.); ivec2 px = ivec2(gl_FragCoord.xy) & 3; float n = (M[px.y * 4 + px.x] + .5) / 16.;
  float dt = (t1 - t0) / uSteps; vec2 sum = vec2(0.); float core = 0.;
  for (float i = 0.; i < uSteps; i++) {
    float t = t0 + (i + n) * dt; vec3 P = uEye + d * t; float r = length(P.xz), T = t > out1 ? T1 * T2 : t > in1 ? T1 : 1.;
    vec3 L = P - vec3(0., uL, 0.); float l2 = dot(L, L);
    if (r > 1.) { vec4 s = shine(P, r, clamp(.5 + (r - 1.) * 1.7, .5, 2.8)); float ph = .7 + 1.3 * sq(max(dot(-d, L / sqrt(l2)), 0.));
      sum += s.rg * T * ph * fall(Rm, 1.1, r) / (.35 + .65 * r * r); }
    else core += T * exp(-r * r * 9.) * fall(1., .3, P.y);
  }
  o = vec4(sum * dt * uAir + vec2(0., core * dt * uCore), 0., 1.);
}`,f=`${e}${s}
uniform mat4 uVP; uniform float uT, uPx, uMote; out vec2 I;
void main() {
  uint g = uint(gl_VertexID) * 6u; float i = float(gl_VertexID), r = 1.02 + 1.15 * pow(dice(g), 1.4), a = TAU * dice(g + 1u) + sin(uT * TAU + i) * .05, y = .02 + .9 * dice(g + 2u) * dice(g + 3u) + .03 * sin(uT * TAU * 2. + i * 1.7);
  vec3 P = vec3(sin(a) * r, y, cos(a) * r); vec4 s = shine(P, r, 1.5);
  gl_Position = uVP * vec4(P, 1.); float big = .6 + 1.5 * pow(dice(g + 4u), 3.);
  I = (s.rg * 4. + vec2(.05, 0.)) * (.4 + .6 * dice(g + 5u)) * uMote; gl_PointSize = max(uPx * big * 2.4, 1.5);
}`,p=`${e}in vec2 I; out vec4 o; void main() { vec2 d = gl_PointCoord - .5; o = vec4(I * fall(.5, .05, length(d)), 0., 0.); }`,m=`${e}uniform sampler2D uA, uB; uniform vec2 uStep; uniform float uMix; in vec2 uv; out vec4 o;
void main() { vec4 s = vec4(0.); for (int i = 0; i < 4; i++) { vec2 p = uv + uStep * vec2(i & 1, i >> 1) * 2. - uStep; vec4 a = texture(uA, p); if (uMix > 0.) a += texture(uB, p) * uMix; s += a; } o = min(s * .25, vec4(6.)); }`,h=`${e}uniform sampler2D uA; uniform vec2 uStep; in vec2 uv; out vec4 o;
void main() { o = (texture(uA, uv + uStep * vec2(-.5, -.5)) + texture(uA, uv + uStep * vec2(1.5, -.5)) + texture(uA, uv + uStep * vec2(-.5, 1.5)) + texture(uA, uv + uStep * vec2(1.5, 1.5))) * .25; }`,g=`${e}uniform sampler2D uA; uniform vec2 uStep; in vec2 uv; out vec4 o;
void main() { o = texture(uA, uv) * .227027; o += (texture(uA, uv + uStep * 1.384615) + texture(uA, uv - uStep * 1.384615)) * .316216; o += (texture(uA, uv + uStep * 3.230769) + texture(uA, uv - uStep * 3.230769)) * .070270; }`,_=`${e}
uniform sampler2D uScene, uAirT, uB1, uB2; uniform vec2 uAirPx, uRes; uniform vec4 uKeep, uOval; uniform vec3 uBg, uTone, uHot, uSky; uniform float uDark, uShow, uGain, uGrain; in vec2 uv; out vec4 o;
vec3 lin(vec3 c) { return mix(c / 12.92, pow((c + .055) / 1.055, vec3(2.4)), step(.04045, c)); }
vec3 srgb(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
void main() {
  // 字的那一邊要乾淨；上下與右邊也收進底色，框的邊才看不出來
  vec2 e = abs(uv * 2. - 1. - uOval.xy) / uOval.zw; e = pow(e, vec2(2.4));
  float m = smoothstep(uKeep.x, uKeep.y, uv.x) * smoothstep(uKeep.z, uKeep.w, 1. - uv.y) * fall(1., .30, e.x + e.y) * uShow * uGain;
  vec3 bg = lin(uBg), c;
  if (m == 0.) { o = vec4(srgb(uDark > .5 ? 1. - (1. - bg) : bg), 1.); return; }
  vec3 I = (texture(uScene, uv).rgb + texture(uAirT, uv - uAirPx * .5).rgb + texture(uB1, uv).rgb * .26 + texture(uB2, uv).rgb * .34) * m;
  if (uDark > .5) { vec3 T = lin(uTone), H = lin(uHot); c = 1. - (1. - bg) * exp(-(pow(T, vec3(2.1)) * I.r * 1.7 + T * I.r * I.r * .9 + pow(H, vec3(1.35)) * I.g * 1.9 + H * I.g * I.g * .9 + lin(uSky) * I.b)); }
  else { I = 1.7 * (1. - exp(-I / 1.7)); c = bg * exp(-(-log(max(lin(uTone) / bg, .002)) * I.r * .85 - log(max(lin(uHot) / bg, .002)) * I.g * .95 - log(max(lin(uSky) / bg, .002)) * I.b * .30)); }   // 墨最濃也還看得出是紫的
  float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5;
  o = vec4(srgb(c) + n * uGrain / 255. * step(.0015, I.r + I.g + I.b), 1.);
}`,v=16,y=7.12,b=Math.PI*2,x={fly:1.2,spread:1.4,flight:2.9,read:7,each:.98,win:12.1,rise:13.9},S=e=>e<0?0:e>1?1:e,C=(e,t,n)=>(n=S((n-e)/(t-e)))*n*(3-2*n),w=e=>{let t=e*e*(3-2*e);return t+(e*e*e*(e*(6*e-15)+10)-t)*.45},T=(e,t,n)=>e+(t-e)*n;function E(e){return()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296}}function ee({bits:e=5,seed:t=5606,answer:n=6,start:r=-34}={}){let i=1<<e,a=E(t),o=Array.from({length:i},(e,t)=>t);for(let e=i-1;e>0;e--){let t=Math.floor(a()*(e+1));[o[e],o[t]]=[o[t],o[e]]}let s=o.indexOf(n),c=Array.from({length:i},(e,t)=>1/(t+3.7)),l=c.reduce((e,t)=>e+t,0),u=c.map(e=>e/l),d=(t,n)=>t>>e-1-n&1,f=(e,t)=>d(e,t)?-1:1,p=[3,0,4,2,5,1].filter(t=>t<e),m=e=>r*Math.PI/180+(e+.5)/i*b,h=Array.from({length:e+1},(e,t)=>u.reduce((e,r,i)=>e+(p.slice(0,t).every(e=>d(o[i],e)===d(n,e))?r:0),0)),g=e=>(e/=u[0])<1?e:Math.min(2,1+.45*Math.log2(e)),_=Array.from({length:i},(t,r)=>{let i=m(r),s=(m(o[r])-i)%b;s<.35&&(s+=b);let c=p.findIndex(e=>d(o[r],e)!==d(n,e)),l=c<0?e:c;return{from:i,turn:s,wait:a(),wide:T(-.3,.34,a()),high:T(.1,.62,a()),lean:T(-.55,.4,a()),lag:a(),miss:c,stay:l,dim:g(u[r]),steps:h.map((e,t)=>g(u[r]/h[Math.min(t,l)]))}});return{bits:e,n:i,perm:o,prob:u,left:h,word:s,answer:n,order:p,bit:d,angle:m,card:function(t,n,r){let a=_[t];if(r.shine=a.dim,r.hot=0,r.fade=1,r.pitch=0,r.roll=0,r.r=1,r.y=0,r.lift=0,r.size=1,r.join=0,r.cells.fill(0),n>=x.rise){let o=S((n-x.rise-t/i*.7)/.95);r.a=a.from,r.y=-((1-o)**3);for(let n=0;n<e;n++)r.cells[n]=f(t,n);return r}let c=x.fly+a.wait*x.spread,l=w(S((n-c)/x.flight)),u=Math.sin(Math.PI*l);r.a=a.from+a.turn*l,r.r=1+a.wide*u,r.lift=a.high*u,r.pitch=a.lean*u,r.roll=-.1*a.turn*u;let d=c+x.flight*.5;for(let i=0;i<e;i++){let e=C(d-.34+i*.11,d+.02+i*.11,n);r.cells[i]=T(f(t,i),f(o[t],i),e)}let p=n-c-x.flight+.1;p>0&&(r.shine*=1+.55*C(0,.08,p)*Math.exp(-p*4.5));for(let t=0;t<e;t++){let e=C(x.read+t*x.each+.12,x.read+t*x.each+.75,n);e>0&&(r.shine=T(a.steps[t],a.steps[t+1],e))}if(t!==s){if(a.miss>=0){let e=S((n-x.read-a.miss*x.each-.14-a.lag*.26)/.72);r.y=-(e*e*(3-2*e))}return r}return r.hot=C(x.win-.45,x.win+.15,n),r.y=-C(x.rise-.62,x.rise-.02,n),r},ghost:function(t,r){r.cells.fill(0),r.row=-1,r.flare=0,r.pulse=-1;for(let i=0;i<e;i++){let e=p[i],a=x.read+i*x.each,o=C(a-.1,a+.16,t)*(1-C(x.rise+.25+i*.12,x.rise+.8+i*.12,t));r.cells[e]=f(n,e)*o,t>=a-.1&&t<a+x.each-.1&&(r.row=e,r.flare=C(a-.1,a+.05,t)*Math.exp(-Math.max(t-a,0)*3.6),r.pulse=Math.max(0,t-a))}return r.wake=C(x.read-1.1,x.read-.1,t)*(1-C(x.rise+.5,x.rise+1.9,t)),r.flash=C(x.win-.1,x.win+.25,t)*(1-C(x.rise-.5,x.rise+.4,t)),r},own:_}}var D=Math.PI*2,te=.62,ne=1.06,re=1,ie=[{dpr:2,air:2,steps:30,motes:420,glow:!0},{dpr:1.5,air:2,steps:24,motes:300,glow:!0},{dpr:1.1,air:3,steps:20,motes:200,glow:!0},{dpr:.8,air:3,steps:14,motes:120,glow:!1}],ae=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],O=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],oe=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],se=e=>{let t=Math.hypot(...e)||1;return e.map(e=>e/t)},ce=(e,t,n)=>(n=Math.min(1,Math.max(0,(n-e)/(t-e))))*n*(3-2*n);function le(e,t,n,r=e>=900){let i=e/t;if(i<1.15)return{size:Math.min(.6*i,.62),x:0,y:-.38,keep:[-1,-.5,.4,.52],oval:[0,-.38,1.9,.64]};if(i<1.78&&!r||n===`center`)return{size:.64*Math.min(1,i/1.6),x:0,y:.03,keep:[-1,-.5,-1,-.5],oval:[0,0,1.12,1.04]};let a=n===`left`?-1:1;return{size:.62*Math.min(1,i/2+.05),x:.385*a,y:.06,keep:a>0?[.4,.54,-1,-.5]:[-1,-.5,-1,-.5],oval:[.385*a,.02,.74,1]}}function k(e,t={}){let n=ee(t.deck),s=n.n,c=matchMedia(`(prefers-reduced-motion: reduce)`),v=t.still??c.matches,b=document.createElement(`canvas`);b.setAttribute(`aria-hidden`,`true`),b.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none`;let x,S=new Promise(e=>{x=e}),C=!1,w=null,T=0,E=!1,k=!0,ue=!1,A=t.start??0,j=0,M=Math.min(1,Math.max(0,+t.progress||0)),N=M,P=t.quality??0,F=!0,de=0,et=0,I=16.7,L=t.fade&&!v?0:1,tt=0,R=!1,z=!1,nt=0,rt=t.quality!=null,B=[],it=()=>{C||z||(z=!0,$(),x(!1),e.dispatchEvent(new Event(`fx:gone`)))},at=()=>(queueMicrotask(it),{ready:S,setProgress(){},pause(){},resume(){},renderAt(){},stats:()=>null,dispose(){C=!0,x(!1),w?.getExtension(`WEBGL_lose_context`)?.loseContext()}});w=b.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!!t.capture});let ot=w&&w.getExtension(`WEBGL_debug_renderer_info`),st=ot?String(w.getParameter(ot.UNMASKED_RENDERER_WEBGL)):``,ct=w&&(w.getExtension(`EXT_color_buffer_float`)||w.getExtension(`EXT_color_buffer_half_float`));if(!w||!ct||/swiftshader|llvmpipe|software|basic render/i.test(st)&&!t.capture)return at();w.getExtension(`OES_texture_float_linear`);function V(e,t,n){let r=w.createProgram();for(let[i,a]of[[w.VERTEX_SHADER,e],[w.FRAGMENT_SHADER,t]]){let e=w.createShader(i);if(w.shaderSource(e,a),w.compileShader(e),w.attachShader(r,e),!w.getShaderParameter(e,w.COMPILE_STATUS)&&!w.isContextLost())throw Error(`${n}: ${w.getShaderInfoLog(e)}`)}if(w.linkProgram(r),!w.getProgramParameter(r,w.LINK_STATUS)&&!w.isContextLost())throw Error(`${n}: ${w.getProgramInfoLog(r)}`);let i={};for(let e=w.getProgramParameter(r,w.ACTIVE_UNIFORMS)-1;e>=0;e--){let t=w.getActiveUniform(r,e).name;i[t]=w.getUniformLocation(r,t)}return{p:r,u:i}}let H;try{H={gobo:V(r,i,`gobo`),card:V(a,o,`card`),floor:V(l,u,`floor`),air:V(l,d,`air`),mote:V(f,p,`mote`),down:V(l,m,`down`),blur:V(l,g,`blur`),even:V(l,h,`even`),final:V(l,_,`final`)}}catch(e){return console.warn(`[mdmprime]`,e.message),at()}let lt=new Float32Array((s+1)*20),ut=w.createBuffer(),dt=w.createBuffer(),en=w.createVertexArray(),tn=w.createVertexArray();w.bindVertexArray(en),w.bindBuffer(w.ARRAY_BUFFER,ut),w.bufferData(w.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),w.STATIC_DRAW),w.enableVertexAttribArray(0),w.vertexAttribPointer(0,2,w.FLOAT,!1,0,0),w.bindBuffer(w.ARRAY_BUFFER,dt),w.bufferData(w.ARRAY_BUFFER,lt.byteLength,w.DYNAMIC_DRAW);for(let e=0;e<5;e++)w.enableVertexAttribArray(e+1),w.vertexAttribPointer(e+1,4,w.FLOAT,!1,80,e*16),w.vertexAttribDivisor(e+1,1);let U=(e,t,n,r)=>{let i=w.createTexture(),a=w.createFramebuffer();return w.bindTexture(w.TEXTURE_2D,i),w.texStorage2D(w.TEXTURE_2D,r?Math.floor(Math.log2(Math.max(e,t)))+1:1,w.RGBA16F,e,t),w.texParameteri(w.TEXTURE_2D,w.TEXTURE_MIN_FILTER,r?w.LINEAR_MIPMAP_LINEAR:w.LINEAR),w.texParameteri(w.TEXTURE_2D,w.TEXTURE_MAG_FILTER,w.LINEAR),w.texParameteri(w.TEXTURE_2D,w.TEXTURE_WRAP_S,n?w.REPEAT:w.CLAMP_TO_EDGE),w.texParameteri(w.TEXTURE_2D,w.TEXTURE_WRAP_T,w.CLAMP_TO_EDGE),w.bindFramebuffer(w.FRAMEBUFFER,a),w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,i,0),{tex:i,fbo:a,w:e,h:t}},nn=e=>{e&&(w.deleteTexture(e.tex),w.deleteFramebuffer(e.fbo))},rn=U(1024,192,!0,!0),W=null;function G(){let n=e.getBoundingClientRect(),r=Math.max(1,Math.round(n.width)),i=Math.max(1,Math.round(n.height)),a=r<700,o=ie[P],s=t.dpr??Math.min(devicePixelRatio||1,a?Math.min(o.dpr,1.5):o.dpr),c=Math.max(2,Math.round(r*s)),l=Math.max(2,Math.round(i*s));if(W&&W.w===c&&W.h===l&&W.level===P)return;if(W)for(let e of[`scene`,`raw`,`air`,`b1`,`c1`,`b2`,`c2`])nn(W[e]);b.width=c,b.height=l;let u=e=>[Math.max(1,Math.ceil(c/e)),Math.max(1,Math.ceil(l/e))],d=o.air*(s>1.6?1.5:1);W={w:c,h:l,dpr:s,level:P,a:r/i,phone:a,scene:U(c,l),raw:U(...u(d)),air:U(...u(d)),b1:U(...u(4*Math.max(1,s))),c1:U(...u(4*Math.max(1,s))),b2:U(...u(14*Math.max(1,s))),c2:U(...u(14*Math.max(1,s)))},F=!0}let K=document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0}),an=e=>{K.fillStyle=`#000`,K.fillStyle=e,K.fillRect(0,0,1,1);let[t,n,r]=K.getImageData(0,0,1,1).data;return[t/255,n/255,r/255]},q=null;function on(){let n=getComputedStyle(e),r=(e,t)=>{for(let t of e){let e=n.getPropertyValue(t).trim();if(e)return an(e)}return an(t)},i=r([`--c-bg`],e.closest(`[data-theme]`)?.dataset.theme===`light`?`#F1F4F8`:`#05080F`),a=t.theme?t.theme===`dark`:i[0]+i[1]+i[2]<1.5;q={bg:i,dark:a,tone:r([`--topic-generative`,`--tone`],a?`#D2AAF7`:`#75409D`),hot:r([`--c-hot`],a?`#FF9077`:`#B2402A`),sky:r([`--sky-halo`],a?`#3E86D8`:`#8FB2DC`)},F=!0}function sn(e){let n=le(W.w/W.dpr,W.h/W.dpr,t.focus??`right`,t.aside),r=e/16*D,i=y/16*D/2,a=N,o=.1*Math.sin(r+Math.PI/2-i)+a*.3,s=.445+.03*Math.cos(r-i)+a*.42,c=5.4,l=[0,.27-a*.12,0],u=1+.07*ce(6.8,12.4,e)*(1-ce(13.7,15.9,e)),d=[l[0]+c*Math.cos(s)*Math.sin(o),l[1]+c*Math.sin(s),l[2]+c*Math.cos(s)*Math.cos(o)],f=se(ae(l,d)),p=se(oe(f,[0,1,0])),m=oe(p,f),h=n.size*u*(1+a*.1)*c,g=h/W.a,_=[[g*p[0]+n.x*f[0],g*p[1]+n.x*f[1],g*p[2]+n.x*f[2]],[h*m[0]+n.y*f[0],h*m[1]+n.y*f[1],h*m[2]+n.y*f[2]],f],v=new Float32Array(16);for(let e=0;e<3;e++)v[e*4]=_[0][e],v[e*4+1]=_[1][e],v[e*4+2]=1.0512820512820513*f[e],v[e*4+3]=f[e];return v[12]=-O(_[0],d),v[13]=-O(_[1],d),v[14]=-1.0512820512820513*O(f,d)-20/19.5,v[15]=-O(f,d),{eye:d,R:p,U:m,F:f,az:o,m:v,lens:[1/g,1/h,n.x,n.y],keep:n.keep,oval:n.oval}}let cn=n.bits,ln=.57/cn,un=D/s*.445,dn=[un,te/2,ln,Math.min(ln*.36,un*.62)],er={cells:new Float32Array(8)},tr={cells:new Float32Array(8)},nr=Array.from({length:s+1},(e,t)=>t),rr=new Float32Array(s+1),J=new Float32Array((s+1)*20);function ir(e,t){for(let r=0;r<=s;r++){let i=r*20,a,o,c=1,l=0,u=0,d;if(r<s){let t=n.card(r,e,er);d=t.a,a=t.r,o=t.y*te*1.06+t.lift,l=t.pitch,u=t.roll,J[i+3]=t.shine,J[i+7]=t.hot,J[i+11]=t.fade;for(let e=0;e<7;e++)J[i+12+e]=t.cells[e];J[i+19]=0}else{let r=n.ghost(e,tr);a=0,d=t.az+.16*Math.sin(e/16*D*2),o=.17+.012*Math.sin(e/16*D*3),c=1.22,J[i+3]=1,J[i+7]=1,J[i+11]=1;for(let e=0;e<7;e++)J[i+12+e]=r.cells[e];J[i+19]=1}let f=Math.sin(d),p=Math.cos(d),m=r<s?f*a:0,h=r<s?p*a:0,g=Math.sin(l),_=Math.cos(l),v=Math.sin(u)*c,y=Math.cos(u)*c,b=f*g,x=_,S=p*g;J[i]=m,J[i+1]=te/2*c+o,J[i+2]=h,J[i+4]=p*y+b*v,J[i+5]=x*v,J[i+6]=-f*y+S*v,J[i+8]=b*y-p*v,J[i+9]=x*y,J[i+10]=S*y+f*v,rr[r]=(m-t.eye[0])**2+(J[i+1]-t.eye[1])**2+(h-t.eye[2])**2}nr.sort((e,t)=>rr[t]-rr[e]);for(let e=0;e<=s;e++)lt.set(J.subarray(nr[e]*20,nr[e]*20+20),e*20)}let ar=[0,1],Y=(e,t)=>{let n=e?e.w:W.w,r=e?e.h:W.h;w.bindFramebuffer(w.FRAMEBUFFER,e?e.fbo:null),w.viewport(0,0,n,r),t?(w.enable(w.SCISSOR_TEST),w.scissor(Math.floor(n*ar[0]),0,n,Math.ceil(r*ar[1]))):w.disable(w.SCISSOR_TEST)},X=(e,t,n)=>{w.activeTexture(w.TEXTURE0+e),w.bindTexture(w.TEXTURE_2D,t.tex),w.uniform1i(n,e)},Z=()=>w.drawArrays(w.TRIANGLES,0,3),or=(e,t)=>{w.uniform3fv(e.uEye,t.eye),w.uniform3fv(e.uR,t.R),w.uniform3fv(e.uU,t.U),w.uniform3fv(e.uF,t.F),w.uniform4fv(e.uLens,t.lens)},sr=e=>{X(0,rn,e.uG),w.uniform1f(e.uL,ne),w.uniform1f(e.uH,re)};function cr(e){e=(e%16+16)%16;let r=ie[P],i=sn(e);ir(e,i);let{row:a,flare:o,pulse:c,flash:l,wake:u}=tr;ar=[Math.max(0,i.keep[0]),1-Math.max(0,i.keep[2])],w.bindVertexArray(en),w.bindBuffer(w.ARRAY_BUFFER,dt),w.bufferSubData(w.ARRAY_BUFFER,0,lt);let d=H.gobo;Y(rn),w.clearColor(0,0,0,0),w.clear(w.COLOR_BUFFER_BIT),w.enable(w.BLEND),w.blendFunc(w.ONE,w.ONE),w.useProgram(d.p),w.uniform4fv(d.u.uCard,dn),w.uniform1f(d.u.uRows,cn),w.uniform1f(d.u.uL,ne),w.uniform1f(d.u.uH,re);for(let e of[-2,0,2])w.uniform1f(d.u.uShift,e),w.drawArraysInstanced(w.TRIANGLE_STRIP,0,4,s+1);w.activeTexture(w.TEXTURE0),w.bindTexture(w.TEXTURE_2D,rn.tex),w.generateMipmap(w.TEXTURE_2D),Y(W.scene,1),w.disable(w.BLEND),w.bindVertexArray(tn),d=H.floor,w.useProgram(d.p),or(d.u,i),sr(d.u),w.uniform2f(d.u.uSlots,s,n.angle(-.5)/D),w.uniform4f(d.u.uPulse,Math.max(0,c)*2.6,c<0?0:Math.exp(-c*2.4),.02+o*.16+l*.1,0),Z(),w.enable(w.BLEND),w.blendFunc(w.ONE,w.ONE_MINUS_SRC_ALPHA),w.bindVertexArray(en),d=H.card,w.useProgram(d.p),w.uniformMatrix4fv(d.u.uVP,!1,i.m),w.uniform3fv(d.u.uEye,i.eye),w.uniform4fv(d.u.uCard,dn),w.uniform1f(d.u.uRows,cn),w.uniform1f(d.u.uL,ne),w.uniform1f(d.u.uRow,a),w.uniform1f(d.u.uFlare,o),w.uniform1f(d.u.uThick,.011),w.uniform1f(d.u.uGhost,l),w.uniform1f(d.u.uWake,u);for(let e of[-1,1])w.uniform1f(d.u.uMirror,e),w.drawArraysInstanced(w.TRIANGLE_STRIP,0,4,s+1);if(w.bindVertexArray(tn),w.blendFunc(w.ONE,w.ONE),d=H.mote,w.useProgram(d.p),sr(d.u),w.uniformMatrix4fv(d.u.uVP,!1,i.m),w.uniform1f(d.u.uT,e/16),w.uniform1f(d.u.uPx,W.dpr),w.uniform1f(d.u.uMote,q.dark?1:.35),w.drawArrays(w.POINTS,0,r.motes),w.disable(w.BLEND),Y(W.raw,1),d=H.air,w.useProgram(d.p),or(d.u,i),sr(d.u),w.uniform1f(d.u.uSteps,r.steps),w.uniform1f(d.u.uAir,t.air??5),w.uniform1f(d.u.uCore,.03+o*.12+l*.1),Z(),d=H.even,w.useProgram(d.p),Y(W.air,1),X(0,W.raw,d.u.uA),w.uniform2f(d.u.uStep,1/W.air.w,1/W.air.h),Z(),r.glow){let e=(e,t,n,r)=>{d=H.down,w.useProgram(d.p),Y(t),X(0,e,d.u.uA),X(1,r??e,d.u.uB),w.uniform1f(d.u.uMix,+!!r),w.uniform2f(d.u.uStep,.5/t.w,.5/t.h),Z(),d=H.blur,w.useProgram(d.p),Y(n),X(0,t,d.u.uA),w.uniform2f(d.u.uStep,1/t.w,0),Z(),Y(t),X(0,n,d.u.uA),w.uniform2f(d.u.uStep,0,1/t.h),Z()};e(W.scene,W.b1,W.c1,W.air),e(W.b1,W.b2,W.c2)}Y(null),w.clearColor(...q.bg,1),w.clear(w.COLOR_BUFFER_BIT),Y(null,1),d=H.final,w.useProgram(d.p),X(0,W.scene,d.u.uScene),X(1,W.air,d.u.uAirT),X(2,W.b1,d.u.uB1),X(3,W.b2,d.u.uB2),w.uniform2f(d.u.uAirPx,1/W.air.w,1/W.air.h),w.uniform4fv(d.u.uKeep,i.keep),w.uniform4fv(d.u.uOval,i.oval),w.uniform3fv(d.u.uBg,q.bg),w.uniform3fv(d.u.uTone,q.tone),w.uniform3fv(d.u.uHot,q.hot),w.uniform3fv(d.u.uSky,q.sky),w.uniform1f(d.u.uDark,+!!q.dark),w.uniform1f(d.u.uShow,L),w.uniform1f(d.u.uGain,1),w.uniform1f(d.u.uGrain,t.capture?0:1.6),Z(),et++,R=!0,F=!1}let lr=()=>!C&&!z&&!ue&&!v&&(!R||!E&&k);function ur(e){if(T=0,C||w.isContextLost())return;let t=j?Math.min(e-j,100):0;if(j=e,t&&(I+=(t-I)*.06,A=(A+t/1e3)%16,L=Math.min(1,L+t/700),N+=(M-N)*(1-Math.exp(-t/140)),!rt&&dr(t)))return it();cr(A),x(!0),lr()&&(T=requestAnimationFrame(ur))}function dr(e){if(et<13||(de=I>24?de+e:0)<1200)return!1;let t=ie.length-1,n=I>60,r=I;return de=0,I=16.7,et=0,P===t?n?!0:(r<40&&r>nt*.85&&(P=0,rt=!0,G()),!1):(nt||=r,P=n?t:P+1,G(),!1)}function Q(){C||z||!w||(lr()?T||=(j=0,requestAnimationFrame(ur)):F&&k&&(cancelAnimationFrame(T),T=requestAnimationFrame(()=>{T=0,!C&&F&&(cr(v&&t.start==null?y:A),x(!0))})))}function $(){cancelAnimationFrame(T),T=0}getComputedStyle(e).position===`static`&&(e.style.position=`relative`),e.append(b),on(),G();let ei=(e,t,n)=>{e.addEventListener(t,n),B.push(()=>e.removeEventListener(t,n))};ei(b,`webglcontextlost`,()=>{$(),tt=setTimeout(it,1200)}),t.still??ei(c,`change`,()=>{v=c.matches,$(),F=!0,Q()}),ei(document,`visibilitychange`,()=>{(ue=document.hidden)?$():Q()}),ue=document.hidden;let ti=new ResizeObserver(()=>{G(),lr()||Q()});ti.observe(e),B.push(()=>ti.disconnect());let ni=new IntersectionObserver(([e])=>{(k=e.isIntersecting)?Q():R&&$()});ni.observe(e),B.push(()=>ni.disconnect());let ri=new MutationObserver(()=>{on(),Q()});for(let t=e;t;t=t.parentElement)ri.observe(t,{attributes:!0,attributeFilter:[`data-theme`,`class`]});return B.push(()=>ri.disconnect()),Q(),{ready:S,setProgress(e){M=Math.min(1,Math.max(0,+e||0)),lr()||(N=M,F=!0,Q())},pause(){E=!0,R&&$()},resume(){E=!1,Q()},renderAt(e){$(),E=!0,L=1,A=e,N=M,G(),cr(e),x(!0)},stats:()=>W?{fps:+(1e3/I).toFixed(1),level:P,canvas:`${W.w}×${W.h}`,chip:st,time:+A.toFixed(2)}:null,dispose(){if(!C){C=!0,$(),clearTimeout(tt);for(let e of B)e();x(!1),b.remove(),w?.getExtension(`WEBGL_lose_context`)?.loseContext()}}}}export{v as LOOP,y as POSTER,k as default,k as mount};