var e=Math.PI*2,t=.6,n=.25,r=.05,i=e=>.085+.04*Math.sin(2*e+.6)+.02*Math.sin(5*e+1.3),a={grass:0,teal:1,green:2,lime:3,coral:4,violet:5,pink:6,amber:7,blue:8,trail:9,stone:10,trunk:11,lamp:12,core:13},o=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},s=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),c=t=>t-e*Math.round(t/e),l=[{t:.45,hue:[`green`,`teal`,`lime`],trees:[`round`,`round`,`cypress`,`round`,`bushy`]},{t:1.35,hue:[`teal`,`blue`,`green`],trees:[`willow`,`willow`],pond:!0},{t:2.25,hue:[`coral`,`pink`,`coral`],trees:[`cloud`,`round`,`cloud`,`round`,`bushy`]},{t:3.15,hue:[`lime`,`green`,`teal`],trees:[`cypress`,`cypress`,`round`,`cypress`,`cypress`],arch:!0},{t:4.05,hue:[`blue`,`teal`,`blue`],trees:[`pine`,`pine`,`pine`,`pine`,`pine`,`pine`]},{t:4.95,hue:[`violet`,`pink`,`violet`],trees:[`cloud`,`round`,`cloud`,`willow`,`bushy`]},{t:5.8,hue:[`amber`,`lime`,`coral`],trees:[`hero`,`round`,`cypress`]}];function*u(t=1){let u=o(20251207),p=[],m=[],h=[],g=[],_=[],v=[],y=[],b=(e,t,n,i,a,o,c,l,d,f,v,y=0,b=0)=>{let x=Math.hypot(o,c,l)||1;p.push(e,t),m.push(n,i,a),h.push(o/x*127,c/x*127,l/x*127,s(d)*127),g.push(f,u()*255,s(v/r)*255,u()*255),_.push(0,s(y)*255,s(b)*255,0)},x=()=>{let t=u()*2-1,n=u()*e,r=Math.sqrt(1-t*t);return[Math.cos(n)*r,t,Math.sin(n)*r]},S=e=>Math.max(1,Math.round(e*t)),C=()=>(.0135+.0095*u())/Math.sqrt(t),w=(t,n,r,i=0,o=.022)=>{for(let s=0,c=S(34);s<c;s++){let l=s/c,d=u()*e;b(t,n,Math.cos(d)*o*r*(1.3-l*.6)+i*l*l*r,l*r*.62,Math.sin(d)*o*r*(1.3-l*.6),Math.cos(d),.2,Math.sin(d),.35+.4*l,a.trunk,.012)}},T=(e,t,n,r,i,a,o,c)=>{let l=o.reduce((e,t)=>e+t[3]*t[3],0);for(let[d,f,p,m,h=1]of o)for(let o=0,g=S(a*m*m/l);o<g;o++){let[a,o,l]=x(),g=.84+.2*u(),_=d+a*m*g,v=f+o*m*g*h,y=p+l*m*g,S=s((v-c+.3*n)/(.6*n));b(e,t,_,v,y,a*.8+_/n*1.1,o*.8+(v-c)/n*1.4+.12,l*.8+y/n*1.1,.4+.6*S*(.75+.25*o),u()<.82?r:i,C(),.35+.65*S)}},E={round(e,t,n,r,i){w(e,t,n);let a=[[0,.7*n,0,.24*n]];for(let e=0;e<6;e++){let t=e*2.4+u(),r=(.15+.08*u())*n;a.push([Math.cos(t)*r,(.56+.26*u())*n,Math.sin(t)*r,(.13+.07*u())*n])}T(e,t,n,r,i,620,a,.66*n)},hero(e,t,n,r,i){n*=1.42,w(e,t,n,.02,.034);let a=[[0,.72*n,0,.24*n]];for(let e=0;e<11;e++){let t=e*2.4,r=(.17+.13*u())*n;a.push([Math.cos(t)*r,(.5+.34*u())*n,Math.sin(t)*r,(.1+.07*u())*n])}T(e,t,n,r,i,1700,a,.66*n)},cloud(e,t,n,r,i){let a=(u()-.5)*.35;w(e,t,n*1.35,a);let o=[];for(let e=0;e<6;e++){let t=e/5,r=e*2.4+.6,i=(.24-.2*t)*n;o.push([Math.cos(r)*i+a*t*n*.8,(.36+.6*t)*n,Math.sin(r)*i,(.17-.05*t)*n,.42])}T(e,t,n,r,i,560,o,.62*n)},cypress(t,n,r,i,a){r*=1.18,w(t,n,r*.4);for(let o=0,s=S(330);o<s;o++){let o=u(),s=u()*e,c=.105*r*Math.sin(Math.PI*o**.62)*(.86+.2*u());b(t,n,Math.cos(s)*c,(.07+.95*o)*r,Math.sin(s)*c,Math.cos(s),.35,Math.sin(s),.42+.58*o,u()<.85?i:a,C()*.9,.5*o)}},pine(t,n,r,i,a){r*=1.15,w(t,n,r*.7);for(let o=0,s=S(430);o<s;o++){let o=Math.floor(u()*5),s=u(),c=u()*e,l=1-o*.165,d=(.05+.036*o)*r*Math.sqrt(s)*(.9+.2*u());b(t,n,Math.cos(c)*d*1.35,(l-s*.2)*r,Math.sin(c)*d*1.35,Math.cos(c),.75,Math.sin(c),.42+.58*(1-s)*(.6+.4*l)+.08,u()<.85?i:a,C()*.85,.4*l)}},willow(e,t,n,r,i){w(e,t,n*1.1,.03,.028);for(let a=0,o=S(38);a<o;a++){let o=a*2.4,s=(.1+.24*u())*n,c=(.98-s/n*.5)*n,l=(.4+.32*u())*n;for(let a=0;a<17;a++){let d=a/16,f=s*(.35+.8*Math.sqrt(d));b(e,t,Math.cos(o)*f,c-l*d*d+.03*n*Math.sin(d*3),Math.sin(o)*f,Math.cos(o),.8-d,Math.sin(o),.9-.45*d,u()<.8?r:i,C()*.85,.3+.7*d)}}},bushy(e,t,n,r,i){for(let t=0;t<3;t++)D(e+(u()-.5)*.14,-.185+(u()-.5)*.04,.04+.03*u(),t?r:i,i)}},D=(e,t,n,r,a)=>{let o=t-i(e),s=n+.045;Math.abs(o)<s&&(t=i(e)+(o<0?-s:s)),y.push([e,t,n*1.3,.55]);for(let i=0,o=S(92);i<o;i++){let[i,o,s]=x(),c=Math.abs(o);b(e,t,i*n,c*n*.82,s*n,i,c+.2,s,.35+.65*c,u()<.8?r:a,C()*.9,.25)}};for(let e of l){yield;let t=e.hue.map(e=>a[e]),n=e.trees.length;e.trees.forEach((r,i)=>{let a=e.t+((i+.5)/n-.5)*.84+(u()-.5)*.05,o=i%2,s=(r===`hero`?-.1:o?-.185:-.075)+(u()-.5)*.03,c=.215+.075*u(),l=t[i%2?+(u()<.5):0],d=t[2];if(E[r](a,s,c,l,d),r!==`bushy`){let e=r===`cypress`?.05:r===`pine`?.075:r===`hero`?.15:.09;y.push([a,s,e,.8])}})}yield;for(let t=0;t<26;t++){let n=t/26*e+u()*.12,r=l.reduce((e,t)=>Math.abs(c(t.t-n))<Math.abs(c(e.t-n))?t:e);D(n,s(i(n)+.085+u()*.05,.13,.225),.02+.018*u(),a[r.hue[t%3]],a[r.hue[2]])}for(let t=0;t<13;t++){let n=t/13*e+u()*.3,r=t%3?i(n)+.07+.05*u():-.215+.05*u(),o=.016+.018*u();y.push([n,r,o*1.5,.5]);for(let e=0,t=S(70);e<t;e++){let[e,t,i]=x(),s=Math.abs(t);b(n,r,e*o*1.25,s*o*.85,i*o,e,s+.1,i,.4+.6*s,a.stone,.014)}}for(let t=0;t<12;t++){let n=t/12*e+.2,r=t%2?1:-1,o=i(n)+r*.05,s=.085;for(let e=0,t=S(14);e<t;e++)b(n,o,0,e/t*s,0,r,.3,.6,.8,a.stone,.0065);for(let e=0,t=S(16);e<t;e++){let[e,t,r]=x();b(n,o,e*.0085,s+t*.011,r*.0085,e,t,r,1,a.lamp,.011,0,1)}v.push([n,o,s,1])}for(let{t}of l.filter(e=>e.arch)){let n=i(t),r=.098;for(let i=0,o=S(900);i<o;i++){let i=u(),o=u()*e,c=i<.42,l=c?0:(i-.42)/.58*Math.PI,d=u()<.5?-1:1,f=.075,p=c?i/.42*f:f+Math.sin(l)*r*.92,m=c?d*r:Math.cos(l)*r,h=c?d:Math.cos(l),g=c?0:Math.sin(l),_=.017*(1+.12*Math.sin(Math.floor(i*40)*2.7));b(t,n,Math.cos(o)*_*1.2,p+Math.sin(o)*_*g,m+Math.sin(o)*_*h,Math.cos(o),Math.sin(o)*g+.1,Math.sin(o)*h,.45+.55*s(p/.16),a.stone,.0145)}y.push([t,n-r,.035,.7],[t,n+r,.035,.7])}for(let t=0;t<210;t++){t%60==0&&(yield);let r=t/210*e+u()*.03,i=.02+.15*u()*u()*u(),o=l.reduce((e,t)=>Math.abs(c(t.t-r))<Math.abs(c(e.t-r))?t:e),s=u()<.7?a.green:a[o.hue[0]],d=(u()-.5)*.3;for(let e=0,t=S(8+i*170);e<t;e++){let c=e/t,l=.006-i*c,f=u()<.1,p=.016*(1-c*.75);b(r,n,d*i*c*c+(u()-.5)*p,l,.004-Math.max(0,-l-.09)*.12+u()*.006,(u()-.5)*.8,.35,1,.85-.45*c,f?a[o.hue[2]]:s,C()*(.9-.35*c),.15+.6*c)}}let ee=l.filter(e=>e.pond).map(({t:e})=>[e,-.085,.3,.105]),O=(e,t)=>ee.some(([n,r,i,a])=>{let o=c(e-n)/i,s=(t-r)/a;return o*o+s*s<1+.16*Math.sin(5*Math.atan2(s,o)+1)});for(let r=0,o=S(17e3);r<o;r++){r%6e3==0&&(yield);let o=u()*e,s=(u()*2-1)*n*.985;if(O(o,s)||Math.abs(s-i(o))<.021+.012*u())continue;let d=l[0];for(let e of l)Math.abs(c(e.t-o))<Math.abs(c(d.t-o))&&(d=e);let f=Math.sin(o*13+s*31)+Math.sin(o*29-s*47),p=u()<.05+.09*(f>.9),m=p?a[d.hue[Math.floor(u()*3)]]:u()<.72?a.grass:a[d.hue[0]];b(o,s,0,.002+.011*u()*(p?1.6:1),0,(u()-.5)*.9,1,(u()-.5)*.9,(p?.9:.42+.3*u())+.12*f*.5,m,(p?.0125:.011+.008*u())/Math.sqrt(t),.3,p?.16:0)}let k=p.length/2;for(let e=0;e<k;e+=16e3)yield,d(p,m,_,v,e,Math.min(k,e+16e3));yield;let A=new Uint32Array(k);for(let e=0;e<k;e++)A[e]=e;for(let e=k-1;e>0;e--){let t=Math.floor(u()*(e+1)),n=A[e];A[e]=A[t],A[t]=n}let j=(e,t,n)=>{let r=new n(k*t);for(let n=0;n<k;n++)for(let i=0;i<t;i++)r[n*t+i]=e[A[n]*t+i];return r},M={count:k,lamps:v};return yield,M.C=j(p,2,Float32Array),M.O=j(m,3,Float32Array),yield,M.N=j(h,4,Int8Array),M.I=j(g,4,Uint8Array),M.L=j(_,4,Uint8Array),yield,M.map=f(v,y,O),M}function d(e,t,n,r,i,a){for(let o=i;o<a;o++){let i=0;for(let[n,a,s]of r){let r=c(e[o*2]-n)+t[o*3],l=e[o*2+1]+t[o*3+2]-a,u=t[o*3+1]-s,d=r*r+l*l+u*u;d<.09&&(i+=.0022/(d+.0022))}n[o*4]=Math.min(255,i*255)}}function f(t,r,a){let o=1024,c=new Uint8Array(o*96*4),l=new Float32Array(o*96).fill(1),u=new Float32Array(o*96),d=new Float32Array(o*96),f=(t,r,i,a)=>{let s=Math.floor((t-i)/e*o),c=Math.ceil((t+i)/e*o),l=Math.max(0,Math.floor(((r-i)/n*.5+.5)*96)),u=Math.min(95,Math.ceil(((r+i)/n*.5+.5)*96));for(let i=l;i<=u;i++)for(let l=s;l<=c;l++){let s=(l+.5)/o*e-t,c=((i+.5)/96*2-1)*n-r;a((l%o+o)%o+i*o,s*s+c*c,s,c)}};for(let[e,t,n,i]of r)f(e,t,n*1.5,(e,t)=>{l[e]*=1-i*Math.exp(-t/(n*n)*1.6)});for(let[e,n]of t)f(e,n,.3,(e,t)=>{u[e]+=.009/(t+.009)*Math.exp(-t*22)});for(let t=0;t<96;t++)for(let r=0;r<o;r++){let a=(r+.5)/o*e,c=((t+.5)/96*2-1)*n,l=Math.abs(c-i(a));d[r+t*o]=.34*s(1.4-l/.02)}for(let t=0;t<24;t++){let n=t/24*e;f(n,i(n),.05,(e,t,n,r)=>{let i=Math.hypot(n/.034,r/.021);d[e]=Math.max(d[e],s((1.08-i)*7))})}for(let t=0;t<96;t++)for(let r=0;r<o;r++){let i=r+t*o,s=(r+.5)/o*e,f=((t+.5)/96*2-1)*n;c[i*4]=l[i]*255,c[i*4+1]=Math.min(1,u[i])*255,c[i*4+2]=d[i]*255,c[i*4+3]=a(s,f)?255:0}return{width:o,height:96,data:c}}function p(e){let t=o(7),n=new Float32Array(e*4),r=[.24,.08,.08,.07,.07,.045,.045,.035,.035,.3];for(let i=0;i<e;i++){let e=t(),a=0;for(;a<9&&e>r[a];)e-=r[a++];n.set([a,t(),t(),.86+.16*t()],i*4)}return n}var m=1.5,h=-Math.log(t)/e,g=e=>e.toFixed(6),_=`#version 300 es
precision highp float;
#define TAU 6.28318530718
const float K=${g(h)},SHRINK=${g(t)},HALF=${g(n)},RISE=${g(.36)},A=${g(m)},TURNS=${g(8)};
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
`,v={vs:`${_}void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,1.,1.);}`,fs:`${_}out vec4 o;
void main(){
  vec3 c=skyAt(gl_FragCoord.xy);
  if(uDark>.5){
    vec2 uv=gl_FragCoord.xy/uRes,g=gl_FragCoord.xy/uDpr/12.;vec2 id=floor(g);vec3 h=h3(uint(id.x)+19u,uint(id.y)+7u);
    float r=length(fract(g)-.5-(h.yz-.5)*.7);
    c+=uPal[9]*step(.9,h.x)*smoothstep(.07+.05*h.y,0.,r)*(.2+.6*h.z*h.z)*(.75+.25*sin(uTau*(2.+floor(h.y*5.))+h.z*TAU))*smoothstep(.15,.8,uv.y)*smoothstep(0.,.12,min(min(uv.x,1.-uv.x),1.-uv.y));
  }
  c+=(h3(uint(gl_FragCoord.x),uint(gl_FragCoord.y)).x-.5)/255.;
  o=vec4(c,1.);
}`},y={vs:`${_}layout(location=0) in vec4 aG;out vec4 vG;out vec3 vP,vN;
void main(){
  float a=aG.x+TAU*uCopy,t=a+A-uTau;
  float s;vec3 er,et;frame(a,s,er,et);
  float up=aG.z+(aG.w>.5?0.:lift(t,aG.y))+(aG.w>.5?lift(t,HALF)*smoothstep(-.1,0.,aG.z):0.);
  vec3 p=place(a,aG.y,vec3(0.,up,0.));
  vN=aG.w>.5?normalize(er+vec3(0.,.12,0.)):vec3(0.,1.,0.);
  vG=vec4(a,aG.y,aG.z,aG.w);vP=p;gl_Position=uVP*vec4(p,1.);
}`,fs:`${_}in vec4 vG;in vec3 vP,vN;out vec4 o;uniform sampler2D uMap;
float n1(float x,float y,float per){vec2 p=vec2(x,y),i=floor(p),w=fract(p);w=w*w*(3.-2.*w);
  #define G(X,Y) h3(uint(mod(i.x+X,per)),uint(i.y+Y+400.)).x
  return mix(mix(G(0.,0.),G(1.,0.),w.x),mix(G(0.,1.),G(1.,1.),w.x),w.y);}
void main(){
  float a=vG.x,t=a+A-uTau,s=exp(-K*a);
  vec2 cell=floor(vec2(t*(1200./TAU),(vG.y+vG.z*1.3)*190.));
  vec3 h=h3(uint(mod(cell.x,1200.)),uint(cell.y+900.));
  if(formed(a,h.x-.5)<.74+.36*(h.y-.5))discard;
  float key=max(dot(normalize(vN),uKey),0.);
  vec3 c;
  if(vG.w<.5){
    vec4 m=texture(uMap,vec2(t/TAU,vG.y/HALF*.5+.5));
    float far=1.-smoothstep(.3,.9,fwidth(vG.y)*143.),g=mix(.5,n1(t*(300./TAU),vG.y*48.,300.),smoothstep(-1.,1.,far))*.6+mix(.5,n1(t*(900./TAU),vG.y*143.,900.),far)*.4;
    c=mix(uGroundA,uGroundB,m.r*(.45+.75*g));
    c=mix(c,uPal[10]*(uDark>.5?mix(.5,.95,m.b):1.)*(.82+.26*g)*(.5+.5*m.r),m.b*(uDark>.5?1.:mix(.7,1.,m.b)));
    if(m.a>.02){
      float w=sin(vG.y*300.+sin(t*40.+uTau*3.)*1.4+n1(t*(500./TAU),vG.y*70.,500.)*5.-uTau*8.),deep=smoothstep(.4,1.,m.a);
      vec3 h2=h3(uint(mod(floor(t*(700./TAU)),700.)),uint(vG.y*300.+300.));
      vec3 water=uDark>.5?mix(uSky*1.15,uHalo*.72,.30+.24*smoothstep(.2,1.,w))+uPal[9]*step(.965,h2.x)*(.5+.5*sin(uTau*(4.+floor(h2.y*6.))+h2.z*TAU))*.9:mix(mix(uHalo,uSky,.35),vec3(1.),.22+.38*smoothstep(.4,1.,w));
      c=mix(c,water,smoothstep(.35,.6,m.a));
      c=mix(c,uDark>.5?uPal[9]:vec3(1.),smoothstep(.25,.45,m.a)*(1.-smoothstep(.5,.75,m.a))*.65);
    }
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
    c=mix(c,skyAt(gl_FragCoord.xy),1.-smoothstep(-.40,-.02,y));
  }
  c=mix(c,uSky,clamp(-vP.z*.24+.02,0.,.3));
  c=mix(skyAt(gl_FragCoord.xy),c,smoothstep(0.,.13,gl_FragCoord.y/uRes.y));
  o=vec4(c,1.);
}`},b={vs:`${_}layout(location=0) in vec2 aC;layout(location=1) in vec3 aO;layout(location=2) in vec4 aN;layout(location=3) in vec4 aI;layout(location=4) in vec4 aL;
uniform float uGrow,uRecall;out vec3 vCol;out vec4 vS;
void main(){
  float a=mod(aC.x+uTau,TAU)-A+TAU*uCopy;uint id=uint(gl_VertexID);
  vec3 h=h3(id,1u);float s;vec3 er,et;frame(a,s,er,et);
  float fo=formed(a,h.x-.5),g=1.-fo,sway=aL.y;
  vec3 of=aO;of.y+=lift(aC.x,aC.y);
  of.x+=sway*.010*sin(uTau*5.+aC.x*11.+aO.y*18.);of.z+=sway*.007*sin(uTau*4.+aC.x*7.+aO.x*25.);
  vec3 p=s*(er*(1.+aC.y+of.z)+et*of.x+vec3(0.,of.y-RISE,0.));
  // 雜訊：同一粒點先散在空中，愈靠近代理人愈落定
  vec3 r=h3(id,2u)*2.-1.;float g2=g*g*(3.-2.*g);
  p+=s*g2*(er*r.x*(.42+.12*r.y)+et*r.y*.34+vec3(0.,abs(r.z)*.40+.05,0.));
  p+=s*g*.045*vec3(sin(a*9.+h.x*TAU),cos(a*11.+h.y*TAU),sin(a*8.+h.z*TAU));
  // 記憶：樹上有一部分葉子不從雜訊來，是從上一圈的同一棵樹上飛過來的，落在同一個位置
  float fly=0.,big=s;
  if(a<0.&&aO.y>.05&&h.z<uRecall){
    float go=-1.32+.66*h.x,m=smoothstep(go,go+.56,a),e=sin(m*3.14159265);
    vec3 home=er*(1.+aC.y+of.z)+et*of.x+vec3(0.,of.y-RISE,0.);
    float grown=smoothstep(.55,1.,uIn);
    p=mix(p,s*(home*mix(SHRINK,1.,m)+e*(vec3(0.,.13+.13*h.y,0.)+et*(.16*h.y-.02)+er*.05*(h.x-.5))),grown);
    fo=mix(fo,1.,grown);fly=e*grown;big=s*mix(1.,mix(SHRINK,1.,m),grown);
  }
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
  vec3 k=h3(id,uint(floor((a+9.)*24.)));
  vec3 nz=uDark>.5?mix(uPal[8],mix(uPal[5],uPal[1],step(.6,k.z)),step(.45,k.y))*(.12+1.05*k.x*k.x*k.x)+.25*step(.93,k.x):mix(uPal[8],mix(uPal[5],uPal[1],step(.6,k.z)),step(.45,k.y))*(.75+.5*k.x);
  vCol=mix(nz,c,smoothstep(.35,.96,fo));
  gl_Position=uVP*vec4(p,1.);
  float unit=big*uPx/gl_Position.w,px=mix((.0048+.0058*h.y*h.y)*sqrt(uGrow),aI.z*.05*uGrow,smoothstep(.2,1.,fo))*unit;
  vec2 edge=abs(gl_Position.xy/gl_Position.w);
  px*=smoothstep(-A,-A*.74,a-.12*h.z)*smoothstep(0.,.12,uIn)*smoothstep(1.,mix(.66,.9,fo),edge.x+.10*(h.y-.5))*smoothstep(1.02,mix(.60,.88,fo),edge.y+.12*(h.x-.5));
  float small=clamp(px/(1.15*uDpr),0.,1.);
  gl_PointSize=max(px,1.15*uDpr);
  if(px<.04*uDpr)gl_Position=vec4(2.,2.,2.,1.);
  float q=h.z*TAU;vS=vec4(cos(q),sin(q),smoothstep(.45,.9,fo)*step(aL.z,.9),gl_PointSize);
  if(small<1.)vCol=mix(mix(uGroundB,uSky,.4),vCol,small);
}`,fs:`${_}uniform float uCut;in vec3 vCol;in vec4 vS;out vec4 o;
void main(){
  vec2 q=gl_PointCoord*2.-1.,r=vec2(q.x*vS.x-q.y*vS.y,(q.x*vS.y+q.y*vS.x)*1.55);
  float d=mix(.86-max(abs(q.x),abs(q.y)),1.-length(r),vS.z);
  float al=clamp(d*vS.w*.5+.5,0.,1.);if(al<uCut)discard;
  o=vec4(vCol*(1.+.16*(-q.y)*vS.z),al);
}`},x={vs:`${_}out vec2 vT;out float vW;const float STEP=.045;
float high(float a){return mix(uHop+.052,.016,smoothstep(0.,.30,a));}
vec3 at(float a){float t=a+A-uTau;return place(a,way(t),vec3(0.,high(a)+lift(t,way(t)),0.));}
void main(){
  float a=float(gl_VertexID>>1)*STEP,side=float(gl_VertexID&1)*2.-1.;
  vec4 p=uVP*vec4(at(a),1.),q=uVP*vec4(at(a+.012),1.);
  vec2 d=normalize((q.xy/q.w-p.xy/p.w)*uRes+1e-5),n=vec2(-d.y,d.x);
  float w=max(.034*exp(-K*a)*uPx/p.w,3.*uDpr);
  p.xy+=n*side*w/uRes*2.*p.w;p.z-=.0006*p.w;
  gl_Position=p;vT=vec2(a,side);vW=w;
}`,fs:`${_}in vec2 vT;in float vW;out vec4 o;
void main(){
  float x=vT.y,a=vT.x,core=exp(-pow(x*vW/(max(.055*vW,.62*uDpr)),2.)),glow=exp(-x*x*6.)-.0025;
  float flow=.62+.38*pow(.5+.5*sin(a*5.+uTau*14.),6.),seen=smoothstep(0.,.35,uIn*1.4-clamp(1.-a/(TAU*3.),0.,1.));
  float end=1.-smoothstep(TAU*(TURNS-1.6),TAU*(TURNS-.6),a);
  float k=(core*.95+glow*.26)*flow*seen*end;
  o=uDark>.5?vec4(mix(uWarm,uPal[12],core*.7)*k,0.):vec4(uWarm,1.)*clamp(core*.95+glow*.22,0.,1.)*mix(.75,1.,flow)*seen*end;
}`},S={vs:`${_}layout(location=0) in vec4 aM;layout(location=1) in vec4 aK;out vec2 vQ;out vec4 vC;
void main(){
  vec2 q=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;float a,k=1.;vec3 p;float s,w;
  if(aK.w>1.5){a=0.;s=aK.w>2.5?1.:.0;p=aK.w>2.5?place(0.,uRho,vec3(0.,uHop+.05+lift(A-uTau,uRho),0.)):vec3(0.,-.004,0.);w=aM.w;k=uIn;}
  else{
    a=mod(aM.x+uTau,TAU)-A+TAU*uCopy;s=exp(-K*a);vec3 o=vec3(0.,aM.z+lift(aM.x,aM.y),0.);
    if(aK.w>.5){o.x=.05*sin(uTau*2.+aK.y*TAU);o.y+=.03*sin(uTau*3.+aK.y*17.);k=pow(.5+.5*sin(uTau*(3.+floor(aK.y*4.))+aK.y*40.),2.);}
    p=place(a,aM.y,o);w=aM.w*s;k*=smoothstep(.55,1.,formed(a,0.));
  }
  vec4 c=uVP*vec4(p,1.);float px=max(w*uPx/c.w,2.4*uDpr);
  k*=clamp(w*uPx/c.w/(2.4*uDpr),.35,1.);
  c.xy+=q*px/uRes*2.*c.w;c.z-=.012*c.w;gl_Position=c;vQ=q;vC=vec4(uPal[int(aK.x+.5)],k*aK.z);
}`,fs:`${_}in vec2 vQ;in vec4 vC;out vec4 o;
void main(){float d=dot(vQ,vQ);if(d>1.)discard;float g=(exp(-d*5.)-.0067)*vC.w,k=exp(-d*48.)*vC.w;o=uDark>.5?vec4(mix(uWarm,vC.rgb,.35)*g*.50+vC.rgb*k*.62,0.):vec4(vC.rgb,1.)*min(g*.34+k*.5,1.);}`},C={vs:`${_}out vec2 vQ;
void main(){
  vQ=(vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.);
  vec4 c=uVP*vec4(place(0.,uRho,vec3(0.,uHop+.07+lift(A-uTau,uRho),0.)),1.);
  c.xy+=vQ*max(.36*uPx/c.w,44.*uDpr)/uRes*c.w;c.z-=.005*c.w;gl_Position=c;
}`,fs:`${_}in vec2 vQ;out vec4 o;
void main(){
  float d=dot(vQ*vec2(1.25,1.),vQ*vec2(1.25,1.));if(d>1.)discard;
  float e=(1.-d)*(1.-d),shade=exp(-d*9.)*e,k=smoothstep(.5,1.,uIn);
  o=uDark>.5?vec4(uBg*shade*.55+uWarm*(exp(-d*5.)*.34)*e,shade*.55)*k:vec4(uBg*shade*.62+uWarm*exp(-d*4.)*e*.34,shade*.62+exp(-d*4.)*e*.34)*k;
}`},w={vs:`${_}layout(location=0) in vec4 aB;uniform float uHere,uSelf;out vec4 vCol;
vec2 dir(float x){return vec2(sin(x),-cos(x));}
void main(){
  float i=uSelf>.5?0.:float(gl_InstanceID)+1.,far=max(i-7.,0.);vec3 h=h3(uint(gl_VertexID)+uint(i)*2801u,7u);
  // 1 到 7 份是火花：每一粒有自己的年齡 old，愈久離得愈遠
  float old=i<.5||far>0.?0.:(i-1.+h.x)/7.,a=far>0.?far*TAU:old*(.12+.46*old),t=uHere+a,st=t/TAU*24.,f=fract(st),hop=4.*f*(1.-f)*.055;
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
  gl_PointSize=px;float see=smoothstep(.5,1.,uIn),al=i<.5?1.:far>0.?.66-.15*far:1.05*pow(1.-old,1.1)*smoothstep(.12,.36,old)*step(h.z,mix(.10,.20,uDark)+.10*sin(old*3.14)-.10*old);
  vec3 c=uDark>.5?mix(uWarm*1.05,mix(uPal[12],uPal[13],.7),smoothstep(.0,.55,key+.25*nr.y+.12)):mix(uPal[13],mix(uPal[13],uPal[9],.75),smoothstep(.25,1.,key));
  if(i>.5&&far<.5)c=uDark>.5?mix(uWarm,uPal[12],.75*(1.-old)*(1.-old)):mix(uWarm,uPal[13],.10*h.z*(1.-old));
  if(far>.5)c=uDark>.5?mix(uWarm,uPal[12],.3)*(.7+.5*key):mix(uPal[13],uWarm,.35);
  if(old>0.)al*=clamp(want/px,.3,1.);vCol=vec4(c,al*see);if(al*see<.01)gl_Position=vec4(2.,2.,2.,1.);
}`,fs:`${_}in vec4 vCol;out vec4 o;
uniform float uSelf,uCut;
void main(){float d=length(gl_PointCoord*2.-1.),al=1.-smoothstep(.72,1.,d);if(al<(uSelf>.5?uCut:.02))discard;o=uSelf>.5?vec4(vCol.rgb,vCol.a*al):vec4(vCol.rgb*vCol.a,uDark>.5?vCol.a*.5:vCol.a)*al;}`},T={bg:[`--c-bg`,`#05080F`,`#F1F4F8`],sky:[`--sky-horizon`,`#0D3355`,`#C9D8E8`],halo:[`--sky-halo`,`#3E86D8`,`#8FB2DC`],teal:[`--topic-cv`,`#5FD4E8`,`#0A6F88`],green:[`--topic-language`,`#7FDDB1`,`#1C6E4D`],lime:[`--topic-sim2real`,`#BDCF6E`,`#596517`],coral:[`--topic-robotics`,`#FF9077`,`#B23C27`],violet:[`--topic-generative`,`#D2AAF7`,`#75409D`],pink:[`--topic-eda`,`#F79EC5`,`#953466`],amber:[`--topic-drl`,`#F5BE68`,`#8C5806`],blue:[`--topic-hpc`,`#8FB4FF`,`#2F53A0`],trail:[`--c-trail`,`#BFE0FF`,`#3E5F86`],lamp:[`--dawn-5`,`#FFD9A8`,`#FBE7CC`],core:[`--c-core`,`#FFFFFF`,`#0D1524`],muted:[`--c-muted`,`#8E9BB2`,`#566379`],warm:[`--elsa-warn`,`#F5BE68`,`#F5BE68`]},E=[{dpr:2,keep:1},{dpr:1.5,keep:.8},{dpr:1.25,keep:.6},{dpr:1,keep:.42}],D=2800,ee=[1,.6,.32,.16,.08,.04,.02,.012],O=Math.tan(13*Math.PI/180),k=1.6,A=4.02,j=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),M=e=>{let t=Math.hypot(...e);return e.map(e=>e/t)},N=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],P=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2];function te(e,t,n,r){let i=M(e.map((e,n)=>e-t[n])),a=M(N([0,1,0],i)),o=N(i,a),s=n<k?O*k/n:O,c=1/(s*n),l=1/s,u=(t,n)=>[t[0]*n,t[1]*n,t[2]*n,-P(t,e)*n],d=u(a,c),f=u(o,l),p=u(i,1),m=new Float32Array(16);for(let e=0;e<4;e++)m[e*4]=d[e]-p[e]*r[0],m[e*4+1]=f[e]-p[e]*r[1],m[e*4+2]=p[e]*-1.0869565217391304+(e===3?-1.0434782608695652:0),m[e*4+3]=-p[e];return{m,tan:s}}function ne(t){let r=[[-1,-.8,-.5,-.2,.1,.4,.7,.9,1].map(e=>[e*n,0,0]),[[0,0],[.005,-.02],[.002,-.07],[-.008,-.14],[-.03,-.22],[-.07,-.31],[-.13,-.42]].map(([e,t])=>[n+e,t,1])],i=[],a=[];for(let n of r){let r=i.length/4;for(let r=0;r<=t;r++)for(let[a,o,s]of n)i.push(r/t*e-m,a,o,s);for(let e=0;e<t;e++)for(let t=0;t<n.length-1;t++){let i=r+e*n.length+t,o=i+n.length;a.push(i,o,i+1,i+1,o,o+1)}}return{verts:new Float32Array(i),index:new Uint16Array(a)}}function re(t,r={}){let{loop:a=14,theme:o,quality:s,interactive:c=!0,onState:l}=r,d=t.ownerDocument,f=d.defaultView,h=d.createElement(`canvas`);h.setAttribute(`aria-hidden`,`true`),h.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .6s ease`,f.getComputedStyle(t).position===`static`&&(t.style.position=`relative`),t.append(h);let g=f.matchMedia(`(prefers-reduced-motion: reduce)`),_=f.matchMedia(`(max-width: 47.99rem), (pointer: coarse)`).matches,O=_?.45:.85,k=null,N=null,P=null,re=null,F=`loading`,I=!1,L=s??+!!_,ie=!1,ae=!0,R=0,oe=0,z=r.start??0,B=+(r.intro===!1),se=0,V=0,ce=[0,0],H=[0,0],le=[0,0],U,ue=new Promise(e=>{U=e}),W={frames:0,sum:0,fps:0,ms:0,cpu:0,worst:0},de=e=>{I||F===`gone`||(F=`gone`,rn(),h.style.opacity=`0`,U(!1),l?.(`gone`,e),t.dispatchEvent(new f.CustomEvent(`fx:gone`,{detail:{reason:String(e?.message??e)}})))},G=d.createElement(`i`);G.hidden=!0,t.append(G);let et=(e,t)=>(G.style.color=``,G.style.color=`var(${e}, ${t})`,f.getComputedStyle(G).color.match(/[\d.]+/g).map(Number).slice(0,3).map(e=>e/(/^color\(/.test(f.getComputedStyle(G).color)?1:255))),tt=()=>o??t.closest(`[data-theme]`)?.dataset.theme??d.documentElement.dataset.theme??`dark`;function nt(){let e=tt()!==`light`,t=e?1:2,n={};for(let[e,r]of Object.entries(T))n[e]=et(r[0],r[t]);let r=e?j(j(n.sky,n.green,.42),n.teal,.14):j(j(n.green,n.teal,.22),[1,1,1],.2),i=e?j(n.muted,n.trail,.35):j(n.trail,[1,1,1],.72),a=e?j(n.bg,n.muted,.42):j(n.core,n.trail,.5),o=t=>e?t:j(t,[1,1,1],.08);re={dark:e,bg:n.bg,sky:n.sky,halo:n.halo,warm:e?n.amber:j(n.warm,n.coral,.12),groundA:e?j(n.bg,n.sky,.42):j(j(n.halo,n.blue,.4),n.green,.25),groundB:e?j(n.sky,n.green,.24):j(j(n.bg,n.green,.36),n.lime,.06),pal:[r,o(n.teal),o(n.green),o(n.lime),o(n.coral),o(n.violet),o(n.pink),e?n.amber.map(e=>e*1.12):j(n.warm,n.amber,.35),o(n.blue),n.trail,i,a,n.lamp,n.core].flat()}}let rt=(r.dpr??f.devicePixelRatio??1)>=1.5,it={alpha:!1,antialias:!rt,premultipliedAlpha:!0,powerPreference:`high-performance`,failIfMajorPerformanceCaveat:!0};function at({vs:e,fs:t}){let n=k.createProgram(),r=[[k.VERTEX_SHADER,e],[k.FRAGMENT_SHADER,t]].map(([e,t])=>{let r=k.createShader(e);return k.shaderSource(r,t),k.compileShader(r),k.attachShader(n,r),r});return k.linkProgram(n),{p:n,list:r,u:null}}let ot=e=>{if(!k.getProgramParameter(e.p,k.LINK_STATUS))throw Error(`著色器編不過：${e.list.map(e=>k.getShaderInfoLog(e)).join(` `).trim()||k.getProgramInfoLog(e.p)}`);e.u={};for(let t=0,n=k.getProgramParameter(e.p,k.ACTIVE_UNIFORMS);t<n;t++){let{name:n}=k.getActiveUniform(e.p,t);e.u[n.replace(`[0]`,``)]=k.getUniformLocation(e.p,n)}e.list.forEach(e=>k.deleteShader(e))},K=(e,t)=>{let n=k.createVertexArray();return k.bindVertexArray(n),e.forEach(([e,t,n,r,i],a)=>{k.bindBuffer(k.ARRAY_BUFFER,k.createBuffer()),k.bufferData(k.ARRAY_BUFFER,e,k.STATIC_DRAW),k.enableVertexAttribArray(a),k.vertexAttribPointer(a,t,n,!!r,0,0),i&&k.vertexAttribDivisor(a,1)}),t&&(k.bindBuffer(k.ELEMENT_ARRAY_BUFFER,k.createBuffer()),k.bufferData(k.ELEMENT_ARRAY_BUFFER,t,k.STATIC_DRAW)),k.bindVertexArray(null),n};function st(){let e=t.clientWidth,n=t.clientHeight,i=r.dpr??Math.min(f.devicePixelRatio||1,E[L].dpr*(_?1.34:1)),a=Math.max(2,Math.round(e*i)),o=Math.max(2,Math.round(n*i));return(h.width!==a||h.height!==o)&&(h.width=a,h.height=o),ce=[a,o,a/Math.max(1,e)],e>0&&n>0}function q(t){if(!P||k.isContextLost()||!st())return!1;let n=(t/a%1+1)%1*e,[r,o,s]=ce,c=r/o,l=((m-n)%e+e)%e,u=l/e*24,d=u-Math.floor(u),f=4*d*(1-d)*.055,p=.05*Math.sin(n)+H[0]*.1,h=.545+.02*Math.sin(n+1)+H[1]*.05+V*.42,g=A*(1+V*.2),_=[.055,-.262,.16],v=[_[0]+g*Math.cos(h)*Math.sin(p),_[1]+g*Math.sin(h),_[2]+g*Math.cos(h)*Math.cos(p)],{m:y,tan:b}=te(v,_,c,[0,0]),x=B*B*(3-2*B),S=re,C=[y[12]/y[15],y[13]/y[15]],w=(e,t=0)=>{let a=e.u;k.useProgram(e.p),a.uVP&&k.uniformMatrix4fv(a.uVP,!1,y),a.uEye&&k.uniform3fv(a.uEye,v),a.uKey&&k.uniform3fv(a.uKey,M(S.dark?[-.56,.72,.4]:[-.5,.8,.34])),a.uRes&&k.uniform2f(a.uRes,r,o);let c={uTau:n,uCopy:t,uPhi:1.86,uPx:o/2/b,uDpr:s,uIn:x,uDark:+!!S.dark,uCut:rt?.5:.06,uRho:i(l),uHop:f,uHere:l};for(let e in c)a[e]&&k.uniform1f(a[e],c[e]);a.uPal&&k.uniform3fv(a.uPal,S.pal);for(let[e,t]of[[`uBg`,S.bg],[`uSky`,S.sky],[`uHalo`,S.halo],[`uWarm`,S.warm],[`uGroundA`,S.groundA],[`uGroundB`,S.groundB]])a[e]&&k.uniform3fv(a[e],t);return a.uHill&&k.uniform2f(a.uHill,(C[0]*.5+.5)*r,(C[1]*.5+.42)*o),a};k.viewport(0,0,r,o),k.colorMask(!0,!0,!0,!0),k.depthMask(!0),k.clearDepth(1),k.clear(k.DEPTH_BUFFER_BIT|k.COLOR_BUFFER_BIT),k.disable(k.BLEND),k.disable(k.CULL_FACE),k.disable(k.DEPTH_TEST),w(N.backdrop),k.bindVertexArray(P.empty),k.drawArrays(k.TRIANGLES,0,3),k.colorMask(!0,!0,!0,!1),k.enable(k.DEPTH_TEST),k.depthFunc(k.LEQUAL);let T=w(N.land);k.bindVertexArray(P.ring),k.activeTexture(k.TEXTURE0),k.bindTexture(k.TEXTURE_2D,P.tex),k.uniform1i(T.uMap,0);for(let e=0;e<8;e++)k.uniform1f(T.uCopy,e),k.drawElements(k.TRIANGLES,P.ringCount,k.UNSIGNED_SHORT,0);k.enable(k.SAMPLE_ALPHA_TO_COVERAGE),T=w(N.grains),k.bindVertexArray(P.grains),k.uniform1f(T.uRecall,.26);for(let e=0;e<8;e++){let t=ee[e]*E[L].keep;k.uniform1f(T.uCopy,e),k.uniform1f(T.uGrow,Math.min(2.6,1/Math.sqrt(t))/Math.sqrt(O)),k.drawArrays(k.POINTS,0,Math.round(P.count*t))}k.disable(k.SAMPLE_ALPHA_TO_COVERAGE),k.enable(k.BLEND),k.blendFunc(k.ONE,k.ONE_MINUS_SRC_ALPHA),k.depthMask(!1),k.disable(k.DEPTH_TEST),w(N.pool),k.bindVertexArray(P.empty),k.drawArrays(k.TRIANGLE_STRIP,0,4),k.disable(k.BLEND),k.depthMask(!0),k.enable(k.DEPTH_TEST),k.enable(k.SAMPLE_ALPHA_TO_COVERAGE),T=w(N.runner),k.uniform1f(T.uSelf,1),k.bindVertexArray(P.body),k.drawArrays(k.POINTS,0,D),k.disable(k.SAMPLE_ALPHA_TO_COVERAGE),k.enable(k.BLEND),k.depthMask(!1),w(N.thread),k.bindVertexArray(P.empty),k.drawArrays(k.TRIANGLE_STRIP,0,Math.floor(e*7.4/.045)*2),T=w(N.glows),k.bindVertexArray(P.glow);for(let e=0;e<8;e++)k.uniform1f(T.uCopy,e),k.drawArraysInstanced(k.TRIANGLE_STRIP,0,4,P.glowCount);return k.bindVertexArray(P.single),k.drawArraysInstanced(k.TRIANGLE_STRIP,0,4,1),T=w(N.runner),k.uniform1f(T.uSelf,0),k.bindVertexArray(P.body),k.drawArraysInstanced(k.POINTS,0,D,10),k.bindVertexArray(null),k.depthMask(!0),k.colorMask(!0,!0,!0,!0),!0}function ct(e){R=f.requestAnimationFrame(ct);let t=oe?e-oe:16.7;oe=e;let n=Math.min(t,80)/1e3;z=(z+n)%a,B=Math.min(1,B+n/2.4),V+=(se-V)*Math.min(1,n*5);for(let e of[0,1])H[e]+=(le[e]-H[e])*Math.min(1,n*3);let r=f.performance.now();q(z);let i=f.performance.now()-r;W.cpu+=(i-W.cpu)*.06,t<400&&(W.sum+=t,W.worst=Math.max(W.worst,t),++W.frames>=45||W.sum>900&&W.frames>3)&&(W.ms=W.sum/W.frames,W.fps=1e3/W.ms,nn(W.ms),W.frames=W.sum=0)}let lt=L,ut=s===void 0,J=0,Y=0,dt=0,X=null,Z=!1,en=8,Q=0,tn=4;function nn(e){let t=E.length-1;if(X){let t=e>X.before*.92&&e<40;if(t&&++dt<2)return;t&&(L=X.from,Q=tn,tn*=3),X=null,dt=J=0}else Q&&Q--,Y=e<18?Y+1:e>21?0:Y,Z&&Y>8&&(en=8),ut&&Y>en&&(Y=0,Z=L>lt)&&L--,e<=21?J=0:++J<2||(ut&&L<t&&(!Q||Z||e>55)?(X={from:L,before:e},Z&&(en*=3),Z=!1,L=e>55?t:L+1):e>55&&J>2&&de(`太慢`))}let rn=()=>{f.cancelAnimationFrame(R),R=0};function $(){if(I||F===`gone`||F===`loading`)return;let e=!ie&&ae&&!d.hidden&&!g.matches;e&&!R?(oe=0,W.frames=W.sum=0,R=f.requestAnimationFrame(ct)):e||rn()}let an=()=>{F===`ready`&&!R&&(g.matches&&(B=1),q(z))},on=new f.IntersectionObserver(([e])=>{ae=e.isIntersecting,$()},{rootMargin:`60px`});on.observe(t);let sn=new f.ResizeObserver(an);sn.observe(t);let cn=new f.MutationObserver(()=>{N&&(nt(),an())});for(let e=t;e;e=e.parentElement)cn.observe(e,{attributes:!0,attributeFilter:[`data-theme`]});let ln=()=>$(),un=()=>{$(),an()},dn=e=>{let n=t.getBoundingClientRect();le=[((e.clientX-n.left)/n.width-.5)*2,((e.clientY-n.top)/n.height-.5)*2].map(e=>Math.max(-1,Math.min(1,e)))},er=()=>{le=[0,0]},tr=e=>{e.preventDefault(),de(`顯示晶片把畫布收走了`)};return d.addEventListener(`visibilitychange`,ln),g.addEventListener(`change`,un),h.addEventListener(`webglcontextlost`,tr),c&&f.matchMedia(`(hover: hover)`).matches&&(t.addEventListener(`pointermove`,dn,{passive:!0}),t.addEventListener(`pointerleave`,er)),async function(){if(!(k=h.getContext(`webgl2`,it)))throw Error(`沒有 WebGL2`);let t=String(k.getParameter(k.RENDERER));if(/^WebKit/.test(t)){let e=k.getExtension(`WEBGL_debug_renderer_info`);e&&(t=String(k.getParameter(e.UNMASKED_RENDERER_WEBGL)))}if(/swiftshader|llvmpipe|basic render|software/i.test(t))throw Error(`顯示晶片是軟體模擬的`);let r=Object.fromEntries(Object.entries({backdrop:v,land:y,grains:b,thread:x,glows:S,pool:C,runner:w}).map(([e,t])=>[e,at(t)]));k.flush();let i=k.getExtension(`KHR_parallel_shader_compile`);if(i)for(let e=0;e<600&&!I&&Object.values(r).some(e=>!k.getProgramParameter(e.p,i.COMPLETION_STATUS_KHR));e++)await new Promise(e=>f.setTimeout(e,12));if(I)return;Object.values(r).forEach(ot),N=r;let a=u(2),o,s=f.performance.now();for(;!(o=a.next()).done;)if(f.performance.now()-s>8){if(await new Promise(e=>f.setTimeout(e)),I)return;s=f.performance.now()}let c=o.value,l=Math.round(c.count*O),d=ne(150),m=k.FLOAT,g=[],_=.37,T=()=>_=(_*7.13+.319)%1;for(let[e,t,n]of c.lamps)g.push([e,t,n,.105,12,T(),.95,0]);for(let t=0;t<46;t++){let r=t/46*e+T()*.1;g.push([r,(T()*2-1)*n*.9,.05+.2*T(),.026,t%3?12:9,T(),.8,1])}let E=[[0,0,0,.13,12,0,.9,2]],ee=e=>K([[new Float32Array(e.flatMap(e=>e.slice(0,4))),4,m,0,1],[new Float32Array(e.flatMap(e=>e.slice(4))),4,m,0,1]]),A=k.createTexture();k.bindTexture(k.TEXTURE_2D,A),k.texImage2D(k.TEXTURE_2D,0,k.RGBA,c.map.width,c.map.height,0,k.RGBA,k.UNSIGNED_BYTE,c.map.data),k.generateMipmap(k.TEXTURE_2D),k.texParameteri(k.TEXTURE_2D,k.TEXTURE_WRAP_S,k.REPEAT),k.texParameteri(k.TEXTURE_2D,k.TEXTURE_WRAP_T,k.CLAMP_TO_EDGE),k.texParameteri(k.TEXTURE_2D,k.TEXTURE_MIN_FILTER,k.LINEAR_MIPMAP_LINEAR);let j=k.getExtension(`EXT_texture_filter_anisotropic`);j&&k.texParameterf(k.TEXTURE_2D,j.TEXTURE_MAX_ANISOTROPY_EXT,8),P={count:l,tex:A,empty:k.createVertexArray(),ring:K([[d.verts,4,m]],d.index),ringCount:d.index.length,grains:K([[c.C,2,m],[c.O,3,m],[c.N,4,k.BYTE,1],[c.I,4,k.UNSIGNED_BYTE,1],[c.L,4,k.UNSIGNED_BYTE,1]].map(([e,t,...n])=>[e.subarray(0,l*t),t,...n])),glow:ee(g),glowCount:g.length,single:ee(E),body:K([[p(D),4,m]])}}().then(()=>{I||(nt(),F=`ready`,g.matches&&(B=1),q(z),h.style.opacity=`1`,U(!0),l?.(`ready`),$())}).catch(de),{ready:ue,pause(){ie=!0,rn()},resume(){ie=!1,$()},setProgress(e){se=Math.min(1,Math.max(0,+e||0)),R||(V=se,an())},renderAt(e,t=1,n=0){return B=t,se=V=n,z=e,F===`ready`&&q(e)},stats:()=>({state:F,tier:L,fps:+W.fps.toFixed(1),frameMs:+W.ms.toFixed(2),cpuMs:+W.cpu.toFixed(2),worstMs:+W.worst.toFixed(1),grains:P?.count,width:h.width,height:h.height,running:!!R}),dispose(){I=!0,rn(),U(!1),on.disconnect(),sn.disconnect(),cn.disconnect(),d.removeEventListener(`visibilitychange`,ln),g.removeEventListener(`change`,un),h.removeEventListener(`webglcontextlost`,tr),t.removeEventListener(`pointermove`,dn),t.removeEventListener(`pointerleave`,er),k?.getExtension(`WEBGL_lose_context`)?.loseContext(),h.remove(),G.remove()}}}export{re as default,re as mount};