import{a as e,i as t}from"./pace.CZKDAirH.js";var n=14,r=1.6,i=[50,53,15,3,54,31,22,40,20,1,24,36,57,38,14,0,12,26,19,49,48,29,34,7,6,39,47,27,46,23,67,62,61,63,69,9,70,8,64,41,65,55,71,45,44,32,59,18,10,4,30,52,5,28,51,11,17,58,56,37],a=[-1,-1,2,-1,3,5,-1,-1,7,8,0,10,-1,11,-1,-1,15,6,17,-1,-1,19,-1,-1,-1,13,-1,-1,25,-1,18,-1,20,21,-1,22,-1,24,-1,-1,-1,27,29,30,40,32,-1,-1,-1,-1,-1,36,38,-1,-1,41,42,-1,43,44,37,4,39,28,9,23,34,1,12,26,35,14,16,33,31],o=[-1,-1,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,-1,-1,10,-1,-1,-1,-1,12,-1,-1,-1,3,-1,-1,-1,-1,-1,-1,-1,14,-1,15,-1,-1,-1,-1,-1,-1,19,20,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,24,-1,-1,-1,-1,-1,23,-1,8,-1,-1,-1,11,22,21,13,2,5,17,6,27,9,26,29,0,25,4,18,16,28],s=2.05,c=.9,l=.15,u=.185,d=-.5,f=1.2,p=8.35,m=9.2,h=9.35,g=10,_=12,v=e=>()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},y=(e,t=0,n=1)=>e<t?t:e>n?n:e,b=(e,t,n)=>e+(t-e)*n,x=(e,t,n)=>(n=y((n-e)/(t-e)))*n*(3-2*n),S=e=>(e=y(e))<.5?4*e*e*e:1-(2-2*e)**3/2;function C(){let e=v(41),t=(e,t)=>n=>[n%e-(e-1)/2,Math.floor(n/e)-(t-1)/2],r=[t(10,6),t(9,5),t(6,5)],s=[e=>e,e=>a[e],e=>o[e]],c=(e,t)=>r[e](s[e](t)),l=new Int16Array(90).fill(-1),u=[],d=[],p=[],m=[],h=[],g=[];for(let e=0;e<30;e++)l[i[2*e]]=l[i[2*e+1]]=60+e;for(let t of[0,1])[...Array(15).keys()].sort((e,n)=>{let r=c(t+1,60+t*15+e),i=c(t+1,60+t*15+n);return r[0]*.8-r[1]-(i[0]*.8-i[1])}).forEach((n,r)=>{let i=t*15+n,a=t?4.3:.5;u[i]=a+r*.105+e()*.05,d[i]=u[i]+f,p[i]=a+2.55+r*.06+e()*.04});let y=e=>{for(;l[e]>=0;)e=l[e];return e},b=[[1,2],[1,3],[2,3],[1,4],[2,4],[3,4],[2,5],[1,5],[3,5]],x=[...new Set([...Array(90).keys()].map(y))],S=[0,1,0,1,2,0,1,0,3,0,1,2,0,1,0,1,0,2,1,0,1,3,0,1,0,2,1,0,1,0],C=new Map(x.map((t,n)=>{let[r,i]=b[(n*4+Math.floor(n/9))%9];return[t,{a:r+(e()-.5)*.3,b:i+(e()-.5)*.3,c:(n%2?-1:1)*(n%3?.42+e()*.2:1.5+e()*.35),hue:S[n]}]}));for(let t=0;t<60;t++){let n=C.get(y(t)),r=l[t]<0?0:1;m[t]=[n.a+r*(e()-.5)*.34,n.b+r*(e()-.5)*.34,n.c+r*(e()-.5)*.3],h[t]=.5+e(),g[t]=n.hue}for(let e=0;e<30;e++){let t=i[2*e],n=i[2*e+1],r=h[t]+h[n];h[60+e]=r,g[60+e]=g[t],m[60+e]=m[t].map((e,i)=>(e*h[t]+m[n][i]*h[n])/r)}let w=[.5,4.3].map((t,n)=>[...Array(90).keys()].map(r=>{if(s[n+1](r)<0||r>=60+n*15)return 99;let i=c(n+1,r);return t+1.72+.08*Math.hypot(i[0],i[1])+e()*.12})),T=[...Array(60).keys()].map(t=>{let n=r[0](t);return-4+(n[0]+4.5)*.09+(2.5-n[1])*.09+e()*.25}),E=[...Array(90).keys()].map(()=>[(e()-.5)*.022,(e()-.5)*.022,e()-.5,e()-.5]),D=[];for(let t=0;t<112;t++){let r=(t+.15+e()*.7)*n/112,i=+(r>=_),a=e=>!i||T[e]+1.15<r-n,o=()=>{let t;do t=Math.floor(e()*60);while(!a(t));return t},s=o(),c=o();for(;y(c)===y(s);)c=o();D.push({te:r,gen:i,hit:[s,c]})}return{slot:c,parent:l,ts:u,tf:d,td:p,sig:m,weight:h,tint:g,go:w,drop:T,lean:E,events:D}}var w=`#version 300 es
precision highp float;precision highp int;
#define PI 3.14159265
uniform mat4 uVP;uniform vec3 uCam;uniform vec4 uAx;uniform float uPix,uDark,uSlab,uTime,uDock;
uniform vec3 cBg,cLine,cCore,cSky,cHalo,cHot,cWarm,cBody;uniform sampler2D uPlan;uniform float uPlanOn;
vec2 planUV(vec2 p){return p/vec2(20.,16.)+.5;}
vec3 light(vec2 p,float l){if(uPlanOn==0.)return vec3(0.);vec2 u=planUV(p),e=exp2(l)*.35/vec2(160.,128.);return .25*(textureLod(uPlan,u+e,l).rgb+textureLod(uPlan,u-e,l).rgb+textureLod(uPlan,u+vec2(e.x,-e.y),l).rgb+textureLod(uPlan,u+vec2(-e.x,e.y),l).rgb);}
float shade(vec2 p,float l){if(uPlanOn==0.)return 0.;vec2 u=planUV(p),e=exp2(l)*.35/vec2(160.,128.);return .25*(textureLod(uPlan,u+e,l).a+textureLod(uPlan,u-e,l).a+textureLod(uPlan,u+vec2(e.x,-e.y),l).a+textureLod(uPlan,u+vec2(-e.x,e.y),l).a);}
// 攝影棚：後面一條長燈、頭頂一片柔光，其他是夜色（深色）或白棚（淺色）
vec3 studio(vec3 r,float rough){
  vec2 q=r.xz/max(r.y,.07),d=vec2(dot(q,uAx.xy),dot(q,uAx.zw));
  float x=d.y+d.x*.55-1.72-.5*sin(uTime*6.2831853/14.+2.2),strip=(smoothstep(.13,.05,abs(x))+.55*smoothstep(.05,.015,abs(x-.24)))*smoothstep(3.,.3,abs(d.x))*(1.-rough),top=smoothstep(1.,.25,length((d-vec2(-.35,.1))*vec2(.8,1.))),up=smoothstep(-.02,.1,r.y);
  if(uDark>.5)return mix(cHalo*.5,cBg,smoothstep(-.1,.6,r.y))+up*(mix(cHalo,cLine,.6)*strip*1.7+cCore*top*2.3*(1.-rough));
  return mix(cSky*.72,vec3(1.),smoothstep(-.25,.5,r.y))+up*vec3(strip*.5+top*.6);
}
// 倒角上那條亮線自己算：寬度跟著像素走，縮得再小也不會斷成虛線。b 半寬、c 圓角、y 離上緣多高、v 視線
float rim(vec2 p,vec2 b,float c,float y,vec2 v,float e){
  vec2 q=abs(p)-b+c,m=max(q,0.),g=(m.x+m.y>0.?m/max(length(m),1e-4):q.x>q.y?vec2(1,0):vec2(0,1))*sign(p);
  float d=length(m)+min(max(q.x,q.y),0.)-c,w=max(.0085,e*.8),x=length(vec2(d,y)+.006);
  return exp(-x*x/(w*w))*min(1.,.011/w)*(.14+.86*smoothstep(-.1,.8,-dot(g,normalize(v))));
}
// 懸著的那一大片，映在下面的東西上
vec3 mirror(vec3 p,vec3 r){if(r.y<.06||p.y>uSlab-.45)return vec3(0);return light(p.xz+r.xz/r.y*(uSlab-p.y),1.2);}
`,T=w+`
layout(location=0) in vec3 aP;layout(location=1) in vec3 iC;layout(location=2) in vec3 iH;layout(location=3) in vec4 iA;layout(location=4) in vec4 iB;
layout(location=5) in vec4 iQA;layout(location=6) in vec4 iQB;layout(location=7) in vec4 iSA;layout(location=8) in vec4 iSB;layout(location=9) in vec4 iG;layout(location=10) in vec4 iT;layout(location=11) in vec2 iR;
out vec3 vP;flat out vec4 vC,vA,vB,vQA,vQB,vSA,vSB,vG,vT;flat out vec2 vR;
void main(){vP=iC+aP*iH;vC=vec4(iC,length(iH));vA=iA;vB=iB;vQA=iQA;vQB=iQB;vSA=iSA;vSB=iSB;vG=iG;vT=iT;vR=iR;gl_Position=uVP*vec4(vP,1.);}`,E=`
float rr(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
const vec2 PK=vec2(3.72,3.22);`,D=w+`
in vec3 vP;flat in vec4 vC,vA,vB,vQA,vQB,vSA,vSB,vG,vT;flat in vec2 vR;out vec4 o;
const float HS=.445,HH=.075;
vec3 unrot(vec3 v,vec4 q){vec3 u=-q.xyz;return v+2.*cross(u,cross(u,v)+q.w*v);}
float tile(vec3 p){vec2 q=abs(p.xz)-(HS-.085);float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.085;vec2 w=vec2(d,abs(p.y)-HH)+.024;return min(max(w.x,w.y),0.)+length(max(w,0.))-.024;}
float who,gap;
float map(vec3 p){
  float a=tile(unrot(p-vA.xyz,vQA)/vA.w)*vA.w;
  if(vSB.w<.5){who=1.;return a-vT.w*.25;}
  float b=tile(unrot(p-vB.xyz,vQB)/vB.w)*vB.w,k=max(vT.w,.001);gap=b-a;
  who=clamp(.5+.5*gap/k,0.,1.);return mix(b,a,who)-k*who*(1.-who);
}
// 刻紋：一片板子被敲響時的起伏，畫成等高線（像指紋；小螢幕線放疏，密到畫不出來的地方換成同樣亮度的平塗）。x 中線、y 暈、z 等高線
vec3 figure(vec2 u,vec4 s,float e){
  vec2 X=(u/HS*.5+.5)*PI;vec4 a=vec4(s.xy*X.x,s.xy*X.y),C=cos(a),S=sin(a);
  float f=C.x*C.w+s.z*C.y*C.z;
  vec2 g=vec2(-s.x*S.x*C.w-s.z*s.y*S.y*C.z,-s.y*C.x*S.w-s.z*s.x*C.y*S.z)*PI*.5/HS;
  float G=max(length(g),1.5),d=abs(f)/G,w=max(.0082,e*.85),N=uPix*34.>.017?1.25:2.4,l=abs(fract(f*N+.5)-.5)/N/G,gapw=1./N/G;
  float edge=smoothstep(0.,.035,HS-.05-max(abs(u.x),abs(u.y)));
  return vec3(exp(-d*d/(w*w))*clamp(sqrt(.0095/w),.82,1.),exp(-d*26.),mix(min(1.,1.585*w/gapw)*(N<2.?.38:.8),exp(-l*l/(w*w*.8))*clamp(sqrt(.0095/w),.82,1.),smoothstep(2.,4.4,gapw/e))*smoothstep(1.,2.6,length(g)))*edge;
}
vec3 engraved(vec3 l,vec3 v,vec4 s,float e){
  e/=clamp(-v.y*1.7,.3,1.);
  vec3 r=refract(v,vec3(0,1,0),.67);vec2 k=r.xz/max(-r.y,.35);
  return figure(l.xz+k*.018,s,e)+figure(l.xz+k*.075,s,e*1.2)*vec3(.34,.4,.35);
}
void tileColor(){
  vec3 rd=normalize(vP-uCam);float t=length(vP-uCam),far=length(vC.xyz-uCam)+vC.w,near=1e9,tn=t;bool hit=false;
  for(int i=0;i<48;i++){float d=map(uCam+rd*t),e=t*uPix;if(d<near*e){near=d/e;tn=t;}if(d<e*.15){hit=true;break;}t+=d;if(t>far)break;}
  if(!hit){if(near>1.)discard;t=tn;}
  float cov=hit?1.:1.-near,e=t*uPix;
  vec3 p=uCam+rd*t;vec2 h=vec2(1,-1)*max(.003,e*.5);
  vec3 n=normalize(h.xyy*map(p+h.xyy)+h.yyx*map(p+h.yyx)+h.yxy*map(p+h.yxy)+h.xxx*map(p+h.xxx));
  bool two=vSB.w>.5;float w=1.;
  if(two){map(p);w=who;}
  vec3 la=unrot(p-vA.xyz,vQA)/vA.w,va=unrot(rd,vQA),na=unrot(n,vQA);
  float face=smoothstep(.55,.92,na.y),ring=0.,glow=vG.x;vec3 m=vec3(0);
  if(face>.01){m=engraved(la,va,vSA,e);ring=exp(-pow((length(la.xz)-vR.x*1.6)*14.,2.))*exp(-vR.x*4.5);}
  m*=face;ring*=face;
  float line=rim(la.xz,vec2(HS),.085,la.y-HH,va.xz,e);
  float weld=0.,near2=0.;
  if(two){
    vec3 lb=unrot(p-vB.xyz,vQB)/vB.w,nb=unrot(n,vQB);float fb=smoothstep(.55,.92,nb.y);
    vec3 mb=fb>.01?engraved(lb,unrot(rd,vQB),vSB,e):vec3(0);
    m=mix(mb*fb,m,w);
    vec2 ia=abs(la.xz)-HS,ib=abs(lb.xz)-HS;line=line*smoothstep(-.06,.0,max(ib.x,ib.y))+rim(lb.xz,vec2(HS),.085,lb.y-HH,unrot(rd,vQB).xz,e)*smoothstep(-.06,.0,max(ia.x,ia.y));
    glow=mix(vG.y,vG.x,w);face=mix(fb,face,w);ring*=w;
    vec3 ab=vB.xyz-vA.xyz;float L=length(ab),open=smoothstep(.05,.6,L),x=dot(p-(vA.xyz+vB.xyz)*.5,ab)/max(L,.01);weld=exp(-x*x*1600.)*open;near2=exp(-abs(x)*9.)*open;
  }
  float side=1.-face,heat=vG.z,power=vR.y,low=exp(-(la.y+HH)*16.);
  float rough=clamp(length(fwidth(n))*5.,0.,1.),ndv=max(dot(n,-rd),0.),fr=.05+.6*pow(1.-ndv,5.)*(1.-.7*rough);vec3 r=reflect(rd,n),tint=vT.rgb,c;
  vec3 env=studio(r,rough);
  if(uDark>.5){
    env+=mirror(p,r)*1.6;
    vec3 glass=cBody*(.42+.45*n.y)+light(p.xz,3.)*mix(.03,.12,side)*exp(-abs(p.y-uSlab)*.2);
    vec3 ink=mix(tint,mix(cWarm,cCore,.1),heat*.75);
    vec3 lit=ink*(m.x*(.24+.25*glow)+m.z*(.50+1.25*glow)+m.y*(.018+.10*glow)+ring*.7);
    lit+=mix(ink,cCore,.7)*(m.x*.35+m.z)*glow*.42;
    lit+=ink*side*(.05+.38*glow)*(.2+1.6*low);
    lit+=cHot*heat*side*.11*(.3+low);
    lit*=power;
    lit+=heat*(mix(cWarm,cCore,.5)*weld*3.+cHot*near2*(.10+.34*side));
    c=glass+env*fr*mix(.45,1.,power)+lit+mix(cLine,cCore,.45)*line*mix(.2,.58,power);
  }else{
    float shadow=smoothstep(.2,1.2,uSlab-p.y),ao=1.;
    if(shadow>0.)ao-=.62*shade(p.xz+vec2(.25,-.2)*max(uSlab-p.y,0.)*.3,3.)*shadow;
    vec3 glass=mix(cBody,tint,.035+.16*side+.10*side*low)*(.76+.24*n.y+.08*dot(n,normalize(vec3(-.5,.6,.6))))*ao;
    glass=mix(glass,cSky*(.62+.38*n.y)*ao,(1.-power)*.75);
    vec3 ink=mix(tint,cHot,heat*.8);
    glass=mix(glass,ink*(.82),clamp(m.x*(.24+.1*glow)+m.z*(.74+.6*glow)+m.y*(.03+.22*glow)+ring*.45,0.,1.)*min(1.,mix(.55+glow,1.,power)));
    glass=mix(glass,ink,clamp(side*(.10+.45*glow)*(.3+low)+face*glow*.08,0.,.8));
    glass=mix(glass,cHot,clamp(heat*(weld*.95+near2*(.18+.4*side)+side*.25),0.,.95));
    c=mix(mix(glass,env,fr*.9),vec3(1.),line*.55);
  }
  float al=cov*vG.w;vec4 q=uVP*vec4(p,1.);gl_FragDepth=clamp(q.z/q.w*.5+.5,0.,1.);o=vec4(c*al,al);
}`+E+`
const float Y0=${d.toFixed(3)};
float chipMap(vec3 p){
  float y=p.y-Y0;vec2 w=vec2(rr(p.xz,PK,.26),abs(y+.14)-.14)+.03;float a=min(max(w.x,w.y),0.)+length(max(w,0.))-.03;
  w=vec2(abs(rr(p.xz,vec2(3.25,2.75),.2))-.07,abs(y-.04)-.06)+.022;float b=min(max(w.x,w.y),0.)+length(max(w,0.))-.022;return min(a,b);
}
void chipColor(){
  vec3 rd=normalize(vP-uCam);float t=length(vP-uCam),t0=t,near=1e9,tn=t;bool hit=false;
  for(int i=0;i<64;i++){float d=chipMap(uCam+rd*t),e=t*uPix;if(d<near*e){near=d/e;tn=t;}if(d<e*.2){hit=true;break;}t+=d;if(t>t0+12.)break;}
  if(!hit){if(near>1.)discard;t=tn;}
  float cov=hit?1.:1.-near,e=t*uPix;vec3 p=uCam+rd*t;vec2 h=vec2(1,-1)*max(.003,e*.5);
  vec3 n=normalize(h.xyy*chipMap(p+h.xyy)+h.yyx*chipMap(p+h.yyx)+h.yxy*chipMap(p+h.yxy)+h.xxx*chipMap(p+h.xxx));
  float seat=rr(p.xz,vec2(3.25,2.75),.2),top=smoothstep(.6,.95,n.y),frame=smoothstep(.10,.08,abs(seat))*step(Y0+.015,p.y),out1=rr(p.xz,PK,.26);
  // 邊上一圈細接點
  vec2 a=abs(p.xz);float along=a.x-PK.x>a.y-PK.y?p.z:p.x,row=abs(out1+.17);
  float pad=smoothstep(.055+e,.055,row)*smoothstep(.03+e,.03,abs(fract(along*8.)-.5)/8.)*top*(1.-frame)*step(min(PK.x-a.x,PK.y-a.y),.3)*smoothstep(.42,.36,max(a.x-PK.x+.3,0.)+max(a.y-PK.y+.3,0.));
  float seam=exp(-pow((seat+.16)*24.,2.))*top*(1.-frame);
  float line=rim(p.xz,PK,.26,p.y-Y0,rd.xz,e)+rim(p.xz,vec2(3.32,2.82),.27,p.y-Y0-.1,rd.xz,e)*1.3;
  float rough=clamp(length(fwidth(n))*5.,0.,1.),ndv=max(dot(n,-rd),0.),fr=.05+.6*pow(1.-ndv,5.)*(1.-.7*rough),ao=clamp(chipMap(p+n*.05)/.05,0.,1.);vec3 r=reflect(rd,n),env=studio(r,rough)*ao*ao,c;
  if(uDark>.5){
    env+=mirror(p,r)*2.;
    c=(mix(cBody*.7,cBody*1.5,frame)+light(p.xz,3.)*.16)*(.4+.6*ao);
    c+=env*mix(fr,.10+.5*fr,frame);
    c+=mix(cLine,cCore,.4)*line*(.5+.5*uDock);
    c+=pad*cLine*(.12+.6*uDock)+seam*mix(cLine,cCore,uDock*.4)*(.26+2.2*uDock);
  }else{
    float s=shade(p.xz+vec2(.7,-.55),3.);
    c=mix(mix(cBody,cSky,.38),cBody,frame)*(.72+.28*n.y)*(1.-.5*s)*(.72+.28*ao);
    c=mix(c,cLine,pad*(.38+.4*uDock));c=mix(c,mix(cLine,cHalo*.35,uDock),seam*(.4+.6*uDock));
    c=mix(mix(c,env,fr*.6),vec3(1.),line*.5);
  }
  vec4 q=uVP*vec4(p,1.);gl_FragDepth=clamp(q.z/q.w*.5+.5,0.,1.);o=vec4(c*cov,cov);
}
void main(){if(vSB.w<0.)chipColor();else tileColor();}`,O=w+`
uniform vec3 cPathA,cPathB;
layout(location=0) in vec3 aP;layout(location=1) in vec4 iA;layout(location=2) in vec4 iB;layout(location=3) in vec4 iC;layout(location=4) in vec4 iK;
uniform vec2 uRes;out vec2 vU,vN;out float vS;flat out vec4 vC,vK;flat out float vL,vW;
void main(){
  vK=iK;
  if(iK.x<0.){
    vec3 p=vec3(aP.x*30.,${(-.78).toFixed(3)},aP.y*30.);
    vU=p.xz;vS=p.y;gl_Position=uVP*vec4(p,1.);return;
  }
  vec4 a=uVP*vec4(iA.xyz,1.),b=uVP*vec4(iB.xyz,1.);vec2 A=a.xy/a.w*uRes*.5,B=b.xy/b.w*uRes*.5,d=B-A;float L=max(length(d),.01);d/=L;
  float w=iA.w/(uPix*a.w),W=max(w,.6)*2.5+1.5,al=aP.x*.5+.5;
  vec2 P=mix(A,B,al)+d*aP.x*W+vec2(-d.y,d.x)*aP.y*W;vec4 q=mix(a,b,al);
  vU=vec2(al*L+aP.x*W,aP.y*W);vL=L;vW=max(w,.6);
  vec3 color=iK.x==0.?(iC.r==1.?cPathA:iC.r==2.?cPathB:cLine):iC.rgb;
  vC=vec4(color,iC.a*min(1.,w/.6));vS=mix(iB.w,iK.w,clamp(vU.x/L,0.,1.));
  vN=P/(uRes*.5);gl_Position=vec4(vN*q.w,q.z,q.w);
}`,k=w+E+`
vec4 floorColor(vec3 vP){
  vec2 p=vP.xz;
  float keep=smoothstep(1.,.3,length(vec2(dot(p,uAx.xy)/6.5,(dot(p,uAx.zw)*.527-1.25)/4.)));
  if(keep==0.)return vec4(cBg,1.);
  float d=rr(p,PK,.26);
  if(uDark>.5){
    vec3 rd=normalize(vP-uCam),r=vec3(rd.x,-rd.y,rd.z);
    vec3 c=cBg+keep*(cSky*.30*exp(-max(d,0.)*.7)+light(p,4.)*.16+mirror(vP,r)*.07);
    c*=mix(1.,.35+.65*smoothstep(-.1,1.1,d),keep);
    c+=keep*mix(cLine,cHalo,.5)*uDock*exp(-max(d,0.)*1.1)*.15;
    return vec4(c,1.);
  }else{
    float s=shade(p+vec2(.9,-.7),3.4);
    vec3 c=cBg*(1.-keep*.30*s)*(1.-keep*.34*exp(-max(d,0.)*3.2));
    c+=keep*light(p,4.)*.05;
    return vec4(c,1.);
  }
}in vec2 vU,vN;in float vS;flat in vec4 vC,vK;flat in float vL,vW;uniform float uBurst;out vec4 o;
void main(){
  if(vK.x<0.){o=floorColor(vec3(vU.x,vS,vU.y));return;}
  float x=clamp(vU.x,0.,vL),d=length(vU-vec2(x,0.)),core=smoothstep(vW+.7,max(vW-.7,0.),d),halo=exp(-d*d/(vW*vW*3.5));
  if(vK.x<.5){ // 走線：iK=(0,每秒幾段,相位,終點長度)
    float y=fract(vK.y*uTime+vK.z-vS/7.)*7.,g=exp(-y*2.2)+exp(-pow((vS-uBurst*9.)*1.1,2.))*step(0.,uBurst)*1.3*exp(-uBurst*.7);
    float fade=smoothstep(7.2,.6,vS)*smoothstep(1.02,.62,length(vN));
    float a=(core*.13+(core*.62+halo*.12)*g)*fade*vC.a;
    o=uDark>.5?vec4(vC.rgb*a+cCore*core*g*g*fade*.18,0.):vec4(vC.rgb,1.)*clamp(a*1.25,0.,1.);
  }else{ // 光點：頭亮尾淡
    float s=x/vL,a=pow(s,2.2)*vC.a*smoothstep(1.,.74,vN.y);
    o=uDark>.5?vec4((mix(vC.rgb,cCore,core*s*.7)*core*1.25+mix(vC.rgb,cHalo,.6)*halo*.4)*a,0.):vec4(vC.rgb,1.)*clamp((core+halo*.25)*a,0.,1.);
  }
}`,A=`#version 300 es
precision highp float;layout(location=0) in vec3 aP;layout(location=1) in vec4 iP;layout(location=2) in vec4 iC;out vec2 vU;flat out vec4 vC;
void main(){vU=aP.xy*2.;vC=iC;gl_Position=vec4((iP.xy+aP.xy*iP.z*2.)/vec2(10.,8.),0.,1.);}`,j=`#version 300 es
precision highp float;in vec2 vU;flat in vec4 vC;out vec4 o;void main(){float g=exp(-dot(vU,vU)*1.4);o=vC*g;}`,M=`#version 300 es
precision highp float;layout(location=0) in vec3 aP;out vec2 vU;void main(){vU=aP.xy*.5+.5;gl_Position=vec4(aP.xy,0.,1.);}`,N=`#version 300 es
precision highp float;in vec2 vU;uniform sampler2D uTex;uniform vec2 uPx;uniform float uKnee;out vec4 o;
void main(){vec3 c=texture(uTex,vU).rgb*.5+.125*(texture(uTex,vU+uPx).rgb+texture(uTex,vU-uPx).rgb+texture(uTex,vU+vec2(uPx.x,-uPx.y)).rgb+texture(uTex,vU+vec2(-uPx.x,uPx.y)).rgb);
if(uKnee>0.){float l=max(max(c.r,c.g),c.b);c*=smoothstep(uKnee*.35,uKnee*1.6,l);c=min(c,vec3(6.));}o=vec4(c,1.);}`,P=`#version 300 es
precision highp float;in vec2 vU;uniform sampler2D uTex;uniform vec2 uPx;uniform float uKnee;out vec4 o;
void main(){vec2 p=uPx;vec3 c=texture(uTex,vU+vec2(p.x,0.)).rgb+texture(uTex,vU-vec2(p.x,0.)).rgb+texture(uTex,vU+vec2(0.,p.y)).rgb+texture(uTex,vU-vec2(0.,p.y)).rgb;c*=2.;
c+=texture(uTex,vU+p).rgb+texture(uTex,vU-p).rgb+texture(uTex,vU+vec2(p.x,-p.y)).rgb+texture(uTex,vU+vec2(-p.x,p.y)).rgb;o=vec4(c/12.*uKnee,1.);}`,F=`#version 300 es
precision highp float;precision highp int;in vec2 vU;uniform sampler2D uTex;out vec4 o;
vec3 downTexel(vec2 p,vec2 size,vec2 px){
  vec2 u=(clamp(p,vec2(0),size-1.)+.5)/size;
  vec3 c=texture(uTex,u).rgb*.5+.125*(texture(uTex,u+px).rgb+texture(uTex,u-px).rgb
    +texture(uTex,u+vec2(px.x,-px.y)).rgb+texture(uTex,u+vec2(-px.x,px.y)).rgb);
  return vec3(unpackHalf2x16(packHalf2x16(c.rg)),unpackHalf2x16(packHalf2x16(vec2(c.b,0))).x);
}
void main(){
  ivec2 base=textureSize(uTex,0);vec2 size=vec2(base/2),px=1./vec2(base);
  vec2 p=vU*size-.5,i=floor(p),f=fract(p);
  // 上採樣的核是 (1,2,1) 的外積，中心再扣 4。每個低解析度 texel 只取一次。
  vec4 wx=vec4(1.-f.x,2.-f.x,1.+f.x,f.x),wy=vec4(1.-f.y,2.-f.y,1.+f.y,f.y);
  vec4 cx=vec4(0.,1.-f.x,f.x,0.),cy=vec4(0.,1.-f.y,f.y,0.);
  vec3 c=vec3(0);
  for(int y=0;y<4;y++)for(int x=0;x<4;x++)
    c+=downTexel(i+vec2(x-1,y-1),size,px)*(wx[x]*wy[y]-4.*cx[x]*cy[y]);
  o=vec4(texelFetch(uTex,ivec2(gl_FragCoord.xy),0).rgb+c/12.*.72,1.);
}`,I=`#version 300 es
precision highp float;in vec2 vU;uniform sampler2D uTex,uBloom;uniform float uDark,uGlow,uShow;uniform vec3 uBack;out vec4 o;
void main(){
  vec2 q=abs(vU-.5)*2.;vec3 c=texture(uTex,vU).rgb;if(uGlow>0.)c+=texture(uBloom,vU).rgb*uGlow*mix(1.,smoothstep(1.,.76,q.x)*smoothstep(1.,.76,q.y),uShow);
  float v=smoothstep(1.,.955,q.x)*smoothstep(1.,.955,q.y)*smoothstep(1.38,1.06,length(q*vec2(1.,.92)));
  v=mix(1.,v,uShow);
  float l=max(max(c.r,c.g),c.b);if(uDark>.5&&l>.62){float k=.62+.38*(1.-exp(-(l-.62)/.62));c=mix(c*k/l,vec3(k),.32*smoothstep(1.2,5.,l));}
  c=clamp(c,0.,1.);c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
  // 跟底色一樣的地方就是透明：剛好補回底色所需的最小不透明度，所以放在什麼背景上都沒有方框
  c=mix(uBack,c,v);vec3 d=c-uBack,k=max(abs(d)-.4/255.,0.)/mix(max(uBack,.004),max(1.-uBack,.004),step(0.,d));float a=min(1.,ceil(max(k.r,max(k.g,k.b))*255.)/255.);
  float g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));o=vec4(clamp(d+a*uBack+(g-.5)/255.*step(.002,a),0.,a),a);
}`,L=(e,t)=>{let n=new Float32Array(16);for(let r=0;r<4;r++)for(let i=0;i<4;i++)n[r*4+i]=e[i]*t[r*4]+e[4+i]*t[r*4+1]+e[8+i]*t[r*4+2]+e[12+i]*t[r*4+3];return n},R=e=>{let t=Math.hypot(...e)||1;return e.map(e=>e/t)},z=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],B=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2];function V(e,t,n,r,i){let a=Math.sin(n/2),o=Math.cos(n/2),s=Math.sin(r/2),c=Math.cos(r/2),l=e*a,u=t*a;return i[0]=c*l+s*u,i[1]=s*o,i[2]=c*u-s*l,i[3]=c*o,i}var H={dark:{bg:`#05080F`,trail:`#BFE0FF`,core:`#FFFFFF`,horizon:`#0D3355`,halo:`#3E86D8`,hot:`#FF9077`,warm:`#F5BE68`,body:`#0A101B`,t:[`#8FB4FF`,`#5FD4E8`,`#D2AAF7`,`#7FDDB1`]},light:{bg:`#F1F4F8`,trail:`#3E5F86`,core:`#0D1524`,horizon:`#C9D8E8`,halo:`#8FB2DC`,hot:`#B23C27`,warm:`#8C5806`,body:`#FFFFFF`,t:[`#2F53A0`,`#0A6F88`,`#75409D`,`#1C6E4D`]}};function ee(e,t){let n=H[t?`dark`:`light`],r=e.appendChild(document.createElement(`i`));r.style.cssText=`position:absolute;visibility:hidden`;let i=(e,t)=>{r.style.color=`var(${e}, ${t})`;let n=getComputedStyle(r).color,i=(n.match(/-?[\d.]+(e-?\d+)?/gi)??[0,0,0]).slice(0,3).map(Number),a=/^color\(/.test(n)?1:255;return i.map(e=>(e=y(e/a))<=.04045?e/12.92:((e+.055)/1.055)**2.4)},a={bg:i(`--c-bg`,n.bg),trail:i(`--c-trail`,n.trail),core:i(`--c-core`,n.core),sky:i(`--sky-horizon`,n.horizon),halo:i(`--sky-halo`,n.halo),hot:i(`--topic-robotics`,n.hot),warm:i(`--topic-drl`,n.warm),body:i(`--c-surface`,n.body),t:[`hpc`,`cv`,`generative`,`language`].map((e,t)=>i(`--topic-${e}`,n.t[t]))};return r.remove(),a}function U(){let e=v(12),t=[0,0,0,0,0,0,0,0,0,0,0,0,-1,0,0,0],r=-.775,i=(e,n,i,a,o,s)=>t.push(e[0],r,e[1],.0105,n[0],r,n[1],i,Math.floor(Math.fround(s)*7.99)%4,0,0,s,0,o[0],o[1],a);for(let[t,r,a]of[[2.85,3.72,(e,t)=>[t,e]],[2.85,3.72,(e,t)=>[-t,e]],[3.35,3.22,(e,t)=>[e,t]],[3.35,3.22,(e,t)=>[e,-t]]])for(let o=-t;o<t-.2;){let s=3+Math.floor(e()*3),c=.12,l=o+(s-1)*c/2,u=l>0?1:-1,d=.4+(t-Math.abs(l))*.62,f=.2+Math.abs(l)*.72;for(let l=0;l<s&&o<t;l++,o+=c){let t=d+(u>0?s-1-l:l)*c*.414,p=[(7+Math.floor(e()*5))/n,e()],m=.45+e()*.5,h=[a(o,r),a(o,r+t),a(o+u*f,r+t+f),a(o+u*f,r+11)],g=t,_=t+f*1.414,v=_+11-t-f;i(h[0],h[1],0,g,p,m),i(h[1],h[2],g,_,p,m),i(h[2],h[3],_,v,p,m)}o+=.22+e()*.3}return new Float32Array(t)}var W=40,G=200,te=260,K,ne,q=[`uVP`,`uCam`,`uPix`,`uSlab`,`uTime`,`uDock`,`uBurst`,`uRes`,`uPlanOn`];function J(e){let t=e.getContext(`webgl2`,{alpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!1});if(!t)return null;let n=!!t.getExtension(`EXT_color_buffer_float`)||!!t.getExtension(`EXT_color_buffer_half_float`),r=t.getExtension(`KHR_parallel_shader_compile`),i=(e,n)=>{let r=t.createShader(e);return t.shaderSource(r,n),t.compileShader(r),r},a=(e,n)=>{let r=t.createProgram();return r.parts=[i(t.VERTEX_SHADER,e),i(t.FRAGMENT_SHADER,n)],r.parts.forEach(e=>t.attachShader(r,e)),t.linkProgram(r),r},o={surface:a(T,D),line:a(O,k),plan:a(A,j),down:a(M,N),up:a(M,P),last:a(M,I)};n&&(o.tail=a(M,F)),t.flush();let s=Object.values(o),c=()=>!r||s.every(e=>t.getProgramParameter(e,r.COMPLETION_STATUS_KHR)),l=()=>{for(let[e,n]of Object.entries(o)){if(!t.getProgramParameter(n,t.LINK_STATUS))return t.isContextLost()||console.warn(`hcsmoe: ${e}`,t.getProgramInfoLog(n),...n.parts.map(e=>t.getShaderInfoLog(e))),!1;n.u={},n.values={};for(let e=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);e--;){let{name:r}=t.getActiveUniform(n,e);n.u[r]=t.getUniformLocation(n,r)}n.paletteKeys=Object.keys(n.u).filter(e=>e[0]===`c`||e===`uDark`||e===`uBack`),n.frameKeys=q.filter(e=>n.u[e]),n.u.uAx&&(t.useProgram(n),t.uniform4fv(n.u.uAx,ae))}return t.useProgram(o.up),t.uniform1f(o.up.u.uKnee,.72),t.useProgram(o.last),t.uniform1i(o.last.u.uBloom,1),t.depthFunc(t.LEQUAL),t.cullFace(t.BACK),!0},u=(e,n=t.STATIC_DRAW,r=t.ARRAY_BUFFER)=>{let i=t.createBuffer();return t.bindBuffer(r,i),t.bufferData(r,e,n),i},d=[];for(let e=0;e<8;e++)d.push(e&1?1:-1,e&2?1:-1,e&4?1:-1);let f=u(new Float32Array(d)),p=u(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0])),m=new Uint8Array([2,3,0,3,1,0,4,5,7,4,7,6,4,6,0,6,2,0,1,3,7,1,7,5,1,5,0,5,4,0,2,6,7,2,7,3]),h=(e,n,r)=>{let i=t.createVertexArray();if(t.bindVertexArray(i),t.bindBuffer(t.ARRAY_BUFFER,e),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,0,0),n){t.bindBuffer(t.ARRAY_BUFFER,n);let e=r.reduce((e,t)=>e+t)*4,i=0;r.forEach((n,r)=>{t.enableVertexAttribArray(r+1),t.vertexAttribPointer(r+1,n,t.FLOAT,!1,e,i),t.vertexAttribDivisor(r+1,1),i+=n*4})}return i},g=new Float32Array(8e3),_=new Float32Array(te*16),v=new Float32Array(3200),y=ne??=U(),b=new Float32Array(8040);b.set([0,-.59,0,3.8,.24,3.3]),b[29]=-1;let x={tile:u(b,t.DYNAMIC_DRAW),line:u(_,t.DYNAMIC_DRAW),plan:u(v,t.DYNAMIC_DRAW),path:u(y)},S=h(f,x.tile,[3,3,4,4,4,4,4,4,4,4,2]);u(m,t.STATIC_DRAW,t.ELEMENT_ARRAY_BUFFER);let C={surface:S,line:h(p,x.line,[4,4,4,4]),path:h(p,x.path,[4,4,4,4]),plan:h(p,x.plan,[4,4]),quad:h(p)},w=n?t.RGBA16F:t.RGBA8,E=(e,n,r,i)=>{let a=t.createTexture();t.bindTexture(t.TEXTURE_2D,a),t.texStorage2D(t.TEXTURE_2D,r||1,w,e,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,r?t.LINEAR_MIPMAP_LINEAR:t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);let o=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,o),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,a,0);let s=null;return i&&(s=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,s),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,e,n),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,s)),{tex:a,fb:o,w:e,h:n,px:[1/e,1/n],free(){t.deleteTexture(a),t.deleteFramebuffer(o),s&&t.deleteRenderbuffer(s)}}},L=E(160,128,5),R=[],z=null,B=null,V=0,H=0,ee=null,G=()=>{for(let e of R)e.free();R.length=0,B?.free(),B=null},K=(e,t)=>e===V&&t===H?!1:(V=e,H=t,z?.free(),G(),z=E(e,t,0,!0),!0),J=(e,n,r)=>{let i=e.values[n];if(Object.is(i,r)||typeof r!=`number`&&i&&r.every((e,t)=>Object.is(e,i[t])))return;let a=e.u[n];typeof r==`number`?t.uniform1f(a,r):n===`uVP`?t.uniformMatrix4fv(a,!1,r):r.length===2?t.uniform2fv(a,r):t.uniform3fv(a,r),e.values[n]=r},Y=(e,n,r)=>{if(t.useProgram(e),e.palette!==n){for(let t of e.paletteKeys)J(e,t,n[t]);e.palette=n}for(let t of e.frameKeys)J(e,t,r[t])},X=(e,n,r,i=0)=>{t.bindBuffer(t.ARRAY_BUFFER,e),t.bufferSubData(t.ARRAY_BUFFER,i,n,0,r)},Z=()=>t.drawArrays(t.TRIANGLE_STRIP,0,4);return{gl:t,compiled:c,check:l,size:K,draw:function(r){let{set:i,colors:a,nT:s,nL:c,nP:l,hasLight:u,show:d}=r;if(i.uPlanOn=Number(u),a.uDark){if(!R.length)for(let e=0,t=V,r=H;e<6&&Math.min(t,r)>12;e++){let i=t>>1,a=r>>1;if(n&&e&&(e===5||Math.min(i,a)<=12)){B=E(t,r);break}R.push(E(i,a)),t=i,r=a}}else G();t.bindTexture(t.TEXTURE_2D,L.tex),u&&(t.bindFramebuffer(t.FRAMEBUFFER,L.fb),t.viewport(0,0,L.w,L.h),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),X(x.plan,v,l*8),t.useProgram(o.plan),t.bindVertexArray(C.plan),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,l),t.disable(t.BLEND),t.generateMipmap(t.TEXTURE_2D)),t.bindFramebuffer(t.FRAMEBUFFER,z.fb),t.viewport(0,0,V,H),t.clearColor(...a.cBg,1),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),Y(o.line,a,i),t.bindVertexArray(C.path),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,y.length/16),t.enable(t.DEPTH_TEST),t.enable(t.CULL_FACE),s&&X(x.tile,g,s*W,160),Y(o.surface,a,i),t.bindVertexArray(C.surface),t.drawElementsInstanced(t.TRIANGLES,m.length,t.UNSIGNED_BYTE,0,s+1),t.disable(t.CULL_FACE),c&&(t.depthMask(!1),X(x.line,_,c*16),t.useProgram(o.line),t.bindVertexArray(C.line),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,c),t.depthMask(!0)),t.disable(t.DEPTH_TEST),t.disable(t.BLEND),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.DEPTH_ATTACHMENT]),t.bindVertexArray(C.quad);let f=R.length?.46:0,p=L.tex;if(f){t.useProgram(o.down);let e=z;for(let n of R)t.bindFramebuffer(t.FRAMEBUFFER,n.fb),t.viewport(0,0,n.w,n.h),J(o.down,`uPx`,e.px),J(o.down,`uKnee`,e===z?.5:0),t.bindTexture(t.TEXTURE_2D,e.tex),Z(),e=n;if(B&&(t.bindFramebuffer(t.FRAMEBUFFER,B.fb),t.viewport(0,0,B.w,B.h),t.useProgram(o.tail),t.bindTexture(t.TEXTURE_2D,e.tex),Z(),e=B),R.length>1){t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.useProgram(o.up);for(let n=R.length-2;n>=0;n--){let r=R[n];t.bindFramebuffer(t.FRAMEBUFFER,r.fb),t.viewport(0,0,r.w,r.h),J(o.up,`uPx`,e.px),t.bindTexture(t.TEXTURE_2D,e.tex),Z(),e=r}t.disable(t.BLEND)}p=e.tex}(e.width!==V||e.height!==H)&&(e.width=V,e.height=H),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,V,H),Y(o.last,a,i),J(o.last,`uGlow`,f),J(o.last,`uShow`,d),t.bindTexture(t.TEXTURE_2D,z.tex),ee!==p&&(t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,p),t.activeTexture(t.TEXTURE0),ee=p),Z()},tileData:g,lineData:_,planData:v,dims:()=>[V,H],dispose(){t.getExtension(`WEBGL_lose_context`)?.loseContext()}}}function Y(e){let{slot:t,parent:r,ts:a,tf:m,td:_,sig:v,tint:C,go:w,drop:T,lean:E,events:D}=e,O=Array.from({length:90},(e,t)=>t),k=[0,1,2].map(e=>O.map(n=>t(e,n))),A=k[2].map(([e,t])=>!(e>-2.4&&e<2.4&&t<1.9)),j=Array.from({length:30},(e,t)=>o.indexOf(t)),M=E.map(([,,e,t])=>{let n=Math.hypot(e,t);return[e/n,t/n]}),N=[0,1,2].map(()=>new Float32Array(90)),P=N.map(()=>new Float32Array(90)),F=[1,0,-1,-2,-3].map(e=>({gen:e,t:void 0,slab:0,poses:[],pairs:[]})),I=[],L=[],R=[],z=(e,t)=>R[t]-R[e],B=[0,0,0],H=[0,0,0],ee=[0,0,0],U=T.map((e,t)=>({at:e,n:t,after:!0}));m.forEach((e,t)=>U.push({at:e,n:60+t,after:!1})),U.sort((e,t)=>e.at-t.at||Number(e.after)-Number(t.after));let K=new Uint8Array(O.length),ne=[];for(let e of U){if(K[e.n]=1,!e.after){let t=(e.n-60)*2;K[i[t]]=K[i[t+1]]=0}e.nodes=O.filter(e=>K[e])}function q(e){let t=0,n=U.length;for(;t<n;){let r=t+n>>1,i=U[r];(i.after?i.at<e:i.at<=e)?t=r+1:n=r}return t?U[t-1].nodes:ne}let J=e=>{let t=s+.045*Math.sin(4*Math.PI*e/n);if(e>p){let n=(e-p)/.8499999999999996,r=n<.2?-.05*Math.sin(n/.2*Math.PI*.5):b(-.05,1,((n-.2)/.8)**2.4);t=b(t,.105,Math.min(1,n>=1?1:r))}for(let r=h;e>r;r+=n)t-=u*S((e-r)/.62);return t};function Y(e,t){let n=t.poses[e]??={t:void 0,p:[0,0,0],q:[0,0,0,1],a:1,heat:0,grow:0},r=t.t;if(n.t===r)return n;n.t=r;let i=e<60?0:e<75?1:2,[a,o]=k[i][e],s=0;for(let t=i;t<2;t++)if(r>w[t][e]){let n=S((r-w[t][e])/1.1),[i,c]=k[t+1][e],l=Math.hypot(i-a,c-o);s+=.42*Math.sin(Math.PI*n)*x(.75,1.7,l),a=b(a,i,n),o=b(o,c,n)}let l=t.slab+s,u=0;if(n.a=1,n.heat=0,n.grow=0,e>=60){let t=e-60,i=(r-_[t])/.55;l+=c*(1-y(i)**2.2)-.05*Math.sin(Math.PI*y((i-1)/.5)),n.heat=Math.exp(-(r-m[t])/.7),n.grow=.12*Math.exp(-(r-m[t])/.16)}else if(r<T[e]+1.2){let t=y((r-T[e])/1.15),i=1-(1-t)**3;l+=1.9*(1-i),n.a=x(0,.6,t),u=.35*(1-i)}return n.p[0]=a,n.p[1]=l,n.p[2]=o,V(M[e][0],M[e][1],u+.011,0,n.q),n}let X=(e,t)=>{for(;r[e]>=0&&t>=m[r[e]-60];)e=r[e];return e};function Z(e,t){let n=t.pairs[e]??={t:void 0,A:{p:[0,0,0],q:[0,0,0,1]},B:{p:[0,0,0],q:[0,0,0,1]}},r=t.t;if(n.t===r)return n;n.t=r;let o=i[2*e],s=i[2*e+1],l=(r-a[e])/f,{A:u,B:d}=n,[p,m,h]=Y(o,t).p,[g,_,v]=Y(s,t).p,[C,w]=k[e<15?1:2][60+e],T=S(l/.86),E=Math.hypot(g-p,v-h),D=Math.atan2(v-h,g-p),O=Math.round(D/(Math.PI/2))*(Math.PI/2),A=S(y(l/.6)),j=b(D,O,A),M=l<.6?b(E,1,A):1-S((l-.6)/.4),N=S(l/.62),P=b((p+g)/2,C,T),F=b((h+v)/2,w,T),I=Math.cos(j),L=Math.sin(j),R=c*N+.18*Math.sin(Math.PI*y(l/.75)),z=.4*Math.sin(Math.PI*y(l/.66));return u.p[0]=P-I*M/2,u.p[1]=m+R,u.p[2]=F-L*M/2,d.p[0]=P+I*M/2,d.p[1]=_+R,d.p[2]=F+L*M/2,V(L,-I,z,0,u.q),V(L,-I,-z,0,d.q),n.u=l,n.k=.34*x(.42,.7,l)*(1-x(.8,1,l))+.12*x(.8,1,l),n.heat=x(.44,.66,l),n}let Q=(e,t)=>{let n=r[e]-60;if(n>=0&&t.t>=a[n]){let r=Z(n,t);return(i[2*n]===e?r.A:r.B).p}return Y(e,t).p};return function(e,t,o,s){for(let t of F){let r=e-t.gen*n;t.t!==r&&(t.t=r,t.slab=J(r),t.live=q(r))}for(let e=0;e<N.length;e++)N[e].fill(0),P[e].fill(9);let{tileData:c,lineData:u,planData:f}=t,m=0,h=0,_=0,S=!1,w=(e,t,n,r,i,a,o,s,c)=>{if(m>=te||c<.01)return;let l=m++*16;u[l]=e,u[l+1]=t,u[l+2]=n,u[l+3]=o,u[l+4]=r,u[l+5]=i,u[l+6]=a,u[l+7]=0,u.set(s,l+8),u[l+11]=c,u[l+12]=1,u[l+13]=0,u[l+14]=0,u[l+15]=0};for(let t=1;t>=-1;t--){let r=0,i=D.length;for(;r<i;){let a=r+i>>1;e-D[a].te-t*n>1.8?r=a+1:i=a}for(let i=r;i<D.length;i++){let r=D[i],a=e-r.te-t*n;if(a<-.8)break;let s=r.gen+t;if(s>1)continue;let c=F[1-s],u=c.t;for(let e of r.hit){let t=X(e,u),[n,r,i]=Q(t,c),d=r+l/2;if(a<.13){let e=d-a*11;w(n,Math.max(d,e+1.5),i,n,Math.max(d,e),i,.0115,o.trail,x(-.8,-.45,a))}if(a>0&&s>=-1){let e=N[s+1];e[t]+=Math.exp(-a/.42)*Math.min(1,a*14),P[s+1][t]=Math.min(P[s+1][t],a)}if(u<8.15&&a>.1){let t=b(.58,1,x(1.7,7,u)),c=(a-.1)/.42,d=y(n*t,-2.6,2.6),f=y(i*b(.82,1,x(1.7,4,u)),-2.1,2.1),p=.125,m=r-l/2;if(c<1.6){let t=y(c-.6),r=y(c);w(b(n,d,t),b(m,p,t),b(i,f,t),b(n,d,r),b(m,p,r),b(i,f,r),.012,o.t[C[e]],x(1.6,1,c))}if(c>.9&&s>=0){let e=y(Math.round(d+2.5),0,5)+6*y(Math.round(f+2),0,4),t=a-.48;t>0&&(N[s][j[e]]+=.8*Math.exp(-t/.4)*Math.min(1,t*14))}}}}}let T=(e,t,n,r,i,a,s,c)=>{let l=.42+.05*Math.max(0,t-d),u=h++*8;f[u]=e,f[u+1]=n,f[u+2]=l,f[u+3]=0;for(let e=0;e<3;e++)f[u+4+e]=(r[e]*i+o.hot[e]*a*.35)*c;f[u+7]=s*c,S||=c!==0},E=(e,t,n,r,i,a,o,c,l,u,d,f)=>{let p=e.p,m=t.p,h=e!==t,g=c>.02||u<1,v=h?.6:g?.54:.465,y=h?.34:g?.26:.095,b=Math.max(p[0],m[0]),x=Math.max(p[1],m[1]),S=Math.max(p[2],m[2]),C=(Math.min(p[0],m[0])+b)/2,w=(Math.min(p[1],m[1])+x)/2,T=(Math.min(p[2],m[2])+S)/2,E=I[_]??=new Float32Array(W);E[0]=C,E[1]=w,E[2]=T,E[3]=b-C+v,E[4]=x-w+y,E[5]=S-T+v,E.set(p,6),E[9]=1,E.set(m,10),E[13]=1,E.set(e.q,14),E.set(t.q,18),E.set(d,22),E[25]=0,E.set(f,26),E[29]=+!!h,E[30]=r,E[31]=i,E[32]=c,E[33]=u,E.set(n,34),E[37]=l,E[38]=a,E[39]=o,R[_]=(C-s[0])**2+(w-s[1])**2+(T-s[2])**2,L[_]=_,_++};for(let e of F){let{gen:t,t:n}=e,s=N[t+1],c=P[t+1];for(let l of e.live){let u=r[l]-60;if(u>=0&&n>=a[u]){if(i[2*u]!==l)continue;let t=i[2*u+1],{A:n,B:r,u:a,heat:d,k:f}=Z(u,e),p=x(.62,.98,a),m=v[60+u];for(let e=0;e<3;e++)B[e]=b(v[l][e],m[e],p),H[e]=b(v[t][e],m[e],p);let h=.75*x(-.05,.25,a),g=s[l]+h,_=s[t]+h,y=o.t[C[l]];E(n,r,y,g,_,c[l],1,d,f,1,B,H),T(n.p[0],n.p[1],n.p[2],y,.16+.4*g,d*.5,.5,1),T(r.p[0],r.p[1],r.p[2],y,.16+.4*_,d*.5,.5,1);continue}if(t<-1&&!A[l])continue;let d=Y(l,e),[f,m,h]=d.p;if(m<-.65)continue;let _=u>=0?.75*x(a[u]-.45,a[u]+.1,n):0,y=(s?s[l]:0)+_+(l>=60?.3*d.heat:0),S=o.t[C[l]];E(d,d,S,y,y,c?c[l]:9,n<p?1:b(1,.4,x(9.799999999999999,11.799999999999999,n)),d.heat,d.grow,d.a,v[l],ee),t>=0&&n<g&&T(f,m,h,S,.16+.4*y,d.heat*.5,.5,d.a*(1-x(9.1,9.95,n)))}}L.length=_,L.sort(z);let O=Math.min(_,G);for(let e=0;e<O;e++)c.set(I[L[e]],e*W);return{nT:O,nL:m,nP:h,hasLight:S,slab:F[1].slab}}}var X=.5,Z=.555,Q=34,re=13.7;function ie(e,t,r){let i=2*Math.PI*e/n,a=X+.05*Math.sin(i),o=Z+.018*Math.cos(i),s=[0,.7,.1],c=Q*(1.06-.06*r),l=[s[0]+c*Math.sin(a)*Math.cos(o),s[1]+c*Math.sin(o),s[2]+c*Math.cos(a)*Math.cos(o)],u=R(l.map((e,t)=>e-s[t])),d=R(z([0,1,0],u)),f=z(u,d),p=re/2/Q*Math.max(1,t/1.6),m=p/t,h=[d[0],f[0],u[0],0,d[1],f[1],u[1],0,d[2],f[2],u[2],0,-B(d,l),-B(f,l),-B(u,l),1];return{eye:l,vp:L([1/p,0,0,0,0,1/m,0,0,0,0,-94/54,-1,0,0,-2960/54,0],h),ty:m}}var ae=[Math.cos(X),-Math.sin(X),-Math.sin(X),-Math.cos(X)];function oe(i,a={}){let{theme:o=null,quality:c=`auto`,start:l=-.4,time:u=null,fade:d=!0,reducedMotion:f=null}=a,p,h=!1,_=new Promise(e=>{p=e}),v=()=>{h||(h=!0,st(),p(!1),b.remove(),i.dispatchEvent(new Event(`fx:gone`)))},b=document.createElement(`canvas`);b.setAttribute(`aria-hidden`,`true`),b.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .9s ease`,getComputedStyle(i).position===`static`&&(i.style.position=`relative`),i.append(b);let S=matchMedia(`(prefers-reduced-motion: reduce)`),w=()=>f??S.matches,T=Y(K??=C()),E=a.transparent===!0,D=!1,O=null,k=null,A=null,j=0,M=0,N=!1,P=E,F=!0,I=u??l,L=null,R=1,z,B=1,V=!0,H=!0,U=!1,W=[],G=0,te=30,ne=0,q=0,X=0,Z=0,Q=8,re=!1,ae=0,oe=4,se=0,ce=0,le=()=>(o??i.closest(`[data-theme]`)?.dataset.theme??(getComputedStyle(i).colorScheme===`light`?`light`:`dark`))!==`light`,ue=()=>{let e=le(),t=ee(i,e),n=(e,t)=>e.every((e,n)=>e===t[n]);return A?.uDark===Number(e)&&Object.keys(t).every(e=>e===`t`?t.t.every((e,t)=>n(e,k.t[t])):n(t[e],k[e]))?!1:(k=t,A={uDark:+!!e,uBack:k.bg.map(e=>e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055),cBg:k.bg,cLine:k.trail,cCore:k.core,cSky:k.sky,cHalo:k.halo,cHot:k.hot,cWarm:k.warm,cBody:k.body,cPathA:k.t[0],cPathB:k.t[1]},!0)},de=()=>{let e=i.clientWidth||1,t=i.clientHeight||1,n=e<560,r=window.devicePixelRatio||1,o=(c===`low`?1:a.maxDpr??(n?Math.min(1.5,r):2))*B;return O.size(Math.max(16,Math.round(e*o)),Math.max(10,Math.round(t*o)))};function et(e=!0){if(E)return!1;let t=V&&de(),r=H&&ue(),i=e||t||r||U;if(U=V=H=!1,!i)return!1;let[a,o]=O.dims(),c=(I%n+n)%n,l=ie(c,a/o,R),u=T(c,O,k,l.eye),f=c-m,h={uVP:l.vp,uCam:l.eye,uPix:2*l.ty/o,uSlab:c>g?s:u.slab,uTime:c,uDock:(f>0?Math.exp(-f*1.7):0)*x(0,.16,f),uBurst:f>0?f:-1,uRes:[a,o]};return O.draw({...u,set:h,colors:A,show:+!!d}),z!==R&&(b.style.opacity=String(x(0,.7,R)),z===void 0&&p(!0),z=R),!0}function tt(){let e=performance.now();et()&&(D=!1,t(b,e))}function nt(e){if(c!==`auto`||te-->0||(W.push(e),G+=e,W.length<40&&G<2500))return;let t=W.sort((e,t)=>e-t)[Math.floor(W.length*.75)],n=G/W.length;W=[],G=0,ae&&ae--,Z=n<18?Z+1:t>24?0:Z,t>70&&++ne>2?v():t<=24?(ne=q=X=0,re&&Z>8&&(Q=8),Z>Q&&(Z=0,re=B<1)&&(B=Math.min(1,B/.8),V=!0)):q&&n>q*.9?++X>1&&(B=Math.min(1,B/.8),q=X=0,t<=70&&(ae=oe,oe*=3),V=!0):B>.55&&(re||!ae||t>70)&&(q=n,X=0,re&&(Q*=3),re=!1,B=Math.max(.55,B*.8),V=!0)}let rt=()=>!P&&u===null&&!w(),it=()=>V||H||U,at=()=>N&&!h&&!E&&F&&!document.hidden;function ot(n){if(j=0,!at()){st();return}let r=rt();if(r){let e=L===null?16:n-L;L=n,I+=Math.min(e,60)/1e3,ce+=e,nt(e)}!h&&(r||it())&&(D||e(b,n))&&(et(r||D)&&D&&(D=!1,t(b,n)),r&&se++),ce>1e3&&(ut.fps=Math.round(se*1e3/ce),se=0,ce=0),$()}function $(){at()&&(rt()||it())?j||=requestAnimationFrame(ot):st()}function st(){cancelAnimationFrame(j),j=0,L=null}function ct(e,t){E&&!t&&(V=H=D=!0),E=t,P=e,e&&(L=null),$()}function lt(){U=!0,$()}let ut={fps:0},dt=new IntersectionObserver(e=>{F=e[e.length-1].isIntersecting,$()}),en=new ResizeObserver(()=>{V=!0,$()}),tn=new MutationObserver(()=>{H=!0,$()}),nn=()=>$(),rn=()=>{w()&&(I=r),L=null,lt()};function an(){M=0,h||(O.compiled()?O.check()?(w()&&u===null&&(I=r),l===1.6&&(b.style.transition=`none`),A=null,z=void 0,N=V=H=!0,tt(),$()):v():M=requestAnimationFrame(an))}let on=e=>{e.preventDefault(),N=!1,cancelAnimationFrame(M),st(),b.style.opacity=`0`,cn=setTimeout(v,4e3)},sn=()=>{clearTimeout(cn),h||((O=J(b))?an():v())},cn=0;if(b.addEventListener(`webglcontextlost`,on),b.addEventListener(`webglcontextrestored`,sn),!(O=J(b)))queueMicrotask(v);else{dt.observe(i),en.observe(i);for(let e=i;e;e=e.parentElement)(e===document.documentElement||e.hasAttribute(`data-theme`))&&tn.observe(e,{attributes:!0,attributeFilter:[`data-theme`,`class`]});document.addEventListener(`visibilitychange`,nn),S.addEventListener(`change`,rn),an()}return{ready:_,pause(e){ct(!0,e===`transparent`)},resume(){ct(!1,!1)},setProgress(e){let t=y(e);R!==t&&(R=t,N&&(b.style.transition=`opacity .15s linear`),lt())},seek(e){I=e,N&&!h&&tt()},stats:()=>({...ut,scale:B,size:O?.dims()}),dispose(){h=!0,st(),cancelAnimationFrame(M),clearTimeout(cn),dt.disconnect(),en.disconnect(),tn.disconnect(),document.removeEventListener(`visibilitychange`,nn),S.removeEventListener(`change`,rn),b.removeEventListener(`webglcontextlost`,on),b.removeEventListener(`webglcontextrestored`,sn),O?.dispose(),b.remove(),p(!1)}}}export{r as STILL,oe as mount};