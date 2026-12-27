var e=.14,t=-1.52,n=.25,r=.012,i=10.95,a=[[.08,.14,.22,.16,.09,.19,.29,.31,.24,.14,.1,.17,.12,.07],[.2,.29,.24,.13,.08,.07,.15,.25,.18,.11,.22,.31,.23,.12],[.07,.11,.09,.17,.27,.31,.25,.28,.19,.1,.08,.13,.2,.15],[.1,.17,.25,.29,.21,.12,.08,.15,.26,.28,.19,.12,.2,.11]],o=e=>e.map(e=>n-e-r),s=o(a[3]),c=[[.1,.17,.25,.13,.09,.2,.27,.22,.12,.09,.27,.23,.1,.18],[.1,.17,.12,.2,.29,.24,.14,.08,.13,.17,.09,.22,.29,.16]].map(o),l=[[.72,1.255,.37],[.585,.79,.475],[.385,.19,.615],[0,-.945,1]],u=e=>Math.min(1,Math.max(0,e)),d=e=>{let t=u(e);return t*t*(3-2*t)},f=(e,t,n)=>e+(t-e)*n,p=-2.15,m=1.75,ee=[6.2,7.1,8],h=.9,g=7;function _(e,t,n,r){let i=e-t;if(i<=0)return n;let a=Math.sqrt(2*Math.max(.001,n-r)/g);if(i<a)return n-.5*g*i*i;let o=i-a;return r+.045*Math.exp(-6.5*o)*Math.abs(Math.sin(15*o))}var v=(e,t)=>{let n=e-t;return n<0||n>.9?0:.11*Math.abs(Math.sin(n*9.2))*Math.exp(-3.2*n)*(1-d((n-.6)/.3))};function te(e){let t=(e%16+16)%16,i=(e,n)=>d((t-e)/(n-e)),o=t<8?t+16:t,l=(e,t)=>d((o-e)/(t-e)),ee=[1-i(2,3.3)+i(13.2,14.1),1-i(3.9,5.2)+i(13.4,14.3)],h=i(2.3,3.4)-i(8.7,9.2),g=f(p,m,i(5.4,6.6));g=f(g,.34,i(6.95,7.45)),g=f(g,-.72,i(7.85,8.35)),g=f(g,p,i(8.75,9.25));let te=s.map((e,t)=>{let n=f(e,c[0][t],i(5.9,6.6));n=f(n,c[1][t],i(11.75,12.15));let r=(13-t)*.035;return f(n,e,i(14+r,14.25+r))}),y=te.map((e,o)=>{let s=e+a[3][o]+r,l=o*.028;return t<5?s:t<9.3?f(n,.45,i(5+l*.5,5.9+l*.5))+.016*Math.sin(t*5.2-o*.75)*i(5.8,6.6)*(1-i(8.8,9.3)):t<11.45?_(t,9.3+l,.45,s):t<12.2?f(c[0][o]+a[3][o]+r,.45,i(11.45+l*.4,11.95+l*.4)):_(t,12.2+l,.45,s)}),b=1-i(4.75,5.05)+i(9.98,10.03)-i(11.32,11.5)+i(12.78,12.83)-i(13.75,13.95)+i(14.75,14.8),x=t<5.05?1:u(t<11.5?(t-9.98)/.34:t<14?(t-12.78)/.34:(t-14.75)/.34),S=14;for(let e=0;e<14;e++)if(Math.abs(y[e]-.25)>.034){S=e;break}let C=1-i(4.75,5.05)+i(15.02,15.34),w=l(15.04,15.36)*(1-l(15.45,17.6)),T=.62*l(15.12,15.85)*(1-l(17,17.75))+(t<14?v(t,10.22)+v(t,13.02):0);return{t,words:ee,front:g,teeth:te,pins:y,stop:S,on:u(b),reach:x,lit:C,flash:w,roll:T,flaw:h}}var y=e=>({teeth:o(a[e]),pins:a[e].map(()=>n)}),b=`#version 300 es
precision highp float; precision highp int;
#define TAU16 .39269908
float fall(float a, float b, float x) { return 1. - smoothstep(b, a, x); } // 由大往小的緩降（smoothstep 倒著用，規格沒有保證）
`,x=`
uniform mat4 uVP; uniform vec4 uRow; uniform vec2 uRoll; // 這一列放哪、多大；鑰匙轉了多少（cos、sin）
vec4 put(vec3 p) { p.yz = vec2(p.y * uRoll.x + p.z * uRoll.y, p.z * uRoll.x - p.y * uRoll.y); return uVP * vec4(uRow.xyz + p * uRow.w, 1.); }
`,S=`
uniform float uTeeth[14]; uniform float uFront, uTime;
float box2(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }
float teeth(float x, out float slope) {
  float u = clamp((x + 1.52) / .14, 0., 13.), i = min(floor(u), 12.), a = uTeeth[int(i)], b = uTeeth[int(i) + 1], k = clamp((u - i - .27) / .46, 0., 1.), s = clamp((x - .338) / .052, 0., 1.);
  slope = s > 0. ? (s < 1. ? (.2 - uTeeth[13]) / .052 : 0.) : k > 0. && k < 1. ? (b - a) / .0644 : 0.;
  return mix(mix(a, b, k), .2, s);
}
float form(vec2 p, float top) { // top：到齒那條線的距離
  vec2 c = p - vec2(.90, 0.);
  float ring = abs(length(c) - .355) - .105, neck = box2(p - vec2(.445, 0.), vec2(.055, .255), .035), blade = max(box2(p - vec2(-.66, 0.), vec2(1.10, .2), .02), top);
  blade = max(blade, dot(p - vec2(-1.75, -.06), vec2(-.78, -.626))); // 齒尖下緣削一刀
  blade = max(blade, dot(p - vec2(-1.75, -.02), vec2(-.64, .768)));
  return smin(smin(ring, neck, .07), blade, .05);
}
float shape(vec2 p) { float slope, y = teeth(p.x, slope); return form(p, (p.y - y) / sqrt(1. + slope * slope)); }
`,C=`
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
`,w=`uniform vec3 uTone, uCore, uTrail, uHot, uBg, uSky; uniform float uDark;
`,T={vs:`${b}out vec2 vP; void main() { vP = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.; gl_Position = vec4(vP, 0., 1.); }`,fs:`${b}in vec2 vP; out vec4 o; uniform vec4 uSpot; uniform float uAspect; ${w}${C}
  void main() {
    vec2 p = (vP - uSpot.xy) * vec2(uAspect, 1.) / uSpot.zw; float r = dot(p, p), a = exp(-r * 2.6);
    vec3 c = mix(uSky, uTone, .16); a *= (uDark > .5 ? .62 : .50) * fall(1.7, .9, r);
    o = vec4(c * a, a) + (vec4(vec3(hash(gl_FragCoord.xy)), hash(gl_FragCoord.yx + 71.3)) - .5) / 255.; // 一點點顆粒，看不出一圈一圈的色階
  }`},ne={vs:`${b}${x} uniform vec3 uLo, uHi; out vec3 vP;
  void main() { int b = 1 << gl_VertexID; vP = mix(uLo, uHi, vec3((0x287a & b) != 0, (0x02af & b) != 0, (0x31e3 & b) != 0)); gl_Position = put(vP); }`,fs:`${b}in vec3 vP; out vec4 o; uniform vec3 uEye, uLo, uHi; uniform float uPx, uLit, uFlash, uBeam, uFar, uFlaw; uniform int uSteps; uniform mat3 uTurn; ${w}${S}${C}
  const float H = .058, R = .018;
  float seg(vec2 p, vec2 a, vec2 b) { vec2 d = b - a; return length(p - a - d * clamp(dot(p - a, d) / dot(d, d), 0., 1.)); }
  float crisp(vec2 p) { // 到齒的距離算準（只給打光用；走光線用便宜的那個）
    float m = 9., slope; int i = int(clamp(floor((p.x + 1.52) / .14 + .5), 0., 13.));
    for (int j = max(i - 1, 0); j <= min(i + 1, 13); j++) { vec2 b = vec2(-1.4822 + .14 * float(j), uTeeth[j]), a = vec2(j == 0 ? -1.9 : b.x - .0758, b.y), c = j < 13 ? vec2(b.x + .0642, uTeeth[j + 1]) : vec2(.39, .2); m = min(m, min(seg(p, a, b), seg(p, b, c))); }
    return form(p, p.y > teeth(p.x, slope) ? m : -m);
  }
  float brink(vec2 p) { return uFront + .035 * sin(p.y * 11. + uTime * 5.) - p.x; } // 還沒成形的那一邊是正的
  float solid(vec3 p) { vec2 w = vec2(max(shape(p.xy), brink(p.xy)) + R, abs(p.z) - H + R); return min(max(w.x, w.y), 0.) + length(max(w, 0.)) - R; }
  vec4 metal(vec3 p, vec3 rd, float t) {
    vec2 e = vec2(.004, 0.); float d2 = crisp(p.xy), px = uPx * t;
    float bevel = clamp((d2 + R) / R, 0., 1.);
    vec2 gradient = vec2(0.);
    if (bevel > 0.) gradient = vec2(crisp(p.xy + e.xy) - d2, crisp(p.xy + e.yx) - d2) / e.x; // 倒角才需要平面的梯度
    vec3 n = normalize(vec3(gradient * bevel, sign(p.z) * clamp((abs(p.z) - H + R) / R, 0., 1.)) + vec3(0., 0., 1e-4));
    float facing = max(dot(n, -rd), 0.), skim = mix(.18, 1., smoothstep(.02, .45, facing)), rim = pow(1. - facing, 3.) * skim, face = smoothstep(.75, .98, n.z); // skim：最外緣不到一個像素寬，太亮會變成一串點
    // 攝影棚：上面一條長燈、側面一條窄燈，慢慢掃過；平的那一面有很細的橫向拉絲
    vec3 r = uTurn * reflect(rd, n); float grain = noise(vec2(p.x * 2.6, p.y * 62.)) - .5;
    float blur = smoothstep(0., .15, n.z) * (1. - smoothstep(.998, .99999, n.z)) * 1.8 * px / R, wide = sqrt(.0225 + blur * blur); // 倒角在畫面上只有一兩個像素寬的時候，燈影攤開、變淡，才不會斷成一截一截
    float lampA = skim * smoothstep(.42, .75, r.y) * fall(1.25, .8, r.y) * .4 / (.4 + blur), lampB = skim * .15 / wide * exp(-pow((r.x + .55 * r.y + .62 - .42 * p.x - .34 * sin(uTime * TAU16 + 2.2) + .10 * grain) / wide, 2.)); rim /= 1. + 1.5 * blur;
    float inset = (1. - smoothstep(.0035, .0035 + max(.0045, px * 1.2), abs(d2 + .040))) * smoothstep(.055, .085, abs(p.x - .437)) * (1. - .88 * uFlaw * smoothstep(.40, .56, noise(p.xy * vec2(6., 8.) + 4.3))), formed = smoothstep(.02, .30, p.x - uFront);
    float groove = (1. - smoothstep(.010, .010 + max(.006, px * 1.2), abs(p.y + .115))) * fall(.33, .27, p.x) * smoothstep(-1.62, -1.5, p.x);
    float seam = exp(-pow((p.x - uFront) / .05, 2.)) * step(-2.1, uFront), edge = exp(d2 / .013), over = uBeam * exp(-pow((.25 - p.y) / .16, 2.)) * max(n.y * .8 + .35, 0.); // over：斷口那道光照在齒上
    vec3 c;
    if (uDark > .5) {
      vec3 deep = mix(uBg * 1.4, uTone, .10 + .05 * p.y); c = mix(deep, uSky * .9 + uTone * .10, .45 + .35 * smoothstep(-.5, .5, p.y)) * (.62 + .38 * face) * (1. + .10 * grain * face);
      c += uTrail * (lampA * (.34 - .16 * face) + lampB * (.24 + .32 * (1. - face))) + mix(uTone, uCore, .35) * rim * .55;
      c += uTone * edge * face * (.22 + .5 * uLit + .8 * uFlash);
      c += mix(uTone, uCore, .20 + .45 * uFlash) * inset * face * formed * (.34 + .62 * uLit + 1.1 * uFlash);
      c *= 1. - .45 * groove * formed * face; c += uTone * groove * formed * face * (.08 + .10 * uLit) + uTone * face * (.05 * uLit + .16 * uFlash);
      c += mix(uTone, uCore, .3) * over * .9 + mix(uTone, uCore, .30) * seam * (.42 + .5 * edge + .5 * smoothstep(-.10, .20, p.y));
      c /= 1. + .75 * max(max(c.r, max(c.g, c.b)) - .62, 0.); // 最亮的地方壓下來，不要一片死白
    } else {
      c = mix(vec3(1.), mix(uTrail, uTone, .15 + .85 * max(uLit, seam)), .13 + .10 * fall(.5, -.5, p.y)) * (.80 + .20 * face) * (1. + .05 * grain * face);
      c = mix(c, uTone * .72, rim * .55 + (1. - face) * .34); c += vec3(1.) * (lampA * .25 + lampB * .20);
      c = mix(c, uTone, clamp(edge * face * .55 + inset * face * formed * (.55 + .3 * uLit), 0., 1.));
      c = mix(c, uTone * .8, groove * formed * face * .35); c = mix(c, uTone, clamp(seam * .5 + over * .35 + uLit * .10 * face + uFlash * .16, 0., .8));
    }
    return vec4(mix(c, uBg, uFar), 1.);
  }
  void main() {
    vec3 rd = normalize(vP - uEye), a = (uLo - uEye) / rd, b = (uHi - uEye) / rd, lo = min(a, b), hi = max(a, b);
    float t = max(max(lo.x, lo.y), lo.z), end = min(min(hi.x, hi.y), hi.z), near = 1e3, at = t, past = 1e4;
    for (int i = 0; i < uSteps; i++) {
      float d = solid(uEye + rd * t); if (d < uPx * t * .25) { near = 0.; at = t; break; }
      float s = past * .86, back = (d * d + s * s - past * past) / (2. * s); back = back > d * .92 ? 0. : max(back, 0.); float r = sqrt(d * d - back * back) / t; // 兩步之間最靠近的那一點，邊緣才平順（齒的距離會突然變大，那種不算）
      if (r < near) { near = r; at = t - back; } past = d;
      t += d * .86; if (t > end) break;
    }
    float cover = clamp(1.05 - near / uPx, 0., 1.);
    // 沒打中的地方：貼著輪廓的一圈光
    float g = pow(clamp(1. - near * at / .2, 0., 1.), 3.) * (.20 + .5 * uLit + .9 * uFlash) * (1. - cover) * (1. - uFar);
    o = uDark > .5 ? vec4(uTone * g * .42, g * .10) : vec4(uTone * g * .22, g * .22);
    if (cover > 0.) o = mix(o, metal(uEye + rd * at, rd, at), cover);
    // 還沒成形的那一段：一團有鑰匙那麼長的霧，其他都不知道
    vec2 q = uEye.xy - rd.xy * (uEye.z / rd.z); float blank = smoothstep(-.10, .22, brink(q));
    if (blank > 0.) {
      float n = noise(q * vec2(2.6, 4.6) + vec2(uTime * .55, -uTime * .3)) * .62 + noise(q * vec2(6.4, 9.6) - vec2(uTime * .8, uTime * .25)) * .38;
      q.y += .05 * sin(q.x * 3.7 + uTime * 1.6); float r = .13 + .17 * smoothstep(-.2, 1.0, q.x), d = length(vec2(q.x - clamp(q.x, -1.5, 1.02), q.y)) - r + (n - .5) * .20, f = fall(.13, -.22, d) * (.30 + .95 * n) * blank;
      vec3 c = uDark > .5 ? mix(uSky * 1.5, uTrail, .10 + .42 * n * n) + uTone * .10 : mix(uTrail, uBg, .35); f = min(f, 1.) * (uDark > .5 ? .74 : .52); o = vec4(c * f, f * (uDark > .5 ? .8 : 1.)) + o * (1. - f * .85);
    }
  }`},E={vs:`${b}${x} out vec2 vP; out float vY; void main() { vP = mix(vec2(-2.05, -.75), vec2(1.65, .75), vec2(gl_VertexID & 1, gl_VertexID >> 1)); vY = uRow.y + vP.y * uRow.w; gl_Position = put(vec3(vP, .02)); }`,fs:`${b}in vec2 vP; in float vY; out vec4 o; uniform float uPx, uShow, uAbove; ${w}${S}
  void main() {
    if ((vY + .15) * uAbove < 0.) discard; // 上半段從範例的後面走，過了第三列才到前面
    float s = shape(vP), d = abs(s), w = max(.007, uPx), l = (1. - smoothstep(w * .5, w * 1.5, d)) * .85 + .26 * exp(-d / .05) + .07 * step(s, 0.); l *= uShow * fall(.75, .5, abs(vP.y));
    vec3 c = mix(uTone, uCore, uDark > .5 ? .22 : 0.); o = uDark > .5 ? vec4(c * l, l * .25) : vec4(c, 1.) * min(l, 1.);
  }`},D={vs:`${b}${x} out vec2 vP; void main() { vP = mix(vec2(-1.76, -.52), vec2(.50, -.20), vec2(gl_VertexID & 1, gl_VertexID >> 1)); gl_Position = put(vec3(vP, .03)); }`,fs:`${b}in vec2 vP; out vec4 o; uniform vec2 uWords; uniform float uPx, uSeed, uFar; ${w}
  float hash(float n) { return fract(sin(n * 91.7 + uSeed * 17.3) * 43758.5453); }
  void main() {
    float sum = 0., hot = 0.;
    for (int k = 0; k < 2; k++) {
      float row = float(k), have = k == 0 ? uWords.y : uWords.x, u = (vP.x + 1.70) / .152, i = floor(u);
      if (i < 0. || i > 13. - 3. * row) continue;
      float h = hash(i + 40. * row), h2 = hash(i * 3.1 + 7. + 40. * row), order = (i / 14.) * .55 + h * .30, gone = 1. - smoothstep(order, order + .15, have); // 一個字一個字走
      float y = vP.y + .295 + .098 * row + gone * gone * (.07 + .05 * h2), wide = .152 * (.24 + .22 * h2), x = vP.x + 1.70 - (i + .5) * .152 + .012 * (h - .5);
      vec2 q = abs(vec2(x, y)) - vec2(wide, .0165) + .0165; float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .0165, cell = fall(.076, .068, abs(x));
      float l = clamp(.5 - d / uPx, 0., 1.) + (uDark > .5 ? .20 * exp(-max(d, 0.) / .012) * cell : 0.); l *= 1. - smoothstep(.55, 1., gone); sum += l; hot += l * smoothstep(.02, .35, gone);
    }
    vec3 c = mix(uTrail, uCore, uDark > .5 ? .25 : 0.); float a = min(sum, 1.) * (1. - uFar); c *= uDark > .5 ? .95 + .5 * min(hot, 1.) : 1.;
    o = uDark > .5 ? vec4(c * a * .9, a * .5) : vec4(c, 1.) * a * .85;
  }`},O={vs:`${b}${x} uniform float uFrom, uTo; out vec2 vP; void main() { vP = vec2(mix(uFrom - .1, uTo + .16, float(gl_VertexID & 1)), mix(-.16, .16, float(gl_VertexID >> 1))); gl_Position = put(vec3(vP.x, .25 + vP.y, 0.)); }`,fs:`${b}in vec2 vP; out vec4 o; uniform float uFrom, uTo, uPx, uShow, uBad, uTime, uFlash, uFar; ${w}
  void main() {
    float ends = smoothstep(uFrom, uFrom + .35, vP.x) * mix(fall(uTo, uTo - .14, vP.x), fall(uTo + .012, uTo - .004, vP.x), uBad), w = max(.0075, uPx * .8), y = abs(vP.y);
    float core = 1. - smoothstep(w * .5, w * 1.5, y), soft = exp(-y / .022) * .5 + exp(-y / .055) * .22 * (1. + uFlash), run = .84 + .16 * sin(vP.x * 9. - uTime * TAU16 * 18.), l = (core + soft) * ends * run * uShow * fall(.16, .10, y);
    float bad = uBad * smoothstep(uTo - .42, uTo - .02, vP.x), far = length(vP - vec2(uTo, 0.)), spark = uBad * uShow * (exp(-far / .034) * 1.6 + .36 * exp(-far / .08)) * fall(.16, .08, far) * (.85 + .15 * sin(uTime * TAU16 * 79.));
    vec3 tone = mix(uTone, uHot, bad), c = mix(tone, uCore, uDark > .5 ? .30 + .50 * core * (1. - .5 * bad) : 0.);
    vec4 a = uDark > .5 ? vec4(c * l, l * .3) : vec4(c, 1.) * min(l, 1.), b = uDark > .5 ? vec4(mix(uHot, uCore, .35 * exp(-far / .02)) * spark, spark * .3) : vec4(uHot, 1.) * min(spark, 1.);
    o = (a + b * (1. - (uDark > .5 ? 0. : a.a))) * (1. - uFar);
  }`},k={vs:`${b}layout(location = 0) in vec4 aA; layout(location = 1) in vec2 aB; ${x} uniform vec3 uSide; uniform float uHalf; out vec2 vP; out vec4 vA; out vec2 vB;
  void main() { vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1); vP = vec2((q.x * 2. - 1.) * .092, uHalf * mix(0., aA.z + .055, q.y)); vA = aA; vB = aB; gl_Position = put(vec3(aA.x, aA.y + vP.y, 0.) + uSide * vP.x); }`,fs:`${b}in vec2 vP; in vec4 vA; in vec2 vB; out vec4 o; uniform float uPx, uFar; ${w}
  void main() {
    const float r = .040, gap = .024; float h = vA.z, y = abs(vP.y), ok = vA.w, bright = vB.x;
    vec2 q = vec2(abs(vP.x) - r + .016, abs(y - (h + gap) * .5) - (h - gap) * .5 + .016); float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .016;
    float a = clamp(.5 - d / uPx, 0., 1.), nx = clamp(vP.x / r, -1., 1.), nz = sqrt(1. - nx * nx), shine = pow(max(1. - abs(nx + .42) * 2.4, 0.), 2.);
    vec3 sig = mix(uHot, uTone, ok); float mouth = exp(-max(y - gap, 0.) / .035), glow = exp(-max(d, 0.) / .018) * (1. - a) * fall(.092, .066, abs(vP.x)) * fall(.052, .026, max(d, 0.));
    float burn = (1. - ok) * bright * exp(-length(vec2(vP.x + r, vP.y - .25 + vA.y)) / .042); // 光打在擋住它的那一支上
    vec4 c;
    if (uDark > .5) {
      vec3 b = mix(uSky * .70, mix(uTrail, uSky * 2.4, .38) * .56, .18 + .46 * nz) + uCore * shine * .38 + uTrail * pow(1. - nz, 2.) * .30;
      b = mix(b, b * .50 + sig * .72, .10 + .66 * bright) + mix(sig, uCore, .30 * ok) * mouth * (.10 + 1.15 * bright);
      c = vec4((b + mix(uHot, uCore, .55 * burn) * burn * 1.5) * a, a * .96) + vec4(sig * glow * (.03 + .24 * bright), 0.);
    } else {
      vec3 b = mix(mix(uTrail, uBg, .30), vec3(1.), .16 + .34 * nz); b = mix(b, sig, .10 + .52 * bright + .25 * mouth * bright); b += vec3(1.) * shine * .28;
      c = vec4(b, 1.) * a;
    }
    c.rgb = mix(c.rgb, uBg * c.a, uFar); o = c * vB.y;
  }`},re={uTone:[`--topic-language`,`#7FDDB1`,`#1C6E4D`],uCore:[`--c-core`,`#FFFFFF`,`#0D1524`],uTrail:[`--c-trail`,`#BFE0FF`,`#3E5F86`],uHot:[`--c-hot`,`#FF9077`,`#B2402A`],uBg:[`--c-bg`,`#05080F`,`#F1F4F8`],uSky:[`--sky-horizon`,`#0D3355`,`#C9D8E8`]},ie=[{dpr:2,steps:34},{dpr:1.5,steps:28},{dpr:1.2,steps:24},{dpr:1,steps:20}],ae=6.7,oe=[-2.02,-.7,-.074],se=[1.6,.7,.074],A=[3.3,3.02],j=[-.2,0,0],ce=[.4,.27,.13,0],le=t-.55,ue=Array(14).fill(.2),de=[0,1,2].map(y),et=(e,t,n)=>e+(t-e)*n,M=e=>Math.min(1,Math.max(0,e)),N=e=>{let t=M(e);return t*t*(3-2*t)},P=e=>{let t=Math.hypot(...e);return e.map(e=>e/t)},F=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],I=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2];function tt(e,t,n,r,i){let a=P(e.map((e,n)=>e-t[n])),o=P(F([0,1,0],a)),s=F(a,o),c=(t,n)=>[t[0]*n,t[1]*n,t[2]*n,-I(t,e)*n],l=c(o,1/(n*r)),u=c(s,1/n),d=c(a,1),f=new Float32Array(16);for(let e=0;e<4;e++)f[e*4]=l[e]-d[e]*i[0],f[e*4+1]=u[e]-d[e]*i[1],f[e*4+2]=d[e]*-1.0168067226890756+(e===3?-1.0084033613445378:0),f[e*4+3]=-d[e];return{m:f,x:o,turn:new Float32Array([o[0],s[0],a[0],o[1],s[1],a[1],o[2],s[2],a[2]])}}function L(r,o={}){let{theme:s,quality:c,focus:u,onState:d}=o,f=r.ownerDocument,p=f.defaultView,m=f.createElement(`canvas`);m.setAttribute(`aria-hidden`,`true`),m.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .6s var(--ease,cubic-bezier(.16,1,.3,1))`,p.getComputedStyle(r).position===`static`&&(r.style.position=`relative`),r.append(m);let g=p.matchMedia(`(prefers-reduced-motion: reduce)`),_=p.matchMedia(`(max-width: 47.99rem), (pointer: coarse)`).matches,v=null,y=null,b=null,x=null,S=`loading`,C=!1,w=[0,0,1],P=c??+!!_,F=!1,I=!0,L=0,R=0,z=o.start??10.95,B=M(+o.progress||0),V=B,H,nt=new Promise(e=>{H=e}),U={frames:0,sum:0,fps:0,ms:0,cpu:0,worst:0},rt=e=>{C||S===`gone`||(S=`gone`,Z(),m.style.opacity=`0`,H(!1),d?.(`gone`,e),r.dispatchEvent(new p.CustomEvent(`fx:gone`,{detail:{reason:String(e?.message??e)}})))},W=f.createElement(`i`);W.hidden=!0,r.append(W);let it=(e,t)=>{W.style.color=``,W.style.color=`var(${e}, ${t})`;let n=p.getComputedStyle(W).color;return n.match(/[\d.]+/g).map(Number).slice(0,3).map(e=>e/(/^color\(/.test(n)?1:255))};function at(){let e=(s??r.closest(`[data-theme]`)?.dataset.theme??`dark`)!==`light`;x={dark:e};for(let[t,n]of Object.entries(re))x[t]=it(n[0],n[e?1:2])}let ot={alpha:!0,antialias:!1,depth:!1,premultipliedAlpha:!0,powerPreference:`high-performance`,failIfMajorPerformanceCaveat:!0};function st({vs:e,fs:t}){let n=v.createProgram(),r=[[v.VERTEX_SHADER,e],[v.FRAGMENT_SHADER,t]].map(([e,t])=>{let r=v.createShader(e);return v.shaderSource(r,t),v.compileShader(r),v.attachShader(n,r),r});return v.linkProgram(n),{p:n,list:r,u:null}}let ct=([e,t])=>{if(!v.getProgramParameter(t.p,v.LINK_STATUS))throw Error(`著色器 ${e} 編不過：${t.list.map(e=>v.getShaderInfoLog(e)).join(` `).trim()||v.getProgramInfoLog(t.p)}`);t.u={};for(let e=0,n=v.getProgramParameter(t.p,v.ACTIVE_UNIFORMS);e<n;e++){let n=v.getActiveUniform(t.p,e).name;t.u[n.replace(`[0]`,``)]=v.getUniformLocation(t.p,n)}t.list.forEach(e=>v.deleteShader(e))};function lt(){let e=r.clientWidth,t=r.clientHeight,n=o.dpr??Math.min(p.devicePixelRatio||1,ie[P].dpr),i=Math.max(2,Math.round(e*n)),a=Math.max(2,Math.round(t*n));return(m.width!==i||m.height!==a)&&(m.width=i,m.height=a),w=[i,a,i/Math.max(1,e)],e>0&&t>0}function ut(e,t,n){if(e<t){let n=Math.max(t,e/.75);return[Math.min(e*.96/A[0],n*.56/A[1]),.5,(.64*n-(n-t)/2)/t]}if(u===`right`||u===void 0&&e/t>=1.8){let r=Math.min(t*1.05,e/t<1.95?Math.max(e/2,.8*p.innerHeight*n):e/2);return[Math.min(r*1.16/A[0],r*.91/A[1]),.7,.5]}return[Math.min(e*.92/A[0],t*.93/A[1]),.5,.5]}function G(r){if(!b||v.isContextLost()||!lt())return!1;let i=te(r),o=x,[s,c,u]=w,d=s/c,f=N(V),p=i.t/16*Math.PI*2,[m,g,_]=ut(s,c,u),S=.34+.045*Math.sin(p)-.1*f,C=.1+.02*Math.cos(p)+.1*f,T=ae*(1-.05*f),ne=c/(2*ae*m),E=[j[0]+T*Math.cos(C)*Math.sin(S),j[1]+T*Math.sin(C),j[2]+T*Math.cos(C)*Math.cos(S)],D=tt(E,j,ne,d,[g*2-1,1-_*2]),O=1/(ae*m),k=(e,t,n={})=>{let r=e.u;v.useProgram(e.p),r.uVP&&v.uniformMatrix4fv(r.uVP,!1,D.m),r.uRow&&t&&v.uniform4f(r.uRow,t[0],t[1],t[3]??0,t[2]),r.uRoll&&v.uniform2f(r.uRoll,1,0);for(let e of Object.keys(re))r[e]&&v.uniform3fv(r[e],o[e]);for(let[e,a]of Object.entries({uDark:+!!o.dark,uTime:i.t,uPx:t?O*T/t[2]:O,...n}))r[e]&&v.uniform1f(r[e],a);return r};v.viewport(0,0,s,c),v.clearColor(0,0,0,0),v.clear(v.COLOR_BUFFER_BIT),v.enable(v.BLEND),v.blendFunc(v.ONE,v.ONE_MINUS_SRC_ALPHA),v.cullFace(v.FRONT),v.disable(v.CULL_FACE),v.bindVertexArray(b.empty);let A=m*2/c;v.uniform4f(k(y.halo,null,{uAspect:d}).uSpot,g*2-1,1-_*2-.12*A,2.05*A,1.75*A),v.drawArrays(v.TRIANGLE_STRIP,0,4);let M=e=>ee.forEach((t,n)=>{let r=(i.t-t)/h;if(r<=0||r>=1.25)return;let a=N(r),o=l[n],s=l[3],c=Math.sin(a*Math.PI),u=[et(o[0],s[0],a)-.26*c,et(o[1],s[1],a),et(o[2],s[2],a),.1+.2*c],d=k(y.ghost,u,{uShow:N(r/.2)*(1-N((r-.9)/.35))*.9,uFront:-9,uAbove:e});v.uniform1fv(d.uTeeth,ue),v.bindVertexArray(b.empty),v.drawArrays(v.TRIANGLE_STRIP,0,4)});M(1);let F=t+13*e+.16,I=i.stop<14,L=I?t+i.stop*e-.045:F,R=Math.min(L,le+i.reach*(F-le)),z=I&&R>=L?1:0,B=I?0:i.lit;for(let r=0;r<4;r++)for(let o=0;o<14;o++){let s=(r*14+o)*6,c=b.data,l=t+o*e,u=r===3,d=u&&z&&o===i.stop;c[s]=l,c[s+1]=u?i.pins[o]:n,c[s+2]=a[r][o],c[s+3]=+!d,c[s+5]=1;let f=.86+.14*Math.sin(p*24-o*.8-r*1.7);c[s+4]=u?i.on*(d?1:l<R&&o<i.stop?.92*f:0):.66*f}v.bindBuffer(v.ARRAY_BUFFER,b.pins),v.bufferSubData(v.ARRAY_BUFFER,0,b.data);for(let e=0;e<4;e++){let t=e===3,[n,r,a]=l[e],o=l[e],s=ce[e],c=t?0:Math.max(0,1-Math.abs(i.t-ee[e]-.1)/.45),u=t?i:de[e],d=Math.cos(t?i.roll:0),f=Math.sin(t?i.roll:0);v.bindVertexArray(b.empty);let p=k(y.words,o,{uSeed:e+1,uFar:s});v.uniform2f(p.uWords,i.words[0],i.words[1]),v.drawArrays(v.TRIANGLE_STRIP,0,4),p=k(y.body,o,{uPx:O,uFar:s,uLit:t?B:.6,uFlash:t?i.flash:c*.6,uBeam:t?i.on*(B||.15):.5,uFront:t?i.front:-9,uFlaw:t?i.flaw:0});let m=(E[1]-r)/a,h=E[2]/a,g=D.turn;v.uniform2f(p.uRoll,d,f),v.uniform3f(p.uEye,(E[0]-n)/a,m*d-h*f,m*f+h*d),v.uniformMatrix3fv(p.uTurn,!1,[g[0],g[1],g[2],g[3]*d-g[6]*f,g[4]*d-g[7]*f,g[5]*d-g[8]*f,g[3]*f+g[6]*d,g[4]*f+g[7]*d,g[5]*f+g[8]*d]),v.uniform3fv(p.uLo,oe),v.uniform3fv(p.uHi,se),v.uniform1fv(p.uTeeth,u.teeth),v.uniform1i(p.uSteps,ie[P].steps),v.enable(v.CULL_FACE),v.drawArrays(v.TRIANGLE_STRIP,0,14),v.disable(v.CULL_FACE);let _=t?i.on:.6+.4*c;_>.001&&(k(y.beam,o,{uFrom:le,uTo:t?R:F,uShow:_,uBad:t?z:0,uFlash:t?i.flash:c,uFar:s}),v.drawArrays(v.TRIANGLE_STRIP,0,4)),v.bindVertexArray(b.vao),p=k(y.pin,o,{uFar:s}),v.uniform3fv(p.uSide,D.x),v.bindBuffer(v.ARRAY_BUFFER,b.pins),v.vertexAttribPointer(0,4,v.FLOAT,!1,24,e*14*24),v.vertexAttribPointer(1,2,v.FLOAT,!1,24,e*14*24+16);for(let e of[-1,1])v.uniform1f(p.uHalf,e),e<0?v.uniform2f(p.uRoll,d,f):v.uniform2f(p.uRoll,1,0),v.drawArraysInstanced(v.TRIANGLE_STRIP,0,4,14)}return M(-1),v.bindVertexArray(null),!0}function dt(e){L=p.requestAnimationFrame(dt);let t=R?e-R:16.7;R=e;let n=Math.min(t,80)/1e3;if(z=(z+n)%16,V+=(B-V)*Math.min(1,n*5),o.shouldDraw?.(m,e)!==!1){let e=p.performance.now();G(z),U.cpu+=(p.performance.now()-e-U.cpu)*.06}t<400&&(U.sum+=t,U.worst=Math.max(U.worst,t),++U.frames>=45||U.sum>900&&U.frames>3)&&(U.ms=U.sum/U.frames,U.fps=1e3/U.ms,on(U.ms),U.frames=U.sum=0)}let en=P,tn=c===void 0,K=0,q=0,nn=0,J=null,Y=!1,rn=8,X=0,an=12;function on(e){let t=ie.length-1;if(J){let t=e>J.before*.92&&e<40;if(t&&++nn<2)return;t&&(P=J.from,X=an,an*=3),J=null,nn=K=0}else X&&X--,q=e<18?q+1:e>21?0:q,Y&&q>8&&(rn=8),tn&&q>rn&&(q=0,Y=P>en)&&P--,e<=21?K=0:++K<2||(tn&&P<t&&(!X||Y||e>55)?(J={from:P,before:e},Y&&(rn*=3),Y=!1,P=e>55?t:P+1):e>55&&K>2&&rt(`太慢`))}let Z=()=>{p.cancelAnimationFrame(L),L=0};function Q(){if(C||S!==`ready`)return;let e=!F&&I&&!f.hidden&&!g.matches;e&&!L?(R=U.frames=U.sum=K=q=nn=0,J=null,L=p.requestAnimationFrame(dt)):e||Z()}let $=()=>{S===`ready`&&!L&&(g.matches&&(z=i),G(z))},sn=new p.IntersectionObserver(([e])=>{I=e.isIntersecting,Q()},{rootMargin:`60px`});sn.observe(r);let cn=new p.ResizeObserver($);cn.observe(r);let ln=new p.MutationObserver(()=>{y&&(at(),$())});for(let e=r;e;e=e.parentElement)ln.observe(e,{attributes:!0,attributeFilter:[`data-theme`]});let un=()=>Q(),dn=()=>{Q(),$()},er=e=>{e.preventDefault(),rt(`顯示晶片把畫布收走了`)};return f.addEventListener(`visibilitychange`,un),g.addEventListener(`change`,dn),m.addEventListener(`webglcontextlost`,er),async function(){if(!(v=m.getContext(`webgl2`,ot)))throw Error(`沒有 WebGL2`);let e=String(v.getParameter(v.RENDERER));if(/^WebKit/.test(e)){let t=v.getExtension(`WEBGL_debug_renderer_info`);t&&(e=String(v.getParameter(t.UNMASKED_RENDERER_WEBGL)))}if(/swiftshader|llvmpipe|basic render|software/i.test(e))throw Error(`顯示晶片是軟體模擬的`);let t=Object.fromEntries(Object.entries({halo:T,words:D,body:ne,pin:k,beam:O,ghost:E}).map(([e,t])=>[e,st(t)])),n=v.getExtension(`KHR_parallel_shader_compile`);if(v.flush(),n)for(let e=0;e<600&&!C&&Object.values(t).some(e=>!v.getProgramParameter(e.p,n.COMPLETION_STATUS_KHR));e++)await new Promise(e=>p.setTimeout(e,12));if(C)return;Object.entries(t).forEach(ct),y=t;let r=new Float32Array(336),i=v.createBuffer(),a=v.createVertexArray(),o=v.createVertexArray();v.bindVertexArray(a),v.bindBuffer(v.ARRAY_BUFFER,i),v.bufferData(v.ARRAY_BUFFER,r.byteLength,v.DYNAMIC_DRAW);for(let e of[0,1])v.enableVertexAttribArray(e),v.vertexAttribDivisor(e,1);v.bindVertexArray(null),b={data:r,pins:i,vao:a,empty:o}}().then(()=>{C||(at(),S=`ready`,g.matches&&(z=i),G(z),m.style.opacity=`1`,H(!0),d?.(`ready`),Q())}).catch(rt),{ready:nt,pause(){F=!0,Z()},resume(){F=!1,Q()},setProgress(e){B=M(+e||0),L||(V=B,$())},renderAt(e,t=0){return B=V=t,z=e,S===`ready`&&G(e)},stats:()=>({state:S,tier:P,clock:+z.toFixed(2),fps:+U.fps.toFixed(1),frameMs:+U.ms.toFixed(2),cpuMs:+U.cpu.toFixed(2),worstMs:+U.worst.toFixed(1),width:m.width,height:m.height,running:!!L}),dispose(){C=!0,Z(),H(!1),sn.disconnect(),cn.disconnect(),ln.disconnect(),f.removeEventListener(`visibilitychange`,un),g.removeEventListener(`change`,dn),m.removeEventListener(`webglcontextlost`,er),v?.getExtension(`WEBGL_lose_context`)?.loseContext(),m.remove(),W.remove()}}}export{L as default,L as mount};