import{a as e,i as t,n}from"./pace.BHJMj2DE.js";var r=14,i=Math.PI*2,a=5,o=.28,s=.3,c=2,l=2.8,u=.35,d=340,f=.2,p=`#version 300 es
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
  if(d.y<=.012)return 0.;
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
`,m=`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`,h=p+`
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
    if(uDay<1.){
      vec2 st=stars(s);st.x*=pow(1.-uDay,3.)*smoothstep(0.,.05,s.y)*(1.-.75*cl);
      vec3 sc=mix(cStar,cW2,st.y*.55*(1.-uInk));
      c=mix(c+sc*st.x,mix(c,cStar,min(st.x*1.9,1.)),uInk);
    }
  }else{
    float t=uCam.y/-d.y;vec3 p=uCam+d*t;
    float F=.03+.97*pow(1.-min(-d.y,1.),5.),sh=shade(p+vec3(0,.001,0),-1.);
    float q=rect(p.xz,vec2(.5,.45)),ao=mix(.12,1.,smoothstep(-.05,.75,q));
    float R=length(p.xz),lamp=0.;
    if(uOn>.12){
      for(int i=0;i<5;i++){float y=.17+.28*float(i),r2=dot(p.xz,p.xz)+y*y;lamp+=uPow[i]*y/pow(r2,1.5);}
      // 光從縫裡出來，被四根柱子與鰭片切成一道一道
      vec2 g=normalize(p.xz);float A=atan(g.y,g.x),cut=1.;
      for(int i=0;i<4;i++){vec2 k=normalize(vec2(i%2==0?-.5:.5,i<2?-.45:.45));float x=abs(g.x*k.y-g.y*k.x);
        cut*=1.-.78*step(0.,dot(g,k))*(1.-smoothstep(.035,.035+.05*R,x))*exp(-R*.22);}
      float slit=.5+.5*sin(A*46.+sin(A*9.+TAU*uPh)*1.6),slot=.5+.5*sin(A*17.-TAU*2.*uPh);
      lamp*=cut*mix(1.,.62+.76*slit*mix(.6,1.,slot),smoothstep(.45,1.1,R)*exp(-R*.12)*(1.-smoothstep(.15,.5,fwidth(A)*46.)));
    }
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
}`,g=p+`
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec3 aL;layout(location=3)in vec2 aM;
uniform mat4 uVP;
out vec3 vP,vN,vL;flat out vec2 vM;flat out int vDepthOnly;
void main(){vDepthOnly=uMir>.5&&gl_InstanceID==0?1:0;vP=aP;vN=aN;vL=aL;vM=aM;vec3 p=aP;if(uMir>.5)p.y=-p.y;gl_Position=uVP*vec4(p,1);}`,_=p+`
in vec3 vP,vN,vL;flat in vec2 vM;out vec4 o;
flat in int vDepthOnly;
vec3 em=vec3(0);vec2 ink=vec2(0);
void glow(float g,float q){em+=mix(cGlow,cCore,q)*g;ink=vec2(max(ink.x,min(g*1.1,1.)),max(ink.y,q*min(g,1.)));}
float box(vec2 p,vec2 b,float f){vec2 d=b-abs(p);return smoothstep(-f,f,d.x)*smoothstep(-f,f,d.y);}
void main(){
  if(vDepthOnly!=0){o=vec4(0.);return;}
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
}`,ee=p+`
out vec4 vSeeds,vSpoke,vBase;
void main(){
  float id=float(gl_VertexID);
  vSeeds=vec4(h1(id+.5),h1(id+17.),h1(id+41.),h1(id+77.));
  float node=floor(vSeeds.x*7.99),phi=TAU*(id*.6180339+vSeeds.y*.02);
  vec2 dir=vec2(sin(phi),cos(phi)),a=abs(dir);
  float r=min(.46/max(a.x,.001),.43/max(a.y,.001))*.97;
  if(node>4.5){node=5.;r*=mix(.12,.9,sqrt(vSeeds.w));}
  vSpoke=vec4(dir,phi,node);
  vBase=vec4(r,LIMIT-(node>4.5?1.7:.16+.28*node),mix(2.6,11.,vSeeds.y*vSeeds.y),.8+.7*vSeeds.w);
  gl_Position=vec4(0.,0.,0.,1.);gl_PointSize=1.;
}`,te=`#version 300 es
precision highp float;out vec4 o;void main(){o=vec4(0.);}`,ne=p+`
layout(std140)uniform FlowSeeds{vec4 strands[${d*3}];};
uniform mat4 uVP;uniform int uSeg;uniform float uW;
out vec4 vC;out float vX;
float h2,h3,h4,h5,R0,HH,RR,PHI,SIDE;
vec3 path(float u){
  float lam=u*log(RR/R0),r=R0*exp(lam),h=HH*exp(-2.*lam);
  float w=sin(TAU*(2.*uPh+h4)+lam*2.2)*.07+sin(TAU*(5.*uPh+h2)-lam*3.1)*.022;
  float p=PHI+w*smoothstep(.02,.4,u)*SIDE;
  h*=1.+(.15*sin(TAU*(3.*uPh+h3)+lam*3.4)+.06*sin(TAU*(7.*uPh+h5)-lam*4.6))*smoothstep(0.,.25,u)-.30*uSurge*smoothstep(.1,.5,u);
  return vec3(sin(p)*r,LIMIT-max(h,.0)-.003,cos(p)*r);
}
void main(){
  int id=gl_InstanceID*3;vec4 seeds=strands[id],spoke=strands[id+1],base=strands[id+2];
  h2=seeds.x;h3=seeds.y;h4=seeds.z;h5=seeds.w;
  float u=float(gl_VertexID>>1)/float(uSeg),sd=float(gl_VertexID&1)*2.-1.;
  vec2 dir=spoke.xy;PHI=spoke.z;float node=spoke.w;
  R0=base.x;HH=base.y;
  float toward=max(dot(dir,normalize(uCam.xz)),0.);SIDE=abs(dot(dir,uRight.xz));
  RR=base.z*(1.-.62*toward)*mix(.28,1.,smoothstep(.05,.6,SIDE));
  vec3 P=path(u),Q=path(u+.006);
  if(uMir>.5){P.y=-P.y;Q.y=-Q.y;}
  vec4 A=uVP*vec4(P,1),B=uVP*vec4(Q,1);
  vec2 sa=A.xy/A.w*uRes,sb=B.xy/B.w*uRes,T=sb-sa;float L=length(T);T=L>1e-4?T/L:vec2(1,0);
  float px=uW*uDpr*base.w;
  A.xy+=vec2(-T.y,T.x)*sd*(px+1.)/uRes*2.*A.w*.5;
  A.z-=.0006*A.w;
  gl_Position=A;vX=sd*(px+1.)*.5;
  float k=1.+floor(h4*2.),sp=5.+floor(h5*5.),f=fract(u*k-uPh*sp+h2*7.);
  float pulse=pow(f,5.)*smoothstep(1.,.95,f);
  float pw=node>4.5?1.:uPow[int(node)];
  float hug=1.-exp(-(LIMIT-abs(P.y))*7.);                          // 愈貼近線愈小
  // 開機那一次：每一絲從機器往外長，最前端最亮，長到線底下就只能往兩邊去
  float gone=clamp((uOn-${f}-.05*node)/.5,0.,1.);gone=(1.-(1.-gone)*(1.-gone))*1.06;
  float head=1.9*exp(-abs(gone-u)*24.)*(1.-smoothstep(.93,1.,uOn));
  float b=(.09+1.25*pulse+head)*smoothstep(0.,.06,gone-u)*pw*smoothstep(0.,.05,u)*pow(1.-u,1.3)*mix(.26,1.,hug)*(1.-.38*uDay*(1.-uInk))*mix(1.,.10,toward*smoothstep(1.7,.6,length(P.xz)));
  b*=1.+uSurge*1.5*(1.-hug);
  vec3 c=mix(cEnd,cGlow,smoothstep(.02,.55,hug));c=mix(c,cCore,clamp(pulse*.8,0.,1.)*(1.-.6*uInk)*mix(.35,1.,hug));
  vC=vec4(c,b*mix(1.,.16*exp(-abs(P.y)*.9),uMir));
}`,re=p+`
in vec4 vC;in float vX;uniform float uW;out vec4 o;
void main(){
  if(uMir<.5&&gl_FragCoord.y>uLineY)discard;
  float w=uW*uDpr*.5,a=1.-smoothstep(max(w-.6,0.),w+.6,abs(vX));
  float k=vC.a*a;
  o=uInk>.5?vec4(vC.rgb,1)*clamp(k*1.9,0.,1.):vec4(vC.rgb*k*1.25,0.);
}`,v=p+`
out vec4 o;
void main(){
  float x=(gl_FragCoord.x/uRes.x*2.-1.)*uTan.x;
  float push=exp(-x*x*90.)*(.55+.9*uSurge)+exp(-x*x*14.)*(.22+.25*uSurge);
  float hit=smoothstep(abs(x),abs(x)+.12,(uTan.x+.12)*smoothstep(.34,.88,uOn));
  vec3 c=uInk>.5?mix(mix(cHot,cPaper,.28),cHot,hit):cHot*(mix(.75,1.55,hit)+2.6*push*hit)+cCore*push*push*.42*hit;
  o=vec4(c,1);
}`,y=`#version 300 es
precision highp float;precision highp int;
uniform sampler2D uTex;uniform vec2 uStep;out vec4 o;
`,ie=`
vec3 tap(vec2 u,bool first){vec3 c=source(u);return first?c/(1.+max(c.r,max(c.g,c.b))*.25):c;}
vec3 down(vec2 u,vec2 stepPx,bool first){
  vec2 s=stepPx*.5;
  return (tap(u,first)*4.+tap(u-s,first)+tap(u+vec2(s.x,-s.y),first)+tap(u+vec2(-s.x,s.y),first)+tap(u+s,first))/8.;
}
`,ae=`
uniform vec3 uArea;uniform vec2 uTexturePx;
vec3 source(vec2 u){
  vec2 origin=vec2(0,uArea.z),edge=uTexturePx*.5;
  return texture(uTex,clamp(origin+u*uArea.xy,origin+edge,origin+uArea.xy-edge)).rgb;
}
`,oe=y+ae+ie+`
uniform float uFirst;
void main(){o=vec4(down(gl_FragCoord.xy*uStep,uStep,uFirst>.5),1);}`,b=ie+`
uniform vec2 uInnerStep,uInnerSize;uniform float uFloat;
vec3 innerDown(vec2 p){
  vec2 u=(clamp(p,vec2(0),uInnerSize-1.)+.5)*uInnerStep;
  vec3 c=down(u,uInnerStep,false);
  if(uFloat>.5)return vec3(unpackHalf2x16(packHalf2x16(c.rg)),unpackHalf2x16(packHalf2x16(vec2(c.b,0))).x);
  return roundEven(clamp(c,0.,1.)*255.)/255.;
}
vec3 innerLinear(vec2 u){
  vec2 p=u*uInnerSize-.5,i=floor(p),f=fract(p);
  vec3 a=innerDown(i),b=innerDown(i+vec2(1,0)),c=innerDown(i+vec2(0,1)),d=innerDown(i+1.);
  return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
}
`,se=y+ae+b+`
uniform vec2 uOuterStep;uniform float uOffset;
void main(){
  vec2 p=gl_FragCoord.xy;
  if(p.y<uOffset){o=vec4(down(p*uStep,uStep,false),1);return;}
  vec2 u=(p-vec2(0,uOffset))*uOuterStep;
  if(u.x>=1.){o=vec4(0);return;}
  vec2 r=uOuterStep*.5;
  vec3 c=(innerLinear(u)*4.+innerLinear(u-r)+innerLinear(u+vec2(r.x,-r.y))+innerLinear(u+vec2(-r.x,r.y))+innerLinear(u+r))/8.;
  o=vec4(c,1);
}`,ce=y+`
uniform sampler2D uLow;uniform vec2 uLowPx,uLowSize;uniform float uOffset;
void main(){
  vec2 u=gl_FragCoord.xy*uStep,p=u*uLowSize-.5,i=floor(p),f=fract(p);
  vec2 w=3.-2.*f,z=1.+2.*f;
  vec2 a=(i-.5+(2.-f)/w)*uLowPx,b=(i+1.5+f/z)*uLowPx;
  vec3 c=texture(uLow,a).rgb*(w.x*w.y)+texture(uLow,vec2(b.x,a.y)).rgb*(z.x*w.y)
    +texture(uLow,vec2(a.x,b.y)).rgb*(w.x*z.y)+texture(uLow,b).rgb*(z.x*z.y);
  vec3 base=texelFetch(uTex,ivec2(gl_FragCoord.xy)+ivec2(0,int(uOffset)),0).rgb;
  o=vec4(mix(base,c/16.,.62),1);
}`,le=y+ae+b+`
uniform float uOffset;
void main(){
  vec2 p=gl_FragCoord.xy*uStep*uInnerSize-.5,i=floor(p),f=fract(p);
  vec3 row[12];
  for(int y=0;y<4;y++){
    vec3 a=innerDown(i+vec2(-1,y-1)),b=innerDown(i+vec2(0,y-1)),c=innerDown(i+vec2(1,y-1)),d=innerDown(i+vec2(2,y-1));
    row[y*3]=mix(a,b,f.x);row[y*3+1]=mix(b,c,f.x);row[y*3+2]=mix(c,d,f.x);
  }
  vec3 c=mix(row[4],row[7],f.y)*4.+(mix(row[5],row[8],f.y)+mix(row[3],row[6],f.y)+mix(row[7],row[10],f.y)+mix(row[1],row[4],f.y))*2.
   +mix(row[8],row[11],f.y)+mix(row[0],row[3],f.y)+mix(row[2],row[5],f.y)+mix(row[6],row[9],f.y);
  ivec2 base=ivec2(gl_FragCoord.xy)+ivec2(0,int(uOffset));
  o=vec4(mix(texelFetch(uTex,base,0).rgb,c/16.,.62),1);
}`,ue=p+`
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
}`,x=11,de;function et(){let e=[],t=[],n=(n,r,i,a,o,s,c,l,u=0)=>{let d=e.length/x,f=[a,o,s],p=(e,t)=>d+e*8+t;for(let t=0;t<3;t++)for(let a=0;a<8;a++){let o=[a&1?1:-1,a&2?1:-1,a&4?1:-1],s=o.map((e,n)=>e*(f[n]-(n===t?0:c))),d=[0,0,0];d[t]=o[t],e.push(n+s[0],r+s[1],i+s[2],...d,...s,l,u)}for(let e=0;e<3;e++){let n=1<<(e+1)%3,r=1<<(e+2)%3,i=1<<e;for(let a of[0,i])t.push(p(e,a),p(e,a|n),p(e,a|n|r),p(e,a),p(e,a|n|r),p(e,a|r));for(let a of[0,n,r,n|r]){let n=(e+1)%3,r=(e+2)%3;t.push(p(n,a),p(n,a|i),p(r,a|i),p(n,a),p(r,a|i),p(r,a))}}for(let e=0;e<8;e++)t.push(p(0,e),p(1,e),p(2,e))},r=(n,r,a,o=7)=>{let s=e.length/x;n.forEach((t,s)=>{let c=n[Math.max(0,s-1)],l=w(S(n[Math.min(n.length-1,s+1)],c)),u=w(C(Math.abs(l[1])>.92?[1,0,0]:[0,1,0],l)),d=C(l,u);for(let c=0;c<o;c++){let l=Math.cos(i*c/o),f=Math.sin(i*c/o),p=[0,1,2].map(e=>u[e]*l+d[e]*f);e.push(...t.map((e,t)=>e+p[t]*r),...p,s/(n.length-1),c/o,0,4,a)}});for(let e=0;e<n.length-1;e++)for(let n=0;n<o;n++){let r=s+e*o+n,i=s+e*o+(n+1)%o;t.push(r,i,i+o,r,i+o,r+o)}},c=(e,t,n,r,i=20)=>Array.from({length:i+1},(a,o)=>{let s=o/i,c=1-s;return e.map((i,a)=>c*c*c*e[a]+3*c*c*s*t[a]+3*c*s*s*n[a]+s*s*s*r[a])});for(let e=0;e<a;e++){let t=s+o*e,r=[0,.028,-.012,.02,.006][e];n(0,t,r,.45,.1,.42,.012,1,e),n(0,t-o/2,-.01,.4,.034,.36,.002,2,e);for(let e of[-1,1]){n(e*.405,t,r+.455,.011,.055,.011,.004,0);for(let i of[-1,1])n(e*.405,t+i*.047,r+.438,.009,.008,.02,.002,0)}}for(let e of[-.5,.5])for(let t of[-.45,.45])n(e,.88,t,.024,.8,.024,.006,0),n(e,.045,t,.02,.045,.045,.014,5);for(let e of[.115,1.665]){for(let t of[-.45,.45])n(0,e,t,.476,.02,.02,.005,0);for(let t of[-.5,.5])n(t,e,0,.02,.02,.426,.005,0)}n(0,.108,0,.44,.012,.41,.004,5),n(0,1.6,-.02,.43,.045,.36,.008,3);for(let e=0;e<a;e++){let t=s+o*e,n=.04+e*.062,i=.1+.05*(e*7%5)/4;r(c([n,1.592,.33],[n+.03,1.57,.62+i],[.53+.04*e,t+.3,.66+.05*(4-e)],[.375,t+.045,.42]),.0125,e%2)}return r([...c([-.4,.3,-.44],[-.52,.02,-.62],[-.95,.024,-.35],[-1.6,.024,-.55],22),...c([-1.6,.024,-.55],[-3.2,.024,-1.04],[-5.2,.024,.7],[-12,.024,-.6],30).slice(1)],.024,2),{v:new Float32Array(e),idx:new Uint16Array(t)}}var S=(e,t)=>e.map((e,n)=>e-t[n]),C=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],w=e=>{let t=Math.hypot(...e)||1;return e.map(e=>e/t)},T={dark:{zenith:`#05080F`,horizon:`#0D3355`,halo:`#3E86D8`,d4:`#C98F7C`,d5:`#FFD9A8`,trail:`#BFE0FF`,core:`#FFFFFF`,hot:`#E0664C`,tone:`#8FB4FF`},light:{zenith:`#F1F4F8`,horizon:`#C9D8E8`,halo:`#8FB2DC`,d4:`#F0C7B4`,d5:`#FBE7CC`,trail:`#3E5F86`,core:`#0D1524`,hot:`#E0664C`,tone:`#2F53A0`}},E={zenith:`--sky-zenith`,horizon:`--sky-horizon`,halo:`--sky-halo`,d4:`--dawn-4`,d5:`--dawn-5`,trail:`--c-trail`,core:`--c-core`,hot:`--elsa-hot`,tone:`--topic-hpc`},D=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,O=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),tt=(e,t)=>e.map(e=>e*t),k=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},nt=(e,t)=>k(.12+.06*e,.2+.06*e,t)*(1+1.1*(1-k(.2+.06*e,.5+.08*e,t)));function rt(e,t,n){let r=getComputedStyle(e),i=t?T.light:T.dark,a={};for(let e in E){n.fillStyle=i[e];let t=r.getPropertyValue(E[e]).trim();t&&(n.fillStyle=t);let o=/^#([0-9a-f]{6})$/i.exec(n.fillStyle),s=parseInt(o?o[1]:i[e].slice(1),16);a[e]=[s>>16,s>>8&255,s&255].map(e=>D(e/255))}let o=[1,1,1];return t?{cPaper:O(a.zenith,o,.5),cA:O(a.zenith,a.horizon,.55),cB:O(a.zenith,a.horizon,.12),cC:O(a.horizon,a.halo,.6),cD:O(a.horizon,a.zenith,.25),cW1:a.d4,cW2:a.d5,cStar:O(a.trail,a.core,.2),cHot:a.hot,cCore:O(a.tone,a.core,.6),cGlow:O(a.tone,a.halo,.1),cEnd:O(a.tone,a.hot,.35),cMetal:O(a.horizon,a.trail,.42),cFloor:O(a.zenith,o,.1),cCable:a.tone}:{cPaper:a.zenith,cA:a.zenith,cB:O(a.zenith,a.horizon,.62),cC:O(a.zenith,a.horizon,.55),cD:O(a.horizon,a.halo,.2),cW1:a.d4,cW2:a.d5,cStar:a.trail,cHot:a.hot,cCore:a.core,cGlow:O(a.halo,a.tone,.55),cEnd:O(a.tone,a.hot,.55),cMetal:O(a.horizon,o,.2),cFloor:O(a.horizon,o,.04),cCable:O(a.halo,a.tone,.5)}}var it=[{s:1,n:1,aa:4},{s:.8,n:.8,aa:4},{s:.66,n:.6,aa:2},{s:.5,n:.45,aa:0}],at=.52,ot=88,st=Math.sin(at),ct=Math.cos(at),lt=[`uRes`,`uTan`,`uDpr`,`uLineY`,`uShift`],ut=[`uCam`,`uRight`,`uFwd`,`uSun`,`uSunCol`,`uPh`,`uDay`,`uDusk`,`uSurge`,`uOn`,`uSunny`,`uPow`,`uVP`,`uGlow`];function dt(r,o={}){let s=matchMedia(`(prefers-reduced-motion: reduce)`),p=document.createElement(`canvas`);p.setAttribute(`aria-hidden`,`true`),p.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .9s cubic-bezier(.16,1,.3,1)`,(o.reducedMotion??s.matches)&&(p.style.transition=`none`);let y=()=>o.still||(o.reducedMotion??s.matches),ie=o.enter===`progress`,ae=(o.enter??`auto`)===`auto`&&!y(),b=+!ie,x=!1,S=!1,C=-1,w=o.transparent===!0,T=!1,E=!1,D=!1,dt=!1,en=!1,A=null,tn=0,nn=0,rn=o.time??3.62,j=w,an=!0,M=!1,N=null,P=!1,F=!1,I=!0,L=!0,on=!1,R=o.quality??0,z=0,B=0,sn,cn=new Promise(e=>{sn=e}),ln=[],un=()=>{E||(dn.dispose(),r.dispatchEvent(new Event(`fx:gone`)))},V={fps:0,frame:0,tier:R,width:0,height:0},dn={ready:cn,pause(e){let t=e===`transparent`;j&&w===t||(t||no(),w=t,j=!0,$(),!t&&ae&&b<1&&(b=1,S=!1,F=!0),Q())},resume(){no(),j=!1,x&&(C<u?b!==0&&(b=0,to()):(x=!1,b=1)),on&&=(F=!0,!1),eo()},setProgress(e){if(!ie)return;let t=Math.min(1,Math.max(0,e));t!==b&&(b=t,j?on=!0:to())},seek(e){rn=e,F=!0,ta()},setTheme(e){o.theme=e??void 0,si()},stats:()=>({...V}),dispose(){if(!E){$(),E=!0;for(let e of ln)e();ri(),p.remove(),sn(!1)}}};try{A=p.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`})}catch{A=null}if(!A)return queueMicrotask(un),dn;getComputedStyle(r).position===`static`&&(r.style.position=`relative`),r.append(p);let er=A.getExtension(`EXT_color_buffer_float`)||A.getExtension(`EXT_color_buffer_half_float`),tr=er?[A.RGBA16F,A.HALF_FLOAT]:[A.RGBA8,A.UNSIGNED_BYTE],nr=A.getInternalformatParameter(A.RENDERBUFFER,tr[0],A.SAMPLES),rr=A.getInternalformatParameter(A.RENDERBUFFER,A.DEPTH_COMPONENT24,A.SAMPLES),ir=Array.from(nr).filter(e=>rr.includes(e)).sort((e,t)=>e-t),ar=it.map(({aa:e})=>e&&(ir.find(t=>t>=e)??ir.at(-1)??0)),or=Object.assign(document.createElement(`canvas`),{width:1,height:1}).getContext(`2d`),H={},sr=null,cr=null,U=null,lr=0;function ur(e,t,n){let r=A.createProgram();for(let[n,i]of[[A.VERTEX_SHADER,e],[A.FRAGMENT_SHADER,t]]){let e=A.createShader(n);A.shaderSource(e,i),A.compileShader(e),A.attachShader(r,e),r[n]=e}return n&&A.transformFeedbackVaryings(r,n,A.INTERLEAVED_ATTRIBS),A.linkProgram(r),r}function dr(e){if(A.getProgramParameter(e,A.LINK_STATUS)){let t={};for(let n=A.getProgramParameter(e,A.ACTIVE_UNIFORMS)-1;n>=0;n--){let{name:r}=A.getActiveUniform(e,n);t[r.replace(`[0]`,``)]=A.getUniformLocation(e,r)}return{p:e,u:t,values:{},paletteKeys:Object.keys(t).filter(e=>e[0]===`c`||e===`uInk`||e===`uW`),sizeKeys:lt.filter(e=>t[e]),frameKeys:ut.filter(e=>t[e])}}throw Error([A.getProgramInfoLog(e),A.getShaderInfoLog(e[A.VERTEX_SHADER]),A.getShaderInfoLog(e[A.FRAGMENT_SHADER])].filter(Boolean).join(`
`))}function ei(e){for(let[t,n]of e)H[t]=dr(n);let{v:t,idx:n}=de??=et();sr=A.createVertexArray(),A.bindVertexArray(sr),lr=n.length,A.bindBuffer(A.ARRAY_BUFFER,A.createBuffer()),A.bufferData(A.ARRAY_BUFFER,t,A.STATIC_DRAW),A.bindBuffer(A.ELEMENT_ARRAY_BUFFER,A.createBuffer()),A.bufferData(A.ELEMENT_ARRAY_BUFFER,n,A.STATIC_DRAW),[[0,3,0],[1,3,3],[2,3,6],[3,2,9]].forEach(([e,t,n])=>{A.enableVertexAttribArray(e),A.vertexAttribPointer(e,t,A.FLOAT,!1,44,n*4)}),cr=A.createVertexArray(),A.bindVertexArray(cr);let r=A.createBuffer(),i=H.seeds.p;A.bindBuffer(A.TRANSFORM_FEEDBACK_BUFFER,r),A.bufferData(A.TRANSFORM_FEEDBACK_BUFFER,d*3*16,A.STATIC_COPY),A.bindBufferBase(A.TRANSFORM_FEEDBACK_BUFFER,0,r),A.useProgram(i),A.enable(A.RASTERIZER_DISCARD),A.beginTransformFeedback(A.POINTS),A.drawArrays(A.POINTS,0,d),A.endTransformFeedback(),A.disable(A.RASTERIZER_DISCARD),A.bindBufferBase(A.TRANSFORM_FEEDBACK_BUFFER,0,null),A.deleteProgram(i),A.bindBufferBase(A.UNIFORM_BUFFER,0,r),A.bindVertexArray(null),A.useProgram(H.flow.p),A.uniform1i(H.flow.u.uSeg,ot),A.useProgram(H.up.p),A.uniform1i(H.up.u.uLow,1),A.useProgram(H.last.p),A.uniform1i(H.last.u.uBloom,1),A.blendFunc(A.ONE,A.ONE_MINUS_SRC_ALPHA)}let ti=(e,t)=>{let n=A.createTexture();A.bindTexture(A.TEXTURE_2D,n),A.texStorage2D(A.TEXTURE_2D,1,tr[0],e,t);for(let[e,t]of[[A.TEXTURE_MIN_FILTER,A.LINEAR],[A.TEXTURE_MAG_FILTER,A.LINEAR],[A.TEXTURE_WRAP_S,A.CLAMP_TO_EDGE],[A.TEXTURE_WRAP_T,A.CLAMP_TO_EDGE]])A.texParameteri(A.TEXTURE_2D,e,t);let r=A.createFramebuffer();return A.bindFramebuffer(A.FRAMEBUFFER,r),A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,n,0),{t:n,f:r,w:e,h:t,step:[1/e,1/t]}};function ni(){if(U){for(let e of[U.scene,...U.bloomTextures])A.deleteTexture(e.t),A.deleteFramebuffer(e.f);U.color&&(A.deleteRenderbuffer(U.color),A.deleteFramebuffer(U.f)),A.deleteRenderbuffer(U.depth),U=null}}function ri(){A&&=(ni(),A.getExtension(`WEBGL_lose_context`)?.loseContext(),null)}function ii(e){let t=[],n=[],r=[],i=e.w,a=e.h;do i=Math.max(1,i>>1),a=Math.max(1,a>>1),t.push({w:i,h:a,step:[1/i,1/a],size:[i,a]});while(t.length<6&&Math.min(i,a)>12);let o=(e,t)=>{let n=ti(e,t);return r.push(n),n},s=(e,t,n=0)=>Object.assign(e,{tex:t,offset:n,area:[e.w/t.w,e.h/t.h,n/t.h]}),c=(e,t,r,i,a)=>{e!==`up`&&Object.assign(i,{uArea:r.area,uTexturePx:r.tex.step}),n.push({program:H[e],dest:t,tex:r.tex.t,uniforms:i,low:a})},l=e=>({uInnerSize:e.size,uInnerStep:e.step,uFloat:+!!er}),u={tex:e,area:[1,1,0]},d=t.length-1;for(let e=0;e===0||e<d;e++){let n=t[e],r=t[e+1];if(e>0&&e+1<d){let t=o(n.w,n.h+r.h);c(`twoDown`,t,u,{uStep:n.step,uOffset:n.h,uOuterStep:r.step,...l(n)}),s(n,t),u=s(r,t,n.h),e++}else{let t=o(n.w,n.h);c(`down`,t,u,{uStep:n.step,uFirst:+(e===0)}),u=s(n,t)}}let f=u.tex;for(let e=d-1;e>=0;e--){let n=t[e],r=o(n.w,n.h);e===d-1?c(`downUp`,r,n,{uStep:n.step,uOffset:n.offset,...l(t[d])}):c(`up`,r,n,{uStep:n.step,uOffset:n.offset,uLowSize:t[e+1].size,uLowPx:f.step},f.t),f=r}return{bloomPasses:n,bloomTextures:r,bloom:f}}function ai(){if(!A||A.isContextLost())return!1;let e=r.getBoundingClientRect(),t=Math.min(devicePixelRatio||1,o.maxDpr??2);if(U&&(e.width<2||e.height<2))return!1;let n=Math.max(t,1.5)*it[R].s,i=Math.max(16,Math.round(e.width*n)),a=Math.max(10,Math.round(e.height*n));if(U&&i===z&&a===B&&U.tier===R&&U.layout.uDpr===n)return!1;z=i,B=a,p.width!==i&&(p.width=i),p.height!==a&&(p.height=a),V.width=i,V.height=a,V.tier=R,ni();let s=ar[R],c=ti(i,a),l=c.f,u=null;s&&(l=A.createFramebuffer(),u=A.createRenderbuffer(),A.bindFramebuffer(A.FRAMEBUFFER,l),A.bindRenderbuffer(A.RENDERBUFFER,u),A.renderbufferStorageMultisample(A.RENDERBUFFER,s,tr[0],i,a),A.framebufferRenderbuffer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.RENDERBUFFER,u));let f=A.createRenderbuffer();A.bindRenderbuffer(A.RENDERBUFFER,f),s?A.renderbufferStorageMultisample(A.RENDERBUFFER,s,A.DEPTH_COMPONENT24,i,a):A.renderbufferStorage(A.RENDERBUFFER,A.DEPTH_COMPONENT24,i,a),A.framebufferRenderbuffer(A.FRAMEBUFFER,A.DEPTH_ATTACHMENT,A.RENDERBUFFER,f);let m=i/a,h=Math.tan(.262)*Math.max(1,1.5/m),g=Math.round(a*.655),_={uRes:[i,a],uTan:[h*m,h],uDpr:n,uLineY:g,uShift:g/a*2-1};return U={f:l,color:u,depth:f,scene:c,tier:R,...ii(c),layout:_,lineHeight:Math.max(1,Math.round(n*1.7)),flows:i/n<520?190:d},!0}function oi(){let e=r.closest(`[data-theme]`),t=(o.theme??e?.dataset.theme??document.documentElement.dataset.theme??`dark`)===`light`,n=rt(r,t,or);return N&&M===t&&Object.keys(n).every(e=>n[e].every((t,n)=>t===N[e][n]))?!1:(M=t,N={...n,uInk:+!!M,uW:M?1.15:1.05},!0)}function si(){L=!0,Q()}function ci(e){let t=e*2%1,n=Math.sin(i*t)*.62,r=((t<.75?Math.min(t/.5,1.12):Math.max((t-1)/.5,-.12))*2-1)*.72,o=at+.1*Math.sin(i*e),s=Math.cos(o),c=Math.sin(o),l=[s,0,-c],u=[-c,0,-s],d=Math.sqrt(1-n*n),f=Math.cos(r),p=Math.sin(r),m=[(-st*f+ct*p)*d,n,(-ct*f-st*p)*d],h=[3,5,4,7,6].map((t,n)=>Math.exp(.95*Math.sin(i*(t*e+n*.37)))),g=h.reduce((e,t)=>e+t);return{ph:e,sun:m,right:l,fwd:u,day:k(-.12,.42,n),dusk:Math.exp(-(((n-.03)/.15)**2)),sunny:k(0,.2,n),low:1-k(.02,.4,n),pow:h.map((e,t)=>e/g*a*nt(t,b)),surge:Math.max((.5+.5*Math.cos(i*(e*6+.1)))**5,k(.5,.68,b)*(1-k(.72,1,b)))}}function W(e,t,n){let{u:r,values:i}=e,a=i[t];if(Object.is(a,n)||Array.isArray(n)&&a&&n.every((e,t)=>Object.is(e,a[t])))return;let o=r[t];t===`uVP`?A.uniformMatrix4fv(o,!1,n):t===`uPow`?A.uniform1fv(o,n):typeof n==`number`?A.uniform1f(o,n):n.length===2?A.uniform2fv(o,n):A.uniform3fv(o,n),i[t]=n}function G(e,t){let n=H[e];if(A.useProgram(n.p),n.palette!==N){for(let e of n.paletteKeys)W(n,e,N[e]);n.palette=N}if(n.layout!==U.layout){for(let e of n.sizeKeys)W(n,e,U.layout[e]);n.layout=U.layout}if(n.frame!==t){for(let e of n.frameKeys)W(n,e,t[e]);n.frame=t}return n}let li=()=>A.drawArrays(A.TRIANGLES,0,3),ui=()=>A.drawElements(A.TRIANGLES,lr,A.UNSIGNED_SHORT,0);function di(e=!0){if(!D||E||w||!A||A.isContextLost())return!1;dt||=(ei(io),!0);let t=I&&ai(),n=L&&oi();if(I=L=!1,!e&&!t&&!n&&!F)return!1;F=!1;let r=ci((rn/14%1+1)%1),{uTan:[i,a],uShift:o}=U.layout,s=7.4,l=[-r.fwd[0]*s,c,-r.fwd[2]*s],{right:u,fwd:d}=r,p=e=>-(e[0]*l[0]+e[1]*l[1]+e[2]*l[2]),m=p(d),h=[];for(let e=0;e<3;e++)h.push(u[e]/i,(e===1?1/a:0)+d[e]*o,d[e]*1.0202020202020203,d[e]);h.push(p(u)/i,-l[1]/a+m*o,m*1.0202020202020203+-1.2121212121212122,m);let g=tt(O([1,.98,.94],N.cW2,r.low),r.sunny*(M?.62:2.6)),_={uCam:l,uRight:u,uFwd:d,uSun:r.sun,uSunCol:g,uPh:r.ph,uDay:r.day,uDusk:r.dusk,uSurge:r.surge,uOn:b,uSunny:r.sunny,uPow:r.pow,uVP:h,uGlow:.78-.26*r.day},ee=b<=f?0:Math.round(U.flows*it[R].n),te=Math.min(1,Math.max(0,(b-f)/.5)),ne=Math.min(ot,Math.floor((1-(1-te)**2)*1.06*ot)+1),re=e=>{W(G(`flow`,_),`uMir`,e),A.drawArraysInstanced(A.TRIANGLE_STRIP,0,ne*2+2,ee)};A.bindFramebuffer(A.FRAMEBUFFER,U.f),A.viewport(0,0,z,B),G(`back`,_),A.bindVertexArray(cr),li(),A.enable(A.DEPTH_TEST),A.depthMask(!0),A.clear(A.DEPTH_BUFFER_BIT);let v=G(`body`,_);W(v,`uMir`,1),W(v,`uEye`,[l[0],-l[1],l[2]]),A.bindVertexArray(sr),A.enable(A.BLEND),A.depthFunc(A.LEQUAL),A.drawElementsInstanced(A.TRIANGLES,lr,A.UNSIGNED_SHORT,0,2),A.depthFunc(A.LESS),A.depthMask(!1),!M&&ee&&(A.bindVertexArray(cr),re(1),A.bindVertexArray(sr),G(`body`,_)),A.depthMask(!0),A.clear(A.DEPTH_BUFFER_BIT),A.disable(A.BLEND),W(v,`uMir`,0),W(v,`uEye`,l),ui(),A.depthMask(!1),A.bindVertexArray(cr),ee&&(A.enable(A.BLEND),re(0),A.disable(A.BLEND)),A.disable(A.DEPTH_TEST),A.enable(A.SCISSOR_TEST),A.scissor(0,U.layout.uLineY,z,U.lineHeight),G(`line`,_),li(),A.disable(A.SCISSOR_TEST),U.color?(A.bindFramebuffer(A.DRAW_FRAMEBUFFER,U.scene.f),A.blitFramebuffer(0,0,z,B,0,0,z,B,A.COLOR_BUFFER_BIT,A.NEAREST),A.invalidateFramebuffer(A.READ_FRAMEBUFFER,[A.COLOR_ATTACHMENT0,A.DEPTH_ATTACHMENT])):A.invalidateFramebuffer(A.FRAMEBUFFER,[A.DEPTH_ATTACHMENT]),A.activeTexture(A.TEXTURE0);for(let{program:e,dest:t,tex:n,uniforms:r,low:i}of U.bloomPasses){A.bindFramebuffer(A.FRAMEBUFFER,t.f),A.viewport(0,0,t.w,t.h),A.useProgram(e.p);for(let t in r)W(e,t,r[t]);A.bindTexture(A.TEXTURE_2D,n),i&&(A.activeTexture(A.TEXTURE1),A.bindTexture(A.TEXTURE_2D,i),A.activeTexture(A.TEXTURE0)),li()}return A.bindFramebuffer(A.FRAMEBUFFER,null),A.viewport(0,0,z,B),G(`last`,_),A.bindTexture(A.TEXTURE_2D,U.scene.t),A.activeTexture(A.TEXTURE1),A.bindTexture(A.TEXTURE_2D,U.bloom.t),li(),A.activeTexture(A.TEXTURE0),en||(T?ea():requestAnimationFrame(ea)),!0}function ea(){E||w||(en=!0,p.style.opacity=`1`,sn(!0))}function ta(e=performance.now()){try{if(!di())return!1}catch(e){return console.warn(`scc：這台畫不了，改放靜態圖`,e),D=!1,ri(),queueMicrotask(un),!1}return T=!1,t(p,e),!0}let na=0,K=0,q=0,J=0,Y=0,X=0,ra=0,ia=0,Z=!1,aa=9,oa=0,sa=4,ca=()=>D&&!E&&!w&&A&&an&&!document.hidden,la=()=>F||I||L;function ua(t){if(tn=0,!ca()){$();return}if(!P){T?ta(t):la()&&e(p,t)&&di(!1),la()&&da();return}da();let r=t-nn;if(!T&&(r<=0||r<11&&!n(p)))return;let i=Math.max(0,Math.min(r,50))/1e3;nn=Math.max(nn,t),rn+=i,S&&=(b=Math.min(1,b+i/l))<1;let a=T?ta(t):e(p,t)&&di();if(r<=0||r>250||(na++,K+=r,a&&q++,na<40))return;let s=K/na;V.fps=q*1e3/K,V.frame=q?K/q:0,na=K=q=0,o.quality===void 0&&(X&&s>X*.9?++ra>1&&(R=ia,X=ra=0,oa=sa,sa*=3,I=!0):(X=ra=0,oa&&oa--,J=s>21?J+1:0,Y=s<18?Y+1:J?0:Y,Z&&Y>8&&(aa=9),J>=2&&R<it.length-1&&(Z||!oa)?(Z&&(aa*=3),X=s,ia=R,R=Math.min(R+(Z?1:2),it.length-1),Z=!1,J=0,I=!0):Y>=aa&&(Y=0,Z=R>0)&&(R--,I=!0)))}function da(){tn||=requestAnimationFrame(ua)}function eo(){ca()&&!j&&(P||x||y()||(P=!0,nn=performance.now(),na=K=q=J=Y=X=0),P||la())&&da()}function Q(){ca()&&!P&&la()&&(T||n(p)?da():di(!1))}function to(){F=!0,Q()}function no(){w&&(w=on=!1,F=I=L=T=!0)}function $(){cancelAnimationFrame(tn),tn=0,P=!1}let ro=(e,t,n)=>{e.addEventListener(t,n),ln.push(()=>e.removeEventListener(t,n))};ro(p,`webglcontextlost`,e=>{e.preventDefault(),$(),setTimeout(un,60)});let io=Object.entries({back:[m,h],body:[g,_],flow:[ne,re],seeds:[ee,te,[`vSeeds`,`vSpoke`,`vBase`]],line:[m,v],down:[m,oe],twoDown:[m,se],downUp:[m,le],up:[m,ce],last:[m,ue]}).map(([e,t])=>[e,ur(...t)]),ao=A.getExtension(`KHR_parallel_shader_compile`);return A.flush(),(function e(){if(E||!A||A.isContextLost())return;if(ao&&io.some(([,e])=>!A.getProgramParameter(e,ao.COMPLETION_STATUS_KHR))){setTimeout(e,12);return}if(D=!0,ta(),E)return;ro(document,`visibilitychange`,()=>{document.hidden?$():j?Q():eo()}),ro(s,`change`,()=>{y()?($(),b=1,x=S=!1,to()):eo()});let t=new ResizeObserver(()=>{I=!0,Q()});t.observe(r),ln.push(()=>t.disconnect());let n=new IntersectionObserver(e=>{let t=e[e.length-1],n=C<0;an=t.isIntersecting,C=t.intersectionRatio,n&&ae&&C<u?($(),x=!0,j||(b=0,to())):x&&C>=u&&!j&&(x=!1,S=!0),an?j?Q():eo():$()},{threshold:[0,u]});n.observe(r),ln.push(()=>n.disconnect());let i=new MutationObserver(si);for(let e=r;e;e=e.parentElement)(e===r||e===document.documentElement||e.hasAttribute(`data-theme`))&&i.observe(e,{attributes:!0,attributeFilter:[`data-theme`]});ln.push(()=>i.disconnect()),eo()})(),dn}var en=3.62;export{r as LOOP,en as STILL_AT,dt as default,dt as mount};