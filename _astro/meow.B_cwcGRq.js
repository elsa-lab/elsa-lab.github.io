var e=`#version 300 es
precision highp float; precision highp int;
const int M = 26, B = 40, R = 11;
uniform mat4 uVP; uniform vec3 uEye; uniform vec2 uPx; uniform vec3 uLens; // 對焦距離、光圈、每單位像素
uniform vec4 uG[8]; // 好地方：x、z、權重的對數、腳有多粗
uniform vec4 uH[8]; // 丘有多高、多珊瑚色、亮度
uniform int uK; uniform float uS0, uT, uSpark; uniform vec2 uSway; uniform float uTwist; uniform vec4 uDim; // 頭高、圓頂、腳踝、散開
uniform vec3 uCool, uTone, uHot, uCore; uniform vec4 uWave; // 回傳的光：往上的位置與強度、往下的位置與強度
float ease(float s) { s = pow(s, .8); return s * s * (3. - 2. * s); }
float hash(float n) { return fract(sin(n * 12.9898 + 4.1414) * 43758.5453); }
float spread(float t, float s1) { float a = (1. - t) * uS0; return sqrt(a * a + t * t * s1 * s1); }
// 機率流走一步（時刻 a 到 b）。每一個好地方各有一條封閉解的路，用「現在比較像要去誰那裡」加權
vec2 flow(vec2 x, float a, float b, out vec2 mu, out vec2 hill) {
  vec2 terms[8]; float top = -1e9;
  for (int k = 0; k < uK; k++) { float s = spread(a, uG[k].w); vec2 d = x - a * uG[k].xy; float e = uG[k].z - 2. * log(s) - dot(d, d) / (2. * s * s); terms[k] = vec2(e, s); top = max(top, e); }
  vec2 sum = vec2(0.); mu = vec2(0.); hill = vec2(0.); float all = 0.;
  for (int k = 0; k < uK; k++) { float r = exp(terms[k].x - top), q = spread(b, uG[k].w); sum += r * (b * uG[k].xy + (q / terms[k].y) * (x - a * uG[k].xy)); mu += r * uG[k].xy; hill += r * uH[k].xy; all += r; }
  mu /= all; hill /= all; return sum / all;
}
// 絲上的一點放在哪裡。s 從頭 0 到腳踝 1；q 從腳踝 0 到丘腳 1
vec3 place(float s, float q, vec2 z, vec2 x, vec2 mu, float high) {
  float t = ease(s);
  vec2 c = q > 0. ? mu + (x - mu) * (1. + uDim.w * pow(q, 1.7)) : x;
  float hill = high * exp(-dot(c - mu, c - mu) / .125);
  float y = (uDim.x - uDim.z) * (1. - s) + uDim.y * sqrt(max(0., 1. - dot(z, z) * .172)) * (1. - t) * (1. - t) + uDim.z * pow(1. - q, 2.1) + hill * smoothstep(.55, 1., s);
  return vec3(c.x + uSway.x * (1. - t), y, c.y + uSway.y * (1. - t));
}
vec2 seed(float i, float n) { float u = (i + .5) / n, a = i * 2.39996323 + uTwist; return sqrt(-2. * log(1. - u * .945)) * vec2(cos(a), sin(a)); }
// 從頭的冷色到腳的主題色，中間經過暖白，不會變灰
vec3 warm(float s) { float k = smoothstep(.1, .4, s); return mix(mix(uCool, uTone, k), uCore, 3.4 * k * (1. - k) * uSpark); }
vec2 screen(vec4 c) { return c.xy / c.w * uPx * .5; }
// 失焦：離對焦面愈遠，線愈寬愈淡
float blur(float depth) { return abs(1. - uLens.x / depth) * uLens.y; }
`,t=`
out float vD; out vec3 vC;
void ribbon(vec3 a, vec3 p, vec3 b, float side, float w, float soft, vec3 color) {
  vec4 ca = uVP * vec4(a, 1.), c = uVP * vec4(p, 1.), cb = uVP * vec4(b, 1.);
  vec2 d = screen(cb) - screen(ca); float l = length(d); vec2 n = l > 1e-4 ? vec2(-d.y, d.x) / l : vec2(1., 0.);
  float fat = w * uLens.z / c.w, wide = max(fat, .5) + blur(c.w) + soft;
  c.xy += n * side * wide * 2.2 / uPx * 2. * c.w;
  gl_Position = c; vD = side; vC = color * (fat / wide);
}
// 絲的光澤（髮絲那種各向異性的反光）
float sheen(vec3 a, vec3 p, vec3 b) {
  vec3 t = normalize(b - a + vec3(0., 1e-5, 0.)), l = normalize(vec3(-.55, .5, .67)), v = normalize(uEye - p); float tl = dot(t, l), tv = dot(t, v), sl = sqrt(max(0., 1. - tl * tl));
  return .3 + .5 * sl + 1.1 * pow(max(0., sl * sqrt(max(0., 1. - tv * tv)) - tl * tv), 16.);
}
`,n=Array.from({length:14},(e,t)=>t),r=n.map(e=>`v${e}`),i=e+`
uniform float uN; flat out vec4 ${r.join(`, `)};
void main() {
  vec2 z = seed(float(gl_VertexID), uN), x = z * uS0, mu = vec2(0.), hill = vec2(0.), n[28];
  for (int j = 0; j < M; j++) { float a = float(j) / float(M), h = .5 / float(M); x = flow(x, ease(a), ease(a + h), mu, hill); x = flow(x, ease(a + h), ease(a + 2. * h), mu, hill); n[j] = x; }
  n[26] = mu; n[27] = hill; ${n.map(e=>`v${e} = vec4(n[${e*2}], n[${e*2+1}]);`).join(` `)}
  gl_Position = vec4(0., 0., 0., 1.); gl_PointSize = 1.;
}`,a=`#version 300 es
precision mediump float; out vec4 o; void main() { o = vec4(0.); }`,o=e+t+`
${n.map(e=>`layout(location = ${e}) in vec4 n${e};`).join(` `)}
uniform float uN, uGain, uWidth; vec4 N[14]; vec2 z0, mu, hill, here;
vec2 node(int j) { if (j <= 0) return z0 * uS0; j = min(j, M) - 1; vec4 v = N[j >> 1]; return (j & 1) == 0 ? v.xy : v.zw; }
vec3 at(int j) { // 畫的第 j 段
  float s = clamp(float(j) / float(B), 0., 1.), q = clamp(float(j - B) / float(R), 0., 1.), f = s * float(M); int i = min(int(f), M - 1); float u = f - float(i);
  vec2 a = node(i - 1), b = node(i), c = node(i + 1), d = node(i + 2), x = .5 * (2. * b + (c - a) * u + (2. * a - 5. * b + 4. * c - d) * u * u + (3. * b - a - 3. * c + d) * u * u * u);
  here = x; return place(s, q, z0, x, mu, hill.x);
}
void main() {
  N = vec4[14](${n.map(e=>`n${e}`).join(`, `)}); mu = N[13].xy; hill = N[13].zw;
  float i = float(gl_InstanceID), side = float(gl_VertexID & 1) * 2. - 1.; int j = gl_VertexID >> 1; z0 = seed(i, uN); vec2 z = z0;
  float s = min(float(j) / float(B), 1.), q = clamp(float(j - B) / float(R), 0., 1.); vec3 a = at(j - 1), b = at(j + 1), p = at(j);
  float h1 = hash(i), h2 = hash(i + 71.3);
  vec3 c = warm(s); c = mix(c, uHot, hill.y * smoothstep(.3, .8, s));
  // 有的絲亮、多數暗；外圈比裡面亮，迎光面比背光面亮，疊起來才看得出是立體的
  // 身體照整體受光，每隻腳照自己受光
  float leg = smoothstep(.4, .75, s), rad = mix(length(z), 1.1, leg); vec2 out2 = mix(z, (here - mu) * 14., leg); vec3 nor = normalize(vec3(out2.x, .35, out2.y) + 1e-4); float face = .5 + .5 * dot(nor, normalize(vec3(-.72, .3, .62))), lit = .3 + 1.15 * face * face * face + .5 * pow(max(0., dot(nor, normalize(vec3(.95, .1, -.35)))), 3.);
  float g = uGain * sheen(a, p, b) * (.1 + 3.4 * pow(h1, 6.)) * mix(.45, 1.35, smoothstep(.2, 1.9, rad)) * mix(1., lit, smoothstep(0., .9, rad));
  g *= mix(1., 1.5, smoothstep(.1, .5, s)) * mix(1., .42, smoothstep(.6, 1., s)) * mix(1., 3.2, smoothstep(0., .5, q)) * pow(1. - q, 1.15) * (.3 + .7 * smoothstep(0., .1, s));
  // 往下掉的光：一顆一顆被抽出來的動作
  float go = fract(h2 + uT * (h1 < .5 ? 3. : 4.)) * 1.5 - .15, spot = s + q * .3; g *= 1. + (hash(i + 9.7) < .3 ? 4. * exp(-pow((spot - go) / .028, 2.)) : 0.);
  // 回傳：從珊瑚色那隻腳往上爬到頭，再整個身體一起往下
  float up = uWave.y * exp(-pow((s - uWave.x) / .11, 2.)) * mix(hill.y, 1., smoothstep(.45, .0, s) * .75), down = uWave.w * exp(-pow((s - uWave.z) / .13, 2.));
  g *= 1. + 3. * up + 1.5 * down; c = mix(c, uHot, clamp(up * 1.2, 0., 1.));
  float w = (uVP * vec4(p, 1.)).w; ribbon(a, p, b, side, uWidth, 0., c * g * mix(1.35, .5, smoothstep(uLens.x - .8, uLens.x + .8, w)));
}`,s=e+t+`
layout(location = 0) in vec4 aA; layout(location = 1) in vec4 aB; // 丘：x z 半徑 亮度｜高 珊瑚 －－；身體：－－ 半徑 亮度｜第幾步 0 1 －
uniform float uSeg, uWidth;
void main() {
  float side = float(gl_VertexID & 1) * 2. - 1.; float v = float(gl_VertexID >> 1), d = 6.2831853 / uSeg; vec3 p[3]; float hot = aB.y;
  if (aB.z < .5) for (int k = 0; k < 3; k++) { float a = (v + float(k) - 1.) * d; p[k] = vec3(aA.x + aA.z * cos(a), aB.x * exp(-aA.z * aA.z / .125), aA.y + aA.z * sin(a)); }
  else for (int k = 0; k < 3; k++) { float a = (v + float(k) - 1.) * d; vec2 z = aA.z * vec2(cos(a), sin(a)), x = z * uS0, mu, hill; for (int i = 0; i < 16; i++) x = flow(x, ease(aB.x * float(i) / 16.), ease(aB.x * float(i + 1) / 16.), mu, hill); p[k] = place(aB.x, 0., z, x, mu, hill.x); }
  vec3 c = aB.z < .5 ? mix(uTone, uHot, hot) : warm(aB.x);
  ribbon(p[0], p[1], p[2], side, uWidth, 0., c * aA.w);
}`,c=`#version 300 es
precision mediump float; in float vD; in vec3 vC; out vec4 o;
void main() { o = vec4(vC * exp(-vD * vD * 4.2), 1.); }`,l=e+`
uniform int uMode; uniform float uN, uGain, uWalk; uniform vec4 uField; // 走一圈多長、多寬、行走方向 cos sin
out vec3 vC;
void main() {
  float i = float(gl_VertexID), h1 = hash(i), h2 = hash(i + 31.7), h3 = hash(i + 77.1); vec3 p, c = uCool; float g = uGain, w = 1.;
  if (uMode == 0) { vec2 z = seed(i, uN); p = place(0., 0., z, z * uS0, vec2(0.), 0.); c = mix(uCool, uCore, .35); float tw = .5 + .5 * sin(6.2831853 * (h1 + uT * floor(3. + h2 * 6.))); g *= .35 + 1.1 * tw * tw; w = .55 + .75 * h3; }
  else if (uMode == 1) {
    vec2 z = seed(floor(h1 * 900.), 900.) * .9, x = z * uS0, mu = vec2(0.), hill = vec2(0.); float f = fract(h2 + uT * floor(3. + h3 * 2.)) * 1.1, s1 = min(f, 1.);
    for (int k = 0; k < 40; k++) x = flow(x, ease(s1 * float(k) / 40.), ease(s1 * float(k + 1) / 40.), mu, hill);
    p = place(s1, max(0., f - 1.) * 3., z, x, mu, hill.x); c = mix(mix(uCool, mix(uTone, uHot, hill.y), smoothstep(.08, .34, f)), uCore, uSpark); g *= smoothstep(0., .06, f) * (1. - smoothstep(1., 1.1, f)); w = .35 + 1.1 * h3 * h3;
  } else if (uMode == 2) { float u = fract(h1 - uWalk) - .5; vec2 q = vec2(u * uField.x, (h2 - .5) * uField.y); p = vec3(q.x * uField.z - q.y * uField.w, 0., q.x * uField.w + q.y * uField.z); g *= (.3 + h3) * exp(-dot(p.xz, p.xz) * .22) * smoothstep(.5, .4, abs(u)); w = .5 + .5 * h3; }
  else { float u = fract(h1 - uWalk * 2. * (h3 > .5 ? 1. : 0.) - (h3 > .5 ? 0. : uWalk)) - .5; vec2 q = vec2(u * uField.x, (h2 - .5) * uField.y); p = vec3(q.x * uField.z - q.y * uField.w, .1 + 2.7 * h3, q.x * uField.w + q.y * uField.z); g *= .5 * smoothstep(.5, .36, abs(u)) * (.55 + .45 * sin(6.2831853 * (h2 + uT * 2.))); w = .5 + .7 * h2; }
  vec4 q = uVP * vec4(p, 1.); float fat = w * uLens.z / q.w * .0072, wide = max(fat, .55) + blur(q.w); gl_Position = q; gl_PointSize = wide * 4.6; vC = c * g * (fat * fat) / (wide * wide);
}`,u=`#version 300 es
precision mediump float; in vec3 vC; out vec4 o;
void main() { vec2 d = gl_PointCoord * 2. - 1.; float r = dot(d, d); if (r > 1.) discard; o = vec4(vC * exp(-r * 5.), 1.); }`,d=`#version 300 es
out vec2 vUv; void main() { vec2 p = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.); vUv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`,f=`#version 300 es
precision highp float; in vec2 vUv; uniform sampler2D uTex; uniform vec2 uDir; uniform float uFirst; out vec4 o;
vec3 at(vec2 p) { vec3 c = texture(uTex, p).rgb; return uFirst > .5 ? c * c / (c + .7) : c; }
void main() { vec3 c = at(vUv) * .2270270; c += (at(vUv + uDir * 1.3846154) + at(vUv - uDir * 1.3846154)) * .3162162; c += (at(vUv + uDir * 3.2307692) + at(vUv - uDir * 3.2307692)) * .0702703; o = vec4(c, 1.); }`,p=`#version 300 es
precision highp float; in vec2 vUv; out vec4 o;
uniform sampler2D uTex, uB1, uB2; uniform vec3 uEye, uRight, uUp, uFwd, uBg, uHalo, uTone, uHot, uCool; uniform vec4 uG[8], uH[8], uTan, uMask, uEdge; uniform int uK; uniform float uLight, uShow, uSeed; uniform vec2 uGlow; uniform vec3 uAura;
float n2(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233)) + uSeed) * 43758.5453); }
void main() {
  float k = clamp((vUv.x - uMask.x) / (uMask.y - uMask.x), 0., 1.), m = k * k * (3. - 2. * k) * (uMask.w > uMask.z ? smoothstep(uMask.z, uMask.w, 1. - vUv.y) : 1.);
  m *= smoothstep(0., uEdge.x, vUv.x) * smoothstep(0., uEdge.y, 1. - vUv.x) * smoothstep(0., uEdge.z, vUv.y) * smoothstep(0., uEdge.w, 1. - vUv.y) * uShow;
  float grain = (n2(gl_FragCoord.xy) + n2(gl_FragCoord.yx + 7.) - 1.) / 255.;
  if (m == 0.) {
    vec3 bg = uLight > .5 ? uBg : 1. - (1. - uBg);
    o = vec4(bg + grain, 1.); return;
  }
  vec3 l = texture(uTex, vUv).rgb + texture(uB1, vUv).rgb * uGlow.x + texture(uB2, vUv).rgb * uGlow.y;
  vec2 n = vUv * 2. - 1.; vec3 d = normalize(uFwd + uRight * (n.x - uTan.z) * uTan.x + uUp * (n.y - uTan.w) * uTan.y);
  if (d.y < 0.) { // 落地的光把地面照亮
    vec2 p = (uEye - d * uEye.y / d.y).xz; vec3 pool = uCool * .05 * exp(-dot(p, p) * .16);
    for (int k = 0; k < uK; k++) { vec2 q = p - uG[k].xy; float r = dot(q, q); pool += mix(uTone, uHot, uH[k].y) * uH[k].z * (.34 * exp(-r * 5.) + .1 * exp(-r * .9)); }
    l += pool * (1. - exp(d.y * 14.));
  }
  vec2 h = (n - uTan.zw - vec2(0., uAura.z)) * uAura.xy; float halo = exp(-dot(h, h) * 1.5) * .85 + exp(-dot(h, h) * 5.) * .35; // 背後的光自己淡到零，框的邊看不出來
  // 疊得再多也不爆：先看最強的那一色，壓到上限裡，顏色不變
  float big = max(l.r, max(l.g, l.b)) + 1e-5; vec3 c;
  if (uLight > .5) c = mix(uBg, uHalo, halo * m * .5) * (1. - l / big * (1. - exp(-big * m)) * (.96 + .04 * smoothstep(1., 4., big)));
  else { float v = 1. - exp(-big * m); c = mix(l / big, vec3(1.), .42 * smoothstep(1.6, 8., big)) * v; c = 1. - (1. - uBg - (uHalo - uBg) * halo * m * .62) * (1. - c); }
  o = vec4(c + grain, 1.);
}`,m=7.35,h=16,g=5.76,_=1.5,v=[[.1,-.78,.9],[.66,.5,1],[1.2,-.28,.7],[1.72,.92,.85],[2.2,-.88,1],[2.88,.26,1,1],[3.42,-.62,.85],[3.98,.86,1],[4.5,-.12,.72],[5.02,-.98,.9],[5.3,.68,.9]],ee=v.find(e=>e[3]),y=.5,b=[{n:2600,dpr:2,spark:170},{n:1900,dpr:1.5,spark:130},{n:1200,dpr:1.25,spark:90},{n:760,dpr:1,spark:60}],x=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),S=(e,t,n)=>e+(t-e)*n,te=(e,t,n)=>{let r=x((n-e)/(t-e));return r*r*(3-2*r)},C=(e,t)=>(e%t+t)%t,ne=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],re=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],ie=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],ae=e=>{let t=Math.hypot(...e);return e.map(e=>e/t)};function oe(e){let t=document.createElement(`i`);t.style.cssText=`position:absolute;visibility:hidden;pointer-events:none`,e.append(t);let n=document.createElement(`canvas`);n.width=n.height=1;let r=n.getContext(`2d`,{willReadFrequently:!0});return{read(e,n){return t.style.color=``,t.style.color=`var(${e}, ${n})`,r.fillStyle=`#000`,r.fillStyle=getComputedStyle(t).color,r.fillRect(0,0,1,1),[...r.getImageData(0,0,1,1).data].slice(0,3).map(e=>e/255)},done:()=>t.remove()}}function w(e,t={}){let n=document.createElement(`canvas`);n.setAttribute(`aria-hidden`,`true`),n.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;pointer-events:none`+(t.intro===!1?``:`;transition:opacity .7s ease`),getComputedStyle(e).position===`static`&&(e.style.position=`relative`),e.append(n);let w,se=new Promise(e=>{w=e}),T=matchMedia(`(pointer: coarse)`).matches||Math.min(innerWidth,innerHeight)<500,ce=matchMedia(`(prefers-reduced-motion: reduce)`),E=!1,D=!1,O=ce.matches,le=!0,k=0,A=O?m*(t.loop??h)/h:t.start??3.6*(t.loop??h)/h,j=0,M=0,N=0,P=t.quality??(T?2:0),F=1,I=1,L=1,R=[],ue=0,z,de=0,B,V=t.loop??h,H={x:0,y:0,tx:0,ty:0},et=n=>{w(!1),t.onState?.(`gone`,n),e.dispatchEvent(new CustomEvent(`fx:gone`,{detail:n}))},U=e=>{E||(et(e),sr())},tt=e=>(queueMicrotask(()=>{E||et(e)}),n.remove(),{ready:se,setProgress(){},pause(){},resume(){},dispose(){E=!0,w(!1)},stats:()=>null,renderAt(){}}),W=n.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!!t.preserve});if(!W)return tt(`no-webgl2`);let nt=W.getExtension(`WEBGL_debug_renderer_info`),rt=String(W.getParameter(nt?nt.UNMASKED_RENDERER_WEBGL:W.RENDERER));if(/swiftshader|llvmpipe|software|basic render/i.test(rt)&&!t.force)return tt(`software`);if(!(W.getExtension(`EXT_color_buffer_float`)||W.getExtension(`EXT_color_buffer_half_float`)))return tt(`no-hdr`);W.getExtension(`KHR_parallel_shader_compile`);let it=(e,t)=>{let n=W.createShader(e);return W.shaderSource(n,t),W.compileShader(n),n},G=(e,t,n)=>{let r=W.createProgram(),i=it(W.VERTEX_SHADER,e),a=it(W.FRAGMENT_SHADER,t);return W.attachShader(r,i),W.attachShader(r,a),n&&W.transformFeedbackVaryings(r,n,W.INTERLEAVED_ATTRIBS),W.linkProgram(r),{p:r,a:i,b:a,u:null}},K={trace:G(i,a,r),strand:G(o,c),ring:G(s,c),point:G(l,u),blur:G(d,f),final:G(d,p)};W.flush();let at=()=>{for(let[e,t]of Object.entries(K)){if(t.u)continue;if(!W.getProgramParameter(t.p,W.LINK_STATUS))return console.warn(e,W.getShaderInfoLog(t.a),W.getShaderInfoLog(t.b),W.getProgramInfoLog(t.p)),!1;t.u={};let n=W.getProgramParameter(t.p,W.ACTIVE_UNIFORMS);for(let e=0;e<n;e++){let{name:n}=W.getActiveUniform(t.p,e);t.u[n.replace(`[0]`,``)]=W.getUniformLocation(t.p,n)}}return!0},q=W.createVertexArray(),ot=W.createVertexArray(),st=W.createBuffer(),ct=new Float32Array(1600);W.bindVertexArray(ot),W.bindBuffer(W.ARRAY_BUFFER,st),W.bufferData(W.ARRAY_BUFFER,ct.byteLength,W.DYNAMIC_DRAW);for(let e of[0,1])W.enableVertexAttribArray(e),W.vertexAttribPointer(e,4,W.FLOAT,!1,32,e*16),W.vertexAttribDivisor(e,1);let lt=W.createVertexArray(),ut=W.createBuffer(),dt=W.createTransformFeedback();W.bindVertexArray(lt),W.bindBuffer(W.ARRAY_BUFFER,ut),W.bufferData(W.ARRAY_BUFFER,b[0].n*224,W.DYNAMIC_COPY);for(let e=0;e<14;e++)W.enableVertexAttribArray(e),W.vertexAttribPointer(e,4,W.FLOAT,!1,224,e*16),W.vertexAttribDivisor(e,1);W.bindVertexArray(null),W.bindBuffer(W.ARRAY_BUFFER,null);let J=()=>({t:W.createTexture(),f:W.createFramebuffer(),w:0,h:0}),Y={main:J(),a:J(),b:J(),c:J(),d:J()},X=(e,t,n)=>{if(t=Math.max(1,t|0),n=Math.max(1,n|0),e.w!==t||e.h!==n){e.w=t,e.h=n,W.bindTexture(W.TEXTURE_2D,e.t),W.texImage2D(W.TEXTURE_2D,0,W.RGBA16F,t,n,0,W.RGBA,W.HALF_FLOAT,null);for(let[e,t]of[[W.TEXTURE_MIN_FILTER,W.LINEAR],[W.TEXTURE_MAG_FILTER,W.LINEAR],[W.TEXTURE_WRAP_S,W.CLAMP_TO_EDGE],[W.TEXTURE_WRAP_T,W.CLAMP_TO_EDGE]])W.texParameteri(W.TEXTURE_2D,e,t);W.bindFramebuffer(W.FRAMEBUFFER,e.f),W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,e.t,0)}},en=()=>t.theme??e.closest(`[data-theme]`)?.dataset.theme??`dark`;function tn(){let t=oe(e),n=en()===`light`,r=t.read(`--c-bg`,n?`#F1F4F8`:`#05080F`),i=t.read(`--topic-drl`,n?`#8C5806`:`#F5BE68`),a=t.read(`--c-hot`,n?`#B2402A`:`#FF9077`),o=t.read(`--c-trail`,n?`#3E5F86`:`#BFE0FF`),s=t.read(`--c-core`,n?`#0D1524`:`#FFFFFF`),c=t.read(`--sky-horizon`,n?`#C9D8E8`:`#0D3355`);t.done();let l=e=>e.map((e,t)=>x(1-e/Math.max(r[t],.02),0,.98)),u=e=>e.map(e=>e**1.7);z=n?{light:n,bg:r,halo:c,tone:l(i),hot:l(a),cool:l(o),core:l(s)}:{light:n,bg:r,halo:c,tone:u(i),hot:u(a),cool:u(o).map((e,t)=>e*[.62,.86,1.1][t]),core:u(s)}}function nn(){let r=e.getBoundingClientRect(),i=T?Math.min(1.5,b[P].dpr+.25):b[P].dpr;L=t.dpr??Math.min(devicePixelRatio||1,i);let a=Math.max(1,Math.round(r.width*L)),o=Math.max(1,Math.round(r.height*L));(a!==F||o!==I)&&(F=n.width=a,I=n.height=o),X(Y.main,F,I),X(Y.a,F/4,I/4),X(Y.b,F/4,I/4),X(Y.c,F/16,I/16),X(Y.d,F/16,I/16)}function rn(e){let n=F/I,r=n<1,i=n>1.75||F/L>innerWidth*.97;B=r||!i||t.focus===`center`?`center`:t.focus===`left`?`left`:`right`;let a=B===`center`?n:n*.62,o=Math.max(4,(r?4.45:4.2)/a)*S(1,r?.95:.86,N),s=.32+N*.5+H.x*.09+Math.sin(e/V*6.2831853)*.05,c=S(.27,.2,N)+H.y*.05,l=.42,u=o/2/Math.tan(l/2),d=[0,1.16,0],f=[d[0]+u*Math.sin(s)*Math.cos(c),d[1]+u*Math.sin(c),d[2]+u*Math.cos(s)*Math.cos(c)],p=ae(ne(d,f)),m=ae(re(p,[0,1,0])),h=re(m,p),g=Math.tan(l/2),_=g*n,v=B===`right`?.37:B===`left`?-.37:0,ee=r?-.34-N*.05:-.05,y=[[...m,-ie(m,f)],[...h,-ie(h,f)],[-p[0],-p[1],-p[2],ie(p,f)]],b=[[1/_,0,-v,0],[0,1/g,-ee,0],[0,0,-60.5/59.5,-60/59.5],[0,0,-1,0]],x=new Float32Array(16);for(let e=0;e<4;e++)for(let t=0;t<4;t++)x[t*4+e]=b[e][0]*y[0][t]+b[e][1]*y[1][t]+b[e][2]*y[2][t]+(t===3?b[e][3]:0);return{m:x,eye:f,r:m,u:h,f:p,tx:_,ty:g,sx:v,sy:ee,D:u,unit:I/2/g,side:B,tall:r}}let Z=[Math.cos(y),Math.sin(y)],an=ee[0]/g*h;function on(e){let t=e/V*g,n=C(e/V*h-an+h/2,h)-h/2+2.5,r=x(n/1.25,0,1.2),i=(n-1.2)/1.7,a=te(1.1,2.7,n),o=v.map(([e,n,r,i=0])=>{let o=C(e-t+g/2,g)-g/2,s=o*Z[0]-n*Z[1],c=o*Z[1]+n*Z[0],l=Math.hypot(o*1.02,n*.92),u=1-te(_*.55,_,l);return{x:s,z:c,hot:i,x0:C(e*1.618,1),weight:r*u*(i?S(.28,2,a):1),fade:te(g/2,g/2-.7,Math.abs(o))}}),s=o.reduce((e,t)=>e+t.weight,0);for(let e of o)e.share=e.weight/s,e.high=.09+.62*e.share;return{all:o,on:o.filter(e=>e.share>1e-4).sort((e,t)=>t.share-e.share).slice(0,8),walk:t/g,wave:[S(1.12,-.1,r),n>0&&n<1.6?Math.sin(Math.PI*x(n/1.6))**.6:0,S(-.15,1.2,i),i>0&&i<1?Math.sin(Math.PI*i):0]}}let sn=new Float32Array(32),cn=new Float32Array(32);function Q(e,t=1){nn();let n=rn(e),r=on(e),i=b[P],a=e/V*6.2831853,o=[.07*Math.sin(a*3+.6)+.1,.06*Math.sin(a*2)];r.on.forEach((e,t)=>{sn.set([e.x,e.z,Math.log(e.share),.034+.075*Math.sqrt(e.share)],t*4),cn.set([e.high,e.hot,Math.sqrt(e.share)*1.25,0],t*4)});let s=t=>{let{p:i,u:s}=K[t];return W.useProgram(i),W.uniformMatrix4fv(s.uVP,!1,n.m),W.uniform3fv(s.uEye,n.eye),W.uniform2f(s.uPx,F,I),W.uniform3f(s.uLens,n.D,11*L*(I/L/720),n.unit),W.uniform4fv(s.uG,sn),W.uniform4fv(s.uH,cn),W.uniform1i(s.uK,r.on.length),W.uniform1f(s.uS0,.44),W.uniform1f(s.uT,e/V),W.uniform1f(s.uSpark,z.light?.08:.55),W.uniform2fv(s.uSway,o),W.uniform1f(s.uTwist,.22*Math.sin(a)+.05*Math.sin(a*3)),W.uniform4f(s.uDim,2.2+.03*Math.sin(a*4),.62,.3,5.6),W.uniform3fv(s.uCool,z.cool),W.uniform3fv(s.uTone,z.tone),W.uniform3fv(s.uHot,z.hot),W.uniform3fv(s.uCore,z.core),W.uniform4fv(s.uWave,r.wave),s};{let e=s(`trace`);W.uniform1f(e.uN,i.n),W.bindVertexArray(q),W.enable(W.RASTERIZER_DISCARD),W.bindTransformFeedback(W.TRANSFORM_FEEDBACK,dt),W.bindBufferBase(W.TRANSFORM_FEEDBACK_BUFFER,0,ut),W.beginTransformFeedback(W.POINTS),W.drawArrays(W.POINTS,0,i.n),W.endTransformFeedback(),W.bindBufferBase(W.TRANSFORM_FEEDBACK_BUFFER,0,null),W.bindTransformFeedback(W.TRANSFORM_FEEDBACK,null),W.disable(W.RASTERIZER_DISCARD)}W.bindFramebuffer(W.FRAMEBUFFER,Y.main.f),W.viewport(0,0,F,I),W.clearColor(0,0,0,1),W.clear(W.COLOR_BUFFER_BIT),W.enable(W.BLEND),W.blendFunc(W.ONE,W.ONE);let c=2600/i.n*(z.light?.13:.125),l=0,u=(...e)=>{ct.set(e,l*8),l++};for(let t of r.all){if(t.fade<=0)continue;let n=(.09+.75*Math.sqrt(t.share)+(t.hot?.12:0))*t.fade;for(let r=0;r<4;r++){let i=C(r/4+e/V*3+t.x0,1);u(t.x,t.z,.05+.56*i,n*Math.max(0,Math.sin(Math.PI*i))**1.3,t.high,t.hot,0,0)}}for(let[e,t]of[[0,.5],[.14,.3],[.25,.2],[.36,.13]])for(let n of[.75,1.3,1.85])u(0,0,n,t,e,0,1,0);{let e=s(`ring`),t=T?48:84;W.bindVertexArray(ot),W.bindBuffer(W.ARRAY_BUFFER,st),W.bufferSubData(W.ARRAY_BUFFER,0,ct.subarray(0,l*8)),W.uniform1f(e.uSeg,t),W.uniform1f(e.uWidth,.0034),W.drawArraysInstanced(W.TRIANGLE_STRIP,0,(t+1)*2,l)}W.bindVertexArray(q);{let e=s(`strand`);W.uniform1f(e.uN,i.n),W.uniform1f(e.uGain,c),W.uniform1f(e.uWidth,.0026),W.bindVertexArray(lt),W.drawArraysInstanced(W.TRIANGLE_STRIP,0,104,i.n),W.bindVertexArray(q)}{let e=s(`point`),t=[g,5.2,...Z];W.uniform1f(e.uN,i.n),W.uniform1f(e.uWalk,r.walk),W.uniform4fv(e.uField,t);for(let[t,n,r]of[[0,i.n,.9],[1,i.spark,3],[2,T?260:620,1],[3,T?60:140,.8]])W.uniform1i(e.uMode,t),W.uniform1f(e.uGain,r*(t?1:2600/i.n)),W.drawArrays(W.POINTS,0,n)}W.disable(W.BLEND);{let{p:e,u:t}=K.blur;W.useProgram(e),W.uniform1i(t.uTex,0),W.activeTexture(W.TEXTURE0);let n=(e,n,r,i,a)=>{W.bindFramebuffer(W.FRAMEBUFFER,n.f),W.viewport(0,0,n.w,n.h),W.bindTexture(W.TEXTURE_2D,e.t),W.uniform2f(t.uDir,r/n.w,i/n.h),W.uniform1f(t.uFirst,a),W.drawArrays(W.TRIANGLES,0,3)};n(Y.main,Y.a,1,0,1),n(Y.a,Y.b,0,1,0),n(Y.b,Y.a,1.6,0,0),n(Y.a,Y.b,0,1.6,0),n(Y.b,Y.c,1,0,0),n(Y.c,Y.d,0,1,0),n(Y.d,Y.c,1.7,0,0),n(Y.c,Y.d,0,1.7,0)}{let{p:e,u:i}=K.final;W.useProgram(e),W.bindFramebuffer(W.FRAMEBUFFER,null),W.viewport(0,0,F,I),[[`uTex`,Y.main],[`uB1`,Y.b],[`uB2`,Y.d]].forEach(([e,t],n)=>{W.activeTexture(W.TEXTURE0+n),W.bindTexture(W.TEXTURE_2D,t.t),W.uniform1i(i[e],n)}),W.uniform3fv(i.uEye,n.eye),W.uniform3fv(i.uRight,n.r),W.uniform3fv(i.uUp,n.u),W.uniform3fv(i.uFwd,n.f),W.uniform4f(i.uTan,n.tx,n.ty,n.sx,n.sy),W.uniform3fv(i.uBg,z.bg),W.uniform3fv(i.uHalo,z.halo),W.uniform3fv(i.uTone,z.tone),W.uniform3fv(i.uHot,z.hot),W.uniform3fv(i.uCool,z.cool),W.uniform4fv(i.uG,sn),W.uniform4fv(i.uH,cn),W.uniform1i(i.uK,r.on.length),W.uniform1f(i.uLight,+z.light),W.uniform1f(i.uShow,t),W.uniform1f(i.uSeed,0),W.uniform2f(i.uGlow,z.light?.12:.55,z.light?.1:.5),W.uniform4f(i.uMask,...{right:[.38,.52],left:[.62,.48],center:[-1,-.5]}[n.side],n.tall?.35:0,n.tall?.41:0),W.uniform4f(i.uEdge,n.tall?.004:.05,n.tall?.004:.05,n.tall?.09:.07,.02),W.uniform3f(i.uAura,n.tall?1.35:Math.max(F/I,n.side===`center`?1.6:2.05),n.tall?2.1:1.4,n.tall?-.06:.02),W.drawArrays(W.TRIANGLES,0,3)}ue++}function ln(e){if(t.quality!=null||e>250||(R.push(e),R.length<45))return;let n=[...R].sort((e,t)=>e-t)[22];R=[],n>21&&(P<b.length-1?P++:n>45&&++de>3&&U(`too-slow`))}function un(e){if(k=0,E||D||!le||document.hidden||O)j=0;else{if(j){let t=e-j;ln(t),A=C(A+Math.min(t,60)/1e3,V),N+=(M-N)*(1-Math.exp(-t/160)),H.x+=(H.tx-H.x)*(1-Math.exp(-t/400)),H.y+=(H.ty-H.y)*(1-Math.exp(-t/400))}j=e,Q(A),k=requestAnimationFrame(un)}}let $=()=>{k||E||D||!le||document.hidden||O||!z||(k=requestAnimationFrame(un))},dn=new IntersectionObserver(e=>{le=e[e.length-1].isIntersecting,$()}),er=new ResizeObserver(()=>{z&&!k&&Q(A)}),tr=new MutationObserver(()=>{tn(),k||Q(A)}),nr=()=>$(),rr=t=>{let n=e.getBoundingClientRect();H.tx=x((t.clientX-n.left)/n.width*2-1,-1,1),H.ty=x((t.clientY-n.top)/n.height*2-1,-1,1)},ir=()=>{cancelAnimationFrame(k),k=0,D=!0,n.style.visibility=`hidden`,setTimeout(()=>U(`context-lost`))},ar=()=>{if(!(O=ce.matches))return $();cancelAnimationFrame(k),k=0,j=0,z&&(A=m*V/h,N=0,Q(A))};document.addEventListener(`visibilitychange`,nr),ce.addEventListener(`change`,ar),n.addEventListener(`webglcontextlost`,ir),t.interactive!==!1&&!T&&addEventListener(`pointermove`,rr,{passive:!0}),tr.observe(document.documentElement,{attributes:!0,attributeFilter:[`data-theme`,`style`,`class`],subtree:!1});let or=e.closest(`[data-theme]`);or&&or!==document.documentElement&&tr.observe(or,{attributes:!0,attributeFilter:[`data-theme`,`style`]});function sr(){if(!E){if(E=!0,cancelAnimationFrame(k),dn.disconnect(),er.disconnect(),tr.disconnect(),document.removeEventListener(`visibilitychange`,nr),ce.removeEventListener(`change`,ar),removeEventListener(`pointermove`,rr),n.removeEventListener(`webglcontextlost`,ir),W){for(let{p:e,a:t,b:n}of Object.values(K))W.deleteShader(t),W.deleteShader(n),W.deleteProgram(e);for(let e of Object.values(Y))W.deleteTexture(e.t),W.deleteFramebuffer(e.f);W.deleteBuffer(st),W.deleteBuffer(ut),W.deleteTransformFeedback(dt),W.deleteVertexArray(ot),W.deleteVertexArray(lt),W.deleteVertexArray(q),W.getExtension(`WEBGL_lose_context`)?.loseContext()}n.remove(),w(!1)}}let cr=W.getExtension(`KHR_parallel_shader_compile`);return(function r(){if(!E){if(cr&&Object.values(K).some(({p:e})=>!W.getProgramParameter(e,37297)))return void setTimeout(r,16);if(!at())return U(`shader`);tn();try{Q(A)}catch(e){return console.warn(e),U(`draw`)}if(W.getError())return U(`gl-error`);n.style.opacity=1,w(!0),t.onState?.(`ready`),dn.observe(e),er.observe(e),$()}})(),{ready:se,setProgress(e){M=x(+e||0),D&&(N=M,z&&Q(A))},pause(){D=!0,cancelAnimationFrame(k),k=0,j=0},resume(){D&&(D=!1,$())},dispose:sr,stats:()=>({tier:P,strands:b[P].n,dpr:L,width:F,height:I,side:B,drawn:ue,clock:+A.toFixed(2),chip:rt}),renderAt(e,t=0){A=C(e,V),N=M=t,z&&Q(A)}}}var se=(e,t)=>w(e,{...t,get focus(){return e.clientWidth<e.clientHeight?void 0:`right`}});export{se as mount};