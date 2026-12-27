var e=[62,74,50,38,30,64,48,34,36,36,36,46,46,104,88,62,54,42,32,28,24,20,40],t=e.reduce((e,t)=>e+t,0),n=e.length,r=e.map(e=>e/t),i=[1,2,2,2,2,3,3,3,4,4,4,5,5,0,0,0,0,0,0,0,0,0,0],a=[[0,1],[0,5],[0,13],[0,11]],o=[[.0124,.009,.4903],[.0124,.2133,.3134],[-.1719,.4122,.3946],[-.401,.4122,.1202],[.2294,.2188,-.4882],[.0219,-.1989,.1056],[.1175,-.4068,.2332],[.3186,-.4068,-.1116],[-.3825,-.43,.518],[-.3825,-.29,.518],[-.3825,-.15,.518],[.3971,.018,.0071],[.3971,.2223,.0071],[-.3825,.1223,-.5429],[.3247,-.1989,.4241],[.3385,.4122,.6097],[-.1326,-.4068,.351],[.0677,.4122,.2203],[-.2023,.0326,-.6229],[.2294,.0145,-.4192],[-.2023,.2369,-.3352],[.451,-.4068,-.6422],[-.1853,-.1989,-.3644]],s=[[-.138,.0516,-.0659],[.1143,-.0033,.1059],[.3757,.2537,.302],[.1769,.2367,-.4494],[.0481,-.2233,-.3097],[-.3766,.1519,.0404],[-.138,.2698,.1901],[-.138,.4325,.5349],[-.138,-.4286,.4777],[-.138,-.2857,.4777],[-.138,-.1429,.4777],[.3757,-.0919,.3854],[.3757,.0772,.3854],[-.3766,-.1593,-.4451],[.3757,-.3382,-.2633],[-.3766,.3852,.0721],[.1143,-.41,.421],[.3757,.4228,.4763],[.0398,.2367,-.6213],[.1852,-.2233,-.3787],[.1766,.4267,.0196],[.0395,.4267,-.1627],[-.3766,-.4259,.5104]],c=8,l=3,u=3.55,d=6.7,f=[2.05,u,5.05],p=[4.6,d],m=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),h=(e,t,n)=>{let r=m((n-e)/(t-e));return r*r*(3-2*r)},g=(e,t,n)=>e+(t-e)*n,_=e=>{let t=m(e);return 1-(1-t)**3*(1+.6*t)};function v(e){let t=e|0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function y(e){let t=v(e),r=[];for(let e=0;e<n;e++){let e,n=-1;for(let i=0;i<14;i++){let i=t()*Math.PI*2,a=.92*Math.sqrt(t()),o=[Math.cos(i)*a*.98,Math.sin(i)*a*.86],s=Math.min(9,...r.map(e=>Math.hypot(e[0]-o[0],e[1]-o[1])));s>n&&(n=s,e=o)}r.push([...e,(t()*2-1)*.95])}return r.map(([e,t,n])=>[e,t*.9,n])}function b(e,t){let n=v(t),r=()=>n()+n()+n()-1.5;return e.map(([e,t,n])=>[e*.98+r()*.045,t*.98+r()*.045,n+r()*.34])}var ee=(e,t)=>[Math.sqrt(e)*Math.exp(t/2),Math.sqrt(e)*Math.exp(-t/2)];function x(){let e=n+1,t=new Float32Array(e*640*4),i=[o,s],a=[b(o,3),b(s,9)],f=v(77),p=Array.from({length:n},()=>(f()*2-1)*.34),x=[y(9),y(8)].map(e=>e.map(([e,t,n],i)=>[e,Math.max(t,ee(r[i],n)[1]/2-.7+.3*Math.max(0,p[i]*.84-e*.55)),n])),S=e=>e<l?1-h(0,l,e):e<d?0:h(d,c,e),C=0;for(let o=0;o<640;o++){let s=o/40,f=s<c?0:1,p=s-f*c,v=S(p),y=i[f],b=x[f],w=x[1-f],T=a[f],E=[];for(let e=0;e<n;e++){let t;if(p<l)t=T[e].map((t,n)=>g(t,b[e][n],v));else if(p<d){let n=_((p-u-e%5*.05)/1.0499999999999998);t=T[e].map((t,r)=>g(t,y[e][r],n))}else t=y[e].map((t,n)=>g(t,w[e][n],v));E.push(t)}let D=E.map((e,t)=>{let[n,i]=ee(r[t],e[2]);return[e[0]-n/2,e[1]-i/2,e[0]+n/2,e[1]+i/2]});for(let i=0;i<n;i++){let a=0;for(let e=0;e<n;e++)e!==i&&(a+=Math.max(0,Math.min(D[i][2],D[e][2])-Math.max(D[i][0],D[e][0]))*Math.max(0,Math.min(D[i][3],D[e][3])-Math.max(D[i][1],D[e][1])));t.set([...E[i],m(a/r[i]*3.2)*(1-h(.02,.35,v))],(o*e+i)*4)}t.set([v,C,0,0],(o*e+n)*4);let O=.2+.12*(h(2.4,3.2,p)-h(4.3999999999999995,5.1,p))+.42*(1-h(2.1,l,p)+h(6.6000000000000005,7.3,p));C+=O/40}return{data:t,wide:e,length:C,depth:p}}var S=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
layout(std140) uniform Frame {
  mat4 view;            // 世界 → 裁切（含主體在框裡的位置）
  vec4 eye;             // xyz 鏡頭，w 現在幾秒
  vec4 size;            // 畫布寬、高、一個 CSS 像素幾格、主題（0 深 1 淺）
  vec4 walk;            // 現在走到哪、一整圈多長、光束看得到多長、每秒幾列
  vec4 bg, haze, glow;  // 底色；光暈的顏色＋濃度；光暈中心 xy、半徑 xy（裁切座標）
  vec4 body, line, core, warm; // 光束本體、稜線、最亮、主角
  vec4 tint[6];         // 六種角色的顏色，w 是上色的濃度
  vec4 key;             // 主光方向，w 強度
  vec4 keep;            // 放字的那一側要乾淨：左邊從哪裡開始看得到、哪裡全亮，上面從哪裡開始淡、哪裡看不到
  vec4 mood;            // x 亂度、y 鎖定、z 核對的光掃到哪、w 發光的東西多亮
};
uniform sampler2D table;
const int COUNT = ${n};
const float LOOP = ${16 .toFixed(1)};
/** 底：頁面的底色加一團很淡的光暈。遠處的光束淡進同一個顏色，所以看不到接縫 */
vec3 ground(vec2 ndc) {
  vec2 q = (ndc - glow.xy) / glow.zw; float r = dot(q, q);
  return mix(bg.rgb, haze.rgb, haze.a * exp(-r * 1.6) * smoothstep(3.0, 0.5, r));
}
float sq(float x) { return x * x; }
/** 光束往後淡掉 */
float away(float depth) { float d = clamp(depth / walk.z, 0.0, 3.0); return exp(-d * d * (0.8 + 0.2 * d) * 2.6); }
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
`,C=`${S}/** 越靠近放字的那一側越淡 */
float ease(float a, float b, float x) { float t = clamp((x - a) / (b - a), 0.0, 1.0); return t * t * (3.0 - 2.0 * t); } // a 可以比 b 大，內建的那支不行
float clear() { vec2 p = gl_FragCoord.xy / size.xy * 2.0 - 1.0; return ease(keep.x, keep.y, p.x) * (1.0 - ease(keep.z, keep.w, p.y)); }
`,w=`
uniform vec2 card[COUNT]; // 面積的平方根、亂的時候前後錯開多少
vec4 at(int col, float time) {
  float row = mod(time, LOOP) * walk.w; int a = int(row), b = a + 1; int rows = int(LOOP * walk.w + 0.5);
  if (b >= rows) b = 0;
  return mix(texelFetch(table, ivec2(col, a % rows), 0), texelFetch(table, ivec2(col, b), 0), fract(row));
}
/** 走了多長；跨過圈尾要接上下一圈 */
vec2 gone(float time) {
  float laps = floor(time / LOOP), row = (time - laps * LOOP) * walk.w; int rows = int(LOOP * walk.w + 0.5), a = min(int(row), rows - 1), b = a + 1;
  vec2 p = texelFetch(table, ivec2(COUNT, a), 0).xy, q = b >= rows ? vec2(texelFetch(table, ivec2(COUNT, 0), 0).x, walk.y) : texelFetch(table, ivec2(COUNT, b), 0).xy;
  return mix(p, q, fract(row)) + vec2(0.0, laps * walk.y);
}
vec2 extent(int i, float r) { return card[i].x * vec2(exp(r * 0.5), exp(-r * 0.5)); } // 論文式 2：面積不變
`,T=`${S}${w}
uniform float pace; // 每秒切幾段
centroid out vec3 at3, normal; centroid out vec4 info; out vec2 side; flat out int who;
vec4 state(int i, float time, out float z, out vec2 track) { vec4 s = at(i, time); track = gone(time); z = track.y - walk.x + card[i].y * track.x; return s; }
void main() {
  int i = gl_InstanceID / 4, face = gl_InstanceID % 4, k = gl_VertexID / 2; float e = float(gl_VertexID % 2) * 2.0 - 1.0, now = eye.w;
  float time = k == 0 ? now : (floor(now * pace) - float(k - 1)) / pace;
  float z, z2; vec2 track, previous; vec4 s = state(i, time, z, track), p = state(i, time - 0.05, z2, previous);
  vec2 h = extent(i, s.z) * 0.5 - 0.0035, h2 = extent(i, p.z) * 0.5 - 0.0035;
  float sgn = face % 2 == 0 ? 1.0 : -1.0; bool flat_ = face < 2;
  vec2 xy = flat_ ? vec2(s.x + sgn * h.x, s.y + e * h.y) : vec2(s.x + e * h.x, s.y + sgn * h.y);
  float far = flat_ ? p.x + sgn * h2.x : p.y + sgn * h2.y, near = flat_ ? xy.x : xy.y, slope = (near - far) / max(1e-4, z - z2);
  normal = normalize(flat_ ? vec3(sgn, 0.0, -sgn * slope) : vec3(0.0, sgn, -sgn * slope));
  at3 = vec3(xy, z); side = vec2(e * (flat_ ? h.y : h.x), flat_ ? h.y : h.x);
  info = vec4(-(track.y - walk.x), s.w, track.x, now - time); who = i;
  gl_Position = view * vec4(at3, 1.0);
}`,E=`${C}
centroid in vec3 at3, normal; centroid in vec4 info; in vec2 side; flat in int who; layout(location = 0) out vec4 color;
uniform int role[COUNT];
void main() {
  vec3 n = normalize(normal), v = normalize(eye.xyz - at3); int r = role[who]; vec4 t = tint[r]; float light = size.w;
  float px = max(fwidth(side.x), 1e-5), edge = max(0.0, side.y - abs(side.x)), depth = max(0.0, info.x), fresh = exp(-depth * 1.5);
  vec3 base = mix(body.rgb, t.rgb, t.a), ink = mix(line.rgb, t.rgb, r == 1 ? 1.0 : 0.5 * step(0.5, float(r)));
  float lit = max(0.0, dot(n, key.xyz)), rim = sq(sq(1.0 - clamp(dot(n, v), 0.0, 1.0))), inner = smoothstep(0.66, 0.05, length(at3.xy));
  // 長曝光：順著光束的細光絲，越靠近現在越亮
  float q = side.x * 150.0 + float(who) * 13.7, a = hash(vec2(floor(q), float(who) + 1.0)), thread = exp(-sq((fract(q) - 0.5) * 3.4)) * (1.0 - smoothstep(0.25, 0.8, fwidth(q)));
  float pulse = 0.55 + 0.45 * sin((at3.z + walk.x) * (3.0 + 5.0 * a) + a * 40.0);
  vec3 c = base * (mix(vec3(0.10), vec3(0.40, 0.46, 0.60), light) + lit * key.w) * mix(1.0, mix(0.4, 0.62, light), inner) * (0.92 + 0.16 * hash(vec2(floor(q * 0.31), float(who))));
  float hair = (1.0 - smoothstep(0.3, 1.5, edge / px)) * smoothstep(2.0, 6.0, 2.0 * side.y / px), soft = exp(-edge / 0.014), silk = sq(sq(a)) * thread * pulse;
  if (light > 0.5) { c = mix(c, ink * 0.8, silk * 0.45); c = mix(c, ink, hair * 0.85 + soft * 0.16); }
  else { c += base * rim * 0.5 + ink * silk * (0.10 + 0.55 * fresh) + ink * (hair * (0.55 + 0.75 * fresh) + soft * (0.05 + 0.22 * fresh)); }
  // 疊著的那一段帶著餘溫，推開了就退
  c = mix(c, warm.rgb * (light > 0.5 ? 0.95 : 0.5 + hair), info.y * (0.18 + 0.4 * soft));
  color = vec4(clamp(mix(ground(gl_FragCoord.xy / size.xy * 2.0 - 1.0), c, away(depth) * clear()), 0.0, 6.0), 1.0);
}`,D=`${S}${w}
out vec2 uv; out vec4 info; flat out vec2 half_; flat out int who; centroid out vec3 at3;
void main() {
  int i = gl_InstanceID; vec4 s = at(i, eye.w); vec2 c = vec2(gl_VertexID % 2, gl_VertexID / 2) * 2.0 - 1.0, h = extent(i, s.z) * 0.5 - 0.0035; float t = mood.x;
  uv = c * h; half_ = h; who = i; at3 = vec3(s.xy + uv, card[i].y * t + float(i) * 0.00006); info = vec4(s.w, t, s.xy);
  gl_Position = view * vec4(at3, 1.0);
}`,O=`${C}
in vec2 uv; in vec4 info; flat in vec2 half_; flat in int who; centroid in vec3 at3; layout(location = 0) out vec4 color;
uniform int role[COUNT];
float bar(float d, float w) { return 1.0 - smoothstep(w - 0.7, w + 0.7, abs(d)); }
void main() {
  int r = role[who]; vec4 t = tint[r]; float light = size.w, locked = mood.y, px = max(max(fwidth(uv.x), fwidth(uv.y)), 1e-5);
  // 邊角稍微圓一點，邊緣有一圈斜面
  vec2 k = abs(uv) - half_ + 0.012; float d = 0.012 - length(max(k, 0.0)) - min(max(k.x, k.y), 0.0);
  vec3 base = mix(body.rgb, t.rgb, min(1.0, t.a * 1.35 + 0.05)), ink = mix(line.rgb, t.rgb, r == 1 ? 1.0 : 0.45 * step(0.5, float(r)));
  vec3 v = normalize(eye.xyz - at3), hv = normalize(v + normalize(vec3(-0.35, 0.55, 0.9))), n = vec3(0, 0, 1);
  float bevel = 1.0 - smoothstep(0.0, 0.012, d); vec2 g = max(k, 0.0); g = length(g) > 1e-4 ? g / max(length(g), 1e-4) * sign(uv) : (k.x > k.y ? vec2(sign(uv.x), 0) : vec2(0, sign(uv.y)));
  n = normalize(vec3(g * bevel * 0.9, 1.0));
  float sheen = pow(clamp(dot(n, hv), 0.001, 1.0), 24.0), slant = 0.5 + 0.5 * dot(uv / half_, vec2(-0.5, 0.7));
  vec3 c = base * (mix(vec3(0.30), vec3(0.62, 0.65, 0.74), light) + mix(0.55, 0.36, light) * slant) + mix(base, vec3(1), 0.25) * sheen * mix(0.5, 0.12, light);
  d = max(d, 0.0); float ring = bar((d - 0.004) / px, 0.8);
  // 同款的片子帶著一樣的細紋，形狀一樣了紋就對齊
  float mark = 0.0; if (r >= 4) { float h = half_.y * 0.4, s = abs(fract(uv.y / h + 0.5) - 0.5) * h; mark = bar(s / px, 0.55) * step(0.02, half_.x - abs(uv.x)) * step(0.02, half_.y - abs(uv.y)); }
  // 逐片核對：一道光斜斜掃過去，掃過的就亮一下
  float at_ = dot(at3.xy, vec2(0.62, -0.78)) + 0.85 - mood.z * 1.9, wave = exp(-sq(at_ / 0.085)) * step(0.001, mood.z) * step(mood.z, 0.999);
  if (light > 0.5) { c = mix(c, ink, ring * (0.7 + 0.3 * locked) + mark * 0.45); c = mix(c, vec3(1), wave * 0.45); }
  else { c += ink * (ring * (0.8 + 1.0 * locked) + exp(-d / 0.02) * (0.08 + 0.26 * locked) + mark * 0.35) + mix(ink, core.rgb, 0.4) * wave * 0.5; }
  c = mix(c, warm.rgb * (0.5 + ring), info.x * mix(0.22, 0.12, light));
  if (d < 0.0 && min(k.x, k.y) > 0.0) discard; // 只修四個角，直邊不動
  color = vec4(clamp(mix(ground(gl_FragCoord.xy / size.xy * 2.0 - 1.0), c, clear()), 0.0, 6.0), 1.0);
}`,k=`${S}
layout(location = 0) in vec4 box; layout(location = 1) in float heat; out vec2 uv; out float hot; flat out vec2 half_;
void main() { vec2 c = vec2(gl_VertexID % 2, gl_VertexID / 2) * 2.0 - 1.0; half_ = box.zw; uv = c * box.zw; hot = heat; gl_Position = view * vec4(box.xy + uv, 0.004, 1.0); }`,A=`${C}
in vec2 uv; in float hot; flat in vec2 half_; layout(location = 0) out vec4 color;
void main() { vec2 q = max(half_ - abs(uv), 0.0); float e = exp(-min(q.x, q.y) / 0.006); color = vec4(warm.rgb * (0.95 + 1.3 * e), 1.0) * hot * clear(); }`,j=`${S}
layout(location = 0) in vec4 path; // 圓角方形的角落 xy、從圓心往外 zw
layout(location = 1) in float turn;
uniform vec4 hoop;  // 中心 xy、半寬、半高
uniform vec4 hoop2; // z、管子半徑、亮度、角的半徑
out float up; out float bright;
void main() {
  vec2 dir = path.zw; vec2 c = hoop.xy + path.xy * (hoop.zw - hoop2.w) + dir * hoop2.w;
  vec3 n = vec3(dir * cos(turn), sin(turn)), p = vec3(c, hoop2.x) + n * hoop2.y;
  up = dot(n, normalize(eye.xyz - p)); bright = hoop2.z; gl_Position = view * vec4(p, 1.0);
}`,M=`${C}
in float up; in float bright; layout(location = 0) out vec4 color;
void main() { float k = clamp(up, 0.0, 1.0); vec3 c = mix(line.rgb * 0.95, core.rgb * 1.25, k * k * k * mix(smoothstep(0.05, 0.75, bright), 0.3, size.w)) * mood.w; color = vec4(c, 1.0) * bright * clear(); }`,N=`${S}
uniform vec4 ends[4]; uniform vec4 reach; // 每條長到哪裡
out vec2 uv; out float along; flat out vec2 half_; flat out float tip; flat out float pad;
void main() {
  int i = gl_InstanceID / 4, part = gl_InstanceID % 4; vec2 c = vec2(gl_VertexID % 2, gl_VertexID / 2) * 2.0 - 1.0, a = ends[i].xy, b = ends[i].zw, m = i % 2 == 0 ? vec2(b.x, a.y) : vec2(a.x, b.y);
  float w = 0.0042, l1 = length(m - a), l2 = length(b - m), all = max(1e-4, l1 + l2); vec2 p = part == 0 ? a : m, q = part == 0 ? m : b, mid = (p + q) * 0.5, h = abs(q - p) * 0.5 + w; float from = part == 0 ? 0.0 : l1, len = part == 0 ? l1 : l2;
  pad = 0.0; tip = reach[i];
  if (part >= 2) { mid = part == 2 ? a : b; h = vec2(0.017); pad = 1.0; from = part == 2 ? 0.0 : all; len = 0.0; }
  uv = c * h; half_ = h; vec2 at_ = mid + uv; along = pad > 0.5 ? from / all : (from + dot(at_ - p, len > 1e-5 ? (q - p) / len : vec2(0))) / all;
  gl_Position = view * vec4(at_, 0.006 + pad * 0.002, 1.0);
}`,P=`${C}
in vec2 uv; in float along; flat in vec2 half_; flat in float tip; flat in float pad; layout(location = 0) out vec4 color;
void main() {
  if (along > tip) discard;
  float run = fract(along * 0.9 - eye.w * 0.6), spark = exp(-sq((run - 0.5) * 7.0)) * (1.0 - pad);
  color = vec4(mix(warm.rgb, core.rgb, mix(0.45, 0.72, size.w) + 0.5 * spark * (1.0 - size.w)) * (0.8 + 0.9 * spark * (1.0 - size.w)) * mood.w, 1.0) * mood.y;
}`,F=`${S}${w}
layout(location = 0) in vec4 seed; out float show;
void main() {
  float born = seed.w, now = eye.w, age = mod(now - born, LOOP); vec2 g = gone(now - age);
  float depth = walk.x - g.y; vec3 p = vec3(seed.xy, -depth + seed.z);
  show = smoothstep(0.0, 0.5, age) * away(depth) * g.x; gl_Position = view * vec4(p, 1.0);
  gl_PointSize = clamp(size.z * (1.3 + 1.6 * fract(seed.x * 37.0)) * 3.2 / gl_Position.w, 1.0, 9.0); if (show < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`,I=`${C}
in float show; layout(location = 0) out vec4 color;
void main() { float r = length(gl_PointCoord - 0.5) * 2.0, a = smoothstep(1.0, 0.2, r) * show * clear(); color = vec4(mix(line.rgb, core.rgb, 0.35), 1.0) * a * 0.75; }`,L=`#version 300 es
precision highp float; out vec2 uv; void main() { uv = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(uv * 2.0 - 1.0, 0.99999, 1.0); }`,R=`${S}
in vec2 uv; layout(location = 0) out vec4 color; void main() { color = vec4(ground(uv * 2.0 - 1.0), 1.0); }`,z=`#version 300 es
precision highp float; in vec2 uv; uniform sampler2D src; uniform vec2 px; uniform vec4 cut; out vec4 color;
void main() { vec3 c = vec3(0); for (int i = 0; i < 4; i++) { vec2 o = vec2(i & 1, i >> 1) * 2.0 - 1.0; vec3 s = texture(src, uv + o * px).rgb; float m = max(s.r, max(s.g, s.b)); if (!(m < 64.0)) continue; c += s * smoothstep(cut.x, cut.y, m) / (1.0 + m * 0.5); } color = vec4(c * 0.25, 1.0); }`,B=`#version 300 es
precision highp float; in vec2 uv; uniform sampler2D src; uniform vec2 px; out vec4 color;
void main() { vec3 c = texture(src, uv).rgb * 4.0; for (int i = 0; i < 4; i++) c += texture(src, uv + (vec2(i & 1, i >> 1) * 2.0 - 1.0) * px).rgb; color = vec4(c / 8.0, 1.0); }`,V=`#version 300 es
precision highp float; in vec2 uv; uniform sampler2D src; uniform vec2 px; uniform float gain; out vec4 color;
void main() { vec3 c = vec3(0); for (int i = 0; i < 4; i++) { vec2 o = vec2(i & 1, i >> 1) * 2.0 - 1.0; c += texture(src, uv + o * px).rgb * 2.0; c += texture(src, uv + vec2(o.x + o.y, o.y - o.x) * px).rgb; } color = vec4(c / 12.0 * gain, 1.0); }`,H=`${S}
in vec2 uv; uniform sampler2D src; uniform sampler2D soft; uniform vec4 grade; layout(location = 0) out vec4 color;
vec3 srgb(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, 1e-5), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
void main() {
  vec3 c = texture(src, uv).rgb, b = texture(soft, uv).rgb * grade.x;
  c = size.w > 0.5 ? c * exp(-b) : c + b;
  float k = grade.y; vec3 over = max(c - k, 0.0); c = min(c, k) + (1.0 - k) * (1.0 - exp(-over / (1.0 - k)));
  float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
  color = vec4(srgb(c) + n / 255.0, 1.0);
}`,U=240,W=10,G=10,K=class{constructor(e){this.gl=e,this.quick=e.getExtension(`KHR_parallel_shader_compile`);let t=(t,n)=>{let r=e.createProgram(),i=[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]].map(([t,n])=>{let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),e.attachShader(r,i),i});return e.linkProgram(r),{program:r,parts:i,at:{}}};this.kits={sky:t(L,R),beam:t(T,E),face:t(D,O),clash:t(k,A),hoop:t(j,M),wire:t(N,P),dust:t(F,I),bright:t(L,z),down:t(L,B),up:t(L,V),last:t(L,H)},e.flush()}prepare(){let{gl:e}=this,t=Object.entries(this.kits);if(this.quick){for(let[,n]of t)if(!e.getProgramParameter(n.program,this.quick.COMPLETION_STATUS_KHR))return!1}for(let[n,r]of t){if(!e.getProgramParameter(r.program,e.LINK_STATUS))throw Error(`${n}: ${e.getProgramInfoLog(r.program)} ${r.parts.map(t=>e.getShaderInfoLog(t)).join(` `)}`);let t=e.getUniformBlockIndex(r.program,`Frame`);t!==e.INVALID_INDEX&&e.uniformBlockBinding(r.program,t,0)}return!0}use(e){return this.now=this.kits[e],this.gl.useProgram(this.now.program),this}spot(e){return this.now.at[e]??=this.gl.getUniformLocation(this.now.program,e)}load({data:e,wide:t,depth:n}){let{gl:a}=this,o=(e,t,n=a.STATIC_DRAW)=>{let r=a.createBuffer();return a.bindBuffer(e,r),a.bufferData(e,t,n),r},s=(e,t,n,r,i=0)=>{a.enableVertexAttribArray(e),a.vertexAttribPointer(e,t,a.FLOAT,!1,n*4,r*4),a.vertexAttribDivisor(e,i)};this.bare=a.createVertexArray();let c=[],l=[];for(let e=0;e<4;e++)for(let t=0;t<W;t++)for(let n=0;n<G;n++){let r=(e+t/9)*Math.PI/2,i=[[1,1],[-1,1],[-1,-1],[1,-1]][e];c.push(...i,Math.cos(r),Math.sin(r),n/G*Math.PI*2)}for(let e=0;e<40;e++)for(let t=0;t<G;t++){let n=e*G+t,r=e*G+(t+1)%G,i=(e+1)%40*G+t,a=(e+1)%40*G+(t+1)%G;l.push(n,i,r,r,i,a)}this.hoop=a.createVertexArray(),a.bindVertexArray(this.hoop),o(a.ARRAY_BUFFER,new Float32Array(c)),s(0,4,5,0),s(1,1,5,4),o(a.ELEMENT_ARRAY_BUFFER,new Uint16Array(l)),this.hoopCount=l.length;let u=new Float32Array(960),d=7,f=()=>(d=d*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<U;e++){let t=f()*6.2832,n=.35+.85*Math.sqrt(f()),r=e%2;u.set([Math.cos(t)*n,Math.sin(t)*n*.95,(f()-.5)*.4,r*16/2+(f()*2.6-1.1)+(r?0:16)],e*4),u[e*4+3]%=16}this.dust=a.createVertexArray(),a.bindVertexArray(this.dust),o(a.ARRAY_BUFFER,u),s(0,4,4,0),this.clash=a.createVertexArray(),a.bindVertexArray(this.clash),this.boxes=o(a.ARRAY_BUFFER,1280,a.DYNAMIC_DRAW),s(0,4,5,0,1),s(1,1,5,4,1),a.bindVertexArray(null),this.frame=o(a.UNIFORM_BUFFER,368,a.DYNAMIC_DRAW),a.bindBufferBase(a.UNIFORM_BUFFER,0,this.frame),this.table=a.createTexture(),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,this.table),a.texImage2D(a.TEXTURE_2D,0,a.RGBA32F,t,640,0,a.RGBA,a.FLOAT,e);for(let e of[a.TEXTURE_MIN_FILTER,a.TEXTURE_MAG_FILTER])a.texParameteri(a.TEXTURE_2D,e,a.NEAREST);let p=new Float32Array(r.flatMap((e,t)=>[Math.sqrt(e),n[t]])),m=new Int32Array(i);for(let e of[`beam`,`face`])this.use(e),a.uniform2fv(this.spot(`card`),p),a.uniform1iv(this.spot(`role`),m)}size(e,t,{samples:n,bloom:r}){let{gl:i}=this,a=[e,t,n,r].join();if(a===this.key)return;this.key=a,this.drop();let o=n?Math.min(n,Math.max(0,...i.getInternalformatParameter(i.RENDERBUFFER,i.RGBA16F,i.SAMPLES))):0,s=(e,t)=>{let n=i.createTexture();i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,n),i.texStorage2D(i.TEXTURE_2D,1,i.RGBA16F,e,t);for(let e of[i.TEXTURE_MIN_FILTER,i.TEXTURE_MAG_FILTER])i.texParameteri(i.TEXTURE_2D,e,i.LINEAR);for(let e of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T])i.texParameteri(i.TEXTURE_2D,e,i.CLAMP_TO_EDGE);let r=i.createFramebuffer();return i.bindFramebuffer(i.FRAMEBUFFER,r),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,n,0),{t:n,f:r,w:e,h:t}},c=(n,r)=>{let a=i.createRenderbuffer();return i.bindRenderbuffer(i.RENDERBUFFER,a),o?i.renderbufferStorageMultisample(i.RENDERBUFFER,o,n,e,t):i.renderbufferStorage(i.RENDERBUFFER,n,e,t),i.framebufferRenderbuffer(i.FRAMEBUFFER,r,i.RENDERBUFFER,a),a};if(this.full=s(e,t),this.buffers=[],o?(this.main=i.createFramebuffer(),i.bindFramebuffer(i.FRAMEBUFFER,this.main),this.buffers.push(c(i.RGBA16F,i.COLOR_ATTACHMENT0))):this.main=this.full.f,i.bindFramebuffer(i.FRAMEBUFFER,this.main),this.buffers.push(c(i.DEPTH_COMPONENT24,i.DEPTH_ATTACHMENT)),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error(`framebuffer`);this.most=o,this.steps=[];for(let n=0,i=e,a=t;n<r;n++)i=Math.max(2,i>>1),a=Math.max(2,a>>1),this.steps.push(s(i,a))}drop(){let{gl:e}=this;if(this.full){for(let t of[this.full,...this.steps])e.deleteTexture(t.t),e.deleteFramebuffer(t.f);this.buffers.forEach(t=>e.deleteRenderbuffer(t)),this.most&&e.deleteFramebuffer(this.main),this.full=null}}draw(e,t,r){let{gl:i}=this,{w:o,h:s}=this.full,c=(e,...t)=>i[`uniform${t.length}f`](this.spot(e),...t);i.bindBuffer(i.UNIFORM_BUFFER,this.frame),i.bufferSubData(i.UNIFORM_BUFFER,0,e),i.bindFramebuffer(i.FRAMEBUFFER,this.main),i.viewport(0,0,o,s),i.disable(i.BLEND),i.disable(i.CULL_FACE),i.enable(i.DEPTH_TEST),i.depthFunc(i.LEQUAL),i.depthMask(!0),i.clearDepth(1),i.clear(i.DEPTH_BUFFER_BIT),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,this.table),i.bindVertexArray(this.bare),this.use(`face`),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,n),this.use(`beam`),c(`pace`,t.pace),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,2*(t.links+1),n*4),this.use(`sky`),i.drawArrays(i.TRIANGLES,0,3),i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA),i.depthMask(!1),t.dusty&&(this.use(`dust`),i.bindVertexArray(this.dust),i.drawArrays(i.POINTS,0,U)),t.hits&&(this.use(`clash`),i.bindVertexArray(this.clash),i.bindBuffer(i.ARRAY_BUFFER,this.boxes),i.bufferSubData(i.ARRAY_BUFFER,0,t.boxes,0,t.hits*5),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,t.hits)),this.use(`hoop`),i.bindVertexArray(this.hoop),i.enable(i.CULL_FACE),i.cullFace(i.BACK);for(let[e,n,r,a,o,s,l,u]of t.hoops)c(`hoop`,e,n,r,a),c(`hoop2`,o,s,l,u),i.drawElements(i.TRIANGLES,this.hoopCount,i.UNSIGNED_SHORT,0);i.disable(i.CULL_FACE),i.bindVertexArray(this.bare),t.lock>.002&&(this.use(`wire`),i.uniform4fv(this.spot(`ends`),t.ends),c(`reach`,...t.reach),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,a.length*4)),i.disable(i.BLEND),i.disable(i.DEPTH_TEST),this.most&&(i.bindFramebuffer(i.READ_FRAMEBUFFER,this.main),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,this.full.f),i.blitFramebuffer(0,0,o,s,0,0,o,s,i.COLOR_BUFFER_BIT,i.NEAREST),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[i.COLOR_ATTACHMENT0,i.DEPTH_ATTACHMENT]));let l=(e,t)=>{i.bindTexture(i.TEXTURE_2D,e.t),i.bindFramebuffer(i.FRAMEBUFFER,t?t.f:null),i.viewport(0,0,t?t.w:o,t?t.h:s)},u=()=>i.drawArrays(i.TRIANGLES,0,3),{steps:d}=this;l(this.full,d[0]),this.use(`bright`),c(`px`,.5/o,.5/s),c(`cut`,...r.cut,0,0),u(),this.use(`down`);for(let e=1;e<d.length;e++)l(d[e-1],d[e]),c(`px`,.5/d[e-1].w,.5/d[e-1].h),u();i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE),this.use(`up`),c(`gain`,.85);for(let e=d.length-1;e>0;e--)l(d[e],d[e-1]),c(`px`,.5/d[e].w,.5/d[e].h),u();i.disable(i.BLEND),this.use(`last`),i.uniform1i(this.spot(`soft`),1),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,d[0].t),i.activeTexture(i.TEXTURE0),c(`grade`,r.bloom,r.knee,0,0),l(this.full,null),u()}},q=[{dpr:2,samples:4,bloom:6,pace:16},{dpr:1.5,samples:4,bloom:6,pace:14},{dpr:1.25,samples:4,bloom:5,pace:12},{dpr:1,samples:2,bloom:5,pace:10},{dpr:.8,samples:0,bloom:4,pace:8}],J=14.2,te=3.5,ne=7.5,re=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),Y=(e,t,n)=>e+(t-e)*n,X=(e,t,n)=>{let r=re((n-e)/(t-e));return r*r*(3-2*r)},ie=e=>{let t=Math.hypot(...e);return e.map(e=>e/t)},ae=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],oe=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],se=(e,t)=>{let n=new Float32Array(16);for(let r=0;r<4;r++)for(let i=0;i<4;i++)for(let a=0;a<4;a++)n[r*4+i]+=e[a*4+i]*t[r*4+a];return n},ce={dark:{"--c-bg":`#05080F`,"--c-raised":`#121B2C`,"--c-hot":`#FF9077`,"--c-trail":`#BFE0FF`,"--c-core":`#FFFFFF`,"--c-accent":`#8FB4FF`,"--sky-horizon":`#0D3355`,"--sky-halo":`#3E86D8`,"--topic-eda":`#F79EC5`},light:{"--c-bg":`#F1F4F8`,"--c-raised":`#E4EAF2`,"--c-hot":`#B2402A`,"--c-trail":`#3E5F86`,"--c-core":`#0D1524`,"--c-accent":`#2F53A0`,"--sky-horizon":`#C9D8E8`,"--sky-halo":`#8FB2DC`,"--topic-eda":`#953466`}};function le(e){let t=getComputedStyle(e),n=Object.assign(document.createElement(`canvas`),{width:1,height:1}).getContext(`2d`,{willReadFrequently:!0}),r=e.closest(`[data-theme]`)?.dataset.theme===`light`?`light`:`dark`,i=e=>{let i=ce[r][e];return n.fillStyle=i,n.fillStyle=t.getPropertyValue(e).trim()||i,n.fillRect(0,0,1,1),[...n.getImageData(0,0,1,1).data.slice(0,3)].map(e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4})},a=(e,t,n)=>e.map((e,r)=>Y(e,t[r],n)),o=[1,1,1],s=i(`--c-bg`),c=i(`--topic-eda`),l=i(`--c-hot`),u=i(`--c-trail`),d=i(`--sky-halo`),f=i(`--c-core`),p=i(`--c-raised`),m=i(`--sky-horizon`),h=i(`--c-accent`),g=d,_=(e,t,n)=>a(e.map(e=>Math.min(1,e*t)),o,n);return oe(s,[.21,.72,.07])<.18?{light:0,bg:s,haze:[...a(m,d,.06),.5],body:a(p,d,.2),line:c,core:f,warm:l,tint:[[...a(d,c,.35),.1],[...l,.85],[...c,.5],[...a(g,c,.45),.6],[...u,.45],[...a(g,u,.25),.55]],key:.95,glow:1.7,bloom:.5,knee:.5,cut:[.75,1.6]}:{light:1,bg:s,haze:[...a(m,o,.1),.8],body:a(p,o,.5),line:c,core:f,warm:l,tint:[[..._(g,1,.2),.16],[..._(l,1.5,.04),.96],[..._(c,2.3,.2),.8],[..._(a(h,c,.42),2.1,.18),.74],[..._(g,1.1,.12),.72],[..._(h,2.2,.14),.76]],key:.7,glow:1,bloom:0,knee:.97,cut:[5,9]}}function ue(e,t,n){let r=e/t,i=[-9,-8],a=Math.min(.6*e,1.2*t);return r<1?{x:.5,y:.7,w:Math.min(e*1.14,t*1.1),keep:[...i,-.02,.24]}:r<1.76||n===`center`?{x:.525,y:.468,w:Math.min(e,t*1.6)*.91,keep:[...i,8,9]}:n===`left`?{x:.3,y:.49,w:a,keep:[.22,-.06,8,9]}:{x:.718,y:.49,w:a,keep:[-.22,.06,8,9]}}function de(e,t={}){let i=t.at??(matchMedia(`(prefers-reduced-motion: reduce)`).matches?14.2:void 0),o=i!==void 0,s=document.createElement(`canvas`);s.setAttribute(`aria-hidden`,`true`),s.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity 700ms ease`;let c={ready:Promise.resolve(!1),setProgress(){},pause(){},resume(){},dispose(){},seek(){},stats:()=>({})},l=s.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`,preserveDrawingBuffer:o}),u=()=>(s.remove(),l?.getExtension(`WEBGL_lose_context`)?.loseContext(),setTimeout(()=>e.dispatchEvent(new Event(`fx:gone`))),c);if(!l||!(l.getExtension(`EXT_color_buffer_float`)||l.getExtension(`EXT_color_buffer_half_float`)))return u();let d=l.getExtension(`WEBGL_debug_renderer_info`),m=String(l.getParameter(d?d.UNMASKED_RENDERER_WEBGL:l.RENDERER));if(!o&&/swiftshader|llvmpipe|software|basic render/i.test(m))return u();let h;try{h=new K(l)}catch(e){return console.warn(`trinity`,e),u()}getComputedStyle(e).position===`static`&&(e.style.position=`relative`),e.append(s);let g=matchMedia(`(max-width: 47.99rem)`).matches,_=matchMedia(`(pointer: coarse)`).matches,v=t.level??(!o&&(g||_||(navigator.hardwareConcurrency||8)<=4)?1:0),y=v,b=[],S=new Float32Array(92),C=new Float32Array(320),w=new Float32Array(16),T=le(e),E=0,D=0,O=1,k=i??t.from??14.2,A=null,j=0,M=0,N=+!t.fade,P=!t.startPaused,F=!0,I=!document.hidden,L=!1,R=!1,z=0,B=0,V=0,H=0,U=16.7,W=0,G=!1,J=0,ce=0,de=0,et=0,tt,nt=new Promise(e=>tt=e);function rt(){let t=e.getBoundingClientRect();if(E=t.width,D=t.height,!E||!D)return!1;let n=q[v],r=devicePixelRatio||1;O=o?r:Math.min(Math.max(r,1.25),n.dpr,Math.sqrt(26e5/(E*D)));let i=Math.max(2,Math.round(E*O)),a=Math.max(2,Math.round(D*O));return(s.width!==i||s.height!==a)&&(s.width=i,s.height=a),h.size(i,a,n),!0}let it=(e,t,n)=>A.data[(e*A.wide+t)*4+n],at=(e,t)=>{let n=(e%16+16)%16*40,r=Math.floor(n)%640,i=(r+1)%640,a=n-Math.floor(n);return[0,1,2,3].map(e=>Y(it(r,t,e),it(i,t,e),a))},ot=e=>{let t=Math.floor(e/16),r=(e-t*16)*40,i=Math.min(639,Math.floor(r)),a=i+1;return Y(it(i,n,1),a===640?A.length:it(a,n,1),r-Math.floor(r))+t*A.length};function Z(){if(!E||!D||!A)return;let e=T,i=k%8,o=k/16*Math.PI*2,c=q[v],[l]=at(k,n);M=ot(k);let u=X(p[0]-.1,p[0]+.55,i)*(1-X(p[1]-.25,p[1]+.1,i)),d=re((i-f[2]+.1)/1.15),m=-.58-.045*Math.sin(o)-j*.2+J*.05,g=.27+.02*Math.sin(o*2+1)+j*.05-ce*.03,_=5.2-j*.4,y=[0,.03,-.84-j*.12],b=[Math.sin(m)*Math.cos(g),Math.sin(g),Math.cos(m)*Math.cos(g)],x=y.map((e,t)=>e+b[t]*_),O=ie(ae([0,1,0],b)),N=ae(b,O),P=[O[0],N[0],b[0],0,O[1],N[1],b[1],0,O[2],N[2],b[2],0,-oe(O,x),-oe(N,x),-oe(b,x),1],F=ue(E,D,t.focus),I=1/Math.tan(.2),L=F.w/E,R=F.w/1.6/D,z=F.x*2-1,B=1-F.y*2,V=[I/1.6*L,0,0,0,0,I*R,0,0,-z,-B,16.6/-15.4,-1,0,0,19.2/-15.4,0],H=0,U=(...e)=>{S.set(e,H),H+=e.length},W=(e,t=0)=>U(e[0],e[1],e[2],e[3]??t);U(...se(V,P)),U(...x,k),U(s.width,s.height,s.height/D,e.light),U(M,A.length,te*(e.light?1.12:1),40),W(e.bg),W(e.haze),U(z-.02,B,L*.98,R*.76),W(e.body),W(e.line),W(e.core),W(e.warm),e.tint.forEach(e=>W(e)),U(...ie([-.3,.88,.36]),e.key),U(...F.keep),U(l,u,d,e.glow);let G=1-X(.02,.22,l),K=G>0||u>.002?Array.from({length:n},(e,t)=>at(k,t)):[],Y=0;if(G>0){let e=K.map((e,t)=>{let[n,i]=ee(r[t],e[2]);return[e[0]-n/2,e[1]-i/2,e[0]+n/2,e[1]+i/2]});for(let t=0;t<n;t++)for(let n=0;n<t;n++){let r=e[t],i=e[n],a=Math.max(r[0],i[0]),o=Math.min(r[2],i[2]),s=Math.max(r[1],i[1]),c=Math.min(r[3],i[3]);o-a>.004&&c-s>.004&&Y<64&&C.set([(a+o)/2,(s+c)/2,(o-a)/2,(c-s)/2,G*X(.004,.02,Math.min(o-a,c-s))],Y++*5)}}let le=[];for(let t=0;t<2;t++)for(let n of f){let r=n+t*16/2,i=(k-r+.9+16)%16-.9;if(i>11)continue;let a=X(-.9,0,i),o=i<0?.02:ot(k-i)-M,s=Math.exp(-Math.max(0,i)*2.2),c=1+.32*(1-a)**2,l=Math.max(0,-o)/te,u=Math.exp(-l*l*(.8+.2*l)*2.6),d=e.light?.82:.5,f=a**2*u*(d+(1-d)*s);f>.01&&le.push([0,0,.585*c,.585*c,o,.0075+.004*s,f,.075*c])}u>.002&&a.forEach(([e,t],n)=>w.set([K[e][0],K[e][1],K[t][0],K[t][1]],n*4)),h.draw(S,{pace:c.pace,links:Math.ceil(ne*c.pace),dusty:!0,hits:Y,boxes:C,hoops:le,lock:u,ends:w,reach:a.map((e,t)=>re((i-p[0]-.1-t*.12)/.6)*1.01)},e)}function st(e){if(z=0,!L){try{if(!R){if(!h.prepare()){z=requestAnimationFrame(st);return}if(A||(A=x(),h.load(A)),!rt()||(Z(),R=!0,s.style.opacity=String(N),tt(!0),B=e,o||t.startPaused&&!P))return}let n=Math.min(e-B,100);B=e,k=(k+n/1e3)%16;let r=1-Math.exp(-n/300);J+=(de-J)*r,ce+=(et-ce)*r,Z(),ct(n)}catch(e){Q(e);return}P&&F&&I&&!o&&(z=requestAnimationFrame(st))}}function ct(e){if(U+=(e-U)*.05,!(++V<40)){if((H=U>(G?60:22)?H+1:Math.max(0,H-2))>=45){if(G)return Q();v===y&&(W=U),v<q.length-1?(b[v]=(b[v]??0)+1,lt(U>60?q.length-1:v+1)):U>60?Q():U>W*.9?(G=!0,lt(y)):H=0}else V>900&&U<17.4&&v>y&&(b[v-1]??0)<2&&lt(v-1)}}function lt(e){v=e,H=V=0,U=16.7,rt()}function Q(t){L||(t&&console.warn(`trinity`,t),L=!0,tt(!1),e.dispatchEvent(new Event(`fx:gone`)))}let ut=()=>t.startPaused&&!R,$=()=>{z||L||!F&&!ut()||!I||!P&&R||(B=performance.now(),z=requestAnimationFrame(st))},dt=()=>{if(!L){if(!R)return $();try{rt()&&Z()}catch(e){Q(e)}}},en=new MutationObserver(()=>{T=le(e),dt()});for(let t=e;t;t=t.parentElement)(t===e||t===document.documentElement||t.dataset.theme)&&en.observe(t,{attributes:!0,attributeFilter:[`data-theme`,`class`,`style`]});let tn=new ResizeObserver(dt);tn.observe(e);let nn=new IntersectionObserver(e=>{(F=e[e.length-1].isIntersecting)||ut()?$():(cancelAnimationFrame(z),z=0)});nn.observe(e),s.addEventListener(`webglcontextlost`,()=>{cancelAnimationFrame(z),z=0,setTimeout(Q)});let rn=()=>{I=!document.hidden,$()};document.addEventListener(`visibilitychange`,rn);let an=e=>{e.pointerType===`mouse`&&(de=e.clientX/innerWidth*2-1,et=e.clientY/innerHeight*2-1)};return o||addEventListener(`pointermove`,an,{passive:!0}),$(),{ready:nt,setProgress(e){t.fade?(N=X(0,1,e),R&&(s.style.opacity=String(N))):(j=X(0,1,e),R&&!L&&!z&&Z())},pause(){P=!1,R&&(cancelAnimationFrame(z),z=0)},resume(){P=!0,$()},seek(e){k=(e%16+16)%16,R&&!L&&Z()},stats:()=>({fps:Math.round(1e3/U),解析度:`${s.width}x${s.height}`,等級:v,秒:+k.toFixed(2)}),dispose(){L=!0,cancelAnimationFrame(z),tt(!1),en.disconnect(),tn.disconnect(),nn.disconnect(),document.removeEventListener(`visibilitychange`,rn),removeEventListener(`pointermove`,an),s.remove(),l.getExtension(`WEBGL_lose_context`)?.loseContext()}}}export{J as POSTER,de as default,de as mount};