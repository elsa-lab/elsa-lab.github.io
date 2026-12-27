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
in vec2 vP; in vec4 vInk; out vec4 o; void main(){ float d = dot(vP, vP), a = max(0., 1. - d); a = a * a * a * vInk.a; o = vec4(vInk.rgb * a, 0.); }`],o={cBg:[`--c-bg`,`#05080F`,`#F1F4F8`],cSky:[`--sky-horizon`,`#0D3355`,`#C9D8E8`],cHalo:[`--sky-halo`,`#3E86D8`,`#8FB2DC`],cBlue:[`--topic-hpc`,`#8FB4FF`,`#2F53A0`],cTrail:[`--c-trail`,`#BFE0FF`,`#3E5F86`],cHot:[`--c-hot`,`#FF9077`,`#B2402A`],cCore:[`--c-core`,`#FFFFFF`,`#0D1524`],cCv:[`--topic-cv`,`#5FD4E8`,`#0A6F88`],cWarm:[`--dawn-5`,`#FFD9A8`,`#FBE7CC`],cWarm2:[`--dawn-4`,`#C98F7C`,`#F0C7B4`],cInk:[`--elsa-accent`,`#2F53A0`,`#2F53A0`]},s=[{dpr:2,step:[1,1]},{dpr:1.5,step:[1,1]},{dpr:1.25,step:[2,1]},{dpr:1,step:[2,2]},{dpr:1,step:[4,2]}],c=6,l=[8,1.9,13],u=[-.2,3.35,0],d=[-5,.72,3.2],f=[-.46,-.32,.53,.52],p=[2.4,5.4,8.2],m=13.2,h=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),g=(e,t,n)=>{let r=h((n-e)/(t-e));return r*r*(3-2*r)},_=(e,t,n)=>e+(t-e)*n,ee=(e,t)=>e.map((e,n)=>e-t[n]),v=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],y=e=>{let t=Math.hypot(...e);return e.map(e=>e/t)},b=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],x=(e,t,n)=>e.map((e,r)=>e+t[r]*n),te=(e,t)=>{let n=y(ee(t,e)),r=y(b(n,[0,1,0]));return{eye:e,front:n,right:r,up:b(r,n)}},ne=te(l,u);function S(t,y={}){let{theme:b,quality:S,focus:C,onState:w}=y,T=y.still??6.4,E=t.ownerDocument,D=E.defaultView,O=E.createElement(`canvas`);O.setAttribute(`aria-hidden`,`true`),O.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .6s var(--ease,cubic-bezier(.16,1,.3,1))`,D.getComputedStyle(t).position===`static`&&(t.style.position=`relative`),t.append(O);let k=D.matchMedia(`(prefers-reduced-motion: reduce)`),A=D.matchMedia(`(max-width: 47.99rem), (pointer: coarse)`).matches,j=null,M=null,N=null,re=null,P=`loading`,F=!1,I=S??+!!A,L=!1,R=!0,z=0,B=0,V=y.start??T,H=h(+y.progress||0),U=H,W=[0,0,1,1,1],ie=y.grid??(A?t.clientWidth>600?[700,554]:[520,412]:[860,681]),G,ae=new Promise(e=>{G=e}),oe=D.performance.now(),K={frames:0,sum:0,fps:0,ms:0,cpu:0,worst:0,up:0},se=e=>{F||P===`gone`||(P=`gone`,ln(),O.style.opacity=`0`,G(!1),w?.(`gone`,e),t.dispatchEvent(new D.CustomEvent(`fx:gone`,{detail:{reason:String(e?.message??e)}})))},q=E.createElement(`i`);q.hidden=!0,t.append(q);let ce=(e,t)=>{q.style.color=``,q.style.color=`var(${e}, ${t})`;let n=D.getComputedStyle(q).color;return n.match(/[\d.]+/g).map(Number).slice(0,3).map(e=>e/(/^color\(/.test(n)?1:255))},le=()=>b??t.closest(`[data-theme]`)?.dataset.theme??E.documentElement.dataset.theme??`dark`;function ue(){let e=le()!==`light`,t={dark:e};for(let[n,r]of Object.entries(o))t[n]=ce(r[0],r[e?1:2]);re=t}function de([e,t]){let n=j.createProgram(),r=[[j.VERTEX_SHADER,e],[j.FRAGMENT_SHADER,t]].map(([e,t])=>{let r=j.createShader(e);return j.shaderSource(r,t),j.compileShader(r),j.attachShader(n,r),r});return j.linkProgram(n),{p:n,list:r,u:null}}let et=([e,t])=>{if(!j.getProgramParameter(t.p,j.LINK_STATUS))throw Error(`著色器 ${e} 編不過：${t.list.map(e=>j.getShaderInfoLog(e)).join(` `).trim()||j.getProgramInfoLog(t.p)}`);t.u={};for(let e=0,n=j.getProgramParameter(t.p,j.ACTIVE_UNIFORMS);e<n;e++){let n=j.getActiveUniform(t.p,e).name;t.u[n.replace(`[0]`,``)]=j.getUniformLocation(t.p,n)}t.list.forEach(e=>j.deleteShader(e))},tt=(e,t,n,r)=>{let i=j.createTexture();j.bindTexture(j.TEXTURE_2D,i),j.texStorage2D(j.TEXTURE_2D,1,e,n,r);for(let e of[j.TEXTURE_MIN_FILTER,j.TEXTURE_MAG_FILTER])j.texParameteri(j.TEXTURE_2D,e,j.NEAREST);return i},nt=(e,t)=>{let n=j.createVertexArray(),r=j.createBuffer(),i=t.reduce((e,t)=>e+t)*4;j.bindVertexArray(n),j.bindBuffer(j.ARRAY_BUFFER,r),j.bufferData(j.ARRAY_BUFFER,e,j.DYNAMIC_DRAW);let a=0;return t.forEach((e,t)=>{j.enableVertexAttribArray(t),j.vertexAttribPointer(t,e,j.FLOAT,!1,i,a),j.vertexAttribDivisor(t,1),a+=e*4}),j.bindVertexArray(null),{v:n,b:r,data:e}},rt=0;async function it(){let e=++rt;for(let t=0;t<c;t++){if(t&&await new Promise(e=>D.setTimeout(e,0)),F||e!==rt||j.isContextLost())return!1;at(t)}return!0}function at(e){let{u:t}=M.bake,n=re;j.useProgram(M.bake.p),j.bindFramebuffer(j.FRAMEBUFFER,N.flat),j.drawBuffers([j.COLOR_ATTACHMENT0,j.COLOR_ATTACHMENT1]),j.disable(j.BLEND),j.bindVertexArray(N.empty);for(let e of[`cCool`,`cWarm`,`cWarm2`,`cSky`,`cHalo`,`cInk`])t[e]&&j.uniform3fv(t[e],n[e===`cCool`?`cCv`:e]);j.uniform1f(t.uDark,+!!n.dark),j.uniform3fv(t.uRounds,p);let r=(e,n,r,i,a,o=0,s=1)=>{let c=Math.round(i*o),l=Math.round(i*s);j.viewport(0,r,N.w,i),j.enable(j.SCISSOR_TEST),j.scissor(0,r+c,N.w,l-c),j.uniform3fv(t.uEye,e.eye),j.uniform3fv(t.uRight,e.right),j.uniform3fv(t.uUp,e.up),j.uniform3fv(t.uFront,e.front),j.uniform2f(t.uGrid,N.w,i),j.uniform4fv(t.uWindow,n),j.uniform1f(t.uCar,a),j.uniform2f(t.uFrom,0,r),j.drawArrays(j.TRIANGLES,0,3)};r(ne,f,0,N.h,0,e/c,(e+1)/c),e||r(te([6.4,2.6,9],[0,.75,0]),[-.19,-.075,.19,.075],N.h,N.cars,1),j.disable(j.SCISSOR_TEST),j.bindFramebuffer(j.FRAMEBUFFER,null)}function ot(){let e=t.clientWidth,n=t.clientHeight,r=y.dpr??Math.min(D.devicePixelRatio||1,s[I].dpr),i=Math.max(2,Math.round(e*r)),a=Math.max(2,Math.round(n*r));return(O.width!==i||O.height!==a)&&(O.width=i,O.height=a),W=[i,a,i/Math.max(1,e),e,n],e>0&&n>0}function st(){let[,,,e,t]=W,n=e/t,r=n<=.9&&C!==`center`?`low`:C??(n>1.8?`right`:`center`),i=Math.max(e,1.6*t),a=Math.max(t,e*4/3);return r===`low`?{x:e*.5,y:t*.5+a*.155,S:Math.min(a*.7,e*1.15),ax:-.052,ay:.115}:r===`right`||r===`left`?{x:r===`left`?e*.3:e*.7+i*.015,y:t*.5,S:Math.min(t*1.19,.595*i),ax:.03,ay:.115,edge:r===`right`?n>1.8?-.2:-.25:null}:{x:e*.5,y:t*.5,S:Math.min(t*1.2,e),ax:-.06,ay:.115}}function ct(e,t){let[n,r,i]=W,a=t.S*i,o=t.x*i-t.ax*a,s=t.y*i+t.ay*a,c=new Float32Array(16),l=t=>[t[0],t[1],t[2],-v(t,e.eye)],u=l(e.right),d=l(e.up),f=l(e.front);for(let e=0;e<4;e++)c[e*4]=u[e]*2*a/n+f[e]*(2*o/n-1),c[e*4+1]=d[e]*2*a/r+f[e]*(1-2*s/r),c[e*4+2]=0,c[e*4+3]=f[e];return c}function lt(e,t){let n=[],r=1-g(m,14.799999999999999,e),i=[g(p[0]+.4,p[0]+2,e),g(p[1]+.4,p[1]+2,e),g(p[2]+.4,p[2]+2,e)],a=1-(.42*i[0]+.33*i[1]+.25*i[2])*r,o=i[2]*r,s=(e,t,r,i,a,o,s)=>{let c=te(e,[e[0]+Math.sin(t)*Math.cos(r),e[1]+Math.sin(r),e[2]-Math.cos(t)*Math.cos(r)]),l=x(e,c.front,.72*i),u=[[-1,-.7],[1,-.7],[1,.7],[-1,.7]].map(([e,t])=>x(x(l,c.right,e*.46*i),c.up,t*.46*i));u.forEach((t,r)=>{let i=u[(r+1)%4];n.push([...e,...t,...a,o*.8,s,0],[...t,...i,...a,o,s,0])});let d=x(l,c.up,.46*i);n.push([...u[3],...d,...a,o*.9,s,0],[...d,...u[2],...a,o*.9,s,0])},c=[.46,.22];for(let n=0;n<7;n++){let r=n*2.39996,i=Math.sqrt((n+.6)/7),o=Math.sin(e/16*Math.PI*2*(2+n%3)+n*1.7),l=a;if(l<.01)break;s([d[0]+Math.cos(r)*i*1.7*l+.12*o*l+.5*l,d[1]+.45*l+Math.sin(r*1.7)*i*.8*l,d[2]+Math.sin(r)*i*1.3*l],c[0]+Math.sin(r*1.3)*.42*l+.05*o*l,c[1]+Math.cos(r*2.1)*.24*l,.86,t.dark?t.cTrail:t.cInk,.3*Math.min(1,a*3),1.1)}let l=t.dark?t.cCv.map(e=>_(e,1,.35)):t.cCv;return s(d,c[0],c[1],1,l,.18+.82*o,1.2+.9*o),ut.forEach((t,i)=>{let a=g(p[2]+1.3+i*.13,p[2]+2.1+i*.13,e)*r;a>.01&&n.push([...d,...d.map((e,n)=>_(e,t[n],a)),...l,.46*a,1,.45],[...t,...t,...l,a,4.6,0])}),n}let ut=[[-6.42,3.6,.1],[-3.9,1.6,.1],[-1.3,3.2,.1],[1.4,2.86,.4],[1.4,5.8,.4],[3.2,6.5,.6]],dt=[[1.4,1.5,.4,1.9,p[0]+.7,.42],[3.66,6.5,.6,1.1,p[0]+.9,.36],[3.66,5.2,.5,1.2,p[1]+.8,.3],...[0,1,2,3,4].map(e=>[e*1.3-5.85,.9,.1,1.05,p[[1,0,1,0,2][e]]+.8,.26])];function J(e){if(!N||j.isContextLost()||!ot())return!1;let t=(e%16+16)%16,n=t/16*Math.PI*2,r=re,[i,a,c]=W,v=st(),y=U,b=.03*Math.sin(n-.6)-.1*y,x=.008*Math.sin(n*2+1)+.05*y,S=ee(l,u),C=Math.cos(b),w=Math.sin(b),T=ct(te([S[0]*C+S[2]*w,S[1]+x*15,S[2]*C-S[0]*w].map(e=>e*(1-.06*y)).map((e,t)=>e+u[t]),u),v),E=s[I].step;j.viewport(0,0,i,a),j.clearColor(0,0,0,0),j.clear(j.COLOR_BUFFER_BIT),j.enable(j.BLEND),j.blendFunc(j.ONE,j.ONE_MINUS_SRC_ALPHA),j.activeTexture(j.TEXTURE0),j.bindTexture(j.TEXTURE_2D,N.pos),j.activeTexture(j.TEXTURE1),j.bindTexture(j.TEXTURE_2D,N.col);let D=e=>{let{u:t}=e;j.useProgram(e.p),t.uVP&&j.uniformMatrix4fv(t.uVP,!1,T),t.uRes&&j.uniform2f(t.uRes,i,a),t.uDpr&&j.uniform1f(t.uDpr,c),t.uDark&&j.uniform1f(t.uDark,+!!r.dark),t.uIn&&j.uniform1f(t.uIn,1),t.uEdge&&j.uniform2f(t.uEdge,v.edge??-9,(v.edge??-9)+(e===M.wire?.05:.15));for(let e in o)t[e]&&j.uniform3fv(t[e],r[e]);return t},O=D(M.halo);j.bindVertexArray(N.empty),j.uniform4f(O.uSpot,2*v.x/W[3]-1,1-2*(v.y/W[4])-.12,1.25*v.S/W[3],1.05*v.S/W[4]),j.drawArrays(j.TRIANGLE_STRIP,0,4);let k=t<9.6?[_(7.2,-8.6,(t-1.4)/8.2),0,2.4,-1,Math.min(g(1.4,2.6,t),1-g(8.2,9.5,t))]:[_(-8.6,7.2,(t-9.8)/6),0,3.1,1,Math.min(g(9.9,10.9,t),1-g(14.6,15.7,t))];if(O=D(M.dots),j.uniform1i(O.uPos,0),j.uniform1i(O.uCol,1),j.uniform2i(O.uGrid,N.w,N.h),j.uniform2i(O.uStep,E[0],E[1]),j.uniform3fv(O.uRounds,p),j.uniform3fv(O.uCam,d),j.uniform1f(O.uT,t),j.uniform1f(O.uL,16),j.uniform1f(O.uEnd,m),j.uniform1f(O.uCell,v.S*c*(f[2]-f[0])/N.w),j.uniform4f(O.uCarX,k[0],k[1],k[2],k[3]),j.uniform1f(O.uRide,k[4]),j.uniform1f(O.uSeed,c*h(v.S/857,.62,1.25)),j.uniform1f(O.uThin,92*v.S/(N.w*N.h)*Math.sqrt(E[0]*E[1])),j.uniform3fv(O.uSide,ne.right),j.uniform3fv(O.uTop,ne.up),j.uniform1i(O.uRow,0),j.drawArraysInstanced(j.TRIANGLE_STRIP,0,4,Math.floor(N.w/E[0])*Math.floor(N.h/E[1])),j.uniform1i(O.uRow,N.h),j.uniform2i(O.uGrid,N.w,N.cars),j.uniform2i(O.uStep,4,4),j.uniform1f(O.uThin,2.9*v.S/((N.w>>2)*(N.cars>>2))),j.drawArraysInstanced(j.TRIANGLE_STRIP,0,4,(N.w>>2)*(N.cars>>2)),r.dark){let{data:e,b:n,v:i}=N.glow,a=1-g(m,14.2,t);dt.forEach(([n,i,o,s,c,l],u)=>{e.set([n,i,o,s,...r.cWarm.map((e,t)=>_(e,r.cWarm2[t],.45)),l*g(c,c+1.4,t)*a],u*8)}),O=D(M.glow),j.uniform1f(O.uScale,v.S*c),j.bindVertexArray(i),j.bindBuffer(j.ARRAY_BUFFER,n),j.bufferSubData(j.ARRAY_BUFFER,0,e,0,dt.length*8),j.drawArraysInstanced(j.TRIANGLE_STRIP,0,4,dt.length)}let A=lt(t,r),{data:P,b:F,v:L}=N.wire,R=Math.min(A.length,180);for(let e=0;e<R;e++)P.set(A[e],e*12);return D(M.wire),j.bindVertexArray(L),j.bindBuffer(j.ARRAY_BUFFER,F),j.bufferSubData(j.ARRAY_BUFFER,0,P,0,R*12),j.drawArraysInstanced(j.TRIANGLE_STRIP,0,4,R),j.bindVertexArray(null),!0}function en(e){z=D.requestAnimationFrame(en);let t=B?e-B:16.7;B=e;let n=Math.min(t,80)/1e3;V=(V+n)%16,U+=(H-U)*Math.min(1,n*5);let r=D.performance.now();J(V),K.cpu+=(D.performance.now()-r-K.cpu)*.06,t<400&&(K.sum+=t,K.worst=Math.max(K.worst,t),++K.frames>=45||K.sum>900&&K.frames>3)&&(K.ms=K.sum/K.frames,K.fps=1e3/K.ms,cn(K.ms),K.frames=K.sum=0)}let tn=I,nn=S===void 0,Y=0,X=0,rn=0,Z=null,Q=!1,an=8,on=0,sn=12;function cn(e){let t=s.length-1;if(Z){let t=e>Z.before*.92&&e<40;if(t&&++rn<2)return;t&&(I=Z.from,on=sn,sn*=3),Z=null,rn=Y=0}else on&&on--,X=e<18?X+1:e>21?0:X,Q&&X>8&&(an=8),nn&&X>an&&(X=0,Q=I>tn)&&I--,e<=21?Y=0:++Y<2||(nn&&I<t&&(!on||Q||e>55)?(Z={from:I,before:e},Q&&(an*=3),Q=!1,I=e>55?t:I+1):e>55&&Y>2&&se(`太慢`))}let ln=()=>{D.cancelAnimationFrame(z),z=0};function $(){if(F||P===`gone`||P===`loading`)return;let e=!L&&R&&!E.hidden&&!k.matches;e&&!z?(B=K.frames=K.sum=Y=X=rn=0,Z=null,z=D.requestAnimationFrame(en)):e||ln()}let un=()=>{P===`ready`&&!z&&(k.matches&&(V=T),J(V))},dn=new D.IntersectionObserver(([e])=>{R=e.isIntersecting,$()},{rootMargin:`60px`});dn.observe(t);let er=new D.ResizeObserver(un);er.observe(t);let tr=new D.MutationObserver(()=>{M&&(ue(),it().then(e=>e&&un()))});for(let e=t;e;e=e.parentElement)tr.observe(e,{attributes:!0,attributeFilter:[`data-theme`]});let nr=()=>$(),rr=()=>{$(),un()},ir=e=>{e.preventDefault(),se(`顯示晶片把畫布收走了`)};return E.addEventListener(`visibilitychange`,nr),k.addEventListener(`change`,rr),O.addEventListener(`webglcontextlost`,ir),async function(){if(!(j=O.getContext(`webgl2`,{alpha:!0,antialias:!1,depth:!1,premultipliedAlpha:!0,powerPreference:`high-performance`,failIfMajorPerformanceCaveat:!0})))throw Error(`沒有 WebGL2`);let t=String(j.getParameter(j.RENDERER));if(/^WebKit/.test(t)){let e=j.getExtension(`WEBGL_debug_renderer_info`);e&&(t=String(j.getParameter(e.UNMASKED_RENDERER_WEBGL)))}if(/swiftshader|llvmpipe|basic render|software/i.test(t))throw Error(`顯示晶片是軟體模擬的`);if(!j.getExtension(`EXT_color_buffer_float`)&&!j.getExtension(`EXT_color_buffer_half_float`))throw Error(`不能畫進浮點數的圖`);let o=Object.fromEntries(Object.entries({bake:e,halo:n,dots:r,wire:i,glow:a}).map(([e,t])=>[e,de(t)])),s=j.getExtension(`KHR_parallel_shader_compile`);if(j.flush(),s)for(let e=0;e<900&&!F&&Object.values(o).some(e=>!j.getProgramParameter(e.p,s.COMPLETION_STATUS_KHR));e++)await new Promise(e=>D.setTimeout(e,8));if(F)return;Object.entries(o).forEach(et),M=o;let[c,l]=ie,u=Math.round(l*.16),d=l+u,f=null,p=j.createFramebuffer(),m=tt(j.RGBA8,0,c,d);j.bindFramebuffer(j.FRAMEBUFFER,p),j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT1,j.TEXTURE_2D,m,0);for(let e of[j.RGBA32F,j.RGBA16F])if(f&&j.deleteTexture(f),f=tt(e,0,c,d),j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,f,0),j.checkFramebufferStatus(j.FRAMEBUFFER)===j.FRAMEBUFFER_COMPLETE)break;if(j.checkFramebufferStatus(j.FRAMEBUFFER)!==j.FRAMEBUFFER_COMPLETE)throw Error(`不能畫進浮點數的圖`);j.bindFramebuffer(j.FRAMEBUFFER,null),N={flat:p,pos:f,col:m,w:c,h:l,cars:u,all:d,empty:j.createVertexArray(),wire:nt(new Float32Array(2160),[3,3,4,2]),glow:nt(new Float32Array(320),[4,4])}}().then(async()=>{F||(ue(),await it(),F||(P=`ready`,k.matches&&(V=T),J(V),K.up=D.performance.now()-oe,O.style.opacity=`1`,G(!0),w?.(`ready`),$()))}).catch(se),{ready:ae,pause(){L=!0,ln()},resume(){L=!1,$()},setProgress(e){H=h(+e||0),z||(U=H,un())},renderAt(e,t=0){return H=U=t,V=e,P===`ready`&&J(e)},stats:()=>({state:P,tier:I,fps:+K.fps.toFixed(1),frameMs:+K.ms.toFixed(2),cpuMs:+K.cpu.toFixed(2),worstMs:+K.worst.toFixed(1),startMs:+K.up.toFixed(0),dots:N?N.w*N.h:0,width:O.width,height:O.height,running:!!z}),dispose(){F=!0,ln(),G(!1),dn.disconnect(),er.disconnect(),tr.disconnect(),E.removeEventListener(`visibilitychange`,nr),k.removeEventListener(`change`,rr),O.removeEventListener(`webglcontextlost`,ir),j?.getExtension(`WEBGL_lose_context`)?.loseContext(),O.remove(),q.remove()}}}var C=(e,t)=>S(e,{...t});export{C as mount};