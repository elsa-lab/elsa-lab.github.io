var e=14,t=Math.PI*2,n=5,r=.28,i=.3,a=2,o=2.8,s=.35,c=`#version 300 es
precision highp float;precision highp int;
uniform vec2 uRes,uTan;
uniform vec3 uCam,uEye,uRight,uFwd,uSun,uSunCol;
uniform float uPh,uDpr,uLineY,uShift,uInk,uDay,uDusk,uMir,uSurge,uOn,uPow[5];
uniform float uSunny;uniform vec3 cPaper,cA,cB,cC,cD,cW1,cW2,cStar,cHot,cCore,cGlow,cEnd,cMetal,cFloor,cCable;
const float LIMIT=2.,TAU=6.2831853;
float h1(float n){return fract(sin(n*127.1+3.7)*43758.5453);}
float hash(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float vn(vec2 p,float n){ // 沿 y 每 n 格重複一次，捲一圈才接得回來
  vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);float a=mod(i.y,n),b=mod(i.y+1.,n);
  return mix(mix(hash(vec2(i.x,a)),hash(vec2(i.x+1.,a)),f.x),mix(hash(vec2(i.x,b)),hash(vec2(i.x+1.,b)),f.x),f.y);
}
vec3 sky(vec3 d){
  float e=max(d.y,0.),g=exp(-e*7.);
  vec3 c=mix(mix(cA,cB,g),mix(cC,cD,g),uDay);
  float a=max(dot(normalize(d.xz+1e-5),normalize(uSun.xz)),0.),k=uDusk*pow(a,5.);
  float sun=uDay*pow(a,9.)*exp(-e*6.);c=mix(c+cD*sun*.42*(1.-uInk),cPaper,sun*.7*uInk);
  vec2 w=vec2(k*exp(-e*12.),k*a*a*exp(-e*26.));
  return uInk>.5?mix(mix(c,cW1,min(w.x*.8,1.)),cW2,min(w.y*.8,1.)):c*(1.-.3*w.x)+mix(cW1,cGlow,.38)*w.x*.17+(cW2*.62+cHot*.42)*w.y;
}
// 縮時裡的雲：拉得很長，從線的後面一直湧過來
float cloud(vec3 d){
  float y=max(d.y,.006);vec2 q=vec2(dot(d.xz,vec2(.868,-.497)),dot(d.xz,vec2(-.497,-.868)))/y;
  float z=q.y*.20+uPh*12.;
  float n=vn(vec2(q.x*.62+1.3*vn(vec2(q.x*.3,z*.5),6.),z),12.)*.5+vn(vec2(q.x*1.7+7.,z*2.),24.)*.3+vn(vec2(q.x*4.1+3.,z*3.),36.)*.2;
  return smoothstep(.44,.86,n)*smoothstep(.012,.05,d.y);
}
vec3 heaven(vec3 d,float n){ // n：這個方向的雲
  vec3 c=sky(d);float a=max(dot(normalize(d.xz+1e-5),normalize(uSun.xz)),0.);
  if(uInk>.5)return mix(c,mix(cPaper,cW2,uDusk*a*.8),n*(.75*uDay+.25*uDusk));
  return c*(1.-.35*n*(1.-uDay))+n*(cD*.55*uDay+(cW1*.20+cW2*.20+cHot*.20)*uDusk*(.12+pow(a,4.)));
}
// 陽光走到這一點之前，有沒有被機器擋住。離遮擋的東西愈遠，影子的邊愈軟
float block(vec3 o,vec3 d,vec3 c,vec3 h){
  vec3 m=1./d,n=m*(o-c),k=abs(m)*h,a=-n-k,b=-n+k;
  float tn=max(max(a.x,a.y),a.z),tf=min(min(b.x,b.y),b.z);
  if(tf<.01)return 0.;
  float w=.006+.035*tf;
  return smoothstep(-w,w,tf-max(tn,0.));
}
float shade(vec3 o,float self){
  if(uSun.y<=.004)return 0.;
  vec3 d=normalize(uSun);d+=step(abs(d),vec3(1e-4))*1e-4;
  if(block(o,d,vec3(0,.86,0),vec3(.56,.9,.52))<=0.)return 1.;            // 整座機器都沒擋到，下面就不用一塊一塊問
  float s=1.;
  for(int i=0;i<5;i++)if(float(i)!=self)s*=1.-block(o,d,vec3(0,.3+.28*float(i),0),vec3(.45,.1,.42));
  s*=1.-block(o,d,vec3(0,1.6,-.02),vec3(.43,.045,.36));
  for(int i=0;i<4;i++)s*=1.-block(o,d,vec3(i%2==0?-.5:.5,.88,i<2?-.45:.45),vec3(.024,.8,.024));
  return s;
}
`,l=`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`,u=c+`
out vec4 o;
// 長曝光的星：繞著畫面上方的一點轉，一個晝夜轉一圈
vec2 stars(vec2 s){
  vec2 q=s-vec2(.055,.17);float r=length(q),a=atan(q.y,q.x)/TAU,dr=.0068,k=floor(r/dr);
  float rc=(k+.5+(h1(k)-.5)*.55)*dr,px=2.*uTan.y/uRes.y,w=px*uDpr*(.35+.35*h1(k+9.));
  float l=1.-smoothstep(w-px*.6,w+px*.6,abs(r-rc)),n=1.+floor(h1(k+3.)*2.6);
  float f=fract(n*(a-2.*uPh)+h1(k+5.)),t=mix(.3,.75,h1(k+7.)),v=max(0.,(f-1.+t)/t);
  return vec2(l*v*v*step(.3,h1(k+11.))*mix(.25,1.,h1(k+13.)),h1(k+21.));
}
float rect(vec2 p,vec2 b){vec2 d=abs(p)-b;return length(max(d,0.))+min(max(d.x,d.y),0.);}
void main(){
  vec2 n=gl_FragCoord.xy/uRes*2.-1.,s=vec2(n.x*uTan.x,(n.y-uShift)*uTan.y);
  vec3 d=normalize(uFwd+uRight*s.x+vec3(0,s.y,0)),c;
  if(s.y>=0.){
    float cl=cloud(d);c=heaven(d,cl);
    vec2 st=stars(s);st.x*=pow(1.-uDay,3.)*smoothstep(0.,.05,s.y)*(1.-.75*cl);
    vec3 sc=mix(cStar,cW2,st.y*.55*(1.-uInk));
    c=mix(c+sc*st.x,mix(c,cStar,min(st.x*1.9,1.)),uInk);
  }else{
    float t=uCam.y/-d.y;vec3 p=uCam+d*t;
    float F=.03+.97*pow(1.-min(-d.y,1.),5.),sh=shade(p+vec3(0,.001,0),-1.);
    float q=rect(p.xz,vec2(.5,.45)),ao=mix(.12,1.,smoothstep(-.05,.75,q));
    float lamp=0.;
    for(int i=0;i<5;i++){float y=.17+.28*float(i),r2=dot(p.xz,p.xz)+y*y;lamp+=uPow[i]*y/pow(r2,1.5);}
    // 光從縫裡出來，被四根柱子與鰭片切成一道一道
    vec2 g=normalize(p.xz);float R=length(p.xz),A=atan(g.y,g.x),cut=1.;
    for(int i=0;i<4;i++){vec2 k=normalize(vec2(i%2==0?-.5:.5,i<2?-.45:.45));float x=abs(g.x*k.y-g.y*k.x);
      cut*=1.-.78*step(0.,dot(g,k))*(1.-smoothstep(.035,.035+.05*R,x))*exp(-R*.22);}
    float slit=.5+.5*sin(A*46.+sin(A*9.+TAU*uPh)*1.6),slot=.5+.5*sin(A*17.-TAU*2.*uPh);
    lamp*=cut*mix(1.,.62+.76*slit*mix(.6,1.,slot),smoothstep(.45,1.1,R)*exp(-R*.12)*(1.-smoothstep(.15,.5,fwidth(A)*46.)));
    vec3 hd=normalize(uSun+vec3(0,.12,0));float gl=pow(max(dot(reflect(d,vec3(0,1,0)),hd),0.),34.);
    vec3 up=mix(cA,cC,uDay);
    if(uInk>.5){
      c=mix(mix(cA,cC,mix(.1,1.,uDay)),cPaper,.12)*mix(vec3(1),mix(cStar,vec3(1),.25),(1.-ao)*.55);
      c=mix(c,mix(cGlow,cStar,.6),.36*(1.-sh)*uSunny);                               // 影子
      c=mix(c,cGlow,(1.-exp(-lamp*.16))*mix(.8,.3,uDay));              // 夜裡機器的光，在紙上是一汪墨
    }else c=cFloor*(up*1.1*ao+uSunCol*(.12+.7*max(uSun.y,0.))*sh+cGlow*lamp*.62);
    // 地上很淡的一圈圈，讓平面有遠近
    float fw=fwidth(R),rg=abs(fract(R*1.0+.5)-.5)/max(fw,1e-4);
    float ring=(1.-smoothstep(.4,1.4,rg))*exp(-R*.16)*smoothstep(1.2,2.2,R)*(1.-smoothstep(.2,.6,fw));
    vec3 rd=vec3(d.x,-d.y,d.z),m=heaven(rd,cloud(rd));
    c=mix(c,m,F*mix(.8,.9,uInk));
    c+=uSunCol*gl*sh*.10*(1.-uInk*.6);
    c=mix(c,mix(cStar*.22,cStar,uInk),ring*mix(.22,.13,uInk));
    c=mix(c,sky(vec3(d.x,0.,d.z)),1.-exp(-t*.018));
  }
  o=vec4(c,1);
}`,d=c+`
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec3 aL;layout(location=3)in vec2 aM;
uniform mat4 uVP;
out vec3 vP,vN,vL;flat out vec2 vM;
void main(){vP=aP;vN=aN;vL=aL;vM=aM;vec3 p=aP;if(uMir>.5)p.y=-p.y;gl_Position=uVP*vec4(p,1);}`,f=c+`
in vec3 vP,vN,vL;flat in vec2 vM;out vec4 o;
vec3 em=vec3(0);vec2 ink=vec2(0);
void glow(float g,float q){em+=mix(cGlow,cCore,q)*g;ink=vec2(max(ink.x,min(g*1.1,1.)),max(ink.y,q*min(g,1.)));}
float box(vec2 p,vec2 b,float f){vec2 d=b-abs(p);return smoothstep(-f,f,d.x)*smoothstep(-f,f,d.y);}
void main(){
  vec3 N=normalize(vN),V=normalize(uEye-vP),R=reflect(-V,N);
  int m=int(vM.x+.5),id=int(vM.y+.5);
  float fw=length(fwidth(vL))*.6,pw=uPow[min(id,4)];
  vec3 alb=cMetal;float met=.55,rough=.35;
  if(m==1){ // 節點
    alb=cMetal*.62;met=.35;
    if(N.z>.75){
      vec2 p=vL.xy;
      float rim=box(p,vec2(.43,.082),fw)-box(p,vec2(.422,.074),fw);
      alb*=mix(.55,1.,box(p,vec2(.422,.074),fw)*.55+.45);
      vec2 g=p-vec2(.07,0);float area=box(g,vec2(.27,.052),fw),hot=pow(pw,1.4);
      if(id==1||id==3){ // 風扇
        float i=clamp(floor(g.x/.125+.5),-1.,1.);vec2 e=g-vec2(i*.125,0);float R=length(e),A=atan(e.y,e.x)/TAU;
        float in_=1.-smoothstep(.0545-fw,.0545+fw,R),hub=1.-smoothstep(.013-fw,.013+fw,R);
        float bl=abs(fract(A*7.+R*16.-(uPh*84.+i*.3))-.5),blade=smoothstep(.10,.30,bl);
        float ringL=1.-smoothstep(.0022,.0022+fw*1.5,abs(R-.056));
        alb*=1.-in_*.8;glow(in_*(1.-hub)*mix(.16,.95,blade)*hot*(.45+R*14.)+ringL*(.25*min(pw*5.,1.)+.5*hot),uInk*.5*hot*blade);
        area=0.;
      }
      vec2 c=vec2(g.x/.03,g.y/.026);c.x+=.5*mod(floor(c.y),2.);vec2 f=(fract(c)-.5)*vec2(.03,.026);
      float hole=1.-smoothstep(.0085-fw,.0085+fw,length(f));
      float wave=.55+.45*sin(TAU*(uPh*7.+float(id)*.23)-g.x*16.);
      alb*=1.-area*hole*.8;glow(area*hole*hot*(.30+1.2*wave*wave),0.);
      vec2 q=(p-vec2(-.335,0))/vec2(.034,.034),ci=floor(q+.5);vec2 qf=(q-ci)*.034;
      float on=step(abs(ci.x),1.)*step(abs(ci.y),1.),bl=step(.32,h1(ci.x*3.+ci.y*17.+float(id)*31.+floor(uPh*56.+h1(ci.x+ci.y*5.+float(id))*56.)*7.));
      glow(on*box(qf,vec2(.0085),fw)*(.25+2.2*bl)*mix(1.,.45,uInk)*min(pw*5.,1.),.5);glow(rim*.05,0.);
    }else if(abs(N.x)>.75){float s=abs(fract(vL.z/.052)-.5)*.052;float a=box(vL.zy,vec2(.33,.05),fw);
      float v=a*(1.-smoothstep(.009-fw,.009+fw,s));alb*=1.-.75*v;glow(v*pw*.34,0.);}
  }else if(m==2){ // 節點之間漏出來的光
    float u=abs(N.x)>.5?vL.z:vL.x,y=vL.y/.034,b=abs(fract(u/.0365)-.5);
    float fin=smoothstep(.03,.03+fw/.0365+.05,b),core=exp(-y*y*1.5),run=.72+.28*sin(TAU*(uPh*9.+float(id)*.31)+u*9.);
    float q=clamp(pw*.55*core*run-.12,0.,1.);
    glow((.12*min(pw*5.,1.)+pw*pw*.60)*mix(.18,1.8,core)*run*mix(.42,1.,fin),q*q*.9);
    if(uInk>.5){alb=cMetal*.55*fin;ink=vec2(clamp((.25+.62*pw)*mix(.55,1.1,core)*run*min(pw*5.,1.),0.,1.)*mix(.82,1.,fin),clamp(pw*.75*core*run-.35,0.,1.));}else alb=vec3(0);met=0.;
  }else if(m==3){ // 交換器
    alb=cMetal*.7;
    if(N.z>.7){vec2 p=vec2(vL.x/.05,vL.y);float i=floor(p.x);vec2 f=vec2((fract(p.x)-.5)*.05,p.y+.004);
      float bl=.35+.65*step(.4,h1(i+floor(uPh*42.+h1(i)*42.)*3.));
      float a=step(abs(vL.x),.35);alb*=1.-.6*a*box(f,vec2(.018,.014),fw);glow(a*box(f-vec2(0,.019),vec2(.007,.004),fw)*3.*bl*smoothstep(.1,.2,uOn),0.);}
  }else if(m==4){alb=id==0?cCable:id==1?mix(cCable,cCore,.55):cMetal*.5;met=0.;rough=.5;
    if(id==2){float f=fract(vL.x*4.+uPh*28.);float e=vL.x-.62*(1.-uOn/.16);
    glow((pow(1.-f,6.)*smoothstep(0.,.16,f)*mix(1.1,.9,uInk)*smoothstep(-.02,.06,e+uOn*.1)+5.*exp(-abs(e)*(e<0.?45.:9.))*step(uOn,.2)*smoothstep(0.,.02,uOn))*max(N.y,0.),0.);}} // 電從外面進來，就這一條
  else if(m==5){alb=cMetal*.16;met=0.;rough=.7;}
  vec3 up=mix(cA,cC,uDay)*1.25,dn=cFloor*(up*.5+cGlow*.16);
  float ndl=max(dot(N,uSun),0.),sh=ndl>0.?shade(vP+N*.004,m==1?float(id):-1.):0.;
  // 倒角與線都很細：法線在一個畫素裡就轉過一大截，反光會變成一排忽亮忽暗的點。轉得越多，就收得越弱、越寬
  vec3 nx=dFdx(N),ny=dFdy(N);float spin=min(dot(nx,nx)+dot(ny,ny),1.);
  float fr=pow(1.-max(dot(N,V),0.),5.)*(m==4?1.:1.-.92*spin),F=mix(.05,.75,met)+(1.-mix(.05,.75,met))*fr;
  // 上下兩片之間照得到的光
  float gapY=(vP.y-.16)/.28,near=exp(-abs(fract(gapY+.5)-.5)*9.);
  vec3 lamp=cGlow*near*(m==0||m==4?.5:.0)*(uPow[clamp(int(gapY+.5),0,4)]);
  // 線的光從正上方落在頂面
  float lift=smoothstep(.6,2.,vP.y)*max(N.y,0.)*(1.-uInk)*mix(.25,1.,smoothstep(.5,.9,uOn));lamp*=1.-uInk;
  vec3 dif=alb*(mix(dn,up,.5+.5*N.y)+uSunCol*ndl*sh+lamp+cHot*lift*.16+cGlow*lift*.6);
  vec3 env=R.y>0.?sky(R)+cHot*exp(-R.y*30.)*.34:mix(sky(vec3(R.x,0.,R.z)),cFloor*up+cGlow*.05,smoothstep(0.,.25,-R.y));
  float e0=mix(120.,24.,rough),e1=m==4?1./(1./e0+spin*.5):e0;
  vec3 H=normalize(uSun+V);float sp=pow(max(dot(N,H),0.),e1)*mix(3.,.8,rough)*e1/e0;
  vec3 c=dif*(1.-met*.6)+env*F*mix(vec3(1),alb*2.2,met)*(1.-rough*.5)+uSunCol*sp*sh*F*2.;
  c=uInk>.5?mix(c,mix(cGlow,cCore,ink.y),ink.x):c+em;
  float k=uMir>.5?.42*exp(-vP.y*1.05):1.;
  o=vec4(c*k,k);
}`,p=c+`
uniform mat4 uVP;uniform int uSeg;uniform float uCount,uW;
out vec4 vC;out float vX;
float id,h2,h3,h4,h5,node,R0,HH,RR,PHI,SIDE;
vec3 path(float u){
  float lam=u*log(RR/R0),r=R0*exp(lam),h=HH*exp(-2.*lam);
  float w=sin(TAU*(2.*uPh+h4)+lam*2.2)*.07+sin(TAU*(5.*uPh+h2)-lam*3.1)*.022;
  float p=PHI+w*smoothstep(.02,.4,u)*SIDE;
  h*=1.+(.15*sin(TAU*(3.*uPh+h3)+lam*3.4)+.06*sin(TAU*(7.*uPh+h5)-lam*4.6))*smoothstep(0.,.25,u)-.30*uSurge*smoothstep(.1,.5,u);
  return vec3(sin(p)*r,LIMIT-max(h,.0)-.003,cos(p)*r);
}
void main(){
  id=float(gl_InstanceID);h2=h1(id+.5);h3=h1(id+17.);h4=h1(id+41.);h5=h1(id+77.);
  float u=float(gl_VertexID>>1)/float(uSeg),sd=float(gl_VertexID&1)*2.-1.;
  node=floor(h2*7.99);PHI=TAU*(id*.6180339+h3*.02);
  vec2 dir=vec2(sin(PHI),cos(PHI)),a=abs(dir);
  R0=min(.46/max(a.x,.001),.43/max(a.y,.001))*.97;                 // 從機器外緣那一圈縫出發
  if(node>4.5){node=5.;R0*=mix(.12,.9,sqrt(h5));}                     // 三成多從頂上直直衝
  HH=LIMIT-(node>4.5?1.7:.16+.28*node);
  float toward=max(dot(dir,normalize(uCam.xz)),0.);SIDE=abs(dot(dir,uRight.xz));
  RR=mix(2.6,11.,h3*h3)*(1.-.62*toward)*mix(.28,1.,smoothstep(.05,.6,SIDE));
  vec3 P=path(u),Q=path(u+.006);
  if(uMir>.5){P.y=-P.y;Q.y=-Q.y;}
  vec4 A=uVP*vec4(P,1),B=uVP*vec4(Q,1);
  vec2 sa=A.xy/A.w*uRes,sb=B.xy/B.w*uRes,T=sb-sa;float L=length(T);T=L>1e-4?T/L:vec2(1,0);
  float px=uW*uDpr*(.8+.7*h5);
  A.xy+=vec2(-T.y,T.x)*sd*(px+1.)/uRes*2.*A.w*.5;
  A.z-=.0006*A.w;
  gl_Position=A;vX=sd*(px+1.)*.5;
  float k=1.+floor(h4*2.),sp=5.+floor(h5*5.),f=fract(u*k-uPh*sp+h2*7.);
  float pulse=pow(f,5.)*smoothstep(1.,.95,f);
  float pw=node>4.5?1.:uPow[int(node)];
  float hug=1.-exp(-(LIMIT-abs(P.y))*7.);                          // 愈貼近線愈小
  // 開機那一次：每一絲從機器往外長，最前端最亮，長到線底下就只能往兩邊去
  float gone=clamp((uOn-.2-.05*node)/.5,0.,1.);gone=(1.-(1.-gone)*(1.-gone))*1.06;
  float head=1.9*exp(-abs(gone-u)*24.)*(1.-smoothstep(.93,1.,uOn));
  float b=(.09+1.25*pulse+head)*smoothstep(0.,.06,gone-u)*pw*smoothstep(0.,.05,u)*pow(1.-u,1.3)*mix(.26,1.,hug)*(1.-.38*uDay*(1.-uInk))*mix(1.,.10,toward*smoothstep(1.7,.6,length(P.xz)));
  b*=1.+uSurge*1.5*(1.-hug);
  vec3 c=mix(cEnd,cGlow,smoothstep(.02,.55,hug));c=mix(c,cCore,clamp(pulse*.8,0.,1.)*(1.-.6*uInk)*mix(.35,1.,hug));
  vC=vec4(c,b*mix(1.,.16*exp(-abs(P.y)*.9),uMir));
}`,m=c+`
in vec4 vC;in float vX;uniform float uW;out vec4 o;
void main(){
  if(uMir<.5&&gl_FragCoord.y>uLineY)discard;
  float w=uW*uDpr*.5,a=1.-smoothstep(max(w-.6,0.),w+.6,abs(vX));
  float k=vC.a*a;
  o=uInk>.5?vec4(vC.rgb,1)*clamp(k*1.9,0.,1.):vec4(vC.rgb*k*1.25,0.);
}`,ee=c+`
out vec4 o;
void main(){
  float x=(gl_FragCoord.x/uRes.x*2.-1.)*uTan.x;
  float push=exp(-x*x*90.)*(.55+.9*uSurge)+exp(-x*x*14.)*(.22+.25*uSurge);
  float hit=smoothstep(abs(x),abs(x)+.12,(uTan.x+.12)*smoothstep(.34,.88,uOn)); // 光頂到了，線才從正上方往兩邊亮起來
  vec3 c=uInk>.5?mix(mix(cHot,cPaper,.28),cHot,hit):cHot*(mix(.75,1.55,hit)+2.6*push*hit)+cCore*push*push*.42*hit;
  o=vec4(c,1);
}`,h=`#version 300 es
precision highp float;uniform sampler2D uTex;uniform vec2 uStep;uniform float uFirst;out vec4 o;
vec3 t(vec2 u){vec3 c=texture(uTex,u).rgb;return uFirst>.5?c/(1.+max(c.r,max(c.g,c.b))*.25):c;}
void main(){vec2 u=gl_FragCoord.xy*uStep,s=uStep*.5;
o=vec4((t(u)*4.+t(u+vec2(-s.x,-s.y))+t(u+vec2(s.x,-s.y))+t(u+vec2(-s.x,s.y))+t(u+s))/8.,1);}`,g=`#version 300 es
precision highp float;uniform sampler2D uTex,uLow;uniform vec2 uStep,uLowPx;uniform float uMix;out vec4 o;
void main(){vec2 u=gl_FragCoord.xy*uStep,s=uLowPx;
vec3 b=texture(uLow,u).rgb*4.+(texture(uLow,u+vec2(s.x,0)).rgb+texture(uLow,u-vec2(s.x,0)).rgb+texture(uLow,u+vec2(0,s.y)).rgb+texture(uLow,u-vec2(0,s.y)).rgb)*2.
+texture(uLow,u+s).rgb+texture(uLow,u-s).rgb+texture(uLow,u+vec2(s.x,-s.y)).rgb+texture(uLow,u+vec2(-s.x,s.y)).rgb;
o=vec4(mix(texture(uTex,u).rgb,b/16.,uMix),1);}`,_=c+`
uniform sampler2D uTex,uBloom;uniform float uGlow;out vec4 o;
float grain(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){
  vec2 u=gl_FragCoord.xy/uRes;vec3 c=texture(uTex,u).rgb,b=texture(uBloom,u).rgb;
  float above=smoothstep(uLineY-.5,uLineY+uDpr*1.5,gl_FragCoord.y);
  if(uInk<.5){
    c+=b*uGlow*mix(1.,.13,above);                                    // 光暈也被線擋住
    vec2 v=u-.5;c*=1.-dot(v,v)*.55;
    c=1.-exp(-c*1.25);
  }else c=mix(c,min(c,b),.38*(1.-above))*(1.-dot(u-.5,u-.5)*.10);                              // 墨往紙裡暈一點，一樣不過線
  c=mix(c*12.92,1.055*pow(max(c,vec3(0)),vec3(1./2.4))-.055,step(.0031308,c));
  o=vec4(c+(grain(gl_FragCoord.xy)-.5)/160.,1);
}`,v=11;function y(){let e=[],a=[],o=(t,n,r,i,o,s,c,l,u=0)=>{let d=e.length/v,f=[i,o,s],p=(e,t)=>d+e*8+t;for(let i=0;i<3;i++)for(let a=0;a<8;a++){let o=[a&1?1:-1,a&2?1:-1,a&4?1:-1],s=o.map((e,t)=>e*(f[t]-(t===i?0:c))),d=[0,0,0];d[i]=o[i],e.push(t+s[0],n+s[1],r+s[2],...d,...s,l,u)}for(let e=0;e<3;e++){let t=1<<(e+1)%3,n=1<<(e+2)%3,r=1<<e;for(let i of[0,r])a.push(p(e,i),p(e,i|t),p(e,i|t|n),p(e,i),p(e,i|t|n),p(e,i|n));for(let i of[0,t,n,t|n]){let t=(e+1)%3,n=(e+2)%3;a.push(p(t,i),p(t,i|r),p(n,i|r),p(t,i),p(n,i|r),p(n,i))}}for(let e=0;e<8;e++)a.push(p(0,e),p(1,e),p(2,e))},s=(n,r,i,o=7)=>{let s=e.length/v;n.forEach((a,s)=>{let c=n[Math.max(0,s-1)],l=S(b(n[Math.min(n.length-1,s+1)],c)),u=S(x(Math.abs(l[1])>.92?[1,0,0]:[0,1,0],l)),d=x(l,u);for(let c=0;c<o;c++){let l=Math.cos(t*c/o),f=Math.sin(t*c/o),p=[0,1,2].map(e=>u[e]*l+d[e]*f);e.push(...a.map((e,t)=>e+p[t]*r),...p,s/(n.length-1),c/o,0,4,i)}});for(let e=0;e<n.length-1;e++)for(let t=0;t<o;t++){let n=s+e*o+t,r=s+e*o+(t+1)%o;a.push(n,r,r+o,n,r+o,n+o)}},c=(e,t,n,r,i=20)=>Array.from({length:i+1},(a,o)=>{let s=o/i,c=1-s;return e.map((i,a)=>c*c*c*e[a]+3*c*c*s*t[a]+3*c*s*s*n[a]+s*s*s*r[a])});for(let e=0;e<n;e++){let t=i+r*e,n=[0,.028,-.012,.02,.006][e];o(0,t,n,.45,.1,.42,.012,1,e),o(0,t-r/2,-.01,.4,.034,.36,.002,2,e);for(let e of[-1,1]){o(e*.405,t,n+.455,.011,.055,.011,.004,0);for(let r of[-1,1])o(e*.405,t+r*.047,n+.438,.009,.008,.02,.002,0)}}for(let e of[-.5,.5])for(let t of[-.45,.45])o(e,.88,t,.024,.8,.024,.006,0),o(e,.045,t,.02,.045,.045,.014,5);for(let e of[.115,1.665]){for(let t of[-.45,.45])o(0,e,t,.476,.02,.02,.005,0);for(let t of[-.5,.5])o(t,e,0,.02,.02,.426,.005,0)}o(0,.108,0,.44,.012,.41,.004,5),o(0,1.6,-.02,.43,.045,.36,.008,3);for(let e=0;e<n;e++){let t=i+r*e,n=.04+e*.062,a=.1+.05*(e*7%5)/4;s(c([n,1.592,.33],[n+.03,1.57,.62+a],[.53+.04*e,t+.3,.66+.05*(4-e)],[.375,t+.045,.42]),.0125,e%2)}return s([...c([-.4,.3,-.44],[-.52,.02,-.62],[-.95,.024,-.35],[-1.6,.024,-.55],22),...c([-1.6,.024,-.55],[-3.2,.024,-1.04],[-5.2,.024,.7],[-12,.024,-.6],30).slice(1)],.024,2),{v:new Float32Array(e),idx:new Uint16Array(a)}}var b=(e,t)=>e.map((e,n)=>e-t[n]),x=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],S=e=>{let t=Math.hypot(...e)||1;return e.map(e=>e/t)},C={dark:{zenith:`#05080F`,horizon:`#0D3355`,halo:`#3E86D8`,d4:`#C98F7C`,d5:`#FFD9A8`,trail:`#BFE0FF`,core:`#FFFFFF`,hot:`#E0664C`,tone:`#8FB4FF`},light:{zenith:`#F1F4F8`,horizon:`#C9D8E8`,halo:`#8FB2DC`,d4:`#F0C7B4`,d5:`#FBE7CC`,trail:`#3E5F86`,core:`#0D1524`,hot:`#E0664C`,tone:`#2F53A0`}},w={zenith:`--sky-zenith`,horizon:`--sky-horizon`,halo:`--sky-halo`,d4:`--dawn-4`,d5:`--dawn-5`,trail:`--c-trail`,core:`--c-core`,hot:`--elsa-hot`,tone:`--topic-hpc`},T=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,E=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),te=(e,t)=>e.map(e=>e*t),D=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},ne=(e,t)=>D(.12+.06*e,.2+.06*e,t)*(1+1.1*(1-D(.2+.06*e,.5+.08*e,t)));function re(e,t,n){let r=getComputedStyle(e),i=t?C.light:C.dark,a={};for(let e in w){n.fillStyle=i[e];let t=r.getPropertyValue(w[e]).trim();t&&(n.fillStyle=t);let o=/^#([0-9a-f]{6})$/i.exec(n.fillStyle),s=parseInt(o?o[1]:i[e].slice(1),16);a[e]=[s>>16,s>>8&255,s&255].map(e=>T(e/255))}let o=[1,1,1];return t?{cPaper:E(a.zenith,o,.5),cA:E(a.zenith,a.horizon,.55),cB:E(a.zenith,a.horizon,.12),cC:E(a.horizon,a.halo,.6),cD:E(a.horizon,a.zenith,.25),cW1:a.d4,cW2:a.d5,cStar:E(a.trail,a.core,.2),cHot:a.hot,cCore:E(a.tone,a.core,.6),cGlow:E(a.tone,a.halo,.1),cEnd:E(a.tone,a.hot,.35),cMetal:E(a.horizon,a.trail,.42),cFloor:E(a.zenith,o,.1),cCable:a.tone}:{cPaper:a.zenith,cA:a.zenith,cB:E(a.zenith,a.horizon,.62),cC:E(a.zenith,a.horizon,.55),cD:E(a.horizon,a.halo,.2),cW1:a.d4,cW2:a.d5,cStar:a.trail,cHot:a.hot,cCore:a.core,cGlow:E(a.halo,a.tone,.55),cEnd:E(a.tone,a.hot,.55),cMetal:E(a.horizon,o,.2),cFloor:E(a.horizon,o,.04),cCable:E(a.halo,a.tone,.5)}}var O=[{s:1,n:1,aa:4},{s:.8,n:.8,aa:4},{s:.66,n:.6,aa:2},{s:.5,n:.45,aa:0}],k=.52,ie=88;function A(e,r={}){let i=matchMedia(`(prefers-reduced-motion: reduce)`),c=document.createElement(`canvas`);c.setAttribute(`aria-hidden`,`true`),c.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .9s cubic-bezier(.16,1,.3,1)`,(r.reducedMotion??i.matches)&&(c.style.transition=`none`);let v=()=>r.still||(r.reducedMotion??i.matches),b=r.enter===`progress`,x=(r.enter??`auto`)===`auto`&&!v(),S=+!b,C=!1,w=!1,T=-1,A=!1,j=!1,M=null,N=0,ae=0,oe=r.time??3.62,P=!1,se=!0,F=!1,ce=null,I=r.quality??0,L=0,R=0,le,ue=new Promise(e=>{le=e}),z=[],de=()=>{A||(et.dispose(),e.dispatchEvent(new Event(`fx:gone`)))},B={fps:0,frame:0,tier:I,width:0,height:0},et={ready:ue,pause(){P=!0,$(),x&&S<1&&(S=1,w=!1,U())},resume(){P=!1,C&&(T<s?(S=0,U()):(C=!1,S=1)),Q()},setProgress(e){b&&(S=Math.min(1,Math.max(0,e)),N||U())},seek(e){oe=e,U()},setTheme(e){r.theme=e??void 0,nn()},stats:()=>({...B}),dispose(){if(!A){$(),A=!0;for(let e of z)e();tn(),c.remove(),le(!1)}}};try{M=c.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`})}catch{M=null}if(!M)return queueMicrotask(de),et;getComputedStyle(e).position===`static`&&(e.style.position=`relative`),e.append(c);let tt=M.getExtension(`EXT_color_buffer_float`)||M.getExtension(`EXT_color_buffer_half_float`),nt=tt?[M.RGBA16F,M.HALF_FLOAT]:[M.RGBA8,M.UNSIGNED_BYTE],rt=Object.assign(document.createElement(`canvas`),{width:1,height:1}).getContext(`2d`),it={},at=null,ot=null,V=null,st=0;function ct(e,t){let n=M.createProgram();for(let[r,i]of[[M.VERTEX_SHADER,e],[M.FRAGMENT_SHADER,t]]){let e=M.createShader(r);M.shaderSource(e,i),M.compileShader(e),M.attachShader(n,e),n[r]=e}return M.linkProgram(n),n}function lt(e){if(M.getProgramParameter(e,M.LINK_STATUS)){let t={};for(let n=M.getProgramParameter(e,M.ACTIVE_UNIFORMS)-1;n>=0;n--){let{name:r}=M.getActiveUniform(e,n);t[r.replace(`[0]`,``)]=M.getUniformLocation(e,r)}return{p:e,u:t}}throw Error([M.getProgramInfoLog(e),M.getShaderInfoLog(e[M.VERTEX_SHADER]),M.getShaderInfoLog(e[M.FRAGMENT_SHADER])].filter(Boolean).join(`
`))}function ut(e){for(let[t,n]of e)it[t]=lt(n);let{v:t,idx:n}=y();at=M.createVertexArray(),M.bindVertexArray(at),st=n.length,M.bindBuffer(M.ARRAY_BUFFER,M.createBuffer()),M.bufferData(M.ARRAY_BUFFER,t,M.STATIC_DRAW),M.bindBuffer(M.ELEMENT_ARRAY_BUFFER,M.createBuffer()),M.bufferData(M.ELEMENT_ARRAY_BUFFER,n,M.STATIC_DRAW),[[0,3,0],[1,3,3],[2,3,6],[3,2,9]].forEach(([e,t,n])=>{M.enableVertexAttribArray(e),M.vertexAttribPointer(e,t,M.FLOAT,!1,44,n*4)}),ot=M.createVertexArray(),M.bindVertexArray(null)}let dt=(e,t)=>{let n=M.createTexture();M.bindTexture(M.TEXTURE_2D,n),M.texStorage2D(M.TEXTURE_2D,1,nt[0],e,t);for(let[e,t]of[[M.TEXTURE_MIN_FILTER,M.LINEAR],[M.TEXTURE_MAG_FILTER,M.LINEAR],[M.TEXTURE_WRAP_S,M.CLAMP_TO_EDGE],[M.TEXTURE_WRAP_T,M.CLAMP_TO_EDGE]])M.texParameteri(M.TEXTURE_2D,e,t);let r=M.createFramebuffer();return M.bindFramebuffer(M.FRAMEBUFFER,r),M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,n,0),{t:n,f:r,w:e,h:t}};function en(){if(V){for(let e of[V.scene,...V.downs,...V.ups])M.deleteTexture(e.t),M.deleteFramebuffer(e.f);M.deleteRenderbuffer(V.color),M.deleteRenderbuffer(V.depth),M.deleteFramebuffer(V.f),V=null}}function tn(){M&&=(en(),M.getExtension(`WEBGL_lose_context`)?.loseContext(),null)}function H(){if(!M||M.isContextLost())return!1;let t=e.getBoundingClientRect(),n=Math.min(devicePixelRatio||1,r.maxDpr??2);if(V&&(t.width<2||t.height<2))return!1;let i=Math.max(n,1.5)*O[I].s,a=Math.max(16,Math.round(t.width*i)),o=Math.max(10,Math.round(t.height*i));if(V&&a===L&&o===R)return!1;L=c.width=a,R=c.height=o,B.width=a,B.height=o,B.tier=I,en();let s=Math.min(O[I].aa,tt?Math.max(0,...M.getInternalformatParameter(M.RENDERBUFFER,nt[0],M.SAMPLES)):M.getParameter(M.MAX_SAMPLES)),l=M.createFramebuffer(),u=M.createRenderbuffer(),d=M.createRenderbuffer();M.bindRenderbuffer(M.RENDERBUFFER,u),M.renderbufferStorageMultisample(M.RENDERBUFFER,s,nt[0],a,o),M.bindRenderbuffer(M.RENDERBUFFER,d),M.renderbufferStorageMultisample(M.RENDERBUFFER,s,M.DEPTH_COMPONENT24,a,o),M.bindFramebuffer(M.FRAMEBUFFER,l),M.framebufferRenderbuffer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.RENDERBUFFER,u),M.framebufferRenderbuffer(M.FRAMEBUFFER,M.DEPTH_ATTACHMENT,M.RENDERBUFFER,d);let f=dt(a,o),p=[],m=[];for(let e=1,t=a,n=o;e<=6&&(e===1||Math.min(t,n)>12);e++)t=Math.max(1,t>>1),n=Math.max(1,n>>1),p.push(dt(t,n)),e>1&&m.unshift(dt(p[e-2].w,p[e-2].h));return V={f:l,color:u,depth:d,scene:f,downs:p,ups:m,scale:i},!0}function nn(){let t=e.closest(`[data-theme]`);F=(r.theme??t?.dataset.theme??document.documentElement.dataset.theme??`dark`)===`light`,ce=re(e,F,rt),M&&V&&!N&&U()}function rn(e){let r=e*2%1,i=Math.sin(t*r)*.62,a=((r<.75?Math.min(r/.5,1.12):Math.max((r-1)/.5,-.12))*2-1)*.72,o=k+.1*Math.sin(t*e),s=[Math.cos(o),0,-Math.sin(o)],c=[-Math.sin(o),0,-Math.cos(o)],l=[Math.cos(k),0,-Math.sin(k)],u=[-Math.sin(k),0,-Math.cos(k)],d=Math.sqrt(1-i*i),f=[0,1,2].map(e=>(u[e]*Math.cos(a)+l[e]*Math.sin(a))*d);f[1]=i;let p=[3,5,4,7,6].map((n,r)=>Math.exp(.95*Math.sin(t*(n*e+r*.37)))),m=p.reduce((e,t)=>e+t);return{ph:e,sun:f,right:s,fwd:c,day:D(-.12,.42,i),dusk:Math.exp(-(((i-.03)/.15)**2)),sunny:D(0,.2,i),low:1-D(.02,.4,i),pow:p.map((e,t)=>e/m*n*ne(t,S)),surge:Math.max((.5+.5*Math.cos(t*(e*6+.1)))**5,D(.5,.68,S)*(1-D(.72,1,S)))}}function U(){if(!j||A||!M||M.isContextLost())return;V||H();let e=rn((oe/14%1+1)%1),t=L/R,n=7.4,r=Math.tan(.262)*Math.max(1,1.5/t),i=r*t,o=Math.round(R*.655),s=o/R*2-1,c=[-e.fwd[0]*n,a,-e.fwd[2]*n],l=Math.max(1,Math.round(V.scale*1.7)),{right:u,fwd:d}=e,f=e=>-(e[0]*c[0]+e[1]*c[1]+e[2]*c[2]),p=f(d),m=[];for(let e=0;e<3;e++)m.push(u[e]/i,(e===1?1/r:0)+d[e]*s,d[e]*1.0202020202020203,d[e]);m.push(f(u)/i,-c[1]/r+p*s,p*1.0202020202020203+-1.2121212121212122,p);let ee=te(E([1,.98,.94],ce.cW2,e.low),e.sunny*(F?.62:2.6)),h=(t,n={})=>{let{p:a,u:l}=it[t];M.useProgram(a);let f={uRes:[L,R],uTan:[i,r],uCam:c,uEye:c,uRight:u,uFwd:d,uSun:e.sun,uSunCol:ee,uPh:e.ph,uDpr:V.scale,uLineY:o,uShift:s,uInk:+!!F,uDay:e.day,uDusk:e.dusk,uMir:0,uSurge:e.surge,uOn:S,uSunny:e.sunny,...ce,...n};for(let e in f){let t=l[e];if(!t)continue;let n=f[e];typeof n==`number`?M.uniform1f(t,n):n.length===2?M.uniform2fv(t,n):M.uniform3fv(t,n)}return l.uPow&&M.uniform1fv(l.uPow,e.pow),l.uVP&&M.uniformMatrix4fv(l.uVP,!1,m),l},g=()=>{M.bindVertexArray(ot),M.drawArrays(M.TRIANGLES,0,3)},_=e=>{h(`body`,{uMir:e,uEye:e?[c[0],-c[1],c[2]]:c}),M.bindVertexArray(at),M.drawElements(M.TRIANGLES,st,M.UNSIGNED_SHORT,0)},v=e=>{let t=Math.round((L/V.scale<520?190:340)*O[I].n),n=h(`flow`,{uMir:e,uCount:t,uW:F?1.15:1.05});M.uniform1i(n.uSeg,ie),M.bindVertexArray(ot),M.drawArraysInstanced(M.TRIANGLE_STRIP,0,178,t)};M.bindFramebuffer(M.FRAMEBUFFER,V.f),M.viewport(0,0,L,R),M.disable(M.CULL_FACE),M.disable(M.BLEND),M.disable(M.DEPTH_TEST),h(`back`),g(),M.enable(M.DEPTH_TEST),M.depthMask(!0),M.clear(M.DEPTH_BUFFER_BIT),M.enable(M.BLEND),M.blendFunc(M.ONE,M.ONE_MINUS_SRC_ALPHA),M.colorMask(!1,!1,!1,!1),_(1),M.colorMask(!0,!0,!0,!0),M.depthFunc(M.LEQUAL),_(1),M.depthFunc(M.LESS),M.depthMask(!1),F||v(1),M.depthMask(!0),M.clear(M.DEPTH_BUFFER_BIT),M.disable(M.BLEND),_(0),M.depthMask(!1),M.enable(M.BLEND),v(0),M.disable(M.BLEND),M.disable(M.DEPTH_TEST),M.enable(M.SCISSOR_TEST),M.scissor(0,o,L,l),h(`line`),g(),M.disable(M.SCISSOR_TEST),M.bindFramebuffer(M.READ_FRAMEBUFFER,V.f),M.bindFramebuffer(M.DRAW_FRAMEBUFFER,V.scene.f),M.blitFramebuffer(0,0,L,R,0,0,L,R,M.COLOR_BUFFER_BIT,M.NEAREST),M.invalidateFramebuffer(M.READ_FRAMEBUFFER,[M.COLOR_ATTACHMENT0,M.DEPTH_ATTACHMENT]);let y=(e,t,n,r)=>{M.bindFramebuffer(M.FRAMEBUFFER,t?t.f:null),M.viewport(0,0,t?t.w:L,t?t.h:R);let i=h(e,n);Object.entries(r).forEach(([e,t],n)=>{M.activeTexture(M.TEXTURE0+n),M.bindTexture(M.TEXTURE_2D,t.t),M.uniform1i(i[e],n)}),g()},b=V.scene;V.downs.forEach((e,t)=>{y(`down`,e,{uStep:[1/e.w,1/e.h],uFirst:+!t},{uTex:b}),b=e});let x=V.downs[V.downs.length-1];V.ups.forEach((e,t)=>{let n=V.downs[V.downs.length-2-t];y(`up`,e,{uStep:[1/e.w,1/e.h],uLowPx:[1/x.w,1/x.h],uMix:.62},{uTex:n,uLow:x}),x=e}),y(`last`,null,{uGlow:.78-.26*e.day},{uTex:V.scene,uBloom:x})}let W=0,G=0,K=0,q=0,J=0,Y=0,an=0,X=!1,on=9,Z=0,sn=4,cn=r.quality!==void 0;function ln(e){N=requestAnimationFrame(ln);let t=e-ae;if(t<11)return;let n=Math.min(t,50)/1e3;ae=e,oe+=n,w&&=(S=Math.min(1,S+n/o))<1,U(),t>250||(W++,G+=t,W<40||(B.frame=G/W,B.fps=1e3/B.frame,W=0,G=0,cn||(J&&B.frame>J*.9?++Y>1&&(I=an,J=Y=0,Z=sn,sn*=3,H()):(J=Y=0,Z&&Z--,K=B.frame>21?K+1:0,q=B.frame<18?q+1:K?0:q,X&&q>8&&(on=9),K>=2&&I<O.length-1&&(X||!Z)?(X&&(on*=3),J=B.frame,an=I,I=Math.min(I+(X?1:2),O.length-1),X=!1,K=0,H()):q>=on&&(q=0,X=I>0)&&(I--,H())))))}function Q(){!j||A||!M||N||P||C||!se||document.hidden||v()||(ae=performance.now(),W=G=K=q=J=0,N=requestAnimationFrame(ln))}function $(){cancelAnimationFrame(N),N=0}let un=(e,t,n)=>{e.addEventListener(t,n),z.push(()=>e.removeEventListener(t,n))};un(c,`webglcontextlost`,e=>{e.preventDefault(),$(),setTimeout(de,60)});let dn=Object.entries({back:[l,u],body:[d,f],flow:[p,m],line:[l,ee],down:[l,h],up:[l,g],last:[l,_]}).map(([e,t])=>[e,ct(...t)]),er=M.getExtension(`KHR_parallel_shader_compile`);return M.flush(),(function t(){if(A||!M||M.isContextLost())return;if(er&&dn.some(([,e])=>!M.getProgramParameter(e,er.COMPLETION_STATUS_KHR))){setTimeout(t,12);return}try{ut(dn),nn(),H(),j=!0,U()}catch(e){console.warn(`scc：這台畫不了，改放靜態圖`,e),j=!1,tn(),queueMicrotask(de);return}un(document,`visibilitychange`,()=>document.hidden?$():Q()),un(i,`change`,()=>{v()?($(),S=1,C=w=!1,U()):Q()});let n=new ResizeObserver(()=>{H()&&U()});n.observe(e),z.push(()=>n.disconnect());let r=new IntersectionObserver(e=>{let t=e[e.length-1],n=T<0;se=t.isIntersecting,T=t.intersectionRatio,n&&x&&T<s?($(),C=!0,P||(S=0,U())):C&&T>=s&&!P&&(C=!1,w=!0),se?Q():$()},{threshold:[0,s]});r.observe(e),z.push(()=>r.disconnect());let a=new MutationObserver(nn);for(let t=e;t;t=t.parentElement)(t===e||t===document.documentElement||t.hasAttribute(`data-theme`))&&a.observe(t,{attributes:!0,attributeFilter:[`data-theme`]});z.push(()=>a.disconnect()),requestAnimationFrame(()=>{c.style.opacity=`1`,le(!0)}),Q()})(),et}var j=3.62;export{e as LOOP,j as STILL_AT,A as default,A as mount};