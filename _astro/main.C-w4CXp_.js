var e=1.6,t=[50,53,15,3,54,31,22,40,20,1,24,36,57,38,14,0,12,26,19,49,48,29,34,7,6,39,47,27,46,23,67,62,61,63,69,9,70,8,64,41,65,55,71,45,44,32,59,18,10,4,30,52,5,28,51,11,17,58,56,37],n=[-1,-1,2,-1,3,5,-1,-1,7,8,0,10,-1,11,-1,-1,15,6,17,-1,-1,19,-1,-1,-1,13,-1,-1,25,-1,18,-1,20,21,-1,22,-1,24,-1,-1,-1,27,29,30,40,32,-1,-1,-1,-1,-1,36,38,-1,-1,41,42,-1,43,44,37,4,39,28,9,23,34,1,12,26,35,14,16,33,31],r=[-1,-1,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,-1,-1,10,-1,-1,-1,-1,12,-1,-1,-1,3,-1,-1,-1,-1,-1,-1,-1,14,-1,15,-1,-1,-1,-1,-1,-1,19,20,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,24,-1,-1,-1,-1,-1,23,-1,8,-1,-1,-1,11,22,21,13,2,5,17,6,27,9,26,29,0,25,4,18,16,28],i=2.05,a=.9,o=.15,s=.185,c=-.5,l=1.2,u=8.35,d=9.2,f=9.35,p=10,m=12,h=e=>()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},g=(e,t=0,n=1)=>e<t?t:e>n?n:e,_=(e,t,n)=>e+(t-e)*n,v=(e,t,n)=>(n=g((n-e)/(t-e)))*n*(3-2*n),y=e=>(e=g(e))<.5?4*e*e*e:1-(2-2*e)**3/2;function b(){let e=h(41),i=(e,t)=>n=>[n%e-(e-1)/2,Math.floor(n/e)-(t-1)/2],a=[i(10,6),i(9,5),i(6,5)],o=[e=>e,e=>n[e],e=>r[e]],s=(e,t)=>a[e](o[e](t)),c=new Int16Array(90).fill(-1),u=[],d=[],f=[],p=[],g=[],_=[];for(let e=0;e<30;e++)c[t[2*e]]=c[t[2*e+1]]=60+e;for(let t of[0,1])[...Array(15).keys()].sort((e,n)=>{let r=s(t+1,60+t*15+e),i=s(t+1,60+t*15+n);return r[0]*.8-r[1]-(i[0]*.8-i[1])}).forEach((n,r)=>{let i=t*15+n,a=t?4.3:.5;u[i]=a+r*.105+e()*.05,d[i]=u[i]+l,f[i]=a+2.55+r*.06+e()*.04});let v=e=>{for(;c[e]>=0;)e=c[e];return e},y=[[1,2],[1,3],[2,3],[1,4],[2,4],[3,4],[2,5],[1,5],[3,5]],b=[...new Set([...Array(90).keys()].map(v))],x=[0,1,0,1,2,0,1,0,3,0,1,2,0,1,0,1,0,2,1,0,1,3,0,1,0,2,1,0,1,0],S=new Map(b.map((t,n)=>{let[r,i]=y[(n*4+Math.floor(n/9))%9];return[t,{a:r+(e()-.5)*.3,b:i+(e()-.5)*.3,c:(n%2?-1:1)*(n%3?.42+e()*.2:1.5+e()*.35),hue:x[n]}]}));for(let t=0;t<60;t++){let n=S.get(v(t)),r=c[t]<0?0:1;p[t]=[n.a+r*(e()-.5)*.34,n.b+r*(e()-.5)*.34,n.c+r*(e()-.5)*.3],g[t]=.5+e(),_[t]=n.hue}for(let e=0;e<30;e++){let n=t[2*e],r=t[2*e+1],i=g[n]+g[r];g[60+e]=i,_[60+e]=_[n],p[60+e]=p[n].map((e,t)=>(e*g[n]+p[r][t]*g[r])/i)}let C=[.5,4.3].map((t,n)=>[...Array(90).keys()].map(r=>{if(o[n+1](r)<0||r>=60+n*15)return 99;let i=s(n+1,r);return t+1.72+.08*Math.hypot(i[0],i[1])+e()*.12})),w=[...Array(60).keys()].map(t=>{let n=a[0](t);return-4+(n[0]+4.5)*.09+(2.5-n[1])*.09+e()*.25}),T=[...Array(90).keys()].map(()=>[(e()-.5)*.022,(e()-.5)*.022,e()-.5,e()-.5]),E=[];for(let t=0;t<112;t++){let n=(t+.15+e()*.7)*14/112,r=+(n>=m),i=e=>!r||w[e]+1.15<n-14,a=()=>{let t;do t=Math.floor(e()*60);while(!i(t));return t},o=a(),s=a();for(;v(s)===v(o);)s=a();E.push({te:n,gen:r,hit:[o,s]})}return{slot:s,parent:c,ts:u,tf:d,td:f,sig:p,weight:g,tint:_,go:C,drop:w,lean:T,events:E}}var x=`#version 300 es
precision highp float;precision highp int;
#define PI 3.14159265
uniform mat4 uVP;uniform vec3 uCam;uniform vec4 uAx;uniform float uPix,uDark,uSlab,uTime,uDock;
uniform vec3 cBg,cLine,cCore,cSky,cHalo,cHot,cWarm,cBody;uniform sampler2D uPlan;
vec2 planUV(vec2 p){return p/vec2(20.,16.)+.5;}
vec3 light(vec2 p,float l){vec2 u=planUV(p),e=exp2(l)*.35/vec2(160.,128.);return .25*(textureLod(uPlan,u+e,l).rgb+textureLod(uPlan,u-e,l).rgb+textureLod(uPlan,u+vec2(e.x,-e.y),l).rgb+textureLod(uPlan,u+vec2(-e.x,e.y),l).rgb);}
float shade(vec2 p,float l){vec2 u=planUV(p),e=exp2(l)*.35/vec2(160.,128.);return .25*(textureLod(uPlan,u+e,l).a+textureLod(uPlan,u-e,l).a+textureLod(uPlan,u+vec2(e.x,-e.y),l).a+textureLod(uPlan,u+vec2(-e.x,e.y),l).a);}
// 攝影棚：後面一條長燈、頭頂一片柔光，其他是夜色（深色）或白棚（淺色）
vec3 studio(vec3 r,float rough){
  vec2 q=r.xz/max(r.y,.07),d=vec2(dot(q,uAx.xy),dot(q,uAx.zw));
  float x=d.y+d.x*.55-1.72-.5*sin(uTime*6.2831853/14.+2.2),strip=(smoothstep(.13,.05,abs(x))+.55*smoothstep(.05,.015,abs(x-.24)))*smoothstep(3.,.3,abs(d.x))*(1.-rough),top=smoothstep(1.,.25,length((d-vec2(-.35,.1))*vec2(.8,1.))),up=smoothstep(-.02,.1,r.y);
  vec3 night=mix(cHalo*.5,cBg,smoothstep(-.1,.6,r.y))+up*(mix(cHalo,cLine,.6)*strip*1.7+cCore*top*2.3*(1.-rough));
  vec3 day=mix(cSky*.72,vec3(1.),smoothstep(-.25,.5,r.y))+up*vec3(strip*.5+top*.6);
  return mix(day,night,uDark);
}
// 倒角上那條亮線自己算：寬度跟著像素走，縮得再小也不會斷成虛線。b 半寬、c 圓角、y 離上緣多高、v 視線
float rim(vec2 p,vec2 b,float c,float y,vec2 v,float e){
  vec2 q=abs(p)-b+c,m=max(q,0.),g=(m.x+m.y>0.?m/max(length(m),1e-4):q.x>q.y?vec2(1,0):vec2(0,1))*sign(p);
  float d=length(m)+min(max(q.x,q.y),0.)-c,w=max(.0085,e*.8),x=length(vec2(d,y)+.006);
  return exp(-x*x/(w*w))*min(1.,.011/w)*(.14+.86*smoothstep(-.1,.8,-dot(g,normalize(v))));
}
// 懸著的那一大片，映在下面的東西上
vec3 mirror(vec3 p,vec3 r){if(r.y<.06||p.y>uSlab-.45)return vec3(0);return light(p.xz+r.xz/r.y*(uSlab-p.y),1.2);}
`,S=x+`
layout(location=0) in vec3 aP;layout(location=1) in vec3 iC;layout(location=2) in vec3 iH;layout(location=3) in vec4 iA;layout(location=4) in vec4 iB;
layout(location=5) in vec4 iQA;layout(location=6) in vec4 iQB;layout(location=7) in vec4 iSA;layout(location=8) in vec4 iSB;layout(location=9) in vec4 iG;layout(location=10) in vec4 iT;layout(location=11) in vec2 iR;
out vec3 vP;flat out vec4 vC,vA,vB,vQA,vQB,vSA,vSB,vG,vT;flat out vec2 vR;
void main(){vP=iC+aP*iH;vC=vec4(iC,length(iH));vA=iA;vB=iB;vQA=iQA;vQB=iQB;vSA=iSA;vSB=iSB;vG=iG;vT=iT;vR=iR;gl_Position=uVP*vec4(vP,1.);}`,C=x+`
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
void main(){
  vec3 rd=normalize(vP-uCam);float t=length(vP-uCam),far=length(vC.xyz-uCam)+vC.w,near=1e9,tn=t;bool hit=false;
  for(int i=0;i<48;i++){float d=map(uCam+rd*t),e=t*uPix;if(d<near*e){near=d/e;tn=t;}if(d<e*.15){hit=true;break;}t+=d;if(t>far)break;}
  if(!hit){if(near>1.)discard;t=tn;}
  float cov=hit?1.:1.-near,e=t*uPix;
  vec3 p=uCam+rd*t;vec2 h=vec2(1,-1)*max(.003,e*.5);
  vec3 n=normalize(h.xyy*map(p+h.xyy)+h.yyx*map(p+h.yyx)+h.yxy*map(p+h.yxy)+h.xxx*map(p+h.xxx));
  map(p);float w=who;bool two=vSB.w>.5;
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
  vec3 env=studio(r,rough)+mirror(p,r)*uDark*1.6;
  if(uDark>.5){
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
    float ao=1.-.62*shade(p.xz+vec2(.25,-.2)*max(uSlab-p.y,0.)*.3,3.)*smoothstep(.2,1.2,uSlab-p.y);
    vec3 glass=mix(cBody,tint,.035+.16*side+.10*side*low)*(.76+.24*n.y+.08*dot(n,normalize(vec3(-.5,.6,.6))))*ao;
    glass=mix(glass,cSky*(.62+.38*n.y)*ao,(1.-power)*.75);
    vec3 ink=mix(tint,cHot,heat*.8);
    glass=mix(glass,ink*(.82),clamp(m.x*(.24+.1*glow)+m.z*(.74+.6*glow)+m.y*(.03+.22*glow)+ring*.45,0.,1.)*min(1.,mix(.55+glow,1.,power)));
    glass=mix(glass,ink,clamp(side*(.10+.45*glow)*(.3+low)+face*glow*.08,0.,.8));
    glass=mix(glass,cHot,clamp(heat*(weld*.95+near2*(.18+.4*side)+side*.25),0.,.95));
    c=mix(mix(glass,env,fr*.9),vec3(1.),line*.55);
  }
  float al=cov*vG.w;vec4 q=uVP*vec4(p,1.);gl_FragDepth=clamp(q.z/q.w*.5+.5,0.,1.);o=vec4(c*al,al);
}`,w=x+`layout(location=0) in vec3 aP;out vec3 vP;void main(){vP=vec3(aP.x*30.,${(-.78).toFixed(3)},aP.y*30.);gl_Position=uVP*vec4(vP,1.);}`,T=`
float rr(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
const vec2 PK=vec2(3.72,3.22);`,E=x+T+`in vec3 vP;out vec4 o;
void main(){
  vec3 rd=normalize(vP-uCam),r=vec3(rd.x,-rd.y,rd.z);vec2 p=vP.xz;float d=rr(p,PK,.26);
  float keep=smoothstep(1.,.3,length(vec2(dot(p,uAx.xy)/6.5,(dot(p,uAx.zw)*.527-1.25)/4.)));
  if(uDark>.5){
    vec3 c=cBg+keep*(cSky*.30*exp(-max(d,0.)*.7)+light(p,4.)*.16+mirror(vP,r)*.07);
    c*=mix(1.,.35+.65*smoothstep(-.1,1.1,d),keep);
    c+=keep*mix(cLine,cHalo,.5)*uDock*exp(-max(d,0.)*1.1)*.15;
    o=vec4(c,1.);
  }else{
    float s=shade(p+vec2(.9,-.7),3.4);
    vec3 c=cBg*(1.-keep*.30*s)*(1.-keep*.34*exp(-max(d,0.)*3.2));
    c+=keep*light(p,4.)*.05;
    o=vec4(c,1.);
  }
}`,D=x+`layout(location=0) in vec3 aP;out vec3 vP;void main(){vP=aP*vec3(3.8,.24,3.3)+vec3(0,${(-.59).toFixed(3)},0);gl_Position=uVP*vec4(vP,1.);}`,O=x+T+`in vec3 vP;out vec4 o;
const float Y0=${c.toFixed(3)};
float map(vec3 p){
  float y=p.y-Y0;vec2 w=vec2(rr(p.xz,PK,.26),abs(y+.14)-.14)+.03;float a=min(max(w.x,w.y),0.)+length(max(w,0.))-.03;
  w=vec2(abs(rr(p.xz,vec2(3.25,2.75),.2))-.07,abs(y-.04)-.06)+.022;float b=min(max(w.x,w.y),0.)+length(max(w,0.))-.022;return min(a,b);
}
void main(){
  vec3 rd=normalize(vP-uCam);float t=length(vP-uCam),t0=t,near=1e9,tn=t;bool hit=false;
  for(int i=0;i<64;i++){float d=map(uCam+rd*t),e=t*uPix;if(d<near*e){near=d/e;tn=t;}if(d<e*.2){hit=true;break;}t+=d;if(t>t0+12.)break;}
  if(!hit){if(near>1.)discard;t=tn;}
  float cov=hit?1.:1.-near,e=t*uPix;vec3 p=uCam+rd*t;vec2 h=vec2(1,-1)*max(.003,e*.5);
  vec3 n=normalize(h.xyy*map(p+h.xyy)+h.yyx*map(p+h.yyx)+h.yxy*map(p+h.yxy)+h.xxx*map(p+h.xxx));
  float seat=rr(p.xz,vec2(3.25,2.75),.2),top=smoothstep(.6,.95,n.y),frame=smoothstep(.10,.08,abs(seat))*step(Y0+.015,p.y),out1=rr(p.xz,PK,.26);
  // 邊上一圈細接點
  vec2 a=abs(p.xz);float along=a.x-PK.x>a.y-PK.y?p.z:p.x,row=abs(out1+.17);
  float pad=smoothstep(.055+e,.055,row)*smoothstep(.03+e,.03,abs(fract(along*8.)-.5)/8.)*top*(1.-frame)*step(min(PK.x-a.x,PK.y-a.y),.3)*smoothstep(.42,.36,max(a.x-PK.x+.3,0.)+max(a.y-PK.y+.3,0.));
  float seam=exp(-pow((seat+.16)*24.,2.))*top*(1.-frame);
  float line=rim(p.xz,PK,.26,p.y-Y0,rd.xz,e)+rim(p.xz,vec2(3.32,2.82),.27,p.y-Y0-.1,rd.xz,e)*1.3;
  float rough=clamp(length(fwidth(n))*5.,0.,1.),ndv=max(dot(n,-rd),0.),fr=.05+.6*pow(1.-ndv,5.)*(1.-.7*rough),ao=clamp(map(p+n*.05)/.05,0.,1.);vec3 r=reflect(rd,n),env=studio(r,rough)*ao*ao+mirror(p,r)*uDark*2.,c;
  if(uDark>.5){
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
}`,k=x+`
layout(location=0) in vec3 aP;layout(location=1) in vec4 iA;layout(location=2) in vec4 iB;layout(location=3) in vec4 iC;layout(location=4) in vec4 iK;
uniform vec2 uRes;out vec2 vU,vN;out float vS;flat out vec4 vC,vK;flat out float vL,vW;
void main(){
  vec4 a=uVP*vec4(iA.xyz,1.),b=uVP*vec4(iB.xyz,1.);vec2 A=a.xy/a.w*uRes*.5,B=b.xy/b.w*uRes*.5,d=B-A;float L=max(length(d),.01);d/=L;
  float w=iA.w/(uPix*a.w),W=max(w,.6)*2.5+1.5,al=aP.x*.5+.5;
  vec2 P=mix(A,B,al)+d*aP.x*W+vec2(-d.y,d.x)*aP.y*W;vec4 q=mix(a,b,al);
  vU=vec2(al*L+aP.x*W,aP.y*W);vL=L;vW=max(w,.6);vC=vec4(iC.rgb,iC.a*min(1.,w/.6));vK=iK;vS=mix(iB.w,iK.w,clamp(vU.x/L,0.,1.));
  vN=P/(uRes*.5);gl_Position=vec4(vN*q.w,q.z,q.w);
}`,A=x+`in vec2 vU,vN;in float vS;flat in vec4 vC,vK;flat in float vL,vW;uniform float uBurst;out vec4 o;
void main(){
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
}`,j=`#version 300 es
precision highp float;layout(location=0) in vec3 aP;layout(location=1) in vec4 iP;layout(location=2) in vec4 iC;out vec2 vU;flat out vec4 vC;
void main(){vU=aP.xy*2.;vC=iC;gl_Position=vec4((iP.xy+aP.xy*iP.z*2.)/vec2(10.,8.),0.,1.);}`,M=`#version 300 es
precision highp float;in vec2 vU;flat in vec4 vC;out vec4 o;void main(){float g=exp(-dot(vU,vU)*1.4);o=vC*g;}`,N=`#version 300 es
precision highp float;layout(location=0) in vec3 aP;out vec2 vU;void main(){vU=aP.xy*.5+.5;gl_Position=vec4(aP.xy,0.,1.);}`,P=`#version 300 es
precision highp float;in vec2 vU;uniform sampler2D uTex;uniform vec2 uPx;uniform float uKnee;out vec4 o;
void main(){vec3 c=texture(uTex,vU).rgb*.5+.125*(texture(uTex,vU+uPx).rgb+texture(uTex,vU-uPx).rgb+texture(uTex,vU+vec2(uPx.x,-uPx.y)).rgb+texture(uTex,vU+vec2(-uPx.x,uPx.y)).rgb);
if(uKnee>0.){float l=max(max(c.r,c.g),c.b);c*=smoothstep(uKnee*.35,uKnee*1.6,l);c=min(c,vec3(6.));}o=vec4(c,1.);}`,F=`#version 300 es
precision highp float;in vec2 vU;uniform sampler2D uTex;uniform vec2 uPx;uniform float uKnee;out vec4 o;
void main(){vec2 p=uPx;vec3 c=texture(uTex,vU+vec2(p.x,0.)).rgb+texture(uTex,vU-vec2(p.x,0.)).rgb+texture(uTex,vU+vec2(0.,p.y)).rgb+texture(uTex,vU-vec2(0.,p.y)).rgb;c*=2.;
c+=texture(uTex,vU+p).rgb+texture(uTex,vU-p).rgb+texture(uTex,vU+vec2(p.x,-p.y)).rgb+texture(uTex,vU+vec2(-p.x,p.y)).rgb;o=vec4(c/12.*uKnee,1.);}`,I=`#version 300 es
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
}`,L=(e,t)=>{let n=new Float32Array(16);for(let r=0;r<4;r++)for(let i=0;i<4;i++)n[r*4+i]=e[i]*t[r*4]+e[4+i]*t[r*4+1]+e[8+i]*t[r*4+2]+e[12+i]*t[r*4+3];return n},R=e=>{let t=Math.hypot(...e)||1;return e.map(e=>e/t)},z=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],B=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2];function V(e,t,n,r,i){let a=Math.sin(n/2),o=Math.cos(n/2),s=Math.sin(r/2),c=Math.cos(r/2),l=e*a,u=t*a;return i[0]=c*l+s*u,i[1]=s*o,i[2]=c*u-s*l,i[3]=c*o,i}var H={dark:{bg:`#05080F`,trail:`#BFE0FF`,core:`#FFFFFF`,horizon:`#0D3355`,halo:`#3E86D8`,hot:`#FF9077`,warm:`#F5BE68`,body:`#0A101B`,t:[`#8FB4FF`,`#5FD4E8`,`#D2AAF7`,`#7FDDB1`]},light:{bg:`#F1F4F8`,trail:`#3E5F86`,core:`#0D1524`,horizon:`#C9D8E8`,halo:`#8FB2DC`,hot:`#B23C27`,warm:`#8C5806`,body:`#FFFFFF`,t:[`#2F53A0`,`#0A6F88`,`#75409D`,`#1C6E4D`]}};function U(e,t){let n=H[t?`dark`:`light`],r=e.appendChild(document.createElement(`i`));r.style.cssText=`position:absolute;visibility:hidden`;let i=(e,t)=>{r.style.color=`var(${e}, ${t})`;let n=getComputedStyle(r).color,i=(n.match(/-?[\d.]+(e-?\d+)?/gi)??[0,0,0]).slice(0,3).map(Number),a=/^color\(/.test(n)?1:255;return i.map(e=>(e=g(e/a))<=.04045?e/12.92:((e+.055)/1.055)**2.4)},a={bg:i(`--c-bg`,n.bg),trail:i(`--c-trail`,n.trail),core:i(`--c-core`,n.core),sky:i(`--sky-horizon`,n.horizon),halo:i(`--sky-halo`,n.halo),hot:i(`--topic-robotics`,n.hot),warm:i(`--topic-drl`,n.warm),body:i(`--c-surface`,n.body),t:[`hpc`,`cv`,`generative`,`language`].map((e,t)=>i(`--topic-${e}`,n.t[t]))};return r.remove(),a}function W(){let e=h(12),t=[],n=-.775,r=(e,r,i,a,o,s)=>t.push(e[0],n,e[1],.0105,r[0],n,r[1],i,0,0,0,s,0,o[0],o[1],a);for(let[t,n,i]of[[2.85,3.72,(e,t)=>[t,e]],[2.85,3.72,(e,t)=>[-t,e]],[3.35,3.22,(e,t)=>[e,t]],[3.35,3.22,(e,t)=>[e,-t]]])for(let a=-t;a<t-.2;){let o=3+Math.floor(e()*3),s=.12,c=a+(o-1)*s/2,l=c>0?1:-1,u=.4+(t-Math.abs(c))*.62,d=.2+Math.abs(c)*.72;for(let c=0;c<o&&a<t;c++,a+=s){let t=u+(l>0?o-1-c:c)*s*.414,f=[(7+Math.floor(e()*5))/14,e()],p=.45+e()*.5,m=[i(a,n),i(a,n+t),i(a+l*d,n+t+d),i(a+l*d,n+11)],h=t,g=t+d*1.414,_=g+11-t-d;r(m[0],m[1],0,h,f,p),r(m[1],m[2],h,g,f,p),r(m[2],m[3],g,_,f,p)}a+=.22+e()*.3}return new Float32Array(t)}var G=40,K=200,q=260;function J(e){let t=e.getContext(`webgl2`,{alpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!1});if(!t)return null;let n=!!t.getExtension(`EXT_color_buffer_float`)||!!t.getExtension(`EXT_color_buffer_half_float`),r=t.getExtension(`KHR_parallel_shader_compile`),i=(e,n)=>{let r=t.createShader(e);return t.shaderSource(r,n),t.compileShader(r),r},a=(e,n)=>{let r=t.createProgram();return r.parts=[i(t.VERTEX_SHADER,e),i(t.FRAGMENT_SHADER,n)],r.parts.forEach(e=>t.attachShader(r,e)),t.linkProgram(r),r},o={tile:a(S,C),floor:a(w,E),chip:a(D,O),line:a(k,A),plan:a(j,M),down:a(N,P),up:a(N,F),last:a(N,I)};t.flush();let s=Object.values(o),c=()=>!r||s.every(e=>t.getProgramParameter(e,r.COMPLETION_STATUS_KHR)),l=()=>{for(let[e,n]of Object.entries(o)){if(!t.getProgramParameter(n,t.LINK_STATUS))return t.isContextLost()||console.warn(`hcsmoe: ${e}`,t.getProgramInfoLog(n),...n.parts.map(e=>t.getShaderInfoLog(e))),!1;n.u={};for(let e=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);e--;){let{name:r}=t.getActiveUniform(n,e);n.u[r]=t.getUniformLocation(n,r)}}return!0},u=[];for(let[e,t,n]of[[0,1,2],[1,2,0],[2,0,1]])for(let r of[-1,1]){let i=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].map(([i,a])=>{let o=[];return o[e]=i,o[t]=a,o[n]=r,o});r<0&&i.reverse(),u.push(...i.flat())}let d=(e,n=t.STATIC_DRAW)=>{let r=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,r),t.bufferData(t.ARRAY_BUFFER,e,n),r},f=d(new Float32Array(u)),p=d(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0])),m=(e,n,r)=>{let i=t.createVertexArray();if(t.bindVertexArray(i),t.bindBuffer(t.ARRAY_BUFFER,e),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,0,0),n){t.bindBuffer(t.ARRAY_BUFFER,n);let e=r.reduce((e,t)=>e+t)*4,i=0;r.forEach((n,r)=>{t.enableVertexAttribArray(r+1),t.vertexAttribPointer(r+1,n,t.FLOAT,!1,e,i),t.vertexAttribDivisor(r+1,1),i+=n*4})}return i},h=new Float32Array(8e3),g=new Float32Array(q*16),_=new Float32Array(3200),v=W(),y={tile:d(h,t.DYNAMIC_DRAW),line:d(g,t.DYNAMIC_DRAW),plan:d(_,t.DYNAMIC_DRAW),path:d(v,t.DYNAMIC_DRAW)},b={tile:m(f,y.tile,[3,3,4,4,4,4,4,4,4,4,2]),line:m(p,y.line,[4,4,4,4]),path:m(p,y.path,[4,4,4,4]),plan:m(p,y.plan,[4,4]),box:m(f),quad:m(p)},x=n?[t.RGBA16F,t.RGBA,t.HALF_FLOAT]:[t.RGBA8,t.RGBA,t.UNSIGNED_BYTE],T=(e,n,r,i)=>{let a=t.createTexture();t.bindTexture(t.TEXTURE_2D,a),t.texStorage2D(t.TEXTURE_2D,r||1,x[0],e,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,r?t.LINEAR_MIPMAP_LINEAR:t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);let o=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,o),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,a,0);let s=null;return i&&(s=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,s),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,e,n),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,s)),{tex:a,fb:o,rb:s,w:e,h:n,free(){t.deleteTexture(a),t.deleteFramebuffer(o),s&&t.deleteRenderbuffer(s)}}},L=T(160,128,7),R=null,z=[],B=0,V=0,H=(t,n)=>{if(t!==B||n!==V){B=e.width=t,V=e.height=n,R?.free(),z.forEach(e=>e.free()),R=T(t,n,0,!0),z=[];for(let e=0,r=t,i=n;e<6&&Math.min(r,i)>12;e++)r=Math.max(1,r>>1),i=Math.max(1,i>>1),z.push(T(r,i))}},U=(e,n={})=>{t.useProgram(e);for(let r in n){let i=e.u[r],a=n[r];i&&(typeof a==`number`?t.uniform1f(i,a):a.length===16?t.uniformMatrix4fv(i,!1,a):t[`uniform${a.length}fv`](i,a))}},K=(e,n,r,i)=>{t.activeTexture(t.TEXTURE0+e),t.bindTexture(t.TEXTURE_2D,n),r.u[i]&&t.uniform1i(r.u[i],e)},J=(e,n,r)=>{t.bindBuffer(t.ARRAY_BUFFER,e),t.bufferSubData(t.ARRAY_BUFFER,0,n,0,r)};return{gl:t,compiled:c,check:l,size:H,draw:function(e){let{set:n,nT:r,nL:i,nP:a,dark:s,show:c}=e;t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.bindFramebuffer(t.FRAMEBUFFER,L.fb),t.viewport(0,0,L.w,L.h),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),J(y.plan,_,a*8),U(o.plan),t.bindVertexArray(b.plan),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,a),t.bindTexture(t.TEXTURE_2D,L.tex),t.generateMipmap(t.TEXTURE_2D),t.bindFramebuffer(t.FRAMEBUFFER,R.fb),t.viewport(0,0,B,V),t.clearColor(...n.cBg,1),t.depthMask(!0),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT);let l=e=>{U(e,n),K(0,L.tex,e,`uPlan`)};t.disable(t.BLEND),l(o.floor),t.bindVertexArray(b.quad),t.drawArrays(t.TRIANGLE_STRIP,0,4),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),l(o.line),e.paint&&J(y.path,e.paint,e.paint.length),t.bindVertexArray(b.path),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,v.length/16),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.enable(t.CULL_FACE),t.cullFace(t.BACK),l(o.chip),t.bindVertexArray(b.box),t.drawArrays(t.TRIANGLES,0,36),J(y.tile,h,r*G),l(o.tile),t.bindVertexArray(b.tile),t.drawArraysInstanced(t.TRIANGLES,0,36,r),t.disable(t.CULL_FACE),t.depthMask(!1),J(y.line,g,i*16),l(o.line),t.bindVertexArray(b.line),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,i),t.disable(t.DEPTH_TEST),t.disable(t.BLEND),t.depthMask(!0),t.bindVertexArray(b.quad);let u=s?.46:0;if(u){let e=R;z.forEach((n,r)=>{t.bindFramebuffer(t.FRAMEBUFFER,n.fb),t.viewport(0,0,n.w,n.h),U(o.down,{uPx:[1/e.w,1/e.h],uKnee:r?0:.5}),K(0,e.tex,o.down,`uTex`),t.drawArrays(t.TRIANGLE_STRIP,0,4),e=n}),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE);for(let e=z.length-1;e>0;e--){let n=z[e],r=z[e-1];t.bindFramebuffer(t.FRAMEBUFFER,r.fb),t.viewport(0,0,r.w,r.h),U(o.up,{uPx:[1/n.w,1/n.h],uKnee:.72}),K(0,n.tex,o.up,`uTex`),t.drawArrays(t.TRIANGLE_STRIP,0,4)}t.disable(t.BLEND)}t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,B,V),U(o.last,{uDark:+!!s,uGlow:u,uShow:c,uBack:e.back}),K(0,R.tex,o.last,`uTex`),K(1,z[0].tex,o.last,`uBloom`),t.drawArrays(t.TRIANGLE_STRIP,0,4),t.activeTexture(t.TEXTURE0)},tileData:h,lineData:g,planData:_,path:v,dims:()=>[B,V],dispose(){t.getExtension(`WEBGL_lose_context`)?.loseContext()}}}function ee(e){let{slot:n,parent:d,ts:m,tf:h,td:b,sig:x,tint:S,go:C,drop:w,lean:T,events:E}=e,D={x:0,y:0,z:0,q:[0,0,0,1],a:1,heat:0,grow:0,hop:0},O=e=>{let t=i+.045*Math.sin(4*Math.PI*e/14);if(e>u){let n=(e-u)/.8499999999999996,r=n<.2?-.05*Math.sin(n/.2*Math.PI*.5):_(-.05,1,((n-.2)/.8)**2.4);t=_(t,.105,Math.min(1,n>=1?1:r))}for(let n=f;e>n;n+=14)t-=s*y((e-n)/.62);return t};function k(e,t){let r=e<60?0:e<75?1:2,[i,o]=n(r,e),s=0;for(let a=r;a<2;a++)if(t>C[a][e]){let r=y((t-C[a][e])/1.1),[c,l]=n(a+1,e),u=Math.hypot(c-i,l-o);s+=.42*Math.sin(Math.PI*r)*v(.75,1.7,u),i=_(i,c,r),o=_(o,l,r)}D.x=i,D.z=o,D.y=O(t)+s,D.a=1,D.heat=0,D.grow=0;let c=0;if(e>=60){let n=e-60,r=(t-b[n])/.55;D.y+=a*(1-g(r)**2.2)-.05*Math.sin(Math.PI*g((r-1)/.5)),D.heat=Math.exp(-(t-h[n])/.7),D.grow=.12*Math.exp(-(t-h[n])/.16)}else if(t<w[e]+1.2){let n=g((t-w[e])/1.15),r=1-(1-n)**3;D.y+=1.9*(1-r),D.a=v(0,.6,n),c=.35*(1-r)}return V(T[e][2]/Math.hypot(T[e][2],T[e][3]),T[e][3]/Math.hypot(T[e][2],T[e][3]),c+.011,0,D.q),D}let A=(e,t)=>(e<60?t>w[e]:t>=h[e-60])&&(d[e]<0||t<h[d[e]-60]),j=(e,t)=>{for(;d[e]>=0&&t>=h[d[e]-60];)e=d[e];return e},M={p:[0,0,0],q:[0,0,0,1]},N={p:[0,0,0],q:[0,0,0,1]};function P(e,r){let[i,o]=[t[2*e],t[2*e+1]],s=(r-m[e])/l;k(i,r);let c=D.x,u=D.z,d=D.y;k(o,r);let f=D.x,p=D.z,h=D.y,[b,x]=n(e<15?1:2,60+e),S=y(s/.86),C=Math.hypot(f-c,p-u),w=Math.atan2(p-u,f-c),T=Math.round(w/(Math.PI/2))*(Math.PI/2),E=y(g(s/.6)),O=_(w,T,E),A=s<.6?_(C,1,E):1-y((s-.6)/.4),j=y(s/.62),P=_((c+f)/2,b,S),F=_((u+p)/2,x,S),I=Math.cos(O),L=Math.sin(O),R=a*j+.18*Math.sin(Math.PI*g(s/.75)),z=.4*Math.sin(Math.PI*g(s/.66));return M.p[0]=P-I*A/2,M.p[1]=d+R,M.p[2]=F-L*A/2,N.p[0]=P+I*A/2,N.p[1]=h+R,N.p[2]=F+L*A/2,V(L,-I,z,0,M.q),V(L,-I,-z,0,N.q),{a:i,b:o,u:s,k:.34*v(.42,.7,s)*(1-v(.8,1,s))+.12*v(.8,1,s),heat:v(.44,.66,s)}}let F=(e,t)=>{let n=d[e]-60;if(n>=0&&t>=m[n]){let r=P(n,t).a===e?M:N;return[r.p[0],r.p[1],r.p[2]]}return k(e,t),[D.x,D.y,D.z]};return function(e,i,a,s){let l=[0,1,2].map(()=>new Float32Array(90)),f=l.map(()=>new Float32Array(90).fill(9)),{tileData:h,lineData:y,planData:b}=i,C=0,w=0,T=(e,t,n,r,i)=>{C>=q||i<.01||y.set([e[0],e[1],e[2],n,t[0],t[1],t[2],0,r[0],r[1],r[2],i,1,0,0,0],C++*16)};for(let t of E)for(let n of[-1,0,1]){let i=e-t.te-n*14;if(i<-.8||i>1.8)continue;let s=t.gen+n,c=e-s*14;s>1&&i>0||t.hit.forEach(e=>{if(s>1)return;let t=j(e,c),[n,u,d]=F(t,c),p=u+o/2;if(i<.13){let e=p-i*11;T([n,Math.max(p,e+1.5),d],[n,Math.max(p,e),d],.0115,a.trail,v(-.8,-.45,i))}if(i>0&&s>=-1){let e=l[s+1];e[t]+=Math.exp(-i/.42)*Math.min(1,i*14),f[s+1][t]=Math.min(f[s+1][t],i)}if(c<8.15&&i>.1){let t=_(.58,1,v(1.7,7,c)),f=(i-.1)/.42,p=g(n*t,-2.6,2.6),m=g(d*_(.82,1,v(1.7,4,c)),-2.1,2.1),h=e=>(e=g(e),[_(n,p,e),_(u-o/2,.125,e),_(d,m,e)]);if(f<1.6&&T(h(f-.6),h(f),.012,a.t[S[e]],v(1.6,1,f)),f>.9&&s>=0){let e=g(Math.round(p+2.5),0,5)+6*g(Math.round(m+2),0,4),t=r.indexOf(e),n=i-.48;n>0&&(l[s][t]+=.8*Math.exp(-n/.4)*Math.min(1,n*14))}}})}let I=[],L=(e,t,n,r,i,o,s,l)=>{let u=.42+.05*Math.max(0,t-c),d=w++*8;b[d]=e,b[d+1]=n,b[d+2]=u,b[d+3]=0;for(let e=0;e<3;e++)b[d+4+e]=(r[e]*i+a.hot[e]*o*.35)*l;b[d+7]=s*l},R=(e,t,n,r,i,o,c,l,u,d)=>{let f=d?d.p:e,p=[0,1,2].map(t=>Math.min(e[t],f[t])),m=[0,1,2].map(t=>Math.max(e[t],f[t])),h=d?[.6,.34,.6]:c>.02||u<1?[.54,.26,.54]:[.465,.095,.465],g=[0,1,2].map(e=>(p[e]+m[e])/2),_=d?.s??[0,0,0],v=d?d.sa:x[n],y=a.t[S[n]],b=[...g,...g.map((e,t)=>m[t]-e+h[t]),...e,1,...f,1,...t,...d?d.q:t,...v,0,..._,+!!d,r,d?d.g:r,c,u,...y,l,i,o];I.push({row:b,d:(g[0]-s[0])**2+(g[1]-s[1])**2+(g[2]-s[2])**2})};for(let r of[1,0,-1,-2,-3]){let i=e-r*14,o=l[r+1],s=f[r+1];for(let e=0;e<90;e++){if(!A(e,i))continue;let c=d[e]-60;if(c>=0&&i>=m[c]){if(t[2*c]!==e)continue;let n=P(c,i),r=v(.62,.98,n.u),l=x[60+c],u=x[n.a].map((e,t)=>_(e,l[t],r)),d=x[n.b].map((e,t)=>_(e,l[t],r)),f=.75*v(-.05,.25,n.u),p=o[n.a]+f,m=o[n.b]+f;R([...M.p],[...M.q],n.a,p,s[n.a],1,n.heat,n.k,1,{p:[...N.p],q:[...N.q],s:d,sa:u,g:m}),L(M.p[0],M.p[1],M.p[2],a.t[S[e]],.16+.4*p,n.heat*.5,.5,1),L(N.p[0],N.p[1],N.p[2],a.t[S[e]],.16+.4*m,n.heat*.5,.5,1);continue}if(k(e,i),D.y<-.65)continue;let l=c>=0?.75*v(m[c]-.45,m[c]+.1,i):0,f=(o?o[e]:0)+l+(e>=60?.3*D.heat:0);if(r<-1){let[t,r]=n(2,e);if(t>-2.4&&t<2.4&&r<1.9)continue}R([D.x,D.y,D.z],[...D.q],e,f,s?s[e]:9,i<u?1:_(1,.4,v(9.799999999999999,11.799999999999999,i)),D.heat,D.grow,D.a),r>=0&&i<p&&L(D.x,D.y,D.z,a.t[S[e]],.16+.4*f,D.heat*.5,.5,D.a*(1-v(9.1,9.95,i)))}}I.sort((e,t)=>t.d-e.d);let z=Math.min(I.length,K);for(let e=0;e<z;e++)h.set(I[e].row,e*G);return{nT:z,nL:C,nP:w,slab:O(e)}}}var Y=.5,te=.555,X=34,Z=13.7;function ne(e,t,n){let r=2*Math.PI*e/14,i=Y+.05*Math.sin(r),a=te+.018*Math.cos(r),o=[0,.7,.1],s=X*(1.06-.06*n),c=[o[0]+s*Math.sin(i)*Math.cos(a),o[1]+s*Math.sin(a),o[2]+s*Math.cos(i)*Math.cos(a)],l=R(c.map((e,t)=>e-o[t])),u=R(z([0,1,0],l)),d=z(l,u),f=Z/2/X*Math.max(1,t/1.6),p=f/t,m=[u[0],d[0],l[0],0,u[1],d[1],l[1],0,u[2],d[2],l[2],0,-B(u,c),-B(d,c),-B(l,c),1];return{eye:c,vp:L([1/f,0,0,0,0,1/p,0,0,0,0,-94/54,-1,0,0,-2960/54,0],m),ty:p}}var re=[Math.cos(Y),-Math.sin(Y),-Math.sin(Y),-Math.cos(Y)];function Q(t,n={}){let{theme:r=null,quality:a=`auto`,start:o=-.4,time:s=null,fade:c=!0,reducedMotion:l=null}=n,u,f=!1,m=new Promise(e=>{u=e}),h=()=>{f||(f=!0,oe(),u(!1),_.remove(),t.dispatchEvent(new Event(`fx:gone`)))},_=document.createElement(`canvas`);_.setAttribute(`aria-hidden`,`true`),_.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .9s ease`,getComputedStyle(t).position===`static`&&(t.style.position=`relative`),t.append(_);let y=matchMedia(`(prefers-reduced-motion: reduce)`),x=()=>l??y.matches,S=ee(b()),C=null,w=null,T=!0,E=0,D=!1,O=!1,k=!0,A=s??o,j=0,M=1,N=1,P=[],F=0,I=30,L=0,R=0,z=0,B=0,V=8,H=!1,W=0,G=4,K=0,q=0,Y=null,te=()=>(r??t.closest(`[data-theme]`)?.dataset.theme??(getComputedStyle(t).colorScheme===`light`?`light`:`dark`))!==`light`,X=()=>{if(T=te(),w=U(t,T),C){let e=C.path,t=[w.trail,w.t[0],w.t[1],w.trail];Y=e.slice();for(let n=0;n<e.length;n+=16){let r=e[n+11],i=t[Math.floor(r*7.99)%4];Y[n+8]=i[0],Y[n+9]=i[1],Y[n+10]=i[2],Y[n+11]=r}}D&&Q()},Z=()=>{let e=t.clientWidth||1,r=t.clientHeight||1,i=e<560,o=window.devicePixelRatio||1,s=(a===`low`?1:n.maxDpr??(i?Math.min(1.5,o):2))*N;C.size(Math.max(16,Math.round(e*s)),Math.max(10,Math.round(r*s)))};function Q(){let[e,t]=C.dims(),n=(A%14+14)%14,r=ne(n,e/t,M),a=S(n,C,w,r.eye),o=n-d,s={uVP:r.vp,uCam:r.eye,uAx:re,uPix:2*r.ty/t,uDark:+!!T,uSlab:n>p?i:a.slab,uTime:n,uDock:(o>0?Math.exp(-o*1.7):0)*v(0,.16,o),uBurst:o>0?o:-1,uRes:[e,t],cBg:w.bg,cLine:w.trail,cCore:w.core,cSky:w.sky,cHalo:w.halo,cHot:w.hot,cWarm:w.warm,cBody:w.body};C.draw({...a,set:s,dark:T,show:+!!c,back:w.bg.map(e=>e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055),paint:Y}),Y=null}function ie(e){if(a!==`auto`||I-->0||(P.push(e),F+=e,P.length<40&&F<2500))return;let t=P.sort((e,t)=>e-t)[Math.floor(P.length*.75)],n=F/P.length;P=[],F=0,W&&W--,B=n<18?B+1:t>24?0:B,t>70&&++L>2?h():t<=24?(L=R=z=0,H&&B>8&&(V=8),B>V&&(B=0,H=N<1)&&(N=Math.min(1,N/.8),Z())):R&&n>R*.9?++z>1&&(N=Math.min(1,N/.8),R=z=0,t<=70&&(W=G,G*=3),Z()):N>.55&&(H||!W||t>70)&&(R=n,z=0,H&&(V*=3),H=!1,N=Math.max(.55,N*.8),Z())}function ae(e){E=requestAnimationFrame(ae);let t=j?e-j:16;j=e,A+=Math.min(t,60)/1e3,K++,(q+=t)>1e3&&(se.fps=Math.round(K*1e3/q),K=0,q=0),ie(t),f||Q()}let $=()=>{let e=D&&!O&&k&&!document.hidden&&!x()&&s===null&&!f;e&&!E?(j=0,E=requestAnimationFrame(ae)):!e&&E&&oe()};function oe(){cancelAnimationFrame(E),E=0}let se={fps:0},ce=()=>{_.style.opacity=String(v(0,.7,M))},le=new IntersectionObserver(e=>{k=e[e.length-1].isIntersecting,$()}),ue=new ResizeObserver(()=>{D&&(Z(),Q())}),de=new MutationObserver(X),et=()=>$(),tt=()=>{D&&(x()&&(A=e,Q()),$())};function nt(){f||(C.compiled()?C.check()?(x()&&s===null&&(A=e),Z(),D=!0,X(),o===1.6&&(_.style.transition=`none`),ce(),u(!0),$()):h():requestAnimationFrame(nt))}let rt=e=>{e.preventDefault(),D=!1,oe(),_.style.opacity=`0`,at=setTimeout(h,4e3)},it=()=>{clearTimeout(at),(C=J(_))?nt():h()},at=0;if(_.addEventListener(`webglcontextlost`,rt),_.addEventListener(`webglcontextrestored`,it),!(C=J(_)))queueMicrotask(h);else{le.observe(t),ue.observe(t);for(let e=t;e;e=e.parentElement)(e===document.documentElement||e.hasAttribute(`data-theme`))&&de.observe(e,{attributes:!0,attributeFilter:[`data-theme`,`class`]});document.addEventListener(`visibilitychange`,et),y.addEventListener(`change`,tt),nt()}return{ready:m,pause(){O=!0,$()},resume(){O=!1,$()},setProgress(e){M=g(e),D&&(_.style.transition=`opacity .15s linear`,ce(),E||Q())},seek(e){A=e,D&&Q()},stats:()=>({...se,scale:N,size:C?.dims()}),dispose(){f=!0,oe(),clearTimeout(at),le.disconnect(),ue.disconnect(),de.disconnect(),document.removeEventListener(`visibilitychange`,et),y.removeEventListener(`change`,tt),_.removeEventListener(`webglcontextlost`,rt),_.removeEventListener(`webglcontextrestored`,it),C?.dispose(),_.remove(),u(!1)}}}export{e as STILL,Q as mount};