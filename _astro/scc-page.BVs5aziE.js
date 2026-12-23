var e=16,t=Math.PI*2,n=5,r=.28,i=.3,a=2.8,o=1.68,s=20,c=6,l=`#version 300 es
precision highp float;precision highp int;
uniform vec2 uRes,uTan,uShift;
uniform vec3 uEye,uRight,uUp,uFwd,uSun,uSunCol;
uniform float uPh,uDpr,uInk,uDay,uDusk,uSunny,uPow[5];
uniform vec3 cBg,cA,cC,cW1,cW2,cHot,cCore,cGlow,cLine,cEnd,cMetal,cFloor,cCable,cShade,cNight;
const float R=${a.toFixed(2)},TAU=6.2831853;
float h1(float n){return fract(sin(n*127.1+3.7)*43758.5453);}
float hash(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float vn(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
`,u=`#version 300 es
void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,1.,1.);}`,d=l+`
uniform vec3 uStamp[${c}];uniform vec2 uTip;uniform float uCum[21],uGain[${s}];out vec4 o;
// 機器的影子：底面沿著 V 掃過去的那一片（V 是頂端的影子落在哪）。離機器愈遠，邊愈糊
float shadow(vec2 p,vec2 V){
  float L=length(V);vec2 e=V/L,n=vec2(-e.y,e.x),b=vec2(.5,.46);
  float s=dot(p,e),l=dot(p,n),hw=dot(b,abs(n));
  vec2 k=(b-l*n*sign(e))/max(abs(e),1e-3);
  float w=.008+.045*clamp(s,0.,5.);
  return smoothstep(-w,w,hw-abs(l))*smoothstep(-w*1.5,w*1.5,L+min(k.x,k.y)-s)*smoothstep(-.12,.0,s+hw);
}
void main(){
  vec2 q=gl_FragCoord.xy/uRes*2.-1.-uShift;
  vec3 d=uFwd+uRight*q.x*uTan.x+uUp*q.y*uTan.y,P=uEye-d*(uEye.y/min(d.y,-1e-3));
  vec2 p=P.xz;float r=length(p),px=fwidth(r),in_=smoothstep(px*.5,-px*.5,r-R);
  if(d.y>-1e-3||r>R+1.7){o=uInk>.5?vec4(cBg,1):vec4(0,0,0,.16);return;}      // 離圈夠遠，什麼都沒有
  float pool=mix(exp(-max(r-R,0.)*3.6)*.20,mix(1.,.74,smoothstep(.4,R,r)),in_),near=exp(-max(max(abs(p.x)-.5,abs(p.y)-.46),0.)*5.);
  float now=uSunny>0.?shadow(p,uTip):0.,old=0.;
  for(int i=0;i<${c};i++)if(uStamp[i].z>.004)old=1.-(1.-old)*(1.-uStamp[i].z*shadow(p,uStamp[i].xy));
  float tex=.90+.13*vn(p*34.)+.07*vn(p*vec2(9.,11.));
  float rim=exp(-max(R-r,0.)*4.2)*in_,line=1.-smoothstep(.012,.012+px,abs(r-R));
  float push=1.;                                                        // 這段圈的裡面是哪一台的光、它現在多忙
  if(rim+line>.02){
    float a=fract(atan(p.x,p.y)/TAU+.03),t=1e-4;push=0.;
    for(int i=0;i<${s};i++){float h=(uCum[i+1]-uCum[i])*.5,e=(abs(fract(a-uCum[i]-h+.5)-.5))/h,w=exp(-e*e*1.4);push+=w*uGain[i];t+=w;}
    push/=t;
  }
  vec3 V=normalize(-d),H=normalize(uSun+V);
  if(uInk>.5){
    vec3 c=cBg;
    c=mix(c,vec3(1),pool*.45*uDay);c=mix(c,cNight,(1.-uDay)*pool*.80);
    c=mix(c,mix(cW2,cW1,smoothstep(.2,1.,r/R)),uDusk*pool*.55);
    c*=mix(vec3(1),cShade,clamp(max(now*.92,old*.46)*uSunny*smoothstep(0.,.8,pool),0.,1.));
    c*=mix(vec3(1),cShade,near*.55);
    c=mix(c,mix(cGlow,cBg,.35),(.05+.10*rim)*in_);
    c=mix(c,cHot,max(line,rim*rim*.13*push));
    o=vec4(c,1);return;
  }
  vec3 alb=mix(cFloor,vec3(dot(cFloor,vec3(.3,.5,.2)))*1.25,.55)*tex*.235;
  float up=sqrt(max(uSun.y,0.));
  vec3 c=alb*pool*(uSunCol*up*1.45*(1.-now)*(1.-.66*old)+mix(cA,cC,uDay)*(.5+1.2*uDay));
  c+=uSunCol*pool*(1.-now)*(1.-.50*old)*pow(max(H.y,0.),22.)*.018*tex*uSunny;
  c*=1.-.82*near;
  c+=cGlow*in_*(.010+.030*rim+.10*exp(-max(r-.5,0.)*2.2))*tex;
  c+=cHot*rim*rim*rim*.085*push*push;
  c=mix(c,cHot*vec3(1.7,1.,.75)*mix(.62,1.75,smoothstep(.4,2.2,push)),line);
  o=vec4(c,mix(.16,1.,in_));                                             // 透明度記的是「光暈准不准過來」：圈外幾乎不准
}`,f=l+`
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec3 aL;layout(location=3)in vec2 aM;
uniform mat4 uVP;
out vec3 vP,vN,vL;flat out vec2 vM;
void main(){vP=aP;vN=aN;vL=aL;vM=aM;gl_Position=uVP*vec4(aP,1);}`,p=l+`
in vec3 vP,vN,vL;flat in vec2 vM;out vec4 o;
vec3 em=vec3(0);vec2 ink=vec2(0);
void glow(float g,float q){em+=mix(cGlow,cCore,q)*g;ink=vec2(max(ink.x,min(g*1.1,1.)),max(ink.y,q*min(g,1.)));}
float box(vec2 p,vec2 b,float f){vec2 d=b-abs(p);return smoothstep(-f,f,d.x)*smoothstep(-f,f,d.y);}
void main(){
  vec3 N=normalize(vN),V=normalize(uEye-vP),Q=reflect(-V,N);
  int m=int(vM.x+.5),id=int(vM.y+.5);
  float fw=length(fwidth(vL))*.6,pw=uPow[min(id,4)];
  vec3 alb=cMetal;float met=.55,rough=.35;
  if(m==1){ // 節點
    alb=cMetal*.62;met=.35;
    if(N.z>.75){
      vec2 p=vL.xy;
      float rim=box(p,vec2(.43,.082),fw)-box(p,vec2(.422,.074),fw);
      alb*=mix(.55,1.,box(p,vec2(.422,.074),fw)*.55+.45);
      vec2 g=p-vec2(.07,0);float area=box(g,vec2(.27,.052),fw),hot=pow(pw,1.3);
      vec2 c=vec2(g.x/.03,g.y/.026);c.x+=.5*mod(floor(c.y),2.);vec2 f=(fract(c)-.5)*vec2(.03,.026);
      float hole=1.-smoothstep(.0085-fw,.0085+fw,length(f));
      float wave=.55+.45*sin(TAU*(uPh*8.+float(id)*.23)-g.x*16.);
      alb*=1.-area*hole*.8;glow(area*hole*hot*(.45+1.7*wave*wave),0.);
      vec2 q=(p-vec2(-.335,0))/vec2(.034,.034),ci=floor(q+.5);vec2 qf=(q-ci)*.034;
      float on=step(abs(ci.x),1.)*step(abs(ci.y),1.),bl=step(.32,h1(ci.x*3.+ci.y*17.+float(id)*31.+floor(uPh*64.+h1(ci.x+ci.y*5.+float(id))*64.)*7.));
      glow(on*box(qf,vec2(.0085),fw)*(.25+2.2*bl)*mix(1.,.45,uInk),.5);glow(rim*.05,0.);
    }else if(abs(N.x)>.75){float s=abs(fract(vL.z/.052)-.5)*.052;float a=box(vL.zy,vec2(.33,.05),fw);
      float v=a*(1.-smoothstep(.009-fw,.009+fw,s));alb*=1.-.75*v;glow(v*pw*.34,0.);}
  }else if(m==2){ // 節點之間漏出來的光
    float u=abs(N.x)>.5?vL.z:vL.x,y=vL.y/.034,b=abs(fract(u/.0365)-.5);
    float fin=smoothstep(.03,.03+fw/.0365+.05,b),core=exp(-y*y*1.5),run=.72+.28*sin(TAU*(uPh*10.+float(id)*.31)+u*9.);
    float q=clamp(pw*.55*core*run-.12,0.,1.);
    glow((.16+pw*pw*.70)*mix(.18,1.8,core)*run*mix(.42,1.,fin),q*q*.9);
    if(uInk>.5){alb=cMetal*.55*fin;ink=vec2(clamp((.25+.62*pw)*mix(.55,1.1,core)*run,0.,1.)*mix(.82,1.,fin),clamp(pw*.75*core*run-.35,0.,1.));}else alb=vec3(0);met=0.;
  }else if(m==3){ // 最上面那片：交換器
    alb=cMetal*mix(.44,.85,uInk);
    if(N.y>.7){vec2 c=vL.xz/.05;vec2 f=(fract(c)-.5)*.05;float a=box(vL.xz,vec2(.36,.27),fw);alb*=1.-.5*a*(1.-smoothstep(.013-fw,.013+fw,length(f)));}
    if(N.z>.7){vec2 p=vec2(vL.x/.05,vL.y);float i=floor(p.x);vec2 f=vec2((fract(p.x)-.5)*.05,p.y+.004);
      float bl=.35+.65*step(.4,h1(i+floor(uPh*48.+h1(i)*48.)*3.));
      float a=step(abs(vL.x),.35);alb*=1.-.6*a*box(f,vec2(.018,.014),fw);glow(a*box(f-vec2(0,.019),vec2(.007,.004),fw)*3.*bl,0.);}
  }else if(m==4){alb=id==0?cCable:mix(cCable,cCore,.55);met=0.;rough=.5;}
  else if(m==5){alb=cMetal*.16;met=0.;rough=.7;}
  vec3 up=mix(cA,cC,uDay)*1.25;up=mix(up,vec3(dot(up,vec3(.3,.5,.2)))*mix(1.02,1.3,uDay),uInk*.85); // 淺色：金屬要中性，不然整台染成藍的
  vec3 dn=cFloor*(up*.5)+cGlow*.10*exp(-vP.y*1.1)*(1.-uInk);
  float ndl=max(dot(N,uSun),0.);
  float fr=pow(1.-max(dot(N,V),0.),5.),F=mix(.05,.75,met)+(1.-mix(.05,.75,met))*fr;
  float gapY=(vP.y-.16)/.28,by=exp(-abs(fract(gapY+.5)-.5)*9.);           // 上下兩片之間照得到的光
  vec3 lamp=cGlow*by*(m==0||m==4?.5:.0)*uPow[clamp(int(gapY+.5),0,4)]*(1.-uInk);
  vec3 dif=alb*(mix(dn,up,.5+.5*N.y)*mix(1.,mix(.56,1.12,smoothstep(-.2,1.,N.y+.18*abs(N.x)))*(m==1?mix(.70,1.,smoothstep(-.1,.06,vL.y)):1.),uInk)+uSunCol*ndl+lamp);
  vec3 env=mix(cFloor*up+cGlow*.06*(1.-uInk),mix(cA,cC,uDay)*1.3+uSunCol*.10*pow(max(dot(normalize(Q.xz+1e-4),normalize(uSun.xz)),0.),4.),smoothstep(-.2,.4,Q.y));
  vec3 nx=dFdx(N),ny=dFdy(N);float e0=mix(90.,20.,rough),e1=1./(1./e0+min(dot(nx,nx)+dot(ny,ny),1.)*.5);
  vec3 H=normalize(uSun+V);float sp=pow(max(dot(N,H),0.),e1)*mix(3.,.8,rough)*e1/e0;
  vec3 c=dif*(1.-met*.6)+env*F*mix(vec3(1),alb*2.2,met)*(1.-rough*.5)+uSunCol*min(sp*F*2.,m==0?.34:.07)*step(.001,ndl);
  c=uInk>.5?mix(c,mix(cGlow,cCore,ink.y),ink.x):c+em;
  o=vec4(c,1);
}`,m=l+`
uniform mat4 uVP;uniform int uSeg,uLv;uniform float uW,uCum[21],uGain[${s}];
out vec4 vC;out float vX;
int T,C;float RI,FIL,hT,hI,lev;
float fork(int l){return h1(float(T)*7.3+float(l)*31.7+float(C>>(uLv-l+1))*3.1);} // 同一個岔口的兩邊用同一個數
vec3 path(float s){
  float a=.44+s,m=RI-FIL,over=max(a-m,0.),f=min(over/FIL,1.5707963),r=min(a,m)+FIL*sin(f);
  float side=FIL*(1.-cos(f))+max(over-FIL*1.5707963,0.),off=0.,step_=.25;lev=0.;
  for(int l=1;l<=uLv;l++){
    float at=.44+(float(l)-1.)*((R-1.35)/float(uLv))+.40*fork(l),k=smoothstep(at,at+.62,r);
    off+=(((C>>(uLv-l))&1)==1?step_:-step_)*k;step_*=.5;lev+=k;
  }
  float x=float(T)+.5+off;int i=int(x);
  float th=TAU*mix(uCum[i],uCum[i+1],fract(x));th+=(sin(r*2.5+th*3.+.7)*.085+sin(r*4.3-th*5.+2.)*.030)*smoothstep(.5,1.5,r)*smoothstep(R,R-.8,r)-side/RI;
  return vec3(sin(th)*r,.004,cos(th)*r);
}
void main(){
  int per=1<<uLv;T=gl_InstanceID/per;C=gl_InstanceID-T*per;float id=float(gl_InstanceID);
  hT=h1(float(T)+.5);hI=h1(id+11.);float hJ=h1(id+57.);
  RI=R-.022-.20*hI*hI;FIL=.10+.34*hJ;
  float run=.35+1.25*h1(id+91.),len=RI-FIL-.44+FIL*1.5707963+run;
  float u=float(gl_VertexID>>1)/float(uSeg),sd=float(gl_VertexID&1)*2.-1.,s=u*len;
  vec3 P=path(s),B=path(s+.012);path(s);
  vec4 A=uVP*vec4(P,1),D=uVP*vec4(B,1);
  vec2 t=D.xy/D.w*uRes-A.xy/A.w*uRes;float L=length(t);t=L>1e-4?t/L:vec2(1,0);
  float rest=float(uLv)-lev,px=uW*uDpr*(.85+.34*rest);
  A.xy+=vec2(-t.y,t.x)*sd*(px+1.)/uRes*A.w;A.z-=.0004*A.w;
  gl_Position=A;vX=sd*(px+1.)*.5;
  float f=fract(s/1.7-uPh*12.+hT*3.+hI*.22*lev),pulse=pow(f,4.)*smoothstep(1.,.97,f),g=uGain[T];
  float rr=length(P.xz),edge=smoothstep(R-.85,R-.15,rr),hotly=smoothstep(R-.26,R-.02,rr);
  float b=(.16+.78*pulse)*g*pow(2.,-.66*rest)*smoothstep(0.,.10,s)*(1.-smoothstep(len-run*.95,len,s))*(1.-.40*uDay*(1.-uInk));
  vec3 c=mix(mix(cLine,cEnd,edge*.8),cHot,hotly*.65);c=mix(c,cCore,clamp(pulse*mix(.52,.36,uInk),0.,1.)*(1.-.86*edge));
  vC=vec4(c,b);
}`,h=l+`
in vec4 vC;in float vX;uniform float uW;out vec4 o;
void main(){
  float a=1.-smoothstep(.0,1.,abs(vX)-max(fwidth(vX),.0)*0.-uW*uDpr*.5+.5),k=vC.a*a;
  o=uInk>.5?vec4(vC.rgb,1)*clamp(k*2.3,0.,1.):vec4(vC.rgb*k*1.3,0.);
}`,ee=`#version 300 es
precision highp float;uniform sampler2D uTex;uniform vec2 uStep;uniform float uFirst;out vec4 o;
vec3 t(vec2 u){vec3 c=texture(uTex,u).rgb;return uFirst>.5?c/(1.+max(c.r,max(c.g,c.b))*.25):c;}
void main(){vec2 u=gl_FragCoord.xy*uStep,s=uStep*.5;
o=vec4((t(u)*4.+t(u+vec2(-s.x,-s.y))+t(u+vec2(s.x,-s.y))+t(u+vec2(-s.x,s.y))+t(u+s))/8.,1);}`,te=`#version 300 es
precision highp float;uniform sampler2D uTex,uLow;uniform vec2 uStep,uLowPx;uniform float uMix;out vec4 o;
void main(){vec2 u=gl_FragCoord.xy*uStep,s=uLowPx;
vec3 b=texture(uLow,u).rgb*4.+(texture(uLow,u+vec2(s.x,0)).rgb+texture(uLow,u-vec2(s.x,0)).rgb+texture(uLow,u+vec2(0,s.y)).rgb+texture(uLow,u-vec2(0,s.y)).rgb)*2.
+texture(uLow,u+s).rgb+texture(uLow,u-s).rgb+texture(uLow,u+vec2(s.x,-s.y)).rgb+texture(uLow,u+vec2(-s.x,s.y)).rgb;
o=vec4(mix(texture(uTex,u).rgb,b/16.,uMix),1);}`,ne=l+`
uniform sampler2D uTex,uBloom;uniform float uGlow;uniform vec4 uVeil;out vec4 o;
float grain(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0)),vec3(1./2.4))-.055,step(.0031308,c));}
void main(){
  vec2 u=gl_FragCoord.xy/uRes;vec4 t=texture(uTex,u);vec3 c=t.rgb,b=texture(uBloom,u).rgb,bg=srgb(cBg);
  float v=mix(smoothstep(uVeil.x,uVeil.y,u.x),1.,uVeil.z)*mix(1.,smoothstep(uVeil.w,uVeil.w-.14,u.y),uVeil.z);
  v*=smoothstep(0.,.07,u.y)*smoothstep(1.,.93,u.y);
  if(uInk<.5){
    c+=b*uGlow*t.a;c=srgb(1.-exp(-c*1.25));
    c=bg+(1.-bg)*c*v;                                                    // 沒有東西的地方剛好是頁面的底色，不會看到一個框
  }else c=mix(bg,srgb(mix(c,min(c,b),.30)),v);
  o=vec4(c+(grain(gl_FragCoord.xy)-.5)/150.,1);
}`,g=11;function re(){let e=[],a=[],o=(t,n,r,i,o,s,c,l,u=0)=>{let d=e.length/g,f=[i,o,s],p=(e,t)=>d+e*8+t;for(let i=0;i<3;i++)for(let a=0;a<8;a++){let o=[a&1?1:-1,a&2?1:-1,a&4?1:-1],s=o.map((e,t)=>e*(f[t]-(t===i?0:c))),d=[0,0,0];d[i]=o[i],e.push(t+s[0],n+s[1],r+s[2],...d,...s,l,u)}for(let e=0;e<3;e++){let t=1<<(e+1)%3,n=1<<(e+2)%3,r=1<<e;for(let i of[0,r])a.push(p(e,i),p(e,i|t),p(e,i|t|n),p(e,i),p(e,i|t|n),p(e,i|n));for(let i of[0,t,n,t|n]){let t=(e+1)%3,n=(e+2)%3;a.push(p(t,i),p(t,i|r),p(n,i|r),p(t,i),p(n,i|r),p(n,i))}}for(let e=0;e<8;e++)a.push(p(0,e),p(1,e),p(2,e))},s=(n,r,i,o=7)=>{let s=e.length/g;n.forEach((a,s)=>{let c=n[Math.max(0,s-1)],l=y(_(n[Math.min(n.length-1,s+1)],c)),u=y(ie(Math.abs(l[1])>.92?[1,0,0]:[0,1,0],l)),d=ie(l,u);for(let c=0;c<o;c++){let l=Math.cos(t*c/o),f=Math.sin(t*c/o),p=[0,1,2].map(e=>u[e]*l+d[e]*f);e.push(...a.map((e,t)=>e+p[t]*r),...p,s/(n.length-1),c/o,0,4,i)}});for(let e=0;e<n.length-1;e++)for(let t=0;t<o;t++){let n=s+e*o+t,r=s+e*o+(t+1)%o;a.push(n,r,r+o,n,r+o,n+o)}},c=(e,t,n,r,i=20)=>Array.from({length:i+1},(a,o)=>{let s=o/i,c=1-s;return e.map((i,a)=>c*c*c*e[a]+3*c*c*s*t[a]+3*c*s*s*n[a]+s*s*s*r[a])});for(let e=0;e<n;e++){let t=i+r*e,n=[0,.028,-.012,.02,.006][e];o(0,t,n,.45,.1,.42,.012,1,e),o(0,t-r/2,-.01,.4,.034,.36,.002,2,e);for(let e of[-1,1]){o(e*.405,t,n+.455,.011,.055,.011,.004,0);for(let r of[-1,1])o(e*.405,t+r*.047,n+.438,.009,.008,.02,.002,0)}}for(let e of[-.5,.5])for(let t of[-.45,.45])o(e,.88,t,.024,.8,.024,.006,0),o(e,.045,t,.02,.045,.045,.014,5);for(let e of[.115,1.665]){for(let t of[-.45,.45])o(0,e,t,.476,.02,.02,.005,0);for(let t of[-.5,.5])o(t,e,0,.02,.02,.426,.005,0)}o(0,.108,0,.44,.012,.41,.004,5),o(0,1.6,-.02,.43,.045,.36,.008,3);for(let e=0;e<n;e++){let t=i+r*e,n=.04+e*.062,a=.1+.05*(e*7%5)/4;s(c([n,1.592,.33],[n+.03,1.57,.62+a],[.53+.04*e,t+.3,.66+.05*(4-e)],[.375,t+.045,.42]),.0125,e%2)}return{v:new Float32Array(e),idx:new Uint16Array(a)}}var _=(e,t)=>e.map((e,n)=>e-t[n]),ie=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],v=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],y=e=>{let t=Math.hypot(...e)||1;return e.map(e=>e/t)},b={dark:{bg:`#05080F`,zenith:`#05080F`,horizon:`#0D3355`,halo:`#3E86D8`,d4:`#C98F7C`,d5:`#FFD9A8`,trail:`#BFE0FF`,core:`#FFFFFF`,hot:`#E0664C`,tone:`#8FB4FF`},light:{bg:`#F1F4F8`,zenith:`#F1F4F8`,horizon:`#C9D8E8`,halo:`#8FB2DC`,d4:`#F0C7B4`,d5:`#FBE7CC`,trail:`#3E5F86`,core:`#0D1524`,hot:`#E0664C`,tone:`#2F53A0`}},x={bg:`--c-bg`,zenith:`--sky-zenith`,horizon:`--sky-horizon`,halo:`--sky-halo`,d4:`--dawn-4`,d5:`--dawn-5`,trail:`--c-trail`,core:`--c-core`,hot:`--elsa-hot`,tone:`--topic-hpc`},S=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,C=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),w=(e,t)=>e.map(e=>e*t),T=(e,t,n)=>e+(t-e)*n,ae=e=>Math.min(1,Math.max(0,e)),E=(e,t,n)=>{let r=ae((n-e)/(t-e));return r*r*(3-2*r)};function oe(e,t,n){let r=getComputedStyle(e),i=t?b.light:b.dark,a={};for(let e in x){n.fillStyle=i[e];let t=r.getPropertyValue(x[e]).trim();t&&(n.fillStyle=t);let o=/^#([0-9a-f]{6})$/i.exec(n.fillStyle),s=parseInt(o?o[1]:i[e].slice(1),16);a[e]=[s>>16,s>>8&255,s&255].map(e=>S(e/255))}let o=[1,1,1];return t?{cBg:a.bg,cA:C(a.zenith,a.horizon,.55),cC:C(a.horizon,a.halo,.6),cW1:a.d4,cW2:a.d5,cHot:a.hot,cCore:C(a.tone,a.core,.6),cGlow:C(a.tone,a.halo,.1),cLine:C(a.tone,a.halo,.1),cEnd:C(a.tone,a.hot,.35),cMetal:C(a.horizon,a.trail,.36),cFloor:C(a.zenith,o,.1),cCable:a.tone,cShade:C(a.halo,a.trail,.25),cNight:C(a.horizon,a.halo,.35)}:{cBg:a.bg,cA:a.zenith,cC:C(a.zenith,a.horizon,.55),cW1:a.d4,cW2:a.d5,cHot:a.hot,cCore:a.core,cGlow:C(a.halo,a.tone,.55),cLine:C(a.halo,a.tone,.22),cEnd:w(C(a.d4,a.hot,.42),1.12),cMetal:C(a.horizon,o,.2),cFloor:C(a.horizon,o,.04),cCable:C(a.halo,a.tone,.5),cShade:a.zenith,cNight:a.zenith}}var D=[{s:1,aa:4},{s:.8,aa:4},{s:.66,aa:2},{s:.5,aa:0}],se=42e5,O=.5,ce=72;function k(e,r={}){let i=matchMedia(`(prefers-reduced-motion: reduce)`),l=document.createElement(`canvas`);l.setAttribute(`aria-hidden`,`true`),l.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .9s cubic-bezier(.16,1,.3,1)`;let g=()=>r.still||(r.reducedMotion??i.matches);g()&&(l.style.transition=`none`);let _=!1,y=!1,b=null,x=0,S=0,k=r.time??2.8,A=!1,le=!0,j=!1,M=null,N=ae(r.progress??0),P=N,F=r.quality??0,I=0,L=0,ue,de=new Promise(e=>{ue=e}),R=[],z=()=>{_||(V.dispose(),e.dispatchEvent(new Event(`fx:gone`)))},B={fps:0,frame:0,tier:F,width:0,height:0},V={ready:de,pause(){A=!0,$()},resume(){A=!1,Q()},setProgress(e){N=ae(+e||0),!x&&P!==N&&(P=N,G())},seek(e){k=e,P=N,G()},setTheme(e){r.theme=e??void 0,en()},stats:()=>({...B}),dispose(){if(!_){$(),_=!0;for(let e of R)e();dt(),l.remove(),ue(!1)}}};try{b=l.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`})}catch{b=null}if(!b)return queueMicrotask(z),V;getComputedStyle(e).position===`static`&&(e.style.position=`relative`),e.append(l);let et=b.getExtension(`EXT_color_buffer_float`)||b.getExtension(`EXT_color_buffer_half_float`),H=et?[b.RGBA16F,b.HALF_FLOAT]:[b.RGBA8,b.UNSIGNED_BYTE],tt=Object.assign(document.createElement(`canvas`),{width:1,height:1}).getContext(`2d`),nt={},rt=null,it=null,U=null,at=0;function ot(e,t){let n=b.createProgram();for(let[r,i]of[[b.VERTEX_SHADER,e],[b.FRAGMENT_SHADER,t]]){let e=b.createShader(r);b.shaderSource(e,i),b.compileShader(e),b.attachShader(n,e),n[r]=e}return b.linkProgram(n),n}function st(e){if(b.getProgramParameter(e,b.LINK_STATUS)){let t={};for(let n=b.getProgramParameter(e,b.ACTIVE_UNIFORMS)-1;n>=0;n--){let{name:r}=b.getActiveUniform(e,n);t[r.replace(`[0]`,``)]=b.getUniformLocation(e,r)}return{p:e,u:t}}throw Error([b.getProgramInfoLog(e),b.getShaderInfoLog(e[b.VERTEX_SHADER]),b.getShaderInfoLog(e[b.FRAGMENT_SHADER])].filter(Boolean).join(`
`))}function ct(e){for(let[t,n]of e)nt[t]=st(n);let{v:t,idx:n}=re();rt=b.createVertexArray(),b.bindVertexArray(rt),at=n.length,b.bindBuffer(b.ARRAY_BUFFER,b.createBuffer()),b.bufferData(b.ARRAY_BUFFER,t,b.STATIC_DRAW),b.bindBuffer(b.ELEMENT_ARRAY_BUFFER,b.createBuffer()),b.bufferData(b.ELEMENT_ARRAY_BUFFER,n,b.STATIC_DRAW),[[0,3,0],[1,3,3],[2,3,6],[3,2,9]].forEach(([e,t,n])=>{b.enableVertexAttribArray(e),b.vertexAttribPointer(e,t,b.FLOAT,!1,44,n*4)}),it=b.createVertexArray(),b.bindVertexArray(null)}let lt=(e,t)=>{let n=b.createTexture();b.bindTexture(b.TEXTURE_2D,n),b.texStorage2D(b.TEXTURE_2D,1,H[0],e,t);for(let[e,t]of[[b.TEXTURE_MIN_FILTER,b.LINEAR],[b.TEXTURE_MAG_FILTER,b.LINEAR],[b.TEXTURE_WRAP_S,b.CLAMP_TO_EDGE],[b.TEXTURE_WRAP_T,b.CLAMP_TO_EDGE]])b.texParameteri(b.TEXTURE_2D,e,t);let r=b.createFramebuffer();return b.bindFramebuffer(b.FRAMEBUFFER,r),b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,n,0),{t:n,f:r,w:e,h:t}};function ut(){if(U){for(let e of[U.scene,...U.downs,...U.ups])b.deleteTexture(e.t),b.deleteFramebuffer(e.f);b.deleteRenderbuffer(U.color),b.deleteRenderbuffer(U.depth),b.deleteFramebuffer(U.f),U=null}}function dt(){b&&=(ut(),b.getExtension(`WEBGL_lose_context`)?.loseContext(),null)}function W(){if(!b||b.isContextLost())return!1;let t=e.getBoundingClientRect(),n=Math.min(devicePixelRatio||1,r.maxDpr??(t.width<600?1.5:2));if(U&&(t.width<2||t.height<2))return!1;let i=Math.min(Math.max(n,1.25),Math.sqrt(se/Math.max(1,t.width*t.height)))*D[F].s,a=Math.max(16,Math.round(t.width*i)),o=Math.max(10,Math.round(t.height*i));if(U&&a===I&&o===L)return!1;I=l.width=a,L=l.height=o,B.width=a,B.height=o,B.tier=F,ut();let s=Math.min(D[F].aa,et?Math.max(0,...b.getInternalformatParameter(b.RENDERBUFFER,H[0],b.SAMPLES)):b.getParameter(b.MAX_SAMPLES)),c=b.createFramebuffer(),u=b.createRenderbuffer(),d=b.createRenderbuffer();b.bindRenderbuffer(b.RENDERBUFFER,u),b.renderbufferStorageMultisample(b.RENDERBUFFER,s,H[0],a,o),b.bindRenderbuffer(b.RENDERBUFFER,d),b.renderbufferStorageMultisample(b.RENDERBUFFER,s,b.DEPTH_COMPONENT24,a,o),b.bindFramebuffer(b.FRAMEBUFFER,c),b.framebufferRenderbuffer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.RENDERBUFFER,u),b.framebufferRenderbuffer(b.FRAMEBUFFER,b.DEPTH_ATTACHMENT,b.RENDERBUFFER,d);let f=lt(a,o),p=[],m=[];for(let e=1,t=a,n=o;e<=6&&(e===1||Math.min(t,n)>12);e++)t=Math.max(1,t>>1),n=Math.max(1,n>>1),p.push(lt(t,n)),e>1&&m.unshift(lt(p[e-2].w,p[e-2].h));return U={f:c,color:u,depth:d,scene:f,downs:p,ups:m,scale:i},!0}function en(){let t=e.closest(`[data-theme]`);j=(r.theme??t?.dataset.theme??document.documentElement.dataset.theme??`dark`)===`light`,M=oe(e,j,tt),b&&U&&!x&&G()}function tn(e){let n=Math.sin(t*e)*.62,r=((e<.75?Math.min(e/.5,1.12):Math.max((e-1)/.5,-.12))*2-1)*1.62,i=[Math.cos(O),0,-Math.sin(O)],a=[-Math.sin(O),0,-Math.cos(O)],o=Math.sqrt(1-n*n),s=[0,1,2].map(e=>(a[e]*Math.cos(r)+i[e]*Math.sin(r))*o);return s[1]=n,s}let nn=e=>{let t=o/Math.max(e[1],.075);return[-e[0]*t,-e[2]*t]};function rn(e){let r=e*2%1,i=tn(r),a=i[1],o=[1,2,1,2,1].map((n,r)=>Math.exp(.8*Math.sin(t*(n*e+r*.37)))),l=o.reduce((e,t)=>e+t),u=o.map(e=>e/l*n),d=Array.from({length:s},(e,t)=>.5+.5*u[(t>>1)%n]),f=d.reduce((e,t)=>e+t),p=0,m=[0,...d.map(e=>p+=e/f)],h=m.reduce((e,t,n)=>e+(n<s?t-n/s:0),0)/s;return{sun:i,pow:u,gain:d,cum:m.map(e=>e-h),stamps:Array.from({length:c},(e,t)=>{let n=.055+t/5*.39,i=r-n;return[...nn(tn(n)),i>0&&r<.52?E(0,.012,i)*Math.exp(-i/.34):0]}),tip:nn(i),day:E(-.12,.42,a),dusk:Math.exp(-(((a-.03)/.16)**2)),sunny:E(0,.2,a),low:E(.42,.92,Math.abs(r-.25)*4),early:r<.25||r>.75}}function an(e,n,r){let i=E(.95,1.45,e),o=n*n*(3-2*n),s=T(T(.65,.565,i),.38,o),c=O+.05*Math.sin(t*r)+.26*o,l=T(.34,.287,i),u=l*e,d=Math.max(9.5,a/(u*T(.915,.515,i))),f=d*T(1,.8,o),p=[T(0,.43,i)+.05*o,T(-.36,-.055,i)-.1*o],m=[Math.sin(c)*Math.cos(s),Math.sin(s),Math.cos(c)*Math.cos(s)],h=[0,T(.12,.45,o),0],ee=w(m,-1),te=[Math.cos(c),0,-Math.sin(c)],ne=ie(te,ee);return{eye:h.map((e,t)=>e+m[t]*f),fwd:ee,right:te,up:ne,tx:u,ty:l,shift:p,wide:i,far:d}}function G(){if(!y||_||!b||b.isContextLost())return;U||W();let e=(k/16%1+1)%1,t=rn(e),n=an(I/L,P,e),r=60.6/59.4,i=-v(n.fwd,n.eye),a=[];for(let e=0;e<3;e++)a.push(n.right[e]/n.tx+n.fwd[e]*n.shift[0],n.up[e]/n.ty+n.fwd[e]*n.shift[1],n.fwd[e]*r,n.fwd[e]);a.push(-v(n.right,n.eye)/n.tx+i*n.shift[0],-v(n.up,n.eye)/n.ty+i*n.shift[1],i*r+-1.2121212121212122,i);let o=t.early?C(M.cW2,M.cW1,.55):M.cW2,c=w(j?C([1,.98,.94],o,t.low):C([.7,.9,1.2],w(o,1.3),t.low),t.sunny*(j?.62:2.6)),l=(r,i={})=>{let{p:o,u:s}=nt[r];b.useProgram(o);let l={uRes:[I,L],uTan:[n.tx,n.ty],uShift:n.shift,uEye:n.eye,uRight:n.right,uUp:n.up,uFwd:n.fwd,uSun:t.sun,uSunCol:c,uPh:e,uDpr:U.scale,uInk:+!!j,uDay:t.day,uDusk:t.dusk,uSunny:t.sunny,uTip:t.tip,...M,...i};for(let e in l){let t=s[e];if(!t)continue;let n=l[e];typeof n==`number`?b.uniform1f(t,n):b[`uniform${n.length}fv`](t,n)}return s.uPow&&b.uniform1fv(s.uPow,t.pow),s.uCum&&b.uniform1fv(s.uCum,t.cum),s.uGain&&b.uniform1fv(s.uGain,t.gain),s.uStamp&&b.uniform3fv(s.uStamp,t.stamps.flat()),s.uVP&&b.uniformMatrix4fv(s.uVP,!1,a),s},u=()=>{b.bindVertexArray(it),b.drawArrays(b.TRIANGLES,0,3)};b.bindFramebuffer(b.FRAMEBUFFER,U.f),b.viewport(0,0,I,L),b.disable(b.CULL_FACE),b.disable(b.BLEND),b.disable(b.DEPTH_TEST),l(`floor`),u(),b.enable(b.DEPTH_TEST),b.depthMask(!0),b.clear(b.DEPTH_BUFFER_BIT),l(`body`),b.bindVertexArray(rt),b.drawElements(b.TRIANGLES,at,b.UNSIGNED_SHORT,0),b.depthMask(!1),b.enable(b.BLEND),b.blendFuncSeparate(b.ONE,b.ONE_MINUS_SRC_ALPHA,b.ZERO,b.ONE);let d=I/(2*n.tx*n.far)<200?4:5,f=l(`flow`,{uW:j?1.25:1});b.uniform1i(f.uSeg,ce),b.uniform1i(f.uLv,d),b.bindVertexArray(it),b.drawArraysInstanced(b.TRIANGLE_STRIP,0,146,s<<d),b.disable(b.BLEND),b.disable(b.DEPTH_TEST),b.bindFramebuffer(b.READ_FRAMEBUFFER,U.f),b.bindFramebuffer(b.DRAW_FRAMEBUFFER,U.scene.f),b.blitFramebuffer(0,0,I,L,0,0,I,L,b.COLOR_BUFFER_BIT,b.NEAREST),b.invalidateFramebuffer(b.READ_FRAMEBUFFER,[b.COLOR_ATTACHMENT0,b.DEPTH_ATTACHMENT]);let p=(e,t,n,r)=>{b.bindFramebuffer(b.FRAMEBUFFER,t?t.f:null),b.viewport(0,0,t?t.w:I,t?t.h:L);let i=l(e,n);Object.entries(r).forEach(([e,t],n)=>{b.activeTexture(b.TEXTURE0+n),b.bindTexture(b.TEXTURE_2D,t.t),b.uniform1i(i[e],n)}),u()},m=U.scene;U.downs.forEach((e,t)=>{p(`down`,e,{uStep:[1/e.w,1/e.h],uFirst:t||j?0:1},{uTex:m}),m=e});let h=U.downs[U.downs.length-1];U.ups.forEach((e,t)=>{let n=U.downs[U.downs.length-2-t];p(`up`,e,{uStep:[1/e.w,1/e.h],uLowPx:[1/h.w,1/h.h],uMix:.62},{uTex:n,uLow:h}),h=e}),p(`last`,null,{uGlow:.78-.26*t.day,uVeil:[.33,.42,1-n.wide,.62]},{uTex:U.scene,uBloom:h})}let K=0,q=0,J=0,Y=0,X=0,Z=0,on=0,sn=0,cn=!1,ln=0,un=r.quality!==void 0;function dn(e){x=requestAnimationFrame(dn);let t=e-S;if(t<11)return;let n=Math.min(t,50)/1e3;S=e,k+=n,P+=(N-P)*(1-Math.exp(-n*5)),Math.abs(N-P)<1e-4&&(P=N),G(),t>250||(K++,q+=t,K<40||(B.frame=q/K,B.fps=1e3/B.frame,K=0,q=0,un||(X&&B.frame>X*.9?++Z>1&&(F=sn,X=Z=0,un=++on>1,W()):(X=Z=0,J=B.frame>21?J+1:0,Y=B.frame<18?Y+1:0,J>=2&&F<D.length-1?(cn&&(ln=F+1),cn=!1,X=B.frame,sn=F,F=Math.min(F+2,D.length-1),J=0,W()):Y>=9&&F>ln&&(cn=!0,F--,Y=0,W())))))}function Q(){!y||_||!b||x||A||!le||document.hidden||g()||(S=performance.now(),K=q=J=Y=X=Z=0,x=requestAnimationFrame(dn))}function $(){cancelAnimationFrame(x),x=0}let er=(e,t,n)=>{e.addEventListener(t,n),R.push(()=>e.removeEventListener(t,n))};er(l,`webglcontextlost`,e=>{e.preventDefault(),$(),setTimeout(z,60)});let tr=Object.entries({floor:[u,d],body:[f,p],flow:[m,h],down:[u,ee],up:[u,te],last:[u,ne]}).map(([e,t])=>[e,ot(...t)]),nr=b.getExtension(`KHR_parallel_shader_compile`);return b.flush(),(function t(){if(_||!b||b.isContextLost())return;if(nr&&tr.some(([,e])=>!b.getProgramParameter(e,nr.COMPLETION_STATUS_KHR))){setTimeout(t,12);return}try{ct(tr),en(),W(),y=!0,G()}catch(e){console.warn(`scc-page：這台畫不了，改放靜態圖`,e),y=!1,dt(),queueMicrotask(z);return}er(document,`visibilitychange`,()=>document.hidden?$():Q()),er(i,`change`,()=>{g()?($(),G()):Q()});let n=new ResizeObserver(()=>{W()&&G()});n.observe(e),R.push(()=>n.disconnect());let r=new IntersectionObserver(e=>{(le=e[e.length-1].isIntersecting)?Q():$()});r.observe(e),R.push(()=>r.disconnect());let a=new MutationObserver(en);for(let t=e;t;t=t.parentElement)(t===e||t===document.documentElement||t.hasAttribute(`data-theme`))&&a.observe(t,{attributes:!0,attributeFilter:[`data-theme`]});R.push(()=>a.disconnect()),l.style.opacity=`1`,ue(!0),Q()})(),V}var A=2.8;export{e as LOOP,A as STILL_AT,k as mount};