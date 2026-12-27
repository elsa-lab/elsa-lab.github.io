var e=[`#version 300 es
void main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2. - 1., 0., 1.); }`,`#version 300 es
precision highp float; precision highp int;
layout(location = 0) out vec4 oPos;   // 世界座標、幾時被認出來
layout(location = 1) out vec4 oCol;   // 顏色、是什麼（天、地、車、建築、種子）
uniform vec3 uEye, uRight, uUp, uFront; uniform vec4 uWindow; uniform vec2 uGrid, uFrom; uniform float uDark, uCar; uniform vec3 uRounds;
uniform vec3 cCool, cWarm, cWarm2, cSky, cHalo, cInk;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 hash2(vec2 p){ return vec2(hash(p), hash(p + 17.17)); }
float box(vec3 p, vec3 b){ vec3 q = abs(p) - b; return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.); }
float arch(vec2 p, float w, float s){ return p.y < s ? max(abs(p.x) - w, -p.y) : length(p - vec2(0., s)) - w; }
float ring(float d, float w, float z, float t){ return max(abs(d) - w, abs(z) - t); }

float wing(vec3 p){
  float d = box(p - vec3(-3.25, 1.8, -1.6), vec3(3.25, 1.8, 1.6)), bx = clamp(p.x + 6.5, 0.01, 6.49), lx = mod(bx, 1.3) - .65;
  float A = arch(vec2(lx, p.y), .43, 1.1), B = arch(vec2(lx, p.y - 2.1), .27, .66);
  d = max(d, -max(A, abs(p.z + .35) - .6)); d = max(d, -max(B, abs(p.z) - .2));
  d = min(d, ring(A - .06, .05, p.z, .07)); d = min(d, ring(B - .045, .04, p.z, .06));
  d = min(d, max(B, max(min(abs(lx), abs(mod(p.y - 2.1, .3) - .15)) - .014, abs(p.z + .16) - .015)));
  d = min(d, max(length(vec2(.65 - abs(lx), p.z - .03)) - .085, max(abs(p.y - 1.75) - 1.75, abs(p.x + 3.25) - 3.35)));
  d = min(d, box(p - vec3(-3.25, 1.86, -1.5), vec3(3.32, .05, 1.63)));
  d = min(d, box(p - vec3(-3.25, .05, -1.5), vec3(3.36, .09, 1.68)));
  d = min(d, box(p - vec3(-3.25, 3.58, -1.5), vec3(3.36, .08, 1.70)));
  d = min(d, box(p - vec3(-3.25, 3.72, -1.5), vec3(3.42, .035, 1.76)));
  float px = mod(bx, .26) - .13;
  d = min(d, max(box(vec3(px, p.y - 3.9, p.z - .12), vec3(.035, .16, .035)), abs(p.x + 3.25) - 3.3));
  d = min(d, box(p - vec3(-3.25, 4.07, .12), vec3(3.34, .03, .07)));
  float roof = max(dot(vec2(abs(p.z + 1.6), p.y - 5.05), normalize(vec2(1.25, 1.4))), max(3.7 - p.y, abs(p.x + 3.2) - 3.2));
  d = min(d, roof);
  vec3 q = vec3(lx, p.y - 4.32, p.z + .72); float dorm = box(q, vec3(.17, .2, .42)); dorm = min(dorm, max(dot(vec2(abs(q.x), q.y - .38), normalize(vec2(.18, .22))), max(.18 - q.y, abs(q.z) - .46)));
  return min(d, max(dorm, abs(p.x + 3.25) - 3.1));
}
float hall(vec3 p){
  vec3 q = p - vec3(1.4, 0., 0.); float d = box(q - vec3(0., 2.35, -1.5), vec3(1.4, 2.35, 1.85)), z = p.z - .35;
  float A = arch(vec2(q.x, p.y), .84, 2.0), R = length(vec2(q.x, p.y - 3.78)) - .36;
  d = max(d, -max(A, abs(z) - .5)); d = max(d, -max(R, abs(z) - .2));
  d = min(d, ring(A - .06, .05, z, .09)); d = min(d, ring(A - .19, .05, z, .06)); d = min(d, ring(R - .05, .045, z, .07));
  vec2 f = vec2(q.x, p.y - 2.0); float r = length(f), a = atan(f.y, f.x), k = 3.14159265 / 7., fan = f.y > 0. ? min(abs(mod(a + k * .5, k) - k * .5) * r, abs(r - .44)) : min(abs(mod(q.x + .14, .28) - .14), abs(p.y - 1.25));
  d = min(d, max(A, max(min(fan, abs(f.y)) - .017, abs(z + .42) - .02)));
  float sp = 3.14159265 / 4., ra = atan(p.y - 3.78, q.x), rr = R + .36; d = min(d, max(R, max(min(abs(mod(ra, sp) - sp * .5) * rr, abs(rr - .16)) - .016, abs(z + .16) - .015)));
  d = min(d, max(length(vec2(abs(q.x) - 1.24, z - .02)) - .1, abs(p.y - 2.25) - 2.25));
  d = min(d, box(q - vec3(0., 3.12, -1.4), vec3(1.46, .05, 1.86))); d = min(d, box(q - vec3(0., 4.62, -1.4), vec3(1.52, .08, 1.92)));
  float g = dot(vec2(abs(q.x), p.y - 5.95), normalize(vec2(1.25, 1.55))), gable = max(g, max(4.66 - p.y, abs(p.z + 1.4) - 1.86));
  gable = max(gable, -max(g + .15, max(4.8 - p.y, abs(z) - .07))); d = min(d, gable);
  return min(d, max(abs(length(vec2(q.x, p.y - 5.12)) - .17) - .035, abs(p.z - .42) - .03));
}
vec3 face(vec3 q){ return abs(q.x) > abs(q.z) ? vec3(q.z, q.y, abs(q.x)) : vec3(q.x, q.y, abs(q.z)); }
float tower(vec3 p){
  vec3 q = p - vec3(3.66, 0., -.35), f = face(q); float d = box(q - vec3(0., 3.6, 0.), vec3(.86, 3.6, .86)), z = f.z - .86;
  float A = arch(vec2(f.x, f.y - .7), .2, 1.25), B = arch(vec2(abs(f.x) - .25, f.y - 3.1), .13, .8), C = arch(vec2(abs(f.x) - .29, f.y - 4.72), .2, .72), D = length(vec2(f.x, f.y - 6.5)) - .42;
  d = max(d, -max(A, abs(z) - .16)); d = max(d, -max(B, abs(z) - .16)); d = max(d, -max(C, abs(z) - .3)); d = max(d, -max(D, abs(z) - .06));
  d = min(d, ring(A - .045, .04, z, .05)); d = min(d, ring(B - .035, .03, z, .05)); d = min(d, ring(C - .04, .035, z, .06)); d = min(d, ring(D - .05, .05, z, .09));
  vec2 c = abs(q.xz) - .86; d = min(d, max(max(abs(c.x), abs(c.y)) - .1, abs(q.y - 3.6) - 3.6));
  for (int i = 0; i < 4; i++) { float y = i == 0 ? 2.7 : i == 1 ? 4.42 : i == 2 ? 5.92 : 7.18; d = min(d, box(q - vec3(0., y, 0.), vec3(.98, i == 3 ? .09 : .045, .98) + (i == 3 ? .06 : 0.))); }
  d = min(d, box(q - vec3(0., .1, 0.), vec3(1.04, .14, 1.04)));
  float w = max(abs(q.x), abs(q.z)); d = min(d, max(dot(vec2(w, q.y - 9.55), normalize(vec2(2.3, .86))), 7.2 - q.y));
  d = min(d, max(max(abs(c.x + .02), abs(c.y + .02)) - .07, abs(q.y - 7.45) - .25)); d = min(d, max(dot(vec2(length(abs(q.xz) - .84), q.y - 8.02), normalize(vec2(.35, .1))), 7.68 - q.y));
  return min(d, min(length(q - vec3(0., 9.62, 0.)) - .07, max(length(q.xz) - .018, abs(q.y - 9.7) - .28)));
}
float steps(vec3 p){ float d = 1e3; for (int i = 0; i < 3; i++) { float k = float(i); d = min(d, box(p - vec3(1.4, .05 + k * .1, .35), vec3(1.75 - k * .2, .05, .95 - k * .24))); } return d; }
float car(vec3 p){
  vec3 q = p - vec3(0., .82, 0.); float d = box(q, vec3(1.75, .62, .46) - .2) - .2;
  float win = max(abs(mod(q.x + 1.6, .64) - .32) - .25, abs(q.y - .16) - .2); d = max(d, -max(max(win, abs(q.x) - 1.58), .42 - abs(q.z)));
  d = min(d, box(q - vec3(0., .68, 0.), vec3(1.2, .06, .3)));
  vec2 w = vec2(abs(abs(q.x) - .95) - .22, q.y + .66); return min(d, max(length(w) - .15, abs(abs(q.z) - .3) - .06));
}
float map(vec3 p){ return uCar > .5 ? car(p) : min(min(wing(p), hall(p)), min(tower(p), steps(p))); }
vec3 normal(vec3 p){ vec2 e = vec2(.0012, -.0012); return normalize(e.xyy * map(p + e.xyy) + e.yyx * map(p + e.yyx) + e.yxy * map(p + e.yxy) + e.xxx * map(p + e.xxx)); }
float shade(vec3 p, vec3 l){ float k = 1., t = .03; for (int i = 0; i < 26; i++) { float d = map(p + l * t); k = min(k, 9. * d / t); t += clamp(d, .03, .4); if (k < .01 || t > 8.) break; } return clamp(k, 0., 1.); }
float dent(vec3 p, vec3 n){ float a = 0., w = 1.; for (int i = 1; i < 6; i++) { float h = .055 * float(i * i) * .5 + .02; a += (h - map(p + n * h)) * w; w *= .72; } return clamp(1. - 1.25 * a, 0., 1.); }

/** 屬於哪一塊：回傳那一塊的中心與半寬半高，z 是號碼 */
int piece(vec3 p, out vec4 b){
  if (p.x > 2.72 && !(p.z > .6 && p.y < .35)) { float y = p.y; int i = y < 2.7 ? 16 : y < 4.42 ? 17 : y < 5.92 ? 18 : y < 7.24 ? 19 : 20; b = i == 16 ? vec4(3.66, 1.35, .8, 1.2) : i == 17 ? vec4(3.66, 3.55, .8, .8) : i == 18 ? vec4(3.66, 5.2, .8, .7) : i == 19 ? vec4(3.66, 6.55, .8, .6) : vec4(3.66, 8.1, .3, .8); return i; }
  if (p.x > -.02) { if (p.z > .47 && p.y < .36) { b = vec4(1.4, .15, 1.5, .1); return 22; } int i = p.y < 3.1 ? 14 : p.y < 4.66 ? 15 : 21; b = i == 14 ? vec4(1.4, 1.5, 1.2, 1.3) : i == 15 ? vec4(1.4, 3.85, 1.2, .65) : vec4(1.4, 5.1, .6, .4); return i; }
  int k = int(clamp((p.x + 6.5) / 1.3, 0., 4.)); float x = float(k) * 1.3 - 5.85;
  if (p.y < 1.86) { b = vec4(x, .95, .55, .8); return k; } if (p.y < 3.62) { b = vec4(x, 2.7, .55, .75); return 5 + k; }
  int r = min(k / 2, 2); b = vec4(float(r) * 2.6 - 5.2, 4.3, 1.1, .45); return 10 + r;
}
const int ORDER[23] = int[23](1, 0, 1, 0, 2,  2, 1, 0, 1, 0,  2, 1, 2,  9,  0, 1, 2, 1, 1, 0, 2, 2, 2);

void main(){
  vec2 id = floor(gl_FragCoord.xy - uFrom), g = (id + .15 + .7 * hash2(id + 3.7 + uCar * 91.)) / uGrid, s = mix(uWindow.xy, uWindow.zw, g);
  vec3 rd = normalize(uFront + uRight * s.x + uUp * s.y), ro = uEye; float t = uCar > .5 ? 2. : 6., d = 0.; bool hit = false;
  for (int i = 0; i < 150; i++) { d = map(ro + rd * t); if (d < .0012 * t * .25) { hit = true; break; } t += d * .86; if (t > 30.) break; }
  float down = rd.y < 0. ? -ro.y / rd.y : 1e3, luck = hash(id + 77.7);
  oPos = vec4(0.); oCol = vec4(0.);
  if (uCar < .5 && (!hit || down < t)) {
    if (down < 24.) { if (luck > .5) return; vec3 p = ro + rd * down; oPos = vec4(p, 99.); oCol = vec4(mix(cSky, cHalo, .35), 110. / 255.); return; }
    if (luck > .3) return; oPos = vec4(ro + rd * (20. + 7. * hash(id + 5.)), 99.); oCol = vec4(mix(cSky, cHalo, .5), 60. / 255.); return;
  }
  if (!hit) return;
  vec3 p = ro + rd * t, n = normal(p); float ao = dent(p, n), grain = hash(id + 9.1);
  if (uCar > .5) { float l = .45 + .55 * max(0., dot(n, normalize(vec3(-.4, .8, .5)))); float glass = abs(p.z) < .435 && abs(p.y - .98) < .2 ? 1. : 0., lamp = abs(p.x) > 1.5 && abs(p.y - .6) < .13 ? 1. : 0.; oPos = vec4(p, 99.); oCol = vec4(mix(mix(cHalo, cCool, .4) * l, cWarm, glass * .85), (lamp > .5 ? 170. : glass > .5 ? 160. : 150.) / 255.); return; }

  vec4 b; int who = piece(p, b); float turn = float(ORDER[who]);
  // 每一塊有四顆種子；離最近的那一顆多遠，就晚多久
  vec2 at = p.xy; if (who >= 16 && who <= 20) at.x = p.x + (n.x > .5 ? -(p.z - .51) : 0.); float near = 9.;
  for (int k = 0; k < 4; k++) { vec2 q = b.xy + b.zw * (hash2(vec2(float(who) * 3.1 + 1.7, float(k) * 7.3 + 2.9)) * 2. - 1.) * .78; near = min(near, distance(at, q)); }
  float start = turn < .5 ? uRounds.x : turn < 1.5 ? uRounds.y : uRounds.z, when = start + hash(vec2(float(who), 4.4)) * .8 + 1.5 * (1. - exp(-near / 1.1)) / .8;

  // ---- 材質與光 ----
  float lx = mod(clamp(p.x + 6.5, .01, 6.49), 1.3) - .65; bool isWing = who < 13, isHall = who == 14 || who == 15 || who == 21, isTower = who >= 16 && who <= 20;
  vec3 q = p - vec3(3.66, 0., -.35), f = face(q); float glow = 0., glass = 0., pale = 0.;
  if (isWing) { float A = arch(vec2(lx, p.y), .43, 1.1), B = arch(vec2(lx, p.y - 2.1), .27, .66); if (A < 0. && p.z < -.02) glow = p.z < -.9 ? 1. : .55 * smoothstep(.1, -.9, p.z); if (B < .0 && p.z < -.19) { glass = 1.; glow = hash(vec2(float(who), 8.)) > .25 ? .95 : .12; } if (who >= 10 && abs(lx) < .11 && abs(p.y - 4.32) < .14 && p.z > -.32) { glass = 1.; glow = .7; } }
  if (isHall) { float A = arch(vec2(p.x - 1.4, p.y), .84, 2.0), R = length(vec2(p.x - 1.4, p.y - 3.78)) - .36; if (A < 0. && p.z < .3) { glow = p.z < -.13 ? 1.25 : .6; glass = p.z < -.13 ? 1. : 0.; } if (R < 0. && p.z < .17) { glass = 1.; pale = 1.; glow = .9; } }
  if (isTower) { float A = arch(vec2(f.x, f.y - .7), .2, 1.25), B = arch(vec2(abs(f.x) - .25, f.y - 3.1), .13, .8), C = arch(vec2(abs(f.x) - .29, f.y - 4.72), .2, .72), D = length(vec2(f.x, f.y - 6.5)) - .42; if (min(A, B) < 0. && f.z < .72) { glass = 1.; glow = .8; } if (C < 0. && f.z < .8) glow = f.z < .58 ? 1.3 : .7; if (D < 0.) { glass = 1.; pale = 2.; glow = 1.1; } }
  float roofy = (who >= 10 && who <= 12 && n.y > .3 && n.z < .95 && p.y > 3.8 && glass < .5) || who == 20 && p.y > 7.3 || (who == 21 && n.y > .3) ? 1. : 0.;
  vec2 br = vec2(abs(n.x) > .6 ? p.z : p.x, p.y) / vec2(.36, .18); br.x += .5 * mod(floor(br.y), 2.); vec2 fr = abs(fract(br) - .5); float joint = smoothstep(.44, .49, max(fr.x, fr.y - .02)), tint = hash(floor(br) + 31.);
  float bands = roofy > .5 ? .8 + .2 * step(.35, fract(p.y * 9.)) : 1. - .22 * joint * (1. - glass);
  vec3 col;
  if (uDark > .5) {
    vec3 moon = normalize(vec3(-.62, .62, .52)); float m = max(0., dot(n, moon)); if (m > 0.) m *= shade(p + n * .01, moon);
    vec3 stone = mix(vec3(.46, .58, .76), vec3(.60, .69, .82), tint) * bands; if (roofy > .5) stone = vec3(.20, .30, .46) * bands;
    float up = max(0., dot(n, normalize(vec3(.1, -.55, .85)))) + .12, base = isTower ? exp(-p.y * .55) + .9 * exp(-abs(p.y - 7.2) * 1.6) + .55 * exp(-max(0., p.y - 4.5) * .9) * step(4.5, p.y) : isHall ? exp(-p.y * .42) : exp(-p.y * .75) + .75 * exp(-max(0., p.y - 1.9) * 1.1) * step(1.9, p.y);
    vec3 warm = mix(cWarm, cWarm2, .25);
    col = stone * (cHalo * (.13 + .32 * ao * (.55 + .45 * n.y)) + mix(cHalo, vec3(1.), .58) * m * .84 + warm * up * base * ao * 1.2);
    vec3 lamp = mix(cWarm2, cWarm, .55) * (1.05 + .25 * smoothstep(1.2, .2, abs(p.y - 1.3)));
    if (pale > .5) lamp = pale > 1.5 ? mix(vec3(1.), cWarm2, .35) : mix(cCool, vec3(1.), .25);
    col = mix(col, lamp, clamp(glow, 0., 1.)) + lamp * max(0., glow - 1.) * .5;
    col = pow(1. - exp(-col * 1.55), vec3(.86));
  } else {
    vec3 sun = normalize(vec3(-.58, .66, .62)); float m = max(0., dot(n, sun)); if (m > 0.) m *= shade(p + n * .01, sun);
    vec3 stone = mix(vec3(.80, .86, .93), vec3(.88, .91, .95), tint) * mix(1., bands, .7); if (roofy > .5) stone = mix(cInk, cHalo, .38) * bands * 1.25;
    col = stone * (mix(cHalo, vec3(1.), .30) * (.44 + .34 * ao) + vec3(1.02, .99, .95) * m * .52);
    vec3 pane = mix(cInk * .9 + cCool * .35, cHalo, .18 + .5 * smoothstep(-.4, .4, sin(p.x * 2.1 + p.y * 1.6)) * .5);
    if (pale > .5) pane = pale > 1.5 ? vec3(.97) : cCool;
    if (glow > 0.) col = mix(col, glass > .5 ? pane : mix(cInk, cHalo, .45), clamp(glow, 0., 1.) * (glass > .5 ? 1. : .7));
  }
  if (pale > 1.5) { vec2 k = vec2(f.x, f.y - 6.5); float r = length(k), a = atan(k.y, k.x), tick = max(abs(mod(a + .2618, .5236) - .2618) * r - .016, abs(r - .325) - .05), hand = min(max(abs(dot(k, vec2(.5, -.866))) - .02, max(-dot(k, vec2(.866, .5)), r - .2)), max(abs(dot(k, vec2(.94, .34))) - .015, max(-dot(k, vec2(-.34, .94)), r - .3))); if (min(tick, hand) < 0.) col = uDark > .5 ? cInk * .5 : cInk * .55; }
  col *= .96 + .08 * grain; bool seed = near < .03;
  oPos = vec4(p, when); oCol = vec4(clamp(col, 0., 1.), seed ? 1. : 210. / 255.);
}`],t=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
`,n=[`${t}
uniform vec4 uSpot; out vec2 vP;
void main(){ vec2 p = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.; vP = (p - uSpot.xy) / uSpot.zw; gl_Position = vec4(p, 0., 1.); }`,`${t}
in vec2 vP; out vec4 o; uniform vec3 cSky, cHalo; uniform float uDark, uIn;
void main(){ float d = length(vP), a = pow(max(0., 1. - d), 1.7), n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5;
  vec3 c = mix(cSky, cHalo, .25 * a); float k = (a * (uDark > .5 ? .62 : .55) + n / 160. * step(.001, a)) * uIn; o = vec4(c * k, k); }`],r=[`${t}
uniform sampler2D uPos, uCol; uniform mat4 uVP; uniform vec2 uRes; uniform ivec2 uGrid, uStep; uniform vec3 uRounds, uCam;
uniform vec3 uSide, uTop; uniform vec2 uEdge; uniform float uSeed, uRide, uThin, uT, uL, uDpr, uCell, uDark, uEnd, uIn; uniform vec4 uCarX; uniform int uRow;
uniform vec3 cBlue, cTrail, cHot, cCore, cCv, cInk, cWarm;
out vec4 vCol; out vec4 vQ; out vec4 vMore;
uvec4 rnd(uvec4 v){ v = v * 1664525u + 1013904223u; v.x += v.y * v.w; v.y += v.z * v.x; v.z += v.x * v.y; v.w += v.y * v.z; v ^= v >> 16u; v.x += v.y * v.w; v.y += v.z * v.x; v.z += v.x * v.y; v.w += v.y * v.z; return v; }
float ease(float a, float b, float x){ x = clamp((x - a) / (b - a), 0., 1.); return x * x * (3. - 2. * x); }
/** 還沒對上的點往哪邊偏：一片慢慢轉彎的流，鄰近的點方向差不多 */
vec3 drift(vec3 p){ float a = .5 + 1.5 * sin(p.x * .42 + .6) * cos(p.y * .38 - .5) + .9 * sin(p.y * .62 - p.x * .25 + uT / uL * 6.2831853) + .35 * sin(p.x * 1.1 + p.y * .9); return uSide * cos(a) + uTop * sin(a); }
void hide(){ gl_Position = vec4(2., 2., 2., 1.); vCol = vec4(0.); vQ = vec4(0.); vMore = vec4(0.); }
void main(){
  int cols = uGrid.x / uStep.x, row = gl_InstanceID / cols, col = gl_InstanceID - row * cols; ivec2 at = ivec2(col * uStep.x + (row & (uStep.x - 1)), row * uStep.y);
  vec4 B = texelFetch(uCol, at + ivec2(0, uRow), 0); int kind = int(B.a * 255. + .5);
  if (kind < 20) { hide(); return; }
  bool sky = kind < 80, ground = kind > 80 && kind < 130, wagon = kind > 130 && kind < 180, seed = kind > 240, stone = kind > 180;
  vec4 h = vec4(rnd(uvec4(uvec2(at), 7u, 13u))) / 4294967295.;
  float thin = step(h.x, stone || wagon ? uThin : uThin * 3.6);
  if (!stone && thin == 0.) { hide(); return; }
  vec4 A = texelFetch(uPos, at + ivec2(0, uRow), 0);
  vec4 g = vec4(rnd(uvec4(uvec2(at.yx), 71u, 3u))) / 4294967295.;
  vec2 uv = (vec2(at) + .5) / vec2(uGrid); vec2 off = min(uv, 1. - uv) - .13 * g.zw * g.zw; float rim = smoothstep(0., .13, off.x) * smoothstep(0., .11, off.y);
  vec3 P = A.xyz; float when = A.w;
  // 誤差最小的那些點先安靜下來：每一塊的種子，加上散在好的地方的一小撮
  bool calm = seed || (stone && g.x < uThin * .135); float first = when - .35; if (calm) { float r = when > uRounds.z ? uRounds.z : when > uRounds.y ? uRounds.y : uRounds.x; first = r - 1.05 + g.y * .75; }
  float back = 1. - ease(0., 1.15, uT - uEnd - 1.1 * h.x - .5 * uv.x), s = stone ? ease(0., .62, uT - (calm ? first : when)) * back : 0.;
  float left = 1. - s; left *= 1. + 1.6 * s * left; // 收的時候帶一點過衝
  // 沒對上的時候：在自己該在的地方旁邊一直飄，停不下來
  float reach = (.35 + 1.7 * h.y * h.y) * (sky ? 2.2 : 1.), laps = 2. + floor(h.w * 4.), u = fract(h.z + uT / uL * laps), run = (u * 2. - 1.) * reach;
  if (wagon) { P += uCarX.xyz; reach = .1 + .15 * h.y; run = (u * 2. - 1.) * reach; }
  float window = pow(max(0., sin(3.14159 * u)), .8), gone = 0.;
  // 天、地、車從來沒有被選上：一輪一輪過去，它們就淡掉
  float drop = sky || ground ? 1. - .55 * ease(uRounds.x, uRounds.x + 2., uT) * back - .4 * ease(uRounds.y, uRounds.y + 2.4, uT) * back : 1.; if (wagon) drop = uRide;
  float lum = dot(B.rgb, vec3(.3, .55, .15));
  vec3 loose = mix(cBlue, cTrail, g.x * g.x); if (stone && uDark > .5) loose = mix(loose, B.rgb * 1.25, .55); if (uDark < .5) loose = mix(cBlue, cTrail, .75 * g.x); if (wagon) loose = kind > 165 ? cHot : uDark > .5 ? B.rgb : kind > 155 ? cCv : cTrail;
  float faint = (stone ? .46 : sky ? .30 : ground ? .30 : kind > 165 ? .8 : kind > 155 ? .62 : .26) * (uDark > .5 ? 1. : wagon ? .8 : 1.15), aLoose = window * faint * thin * (stone || wagon ? 1. : rim) * drop * mix(1., .55, smoothstep(1.2, 3., reach));
  float hit = stone ? exp(-pow((uT - when - .1) / .2, 2.)) * back : 0.;
  // 珊瑚色只給已經安靜下來的點：還在飄的短線要是先變色，會像火星
  vec3 settled = B.rgb; float warm = calm ? s * s * s * (1. - ease(when + .3, when + 1.5, uT)) * back : 0.;
  float mask = stone ? ease(when - .1, when + .25, uT) * (1. - ease(when + .8, when + 2.6, uT)) * back : 0.; settled = mix(settled, cCv * (uDark > .5 ? .35 + .9 * lum : .5 + .6 * lum), .62 * mask);
  vec3 c = mix(loose, settled, s); c = mix(c, uDark > .5 ? mix(cCv, cCore, .35) : cCv, hit * .75); c = mix(c, cHot, warm);
  float a = mix(aLoose, 1., pow(s, uT > uEnd ? 5. : 2.)); a = max(a, warm);
  float big = uCell * .70 * sqrt(float(uStep.x * uStep.y)), thinLine = (.42 + .38 * h.w) * uDpr, r = mix(thinLine, max(big, .74), s) * (1. + .35 * hit); if (warm > 0.) r = mix(r, (seed ? 2.5 : 1.2) * uSeed, warm);
  a *= uIn; if (a < .004) { hide(); return; }
  vec3 side = (g.yzw - .5) * (wagon ? .04 : .3), head = P + ((wagon ? vec3(uCarX.w, 0., 0.) : drift(P)) * run + side) * left;
  vec3 tail = head - (wagon ? vec3(uCarX.w, 0., 0.) * (kind > 165 ? .4 + 3. * h.y : .10 + .9 * pow(h.y, 4.)) : drift(head) * (.10 + .34 * reach)) * min(1., left);
  vec4 p0 = uVP * vec4(head, 1.), p1 = uVP * vec4(tail, 1.); if (p0.w < .4 || p1.w < .4) { hide(); return; }
  a *= smoothstep(uEdge.x, uEdge.y, min(p0.x / p0.w, p1.x / p1.w) - .34 * g.w * g.w * (1. - s)); // 靠字的那一側愈來愈疏，不是一刀切
  vec2 q0 = p0.xy / p0.w * .5 * uRes, q1 = p1.xy / p1.w * .5 * uRes, d = q0 - q1; float len = length(d); vec2 ax = len > .01 ? d / len : vec2(1., 0.), nx = vec2(-ax.y, ax.x);
  float glow = seed ? warm : 0., pad = r + 1. + glow * 11. * uSeed, L = len * .5; vec2 k = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1., o = vec2(k.x * (L + pad), k.y * pad);
  gl_Position = vec4(((q0 + q1) * .5 + ax * o.x + nx * o.y) / (.5 * uRes), 0., 1.);
  vCol = vec4(c, a); vQ = vec4(o, L, r); vMore = vec4(1. - s, uDark > .5 ? mix(.15, 1., ease(0., .55, s)) : 1., glow, uSeed);
}`,`${t}
in vec4 vCol; in vec4 vQ; in vec4 vMore; out vec4 o;
void main(){
  float d = length(vec2(max(abs(vQ.x) - vQ.z, 0.), vQ.y)), a = clamp(vQ.w + .5 - d, 0., 1.);
  a *= mix(1., pow(clamp((vQ.x + vQ.z + vQ.w) / (2. * vQ.z + 2. * vQ.w), 0., 1.), 1.6), vMore.x * step(1., vQ.z)) * vCol.a;
  float h = vMore.z > 0. ? exp(-d * d / (18. * vMore.w * vMore.w)) * .5 * vMore.z : 0.;
  o = vec4(vCol.rgb * (a + h), a * vMore.y + h * .25); if (o.a + o.r + o.g + o.b < .003) discard;
}`],i=[`${t}
layout(location = 0) in vec3 a; layout(location = 1) in vec3 b; layout(location = 2) in vec4 ink; layout(location = 3) in vec2 more; // more：線寬、往 b 那一頭淡掉多少
uniform mat4 uVP; uniform vec2 uRes, uEdge; uniform float uDpr, uIn; out vec4 vInk; out vec4 vQ;
void main(){
  vec4 p0 = uVP * vec4(a, 1.), p1 = uVP * vec4(b, 1.); if (p0.w < .3 || p1.w < .3) { gl_Position = vec4(2.); return; }
  vec2 q0 = p0.xy / p0.w * .5 * uRes, q1 = p1.xy / p1.w * .5 * uRes, d = q1 - q0; float len = length(d), r = more.x * uDpr * .5, pad = r + 5. * uDpr; vec2 ax = len > .01 ? d / len : vec2(1., 0.), nx = vec2(-ax.y, ax.x);
  vec2 k = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1., o = vec2(k.x * (len * .5 + pad), k.y * pad);
  gl_Position = vec4(((q0 + q1) * .5 + ax * o.x + nx * o.y) / (.5 * uRes), 0., 1.); vInk = vec4(ink.rgb, ink.a * uIn); vQ = vec4(o, len * .5, r); vInk.a *= mix(1., 1. - more.y, k.x * .5 + .5) * smoothstep(uEdge.x, uEdge.y, min(p0.x / p0.w, p1.x / p1.w));
}`,`${t}
in vec4 vInk; in vec4 vQ; out vec4 o; uniform float uDark, uDpr;
void main(){ float d = length(vec2(max(abs(vQ.x) - vQ.z, 0.), vQ.y)), a = clamp(vQ.w + .5 - d, 0., 1.), h = exp(-d * d / (5. * uDpr * uDpr)) * .22 * uDark; float k = (a + h) * vInk.a; o = vec4(vInk.rgb * k, k * (uDark > .5 ? .5 : 1.)); }`],a=[`${t}
layout(location = 0) in vec4 at; layout(location = 1) in vec4 ink; // 位置、半徑（世界單位）；顏色、多亮
uniform mat4 uVP; uniform vec2 uRes; uniform float uScale, uIn; out vec2 vP; out vec4 vInk;
void main(){ vec4 p = uVP * vec4(at.xyz, 1.); vec2 k = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.; vP = k; vInk = vec4(ink.rgb, ink.a * uIn); gl_Position = vec4(p.xy / p.w + k * at.w * uScale / p.w / (.5 * uRes), 0., 1.); }`,`${t}
in vec2 vP; in vec4 vInk; out vec4 o; void main(){ float d = dot(vP, vP), a = max(0., 1. - d); a = a * a * a * vInk.a; o = vec4(vInk.rgb * a, 0.); }`],o=16,s=6.4,c={cBg:[`--c-bg`,`#05080F`,`#F1F4F8`],cSky:[`--sky-horizon`,`#0D3355`,`#C9D8E8`],cHalo:[`--sky-halo`,`#3E86D8`,`#8FB2DC`],cBlue:[`--topic-hpc`,`#8FB4FF`,`#2F53A0`],cTrail:[`--c-trail`,`#BFE0FF`,`#3E5F86`],cHot:[`--c-hot`,`#FF9077`,`#B2402A`],cCore:[`--c-core`,`#FFFFFF`,`#0D1524`],cCv:[`--topic-cv`,`#5FD4E8`,`#0A6F88`],cWarm:[`--dawn-5`,`#FFD9A8`,`#FBE7CC`],cWarm2:[`--dawn-4`,`#C98F7C`,`#F0C7B4`],cInk:[`--elsa-accent`,`#2F53A0`,`#2F53A0`]},l=[{dpr:2,step:[1,1]},{dpr:1.5,step:[1,1]},{dpr:1.25,step:[2,1]},{dpr:1,step:[2,2]},{dpr:1,step:[4,2]}],u=6,d=[8,1.9,13],f=[-.2,3.35,0],p=[-5,.72,3.2],m=[-.46,-.32,.53,.52],h=[2.4,5.4,8.2],ee=13.2,g=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),_=(e,t,n)=>{let r=g((n-e)/(t-e));return r*r*(3-2*r)},v=(e,t,n)=>e+(t-e)*n,te=(e,t)=>e.map((e,n)=>e-t[n]),ne=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],y=e=>{let t=Math.hypot(...e);return e.map(e=>e/t)},b=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],x=(e,t,n)=>e.map((e,r)=>e+t[r]*n),S=(e,t)=>{let n=y(te(t,e)),r=y(b(n,[0,1,0]));return{eye:e,front:n,right:r,up:b(r,n)}},re=S(d,f);function C(t,o={}){let{theme:s,quality:y,focus:b,onState:C}=o,ie=o.still??6.4,w=t.ownerDocument,T=w.defaultView,E=w.createElement(`canvas`);E.setAttribute(`aria-hidden`,`true`),E.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .6s var(--ease,cubic-bezier(.16,1,.3,1))`,T.getComputedStyle(t).position===`static`&&(t.style.position=`relative`),t.append(E);let D=T.matchMedia(`(prefers-reduced-motion: reduce)`),O=T.matchMedia(`(max-width: 47.99rem), (pointer: coarse)`).matches,k=null,A=null,j=null,ae=null,M=`loading`,N=!1,P=y??+!!O,F=!1,I=!0,L=0,R=0,z=o.start??ie,B=g(+o.progress||0),V=B,H=[0,0,1,1,1],oe=o.grid??(O?t.clientWidth>600?[700,554]:[520,412]:[860,681]),U,se=new Promise(e=>{U=e}),ce=T.performance.now(),W={frames:0,sum:0,fps:0,ms:0,cpu:0,worst:0,up:0},le=e=>{N||M===`gone`||(M=`gone`,Q(),E.style.opacity=`0`,U(!1),C?.(`gone`,e),t.dispatchEvent(new T.CustomEvent(`fx:gone`,{detail:{reason:String(e?.message??e)}})))},G=w.createElement(`i`);G.hidden=!0,t.append(G);let ue=(e,t)=>{G.style.color=``,G.style.color=`var(${e}, ${t})`;let n=T.getComputedStyle(G).color;return n.match(/[\d.]+/g).map(Number).slice(0,3).map(e=>e/(/^color\(/.test(n)?1:255))},de=()=>s??t.closest(`[data-theme]`)?.dataset.theme??w.documentElement.dataset.theme??`dark`;function et(){let e=de()!==`light`,t={dark:e};for(let[n,r]of Object.entries(c))t[n]=ue(r[0],r[e?1:2]);ae=t}function tt([e,t]){let n=k.createProgram(),r=[[k.VERTEX_SHADER,e],[k.FRAGMENT_SHADER,t]].map(([e,t])=>{let r=k.createShader(e);return k.shaderSource(r,t),k.compileShader(r),k.attachShader(n,r),r});return k.linkProgram(n),{p:n,list:r,u:null}}let nt=([e,t])=>{if(!k.getProgramParameter(t.p,k.LINK_STATUS))throw Error(`著色器 ${e} 編不過：${t.list.map(e=>k.getShaderInfoLog(e)).join(` `).trim()||k.getProgramInfoLog(t.p)}`);t.u={};for(let e=0,n=k.getProgramParameter(t.p,k.ACTIVE_UNIFORMS);e<n;e++){let n=k.getActiveUniform(t.p,e).name;t.u[n.replace(`[0]`,``)]=k.getUniformLocation(t.p,n)}t.list.forEach(e=>k.deleteShader(e))},rt=(e,t,n,r)=>{let i=k.createTexture();k.bindTexture(k.TEXTURE_2D,i),k.texStorage2D(k.TEXTURE_2D,1,e,n,r);for(let e of[k.TEXTURE_MIN_FILTER,k.TEXTURE_MAG_FILTER])k.texParameteri(k.TEXTURE_2D,e,k.NEAREST);return i},it=(e,t)=>{let n=k.createVertexArray(),r=k.createBuffer(),i=t.reduce((e,t)=>e+t)*4;k.bindVertexArray(n),k.bindBuffer(k.ARRAY_BUFFER,r),k.bufferData(k.ARRAY_BUFFER,e,k.DYNAMIC_DRAW);let a=0;return t.forEach((e,t)=>{k.enableVertexAttribArray(t),k.vertexAttribPointer(t,e,k.FLOAT,!1,i,a),k.vertexAttribDivisor(t,1),a+=e*4}),k.bindVertexArray(null),{v:n,b:r,data:e}},at=0;async function ot(){let e=++at;for(let t=0;t<u;t++){if(t&&await new Promise(e=>T.setTimeout(e,0)),N||e!==at||k.isContextLost())return!1;st(t)}return!0}function st(e){let{u:t}=A.bake,n=ae;k.useProgram(A.bake.p),k.bindFramebuffer(k.FRAMEBUFFER,j.flat),k.drawBuffers([k.COLOR_ATTACHMENT0,k.COLOR_ATTACHMENT1]),k.disable(k.BLEND),k.bindVertexArray(j.empty);for(let e of[`cCool`,`cWarm`,`cWarm2`,`cSky`,`cHalo`,`cInk`])t[e]&&k.uniform3fv(t[e],n[e===`cCool`?`cCv`:e]);k.uniform1f(t.uDark,+!!n.dark),k.uniform3fv(t.uRounds,h);let r=(e,n,r,i,a,o=0,s=1)=>{let c=Math.round(i*o),l=Math.round(i*s);k.viewport(0,r,j.w,i),k.enable(k.SCISSOR_TEST),k.scissor(0,r+c,j.w,l-c),k.uniform3fv(t.uEye,e.eye),k.uniform3fv(t.uRight,e.right),k.uniform3fv(t.uUp,e.up),k.uniform3fv(t.uFront,e.front),k.uniform2f(t.uGrid,j.w,i),k.uniform4fv(t.uWindow,n),k.uniform1f(t.uCar,a),k.uniform2f(t.uFrom,0,r),k.drawArrays(k.TRIANGLES,0,3)};r(re,m,0,j.h,0,e/u,(e+1)/u),e||r(S([6.4,2.6,9],[0,.75,0]),[-.19,-.075,.19,.075],j.h,j.cars,1),k.disable(k.SCISSOR_TEST),k.bindFramebuffer(k.FRAMEBUFFER,null)}function ct(){let e=t.clientWidth,n=t.clientHeight,r=o.dpr??Math.min(T.devicePixelRatio||1,l[P].dpr),i=Math.max(2,Math.round(e*r)),a=Math.max(2,Math.round(n*r));return(E.width!==i||E.height!==a)&&(E.width=i,E.height=a),H=[i,a,i/Math.max(1,e),e,n],e>0&&n>0}function lt(){let[,,,e,t]=H,n=e/t,r=n<=.9&&b!==`center`?`low`:b??(n>1.8?`right`:`center`),i=Math.max(e,1.6*t),a=Math.max(t,e*4/3);return r===`low`?{x:e*.5,y:t*.5+a*.155,S:Math.min(a*.7,e*1.15),ax:-.052,ay:.115}:r===`right`||r===`left`?{x:r===`left`?e*.3:e*.7+i*.015,y:t*.5,S:Math.min(t*1.19,.595*i),ax:.03,ay:.115,edge:r===`right`?n>1.8?-.2:-.25:null}:{x:e*.5,y:t*.5,S:Math.min(t*1.2,e),ax:-.06,ay:.115}}function ut(e,t){let[n,r,i]=H,a=t.S*i,o=t.x*i-t.ax*a,s=t.y*i+t.ay*a,c=new Float32Array(16),l=t=>[t[0],t[1],t[2],-ne(t,e.eye)],u=l(e.right),d=l(e.up),f=l(e.front);for(let e=0;e<4;e++)c[e*4]=u[e]*2*a/n+f[e]*(2*o/n-1),c[e*4+1]=d[e]*2*a/r+f[e]*(1-2*s/r),c[e*4+2]=0,c[e*4+3]=f[e];return c}function dt(e,t){let n=[],r=1-_(ee,14.799999999999999,e),i=[_(h[0]+.4,h[0]+2,e),_(h[1]+.4,h[1]+2,e),_(h[2]+.4,h[2]+2,e)],a=1-(.42*i[0]+.33*i[1]+.25*i[2])*r,o=i[2]*r,s=(e,t,r,i,a,o,s)=>{let c=S(e,[e[0]+Math.sin(t)*Math.cos(r),e[1]+Math.sin(r),e[2]-Math.cos(t)*Math.cos(r)]),l=x(e,c.front,.72*i),u=[[-1,-.7],[1,-.7],[1,.7],[-1,.7]].map(([e,t])=>x(x(l,c.right,e*.46*i),c.up,t*.46*i));u.forEach((t,r)=>{let i=u[(r+1)%4];n.push([...e,...t,...a,o*.8,s,0],[...t,...i,...a,o,s,0])});let d=x(l,c.up,.46*i);n.push([...u[3],...d,...a,o*.9,s,0],[...d,...u[2],...a,o*.9,s,0])},c=[.46,.22];for(let n=0;n<7;n++){let r=n*2.39996,i=Math.sqrt((n+.6)/7),o=Math.sin(e/16*Math.PI*2*(2+n%3)+n*1.7),l=a;if(l<.01)break;s([p[0]+Math.cos(r)*i*1.7*l+.12*o*l+.5*l,p[1]+.45*l+Math.sin(r*1.7)*i*.8*l,p[2]+Math.sin(r)*i*1.3*l],c[0]+Math.sin(r*1.3)*.42*l+.05*o*l,c[1]+Math.cos(r*2.1)*.24*l,.86,t.dark?t.cTrail:t.cInk,.3*Math.min(1,a*3),1.1)}let l=t.dark?t.cCv.map(e=>v(e,1,.35)):t.cCv;return s(p,c[0],c[1],1,l,.18+.82*o,1.2+.9*o),en.forEach((t,i)=>{let a=_(h[2]+1.3+i*.13,h[2]+2.1+i*.13,e)*r;a>.01&&n.push([...p,...p.map((e,n)=>v(e,t[n],a)),...l,.46*a,1,.45],[...t,...t,...l,a,4.6,0])}),n}let en=[[-6.42,3.6,.1],[-3.9,1.6,.1],[-1.3,3.2,.1],[1.4,2.86,.4],[1.4,5.8,.4],[3.2,6.5,.6]],tn=[[1.4,1.5,.4,1.9,h[0]+.7,.42],[3.66,6.5,.6,1.1,h[0]+.9,.36],[3.66,5.2,.5,1.2,h[1]+.8,.3],...[0,1,2,3,4].map(e=>[e*1.3-5.85,.9,.1,1.05,h[[1,0,1,0,2][e]]+.8,.26])];function K(e){if(!j||k.isContextLost()||!ct())return!1;let t=(e%16+16)%16,n=t/16*Math.PI*2,r=ae,[i,a,o]=H,s=lt(),u=V,ne=.03*Math.sin(n-.6)-.1*u,y=.008*Math.sin(n*2+1)+.05*u,b=te(d,f),x=Math.cos(ne),C=Math.sin(ne),ie=ut(S([b[0]*x+b[2]*C,b[1]+y*15,b[2]*x-b[0]*C].map(e=>e*(1-.06*u)).map((e,t)=>e+f[t]),f),s),w=l[P].step;k.viewport(0,0,i,a),k.clearColor(0,0,0,0),k.clear(k.COLOR_BUFFER_BIT),k.enable(k.BLEND),k.blendFunc(k.ONE,k.ONE_MINUS_SRC_ALPHA),k.activeTexture(k.TEXTURE0),k.bindTexture(k.TEXTURE_2D,j.pos),k.activeTexture(k.TEXTURE1),k.bindTexture(k.TEXTURE_2D,j.col);let T=e=>{let{u:t}=e;k.useProgram(e.p),t.uVP&&k.uniformMatrix4fv(t.uVP,!1,ie),t.uRes&&k.uniform2f(t.uRes,i,a),t.uDpr&&k.uniform1f(t.uDpr,o),t.uDark&&k.uniform1f(t.uDark,+!!r.dark),t.uIn&&k.uniform1f(t.uIn,1),t.uEdge&&k.uniform2f(t.uEdge,s.edge??-9,(s.edge??-9)+(e===A.wire?.05:.15));for(let e in c)t[e]&&k.uniform3fv(t[e],r[e]);return t},E=T(A.halo);k.bindVertexArray(j.empty),k.uniform4f(E.uSpot,2*s.x/H[3]-1,1-2*(s.y/H[4])-.12,1.25*s.S/H[3],1.05*s.S/H[4]),k.drawArrays(k.TRIANGLE_STRIP,0,4);let D=t<9.6?[v(7.2,-8.6,(t-1.4)/8.2),0,2.4,-1,Math.min(_(1.4,2.6,t),1-_(8.2,9.5,t))]:[v(-8.6,7.2,(t-9.8)/6),0,3.1,1,Math.min(_(9.9,10.9,t),1-_(14.6,15.7,t))];if(E=T(A.dots),k.uniform1i(E.uPos,0),k.uniform1i(E.uCol,1),k.uniform2i(E.uGrid,j.w,j.h),k.uniform2i(E.uStep,w[0],w[1]),k.uniform3fv(E.uRounds,h),k.uniform3fv(E.uCam,p),k.uniform1f(E.uT,t),k.uniform1f(E.uL,16),k.uniform1f(E.uEnd,ee),k.uniform1f(E.uCell,s.S*o*(m[2]-m[0])/j.w),k.uniform4f(E.uCarX,D[0],D[1],D[2],D[3]),k.uniform1f(E.uRide,D[4]),k.uniform1f(E.uSeed,o*g(s.S/857,.62,1.25)),k.uniform1f(E.uThin,92*s.S/(j.w*j.h)*Math.sqrt(w[0]*w[1])),k.uniform3fv(E.uSide,re.right),k.uniform3fv(E.uTop,re.up),k.uniform1i(E.uRow,0),k.drawArraysInstanced(k.TRIANGLE_STRIP,0,4,Math.floor(j.w/w[0])*Math.floor(j.h/w[1])),k.uniform1i(E.uRow,j.h),k.uniform2i(E.uGrid,j.w,j.cars),k.uniform2i(E.uStep,4,4),k.uniform1f(E.uThin,2.9*s.S/((j.w>>2)*(j.cars>>2))),k.drawArraysInstanced(k.TRIANGLE_STRIP,0,4,(j.w>>2)*(j.cars>>2)),r.dark){let{data:e,b:n,v:i}=j.glow,a=1-_(ee,14.2,t);tn.forEach(([n,i,o,s,c,l],u)=>{e.set([n,i,o,s,...r.cWarm.map((e,t)=>v(e,r.cWarm2[t],.45)),l*_(c,c+1.4,t)*a],u*8)}),E=T(A.glow),k.uniform1f(E.uScale,s.S*o),k.bindVertexArray(i),k.bindBuffer(k.ARRAY_BUFFER,n),k.bufferSubData(k.ARRAY_BUFFER,0,e,0,tn.length*8),k.drawArraysInstanced(k.TRIANGLE_STRIP,0,4,tn.length)}let O=dt(t,r),{data:M,b:N,v:F}=j.wire,I=Math.min(O.length,180);for(let e=0;e<I;e++)M.set(O[e],e*12);return T(A.wire),k.bindVertexArray(F),k.bindBuffer(k.ARRAY_BUFFER,N),k.bufferSubData(k.ARRAY_BUFFER,0,M,0,I*12),k.drawArraysInstanced(k.TRIANGLE_STRIP,0,4,I),k.bindVertexArray(null),!0}function nn(e){L=T.requestAnimationFrame(nn);let t=R?e-R:16.7;R=e;let n=Math.min(t,80)/1e3;z=(z+n)%16,V+=(B-V)*Math.min(1,n*5);let r=T.performance.now();K(z),W.cpu+=(T.performance.now()-r-W.cpu)*.06,t<400&&(W.sum+=t,W.worst=Math.max(W.worst,t),++W.frames>=45||W.sum>900&&W.frames>3)&&(W.ms=W.sum/W.frames,W.fps=1e3/W.ms,ln(W.ms),W.frames=W.sum=0)}let rn=P,an=y===void 0,q=0,J=0,on=0,Y=null,X=!1,sn=8,Z=0,cn=12;function ln(e){let t=l.length-1;if(Y){let t=e>Y.before*.92&&e<40;if(t&&++on<2)return;t&&(P=Y.from,Z=cn,cn*=3),Y=null,on=q=0}else Z&&Z--,J=e<18?J+1:e>21?0:J,X&&J>8&&(sn=8),an&&J>sn&&(J=0,X=P>rn)&&P--,e<=21?q=0:++q<2||(an&&P<t&&(!Z||X||e>55)?(Y={from:P,before:e},X&&(sn*=3),X=!1,P=e>55?t:P+1):e>55&&q>2&&le(`太慢`))}let Q=()=>{T.cancelAnimationFrame(L),L=0};function $(){if(N||M===`gone`||M===`loading`)return;let e=!F&&I&&!w.hidden&&!D.matches;e&&!L?(R=W.frames=W.sum=q=J=on=0,Y=null,L=T.requestAnimationFrame(nn)):e||Q()}let un=()=>{M===`ready`&&!L&&(D.matches&&(z=ie),K(z))},dn=new T.IntersectionObserver(([e])=>{I=e.isIntersecting,$()},{rootMargin:`60px`});dn.observe(t);let er=new T.ResizeObserver(un);er.observe(t);let tr=new T.MutationObserver(()=>{A&&(et(),ot().then(e=>e&&un()))});for(let e=t;e;e=e.parentElement)tr.observe(e,{attributes:!0,attributeFilter:[`data-theme`]});let nr=()=>$(),rr=()=>{$(),un()},ir=e=>{e.preventDefault(),le(`顯示晶片把畫布收走了`)};return w.addEventListener(`visibilitychange`,nr),D.addEventListener(`change`,rr),E.addEventListener(`webglcontextlost`,ir),async function(){if(!(k=E.getContext(`webgl2`,{alpha:!0,antialias:!1,depth:!1,premultipliedAlpha:!0,powerPreference:`high-performance`,failIfMajorPerformanceCaveat:!0})))throw Error(`沒有 WebGL2`);let t=String(k.getParameter(k.RENDERER));if(/^WebKit/.test(t)){let e=k.getExtension(`WEBGL_debug_renderer_info`);e&&(t=String(k.getParameter(e.UNMASKED_RENDERER_WEBGL)))}if(/swiftshader|llvmpipe|basic render|software/i.test(t))throw Error(`顯示晶片是軟體模擬的`);if(!k.getExtension(`EXT_color_buffer_float`)&&!k.getExtension(`EXT_color_buffer_half_float`))throw Error(`不能畫進浮點數的圖`);let o=Object.fromEntries(Object.entries({bake:e,halo:n,dots:r,wire:i,glow:a}).map(([e,t])=>[e,tt(t)])),s=k.getExtension(`KHR_parallel_shader_compile`);if(k.flush(),s)for(let e=0;e<900&&!N&&Object.values(o).some(e=>!k.getProgramParameter(e.p,s.COMPLETION_STATUS_KHR));e++)await new Promise(e=>T.setTimeout(e,8));if(N)return;Object.entries(o).forEach(nt),A=o;let[c,l]=oe,u=Math.round(l*.16),d=l+u,f=null,p=k.createFramebuffer(),m=rt(k.RGBA8,0,c,d);k.bindFramebuffer(k.FRAMEBUFFER,p),k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT1,k.TEXTURE_2D,m,0);for(let e of[k.RGBA32F,k.RGBA16F])if(f&&k.deleteTexture(f),f=rt(e,0,c,d),k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,f,0),k.checkFramebufferStatus(k.FRAMEBUFFER)===k.FRAMEBUFFER_COMPLETE)break;if(k.checkFramebufferStatus(k.FRAMEBUFFER)!==k.FRAMEBUFFER_COMPLETE)throw Error(`不能畫進浮點數的圖`);k.bindFramebuffer(k.FRAMEBUFFER,null),j={flat:p,pos:f,col:m,w:c,h:l,cars:u,all:d,empty:k.createVertexArray(),wire:it(new Float32Array(2160),[3,3,4,2]),glow:it(new Float32Array(320),[4,4])}}().then(async()=>{N||(et(),await ot(),N||(M=`ready`,D.matches&&(z=ie),K(z),W.up=T.performance.now()-ce,E.style.opacity=`1`,U(!0),C?.(`ready`),$()))}).catch(le),{ready:se,pause(){F=!0,Q()},resume(){F=!1,$()},setProgress(e){B=g(+e||0),L||(V=B,un())},renderAt(e,t=0){return B=V=t,z=e,M===`ready`&&K(e)},stats:()=>({state:M,tier:P,fps:+W.fps.toFixed(1),frameMs:+W.ms.toFixed(2),cpuMs:+W.cpu.toFixed(2),worstMs:+W.worst.toFixed(1),startMs:+W.up.toFixed(0),dots:j?j.w*j.h:0,width:E.width,height:E.height,running:!!L}),dispose(){N=!0,Q(),U(!1),dn.disconnect(),er.disconnect(),tr.disconnect(),w.removeEventListener(`visibilitychange`,nr),D.removeEventListener(`change`,rr),E.removeEventListener(`webglcontextlost`,ir),k?.getExtension(`WEBGL_lose_context`)?.loseContext(),E.remove(),G.remove()}}}export{o as LOOP,s as POSTER,C as default,C as mount};