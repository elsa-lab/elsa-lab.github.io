import{a as e,o as t}from"./pace.Ck4wxIly.js";var n=Math.PI*2,r=.6,i=.25,a=.05,o=e=>.085+.04*Math.sin(2*e+.6)+.02*Math.sin(5*e+1.3),s={grass:0,teal:1,green:2,lime:3,coral:4,violet:5,pink:6,amber:7,blue:8,trail:9,stone:10,trunk:11,lamp:12,core:13},c=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},l=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),u=e=>e-n*Math.round(e/n),d=[{t:.45,hue:[`green`,`teal`,`lime`],trees:[`round`,`round`,`cypress`,`round`,`bushy`]},{t:1.35,hue:[`teal`,`blue`,`green`],trees:[`willow`,`willow`],pond:!0},{t:2.25,hue:[`coral`,`pink`,`coral`],trees:[`cloud`,`round`,`cloud`,`round`,`bushy`]},{t:3.15,hue:[`lime`,`green`,`teal`],trees:[`cypress`,`cypress`,`round`,`cypress`,`cypress`],arch:!0},{t:4.05,hue:[`blue`,`teal`,`blue`],trees:[`pine`,`pine`,`pine`,`pine`,`pine`,`pine`]},{t:4.95,hue:[`violet`,`pink`,`violet`],trees:[`cloud`,`round`,`cloud`,`willow`,`bushy`]},{t:5.8,hue:[`amber`,`lime`,`coral`],trees:[`hero`,`round`,`cypress`]}];function f(e){let t=d[0],n=1/0;for(let r of d){let i=Math.abs(u(r.t-e));i<n&&(t=r,n=i)}return t}function*p(e=1){let t=c(20251207),r=[],p=[],g=[],_=[],v=[],y=[],b=[],x=(e,n,i,o,s,c,u,d,f,m,h,y=0,b=0)=>{let x=Math.hypot(c,u,d)||1;r.push(e,n),p.push(i,o,s),g.push(c/x*127,u/x*127,d/x*127,l(f)*127),_.push(m,t()*255,l(h/a)*255,t()*255),v.push(0,l(y)*255,l(b)*255,0)},S=()=>{let e=t()*2-1,r=t()*n,i=Math.sqrt(1-e*e);return[Math.cos(r)*i,e,Math.sin(r)*i]},C=t=>Math.max(1,Math.round(t*e)),w=()=>(.0135+.0095*t())/Math.sqrt(e),T=(e,r,i,a=0,o=.022)=>{for(let c=0,l=C(34);c<l;c++){let u=c/l,d=t()*n;x(e,r,Math.cos(d)*o*i*(1.3-u*.6)+a*u*u*i,u*i*.62,Math.sin(d)*o*i*(1.3-u*.6),Math.cos(d),.2,Math.sin(d),.35+.4*u,s.trunk,.012)}},ee=(e,n,r,i,a,o,s,c)=>{let u=s.reduce((e,t)=>e+t[3]*t[3],0);for(let[d,f,p,m,h=1]of s)for(let s=0,g=C(o*m*m/u);s<g;s++){let[o,s,u]=S(),g=.84+.2*t(),_=d+o*m*g,v=f+s*m*g*h,y=p+u*m*g,b=l((v-c+.3*r)/(.6*r));x(e,n,_,v,y,o*.8+_/r*1.1,s*.8+(v-c)/r*1.4+.12,u*.8+y/r*1.1,.4+.6*b*(.75+.25*s),t()<.82?i:a,w(),.35+.65*b)}},E={round(e,n,r,i,a){T(e,n,r);let o=[[0,.7*r,0,.24*r]];for(let e=0;e<6;e++){let n=e*2.4+t(),i=(.15+.08*t())*r;o.push([Math.cos(n)*i,(.56+.26*t())*r,Math.sin(n)*i,(.13+.07*t())*r])}ee(e,n,r,i,a,620,o,.66*r)},hero(e,n,r,i,a){r*=1.42,T(e,n,r,.02,.034);let o=[[0,.72*r,0,.24*r]];for(let e=0;e<11;e++){let n=e*2.4,i=(.17+.13*t())*r;o.push([Math.cos(n)*i,(.5+.34*t())*r,Math.sin(n)*i,(.1+.07*t())*r])}ee(e,n,r,i,a,1700,o,.66*r)},cloud(e,n,r,i,a){let o=(t()-.5)*.35;T(e,n,r*1.35,o);let s=[];for(let e=0;e<6;e++){let t=e/5,n=e*2.4+.6,i=(.24-.2*t)*r;s.push([Math.cos(n)*i+o*t*r*.8,(.36+.6*t)*r,Math.sin(n)*i,(.17-.05*t)*r,.42])}ee(e,n,r,i,a,560,s,.62*r)},cypress(e,r,i,a,o){i*=1.18,T(e,r,i*.4);for(let s=0,c=C(330);s<c;s++){let s=t(),c=t()*n,l=.105*i*Math.sin(Math.PI*s**.62)*(.86+.2*t());x(e,r,Math.cos(c)*l,(.07+.95*s)*i,Math.sin(c)*l,Math.cos(c),.35,Math.sin(c),.42+.58*s,t()<.85?a:o,w()*.9,.5*s)}},pine(e,r,i,a,o){i*=1.15,T(e,r,i*.7);for(let s=0,c=C(430);s<c;s++){let s=Math.floor(t()*5),c=t(),l=t()*n,u=1-s*.165,d=(.05+.036*s)*i*Math.sqrt(c)*(.9+.2*t());x(e,r,Math.cos(l)*d*1.35,(u-c*.2)*i,Math.sin(l)*d*1.35,Math.cos(l),.75,Math.sin(l),.42+.58*(1-c)*(.6+.4*u)+.08,t()<.85?a:o,w()*.85,.4*u)}},willow(e,n,r,i,a){T(e,n,r*1.1,.03,.028);for(let o=0,s=C(38);o<s;o++){let s=o*2.4,c=(.1+.24*t())*r,l=(.98-c/r*.5)*r,u=(.4+.32*t())*r;for(let o=0;o<17;o++){let d=o/16,f=c*(.35+.8*Math.sqrt(d));x(e,n,Math.cos(s)*f,l-u*d*d+.03*r*Math.sin(d*3),Math.sin(s)*f,Math.cos(s),.8-d,Math.sin(s),.9-.45*d,t()<.8?i:a,w()*.85,.3+.7*d)}}},bushy(e,n,r,i,a){for(let n=0;n<3;n++)D(e+(t()-.5)*.14,-.185+(t()-.5)*.04,.04+.03*t(),n?i:a,a)}},D=(e,n,r,i,a)=>{let s=n-o(e),c=r+.045;Math.abs(s)<c&&(n=o(e)+(s<0?-c:c)),b.push([e,n,r*1.3,.55]);for(let o=0,s=C(92);o<s;o++){let[o,s,c]=S(),l=Math.abs(s);x(e,n,o*r,l*r*.82,c*r,o,l+.2,c,.35+.65*l,t()<.8?i:a,w()*.9,.25)}};for(let e of d){yield;let n=e.hue.map(e=>s[e]),r=e.trees.length;e.trees.forEach((i,a)=>{let o=e.t+((a+.5)/r-.5)*.84+(t()-.5)*.05,s=a%2,c=(i===`hero`?-.1:s?-.185:-.075)+(t()-.5)*.03,l=.215+.075*t(),u=n[a%2?+(t()<.5):0],d=n[2];if(E[i](o,c,l,u,d),i!==`bushy`){let e=i===`cypress`?.05:i===`pine`?.075:i===`hero`?.15:.09;b.push([o,c,e,.8])}})}yield;for(let e=0;e<26;e++){let r=e/26*n+t()*.12,i=f(r);D(r,l(o(r)+.085+t()*.05,.13,.225),.02+.018*t(),s[i.hue[e%3]],s[i.hue[2]])}for(let e=0;e<13;e++){let r=e/13*n+t()*.3,i=e%3?o(r)+.07+.05*t():-.215+.05*t(),a=.016+.018*t();b.push([r,i,a*1.5,.5]);for(let e=0,t=C(70);e<t;e++){let[e,t,n]=S(),o=Math.abs(t);x(r,i,e*a*1.25,o*a*.85,n*a,e,o+.1,n,.4+.6*o,s.stone,.014)}}for(let e=0;e<12;e++){let t=e/12*n+.2,r=e%2?1:-1,i=o(t)+r*.05,a=.085;for(let e=0,n=C(14);e<n;e++)x(t,i,0,e/n*a,0,r,.3,.6,.8,s.stone,.0065);for(let e=0,n=C(16);e<n;e++){let[e,n,r]=S();x(t,i,e*.0085,a+n*.011,r*.0085,e,n,r,1,s.lamp,.011,0,1)}y.push([t,i,a,1])}for(let{t:e}of d.filter(e=>e.arch)){let r=o(e),i=.098;for(let a=0,o=C(900);a<o;a++){let a=t(),o=t()*n,c=a<.42,u=c?0:(a-.42)/.58*Math.PI,d=t()<.5?-1:1,f=.075,p=c?a/.42*f:f+Math.sin(u)*i*.92,m=c?d*i:Math.cos(u)*i,h=c?d:Math.cos(u),g=c?0:Math.sin(u),_=.017*(1+.12*Math.sin(Math.floor(a*40)*2.7));x(e,r,Math.cos(o)*_*1.2,p+Math.sin(o)*_*g,m+Math.sin(o)*_*h,Math.cos(o),Math.sin(o)*g+.1,Math.sin(o)*h,.45+.55*l(p/.16),s.stone,.0145)}b.push([e,r-i,.035,.7],[e,r+i,.035,.7])}for(let e=0;e<210;e++){e%60==0&&(yield);let r=e/210*n+t()*.03,a=.02+.15*t()*t()*t(),o=f(r),c=t()<.7?s.green:s[o.hue[0]],l=(t()-.5)*.3;for(let e=0,n=C(8+a*170);e<n;e++){let u=e/n,d=.006-a*u,f=t()<.1,p=.016*(1-u*.75);x(r,i,l*a*u*u+(t()-.5)*p,d,.004-Math.max(0,-d-.09)*.12+t()*.006,(t()-.5)*.8,.35,1,.85-.45*u,f?s[o.hue[2]]:c,w()*(.9-.35*u),.15+.6*u)}}let O=d.filter(e=>e.pond).map(({t:e})=>[e,-.085,.3,.105]),k=(e,t)=>O.some(([n,r,i,a])=>{let o=u(e-n)/i,s=(t-r)/a,c=o*o+s*s;return c<1.16&&c<1+.16*Math.sin(5*Math.atan2(s,o)+1)});for(let r=0,a=C(17e3);r<a;r++){r%6e3==0&&(yield);let a=t()*n,c=(t()*2-1)*i*.985;if(k(a,c)||Math.abs(c-o(a))<.021+.012*t())continue;let l=f(a),u=Math.sin(a*13+c*31)+Math.sin(a*29-c*47),d=t()<.05+.09*(u>.9),p=d?s[l.hue[Math.floor(t()*3)]]:t()<.72?s.grass:s[l.hue[0]];x(a,c,0,.002+.011*t()*(d?1.6:1),0,(t()-.5)*.9,1,(t()-.5)*.9,(d?.9:.42+.3*t())+.12*u*.5,p,(d?.0125:.011+.008*t())/Math.sqrt(e),.3,d?.16:0)}let A=r.length/2;for(let e=0;e<A;e+=16e3)yield,m(r,p,v,y,e,Math.min(A,e+16e3));yield;let j=new Uint32Array(A);for(let e=0;e<A;e++)j[e]=e;for(let e=A-1;e>0;e--){let n=Math.floor(t()*(e+1)),r=j[e];j[e]=j[n],j[n]=r}let M=(e,t,n)=>{let r=new n(A*t);for(let n=0;n<A;n++)for(let i=0;i<t;i++)r[n*t+i]=e[j[n]*t+i];return r},N={count:A,lamps:y};return yield,N.C=M(r,2,Float32Array),N.O=M(p,3,Float32Array),yield,N.N=M(g,4,Int8Array),N.I=M(_,4,Uint8Array),N.L=M(v,4,Uint8Array),yield,N.map=h(y,b,k),N}function m(e,t,n,r,i,a){let o=new Float64Array(r.length),s=[],c=1/0,l=-1/0,d;for(let e=i;e<a;e++){let n=t[e*3];c=Math.min(c,n),l=Math.max(l,n)}for(let f=i;f<a;f++){let i=e[f*2],a=t[f*3],p=t[f*3+1],m=e[f*2+1]+t[f*3+2];if(i!==d){d=i,s.length=0;for(let e of r){let t=u(i-e[0]);t+c>=.3||t+l<=-.3||(o[s.length]=t,s.push(e))}}let h=0;for(let e=0;e<s.length;e++){let t=s[e],n=o[e]+a,r=m-t[1],i=p-t[2],c=n*n+r*r+i*i;c<.09&&(h+=.0022/(c+.0022))}n[f*4]=Math.min(255,h*255)}}function h(e,t,r){let a=1024,s=new Uint8Array(a*96*4),c=new Float32Array(a*96).fill(1),u=new Float32Array(a*96),d=new Float32Array(a*96),f=(e,t,r,o)=>{let s=Math.floor((e-r)/n*a),c=Math.ceil((e+r)/n*a),l=Math.max(0,Math.floor(((t-r)/i*.5+.5)*96)),u=Math.min(95,Math.ceil(((t+r)/i*.5+.5)*96));for(let r=l;r<=u;r++)for(let l=s;l<=c;l++){let s=(l+.5)/a*n-e,c=((r+.5)/96*2-1)*i-t;o((l%a+a)%a+r*a,s*s+c*c,s,c)}};for(let[e,n,r,i]of t)f(e,n,r*1.5,(e,t)=>{c[e]*=1-i*Math.exp(-t/(r*r)*1.6)});for(let[t,n]of e)f(t,n,.3,(e,t)=>{u[e]+=.009/(t+.009)*Math.exp(-t*22)});let p=Array.from({length:a},(e,t)=>o((t+.5)/a*n));for(let e=0;e<96;e++)for(let t=0;t<a;t++){let n=((e+.5)/96*2-1)*i,r=Math.abs(n-p[t]);d[t+e*a]=.34*l(1.4-r/.02)}for(let e=0;e<24;e++){let t=e/24*n;f(t,o(t),.05,(e,t,n,r)=>{let i=Math.hypot(n/.034,r/.021);d[e]=Math.max(d[e],l((1.08-i)*7))})}for(let e=0;e<96;e++)for(let t=0;t<a;t++){let o=t+e*a,l=(t+.5)/a*n,f=((e+.5)/96*2-1)*i;s[o*4]=c[o]*255,s[o*4+1]=Math.min(1,u[o])*255,s[o*4+2]=d[o]*255,s[o*4+3]=r(l,f)?255:0}return{width:a,height:96,data:s}}function g(e){let t=c(7),n=new Float32Array(e*4),r=[.24,.08,.08,.07,.07,.045,.045,.035,.035,.3];for(let i=0;i<e;i++){let e=t(),a=0;for(;a<9&&e>r[a];)e-=r[a++];n.set([a,t(),t(),.86+.16*t()],i*4)}return n}var _=1.5,v=-Math.log(r)/n,y=e=>e.toFixed(6),b=`#version 300 es
precision highp float;
#define TAU 6.28318530718
const float K=${y(v)},SHRINK=${y(r)},HALF=${y(i)},RISE=${y(.36)},A=${y(_)},TURNS=${y(8)};
uniform mat4 uVP;uniform vec3 uEye,uKey;uniform vec2 uRes;
uniform float uTau,uCopy,uPhi,uPx,uDpr,uIn,uDark,uRho,uHop;
uniform vec3 uPal[14];uniform vec3 uBg,uSky,uHalo,uWarm,uGroundA,uGroundB;uniform vec2 uHill;
uvec3 pcg(uvec3 v){v=v*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>16u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return v;}
vec3 h3(uint a,uint b){return vec3(pcg(uvec3(a,b,77u)))*(1./4294967295.);}
float way(float t){return .085+.04*sin(2.*t+.6)+.02*sin(5.*t+1.3);}
float lift(float t,float r){return .010*sin(3.*t+r*17.)+.007*sin(7.*t-r*23.);}
void frame(float a,out float s,out vec3 er,out vec3 et){s=exp(-K*a);float p=uPhi+a;er=vec3(cos(p),0.,sin(p));et=vec3(er.z,0.,-er.x);}
vec3 place(float a,float r,vec3 o){float s;vec3 er,et;frame(a,s,er,et);return s*(er*(1.+r+o.z)+et*o.x+vec3(0.,o.y-RISE,0.));}
vec3 skyAt(vec2 f){
  vec2 uv=f/uRes,q=(f-uHill)/uRes.x;q.y*=1.3;float d=dot(q,q),e=1.-smoothstep(0.,1.,length(uv*2.-1.)*.98);
  return mix(uBg,uSky,(.38+.62*exp(-d*7.))*e*(uDark>.5?1.25:1.))+(uDark>.5?uHalo*.20*exp(-d*22.)*e:vec3(0.));
}
float formed(float a,float j){float x=clamp(a/(TAU*3.),0.,1.);return smoothstep(-A*.84,-.13,a+j*.36)*smoothstep(0.,.4,uIn*1.4-(1.-x));}
`,x={vs:`${b}void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,1.,1.);}`,fs:`${b}out vec4 o;
void main(){
  vec3 c=skyAt(gl_FragCoord.xy);
  if(uDark>.5){
    vec2 uv=gl_FragCoord.xy/uRes,g=gl_FragCoord.xy/uDpr/12.;vec2 id=floor(g);vec3 h=h3(uint(id.x)+19u,uint(id.y)+7u);
    if(h.x>=.9){
      float r=length(fract(g)-.5-(h.yz-.5)*.7);
      c+=uPal[9]*smoothstep(.07+.05*h.y,0.,r)*(.2+.6*h.z*h.z)*(.75+.25*sin(uTau*(2.+floor(h.y*5.))+h.z*TAU))*smoothstep(.15,.8,uv.y)*smoothstep(0.,.12,min(min(uv.x,1.-uv.x),1.-uv.y));
    }
  }
  c+=(h3(uint(gl_FragCoord.x),uint(gl_FragCoord.y)).x-.5)/255.;
  o=vec4(c,1.);
}`},S={vs:`${b}layout(location=0) in vec4 aG;out vec4 vG;out vec3 vP,vN;
void main(){
  float a=aG.x+TAU*float(gl_InstanceID),t=a+A-uTau;
  float s;vec3 er,et;frame(a,s,er,et);
  float up=aG.z+(aG.w>.5?0.:lift(t,aG.y))+(aG.w>.5?lift(t,HALF)*smoothstep(-.1,0.,aG.z):0.);
  vec3 p=place(a,aG.y,vec3(0.,up,0.));
  vN=aG.w>.5?normalize(er+vec3(0.,.12,0.)):vec3(0.,1.,0.);
  vG=vec4(a,aG.y,aG.z,aG.w);vP=p;gl_Position=uVP*vec4(p,1.);
}`,fs:`${b}in vec4 vG;in vec3 vP,vN;out vec4 o;uniform sampler2D uMap;
float n1(float x,float y,float per){vec2 p=vec2(x,y),i=floor(p),w=fract(p);w=w*w*(3.-2.*w);
  #define G(X,Y) h3(uint(mod(i.x+X,per)),uint(i.y+Y+400.)).x
  return mix(mix(G(0.,0.),G(1.,0.),w.x),mix(G(0.,1.),G(1.,1.),w.x),w.y);}
void main(){
  float a=vG.x,t=a+A-uTau,s=exp(-K*a);
  if(formed(a,-.5)<1.){
    vec2 cell=floor(vec2(t*(1200./TAU),(vG.y+vG.z*1.3)*190.));
    vec3 h=h3(uint(mod(cell.x,1200.)),uint(cell.y+900.));
    if(formed(a,h.x-.5)<.74+.36*(h.y-.5))discard;
  }
  float key=max(dot(normalize(vN),uKey),0.);
  vec3 c;
  if(vG.w<.5){
    vec4 m=texture(uMap,vec2(t/TAU,vG.y/HALF*.5+.5));
    float far=1.-smoothstep(.3,.9,fwidth(vG.y)*143.);
    float fine=far>0.?mix(.5,n1(t*(900./TAU),vG.y*143.,900.),far):.5;
    float g=mix(.5,n1(t*(300./TAU),vG.y*48.,300.),smoothstep(-1.,1.,far))*.6+fine*.4;
    c=mix(uGroundA,uGroundB,m.r*(.45+.75*g));
    c=mix(c,uPal[10]*(uDark>.5?mix(.5,.95,m.b):1.)*(.82+.26*g)*(.5+.5*m.r),m.b*(uDark>.5?1.:mix(.7,1.,m.b)));
    if(m.a>.35){
      float w=sin(vG.y*300.+sin(t*40.+uTau*3.)*1.4+n1(t*(500./TAU),vG.y*70.,500.)*5.-uTau*8.);
      vec3 h2=h3(uint(mod(floor(t*(700./TAU)),700.)),uint(vG.y*300.+300.));
      vec3 water=uDark>.5?mix(uSky*1.15,uHalo*.72,.30+.24*smoothstep(.2,1.,w))+uPal[9]*step(.965,h2.x)*(.5+.5*sin(uTau*(4.+floor(h2.y*6.))+h2.z*TAU))*.9:mix(mix(uHalo,uSky,.35),vec3(1.),.22+.38*smoothstep(.4,1.,w));
      c=mix(c,water,smoothstep(.35,.6,m.a));
    }
    if(m.a>.25&&m.a<.75)c=mix(c,uDark>.5?uPal[9]:vec3(1.),smoothstep(.25,.45,m.a)*(1.-smoothstep(.5,.75,m.a))*.65);
    c+=uDark>.5?uWarm*m.g*(.30+.45*g):(uWarm-c)*m.g*.42;
    // 踩過的踏石亮起來，再慢慢暗回去
    float k=floor(t/TAU*24.+.5)/24.*TAU,ago=a-(t-k),lit=smoothstep(.55,.9,m.b)*step(0.,ago)*exp(-ago*2.6)*(1.-exp(-ago*60.));
    c=mix(c,uDark>.5?mix(uWarm,uPal[12],.5):uWarm,lit*(uDark>.5?.72:.9));
    float n=exp(-(a*a*9.+(vG.y-uRho)*(vG.y-uRho)*60.));
    c+=uDark>.5?uWarm*n*(.10+.16*g):(uWarm-c)*n*.28;
    c*=1.-.35*smoothstep(HALF*.8,HALF,abs(vG.y))*(uDark>.5?1.:.3);
  }else{
    float y=vG.z,b=n1(t*(260./TAU),y*70.,260.),band=.5+.5*sin(y*210.+b*3.+sin(t*9.)*1.2)*(1.-smoothstep(.6,2.2,fwidth(y)*210.));
    c=mix(uGroundA*.75,uGroundB*.8,band*.45+.3*b)*(.35+.95*key);
    c=mix(c,uPal[0]*(uDark>.5?.42:.9)*(.6+.6*b),smoothstep(-.03-.03*b,-.004,y));
    if(y<-.02)c=mix(c,skyAt(gl_FragCoord.xy),1.-smoothstep(-.40,-.02,y));
  }
  c=mix(c,uSky,clamp(-vP.z*.24+.02,0.,.3));
  float bottom=smoothstep(0.,.13,gl_FragCoord.y/uRes.y);
  if(bottom<1.)c=mix(skyAt(gl_FragCoord.xy),c,bottom);
  o=vec4(c,1.);
}`},C=e=>({vs:`${e?b.replace(`#version 300 es`,`#version 300 es
#extension GL_ANGLE_multi_draw : require`):b}
layout(location=0) in vec2 aC;layout(location=1) in vec3 aO;layout(location=2) in vec4 aN;layout(location=3) in vec4 aI;layout(location=4) in vec4 aL;
${e?`uniform float uGrows[8];`:`uniform float uGrow;`}
uniform float uRecall;out vec3 vCol;out vec4 vS;
void main(){
  ${e?`float uGrow=uGrows[gl_DrawID],copy=float(gl_DrawID);`:`float copy=uCopy;`}
  float a=mod(aC.x+uTau,TAU)-A+TAU*copy;uint id=uint(gl_VertexID);
  vec3 h=h3(id,1u);float s;vec3 er,et;frame(a,s,er,et);
  float fo=formed(a,h.x-.5),g=1.-fo,sway=aL.y;
  vec3 of=aO;of.y+=lift(aC.x,aC.y);
  of.x+=sway*.010*sin(uTau*5.+aC.x*11.+aO.y*18.);of.z+=sway*.007*sin(uTau*4.+aC.x*7.+aO.x*25.);
  vec3 p=s*(er*(1.+aC.y+of.z)+et*of.x+vec3(0.,of.y-RISE,0.));
  // 雜訊：同一粒點先散在空中，愈靠近代理人愈落定
  if(g!=0.){
    vec3 r=h3(id,2u)*2.-1.;float g2=g*g*(3.-2.*g);
    p+=s*g2*(er*r.x*(.42+.12*r.y)+et*r.y*.34+vec3(0.,abs(r.z)*.40+.05,0.));
    p+=s*g*.045*vec3(sin(a*9.+h.x*TAU),cos(a*11.+h.y*TAU),sin(a*8.+h.z*TAU));
  }
  // 記憶：樹上有一部分葉子不從雜訊來，是從上一圈的同一棵樹上飛過來的，落在同一個位置
  float fly=0.,big=s;
  if(a<0.&&aO.y>.05&&h.z<uRecall){
    float go=-1.32+.66*h.x,m=smoothstep(go,go+.56,a),e=sin(m*3.14159265);
    vec3 home=er*(1.+aC.y+of.z)+et*of.x+vec3(0.,of.y-RISE,0.);
    float grown=smoothstep(.55,1.,uIn);
    p=mix(p,s*(home*mix(SHRINK,1.,m)+e*(vec3(0.,.13+.13*h.y,0.)+et*(.16*h.y-.02)+er*.05*(h.x-.5))),grown);
    fo=mix(fo,1.,grown);fly=e*grown;big=s*mix(1.,mix(SHRINK,1.,m),grown);
  }
  gl_Position=uVP*vec4(p,1.);
  float unit=big*uPx/gl_Position.w,px=mix((.0048+.0058*h.y*h.y)*sqrt(uGrow),aI.z*.05*uGrow,smoothstep(.2,1.,fo))*unit;
  vec2 edge=abs(gl_Position.xy/gl_Position.w);
  px*=smoothstep(-A,-A*.74,a-.12*h.z)*smoothstep(0.,.12,uIn)*smoothstep(1.,mix(.66,.9,fo),edge.x+.10*(h.y-.5))*smoothstep(1.02,mix(.60,.88,fo),edge.y+.12*(h.x-.5));
  gl_PointSize=max(px,1.15*uDpr);
  if(px<.04*uDpr){gl_Position=vec4(2.,2.,2.,1.);vCol=vec3(0.);vS=vec4(0.);return;}

  vec3 n=normalize(et*aN.x+vec3(0.,aN.y,0.)+er*aN.z+1e-4);
  float ao=max(aN.w,.05),key=max(dot(n,uKey),0.),rim=pow(1.-abs(dot(n,normalize(uEye-p))),3.);
  vec3 base=uPal[int(aI.x*255.+.5)]*(.74+.46*aI.y),c;
  float dr=aC.y+aO.z-uRho,near=exp(-((a-aO.x)*(a-aO.x)*8.+dr*dr*34.+aO.y*aO.y*16.));
  if(uDark>.5){
    c=base*(vec3(.17,.22,.34)*(.55+.45*n.y)*ao+vec3(.98,1.,1.06)*key*ao+.07*ao)+uHalo*rim*ao*.16;
    c+=base*uWarm*(aL.x*1.1+near*.75)+base*aL.z*1.1;
  }else{
    c=mix(mix(base,uPal[13],.34),mix(base,vec3(1.),.46),smoothstep(.02,.95,key*ao*1.05+.14*ao));
    c=mix(c,mix(uWarm,base,.35),clamp(aL.x*.5+near*.3,0.,.55));c=mix(c,uPal[7],aL.z*step(.9,aL.z));
  }
  c=uDark>.5?c+base*(uWarm*.35+.55)*fly:mix(c,base*.86,fly*.8);
  c=mix(c,uSky,clamp(-p.z*.24+.02,0.,.3));
  // 還沒落定的顏色一直在跳
  vCol=c;
  if(fo<.96){
    vec3 k=h3(id,uint(floor((a+9.)*24.)));
    vec3 nz=uDark>.5?mix(uPal[8],mix(uPal[5],uPal[1],step(.6,k.z)),step(.45,k.y))*(.12+1.05*k.x*k.x*k.x)+.25*step(.93,k.x):mix(uPal[8],mix(uPal[5],uPal[1],step(.6,k.z)),step(.45,k.y))*(.75+.5*k.x);
    vCol=mix(nz,c,smoothstep(.35,.96,fo));
  }
  float small=clamp(px/(1.15*uDpr),0.,1.);
  float q=h.z*TAU;vS=vec4(cos(q),sin(q),smoothstep(.45,.9,fo)*step(aL.z,.9),gl_PointSize);
  if(small<1.)vCol=mix(mix(uGroundB,uSky,.4),vCol,small);
}`,fs:`${b}uniform float uCut;in vec3 vCol;in vec4 vS;out vec4 o;
void main(){
  vec2 q=gl_PointCoord*2.-1.,r=vec2(q.x*vS.x-q.y*vS.y,(q.x*vS.y+q.y*vS.x)*1.55);
  float d=mix(.86-max(abs(q.x),abs(q.y)),1.-length(r),vS.z);
  float al=clamp(d*vS.w*.5+.5,0.,1.);if(al<uCut)discard;
  o=vec4(vCol*(1.+.16*(-q.y)*vS.z),al);
}`}),w={vs:`${b}out vec2 vT;out float vW;const float STEP=.045;
float high(float a){return mix(uHop+.052,.016,smoothstep(0.,.30,a));}
vec3 at(float a){float t=a+A-uTau;return place(a,way(t),vec3(0.,high(a)+lift(t,way(t)),0.));}
void main(){
  float a=float(gl_VertexID>>1)*STEP,side=float(gl_VertexID&1)*2.-1.;
  vec4 p=uVP*vec4(at(a),1.),q=uVP*vec4(at(a+.012),1.);
  vec2 d=normalize((q.xy/q.w-p.xy/p.w)*uRes+1e-5),n=vec2(-d.y,d.x);
  float w=max(.034*exp(-K*a)*uPx/p.w,3.*uDpr);
  p.xy+=n*side*w/uRes*2.*p.w;p.z-=.0006*p.w;
  gl_Position=p;vT=vec2(a,side);vW=w;
}`,fs:`${b}in vec2 vT;in float vW;out vec4 o;
void main(){
  float x=vT.y,a=vT.x,core=exp(-pow(x*vW/(max(.055*vW,.62*uDpr)),2.)),glow=exp(-x*x*6.)-.0025;
  float flow=.62+.38*pow(.5+.5*sin(a*5.+uTau*14.),6.),seen=smoothstep(0.,.35,uIn*1.4-clamp(1.-a/(TAU*3.),0.,1.));
  float end=1.-smoothstep(TAU*(TURNS-1.6),TAU*(TURNS-.6),a);
  float k=(core*.95+glow*.26)*flow*seen*end;
  o=uDark>.5?vec4(mix(uWarm,uPal[12],core*.7)*k,0.):vec4(uWarm,1.)*clamp(core*.95+glow*.22,0.,1.)*mix(.75,1.,flow)*seen*end;
}`},T={vs:`${b}layout(location=0) in vec4 aM;layout(location=1) in vec4 aK;uniform int uLightsPerTurn;out vec2 vQ;out vec4 vC;
void main(){
  vec2 q=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;float a,k=1.;vec3 p;float s,w;
  if(aK.w>1.5){a=0.;s=aK.w>2.5?1.:.0;p=aK.w>2.5?place(0.,uRho,vec3(0.,uHop+.05+lift(A-uTau,uRho),0.)):vec3(0.,-.004,0.);w=aM.w;k=uIn;}
  else{
    float turn=float(gl_InstanceID/uLightsPerTurn);
    a=mod(aM.x+uTau,TAU)-A+TAU*turn;s=exp(-K*a);vec3 o=vec3(0.,aM.z+lift(aM.x,aM.y),0.);
    if(aK.w>.5){o.x=.05*sin(uTau*2.+aK.y*TAU);o.y+=.03*sin(uTau*3.+aK.y*17.);k=pow(.5+.5*sin(uTau*(3.+floor(aK.y*4.))+aK.y*40.),2.);}
    p=place(a,aM.y,o);w=aM.w*s;k*=smoothstep(.55,1.,formed(a,0.));
  }
  vec4 c=uVP*vec4(p,1.);float px=max(w*uPx/c.w,2.4*uDpr);
  k*=clamp(w*uPx/c.w/(2.4*uDpr),.35,1.);
  c.xy+=q*px/uRes*2.*c.w;c.z-=.012*c.w;gl_Position=c;vQ=q;vC=vec4(uPal[int(aK.x+.5)],k*aK.z);
}`,fs:`${b}in vec2 vQ;in vec4 vC;out vec4 o;
void main(){float d=dot(vQ,vQ);if(d>1.)discard;float g=(exp(-d*5.)-.0067)*vC.w,k=exp(-d*48.)*vC.w;o=uDark>.5?vec4(mix(uWarm,vC.rgb,.35)*g*.50+vC.rgb*k*.62,0.):vec4(vC.rgb,1.)*min(g*.34+k*.5,1.);}`},ee={vs:`${b}out vec2 vQ;
void main(){
  vQ=(vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.);
  vec4 c=uVP*vec4(place(0.,uRho,vec3(0.,uHop+.07+lift(A-uTau,uRho),0.)),1.);
  c.xy+=vQ*max(.36*uPx/c.w,44.*uDpr)/uRes*c.w;c.z-=.005*c.w;gl_Position=c;
}`,fs:`${b}in vec2 vQ;out vec4 o;
void main(){
  float d=dot(vQ*vec2(1.25,1.),vQ*vec2(1.25,1.));if(d>1.)discard;
  float e=(1.-d)*(1.-d),shade=exp(-d*9.)*e,k=smoothstep(.5,1.,uIn);
  o=uDark>.5?vec4(uBg*shade*.55+uWarm*(exp(-d*5.)*.34)*e,shade*.55)*k:vec4(uBg*shade*.62+uWarm*exp(-d*4.)*e*.34,shade*.62+exp(-d*4.)*e*.34)*k;
}`},E={vs:`${b}layout(location=0) in vec4 aB;uniform float uHere,uSelf;out vec4 vCol;
vec2 dir(float x){return vec2(sin(x),-cos(x));}
void main(){
  float i=uSelf>.5?0.:float(gl_InstanceID)+1.,far=max(i-7.,0.);vec3 h=h3(uint(gl_VertexID)+uint(i)*2801u,7u);
  // 1 到 7 份是火花：每一粒有自己的年齡 old，愈久離得愈遠
  float old=i<.5||far>0.?0.:(i-1.+h.x)/7.;
  float see=smoothstep(.5,1.,uIn),al=i<.5?1.:far>0.?.66-.15*far:1.05*pow(1.-old,1.1)*smoothstep(.12,.36,old)*step(h.z,mix(.10,.20,uDark)+.10*sin(old*3.14)-.10*old);
  // 校正點的大小只會讓透明度再降低。
  if(al*see<.01){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;vCol=vec4(0.);return;}
  float a=far>0.?far*TAU:old*(.12+.46*old),t=uHere+a,st=t/TAU*24.,f=fract(st),hop=4.*f*(1.-f)*.055;
  float ph=-3.14159265*st,w=sin(ph),v=cos(ph),part=floor(aB.x+.5),u=aB.y,side=1.;
  vec2 hip=vec2(-.06,.72),chest=vec2(.08,1.10),p=hip,q=chest;float r0=.092,r1=.135,z=0.;
  if(part>.5&&part<4.5){ // 腿：1、2 大腿，3、4 小腿
    side=mod(part,2.)>.5?1.:-1.;float ww=w*side,vv=v*side,th=.95*ww+.20,be=.20+1.2*max(0.,vv);z=.045*side;
    vec2 k=hip+dir(th)*.35;if(part<2.5){p=hip;q=k;r0=.088;r1=.062;}else{p=k;q=k+dir(th-be)*.36+vec2(.05,0.)*u;r0=.060;r1=.030;}
  }else if(part>4.5&&part<8.5){ // 手：5、6 上臂，7、8 前臂
    side=mod(part,2.)>.5?-1.:1.;float th=1.0*w*side-.05;z=-.105*side;vec2 sh=chest+vec2(-.01,.04),k=sh+dir(th)*.24;
    if(part<6.5){p=sh;q=k;r0=.052;r1=.042;}else{p=k;q=k+dir(th+1.3)*.23;r0=.040;r1=.024;}
  }else if(part>8.5){p=vec2(.155,1.425);q=p+vec2(.012,.03);r0=.165;r1=.165;}
  vec2 d=q-p,n=normalize(vec2(-d.y,d.x)+1e-5);float an=aB.z*TAU,r=mix(r0,r1,u);vec3 nr=vec3(n*cos(an),sin(an));
  if(part>8.5){float y=u*2.-1.,k=sqrt(max(0.,1.-y*y));nr=vec3(k*cos(an),y,k*sin(an));p=p+vec2(0.);d=vec2(0.);}
  vec3 o=vec3(p+d*u,z)+nr*r*aB.w;
  o*=.104;o.y+=hop;
  if(old>0.){ // 剛離身還看得出人形，之後收細、落到路上那道光裡
    float k=smoothstep(0.,.95,old),wave=sin(old*9.+h.y*2.4-uTau*6.);
    o.y=mix(o.y,mix(uHop+.052,.018,smoothstep(0.,.30,a)),pow(k,.62));o.z*=1.-.85*k;o.x*=1.-k;
    o+=(h.yzx*2.-1.)*vec3(.030,.022,.018)*sqrt(old)*(1.-.72*old);o.y+=.016*wave*old*(1.-old)*4.*h.z;
  }
  float s;vec3 er,et;frame(a,s,er,et);
  vec3 P=place(a,way(t)-o.z,vec3(o.x,o.y+lift(t,way(t)),0.));
  vec3 N=normalize(et*nr.x+vec3(0.,nr.y,0.)-er*nr.z);float key=max(dot(N,uKey),0.),rim=1.-abs(dot(N,normalize(uEye-P)));
  gl_Position=uVP*vec4(P,1.);gl_Position.z-=(i<.5?.02:.004)*gl_Position.w;
  float thin=part>.5&&part<8.5?mix(1.,.62,smoothstep(2.5,3.5,part)):1.15;
  float px=(i<.5||far>.5?(.0048+.0018*h.x)*thin:(.0026+.0052*h.y*h.y*h.y)*(1.-.35*old))*s*uPx/gl_Position.w;float want=px;px=max(px,(i<.5?1.05:.8)*uDpr);
  gl_PointSize=px;
  vec3 c=uDark>.5?mix(uWarm*1.05,mix(uPal[12],uPal[13],.7),smoothstep(.0,.55,key+.25*nr.y+.12)):mix(uPal[13],mix(uPal[13],uPal[9],.75),smoothstep(.25,1.,key));
  if(i>.5&&far<.5)c=uDark>.5?mix(uWarm,uPal[12],.75*(1.-old)*(1.-old)):mix(uWarm,uPal[13],.10*h.z*(1.-old));
  if(far>.5)c=uDark>.5?mix(uWarm,uPal[12],.3)*(.7+.5*key):mix(uPal[13],uWarm,.35);
  if(old>0.)al*=clamp(want/px,.3,1.);vCol=vec4(c,al*see);if(al*see<.01)gl_Position=vec4(2.,2.,2.,1.);
}`,fs:`${b}in vec4 vCol;out vec4 o;
uniform float uSelf,uCut;
void main(){float d=length(gl_PointCoord*2.-1.),al=1.-smoothstep(.72,1.,d);if(al<(uSelf>.5?uCut:.02))discard;o=uSelf>.5?vec4(vCol.rgb,vCol.a*al):vec4(vCol.rgb*vCol.a,uDark>.5?vCol.a*.5:vCol.a)*al;}`},D={bg:[`--c-bg`,`#05080F`,`#F1F4F8`],sky:[`--sky-horizon`,`#0D3355`,`#C9D8E8`],halo:[`--sky-halo`,`#3E86D8`,`#8FB2DC`],teal:[`--topic-cv`,`#5FD4E8`,`#0A6F88`],green:[`--topic-language`,`#7FDDB1`,`#1C6E4D`],lime:[`--topic-sim2real`,`#BDCF6E`,`#596517`],coral:[`--topic-robotics`,`#FF9077`,`#B23C27`],violet:[`--topic-generative`,`#D2AAF7`,`#75409D`],pink:[`--topic-eda`,`#F79EC5`,`#953466`],amber:[`--topic-drl`,`#F5BE68`,`#8C5806`],blue:[`--topic-hpc`,`#8FB4FF`,`#2F53A0`],trail:[`--c-trail`,`#BFE0FF`,`#3E5F86`],lamp:[`--dawn-5`,`#FFD9A8`,`#FBE7CC`],core:[`--c-core`,`#FFFFFF`,`#0D1524`],muted:[`--c-muted`,`#8E9BB2`,`#566379`],warm:[`--elsa-warn`,`#F5BE68`,`#F5BE68`]},O=[{dpr:2,keep:1},{dpr:1.5,keep:.8},{dpr:1.25,keep:.6},{dpr:1,keep:.42}],k=2800,A=[1,.6,.32,.16,.08,.04,.02,.012],j=Math.tan(13*Math.PI/180),M=1.6,N=4.02,te,P=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),ne=e=>{let t=Math.hypot(...e);return e.map(e=>e/t)},F=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],I=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2];function re(e,t,n,r){let i=ne(e.map((e,n)=>e-t[n])),a=ne(F([0,1,0],i)),o=F(i,a),s=n<M?j*M/n:j,c=1/(s*n),l=1/s,u=(t,n)=>[t[0]*n,t[1]*n,t[2]*n,-I(t,e)*n],d=u(a,c),f=u(o,l),p=u(i,1),m=new Float32Array(16);for(let e=0;e<4;e++)m[e*4]=d[e]-p[e]*r[0],m[e*4+1]=f[e]-p[e]*r[1],m[e*4+2]=p[e]*-1.0869565217391304+(e===3?-1.0434782608695652:0),m[e*4+3]=-p[e];return{m,tan:s}}function ie(e){let t=[[-1,-.8,-.5,-.2,.1,.4,.7,.9,1].map(e=>[e*i,0,0]),[[0,0],[.005,-.02],[.002,-.07],[-.008,-.14],[-.03,-.22],[-.07,-.31],[-.13,-.42]].map(([e,t])=>[i+e,t,1])],r=[],a=[];for(let i of t){let t=r.length/4;for(let t=0;t<=e;t++)for(let[a,o,s]of i)r.push(t/e*n-_,a,o,s);for(let n=0;n<e;n++)for(let e=0;e<i.length-1;e++){let r=t+n*i.length+e,o=r+i.length;a.push(r,o,r+1,r+1,o,o+1)}}return{verts:new Float32Array(r),index:new Uint16Array(a)}}function L(r,a={}){let{loop:s=14,theme:c,quality:l,interactive:u=!0,onState:d}=a,f=r.ownerDocument,m=f.defaultView,h=f.createElement(`canvas`);h.setAttribute(`aria-hidden`,`true`),h.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .6s ease`,m.getComputedStyle(r).position===`static`&&(r.style.position=`relative`),r.append(h);let v=m.matchMedia(`(prefers-reduced-motion: reduce)`),y=m.matchMedia(`(max-width: 47.99rem), (pointer: coarse)`).matches,b=y?.45:.85,j=null,M=null,F=null,I=null,L=`loading`,R=!1,z=null,B=a.transparent===!0,ae=!1,V=l??+!!y,oe=B,se=!0,H=0,ce=0,le=a.start??0,U=+(a.intro===!1),ue=0,W=0,G=[0,0],de=[0,0],et=[0,0],tt,K=0,q=0,J=!0,Y=!0,nt=null,rt=0,it=0,at,ot=new Promise(e=>{at=e}),X={frames:0,sum:0,fps:0,ms:0,cpu:0,worst:0},st=e=>{R||L===`gone`||(L=`gone`,cr(),h.style.opacity=`0`,at(!1),d?.(`gone`,e),r.dispatchEvent(new m.CustomEvent(`fx:gone`,{detail:{reason:String(e?.message??e)}})))},Z=f.createElement(`i`);Z.hidden=!0,r.append(Z);let ct=(e,t,n)=>{let r=e.getPropertyValue(t).trim();if(/^#[\da-f]{6}$/i.test(r)){let e=Number.parseInt(r.slice(1),16);return[(e>>16)/255,(e>>8&255)/255,(e&255)/255]}Z.style.color=``,Z.style.color=`var(${t}, ${n})`;let i=m.getComputedStyle(Z).color,a=i.startsWith(`color(`)?1:255;return i.match(/[\d.]+/g).slice(0,3).map(e=>Number(e)/a)},lt=()=>c??r.closest(`[data-theme]`)?.dataset.theme??f.documentElement.dataset.theme??`dark`;function ut(){let e=lt()!==`light`,t=e?1:2,n={},r=m.getComputedStyle(Z);for(let[e,i]of Object.entries(D))n[e]=ct(r,i[0],i[t]);let i=e?P(P(n.sky,n.green,.42),n.teal,.14):P(P(n.green,n.teal,.22),[1,1,1],.2),a=e?P(n.muted,n.trail,.35):P(n.trail,[1,1,1],.72),o=e?P(n.bg,n.muted,.42):P(n.core,n.trail,.5),s=t=>e?t:P(t,[1,1,1],.08);I={dark:e,bg:n.bg,sky:n.sky,halo:n.halo,warm:e?n.amber:P(n.warm,n.coral,.12),key:ne(e?[-.56,.72,.4]:[-.5,.8,.34]),groundA:e?P(n.bg,n.sky,.42):P(P(n.halo,n.blue,.4),n.green,.25),groundB:e?P(n.sky,n.green,.24):P(P(n.bg,n.green,.36),n.lime,.06),pal:[i,s(n.teal),s(n.green),s(n.lime),s(n.coral),s(n.violet),s(n.pink),e?n.amber.map(e=>e*1.12):P(n.warm,n.amber,.35),s(n.blue),n.trail,a,o,n.lamp,n.core].flat()}}let dt=(a.dpr??m.devicePixelRatio??1)>=1.5,en={alpha:!1,antialias:!dt,premultipliedAlpha:!0,powerPreference:`high-performance`,failIfMajorPerformanceCaveat:!0};function tn({vs:e,fs:t}){let n=j.createProgram(),r=[[j.VERTEX_SHADER,e],[j.FRAGMENT_SHADER,t]].map(([e,t])=>{let r=j.createShader(e);return j.shaderSource(r,t),j.compileShader(r),j.attachShader(n,r),r});return j.linkProgram(n),{p:n,list:r,u:null}}let nn=e=>{if(!j.getProgramParameter(e.p,j.LINK_STATUS))throw Error(`著色器編不過：${e.list.map(e=>j.getShaderInfoLog(e)).join(` `).trim()||j.getProgramInfoLog(e.p)}`);e.u={};for(let t=0,n=j.getProgramParameter(e.p,j.ACTIVE_UNIFORMS);t<n;t++){let{name:n}=j.getActiveUniform(e.p,t);e.u[n.replace(`[0]`,``)]=j.getUniformLocation(e.p,n)}e.list.forEach(e=>j.deleteShader(e))},rn=(e,t)=>{let n=j.createVertexArray();return j.bindVertexArray(n),e.forEach(([e,t,n,r,i],a)=>{j.bindBuffer(j.ARRAY_BUFFER,j.createBuffer()),j.bufferData(j.ARRAY_BUFFER,e,j.STATIC_DRAW),j.enableVertexAttribArray(a),j.vertexAttribPointer(a,t,n,!!r,0,0),i&&j.vertexAttribDivisor(a,1)}),t&&(j.bindBuffer(j.ELEMENT_ARRAY_BUFFER,j.createBuffer()),j.bufferData(j.ELEMENT_ARRAY_BUFFER,t,j.STATIC_DRAW)),j.bindVertexArray(null),n};function an(){return J&&=(K=r.clientWidth,q=r.clientHeight,!1),K>0&&q>0}function on(){if(!an())return!1;let e=a.dpr??Math.min(m.devicePixelRatio||1,O[V].dpr*(y?1.34:1)),t=Math.max(2,Math.round(K*e)),n=Math.max(2,Math.round(q*e)),r=t/K;return t!==G[0]&&(h.width=t),n!==G[1]&&(h.height=n),(t!==G[0]||n!==G[1]||r!==G[2])&&(G=[t,n,r]),!0}function sn(e){if(B||!F||j.isContextLost()||!on())return!1;I||ut();let t=(e/s%1+1)%1*n,[r,i,a]=G,c=r/i,l=((_-t)%n+n)%n,u=l/n*24,d=u-Math.floor(u),f=4*d*(1-d)*.055,p=.05*Math.sin(t)+de[0]*.1,m=.545+.02*Math.sin(t+1)+de[1]*.05+W*.42,h=N*(1+W*.2),g=[.055,-.262,.16],v=[g[0]+h*Math.cos(m)*Math.sin(p),g[1]+h*Math.sin(m),g[2]+h*Math.cos(m)*Math.cos(p)],{m:y,tan:b}=re(v,g,c,[0,0]),x=U*U*(3-2*U),S=I,C=(y[12]/y[15]*.5+.5)*r,w=(y[13]/y[15]*.5+.42)*i,T=o(l),ee=i/2/b,E=x>.5,D=e=>{let{p:n,u:o}=e;return j.useProgram(n),o.uVP&&j.uniformMatrix4fv(o.uVP,!1,y),o.uEye&&j.uniform3fv(o.uEye,v),o.uTau&&j.uniform1f(o.uTau,t),o.uIn&&j.uniform1f(o.uIn,x),o.uRho&&j.uniform1f(o.uRho,T),o.uHop&&j.uniform1f(o.uHop,f),o.uHere&&j.uniform1f(o.uHere,l),o.uHill&&j.uniform2f(o.uHill,C,w),e.box!==G&&(o.uRes&&j.uniform2f(o.uRes,r,i),o.uPx&&j.uniform1f(o.uPx,ee),o.uDpr&&j.uniform1f(o.uDpr,a),e.box=G),e.colors!==S&&(o.uKey&&j.uniform3fv(o.uKey,S.key),o.uDark&&j.uniform1f(o.uDark,+!!S.dark),o.uPal&&j.uniform3fv(o.uPal,S.pal),o.uBg&&j.uniform3fv(o.uBg,S.bg),o.uSky&&j.uniform3fv(o.uSky,S.sky),o.uHalo&&j.uniform3fv(o.uHalo,S.halo),o.uWarm&&j.uniform3fv(o.uWarm,S.warm),o.uGroundA&&j.uniform3fv(o.uGroundA,S.groundA),o.uGroundB&&j.uniform3fv(o.uGroundB,S.groundB),e.colors=S),o};tt!==G&&j.viewport(0,0,r,i),j.colorMask(!0,!0,!0,!0),j.depthMask(!0),j.clearDepth(1),j.clear(j.DEPTH_BUFFER_BIT),j.disable(j.BLEND),j.disable(j.CULL_FACE),j.disable(j.DEPTH_TEST),j.colorMask(!0,!0,!0,!1),j.enable(j.DEPTH_TEST),j.depthFunc(j.LEQUAL),D(M.land),j.bindVertexArray(F.ring),j.drawElementsInstanced(j.TRIANGLES,F.ringCount,j.UNSIGNED_SHORT,0,8),j.enable(j.SAMPLE_ALPHA_TO_COVERAGE);let O=D(M.grains);if(j.bindVertexArray(F.grains),z){let{counts:e,grows:t}=F.batches[V];M.grains.tier!==V&&(j.uniform1fv(O.uGrows,t),M.grains.tier=V),z.multiDrawArraysWEBGL(j.POINTS,F.firsts,0,e,0,8)}else for(let e=0;e<8;e++){let[t,n]=F.density[V][e];j.uniform1f(O.uCopy,e),j.uniform1f(O.uGrow,n),j.drawArrays(j.POINTS,0,t)}if(j.disable(j.SAMPLE_ALPHA_TO_COVERAGE),j.depthMask(!1),D(M.backdrop),j.bindVertexArray(F.empty),j.drawArrays(j.TRIANGLES,0,3),j.enable(j.BLEND),j.blendFunc(j.ONE,j.ONE_MINUS_SRC_ALPHA),j.disable(j.DEPTH_TEST),E&&(D(M.pool),j.bindVertexArray(F.empty),j.drawArrays(j.TRIANGLE_STRIP,0,4)),j.disable(j.BLEND),j.depthMask(!0),j.enable(j.DEPTH_TEST),j.enable(j.SAMPLE_ALPHA_TO_COVERAGE),E){let e=D(M.runner);j.uniform1f(e.uSelf,1),j.bindVertexArray(F.body),j.drawArrays(j.POINTS,0,k)}return j.disable(j.SAMPLE_ALPHA_TO_COVERAGE),j.enable(j.BLEND),j.depthMask(!1),D(M.thread),j.bindVertexArray(F.empty),j.drawArrays(j.TRIANGLE_STRIP,0,Math.floor(n*7.4/.045)*2),D(M.glows),j.bindVertexArray(F.glow),j.drawArraysInstanced(j.TRIANGLE_STRIP,0,4,F.glowCount),E&&(j.useProgram(M.runner.p),j.uniform1f(M.runner.u.uSelf,0),j.bindVertexArray(F.body),j.drawArraysInstanced(j.POINTS,0,k,10)),j.bindVertexArray(null),j.depthMask(!0),j.colorMask(!0,!0,!0,!0),tt=G,Y=!1,!0}let cn=()=>L===`ready`&&!oe&&se&&!f.hidden&&!v.matches;function ln(n){H=0;let r=cn(),i=r?ce?n-ce:16.7:0;if(r){ce=n;let e=Math.min(i,80)/1e3;le=(le+e)%s,U=Math.min(1,U+e/2.4),W+=(ue-W)*Math.min(1,e*5);for(let t=0;t<2;t++)de[t]+=(et[t]-de[t])*Math.min(1,e*3);i>=400&&(nt=null)}if(an()){if((r||Y)&&(ae||t(h,n))){v.matches&&(U=1);let t=m.performance.now();try{if(!sn(le))return}catch(e){st(e);return}if(ae&&(ae=!1,e(h,n)),L===`loading`&&(L=`ready`,h.style.opacity=`1`,at(!0),d?.(`ready`)),r){if(X.cpu+=(m.performance.now()-t-X.cpu)*.06,nt!==null){let e=n-nt;it+=e,rt++,X.worst=Math.max(X.worst,e)}nt=n}}r&&i<400&&(X.sum+=i,X.frames++,X.frames>=45||X.sum>900&&X.frames>3)&&(X.ms=rt?it/rt:0,X.fps=X.ms?1e3/X.ms:0,sr(X.sum/X.frames),it=rt=X.frames=X.sum=0),$()}}let un=V,dn=l===void 0,er=0,Q=0,tr=0,nr=null,rr=!1,ir=8,ar=0,or=4;function sr(e){let t=O.length-1;if(nr){let t=e>nr.before*.92&&e<40;if(t&&++tr<2)return;t&&(V=nr.from,ar=or,or*=3),nr=null,tr=er=0}else ar&&ar--,Q=e<18?Q+1:e>21?0:Q,rr&&Q>8&&(ir=8),dn&&Q>ir&&(Q=0,rr=V>un)&&V--,e<=21?er=0:++er<2||(dn&&V<t&&(!ar||rr||e>55)?(nr={from:V,before:e},rr&&(ir*=3),rr=!1,V=e>55?t:V+1):e>55&&er>2&&st(`太慢`))}let cr=()=>{m.cancelAnimationFrame(H),H=0};function $(){H||B||!F||R||L===`gone`||f.hidden||(L===`loading`||se&&(cn()||Y))&&(H=m.requestAnimationFrame(ln))}function lr(){cn()||(ce=0,nt=null,it=rt=X.frames=X.sum=0,cr()),$()}function ur(e,t){B&&!t&&(J=Y=ae=!0,I=null),B=t,oe=e,lr()}let dr=new m.IntersectionObserver(([e])=>{se=e.isIntersecting,lr()},{rootMargin:`60px`});dr.observe(r);let ei=new m.ResizeObserver(()=>{let e=r.clientWidth,t=r.clientHeight;(J||e!==K||t!==q)&&(K=e,q=t,J=!1,Y=!0,$())});ei.observe(r);let ti=new m.MutationObserver(()=>{I=null,Y=!0,$()});for(let e=r;e;e=e.parentElement)ti.observe(e,{attributes:!0,attributeFilter:[`data-theme`]});let ni=()=>lr(),ri=()=>{v.matches&&(U=1),Y=!0,lr()},ii=e=>{let t=r.getBoundingClientRect();et=[((e.clientX-t.left)/t.width-.5)*2,((e.clientY-t.top)/t.height-.5)*2].map(e=>Math.max(-1,Math.min(1,e)))},ai=()=>{et=[0,0]},oi=e=>{e.preventDefault(),st(`顯示晶片把畫布收走了`)};return f.addEventListener(`visibilitychange`,ni),v.addEventListener(`change`,ri),h.addEventListener(`webglcontextlost`,oi),u&&m.matchMedia(`(hover: hover)`).matches&&(r.addEventListener(`pointermove`,ii,{passive:!0}),r.addEventListener(`pointerleave`,ai)),async function(){if(!(j=h.getContext(`webgl2`,en)))throw Error(`沒有 WebGL2`);let e=String(j.getParameter(j.RENDERER));if(/^WebKit/.test(e)){let t=j.getExtension(`WEBGL_debug_renderer_info`);t&&(e=String(j.getParameter(t.UNMASKED_RENDERER_WEBGL)))}if(/swiftshader|llvmpipe|basic render|software/i.test(e))throw Error(`顯示晶片是軟體模擬的`);let t=j.getExtension(`WEBGL_multi_draw`);z=typeof t?.multiDrawArraysWEBGL==`function`?t:null;let r=Object.fromEntries(Object.entries({backdrop:x,land:S,grains:C(!!z),thread:w,glows:T,pool:ee,runner:E}).map(([e,t])=>[e,tn(t)]));j.flush();let a=j.getExtension(`KHR_parallel_shader_compile`);if(a)for(let e=0;e<600&&!R&&Object.values(r).some(e=>!j.getProgramParameter(e.p,a.COMPLETION_STATUS_KHR));e++)await new Promise(e=>m.setTimeout(e,12));if(R)return;Object.values(r).forEach(nn),M=r;for(let{p:e,u:t}of Object.values(M))j.useProgram(e),t.uPhi&&j.uniform1f(t.uPhi,1.86),t.uCut&&j.uniform1f(t.uCut,dt?.5:.06),t.uRecall&&j.uniform1f(t.uRecall,.26),t.uMap&&j.uniform1i(t.uMap,0);if(!te){let e=p(2),t,n=m.performance.now();for(;!te&&!(t=e.next()).done;)if(m.performance.now()-n>8){if(await new Promise(e=>m.setTimeout(e)),R)return;n=m.performance.now()}te??=t.value}let o=te,s=Math.round(o.count*b),c=ie(150),l=j.FLOAT,u=Math.sqrt(b),d=O.map(e=>A.map(t=>{let n=t*e.keep;return[Math.round(s*n),Math.min(2.6,1/Math.sqrt(n))/u]})),f=[],_=.37,v=()=>_=(_*7.13+.319)%1;for(let[e,t,n]of o.lamps)f.push([e,t,n,.105,12,v(),.95,0]);for(let e=0;e<46;e++){let t=e/46*n+v()*.1;f.push([t,(v()*2-1)*i*.9,.05+.2*v(),.026,e%3?12:9,v(),.8,1])}let y=Array.from({length:8},()=>f).flat();y.push([0,0,0,.13,12,0,.9,2]);let D=rn([[new Float32Array(y.flatMap(e=>e.slice(0,4))),4,l,0,1],[new Float32Array(y.flatMap(e=>e.slice(4))),4,l,0,1]]);j.useProgram(M.glows.p),j.uniform1i(M.glows.u.uLightsPerTurn,f.length),j.activeTexture(j.TEXTURE0);let N=j.createTexture();j.bindTexture(j.TEXTURE_2D,N),j.texImage2D(j.TEXTURE_2D,0,j.RGBA,o.map.width,o.map.height,0,j.RGBA,j.UNSIGNED_BYTE,o.map.data),j.generateMipmap(j.TEXTURE_2D),j.texParameteri(j.TEXTURE_2D,j.TEXTURE_WRAP_S,j.REPEAT),j.texParameteri(j.TEXTURE_2D,j.TEXTURE_WRAP_T,j.CLAMP_TO_EDGE),j.texParameteri(j.TEXTURE_2D,j.TEXTURE_MIN_FILTER,j.LINEAR_MIPMAP_LINEAR);let P=j.getExtension(`EXT_texture_filter_anisotropic`);P&&j.texParameterf(j.TEXTURE_2D,P.TEXTURE_MAX_ANISOTROPY_EXT,8),F={count:s,density:d,empty:j.createVertexArray(),ring:rn([[c.verts,4,l]],c.index),ringCount:c.index.length,batches:z&&d.map(e=>({counts:Int32Array.from(e,([e])=>e),grows:Float32Array.from(e,([,e])=>e)})),firsts:z&&new Int32Array(8),grains:rn([[o.C,2,l],[o.O,3,l],[o.N,4,j.BYTE,1],[o.I,4,j.UNSIGNED_BYTE,1],[o.L,4,j.UNSIGNED_BYTE,1]].map(([e,t,...n])=>[e.subarray(0,s*t),t,...n])),glow:D,glowCount:y.length,body:rn([[g(k),4,l]])}}().then($).catch(st),{ready:ot,pause(e){ur(!0,e===`transparent`)},resume(){ur(!1,!1)},setProgress(e){ue=Math.min(1,Math.max(0,+e||0)),cn()||(W=ue,Y=!0,$())},renderAt(e,t=1,n=0){return U=t,ue=W=n,le=e,J=Y=!0,!R&&L===`ready`&&sn(e)},stats:()=>({state:L,tier:V,fps:+X.fps.toFixed(1),frameMs:+X.ms.toFixed(2),cpuMs:+X.cpu.toFixed(2),worstMs:+X.worst.toFixed(1),grains:F?.count,width:h.width,height:h.height,running:!!H}),dispose(){R=!0,cr(),at(!1),dr.disconnect(),ei.disconnect(),ti.disconnect(),f.removeEventListener(`visibilitychange`,ni),v.removeEventListener(`change`,ri),h.removeEventListener(`webglcontextlost`,oi),r.removeEventListener(`pointermove`,ii),r.removeEventListener(`pointerleave`,ai),j?.getExtension(`WEBGL_lose_context`)?.loseContext(),h.remove(),Z.remove()}}}export{L as default,L as mount};