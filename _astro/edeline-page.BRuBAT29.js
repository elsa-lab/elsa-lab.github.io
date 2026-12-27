var e=Math.PI*2,t=t=>{let n=e*t/22;return .62+.1*Math.sin(3*n+1)+.06*Math.sin(7*n+2)},n=(t,n)=>{let r=e*t/22;return .05*Math.sin(3*r+n*1.7)+.04*Math.sin(5*r-n*2.3)},r=(e,t,n)=>{let r=c((n-e)/(t-e));return r*r*(3-2*r)},i=(e,i)=>{let a=Math.abs(i)-t(e);return a<0?0:.1*r(0,.14,a)+.07*r(.1,1.6,a)+n(e,i)*r(.3,1.6,a)},a=e=>(e%2?.2:-.2)+.05*Math.sin(e*2.7),o={grass:0,teal:1,green:2,lime:3,coral:4,violet:5,pink:6,amber:7,blue:8,trail:9,stone:10,trunk:11,lamp:12,core:13},s=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296};function c(e,t=0,n=1){return Math.min(n,Math.max(t,e))}var l=e=>e-22*Math.round(e/22),u=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],d=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]},f=(e,t,n)=>e+(t-e)*n,p=[{s:1.6,hue:[`coral`,`pink`]},{s:6,hue:[`teal`,`blue`]},{s:10.4,hue:[`amber`,`lime`]},{s:14.8,hue:[`violet`,`pink`]},{s:19.2,hue:[`green`,`teal`]}],m=[[1.2,2.15,4.1,`round`,0,1.15],[2.6,-1.85,3.1,`cloud`,0,.9],[5.2,2.2,4,`willow`,1,1.1],[6.9,-1.8,3.3,`cypress`,1,.75],[9.6,-1.9,3.3,`round`,2,.9],[10.9,2.3,4.3,`round`,2,1.15],[13.9,1.85,3,`cloud`,3,.85],[15.3,-2.2,4.2,`round`,3,1.1],[18.2,2.1,4.1,`willow`,4,1.1],[19.7,-1.8,3.4,`cypress`,4,.75],[3.7,4.1,4.6,`pine`,4,.6],[8.3,3.9,4.4,`cloud`,0,.6],[12.4,4.4,4.8,`pine`,1,.6],[16.6,4,4.7,`round`,2,.6],[21.2,4.3,4.6,`cypress`,3,.5],[4,-4.2,4.6,`round`,3,.55],[11.8,-4,4.8,`pine`,4,.55],[17.5,-4.3,4.6,`cloud`,1,.55]];function h(t,n,i,a){let o=[],s=[],l=[],p=()=>{let n=t()*2-1,r=t()*e,i=Math.sqrt(1-n*n);return[Math.cos(r)*i,n,Math.sin(r)*i]},m=(e,n,r,i,a,s,c,l,f,p)=>{let m=[e],h=d(n),g=e;for(let e=0;e<l;e++)h=d([h[0]+(t()-.5)*s,h[1]+(t()-.5)*s*.6+c,h[2]+(t()-.5)*s]),g=u(g,h,r/l),m.push(g);return o.push({pts:m,r0:i,r1:a,u0:f,u1:p}),{end:g,dir:h,pts:m}},h=(e,t,n)=>{let r=Math.abs(e[1])<.9?[0,1,0]:[1,0,0],i=d([e[1]*r[2]-e[2]*r[1],e[2]*r[0]-e[0]*r[2],e[0]*r[1]-e[1]*r[0]]),a=[e[1]*i[2]-e[2]*i[1],e[2]*i[0]-e[0]*i[2],e[0]*i[1]-e[1]*i[0]],o=Math.cos(t),s=Math.sin(t);return[0,1,2].map(t=>e[t]*o+(i[t]*Math.cos(n)+a[t]*Math.sin(n))*s)},g=()=>.052+.03*t(),_=(e,n,i,a,o,s=1)=>{for(let u=0;u<i;u++){let i=p(),u=.45+.62*Math.sqrt(t()),f=[e[0]+i[0]*n*u,e[1]+i[1]*n*u*s,e[2]+i[2]*n*u],m=[f[0]-a[0],f[1]-a[1],f[2]-a[2]],h=Math.hypot(...m)/o,_=d([i[0]*.9+m[0]/o*.9,i[1]*.9+m[1]/o*.8+.18,i[2]*.9+m[2]/o*.9]);l.push([f,_,c(.22+.62*r(.2,1.05,h)+.24*i[1]*u),g(),t()<.8?0:1,.3+.7*c(h)])}};if(n===`round`){let e=m([0,0,0],[(t()-.5)*.24,1,(t()-.5)*.2],.36*i,.034*i,.017*i,.16,.05,6,0,.35),n=[];for(let r=0;r<6;r++){let a=m(e.pts[Math.min(6,4+r%3)],h(e.dir,.5+.42*t(),r*2.4+t()*.5),(.25+.07*t())*i,.016*i,.009*i,.3,.05,5,.35,.62);for(let e=0;e<3;e++){let r=m(a.pts[3+e%3],h(a.dir,.35+.45*t(),e*2.2+t()),(.13+.06*t())*i,.008*i,.0035*i,.35,.06,4,.62,.95);n.push(r.end),s.push(r.end),e&&n.push(r.pts[2])}}let r=n.reduce((e,t)=>u(e,t,1/n.length),[0,0,0]),o=Math.max(...n.map(e=>Math.hypot(e[0]-r[0],e[1]-r[1],e[2]-r[2])))+.08*i;for(let e of n)_(e,(.082+.036*t())*i,Math.round(a/n.length),r,o,.86)}else if(n===`cloud`){let e=m([0,0,0],[(t()-.5)*.7,1,(t()-.5)*.3],.82*i,.03*i,.009*i,.5,.12,9,0,.6),n=[];for(let r=0;r<6;r++){let a=e.pts[Math.min(9,3+r)],o=r*2.5+t()*.6,s=r===5?.02:.24-.026*r,c=m(a,[Math.cos(o),.22,Math.sin(o)],s*i,.011*i,.005*i,.2,.05,4,.5,.92);n.push([c.end,(.17-.012*r)*i])}for(let[e,r]of n){_(u(e,[0,.05*i,0]),r,Math.round(a/n.length),u(e,[0,-.05*i,0]),r*1.05,.42);for(let n=0;n<3;n++){let a=n*2.1+t();s.push(u(e,[Math.cos(a)*r*.6,.07*i,Math.sin(a)*r*.6]))}}}else if(n===`willow`){let n=m([0,0,0],[(t()-.5)*.3,1,0],.46*i,.036*i,.018*i,.2,.05,6,0,.35),r=[];for(let e=0;e<9;e++){let a=m(n.pts[4+e%3],h([0,1,0],.5+.4*t(),e*2.4),(.34+.1*t())*i,.012*i,.002*i,.24,-.11,6,.35,.8);r.push(a),s.push(a.end,a.pts[4])}let o=Math.round(a/92);for(let n=0;n<92;n++){let a=r[n%r.length].pts[2+n%5],s=t()*e,c=(.34+.3*t())*i,u=(.05+.13*t())*i,p=Math.max(.16,a[1]-c);for(let e=0;e<o;e++){let n=e/o,r=Math.sqrt(n)*u,c=f(a[1]+.03*i*Math.sin(n*3),p,n*n*.55+n*.45),m=(t()-.5)*.09;l.push([[a[0]+Math.cos(s)*r+m,c,a[2]+Math.sin(s)*r+m*.6],d([Math.cos(s)+m*6,.55-.5*n,Math.sin(s)]),.9-.42*n+.1*t(),g()*.86,t()<.8?0:1,.25+.75*n])}}}else if(n===`cypress`){m(m([0,0,0],[0,1,0],.26*i,.022*i,.0075*i,.05,.1,3,0,.2).end,[0,1,0],.68*i,.0075*i,.003*i,.05,.1,6,.2,.9);for(let e=0;e<14;e++){let t=.2+.78*e/14,n=e*2.4;m([0,t*i-.08*i,0],[Math.cos(n)*.7,1,Math.sin(n)*.7],.13*i*(1.1-t*.6),.006*i,.003*i,.1,.1,3,.4,.9),s.push([Math.cos(n)*.05*i,t*i,Math.sin(n)*.05*i])}for(let n=0;n<a;n++){let n=t(),r=t()*e,a=.118*i*Math.sin(Math.PI*n**.6)*(.8+.26*t())*(1+.12*Math.sin(r*3+n*26));l.push([[Math.cos(r)*a,(.05+.97*n)*i,Math.sin(r)*a],d([Math.cos(r),.5,Math.sin(r)]),c(.36+.5*n+.2*Math.sin(r*3+n*26)),g()*.9,t()<.85?0:1,.6*n])}}else{m([0,0,0],[0,1,0],.95*i,.026*i,.004*i,.04,.1,9,0,.9);for(let e=0;e<6;e++){let t=(.26+.12*e)*i,n=(.24-.032*e)*i;for(let r=0;r<4;r++){let a=r*1.57+e,o=m([0,t+.05*i,0],[Math.cos(a),-.12,Math.sin(a)],n*.95,.007*i,.003*i,.08,-.02,3,.4,.9);r<2&&s.push(o.end)}}s.push([0,.97*i,0]);for(let n=0;n<a;n++){let n=Math.floor(t()*7),r=Math.sqrt(t()),a=t()*e,o=(.4+.1*n)*i,s=(.255-.033*n)*i*r*(.86+.2*t());l.push([[Math.cos(a)*s,o-r*.17*i+.012*i*Math.sin(a*9),Math.sin(a)*s],d([Math.cos(a)*.8,.8,Math.sin(a)*.8]),c(.3+.55*r+.1*t()),g()*.95,t()<.85?0:1,.3])}}return{limbs:o,tips:s,leaves:l}}function*g(){let n=s(20251207),r=s(41),a=[],u=[],g=[],v=[],y=[],b=[],x=[],S=[],C=[],w=(e,t,r,i,o,s,l,d,f=0,p=0,m=0)=>{a.push(e,t,r,i),u.push(o[0]*127,o[1]*127,o[2]*127,c(s)*127),g.push(l,n()*255,c(d/.12)*255,n()*255),v.push(0,c(f)*255,c(p)*255,m)};for(let[t,a,s,c,l,u]of m){yield;let d=p[l].hue.map(e=>o[e]),m=i(t,a)-.03,g=h(n,c,s,Math.round(3300*u));for(let[e,n,r,i,o,s]of g.leaves)w(t,e[2],a+e[0],m+e[1],n,r,o?d[1]:d[0],i*(u<.7?1.3:1),s);for(let[e,{pts:n,r0:r,r1:i,u0:o,u1:s}]of g.limbs.entries())for(let c=0;c<n.length-1;c++){let l=n[c],u=n[c+1],p=c/(n.length-1),h=(c+1)/(n.length-1),g=e&&!c?.25:0;y.push([t,l[2],a+l[0],m+l[1],u[2],a+u[0],m+u[1],f(r,i,p),f(r,i,h),f(o,s,p),f(o,s,h),d[0]+g])}for(let e=0,r=Math.round(u<.7?8:20);e<r;e++){let i=g.tips[Math.floor((e+n())/r*g.tips.length)];x.push([t,i[2],a+i[0],m+i[1],n()<.82?d[0]:d[1],n(),n(),0])}S.push([t,a,c===`cypress`?.5:.24*s,.75]);let _=g.limbs[0].r0;for(let e=0;e<6;e++){let n=e*1.05+t*3+r()*.6,i=1.5+1.1*r(),o=Math.cos(n),s=Math.sin(n),c=[[.34,1.7+.8*r(),.66],[.74,.62,.52],[i,-.02,.26],[i+.7,-.3,.12]].map(([e,t,n])=>[s*e*_,a+o*e*_,m+.03+t*_,n*_]);for(let e=0;e<3;e++)y.push([t,c[e][0],c[e][1],c[e][2],c[e+1][0],c[e+1][1],c[e+1][2],c[e][3],c[e+1][3],0,0,d[0]+(e?0:.25)])}for(let n=0,s=u<.7?6:18;n<s;n++){let n=r()*e,s=_*(1.1+2*r()),c=Math.sin(n)*s,l=a+Math.cos(n)*s;b.push([t+c,l,i(t+c,l)-.02,.08+.16*r(),(r()-.5)*1.1,r(),r()<.7?o.grass:o.green,r()])}S.push([t,a,_*2.2,.6])}yield;for(let e=0;e<54;e++)x.push([0,n()*5,(n()-.5)*7,.2+n()*2.6,e%4?o.trail:[o.teal,o.violet,o.coral,o.amber][(e>>2)%4],n(),n(),1]);for(let e=0;e<8;e++){let r=(e+.5)/8*22+(n()-.5)*.5,a=(e%2?1:-1)*(t(r)+.3),s=i(r,a);C.push([r,a,s+.62]),y.push([r,0,a,s,0,a,s+.6,.014,.011,0,0,o.stone])}for(let r=0;r<24;r++){r%6==0&&(yield);let a=r/24*22+n()*.5,s=(r%2?1:-1)*(t(a)+.42+n()*.5),c=.14+.13*n(),u=i(a,s),f=o[p.reduce((e,t)=>Math.abs(l(t.s-a))<Math.abs(l(e.s-a))?t:e).hue[r%3?0:1]],m=r%4==1;S.push([a,s,c*1.2,.55]);for(let t=0,r=m?210:300;t<r;t++){let t=n()*e,r=n(),i=Math.sqrt(1-r*r),l=m?1:.86+.2*n();w(a,Math.sin(t)*i*c*l*(m?1.3:1),s+Math.cos(t)*i*c*l,u+r*c*l*(m?.6:.9),d([Math.cos(t)*i,r+.15,Math.sin(t)*i]),.3+.7*r,m?o.stone:n()<.85?f:o.lime,m?.075:.05+.02*n(),m?0:.2)}}yield;for(let e=0;e<15e3;e++){e%1500==0&&(yield);let r=n()*22,a=n()<.5?-1:1,s=n()**1.5*5.6,c=a*(t(r)+.02+s),u=p.reduce((e,t)=>Math.abs(l(t.s-r))<Math.abs(l(e.s-r))?t:e),f=Math.sin(r*1.9+c*2.3)+Math.sin(r*3.7-c*1.9),m=n()<.05+.12*(f>.7),h=m?o[u.hue[n()<.7?0:1]]:n()<.8?o.grass:o.green;w(r,0,c,i(r,c)+.012+.05*n()*n(),d([(n()-.5)*.9,1,(n()-.5)*.9]),(m?.9:.5+.3*n())+.08*f,h,m?.045+.02*n():.05+.045*n(),0,m?.12:0)}for(let e=0;e<4200;e++){e%1400==0&&(yield);let r=n()*22,a=n()<.5?-1:1,s=n()<.55,c=s?.01+.2*n()*n():.15+2.6*n()**1.4,l=a*(t(r)+c),u=.5+.5*Math.sin(r*5.1+a*2)*Math.sin(r*2.3+1);b.push([r,l,i(r,l)-.02,s?.1+.3*n()*u:.08+.13*n(),(n()-.5)*1.3-a*(s?.5:0),n(),n()<.7?o.grass:n()<.6?o.green:o.teal,n()])}yield;let T=a.length/4;for(let e=0;e<T;e++){e%6e3==0&&(yield);let t=0,n=a[e*4]+a[e*4+1],r=a[e*4+2],i=a[e*4+3];for(let[e,a,o]of C){let s=l(n-e),c=s*s+(r-a)*(r-a)+(i-o)*(i-o);c<9&&(t+=.16/(c+.16))}v[e*4]=Math.min(255,t*190)}yield;let E=new Uint32Array(T);for(let e=0;e<T;e++)E[e]=e;for(let e=T-1;e>0;e--){let t=Math.floor(n()*(e+1)),r=E[e];E[e]=E[t],E[t]=r}let D=(e,t,n)=>{let r=new n(T*t);for(let n=0;n<T;n++)for(let i=0;i<t;i++)r[n*t+i]=e[E[n]*t+i];return r},O={count:T,lamps:C,wood:new Float32Array(y.flat()),woodCount:y.length,reeds:new Float32Array(b.flat()),reedCount:b.length,silk:new Float32Array(x.flat()),silkCount:x.length};return yield,O.T=D(a,4,Float32Array),yield,O.N=D(u,4,Int8Array),yield,O.I=D(g,4,Uint8Array),yield,O.L=D(v,4,Uint8Array),yield,O.map=_(C,S),O}function _(e,t){let n=new Uint8Array(327680),r=new Float32Array(81920).fill(1),i=new Float32Array(81920),a=(e,t,n,r)=>{let i=Math.floor((e-n)/22*512),a=Math.ceil((e+n)/22*512),o=Math.max(0,Math.floor(((t-n)/7*.5+.5)*160)),s=Math.min(159,Math.ceil(((t+n)/7*.5+.5)*160));for(let n=o;n<=s;n++)for(let o=i;o<=a;o++){let i=(o+.5)/512*22-e,a=((n+.5)/160*2-1)*7-t;r((o%512+512)%512+n*512,i*i+a*a)}};for(let[e,n,i,o]of t)a(e,n,i*2,(e,t)=>{r[e]*=1-o*Math.exp(-t/(i*i)*1.4)});for(let[t,n]of e)a(t,n,2.4,(e,t)=>{i[e]+=.22/(t+.22)*Math.exp(-t*.7)});for(let e=0;e<81920;e++)n[e*4]=r[e]*255,n[e*4+1]=Math.min(1,i[e])*255,n[e*4+3]=255;return{width:512,height:160,data:n}}function v(e){let t=s(7),n=new Float32Array(e*4),r=[.24,.08,.08,.07,.07,.045,.045,.035,.035,.3];for(let i=0;i<e;i++){let e=t(),a=0;for(;a<9&&e>r[a];)e-=r[a++];n.set([a,t(),t(),.86+.16*t()],i*4)}return n}function y(e){let t=[0,.35,.7,.9,1,1.05,1.1,1.18,1.35,1.6,2,2.6,3.4,4.6,6.2,9],n=[...t.slice(1).reverse().map(e=>-e),...t],r=[],i=[];for(let t=0;t<=e;t++)for(let i of n)r.push(t/e*22,i);for(let t=0;t<e;t++)for(let e=0;e<n.length-1;e++){let r=t*n.length+e,a=r+n.length;i.push(r,a,r+1,r+1,a,a+1)}return{verts:new Float32Array(r),index:new Uint16Array(i)}}function b(){let t=[[0,1],[.55,.98],[.82,.86],[.96,.5],[1,-.6]],n=[],r=[];for(let[r,i]of t)for(let t=0;t<=22;t++){let a=t/22*e,o=r*(1+.05*Math.sin(a*3)+.03*Math.sin(a*5+1));n.push(Math.cos(a)*o,i,Math.sin(a)*o)}for(let e=0;e<t.length-1;e++)for(let t=0;t<22;t++){let n=e*23+t,i=n+22+1;r.push(n,i,n+1,n+1,i,i+1)}return{verts:new Float32Array(n),index:new Uint16Array(r)}}var x=e=>Number.isInteger(e)?`${e}.`:`${e}`,S=`#version 300 es
precision highp float;precision highp int;
#define TAU 6.28318530718
const float P=${x(22)},STEP=${x(22/28)},BACK=1.6,WIDE=${x(7)};
uniform vec4 uLens,uMask;uniform vec2 uRes;uniform vec3 uRun;
uniform float uS,uT,uCH,uW0,uW1,uDark,uIn,uMir,uFront,uPx,uDpr,uCopy,uHigh;
uniform vec3 uPal[14];uniform vec3 uBg,uSky,uHalo,uWarm,uGroundA,uGroundB;
uvec3 pcg(uvec3 v){v=v*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>16u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return v;}
vec3 h3(uint a,uint b){return vec3(pcg(uvec3(a,b,77u)))*(1./4294967295.);}
float W(float s){float a=TAU*s/P;return 1.15*sin(a+.6)+.38*sin(2.*a+2.1);}
float wet(float s){float a=TAU*s/P;return .62+.1*sin(3.*a+1.)+.06*sin(7.*a+2.);}
float hill(float s,float x){float a=TAU*s/P;return .05*sin(3.*a+x*1.7)+.04*sin(5.*a-x*2.3);}
float bank(float s,float x){float e=abs(x)-wet(s);return e<0.?0.:.1*smoothstep(0.,.14,e)+.07*smoothstep(.1,1.6,e)+hill(s,x)*smoothstep(.3,1.6,e);}
float stoneAt(float i){return (mod(i,2.)>.5?.2:-.2)+.05*sin(i*2.7);}
/** 溪會彎；鏡頭看著彎過去的前方，所以雜訊那一頭一直在畫面同一個地方 */
float bend(float d){return W(uS+d)-uW0-uW1*d;}
vec4 proj(vec3 p){return vec4(p.x*uLens.z+uLens.x*p.z,(p.y*uMir-uCH)*uLens.w+uLens.y*p.z,p.z*1.00837-.50209,p.z);}
float mask(vec2 n){return smoothstep(uMask.x,uMask.y,n.x)*(1.-smoothstep(uMask.z,uMask.w,n.y));}
vec3 skyAt(vec2 f){
  vec2 n=f/uRes*2.-1.,q=(n-uLens.xy)/uLens.zw;q.y=(q.y-.03)*(q.y>.03?1.:1.25);
  float a=exp(-(q.x*q.x*4.2+q.y*q.y*8.)),b=exp(-(q.x*q.x*26.+q.y*q.y*46.)),m=mask(n);
  return mix(uBg,uSky,a*(uDark>.5?.92:.78)*m)+(uDark>.5?uHalo*b*.34*m:vec3(0.));
}
/** 代理人正好經過的地方：看到了，就亮一下 */
float seen(float d){float e=(d-uRun.z-.25)*(d>uRun.z+.25?1.15:.62);return exp(-e*e);}
float formed(float d,float j){return (1.-smoothstep(uFront,uFront+7.,d+j*4.))*smoothstep(0.,.5,uIn*1.5-clamp(d/17.,0.,1.));}
/** 光：左後上方的月色、前面雜訊透過來的光、頭頂那條河、燈、代理人 */
vec3 lit(vec3 base,vec3 n,vec3 p,float ao,float warm){
  vec3 v=normalize(vec3(-p.x,uCH-p.y,-p.z)),r=p-uRun-vec3(0.,.5,0.);
  float near=exp(-dot(r,r)*1.5),key=max(dot(n,normalize(vec3(-.5,.72,-.48))),0.),rim=pow(1.-abs(dot(n,v)),3.),back=max(dot(n,vec3(0.,.2,.98)),0.);
  vec3 c;
  if(uDark>.5){
    float over=(.5+.5*n.y)*exp(-p.x*p.x*.10);
    c=base*(vec3(.13,.18,.30)*(.6+.4*n.y)*ao+vec3(.80,.90,1.02)*key*ao*.80+uPal[9]*over*ao*.20+.05*ao);
    c+=base*uWarm*(warm*1.25+near*.9)+uHalo*(rim*.20+back*.16)*ao;
    c=mix(c,uSky,clamp((p.z-7.)*.035,0.,.38));
  }else{
    c=mix(mix(base,uPal[13],.36),mix(base,vec3(1.),.44),smoothstep(.02,.95,key*ao*1.05+.16*ao));
    c=mix(c,mix(uWarm,base,.35),clamp(warm*.5+near*.35,0.,.6));
    c=mix(c,uSky,clamp((p.z-6.)*.04,0.,.45));
  }
  return c;
}
vec3 static_(uint id,float d){ // 還沒落定的顏色一直在跳
  vec3 k=h3(id,uint(floor(uT*176.)+floor(h3(id,9u).x*3.)));
  vec3 c=mix(uPal[8],mix(uPal[5],uPal[1],step(.55,k.z)),step(.42,k.y));
  return uDark>.5?c*(.16+1.15*k.x*k.x)+.35*step(.95,k.x):mix(c,vec3(1.),.35*k.x);
}
`,C={vs:`${S}void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,1.,1.);}`,fs:`${S}out vec4 o;
void main(){
  vec3 c=skyAt(gl_FragCoord.xy);
  if(uDark>.5&&uMir>0.){
    vec2 uv=gl_FragCoord.xy/uRes,g=gl_FragCoord.xy/uDpr/13.;vec2 id=floor(g);vec3 h=h3(uint(id.x)+19u,uint(id.y)+7u);
    if(h.x>=.88){
      float r=length(fract(g)-.5-(h.yz-.5)*.7);
      c+=uPal[9]*smoothstep(.07+.05*h.y,0.,r)*(.15+.5*h.z*h.z)*(.75+.25*sin(TAU*(uT*(2.+floor(h.y*5.))+h.z)))*mask(uv*2.-1.);
    }
  }
  c+=(h3(uint(gl_FragCoord.x),uint(gl_FragCoord.y)).x-.5)/255.;
  o=vec4(c,1.);
}`},w={vs:`${S}layout(location=0) in vec2 aG;out vec4 vG;out vec3 vP;
void main(){
  float s=aG.x,c=aG.y,w=wet(s),d=s-mod(uS,P)+P*uCopy,x=abs(c)<=1.?c*w:sign(c)*(w+abs(c)-1.);
  float y=bank(s,x);vG=vec4(s,x,c,d);vP=vec3(x+bend(d),y,d);gl_Position=proj(vP);
}`,fs:`${S}in vec4 vG;in vec3 vP;out vec4 o;uniform sampler2D uMap,uRefl;
float n1(vec2 p,float per){vec2 i=floor(p),w=fract(p);w=w*w*(3.-2.*w);
  #define G(X,Y) h3(uint(mod(i.x+X,per)),uint(i.y+Y+900.)).x
  return mix(mix(G(0.,0.),G(1.,0.),w.x),mix(G(0.,1.),G(1.,1.),w.x),w.y);}
void main(){
  float s=vG.x,x=vG.y,c=vG.z,d=vG.w;if(d<.3)discard;
  vec2 cell=floor(vec2(s*(660./P),x*30.));vec3 h=h3(uint(mod(cell.x,660.)),uint(cell.y+900.));
  float fo=formed(d,h.x-.5);if(fo<.62+.4*(h.y-.5))discard;
  vec3 r=vP-uRun,m=texture(uMap,vec2(s/P,x/WIDE*.5+.5)).rgb,col;float near=exp(-dot(r,r)*1.1);
  float fine=1.-smoothstep(.3,1.,fwidth(x)*60.),g=mix(.5,n1(vec2(s*(220./P),x*10.),220.),1.)*.55+mix(.5,n1(vec2(s*(1320./P),x*60.),1320.),fine)*.45;
  if(abs(c)<1.){
    float a=TAU*uT,k=1./(1.+d*.20+d*d*.03),w1=sin(s*TAU*(71./P)+a*13.+x*3.+.8*sin(x*5.+a*3.))+sin(s*TAU*(113./P)-a*17.-x*4.)*.7+(n1(vec2(s*(88./P)+1.4*sin(a*3.),x*3.+1.2*sin(a*2.)),88.)-.5)*2.2,w2=sin(x*11.+a*8.+s*2.)*.6;
    // 踏石與代理人落腳的地方，一圈一圈往外
    float here=uS+uRun.z,i=floor(here/STEP+.5)-1.,q=0.;
    for(float j=0.;j<4.;j++){float ds=(i-j)*STEP-uS-d,dx=stoneAt(mod(i-j,${x(28)}))-x,e=length(vec2(ds,dx)),age=(here-(i-j)*STEP)/STEP;if(age>0.)q+=sin((e-age*.42)*26.)*exp(-pow((e-age*.42)*5.,2.))*exp(-age*.7);}
    vec2 uv=gl_FragCoord.xy/uRes+vec2(w1*.0022+q*.005,w2*.0025+w1*.0042+q*.010)*k*vec2(1.,1.4);
    vec3 re=vec3(0.);float ws=0.;for(float j=-4.;j<4.5;j++){float g0=exp(-j*j*.11);re+=texture(uRefl,uv+vec2(.0011*sin(j*2.4),.0095*j)*k).rgb*g0;ws+=g0;}re/=ws;
    float lum=dot(re,vec3(.3,.5,.2));re=uDark>.5?mix(re,lum*mix(uPal[9],uHalo,.35)*1.3,.55)+uSky*.20:mix(re,uSky*(.62+.42*lum),.35);
    float fr=mix(.62,.98,smoothstep(2.5,10.,d)),edge=smoothstep(.72,1.,abs(c));
    col=uDark>.5?mix(mix(uBg,uSky,.30),re,fr)+uPal[9]*pow(max(0.,.5+.5*sin(w1*2.+w2*3.)),14.)*.10*fr:mix(mix(uSky,uHalo,.45),mix(re,uSky,.25),fr);
    col+=(uDark>.5?uWarm*(near*.20+m.g*.10):(uWarm-col)*(near*.25+m.g*.12));
    col+=(uDark>.5?uPal[9]*.22:vec3(.10))*max(q,0.)*.8;
    col=mix(col,uDark>.5?uGroundA*.55:mix(uGroundA,uPal[13],.25),edge*edge*.55);
    float line=exp(-pow((abs(c)-.985)/.014,2.));col+=(uDark>.5?uPal[9]*.20:vec3(.12))*line;
  }else{
    float e=abs(x)-wet(s);
    col=mix(uGroundA,uGroundB,m.r*(.30+.85*g));
    col=mix(col*(uDark>.5?.55:.82),col,smoothstep(.0,.16,e));
    col+=uDark>.5?uWarm*(m.g*(.28+.5*g)+near*(.18+.3*g)):(uWarm-col)*(m.g*.40+near*.35);
    col=mix(col,uSky,clamp((d-7.)*(uDark>.5?.035:.04),0.,.42));
  }
  vec2 n=gl_FragCoord.xy/uRes*2.-1.;
  col=mix(skyAt(gl_FragCoord.xy),col,mask(n-vec2(h.z*.09*smoothstep(1.5,5.,d),0.)));
  o=vec4(col,1.);
}`},T={vs:`${S}layout(location=0) in vec3 aV;out vec3 vP,vN,vO;out vec2 vK;
void main(){
  float i=float(gl_InstanceID),s=i*STEP,d0=mod(s-uS+BACK,P)-BACK+P*uCopy,x=stoneAt(i),w=.235+.035*sin(i*4.1),since=mod(uS+uRun.z-s+.10,P)-.10;
  vec3 v=vec3(aV.x*w*1.12,aV.y*.065,aV.z*w*.92);float a=i*1.9;v.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*v.xz;
  float dip=since>0.&&uCopy<.5?.022*exp(-since*7.)*cos(since*16.):0.;
  vO=v+vec3(i*.37,0.,i*.61);vec3 p=vec3(x+v.x,v.y+.01-dip,d0+v.z);p.x+=bend(p.z);vP=p;vN=normalize(vec3(v.x*.9,.16+aV.y*.35,v.z*.9));
  vK=vec2(uCopy<.5&&d0<uRun.z+.2?exp(-max(since,0.)*.62)*step(-.02,since):0.,formed(d0,.0));
  gl_Position=d0<.7?vec4(2.,2.,2.,1.):proj(p);
}`,fs:`${S}in vec3 vP,vN,vO;in vec2 vK;out vec4 o;
void main(){
  vec3 h=h3(uint(gl_FragCoord.x/uDpr/1.6),uint(gl_FragCoord.y/uDpr/1.6));if(vK.y<.35+.5*h.x)discard;
  vec3 n=normalize(vN),c=lit(uPal[10]*(uDark>.5?.62:1.)*(.90+.10*sin(vO.x*31.+sin(vO.z*23.)*2.)*sin(vO.z*37.+vO.x*9.)),n,vP,.55+.45*n.y,0.);
  c=mix(c,uDark>.5?mix(uWarm,uPal[12],.55)*(.75+.4*n.y):mix(uWarm,vec3(1.),.12),vK.x*(uDark>.5?.85:.9)*smoothstep(.2,.8,n.y));
  o=vec4(mix(skyAt(gl_FragCoord.xy),c,mask(gl_FragCoord.xy/uRes*2.-1.)),1.);
}`},E={vs:`${S}layout(location=0) in vec4 aA;layout(location=1) in vec4 aB;layout(location=2) in vec4 aC;out vec3 vP;out vec4 vK;out vec3 vC;out vec2 vE;
void main(){
  float d0=mod(aA.x-uS+BACK,P)-BACK+P*uCopy,k=float(gl_VertexID>>1),side=float(gl_VertexID&1)*2.-1.;
  vec3 a=vec3(aA.z,aA.w,d0+aA.y),b=vec3(aB.y,aB.z,d0+aB.x);a.x+=bend(a.z);b.x+=bend(b.z);
  vec3 p=mix(a,b,k);float r=mix(aB.w,aC.x,k),u=mix(aC.y,aC.z,k),fo=formed(d0,0.);
  vec4 A=proj(a),B=proj(b);vec2 ab=(B.xy/B.w-A.xy/A.w)*uRes*.5,t=normalize(ab+1e-5),n=vec2(-t.y,t.x);
  gl_Position=proj(p);float px=max(max(r*uPx/p.z*mix(.30,1.,smoothstep(.15,.75,fo)),.75*uDpr)*smoothstep(0.,.62,mask(gl_Position.xy/gl_Position.w)),.01); // 靠近留白的地方愈來愈細
  gl_Position.xy+=(n*side*px+t*(k*2.-1.)*px)/uRes*2.*gl_Position.w;
  float l=length(ab)/px+1.;vE=k<.5?vec2(-1.,-l):vec2(l,1.); // 兩端是圓頭：離兩個端點多遠（以半徑計）
  if(k<.5&&fract(aC.w)>.1)gl_Position.z=(1.00837-.50209/(p.z+.18))*gl_Position.w; // 起點只往深處推，畫面上不動
  // 遠的：絲到了才看得到枝，從枝頭往根亮下來
  float reach=1.-smoothstep(P+1.,P+5.,d0),come=smoothstep(P+4.6,P+1.4,d0);
  vK=vec4(side,(1.-fo)*reach*smoothstep(1.02-come*1.1,1.12-come*1.1,u+.08),fo,u);
  vP=p;vC=uPal[int(aC.w+.5)];
  if(min(a.z,b.z)<.3||(vK.y<.01&&fo<.02))gl_Position=vec4(2.,2.,2.,1.);
}`,fs:`${S}in vec3 vP;in vec4 vK;in vec3 vC;in vec2 vE;out vec4 o;
float n2(vec2 p){vec2 i=floor(p),w=fract(p);w=w*w*(3.-2.*w);uvec2 u=uvec2(ivec2(i)+4000);return mix(mix(h3(u.x,u.y).x,h3(u.x+1u,u.y).x,w.x),mix(h3(u.x,u.y+1u).x,h3(u.x+1u,u.y+1u).x,w.x),w.y);}
void main(){
  float x=vK.x,e=max(max(-vE.x,vE.y),0.),z=sqrt(max(0.,1.-x*x));if(x*x+e*e>1.)discard;vec3 n=normalize(vec3(x,.25,-z));
  bool post=distance(vC,uPal[10])<.02;float an=asin(clamp(x,-1.,1.)),tex=post?1.:.80+.42*n2(vec2(an*2.6+vP.x*2.,vP.y*3.4+an*.8))*(.6+.8*n2(vec2(an*7.,vP.y*9.)));
  vec3 bark=lit((post?uPal[10]:uPal[11])*tex,n,vP,.55+.35*clamp(vP.y*.5,0.,1.),0.);
  if(!post&&uDark>.5)bark+=vC*seen(vP.z)*.16*(.4+.6*z);
  vec3 glow=uDark>.5?mix(vC,uPal[13],.22):mix(vC,uPal[13],.15);
  float flow=.65+.35*sin(TAU*(vK.w*2.+uT*12.));
  vec3 c=mix(bark,glow*(uDark>.5?flow:1.),clamp(vK.y*1.4,0.,1.));
  float al=clamp(vK.z*1.6+vK.y*1.2,0.,1.),m=smoothstep(0.,.35,mask(gl_FragCoord.xy/uRes*2.-1.));
  if(al<.04||m<.02)discard;o=vec4(mix(skyAt(gl_FragCoord.xy),c,m),al);
}`},D={vs:`${S}layout(location=0) in vec4 aA;layout(location=1) in vec4 aB;out vec3 vC;out float vA;
void main(){
  float d0=mod(aA.x-uS+BACK,P)-BACK+P*uCopy,k=float(gl_VertexID>>1)/3.,side=float(gl_VertexID&1)*2.-1.,fo=formed(d0,aB.w-.5),h=aA.w*smoothstep(.55,1.,fo);
  float wind=.10*sin(TAU*uT*4.+aA.x*1.3+aA.y)+.05*sin(TAU*uT*9.+aB.y*TAU),lean=aB.x*.55+wind;
  vec3 p=vec3(aA.y+lean*h*k*k,aA.z+h*k*(1.-.18*k*abs(lean)),d0+(aB.y-.5)*h*k*k*.8);p.x+=bend(p.z);
  vec4 c=proj(p);float w=max(.0105*(1.-k*.92)*(.7+.7*aB.y)*uPx/p.z,(1.-k)*.42*uDpr);c.x+=side*w/uRes.x*2.*c.w;
  vec3 n=normalize(vec3(lean*.6,.55,-.6));vC=lit(uPal[int(aB.z+.5)]*(.62+.55*aB.w)*(uDark>.5?1.:.95),n,p,.22+.78*k,0.);
  vA=mask(c.xy/c.w);gl_Position=d0<1.||h<.01?vec4(2.,2.,2.,1.):c; // 整片一起剔，不然會拉出一條
}`,fs:`${S}in vec3 vC;in float vA;out vec4 o;void main(){if(vA<.03)discard;o=vec4(mix(skyAt(gl_FragCoord.xy),vC,vA),1.);}`},O={vs:`${S}layout(location=0) in vec4 aT;layout(location=1) in vec4 aN;layout(location=2) in vec4 aI;layout(location=3) in vec4 aL;
uniform float uGrow;out vec3 vCol;out vec4 vS;out float vQ;
void main(){
  uint id=uint(gl_VertexID);vec3 h=h3(id,1u),r=h3(id,2u)*2.-1.;
  float d0=mod(aT.x-uS+BACK,P)-BACK+P*uCopy,sway=aL.y,fo=formed(d0+aT.y*.4,h.x-.5),g=1.-fo,g2=g*g*(3.-2.*g),a=TAU*uT;
  vec3 p=vec3(aT.z,aT.w,d0+aT.y);
  p.x+=sway*.040*sin(a*5.+aT.x*1.7+aT.w*2.1);p.z+=sway*.03*sin(a*4.+aT.x*2.3+aT.z*3.);
  p+=g2*vec3(r.x*2.5,r.y*1.2+1.0*h.y,r.z*2.2);
  p+=g*.10*vec3(sin(a*9.+h.x*TAU),cos(a*11.+h.y*TAU),sin(a*8.+h.z*TAU));
  p.y=mix(p.y,abs(p.y)+.02,g);
  float X=p.x;p.x+=bend(p.z);
  vec3 n=normalize(aN.xyz+1e-4),base=uPal[int(aI.x*255.+.5)]*(.72+.48*aI.y);float ao=max(aN.w,.05);
  vec3 c=lit(base,n,p,ao,aL.x);
  c=uDark>.5?c+base*aL.z*1.2:mix(c,base,aL.z*2.);
  float now=aT.w>.3?seen(p.z)*(.45+.55*aL.y):0.;c=uDark>.5?c+(base*.85+uWarm*.10)*now*(.35+.65*ao):mix(c,mix(base,vec3(1.),.30),now*.55);
  vCol=mix(static_(id,d0),c,smoothstep(.35,.96,fo));
  gl_Position=proj(p);
  float z=max(p.z,.1),px=mix((.026+.075*h.y*h.y*h.y),aI.z*.12*uGrow,smoothstep(.2,1.,fo))*uPx/z;
  vec2 e=gl_Position.xy/gl_Position.w;
  px*=smoothstep(.0,.55,mask(e+vec2(-.15*h.y,.10*h.x)))*smoothstep(P+8.5,P+3.,d0+3.*h.z)*smoothstep(0.,.1,uIn)*smoothstep(.9,2.3,p.z+.5*h.z);
  float small=clamp(px/(1.15*uDpr),0.,1.);gl_PointSize=max(px,1.15*uDpr);
  if(px<.05*uDpr||p.z<.45||(uMir<0.&&aT.w<.24))gl_Position=vec4(2.,2.,2.,1.);
  float q=sway>0.||aL.w>0.?h.z*TAU:(h.z-.5)*1.1;vS=vec4(cos(q),sin(q),smoothstep(.45,.9,fo),gl_PointSize);vQ=.42+.58*h.y;
  if(small<1.)vCol=mix(mix(uGroundB,uSky,.5),vCol,small);
}`,fs:`${S}in vec3 vCol;in vec4 vS;in float vQ;out vec4 o;uniform float uCut;
void main(){
  vec2 q=gl_PointCoord*2.-1.,r=vec2(q.x*vS.x-q.y*vS.y,q.x*vS.y+q.y*vS.x);
  float leaf=(1.-r.x*r.x)*.66*vQ-abs(r.y),box=.80-max(abs(q.x),abs(q.y)),al=clamp(mix(box,leaf*.9,vS.z)*vS.w*.5+.5,0.,1.);
  if(al<max(uCut,.06))discard;
  float big=smoothstep(7.,20.,vS.w/uDpr);
  o=vec4(vCol*(1.+vS.z*(-.18*q.y+big*(.10*sign(r.y)-.20*exp(-abs(r.y)*vS.w*.30)))),al);
}`},ee={vs:`${S}layout(location=0) in vec4 aA;layout(location=1) in vec4 aB;out vec4 vT;out vec3 vC;
float dn;
vec3 path(float u){
  float ph=aB.y*TAU,b,d,z=aA.y;vec2 tip=aA.zw;
  if(aB.w>.5){d=mix(-1.2,P+4.,u);b=1.-smoothstep(.60,1.,u);z*=u;}
  else{b=smoothstep(0.,.29,u)*(1.-smoothstep(.62,1.,u));d=dn+P*(u-.74*sin(TAU*u)/TAU);}
  float an=ph+TAU*(u*1.6+uT),rad=.14+.66*aB.z,hi=uHigh*(1.-.014*max(d,0.))+.14*sin(d*.62-TAU*uT*3.);
  vec3 p=vec3(mix(tip.x,cos(an)*rad*1.3+.22*sin(d*.33+TAU*uT*2.),b),mix(tip.y,hi+sin(an)*rad*.62,b),d+z*(1.-b));
  p.x+=.05*sin(u*17.+ph-TAU*uT*4.)*b;p.x+=bend(p.z);p.z=max(p.z,.36);return p;
}
void main(){
  float u=float(gl_VertexID>>1)/${x(72)},side=float(gl_VertexID&1)*2.-1.;
  dn=mod(aA.x-uS+14.5,P)-14.5;
  vec3 a=path(u),b=path(u+.006);vec4 p=proj(a),q=proj(b);
  vec2 t=normalize((q.xy/q.w-p.xy/p.w)*uRes+1e-5),n=vec2(-t.y,t.x);
  bool old=aB.w>.5;
  float w=max(.034*uPx/a.z,2.7*uDpr);
  p.xy+=n*side*w/uRes*2.*p.w;gl_Position=p;
  float head=smoothstep(uRun.z+1.6,uRun.z-3.4,dn)*1.08,life=old?1.:smoothstep(head,head-.10,u)*smoothstep(-14.5,-12.,dn);
  float tipLight=old?0.:exp(-pow((u-head+.05)/.035,2.))*step(.02,head)*(1.-smoothstep(1.,1.07,head));
  float flow=pow(.5+.5*cos(TAU*(u*3.-uT*16.+aB.y)),12.),g=smoothstep(0.,.29,u)*(1.-smoothstep(.62,1.,u));
  float far=(old?1.-smoothstep(.80,1.,u):1.)*clamp(.034*uPx/a.z/(2.7*uDpr),.22,1.)*(uDark>.5?mix(1.,.62,g):1.);
  vT=vec4(side,w,(old?.16+.50*flow:.24+.80*flow+1.5*tipLight)*life*far*smoothstep(.36,1.6,a.z)*smoothstep(.3,1.,uIn*1.3-.3*u),0.);
  vC=mix(uPal[int(aB.x+.5)],uPal[13],(.06+.10*g+.35*flow+.5*tipLight)*(uDark>.5?1.:.35));
}`,fs:`${S}in vec4 vT;in vec3 vC;out vec4 o;
void main(){
  float x=vT.x,k=exp(-pow(x*vT.y/(.62*uDpr+.10*vT.y),2.))+.22*(exp(-x*x*4.)-.0183);
  k*=vT.z*mask(gl_FragCoord.xy/uRes*2.-1.);
  o=uDark>.5?vec4(vC*k,0.):vec4(vC*min(k,1.),min(k,1.));
}`},te={vs:`${S}layout(location=0) in vec4 aM;layout(location=1) in vec4 aK;out vec2 vQ;out vec4 vC;
void main(){
  vec2 q=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;float k=1.;vec3 p;
  if(aK.w>1.5){p=uRun+vec3(0.,.52,0.);k=uIn;}
  else{
    float d0=mod(aM.x-uS+BACK,P)-BACK+P*uCopy;p=vec3(aM.y,aM.z,d0);
    if(aK.w>.5){float a=TAU*uT;p.x+=.35*sin(a*2.+aK.y*TAU);p.y+=.18*sin(a*3.+aK.y*17.);k=pow(.5+.5*sin(a*(3.+floor(aK.y*4.))+aK.y*40.),2.);}
    k*=smoothstep(.5,1.,formed(d0,0.))*smoothstep(1.,2.4,d0);p.x+=bend(p.z);
  }
  vec4 c=proj(p);float px=max(aM.w*uPx/max(p.z,.3),2.4*uDpr);
  c.xy+=q*px/uRes*2.*c.w;c.z-=.01*c.w;gl_Position=p.z<.5?vec4(2.,2.,2.,1.):c;vQ=q;vC=vec4(uPal[int(aK.x+.5)],k*aK.z);
}`,fs:`${S}in vec2 vQ;in vec4 vC;out vec4 o;
void main(){float d=dot(vQ,vQ);if(d>1.)discard;float g=(exp(-d*5.)-.0067)*vC.w,k=exp(-d*70.)*vC.w,m=mask(gl_FragCoord.xy/uRes*2.-1.);
  o=(uDark>.5?vec4(mix(uWarm,vC.rgb,.35)*g*.55+vC.rgb*k*.8,0.):vec4(mix(uWarm,vC.rgb,.3),1.)*min(g*.45+k*.6,1.))*m;}`},ne={vs:`${S}layout(location=0) in vec4 aB;uniform float uYaw;out vec4 vCol;
vec2 dir(float x){return vec2(sin(x),-cos(x));}
void main(){
  float i=float(gl_InstanceID)+1.;vec3 h=h3(uint(gl_VertexID)+uint(i)*2801u,7u);
  float old=i<.5?0.:(i-1.+h.x)/6.,st=(uS+uRun.z)/STEP-old*2.2;
  float ph=-3.14159265*st,w=sin(ph),v=cos(ph),part=floor(aB.x+.5),u=aB.y,side=1.;
  vec2 hip=vec2(-.06,.72),chest=vec2(.08,1.10),p=hip,q=chest;float r0=.092,r1=.135,z=0.;
  if(part>.5&&part<4.5){
    side=mod(part,2.)>.5?1.:-1.;float ww=w*side,vv=v*side,th=.95*ww+.20,be=.20+1.2*max(0.,vv);z=.082*side;
    vec2 k=hip+dir(th)*.35;if(part<2.5){p=hip;q=k;r0=.088;r1=.062;}else{p=k;q=k+dir(th-be)*.36+vec2(.05,0.)*u;r0=.060;r1=.030;}
  }else if(part>4.5&&part<8.5){
    side=mod(part,2.)>.5?-1.:1.;float th=1.0*w*side-.05;z=-.165*side;vec2 sh=chest+vec2(-.01,.04),k=sh+dir(th)*.24;
    if(part<6.5){p=sh;q=k;r0=.052;r1=.042;}else{p=k;q=k+dir(th+1.3)*.23;z*=1.25;r0=.040;r1=.024;}
  }else if(part>8.5){p=vec2(.155,1.425);q=p+vec2(.012,.03);r0=.165;r1=.165;}
  vec2 d=q-p,n=normalize(vec2(-d.y,d.x)+1e-5);float an=aB.z*TAU,r=mix(r0,r1,u);vec3 nr=vec3(n*cos(an),sin(an));
  if(part>8.5){float y=u*2.-1.,k=sqrt(max(0.,1.-y*y));nr=vec3(k*cos(an),y,k*sin(an));d=vec2(0.);}
  vec3 o=(vec3(p+d*u,z)+nr*r*aB.w)*.62;
  float cy=cos(uYaw),sy=sin(uYaw),fade=1.;
  // o.x 往前、o.z 往旁邊
  vec3 P0=uRun+vec3(o.x*sy+o.z*cy,o.y,o.x*cy-o.z*sy),N=normalize(vec3(nr.x*sy+nr.z*cy,nr.y,nr.x*cy-nr.z*sy));
  if(i>.5){ // 身後的火花：往回飄、往上，散進頭頂的河
    float k=old;P0.z-=k*1.7;P0+=(h.yzx*2.-1.)*vec3(.16,.14,.16)*sqrt(k);P0.y+=k*k*1.5;fade=pow(1.-k,1.3)*smoothstep(0.,.1,k)*step(h.z,.16);
  }
  float key=max(dot(N,normalize(vec3(-.75,.55,-.45))),0.);
  gl_Position=proj(P0);gl_Position.z-=(i<.5?.02:.0)*gl_Position.w;
  float thin=part>.5&&part<8.5?mix(1.,.62,smoothstep(2.5,3.5,part)):1.15;
  float px=(i<.5?(.024+.008*h.x)*thin:(.008+.024*h.y*h.y*h.y)*(1.-.4*old))*uPx/P0.z;px=max(px,(i<.5?1.5:.8)*uDpr);
  gl_PointSize=px;float al=fade*smoothstep(.4,.9,uIn)*mask(gl_Position.xy/gl_Position.w);
  vec3 c=uDark>.5?mix(uWarm*vec3(.86,.62,.50),mix(uPal[12],uPal[13],.7),smoothstep(.05,.80,key+.12*N.y)):mix(uPal[13],mix(uPal[13],uPal[9],.75),smoothstep(.25,1.,key));
  if(i>.5)c=uDark>.5?mix(uWarm,uPal[12],.6*(1.-old)):mix(uWarm,uPal[13],.15);
  vCol=vec4(c,al);if(al<.01)gl_Position=vec4(2.,2.,2.,1.);
}`,fs:`${S}in vec4 vCol;out vec4 o;
void main(){float d=length(gl_PointCoord*2.-1.),al=1.-smoothstep(.72,1.,d);if(al<.02)discard;o=vec4(vCol.rgb*vCol.a,uDark>.5?vCol.a*.35:vCol.a)*al;}`},re={vs:`${S}uniform float uYaw;flat out vec3 J[8];out vec3 vR;
vec2 dir(float x){return vec2(sin(x),-cos(x));}
void main(){
  float ph=-3.14159265*(uS+uRun.z)/STEP,w=sin(ph),v=cos(ph);vec2 hip=vec2(-.06,.72),sh=vec2(.07,1.13);
  for(int i=0;i<2;i++){
    float e=i==0?1.:-1.,th=.95*w*e+.20,be=.20+1.25*max(0.,v*e),ar=-1.0*w*e-.05;vec2 k=hip+dir(th)*.35,g=k+dir(th-be)*.36,b=sh+dir(ar)*.24,h=b+dir(ar+1.3)*.23;
    J[i*4]=vec3(k,.075*e);J[i*4+1]=vec3(g,.07*e);J[i*4+2]=vec3(b,.175*e);J[i*4+3]=vec3(h,.20*e);
  }
  vec2 q=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;
  vec3 p=uRun+vec3(q.x*.56,.50+q.y*.60,-.12);vR=vec3(p.xy-vec2(0.,uCH*uMir),p.z);gl_Position=proj(p);
}`,fs:`${S}uniform float uYaw;flat in vec3 J[8];in vec3 vR;out vec4 o;
float cap(vec3 p,vec3 a,vec3 b,float r0,float r1){vec3 d=b-a;float t=clamp(dot(p-a,d)/dot(d,d),0.,1.);return length(p-a-d*t)-mix(r0,r1,t);}
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float body(vec3 p){
  float d=cap(p,vec3(-.045,.80,0.),vec3(.065,1.07,0.),.112,.122);
  d=sm(d,cap(p,vec3(.06,1.12,-.12),vec3(.06,1.12,.12),.055,.055),.07);
  d=sm(d,cap(p,vec3(.09,1.18,0.),vec3(.14,1.34,0.),.050,.050),.05);
  d=sm(d,length((p-vec3(.158,1.435,0.))*vec3(1.,.96,1.04))-.158,.035);
  for(int i=0;i<2;i++){float e=i==0?1.:-1.;vec3 k=J[i*4],g=J[i*4+1],b=J[i*4+2],h=J[i*4+3];
    d=sm(d,cap(p,vec3(-.05,.76,.040*e),k,.074,.054),.10);d=sm(d,cap(p,k,g,.052,.034),.03);d=sm(d,cap(p,g,g+vec3(.085,.012,0.),.036,.028),.03);
    d=sm(d,cap(p,vec3(.06,1.12,.155*e),b,.050,.040),.04);d=sm(d,cap(p,b,h,.040,.032),.025);}
  return d;
}
void main(){
  float cy=cos(uYaw),sy=sin(uYaw);vec3 f=vec3(sy,0.,cy),z=vec3(cy,0.,-sy),rd=normalize(vR),q=vec3(0.,uCH*uMir,0.)-uRun;
  vec3 a=vec3(dot(q,f),q.y,dot(q,z))/.62,b=vec3(dot(rd,f),rd.y,dot(rd,z));
  float t=length(q)/.62-1.6,m=9.;vec3 p,c;
  for(int i=0;i<30;i++){vec3 x=a+b*t;float d=body(x);if(d/t<m){m=d/t;p=x;}if(d<.002)break;t+=d*.95;if(t>length(q)/.62+1.8)break;}
  float al=1.-smoothstep(.0,1.3/uPx,m-.0003);if(al<.02)discard;
  vec2 e=vec2(.006,-.006);vec3 n=normalize(e.xyy*body(p+e.xyy)+e.yyx*body(p+e.yyx)+e.yxy*body(p+e.yxy)+e.xxx*body(p+e.xxx)),N=f*n.x+vec3(0.,n.y,0.)+z*n.z;
  float key=dot(N,normalize(vec3(-.62,.60,-.50))),face=clamp(-dot(N,rd),0.,1.),rim=pow(1.-face,2.);
  vec3 g=h3(uint(ivec3(floor(p*30.)).x*57+ivec3(floor(p*30.)).z*911+70000),uint(ivec3(floor(p*30.)).y+4000));
  if(uDark>.5)c=mix(mix(uPal[9],uPal[8],.30)*.86,uPal[13],smoothstep(-.95,.62,key))*(.95+.07*g.x),c=mix(c,uWarm*1.04,smoothstep(.16,.85,rim)*.90);
  else c=mix(mix(uPal[13],uPal[9],.12),mix(uPal[13],uPal[9],.85),smoothstep(-.15,.95,key))+uSky*rim*.38;
  o=vec4(c,al*smoothstep(.4,.9,uIn)*mask(gl_FragCoord.xy/uRes*2.-1.));
}`},k={vs:C.vs,fs:`${S}out vec4 o;void main(){float y=gl_FragCoord.y/uRes.y;o=vec4(uBg,1.-smoothstep(0.,.13,y));}`},A={bg:[`--c-bg`,`#05080F`,`#F1F4F8`],sky:[`--sky-horizon`,`#0D3355`,`#C9D8E8`],halo:[`--sky-halo`,`#3E86D8`,`#8FB2DC`],teal:[`--topic-cv`,`#5FD4E8`,`#0A6F88`],green:[`--topic-language`,`#7FDDB1`,`#1C6E4D`],lime:[`--topic-sim2real`,`#BDCF6E`,`#596517`],coral:[`--topic-robotics`,`#FF9077`,`#B23C27`],violet:[`--topic-generative`,`#D2AAF7`,`#75409D`],pink:[`--topic-eda`,`#F79EC5`,`#953466`],amber:[`--topic-drl`,`#F5BE68`,`#8C5806`],blue:[`--topic-hpc`,`#8FB4FF`,`#2F53A0`],trail:[`--c-trail`,`#BFE0FF`,`#3E5F86`],lamp:[`--dawn-5`,`#FFD9A8`,`#FBE7CC`],core:[`--c-core`,`#FFFFFF`,`#0D1524`],muted:[`--c-muted`,`#8E9BB2`,`#566379`],warm:[`--elsa-warn`,`#F5BE68`,`#F5BE68`]},j=[{dpr:1.75,keep:1,mirror:.5},{dpr:1.5,keep:.75,mirror:.4},{dpr:1.25,keep:.55,mirror:.33},{dpr:1,keep:.4,mirror:.33}],ie=2600,ae=4.9,oe=7.2,se=1.6,M=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),ce=t=>{let n=e*t/22;return 1.15*Math.sin(n+.6)+.38*Math.sin(2*n+2.1)},le=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function N(t,n={}){let{loop:r=18,theme:i,quality:o,interactive:s=!0,onState:c}=n,l=n.quiet??.4,u=t.ownerDocument,d=u.defaultView,f=u.createElement(`canvas`);f.setAttribute(`aria-hidden`,`true`),f.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .6s ease`,d.getComputedStyle(t).position===`static`&&(t.style.position=`relative`),t.append(f);let p=d.matchMedia(`(prefers-reduced-motion: reduce)`),m=d.matchMedia(`(max-width: 47.99rem), (pointer: coarse)`).matches,h=m?.5:1,_=!0,x=null,S=null,N=null,ue=null,P=null,F=`loading`,I=!1,L,R=o??+!!m,z=!1,B=!0,V=0,H=0,U=n.start??.974*r,W=+!n.intro,G=0,K=0,de=[0,0,1],et=[0,0],q=[0,0],J,Y=new Promise(e=>{J=e}),X={frames:0,sum:0,fps:0,ms:0,cpu:0,worst:0},Z=()=>{d.cancelAnimationFrame(V),V=0},tt=e=>{I||F===`gone`||(F=`gone`,L?.(),Z(),f.style.opacity=`0`,J(!1),c?.(`gone`,e),t.dispatchEvent(new d.CustomEvent(`fx:gone`,{detail:{reason:String(e?.message??e)}})))},Q=u.createElement(`i`);Q.hidden=!0,t.append(Q);let nt=(e,t)=>{Q.style.color=``,Q.style.color=`var(${e}, ${t})`;let n=d.getComputedStyle(Q).color;return n.match(/[\d.]+/g).slice(0,3).map(e=>e/(/^color\(/.test(n)?1:255))},rt=()=>i??t.closest(`[data-theme]`)?.dataset.theme??u.documentElement.dataset.theme??`dark`;function it(){let e=rt()!==`light`,t={};for(let[n,r]of Object.entries(A))t[n]=nt(r[0],r[e?1:2]);let n=[1,1,1],r=t=>e?t:M(t,n,.08),i=e?M(M(t.sky,t.green,.42),t.teal,.14):M(M(t.green,t.teal,.22),n,.2);ue={dark:e,bg:t.bg,sky:t.sky,halo:t.halo,warm:e?t.amber:M(t.warm,t.coral,.12),groundA:e?M(t.bg,t.sky,.42):M(M(t.halo,t.blue,.4),t.green,.25),groundB:e?M(t.sky,t.green,.24):M(M(t.bg,t.green,.36),t.lime,.06),pal:[i,r(t.teal),r(t.green),r(t.lime),r(t.coral),r(t.violet),r(t.pink),e?t.amber.map(e=>e*1.12):M(t.warm,t.amber,.35),r(t.blue),t.trail,e?M(t.muted,t.trail,.35):M(t.trail,n,.72),e?M(t.bg,t.muted,.42):M(t.core,t.trail,.5),t.lamp,t.core].flat()}}let at={alpha:!1,antialias:m||(d.devicePixelRatio||1)<1.5,powerPreference:`high-performance`,failIfMajorPerformanceCaveat:!0};function ot({vs:e,fs:t}){let n=x.createProgram(),r=[[x.VERTEX_SHADER,e],[x.FRAGMENT_SHADER,t]].map(([e,t])=>{let r=x.createShader(e);return x.shaderSource(r,t),x.compileShader(r),x.attachShader(n,r),r});return x.linkProgram(n),{p:n,list:r,u:null}}let st=e=>{if(!x.getProgramParameter(e.p,x.LINK_STATUS))throw Error(`著色器編不過：${e.list.map(e=>x.getShaderInfoLog(e)).join(` `).trim()||x.getProgramInfoLog(e.p)}`);e.u={};for(let t=0,n=x.getProgramParameter(e.p,x.ACTIVE_UNIFORMS);t<n;t++){let{name:n}=x.getActiveUniform(e.p,t);e.u[n.replace(`[0]`,``)]=x.getUniformLocation(e.p,n)}e.list.forEach(e=>x.deleteShader(e))},ct=(e,t=x.ARRAY_BUFFER)=>{let n=x.createBuffer();return x.bindBuffer(t,n),x.bufferData(t,e,x.STATIC_DRAW),n},lt=(e,t)=>{let n=x.createVertexArray();return x.bindVertexArray(n),e.forEach(([e,t,n,r,i],a)=>{ct(e),x.enableVertexAttribArray(a),x.vertexAttribPointer(a,t,n,!!r,0,0),i&&x.vertexAttribDivisor(a,1)}),t&&ct(t,x.ELEMENT_ARRAY_BUFFER),x.bindVertexArray(null),n},ut=(e,t)=>{let n=x.createVertexArray();x.bindVertexArray(n),ct(e);for(let e=0;e<t/4;e++)x.enableVertexAttribArray(e),x.vertexAttribPointer(e,4,x.FLOAT,!1,t*4,e*16),x.vertexAttribDivisor(e,1);return x.bindVertexArray(null),n};function dt(){return new Promise(e=>{let t;try{t=new Worker(new URL(`/_astro/grow.worker-DcS_xeMA.js`,``+import.meta.url),{type:`module`})}catch{e();return}let n=n=>{L=void 0,t.terminate(),e(n)};L=()=>n(),t.onmessage=({data:e})=>n(e),t.onerror=t.onmessageerror=L})}function en(){let e=t.clientWidth,r=t.clientHeight,i=n.dpr??Math.min(d.devicePixelRatio||1,j[R].dpr,m?1.5:2),a=Math.max(2,Math.round(e*i)),o=Math.max(2,Math.round(r*i)),s=j[R].mirror;(f.width!==a||f.height!==o)&&(f.width=a,f.height=o),de=[a,o,a/Math.max(1,e)];let c=Math.round(a*s),l=Math.round(o*s);if(!P||P.w!==c||P.h!==l){P&&(x.deleteTexture(P.tex),x.deleteRenderbuffer(P.depth),x.deleteFramebuffer(P.fb)),P={w:c,h:l,k:s,tex:x.createTexture(),depth:x.createRenderbuffer(),fb:x.createFramebuffer()},x.bindTexture(x.TEXTURE_2D,P.tex),x.texStorage2D(x.TEXTURE_2D,1,x.RGBA8,c,l);for(let[e,t]of[[x.TEXTURE_WRAP_S,x.CLAMP_TO_EDGE],[x.TEXTURE_WRAP_T,x.CLAMP_TO_EDGE],[x.TEXTURE_MIN_FILTER,x.LINEAR]])x.texParameteri(x.TEXTURE_2D,e,t);x.bindRenderbuffer(x.RENDERBUFFER,P.depth),x.renderbufferStorage(x.RENDERBUFFER,x.DEPTH_COMPONENT16,c,l),x.bindFramebuffer(x.FRAMEBUFFER,P.fb),x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,P.tex,0),x.framebufferRenderbuffer(x.FRAMEBUFFER,x.DEPTH_ATTACHMENT,x.RENDERBUFFER,P.depth),x.bindFramebuffer(x.FRAMEBUFFER,null)}return e>0&&r>0}function tn(t){if(!N||x.isContextLost()||!en())return!1;let n=(t/r%1+1)%1,[i,o,s]=de,c=i/o,u=c<1.15,d=ue,f=le(K)*se,p=n*22,m=(p+f)%22,g=ae-f,v=oe-f*.5,y=Math.sin(e*n),b=1.28+.05*Math.sin(e*n*2)+et[1]*-.1-le(K)*.24,C=u?1.18:1.62,w=et[0]*.28+.1*y,T=u?[.02,-.46,C/c,C]:[Math.min(.42,.7/c),-.2,C/c,C],E=u?[-3,-2,-.12,.13]:[l*2-1,l*2-.66,3,4],D=v+5,O=ce(m)+w,ee=(ce(m+D)-O)/D,te=e=>ce(m+e)-O-ee*e,ne=(p+ae)%22/22*28,re=Math.floor(ne),k=ne-re,A=le(k),M=a(re%28),F=a((re+1)%28),I=4*k*(1-k)*.12+.07,L=[M+(F-M)*A+te(g),I,g],z=Math.atan((te(g+.4)-te(g-.4))/.8+(F-M)*6*k*(1-k)*28/22),B=(e,t,r=0)=>{let a=e.u,c=t<0?P.k:1,l={uS:m,uT:n,uCH:b,uW0:O,uW1:ee,uDark:+!!d.dark,uIn:W,uMir:t,uFront:v,uPx:o/2*C*c,uDpr:s*c,uCopy:r,uHigh:u?3.3:3.55,uYaw:z};x.useProgram(e.p);for(let e in l)a[e]&&x.uniform1f(a[e],l[e]);a.uLens&&x.uniform4fv(a.uLens,T),a.uMask&&x.uniform4fv(a.uMask,E),a.uRes&&x.uniform2f(a.uRes,t<0?P.w:i,t<0?P.h:o),a.uRun&&x.uniform3fv(a.uRun,L),a.uPal&&x.uniform3fv(a.uPal,d.pal);for(let[e,t]of[[`uBg`,d.bg],[`uSky`,d.sky],[`uHalo`,d.halo],[`uWarm`,d.warm],[`uGroundA`,d.groundA],[`uGroundB`,d.groundB]])a[e]&&x.uniform3fv(a[e],t);return a},V=(e,t,n)=>{for(let r=0;r<t;r++)x.uniform1f(e.uCopy,r),n(r)},H=e=>{x.enable(x.BLEND),x.depthMask(!1),B(S.silk,e),x.blendFunc(x.ONE,d.dark?x.ONE_MINUS_SRC_COLOR:x.ONE_MINUS_SRC_ALPHA),x.bindVertexArray(N.silk),x.drawArraysInstanced(x.TRIANGLE_STRIP,0,146,N.silkCount),x.blendFunc(x.ONE,x.ONE_MINUS_SRC_ALPHA);let t=B(S.glows,e);x.bindVertexArray(N.light),V(t,1,()=>x.drawArraysInstanced(x.TRIANGLE_STRIP,0,4,N.lightCount)),e>0&&(t=B(S.runner,e),x.bindVertexArray(N.body),x.drawArraysInstanced(x.POINTS,0,ie,6)),x.depthMask(!0),x.disable(x.BLEND)},U=e=>{let t=B(S.grains,e),n=j[R].keep;x.bindVertexArray(N.grains),x.uniform1f(t.uCut,e<0||!_?.5:0),V(t,2,r=>{let i=n*(e<0?.4:1)*(r?.55:1);x.uniform1f(t.uGrow,1/Math.sqrt(i*h)),x.drawArrays(x.POINTS,0,Math.round(N.count*i))})},G=e=>{let t=B(S.wood,e);x.enable(x.BLEND),x.blendFuncSeparate(x.SRC_ALPHA,x.ONE_MINUS_SRC_ALPHA,x.ONE,x.ONE),x.bindVertexArray(N.wood),V(t,2,()=>x.drawArraysInstanced(x.TRIANGLE_STRIP,0,4,N.woodCount)),x.disable(x.BLEND)},q=e=>{B(S.figure,e),x.enable(x.BLEND),x.blendFuncSeparate(x.SRC_ALPHA,x.ONE_MINUS_SRC_ALPHA,x.ONE,x.ONE),x.depthMask(!1),x.bindVertexArray(N.empty),x.drawArrays(x.TRIANGLE_STRIP,0,4),x.depthMask(!0),x.disable(x.BLEND)},J=e=>{x.depthMask(!1),B(S.backdrop,e),x.bindVertexArray(N.empty),x.drawArrays(x.TRIANGLES,0,3),x.depthMask(!0)};x.disable(x.CULL_FACE),x.disable(x.BLEND),x.enable(x.DEPTH_TEST),x.depthFunc(x.LEQUAL),x.bindFramebuffer(x.FRAMEBUFFER,P.fb),x.viewport(0,0,P.w,P.h),x.depthMask(!0),x.clear(x.DEPTH_BUFFER_BIT),J(-1),G(-1),U(-1),H(-1),q(-1),x.bindFramebuffer(x.FRAMEBUFFER,null),x.viewport(0,0,i,o),x.clear(x.DEPTH_BUFFER_BIT);let Y=B(S.land,1);return x.activeTexture(x.TEXTURE0),x.bindTexture(x.TEXTURE_2D,N.tex),x.activeTexture(x.TEXTURE1),x.bindTexture(x.TEXTURE_2D,P.tex),x.uniform1i(Y.uMap,0),x.uniform1i(Y.uRefl,1),x.bindVertexArray(N.land),V(Y,2,()=>x.drawElements(x.TRIANGLES,N.landCount,x.UNSIGNED_SHORT,0)),x.activeTexture(x.TEXTURE0),Y=B(S.stones,1),x.bindVertexArray(N.rock),V(Y,1,()=>x.drawElementsInstanced(x.TRIANGLES,N.rockCount,x.UNSIGNED_SHORT,0,28)),J(1),G(1),x.enable(x.SAMPLE_ALPHA_TO_COVERAGE),U(1),Y=B(S.reeds,1),x.bindVertexArray(N.reeds),V(Y,1,()=>x.drawArraysInstanced(x.TRIANGLE_STRIP,0,8,N.reedCount)),x.disable(x.SAMPLE_ALPHA_TO_COVERAGE),H(1),q(1),x.enable(x.BLEND),x.blendFunc(x.SRC_ALPHA,x.ONE_MINUS_SRC_ALPHA),x.disable(x.DEPTH_TEST),B(S.veil,1),x.bindVertexArray(N.empty),x.drawArrays(x.TRIANGLES,0,3),x.disable(x.BLEND),x.enable(x.DEPTH_TEST),x.bindVertexArray(null),!0}function nn(e){if(V=d.requestAnimationFrame(nn),H&&e-H<10)return;let t=H?e-H:16.7,n=Math.min(t,80)/1e3;H=e,U=(U+n)%r,W=Math.min(1,W+n/2.6),K+=(G-K)*Math.min(1,n*5);for(let e of[0,1])et[e]+=(q[e]-et[e])*Math.min(1,n*2.5);let i=d.performance.now();tn(U),X.cpu+=(d.performance.now()-i-X.cpu)*.06,t<400&&(X.sum+=t,X.worst=Math.max(X.worst,t),++X.frames>=45||X.sum>900&&X.frames>3)&&(X.ms=X.sum/X.frames,X.fps=1e3/X.ms,sn(X.ms),X.frames=X.sum=0)}let rn=0,an=null,on=o!==void 0;function sn(e){let t=j.length-1;if(an){let{from:t,before:n}=an;an=null,rn=0,e>n*.92&&e<40&&(R=t,on=!0)}else e<=21?rn=0:++rn<2||(!on&&R<t?(an={from:R,before:e},R=e>55?t:R+1):e>55&&rn>2&&tt(`太慢`))}function $(){if(I||F!==`ready`)return;let e=!z&&B&&!u.hidden&&!p.matches;e&&!V?(H=0,X.frames=X.sum=0,V=d.requestAnimationFrame(nn)):e||Z()}let cn=()=>{F===`ready`&&!V&&(p.matches&&(W=1),tn(U))},ln=new d.IntersectionObserver(([e])=>{B=e.isIntersecting,$()},{rootMargin:`60px`});ln.observe(t);let un=new d.ResizeObserver(cn);un.observe(t);let dn=new d.MutationObserver(()=>{S&&(it(),cn())});for(let e=t;e;e=e.parentElement)dn.observe(e,{attributes:!0,attributeFilter:[`data-theme`]});let er=()=>{$(),cn()},tr=()=>{q=[0,0]},nr=e=>{let n=t.getBoundingClientRect();q=[((e.clientX-n.left)/n.width-.5)*2,((e.clientY-n.top)/n.height-.5)*2].map(e=>Math.max(-1,Math.min(1,e)))},rr=e=>{e.preventDefault(),Z(),tt(`顯示晶片把畫布收走了`)};return u.addEventListener(`visibilitychange`,$),p.addEventListener(`change`,er),f.addEventListener(`webglcontextlost`,rr),s&&d.matchMedia(`(hover: hover)`).matches&&(d.addEventListener(`pointermove`,nr,{passive:!0}),u.documentElement.addEventListener(`pointerleave`,tr)),async function(){if(!(x=f.getContext(`webgl2`,at)))throw Error(`沒有 WebGL2`);_=!!x.getContextAttributes()?.antialias;let e=String(x.getParameter(x.RENDERER));if(/^WebKit/.test(e)){let t=x.getExtension(`WEBGL_debug_renderer_info`);t&&(e=String(x.getParameter(t.UNMASKED_RENDERER_WEBGL)))}if(/swiftshader|llvmpipe|basic render|software/i.test(e))throw Error(`顯示晶片是軟體模擬的`);let t=Object.fromEntries(Object.entries({backdrop:C,land:w,stones:T,wood:E,reeds:D,grains:O,silk:ee,glows:te,runner:ne,figure:re,veil:k}).map(([e,t])=>[e,ot(t)]));x.flush();let n=dt(),r=x.getExtension(`KHR_parallel_shader_compile`);if(r)for(let e=0;e<600&&!I&&Object.values(t).some(e=>!x.getProgramParameter(e.p,r.COMPLETION_STATUS_KHR));e++)await new Promise(e=>d.setTimeout(e,12));if(I||F===`gone`)return;Object.values(t).forEach(st),S=t;let i=await n;if(I||F===`gone`)return;if(!i){let e=g(),t,n=d.performance.now();for(;!(t=e.next()).done;)if(d.performance.now()-n>8){if(await new Promise(e=>d.setTimeout(e)),I||F===`gone`)return;n=d.performance.now()}i=t.value}let a=Math.round(i.count*h),o=y(220),s=b(),c=x.FLOAT,l=[],u=.37,p=()=>u=(u*7.13+.319)%1;for(let[e,t,n]of i.lamps)l.push(e,t,n,.34,12,p(),1,0);for(let e=0;e<40;e++)l.push(e/40*22+p(),(p()*2-1)*2.6,.25+1.3*p(),.05,e%3?12:9,p(),.9,1);l.push(0,0,0,.95,7,0,.55,2);let A=x.createTexture();x.bindTexture(x.TEXTURE_2D,A),x.texImage2D(x.TEXTURE_2D,0,x.RGBA,i.map.width,i.map.height,0,x.RGBA,x.UNSIGNED_BYTE,i.map.data),x.generateMipmap(x.TEXTURE_2D);for(let[e,t]of[[x.TEXTURE_WRAP_S,x.REPEAT],[x.TEXTURE_WRAP_T,x.CLAMP_TO_EDGE],[x.TEXTURE_MIN_FILTER,x.LINEAR_MIPMAP_LINEAR]])x.texParameteri(x.TEXTURE_2D,e,t);N={count:a,tex:A,empty:x.createVertexArray(),land:lt([[o.verts,2,c]],o.index),landCount:o.index.length,rock:lt([[s.verts,3,c]],s.index),rockCount:s.index.length,grains:lt([[i.T,4,c],[i.N,4,x.BYTE,1],[i.I,4,x.UNSIGNED_BYTE,1],[i.L,4,x.UNSIGNED_BYTE,1]].map(([e,t,...n])=>[e.subarray(0,a*t),t,...n])),wood:ut(i.wood,12),woodCount:i.woodCount,reeds:ut(i.reeds,8),reedCount:Math.round(i.reedCount*(m?.6:1)),silk:ut(i.silk,8),silkCount:i.silkCount,light:ut(new Float32Array(l),8),lightCount:l.length/8,body:lt([[v(ie),4,c]])}}().then(()=>{I||F===`gone`||(it(),F=`ready`,p.matches&&(W=1),tn(U),f.style.opacity=`1`,J(!0),c?.(`ready`),$())}).catch(tt),{ready:Y,pause(){z=!0,Z()},resume(){z=!1,$()},setProgress(e){G=Math.min(1,Math.max(0,+e||0)),V||(K=G,cn())},renderAt(e,t=1,n=0){return W=t,G=K=n,U=e,F===`ready`&&tn(e)},stats:()=>({state:F,tier:R,fps:+X.fps.toFixed(1),frameMs:+X.ms.toFixed(2),cpuMs:+X.cpu.toFixed(2),worstMs:+X.worst.toFixed(1),grains:N?.count,width:f.width,height:f.height,running:!!V}),dispose(){I=!0,L?.(),Z(),J(!1),ln.disconnect(),un.disconnect(),dn.disconnect(),u.removeEventListener(`visibilitychange`,$),p.removeEventListener(`change`,er),f.removeEventListener(`webglcontextlost`,rr),d.removeEventListener(`pointermove`,nr),u.documentElement.removeEventListener(`pointerleave`,tr),x?.getExtension(`WEBGL_lose_context`)?.loseContext(),f.remove(),Q.remove()}}}export{N as mount};