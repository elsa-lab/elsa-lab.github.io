var e=[0,22,36,50,64],t=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},n=e=>((e+.5)/32-.5)*2,r=[[8,23,15],[24,18,29],[10,27,4],[22,5,14]],i=[[0,1,2],[2,0,1],[1,3,0],[0,2,1]];function a(t,n){let i=t===0?12:0,a=(e[t+1]-e[t]-i)*32,o=Array.from({length:32},(e,t)=>t>26?0:Math.max(1,Math.round(170*(.86+.28*n())/(t+1)**(i?1.7:1.42)))),s=o.reduce((e,t)=>e+Math.min(t,i),0);o[0]+=s+a-o.reduce((e,t)=>e+t,0);let c=Array.from({length:32},(e,t)=>t).filter(e=>!r[t].includes(e));for(let e=c.length-1;e>0;e--){let t=Math.floor(n()*(e+1));[c[e],c[t]]=[c[t],c[e]]}let l=[...r[t],...c],u=Array(32).fill(0),d=Array(32).fill(0);return o.forEach((e,t)=>{u[l[t]]=e,d[l[t]]=t}),{deg:u,order:d}}function o(){let r=new Uint8Array(8192),o=[],s=[];for(let c=0;c<e.length-1;c++){let l=t(20240129+c*977),{deg:u,order:d}=a(c,l),f=e[c],p=c===0?12:0,m=u.map((e,t)=>{let r=d[t],a=e?.05*e**.385:.02,o=r<3?[.55,.45,.6][(r+c)%3]:.17+a*.7+l()*(r<9?.4:.52),s=r<3?[-.5,-.34,-.72][(r+c)%3]:-.16-l()*.62;return{x:n(t)*1.04+(l()-.5)*.07,y:o,z:s,R:a,d:e,i:t,hue:r<3?i[c][r]:4+t%2,last:f}}),h=u.map(()=>0),g=(e,t,i)=>{let a=m[e],s=h[e]++,c=(i*32+t)*4,u=.62+.38*l(),d=1-2*(s+.5)/a.d,p=s*2.39996+a.i,g=Math.sqrt(Math.max(0,1-d*d)),_=[g*Math.cos(p)*a.R*u,d*a.R*u,g*Math.sin(p)*a.R*u],v=0;if(l()<(a.d<12?.66:.07)){let e=m[Math.floor(l()*32)];e!==a&&e.d&&Math.hypot(e.x-a.x,e.y-a.y)<.95&&(_=[e.x-a.x,e.y-a.y,e.z-a.z],v=1)}o.push([a.x,a.y,a.z,a.hue,..._,v,n(t),i,i-f,l()]),r.set([a.hue*32,255,Math.floor(l()*255),0],c),a.last=i},_=u.map(e=>{let t=new Set(Array.from({length:e<12?0:12},(e,t)=>t));for(let n=0,r=+(l()<.12);e<12&&n<e;n++){for(;t.has(r)||r>=12;)r=r>=12?0:r+1;t.add(r),r+=l()<.2+.09*r?2:1}return t});for(let e=0;e<p;e++)for(let t=0;t<32;t++)_[t].has(e)&&g(t,t,f+e);let v=0;for(let t=f+p;t<e[c+1];t++)for(let e=0;e<32;e++){for(;v<32&&h[v]>=u[v];)v++;v<32&&g(v,e,t)}for(let e of m)s.push([e.x,e.y,e.z,e.hue,e.R,e.d,f,e.last])}return{cells:r,edges:new Float32Array(o.flat()),nodes:new Float32Array(s.flat()),edgeCount:o.length,nodeCount:s.length}}var s=e=>Number.isInteger(e)?`${e}.`:String(e),c=6.5,l=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform mat4 uVP; uniform vec3 uEye, uHot, uTrail, uCore, uSky, uHalo; uniform vec3 uPal[6];
uniform float uT, uDpr, uDark, uIn, uGain, uSize; uniform vec2 uRes; uniform sampler2D uCells;
const float TAU = 6.2831853, ROW = ${s(.05)}, WIDTH = ${s(2)}, OFF = ${s(12)}, LEAD = ${s(15)}, END = ${s(2.5)}, PULL = ${s(c)};
/** 珊瑚色那條線在 x 這裡亮了沒：從最大的節點往兩邊亮開，一圈結束時熄掉 */
float lit(float x) { return smoothstep(0., 1.4, uT - OFF + 1.4 - abs(x + .47) * 1.4) * (1. - smoothstep(62.2, 63.8, uT)); }
/** 離第 row 排還有幾排（負的＝還沒到），最早看到 lead 排以前 */
float ago(float row, float lead) { return mod(uT - row + lead, 64.) - lead; }
/** 節點輕輕晃，整圈回到原位 */
vec3 bob(vec3 p, float k) { float t = uT * TAU / 64.; return p + vec3(.016 * sin(2. * t + p.x * 9. + k), .014 * sin(3. * t + p.y * 11. + k * 2.), .014 * cos(2. * t + p.z * 7.)); }
`,u={vs:`${l}
/** 布面：從線上垂下來，彎到前面攤開，皺褶愈遠愈大 */
vec3 sheet(float x, float s) {
  const float L = 1.5, A0 = 1.26, A1 = .13, K = (A1 - A0) / L;
  float q = clamp(s, 0., L), a = A0 + K * q, r = max(s - L, 0.), t = uT * TAU / 64.;
  vec3 p = vec3(x * (1. + .05 * smoothstep(0., 2.4, s)), (cos(a) - cos(A0)) / K - sin(A1) * r, (sin(a) - sin(A0)) / K + cos(A1) * r), n = vec3(0., cos(a), sin(a));
  float g = smoothstep(.02, 1.35, s);
  float w = .104 * sin(2.6 * x + 1.7 * s - 3. * t) + .058 * sin(-4.9 * x + 2.1 * s - 5. * t + 1.3) + .021 * sin(9.2 * x + 1.1 * s - 4. * t + .4);
  return p + n * w * g + vec3(.05 * sin(1.7 * s - 2. * t) * g, 0., 0.);
}
uniform vec2 uGrid; out vec2 vCell; out float vS; out vec3 vP, vX, vD;
void main() {
  float cx = float(gl_VertexID >> 1) / uGrid.x, s = float(gl_InstanceID + (gl_VertexID & 1)) / uGrid.y * END, x = (cx - .5) * WIDTH;
  vP = sheet(x, s); vX = sheet(x + .012, s) - sheet(x - .012, s); vD = sheet(x, s + .012) - sheet(x, s - .012);
  vCell = vec2(cx * ${s(32)}, uT - s / ROW); vS = s; gl_Position = uVP * vec4(vP, 1.);
}`,fs:`${l}
in vec2 vCell; in float vS; in vec3 vP, vX, vD; out vec4 o;
vec4 cell(vec2 c) { return texelFetch(uCells, ivec2(int(clamp(c.x, 0., 31.)), int(mod(floor(c.y), 64.))), 0); }
void main() {
  // 一個像素蓋到幾格就平均幾格（最多四格），洞的邊才不會一階一階；顏色拿有織到的那一格
  vec2 w = fwidth(vCell), id = floor(vCell), q = vCell - id - .5, away = sign(q), t = clamp((abs(q) + w * .5 - .5) / w, 0., 1.);
  vec4 c = cell(id + .5), cx = cell(id + .5 + vec2(away.x, 0.)), cy = cell(id + .5 + vec2(0., away.y)), cd = cell(id + .5 + away);
  float full = mix(mix(c.g, cx.g, t.x), mix(cy.g, cd.g, t.x), t.y), lone = c.g > .5 ? (1. - cx.g) * (1. - cy.g) : 1. - cd.g;
  if (c.g < .5) { if (cx.g > .5 && t.x > 0.) { c = cx; id.x += away.x; } else if (cy.g > .5) { c = cy; id.y += away.y; } else { c = cd; id += away; } }
  q = clamp(vCell - id - .5, -.5, .5);
  full *= 1. - lone * smoothstep(-max(w.x, w.y) * .5, max(w.x, w.y) * .5, length(max(abs(q) - .24, 0.)) - .26); // 落單的角磨圓
  vec3 X = normalize(vX), D = normalize(vD), N = normalize(cross(D, X)), V = normalize(uEye - vP); if (dot(N, V) < 0.) N = -N;
  bool over = mod(id.x + id.y, 2.) < .5; // 平織：一上一下
  float fine = 1. - smoothstep(.07, .22, max(w.x, w.y));
  float side = over ? q.y : q.x, ply = (side - (side > 0. ? .25 : -.25)) * 2.; // 一針兩股
  vec2 bend = (over ? vec2(q.x * 1.1, ply * 1.9 + q.y * 1.0) : vec2(ply * 1.9 + q.x * 1.0, q.y * 1.1)) * mix(.4, 1., fine);
  vec3 n = normalize(N + X * bend.x - D * bend.y), along = normalize((over ? X : D) + N * (over ? -q.x : q.y) * 1.1 * fine);
  vec3 L = normalize(vec3(-.55, .62, .56)), H = normalize(L + V);
  float wrap = clamp(dot(n, L) * .62 + .38, 0., 1.), th = dot(along, H), silk = pow(sqrt(max(0., 1. - th * th)), 60.), gloss = pow(max(dot(n, H), 0.), 30.);
  float fold = clamp(dot(N, L) * .5 + .5, 0., 1.), sheen = pow(max(dot(N, H), 0.), 9.);
  vec2 e = abs(q) * 2.; float across = over ? e.y : e.x, dip = over ? e.x : e.y;
  float groove = (1. - .60 * pow(across, 6.)) * (1. - .42 * pow(dip, 5.)) * (1. - .42 * pow(abs(ply) * 2., 6.) * fine); groove = mix(.80, groove, clamp(fine * 1.4, 0., 1.));
  float fibre = 1. + .13 * sin((over ? q.y : q.x) * TAU * 4. + c.b * 9.) * (1. - smoothstep(.05, .16, over ? w.y : w.x));
  int h = int(c.r * 255. / 32. + .5); vec3 hue = uPal[h] * (.86 + .26 * c.b);
  float age = vS / ROW, fresh = exp(-age * .22), on = lit(vP.x), rim = pow(1. - abs(dot(N, V)), 3.), spill = exp(-vS * 20.) * on;
  vec3 col;
  if (uDark > .5) {
    vec3 body = pow(hue, vec3(1.45)); col = body * (.05 + .86 * wrap * wrap) * mix(.45, 1.25, fold * fold) * groove * fibre + mix(hue, uCore, .45) * (silk * .15 + gloss * .24 + sheen * .15) * groove;
    col += body * fresh * .16 * groove + uHalo * rim * .22 + uHot * spill * groove * .42;
    col *= mix(1., .58, smoothstep(1.1, 2.4, vS));
  } else {
    col = mix(hue, vec3(1.), .13) * (.55 + .62 * wrap) * mix(.76, 1.12, fold) * mix(.66, 1., groove) * fibre + mix(hue, vec3(1.), .72) * (silk * .17 + gloss * .28 + sheen * .09) * groove;
    col = mix(col, uHot * (.8 + .3 * wrap) + .1, spill * .55);
  }
  // 沒有織到的那一格：只剩一根經線，看得穿
  float thin = 1. - smoothstep(.045, .045 + w.x * 1.2 + .02, abs(fract(vCell.x) - .5)); vec3 bare = uTrail * mix(1., .55, uDark);
  float a = full, b = thin * (1. - full) * .62;
  float fade = (1. - smoothstep(END - .75, END - .04, vS)) * smoothstep(0., max(.12, w.x), vCell.x) * smoothstep(0., max(.12, w.x), ${s(32)} - vCell.x) * smoothstep(0., 1., uIn * 3.6 - vS);
  o = vec4(col * a + bare * b, a + b) * fade;
}`},d=`${l}
layout(location = 0) in vec4 aN; layout(location = 1) in vec4 aQ; layout(location = 2) in vec4 aR; // 節點與色、線頭、(經線位置, 第幾排, 這一批裡的第幾排, 亂數)
out vec4 vC; out vec2 vE;
/** 兩個投影過的點之間拉一條固定粗細的帶子 */
void ribbon(vec4 p, vec4 q, float side, float px) {
  vec2 d = (q.xy / q.w - p.xy / p.w) * uRes; d = length(d) > 1e-5 ? normalize(d) : vec2(1., 0.);
  p.xy += vec2(-d.y, d.x) * side * px * uDpr * 2. / uRes * p.w; gl_Position = p; vE = vec2(side * px, 0.);
}
/** 一根毛現在多長：長出來，快織進去的時候才收回去，所以球是一邊抽絲一邊變小 */
float reach(float a) { return smoothstep(0., 1., (a + aR.z + LEAD - aR.w * 5.) / 4.) * uIn * (1. - smoothstep(-2.8 + aR.w, -1.2 + aR.w, a)); }
/** 線用的色：深色主題壓深一點，疊起來才還是藍的，不會白成一片 */
vec3 ink(float h) { vec3 c = uPal[int(h + .5)]; return uDark > .5 ? pow(c, vec3(1.5)) * 1.12 : c; }
vec3 blow(vec3 t) { float k = uT * TAU / 64.; return t + length(t) * .10 * vec3(sin(3. * k + aR.w * 40.), cos(4. * k + aR.w * 30.), sin(2. * k + aR.w * 20.)); }
`,f=`${l}
in vec4 vC; in vec2 vE; out vec4 o; uniform float uCore1, uSkirt;
void main() { float d = abs(vE.x), a = (exp(-d * d / (uCore1 * uCore1)) + uSkirt * exp(-d * d * .14)) * vC.a; o = vec4(vC.rgb * a, a * (1. - uDark)); }`,p={vs:`${d}
void main() {
  float a = ago(aR.y, 44.), len = reach(a); if (len < .002) { gl_Position = vec4(2., 2., 2., 1.); return; }
  float u = float(gl_VertexID >> 1) / ${s(5)}, side = float(gl_VertexID & 1) * 2. - 1.; bool link = aQ.w > .5;
  vec3 o = bob(aN.xyz, aN.w), t = link ? bob(aN.xyz + aQ.xyz, aN.w) - o : blow(aQ.xyz), sag = vec3(0., link ? -.22 : -.12, 0.) * length(t);
  #define P(v) (uVP * vec4(o + t * (v) * len + sag * (v) * (link ? 1. - (v) : (v)) * len, 1.))
  ribbon(P(u), P(u + .02), side, 4.);
  float crowd = smoothstep(.10, .42, length(aQ.xyz)); // 線愈多的節點愈擠，靠近中心要收暗，才看得出一根一根
  vC = vec4(ink(aN.w), (link ? .40 : mix(mix(.30, .0, crowd), mix(.62, .50, crowd), u)) * uGain * smoothstep(0., .08, len) * mix(.25, 1., len));
}`,fs:f},m={vs:`${d}
vec3 at(vec3 A, vec3 B, float u) { vec3 P = mix(A, B, .30) + vec3(0., .05, .03), Q = vec3(B.x, .12 + .24 * A.y, -.05); float v = 1. - u; return A * v * v * v + 3. * P * v * v * u + 3. * Q * v * u * u + B * u * u * u; }
void main() {
  float a = ago(aR.y, 44.), head = smoothstep(-PULL + aR.w, -2.2, a), tail = smoothstep(-.8, 1., a), side = float(gl_VertexID & 1) * 2. - 1.;
  if (head - tail < .002) { gl_Position = vec4(2., 2., 2., 1.); return; }
  float u = mix(tail, head, float(gl_VertexID >> 1) / ${s(22)}); vec3 A = bob(aN.xyz, aN.w), B = vec3(aR.x, 0., 0.);
  ribbon(uVP * vec4(at(A, B, u), 1.), uVP * vec4(at(A, B, u + .01), 1.), side, 5.);
  float near = smoothstep(-3.2, -.4, a), tip = smoothstep(head - .16, head, u) * (1. - smoothstep(.985, 1., head)), on = lit(aR.x);
  vec3 hue = ink(aN.w); vC.rgb = mix(hue, uDark > .5 ? uCore : hue * .7, tip * .5);
  vC.rgb = mix(vC.rgb, uHot, smoothstep(.78, 1., u) * on * .85); vC.a = (mix(.10 - .05 * uDark, .56, near) * mix(.12 - .10 * uDark, 1., smoothstep(0., mix(.30, .74, smoothstep(.10, .40, length(aQ.xyz))), u)) + tip * .30) * smoothstep(.1, .95, head) * uIn * uGain;
}`,fs:f},h={vs:`${d}
void main() {
  if (aQ.w > .5) { gl_Position = vec4(2., 2., 2., 1.); return; }
  float a = ago(aR.y, 44.), len = reach(a); if (len < .01) { gl_Position = vec4(2., 2., 2., 1.); return; }
  vec3 t = blow(aQ.xyz);
  vec4 p = uVP * vec4(bob(aN.xyz, aN.w) + t * len + vec3(0., -.12 * length(t) * len, 0.), 1.);
  vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.; float px = (.85 + .75 * aR.w) * (uGain * uGain + .10) * uDpr * 2.6; // 畫面小，珠子也小
  p.xy += q * px * 2. / uRes * p.w; gl_Position = p; vE = q * 2.6;
  vC = vec4(mix(uPal[int(aN.w + .5)], uCore, uDark * .28 * aR.w), .9 * len);
}`,fs:`${l}
in vec4 vC; in vec2 vE; out vec4 o;
void main() { float d = length(vE), a = (1. - smoothstep(.7, 1.2, d) + .16 * exp(-d * d * .9) * uDark) * vC.a; o = vec4(vC.rgb * a, a * (1. - uDark)); }`},g={vs:`${l}
layout(location = 0) in vec4 aN; layout(location = 1) in vec4 aI; out vec2 vE; out vec4 vC; flat out float vR; // aI：大小、幾條邊、哪一排開始、最後一條邊在哪一排
void main() {
  float a = ago(aI.z, 16.), end = ago(aI.w, 44.), show = smoothstep(-LEAD, -LEAD + 2., a) * (1. - smoothstep(-.6, 1.4, end)) * uIn;
  vec4 p = uVP * vec4(bob(aN.xyz, aN.w), 1.); vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.; float R = .045 + aI.x * .9;
  vec2 one = vec2(length(vec3(uVP[0][0], uVP[1][0], uVP[2][0])), length(vec3(uVP[0][1], uVP[1][1], uVP[2][1])));
  p.xy += q * R * one; gl_Position = show < .01 ? vec4(2., 2., 2., 1.) : p; vE = q; vR = R; vC = vec4(uPal[int(aN.w + .5)], show * (aI.y < .5 ? .30 : 1.));
}`,fs:`${l}
in vec2 vE; in vec4 vC; flat in float vR; out vec4 o;
void main() {
  float e = length(vE), d = e * vR, r = .0030 + .021 * vR, core = 1. - smoothstep(r, r + .004, d), edge = max(0., 1. - e * e);
  float glow = (exp(-d * d * 1700.) * .26 + .06 * edge) * edge * mix(.12, 1., uDark), a = (core + glow) * vC.a; o = vec4(mix(vC.rgb, uCore, core * .40 * uDark) * a, a * (1. - uDark));
}`},_={vs:`${l}
out vec2 vE;
void main() {
  float u = float(gl_VertexID >> 1) / 32., side = float(gl_VertexID & 1) * 2. - 1.; vec4 a = uVP * vec4(-1.09, 0., 0., 1.), b = uVP * vec4(1.09, 0., 0., 1.), p = mix(a, b, u);
  vec2 d = normalize((b.xy / b.w - a.xy / a.w) * uRes); p.xy += vec2(-d.y, d.x) * side * 34. * uSize * uDpr * 2. / uRes * p.w; gl_Position = p; vE = vec2(mix(-1.09, 1.09, u), side * 34.);
}`,fs:`${l}
in vec2 vE; out vec4 o;
void main() {
  float x = vE.x, d = abs(vE.y), on = lit(x) * uIn, end = 1. - smoothstep(1.03, 1.09, abs(x)), l = (x / WIDTH + .5) * ${s(32)}, i = floor(l), q = l - i - .5;
  float hit = i < 0. || i > 31. ? 0. : texelFetch(uCells, ivec2(int(i), int(mod(uT, 64.))), 0).g, beat = .78 + .22 * cos(uT * TAU);
  float core = exp(-d * d / 4.2), glow = exp(-d * d / 52.) * .42 + exp(-d * .12) * .20 * (1. - smoothstep(18., 34., d)), dots = hit * beat * exp(-(q * q * 30. + d * d * .09));
  float off = core * .42 * (1. - on) * uIn;
  if (uDark > .5) o = vec4(uHot * (core * .96 + glow * (1. - core)) * on + mix(uHot, uCore, .30) * dots * on * .20 + uTrail * (off + dots * .5 * (1. - on) * uIn), core * on * .94) * end;
  else { float a = clamp((core + glow * .36) * on + off + dots * .5 * uIn, 0., 1.); o = vec4(mix(uTrail, uHot, on) * a, a) * end; }
}`},v={vs:`${l}
uniform vec4 uSpot; out vec2 vE; void main() { vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.; vE = q; gl_Position = vec4(uSpot.xy + q * uSpot.zw, 0., 1.); }`,fs:`${l}
in vec2 vE; out vec4 o;
void main() { float d = dot(vE, vE), a = pow(max(0., 1. - d), 2.4) * uIn, g = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5;
  o = uDark > .5 ? vec4(uSky * a * .60 + g / 255. * step(.001, a), 0.) : vec4(uHalo, 1.) * max(0., a * .20 + g / 200. * step(.001, a)); }`},ee={sky:[`--sky-horizon`,`#0D3355`,`#C9D8E8`],halo:[`--sky-halo`,`#3E86D8`,`#8FB2DC`],blue:[`--topic-hpc`,`#8FB4FF`,`#2F53A0`],teal:[`--topic-cv`,`#5FD4E8`,`#0A6F88`],violet:[`--topic-generative`,`#D2AAF7`,`#75409D`],trail:[`--c-trail`,`#BFE0FF`,`#3E5F86`],core:[`--c-core`,`#FFFFFF`,`#0D1524`],hot:[`--c-hot`,`#FF9077`,`#B2402A`]},y=[{dpr:2,rows:132},{dpr:1.5,rows:110},{dpr:1.2,rows:90},{dpr:1,rows:70}],te=Math.tan(14*Math.PI/180),b=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),x=(e,t,n)=>e+(t-e)*n,S=e=>{let t=Math.hypot(...e);return e.map(e=>e/t)},C=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],w=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],T=e=>Math.min(1,Math.max(0,e)),E=e=>{let t=T(e);return t*t*(3-2*t)};function ne(e,t,n,r,i){let a=S(e.map((e,n)=>e-t[n])),o=S(C([0,1,0],a)),s=C(a,o),c=(t,n)=>[t[0]*n,t[1]*n,t[2]*n,-w(t,e)*n],l=c(o,1/(r*n)),u=c(s,1/r),d=c(a,1),f=new Float32Array(16);for(let e=0;e<4;e++)f[e*4]=l[e]-d[e]*i[0],f[e*4+1]=u[e]-d[e]*i[1],f[e*4+2]=d[e]*-1.0304568527918783+(e===3?-.6091370558375635:0),f[e*4+3]=-d[e];return f}var D={wide:{dist:4.95,shift:[.4,0],at:[.06,-.1,.3]},card:{dist:5.05,shift:[.05,0],at:[.1,-.1,.34]},tall:{dist:7.3,shift:[.15,-.34],at:[.1,-.02,.3]}};function re(e,t){if(e<1)return D.tall;let n=t===`center`?0:E((e-1.62)/.3),r=D.card,i=D.wide;return{dist:x(r.dist,i.dist,n)*Math.max(1,1.5/e),shift:b(r.shift,i.shift,n),at:b(r.at,i.at,n)}}function O(e,t={}){let{loop:n=16,theme:r,quality:i,focus:a=`right`,onState:s}=t,l=t.still??3.8,d=e.ownerDocument,f=d.defaultView,x=d.createElement(`canvas`);x.setAttribute(`aria-hidden`,`true`),x.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .6s var(--ease,cubic-bezier(.16,1,.3,1))`,f.getComputedStyle(e).position===`static`&&(e.style.position=`relative`),e.append(x);let S=f.matchMedia(`(prefers-reduced-motion: reduce)`),C=f.matchMedia(`(max-width: 47.99rem), (pointer: coarse)`).matches,w=null,D=null,O=null,ie=null,k=`loading`,A=!1,j=i??+!!C,M=!1,N=!0,P=0,F=0,I=t.start??(t.intro?2.2:l),L=+!t.intro,R=T(+t.progress||0),z=R,ae=[0,0,1],B,oe=new Promise(e=>{B=e}),V={frames:0,sum:0,fps:0,ms:0,cpu:0,worst:0},H=t=>{A||k===`gone`||(k=`gone`,Z(),x.style.opacity=`0`,B(!1),s?.(`gone`,t),e.dispatchEvent(new f.CustomEvent(`fx:gone`,{detail:{reason:String(t?.message??t)}})))},U=d.createElement(`i`);U.hidden=!0,e.append(U);let se=(e,t)=>{U.style.color=``,U.style.color=`var(${e}, ${t})`;let n=f.getComputedStyle(U).color;return n.match(/[\d.]+/g).map(Number).slice(0,3).map(e=>e/(/^color\(/.test(n)?1:255))},ce=()=>r??e.closest(`[data-theme]`)?.dataset.theme??d.documentElement.dataset.theme??`dark`;function le(){let e=ce()!==`light`,t={};for(let[n,r]of Object.entries(ee))t[n]=se(r[0],r[e?1:2]);let n=e?[t.blue,t.teal,b(t.halo,t.blue,.2),b(t.blue,t.violet,.6),b(t.trail,t.blue,.35),b(t.trail,t.halo,.5)]:[t.blue,b(t.teal,t.halo,.15),b(t.halo,t.blue,.62),b(t.blue,t.violet,.6),b(t.trail,t.blue,.35),b(t.trail,t.halo,.45)];ie={dark:e,...t,pal:n.flat()}}let ue={alpha:!0,antialias:!1,depth:!1,premultipliedAlpha:!0,powerPreference:`high-performance`,failIfMajorPerformanceCaveat:!0};function de({vs:e,fs:t}){let n=w.createProgram(),r=[[w.VERTEX_SHADER,e],[w.FRAGMENT_SHADER,t]].map(([e,t])=>{let r=w.createShader(e);return w.shaderSource(r,t),w.compileShader(r),w.attachShader(n,r),r});return w.linkProgram(n),{p:n,list:r,u:null}}let et=([e,t])=>{if(!w.getProgramParameter(t.p,w.LINK_STATUS))throw Error(`著色器 ${e} 編不過：${t.list.map(e=>w.getShaderInfoLog(e)).join(` `).trim()||w.getProgramInfoLog(t.p)}`);t.u={};for(let e=0,n=w.getProgramParameter(t.p,w.ACTIVE_UNIFORMS);e<n;e++){let n=w.getActiveUniform(t.p,e).name;t.u[n.replace(`[0]`,``)]=w.getUniformLocation(t.p,n)}t.list.forEach(e=>w.deleteShader(e))},tt=e=>{let t=w.createBuffer();return w.bindBuffer(w.ARRAY_BUFFER,t),w.bufferData(w.ARRAY_BUFFER,e,w.STATIC_DRAW),t};function nt(){let n=e.clientWidth,r=e.clientHeight,i=t.dpr??Math.min(f.devicePixelRatio||1,y[j].dpr),a=Math.max(2,Math.round(n*i)),o=Math.max(2,Math.round(r*i));return(x.width!==a||x.height!==o)&&(x.width=a,x.height=o),ae=[a,o,a/Math.max(1,n)],n>0&&r>0}function W(e,t,n){let r=Math.floor(e),i=Math.ceil(t);for(let e=r;e<i;){let t=Math.floor(e/64),r=Math.min(i,(t+1)*64),a=O.first[e-t*64],o=O.first[r-t*64]-a;if(o>0){for(let e of[0,1,2])w.vertexAttribPointer(e,4,w.FLOAT,!1,48,a*48+e*16);w.drawArraysInstanced(w.TRIANGLE_STRIP,0,n,o)}e=r}}function G(e){if(!O||w.isContextLost()||!nt())return!1;let t=((e/n*64+z*9)%64+64)%64,r=t/64*Math.PI*2,[i,o,s]=ae,l=i/o,u=ie,d=re(l,a),f=E(z),p=-.4+.045*Math.sin(r)+f*.12,m=.4+.018*Math.sin(r+1.2)+f*.13,h=d.dist*(1-.04*f),g=[d.at[0],d.at[1],d.at[2]+.08*f],_=[g[0]+h*Math.cos(m)*Math.sin(p),g[1]+h*Math.sin(m),g[2]+h*Math.cos(m)*Math.cos(p)],v=ne(_,g,l,te,d.shift),ee=o/s/(2*te*h)/300,b=T(ee**.8)*.75+.25,x=e=>{let n=e.u;w.useProgram(e.p),n.uVP&&w.uniformMatrix4fv(n.uVP,!1,v),n.uEye&&w.uniform3fv(n.uEye,_),n.uRes&&w.uniform2f(n.uRes,i,o),n.uCells&&w.uniform1i(n.uCells,0),n.uPal&&w.uniform3fv(n.uPal,u.pal);for(let[e,r]of[[`uT`,t],[`uDpr`,s],[`uDark`,+!!u.dark],[`uIn`,E(L)],[`uGain`,b],[`uSize`,Math.min(1.6,Math.max(.72,ee))]])n[e]&&w.uniform1f(n[e],r);for(let[e,t]of[[`uHot`,u.hot],[`uTrail`,u.trail],[`uCore`,u.core],[`uSky`,u.sky],[`uHalo`,u.halo]])n[e]&&w.uniform3fv(n[e],t);return n},S=(e,t,n)=>{let r=v[3]*e+v[7]*t+v[11]*n+v[15];return[(v[0]*e+v[4]*t+v[8]*n+v[12])/r,(v[1]*e+v[5]*t+v[9]*n+v[13])/r]};w.viewport(0,0,i,o),w.clearColor(0,0,0,0),w.clear(w.COLOR_BUFFER_BIT),w.disable(w.CULL_FACE),w.enable(w.BLEND),w.blendFunc(w.ONE,w.ONE_MINUS_SRC_ALPHA),w.activeTexture(w.TEXTURE0),w.bindTexture(w.TEXTURE_2D,O.tex);let C=x(D.halo),[k,A]=u.dark?S(0,.1,-.2):S(.1,-1.1,.9);w.uniform4f(C.uSpot,k,A,u.dark?1.15/Math.max(l,.9)*1.1:1.3/Math.max(l,.9),u.dark?1.05:.7),w.bindVertexArray(O.empty),w.drawArrays(w.TRIANGLE_STRIP,0,4),w.bindVertexArray(O.edge),w.bindBuffer(w.ARRAY_BUFFER,O.edges);let M=e=>{let t=x(e);w.uniform1f(t.uCore1,Math.max(.8/s,(.95-.12*s)*(.4+.6*b))),w.uniform1f(t.uSkirt,u.dark?.1:0)};M(D.hair),W(t-1,t+37,12),x(D.bead),W(t-1,t+37,4),x(D.node),w.bindVertexArray(O.knot),w.drawArraysInstanced(w.TRIANGLE_STRIP,0,4,O.nodes),w.bindVertexArray(O.edge),w.bindBuffer(w.ARRAY_BUFFER,O.edges),M(D.strand),W(t-1,t+c+1,46),C=x(D.cloth),w.bindVertexArray(O.empty);let[N,P]=[48,y[j].rows];return w.uniform2f(C.uGrid,N,P),w.drawArraysInstanced(w.TRIANGLE_STRIP,0,(N+1)*2,P),x(D.wire),w.drawArrays(w.TRIANGLE_STRIP,0,66),w.bindVertexArray(null),!0}function rt(e){P=f.requestAnimationFrame(rt);let r=F?e-F:16.7;F=e;let i=Math.min(r,80)/1e3;if(I=(I+i)%n,L=Math.min(1,L+i/1.8),z+=(R-z)*Math.min(1,i*5),t.shouldDraw?.(x,e)!==!1){let e=f.performance.now();G(I),V.cpu+=(f.performance.now()-e-V.cpu)*.06}r<400&&(V.sum+=r,V.worst=Math.max(V.worst,r),++V.frames>=45||V.sum>900&&V.frames>3)&&(V.ms=V.sum/V.frames,V.fps=1e3/V.ms,lt(V.ms),V.frames=V.sum=0)}let it=j,at=i===void 0,K=0,q=0,ot=0,J=null,Y=!1,st=8,X=0,ct=12;function lt(e){let t=y.length-1;if(J){let t=e>J.before*.92&&e<40;if(t&&++ot<2)return;t&&(j=J.from,X=ct,ct*=3),J=null,ot=K=0}else X&&X--,q=e<18?q+1:e>21?0:q,Y&&q>8&&(st=8),at&&q>st&&(q=0,Y=j>it)&&j--,e<=21?K=0:++K<2||(at&&j<t&&(!X||Y||e>55)?(J={from:j,before:e},Y&&(st*=3),Y=!1,j=e>55?t:j+1):e>55&&K>2&&H(`太慢`))}let Z=()=>{f.cancelAnimationFrame(P),P=0};function Q(){if(A||k===`gone`||k===`loading`)return;let e=!M&&N&&!d.hidden&&!S.matches;e&&!P?(F=V.frames=V.sum=K=q=ot=0,J=null,P=f.requestAnimationFrame(rt)):e||Z()}let $=()=>{k===`ready`&&!P&&(S.matches&&(L=1,I=l),G(I))},ut=new f.IntersectionObserver(([e])=>{N=e.isIntersecting,Q()},{rootMargin:`60px`});ut.observe(e);let dt=new f.ResizeObserver($);dt.observe(e);let en=new f.MutationObserver(()=>{D&&(le(),$())});for(let t=e;t;t=t.parentElement)en.observe(t,{attributes:!0,attributeFilter:[`data-theme`]});let tn=()=>Q(),nn=()=>{Q(),$()},rn=e=>{e.preventDefault(),H(`顯示晶片把畫布收走了`)};return d.addEventListener(`visibilitychange`,tn),S.addEventListener(`change`,nn),x.addEventListener(`webglcontextlost`,rn),async function(){if(!(w=x.getContext(`webgl2`,ue)))throw Error(`沒有 WebGL2`);let e=String(w.getParameter(w.RENDERER));if(/^WebKit/.test(e)){let t=w.getExtension(`WEBGL_debug_renderer_info`);t&&(e=String(w.getParameter(t.UNMASKED_RENDERER_WEBGL)))}if(/swiftshader|llvmpipe|basic render|software/i.test(e))throw Error(`顯示晶片是軟體模擬的`);let t=Object.fromEntries(Object.entries({halo:v,node:g,hair:p,bead:h,strand:m,wire:_,cloth:u}).map(([e,t])=>[e,de(t)]));w.flush();let n=w.getExtension(`KHR_parallel_shader_compile`);if(n)for(let e=0;e<600&&!A&&Object.values(t).some(e=>!w.getProgramParameter(e.p,n.COMPLETION_STATUS_KHR));e++)await new Promise(e=>f.setTimeout(e,12));if(A)return;Object.entries(t).forEach(et),D=t;let r=o(),i=new Uint16Array(65);for(let e=0,t=0;e<=r.edgeCount;e++){let n=e<r.edgeCount?r.edges[e*12+9]:64;for(;t<=n;)i[t++]=e}let a=w.createTexture();w.bindTexture(w.TEXTURE_2D,a),w.texImage2D(w.TEXTURE_2D,0,w.RGBA,32,64,0,w.RGBA,w.UNSIGNED_BYTE,r.cells);for(let e of[w.TEXTURE_MIN_FILTER,w.TEXTURE_MAG_FILTER])w.texParameteri(w.TEXTURE_2D,e,w.NEAREST);let s=tt(r.edges),c=tt(r.nodes),l=w.createVertexArray(),d=w.createVertexArray();w.bindVertexArray(l);for(let e of[0,1,2])w.enableVertexAttribArray(e),w.vertexAttribDivisor(e,1);w.bindVertexArray(d),w.bindBuffer(w.ARRAY_BUFFER,c);for(let e of[0,1])w.enableVertexAttribArray(e),w.vertexAttribDivisor(e,1),w.vertexAttribPointer(e,4,w.FLOAT,!1,32,e*16);w.bindVertexArray(null),O={tex:a,edges:s,edge:l,knot:d,first:i,nodes:r.nodeCount,count:r.edgeCount,empty:w.createVertexArray()}}().then(()=>{A||(le(),k=`ready`,S.matches&&(L=1,I=l),G(I),x.style.opacity=`1`,B(!0),s?.(`ready`),Q())}).catch(H),{ready:oe,pause(){M=!0,Z()},resume(){M=!1,Q()},setProgress(e){R=T(+e||0),P||(z=R,$())},renderAt(e,t=0,n=1){return L=n,R=z=t,I=e,k===`ready`&&G(e)},stats:()=>({state:k,tier:j,fps:+V.fps.toFixed(1),frameMs:+V.ms.toFixed(2),cpuMs:+V.cpu.toFixed(2),worstMs:+V.worst.toFixed(1),edges:O?.count,width:x.width,height:x.height,running:!!P}),dispose(){A=!0,Z(),B(!1),ut.disconnect(),dt.disconnect(),en.disconnect(),d.removeEventListener(`visibilitychange`,tn),S.removeEventListener(`change`,nn),x.removeEventListener(`webglcontextlost`,rn),w?.getExtension(`WEBGL_lose_context`)?.loseContext(),x.remove(),U.remove()}}}export{O as default,O as mount};