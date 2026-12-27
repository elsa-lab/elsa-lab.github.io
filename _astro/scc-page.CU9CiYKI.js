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
}`,m=`
uniform int uSeg,uLv;uniform float uCum[21];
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
void strand(int id_){
  int per=1<<uLv;T=id_/per;C=id_-T*per;float id=float(id_);
  hT=h1(float(T)+.5);hI=h1(id+11.);float hJ=h1(id+57.);
  RI=R-.022-.20*hI*hI;FIL=.10+.34*hJ;
}`,h=l+m+`
layout(location=0)out vec4 oPath;
layout(location=1)out vec4 oNext;
void main(){
  ivec2 sampleId=ivec2(gl_FragCoord.xy);strand(sampleId.y);
  float run=.35+1.25*h1(float(sampleId.y)+91.),len=RI-FIL-.44+FIL*1.5707963+run;
  float s=(float(sampleId.x)/float(uSeg))*len;
  vec3 p=path(s);oPath=vec4(p,lev);oNext=vec4(path(s+.012),0.);
}`,g=l+m+`
uniform mat4 uVP;uniform float uW,uGain[${s}],uCached;
uniform highp sampler2D uPath,uNext;
out vec4 vC;out float vX;
void main(){
  strand(gl_InstanceID);float id=float(gl_InstanceID);
  float run=.35+1.25*h1(id+91.),len=RI-FIL-.44+FIL*1.5707963+run;
  float u=float(gl_VertexID>>1)/float(uSeg),sd=float(gl_VertexID&1)*2.-1.,s=u*len;
  vec3 P,B;
  if(uCached>.5){
    ivec2 sampleId=ivec2(gl_VertexID>>1,gl_InstanceID);
    vec4 p=texelFetch(uPath,sampleId,0);P=p.xyz;lev=p.w;B=texelFetch(uNext,sampleId,0).xyz;
  }else{
    P=path(s);float level=lev;B=path(s+.012);lev=level;
  }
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
}`,_=l+`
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
}`,v=11;function re(){let e=[],a=[],o=(t,n,r,i,o,s,c,l,u=0)=>{let d=e.length/v,f=[i,o,s],p=(e,t)=>d+e*8+t;for(let i=0;i<3;i++)for(let a=0;a<8;a++){let o=[a&1?1:-1,a&2?1:-1,a&4?1:-1],s=o.map((e,t)=>e*(f[t]-(t===i?0:c))),d=[0,0,0];d[i]=o[i],e.push(t+s[0],n+s[1],r+s[2],...d,...s,l,u)}for(let e=0;e<3;e++){let t=1<<(e+1)%3,n=1<<(e+2)%3,r=1<<e;for(let i of[0,r])a.push(p(e,i),p(e,i|t),p(e,i|t|n),p(e,i),p(e,i|t|n),p(e,i|n));for(let i of[0,t,n,t|n]){let t=(e+1)%3,n=(e+2)%3;a.push(p(t,i),p(t,i|r),p(n,i|r),p(t,i),p(n,i|r),p(n,i))}}for(let e=0;e<8;e++)a.push(p(0,e),p(1,e),p(2,e))},s=(n,r,i,o=7)=>{let s=e.length/v;n.forEach((a,s)=>{let c=n[Math.max(0,s-1)],l=x(y(n[Math.min(n.length-1,s+1)],c)),u=x(b(Math.abs(l[1])>.92?[1,0,0]:[0,1,0],l)),d=b(l,u);for(let c=0;c<o;c++){let l=Math.cos(t*c/o),f=Math.sin(t*c/o),p=[0,1,2].map(e=>u[e]*l+d[e]*f);e.push(...a.map((e,t)=>e+p[t]*r),...p,s/(n.length-1),c/o,0,4,i)}});for(let e=0;e<n.length-1;e++)for(let t=0;t<o;t++){let n=s+e*o+t,r=s+e*o+(t+1)%o;a.push(n,r,r+o,n,r+o,n+o)}},c=(e,t,n,r,i=20)=>Array.from({length:i+1},(a,o)=>{let s=o/i,c=1-s;return e.map((i,a)=>c*c*c*e[a]+3*c*c*s*t[a]+3*c*s*s*n[a]+s*s*s*r[a])});for(let e=0;e<n;e++){let t=i+r*e,n=[0,.028,-.012,.02,.006][e];o(0,t,n,.45,.1,.42,.012,1,e),o(0,t-r/2,-.01,.4,.034,.36,.002,2,e);for(let e of[-1,1]){o(e*.405,t,n+.455,.011,.055,.011,.004,0);for(let r of[-1,1])o(e*.405,t+r*.047,n+.438,.009,.008,.02,.002,0)}}for(let e of[-.5,.5])for(let t of[-.45,.45])o(e,.88,t,.024,.8,.024,.006,0),o(e,.045,t,.02,.045,.045,.014,5);for(let e of[.115,1.665]){for(let t of[-.45,.45])o(0,e,t,.476,.02,.02,.005,0);for(let t of[-.5,.5])o(t,e,0,.02,.02,.426,.005,0)}o(0,.108,0,.44,.012,.41,.004,5),o(0,1.6,-.02,.43,.045,.36,.008,3);for(let e=0;e<n;e++){let t=i+r*e,n=.04+e*.062,a=.1+.05*(e*7%5)/4;s(c([n,1.592,.33],[n+.03,1.57,.62+a],[.53+.04*e,t+.3,.66+.05*(4-e)],[.375,t+.045,.42]),.0125,e%2)}return{v:new Float32Array(e),idx:new Uint16Array(a)}}var y=(e,t)=>e.map((e,n)=>e-t[n]),b=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],ie=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],x=e=>{let t=Math.hypot(...e)||1;return e.map(e=>e/t)},S={dark:{bg:`#05080F`,zenith:`#05080F`,horizon:`#0D3355`,halo:`#3E86D8`,d4:`#C98F7C`,d5:`#FFD9A8`,trail:`#BFE0FF`,core:`#FFFFFF`,hot:`#E0664C`,tone:`#8FB4FF`},light:{bg:`#F1F4F8`,zenith:`#F1F4F8`,horizon:`#C9D8E8`,halo:`#8FB2DC`,d4:`#F0C7B4`,d5:`#FBE7CC`,trail:`#3E5F86`,core:`#0D1524`,hot:`#E0664C`,tone:`#2F53A0`}},C={bg:`--c-bg`,zenith:`--sky-zenith`,horizon:`--sky-horizon`,halo:`--sky-halo`,d4:`--dawn-4`,d5:`--dawn-5`,trail:`--c-trail`,core:`--c-core`,hot:`--elsa-hot`,tone:`--topic-hpc`},w=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,T=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),E=(e,t)=>e.map(e=>e*t),D=(e,t,n)=>e+(t-e)*n,ae=e=>Math.min(1,Math.max(0,e)),O=(e,t,n)=>{let r=ae((n-e)/(t-e));return r*r*(3-2*r)};function oe(e,t,n){let r=getComputedStyle(e),i=t?S.light:S.dark,a={};for(let e in C){n.fillStyle=i[e];let t=r.getPropertyValue(C[e]).trim();t&&(n.fillStyle=t);let o=/^#([0-9a-f]{6})$/i.exec(n.fillStyle),s=parseInt(o?o[1]:i[e].slice(1),16);a[e]=[s>>16,s>>8&255,s&255].map(e=>w(e/255))}let o=[1,1,1];return t?{cBg:a.bg,cA:T(a.zenith,a.horizon,.55),cC:T(a.horizon,a.halo,.6),cW1:a.d4,cW2:a.d5,cHot:a.hot,cCore:T(a.tone,a.core,.6),cGlow:T(a.tone,a.halo,.1),cLine:T(a.tone,a.halo,.1),cEnd:T(a.tone,a.hot,.35),cMetal:T(a.horizon,a.trail,.36),cFloor:T(a.zenith,o,.1),cCable:a.tone,cShade:T(a.halo,a.trail,.25),cNight:T(a.horizon,a.halo,.35)}:{cBg:a.bg,cA:a.zenith,cC:T(a.zenith,a.horizon,.55),cW1:a.d4,cW2:a.d5,cHot:a.hot,cCore:a.core,cGlow:T(a.halo,a.tone,.55),cLine:T(a.halo,a.tone,.22),cEnd:E(T(a.d4,a.hot,.42),1.12),cMetal:T(a.horizon,o,.2),cFloor:T(a.horizon,o,.04),cCable:T(a.halo,a.tone,.5),cShade:a.zenith,cNight:a.zenith}}var k=[{s:1,aa:4},{s:.8,aa:4},{s:.66,aa:2},{s:.5,aa:0}],se=42e5,A=.5,ce=72;function j(e,r={}){let i=matchMedia(`(prefers-reduced-motion: reduce)`),l=document.createElement(`canvas`);l.setAttribute(`aria-hidden`,`true`),l.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .9s cubic-bezier(.16,1,.3,1)`;let m=()=>r.still||(r.reducedMotion??i.matches);m()&&(l.style.transition=`none`);let v=!1,y=!1,x=null,S=0,C=0,w=r.time??2.8,j=!1,M=!0,N=!1,P=null,F=ae(r.progress??0),I=F,L=r.quality??0,R=0,z=0,le,ue=new Promise(e=>{le=e}),B=[],de=()=>{v||(et.dispose(),e.dispatchEvent(new Event(`fx:gone`)))},V={fps:0,frame:0,tier:L,width:0,height:0},et={ready:ue,pause(){j=!0,$()},resume(){j=!1,Q()},setProgress(e){F=ae(+e||0),!S&&I!==F&&(I=F,G())},seek(e){w=e,I=F,G()},setTheme(e){r.theme=e??void 0,rn()},stats:()=>({...V}),dispose(){if(!v){$(),v=!0;for(let e of B)e();nn(),l.remove(),le(!1)}}};try{x=l.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`})}catch{x=null}if(!x)return queueMicrotask(de),et;getComputedStyle(e).position===`static`&&(e.style.position=`relative`),e.append(l);let tt=x.getExtension(`EXT_color_buffer_float`),nt=tt||x.getExtension(`EXT_color_buffer_half_float`),rt=nt?[x.RGBA16F,x.HALF_FLOAT]:[x.RGBA8,x.UNSIGNED_BYTE],it=Object.assign(document.createElement(`canvas`),{width:1,height:1}).getContext(`2d`),at={},ot=null,st=null,H=null,U=null,ct=0;function lt(e,t){let n=x.createProgram();for(let[r,i]of[[x.VERTEX_SHADER,e],[x.FRAGMENT_SHADER,t]]){let e=x.createShader(r);x.shaderSource(e,i),x.compileShader(e),x.attachShader(n,e),n[r]=e}return x.linkProgram(n),n}function ut(e){if(x.getProgramParameter(e,x.LINK_STATUS)){let t={};for(let n=x.getProgramParameter(e,x.ACTIVE_UNIFORMS)-1;n>=0;n--){let{name:r}=x.getActiveUniform(e,n);t[r.replace(`[0]`,``)]=x.getUniformLocation(e,r)}return{p:e,u:t}}throw Error([x.getProgramInfoLog(e),x.getShaderInfoLog(e[x.VERTEX_SHADER]),x.getShaderInfoLog(e[x.FRAGMENT_SHADER])].filter(Boolean).join(`
`))}function dt(e){for(let[t,n]of e)at[t]=ut(n);let{v:t,idx:n}=re();if(ot=x.createVertexArray(),x.bindVertexArray(ot),ct=n.length,x.bindBuffer(x.ARRAY_BUFFER,x.createBuffer()),x.bufferData(x.ARRAY_BUFFER,t,x.STATIC_DRAW),x.bindBuffer(x.ELEMENT_ARRAY_BUFFER,x.createBuffer()),x.bufferData(x.ELEMENT_ARRAY_BUFFER,n,x.STATIC_DRAW),[[0,3,0],[1,3,3],[2,3,6],[3,2,9]].forEach(([e,t,n])=>{x.enableVertexAttribArray(e),x.vertexAttribPointer(e,t,x.FLOAT,!1,44,n*4)}),st=x.createVertexArray(),x.bindVertexArray(null),tt){let e=x.createFramebuffer();x.bindFramebuffer(x.FRAMEBUFFER,e);let t=[0,1].map(e=>{let t=x.createTexture();return x.bindTexture(x.TEXTURE_2D,t),x.texStorage2D(x.TEXTURE_2D,1,x.RGBA32F,73,640),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MIN_FILTER,x.NEAREST),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MAG_FILTER,x.NEAREST),x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0+e,x.TEXTURE_2D,t,0),t});x.drawBuffers([x.COLOR_ATTACHMENT0,x.COLOR_ATTACHMENT1]),x.checkFramebufferStatus(x.FRAMEBUFFER)===x.FRAMEBUFFER_COMPLETE?U={f:e,tex:t}:(x.deleteFramebuffer(e),t.forEach(e=>x.deleteTexture(e)))}}let en=(e,t)=>{let n=x.createTexture();x.bindTexture(x.TEXTURE_2D,n),x.texStorage2D(x.TEXTURE_2D,1,rt[0],e,t);for(let[e,t]of[[x.TEXTURE_MIN_FILTER,x.LINEAR],[x.TEXTURE_MAG_FILTER,x.LINEAR],[x.TEXTURE_WRAP_S,x.CLAMP_TO_EDGE],[x.TEXTURE_WRAP_T,x.CLAMP_TO_EDGE]])x.texParameteri(x.TEXTURE_2D,e,t);let r=x.createFramebuffer();return x.bindFramebuffer(x.FRAMEBUFFER,r),x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,n,0),{t:n,f:r,w:e,h:t}};function tn(){if(H){for(let e of[H.scene,...H.downs,...H.ups])x.deleteTexture(e.t),x.deleteFramebuffer(e.f);x.deleteRenderbuffer(H.color),x.deleteRenderbuffer(H.depth),x.deleteFramebuffer(H.f),H=null}}function nn(){x&&=(tn(),x.getExtension(`WEBGL_lose_context`)?.loseContext(),null)}function W(){if(!x||x.isContextLost())return!1;let t=e.getBoundingClientRect(),n=Math.min(devicePixelRatio||1,r.maxDpr??(t.width<600?1.5:2));if(H&&(t.width<2||t.height<2))return!1;let i=Math.min(Math.max(n,1.25),Math.sqrt(se/Math.max(1,t.width*t.height)))*k[L].s,a=Math.max(16,Math.round(t.width*i)),o=Math.max(10,Math.round(t.height*i));if(H&&a===R&&o===z)return!1;R=l.width=a,z=l.height=o,V.width=a,V.height=o,V.tier=L,tn();let s=Math.min(k[L].aa,nt?Math.max(0,...x.getInternalformatParameter(x.RENDERBUFFER,rt[0],x.SAMPLES)):x.getParameter(x.MAX_SAMPLES)),c=x.createFramebuffer(),u=x.createRenderbuffer(),d=x.createRenderbuffer();x.bindRenderbuffer(x.RENDERBUFFER,u),x.renderbufferStorageMultisample(x.RENDERBUFFER,s,rt[0],a,o),x.bindRenderbuffer(x.RENDERBUFFER,d),x.renderbufferStorageMultisample(x.RENDERBUFFER,s,x.DEPTH_COMPONENT24,a,o),x.bindFramebuffer(x.FRAMEBUFFER,c),x.framebufferRenderbuffer(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.RENDERBUFFER,u),x.framebufferRenderbuffer(x.FRAMEBUFFER,x.DEPTH_ATTACHMENT,x.RENDERBUFFER,d);let f=en(a,o),p=[],m=[];for(let e=1,t=a,n=o;e<=6&&(e===1||Math.min(t,n)>12);e++)t=Math.max(1,t>>1),n=Math.max(1,n>>1),p.push(en(t,n)),e>1&&m.unshift(en(p[e-2].w,p[e-2].h));return H={f:c,color:u,depth:d,scene:f,downs:p,ups:m,scale:i},!0}function rn(){let t=e.closest(`[data-theme]`);N=(r.theme??t?.dataset.theme??document.documentElement.dataset.theme??`dark`)===`light`,P=oe(e,N,it),x&&H&&!S&&G()}function an(e){let n=Math.sin(t*e)*.62,r=((e<.75?Math.min(e/.5,1.12):Math.max((e-1)/.5,-.12))*2-1)*1.62,i=[Math.cos(A),0,-Math.sin(A)],a=[-Math.sin(A),0,-Math.cos(A)],o=Math.sqrt(1-n*n),s=[0,1,2].map(e=>(a[e]*Math.cos(r)+i[e]*Math.sin(r))*o);return s[1]=n,s}let on=e=>{let t=o/Math.max(e[1],.075);return[-e[0]*t,-e[2]*t]};function sn(e){let r=e*2%1,i=an(r),a=i[1],o=[1,2,1,2,1].map((n,r)=>Math.exp(.8*Math.sin(t*(n*e+r*.37)))),l=o.reduce((e,t)=>e+t),u=o.map(e=>e/l*n),d=Array.from({length:s},(e,t)=>.5+.5*u[(t>>1)%n]),f=d.reduce((e,t)=>e+t),p=0,m=[0,...d.map(e=>p+=e/f)],h=m.reduce((e,t,n)=>e+(n<s?t-n/s:0),0)/s;return{sun:i,pow:u,gain:d,cum:m.map(e=>e-h),stamps:Array.from({length:c},(e,t)=>{let n=.055+t/5*.39,i=r-n;return[...on(an(n)),i>0&&r<.52?O(0,.012,i)*Math.exp(-i/.34):0]}),tip:on(i),day:O(-.12,.42,a),dusk:Math.exp(-(((a-.03)/.16)**2)),sunny:O(0,.2,a),low:O(.42,.92,Math.abs(r-.25)*4),early:r<.25||r>.75}}function cn(e,n,r){let i=O(.95,1.45,e),o=n*n*(3-2*n),s=D(D(.65,.565,i),.38,o),c=A+.05*Math.sin(t*r)+.26*o,l=D(.34,.287,i),u=l*e,d=Math.max(9.5,a/(u*D(.915,.515,i))),f=d*D(1,.8,o),p=[D(0,.43,i)+.05*o,D(-.36,-.055,i)-.1*o],m=[Math.sin(c)*Math.cos(s),Math.sin(s),Math.cos(c)*Math.cos(s)],h=[0,D(.12,.45,o),0],g=E(m,-1),_=[Math.cos(c),0,-Math.sin(c)],ee=b(_,g);return{eye:h.map((e,t)=>e+m[t]*f),fwd:g,right:_,up:ee,tx:u,ty:l,shift:p,wide:i,far:d}}function G(){if(!y||v||!x||x.isContextLost())return;H||W();let e=(w/16%1+1)%1,t=sn(e),n=cn(R/z,I,e),r=60.6/59.4,i=-ie(n.fwd,n.eye),a=[];for(let e=0;e<3;e++)a.push(n.right[e]/n.tx+n.fwd[e]*n.shift[0],n.up[e]/n.ty+n.fwd[e]*n.shift[1],n.fwd[e]*r,n.fwd[e]);a.push(-ie(n.right,n.eye)/n.tx+i*n.shift[0],-ie(n.up,n.eye)/n.ty+i*n.shift[1],i*r+-1.2121212121212122,i);let o=t.early?T(P.cW2,P.cW1,.55):P.cW2,c=E(N?T([1,.98,.94],o,t.low):T([.7,.9,1.2],E(o,1.3),t.low),t.sunny*(N?.62:2.6)),l=(r,i={})=>{let{p:o,u:s}=at[r];x.useProgram(o);let l={uRes:[R,z],uTan:[n.tx,n.ty],uShift:n.shift,uEye:n.eye,uRight:n.right,uUp:n.up,uFwd:n.fwd,uSun:t.sun,uSunCol:c,uPh:e,uDpr:H.scale,uInk:+!!N,uDay:t.day,uDusk:t.dusk,uSunny:t.sunny,uTip:t.tip,...P,...i};for(let e in l){let t=s[e];if(!t)continue;let n=l[e];typeof n==`number`?x.uniform1f(t,n):x[`uniform${n.length}fv`](t,n)}return s.uPow&&x.uniform1fv(s.uPow,t.pow),s.uCum&&x.uniform1fv(s.uCum,t.cum),s.uGain&&x.uniform1fv(s.uGain,t.gain),s.uStamp&&x.uniform3fv(s.uStamp,t.stamps.flat()),s.uVP&&x.uniformMatrix4fv(s.uVP,!1,a),s},u=()=>{x.bindVertexArray(st),x.drawArrays(x.TRIANGLES,0,3)},d=R/(2*n.tx*n.far)<200?4:5,f=s<<d;if(x.disable(x.CULL_FACE),x.disable(x.BLEND),x.disable(x.DEPTH_TEST),U){x.bindFramebuffer(x.FRAMEBUFFER,U.f),x.viewport(0,0,73,f);let e=l(`flowCache`);x.uniform1i(e.uSeg,ce),x.uniform1i(e.uLv,d),u()}x.bindFramebuffer(x.FRAMEBUFFER,H.f),x.viewport(0,0,R,z),l(`floor`),u(),x.enable(x.DEPTH_TEST),x.depthMask(!0),x.clear(x.DEPTH_BUFFER_BIT),l(`body`),x.bindVertexArray(ot),x.drawElements(x.TRIANGLES,ct,x.UNSIGNED_SHORT,0),x.depthMask(!1),x.enable(x.BLEND),x.blendFuncSeparate(x.ONE,x.ONE_MINUS_SRC_ALPHA,x.ZERO,x.ONE);let p=l(`flow`,{uW:N?1.25:1,uCached:+!!U});U&&U.tex.forEach((e,t)=>{x.activeTexture(x.TEXTURE0+t),x.bindTexture(x.TEXTURE_2D,e),x.uniform1i(t?p.uNext:p.uPath,t)}),x.uniform1i(p.uSeg,ce),x.uniform1i(p.uLv,d),x.bindVertexArray(st),x.drawArraysInstanced(x.TRIANGLE_STRIP,0,146,f),x.disable(x.BLEND),x.disable(x.DEPTH_TEST),x.bindFramebuffer(x.READ_FRAMEBUFFER,H.f),x.bindFramebuffer(x.DRAW_FRAMEBUFFER,H.scene.f),x.blitFramebuffer(0,0,R,z,0,0,R,z,x.COLOR_BUFFER_BIT,x.NEAREST),x.invalidateFramebuffer(x.READ_FRAMEBUFFER,[x.COLOR_ATTACHMENT0,x.DEPTH_ATTACHMENT]);let m=(e,t,n,r)=>{x.bindFramebuffer(x.FRAMEBUFFER,t?t.f:null),x.viewport(0,0,t?t.w:R,t?t.h:z);let i=l(e,n);Object.entries(r).forEach(([e,t],n)=>{x.activeTexture(x.TEXTURE0+n),x.bindTexture(x.TEXTURE_2D,t.t),x.uniform1i(i[e],n)}),u()},h=H.scene;H.downs.forEach((e,t)=>{m(`down`,e,{uStep:[1/e.w,1/e.h],uFirst:t||N?0:1},{uTex:h}),h=e});let g=H.downs[H.downs.length-1];H.ups.forEach((e,t)=>{let n=H.downs[H.downs.length-2-t];m(`up`,e,{uStep:[1/e.w,1/e.h],uLowPx:[1/g.w,1/g.h],uMix:.62},{uTex:n,uLow:g}),g=e}),m(`last`,null,{uGlow:.78-.26*t.day,uVeil:[.33,.42,1-n.wide,.62]},{uTex:H.scene,uBloom:g})}let K=0,q=0,J=0,Y=0,X=0,Z=0,ln=0,un=0,dn=!1,er=0,tr=r.quality!==void 0;function nr(e){S=requestAnimationFrame(nr);let t=e-C;if(t<11)return;let n=Math.min(t,50)/1e3;C=e,w+=n,I+=(F-I)*(1-Math.exp(-n*5)),Math.abs(F-I)<1e-4&&(I=F),G(),t>250||(K++,q+=t,K<40||(V.frame=q/K,V.fps=1e3/V.frame,K=0,q=0,tr||(X&&V.frame>X*.9?++Z>1&&(L=un,X=Z=0,tr=++ln>1,W()):(X=Z=0,J=V.frame>21?J+1:0,Y=V.frame<18?Y+1:0,J>=2&&L<k.length-1?(dn&&(er=L+1),dn=!1,X=V.frame,un=L,L=Math.min(L+2,k.length-1),J=0,W()):Y>=9&&L>er&&(dn=!0,L--,Y=0,W())))))}function Q(){!y||v||!x||S||j||!M||document.hidden||m()||(C=performance.now(),K=q=J=Y=X=Z=0,S=requestAnimationFrame(nr))}function $(){cancelAnimationFrame(S),S=0}let rr=(e,t,n)=>{e.addEventListener(t,n),B.push(()=>e.removeEventListener(t,n))};rr(l,`webglcontextlost`,e=>{e.preventDefault(),$(),setTimeout(de,60)});let ir=function(){let e={floor:[u,d],body:[f,p],flow:[g,_],down:[u,ee],up:[u,te],last:[u,ne]};return tt&&(e.flowCache=[u,h]),Object.entries(e).map(([e,t])=>[e,lt(...t)])}(),ar=x.getExtension(`KHR_parallel_shader_compile`);return x.flush(),(function t(){if(v||!x||x.isContextLost())return;if(ar&&ir.some(([,e])=>!x.getProgramParameter(e,ar.COMPLETION_STATUS_KHR))){setTimeout(t,12);return}try{dt(ir),rn(),W(),y=!0,G()}catch(e){console.warn(`scc-page：這台畫不了，改放靜態圖`,e),y=!1,nn(),queueMicrotask(de);return}rr(document,`visibilitychange`,()=>document.hidden?$():Q()),rr(i,`change`,()=>{m()?($(),G()):Q()});let n=new ResizeObserver(()=>{W()&&G()});n.observe(e),B.push(()=>n.disconnect());let r=new IntersectionObserver(e=>{(M=e[e.length-1].isIntersecting)?Q():$()});r.observe(e),B.push(()=>r.disconnect());let a=new MutationObserver(rn);for(let t=e;t;t=t.parentElement)(t===e||t===document.documentElement||t.hasAttribute(`data-theme`))&&a.observe(t,{attributes:!0,attributeFilter:[`data-theme`]});B.push(()=>a.disconnect()),l.style.opacity=`1`,le(!0),Q()})(),et}var M=2.8;export{e as LOOP,M as STILL_AT,j as mount};