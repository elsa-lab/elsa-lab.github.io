var e=`#version 300 es
precision highp float; precision highp int;
`,t=`${e}
layout(location=0) in vec2 aC;
uniform vec3 uO,uR,uU,uE; uniform vec4 uK,uQ;
out vec2 vQ;
void main(){ vQ=vec2(mix(-uQ.x,uQ.x,aC.x),mix(uQ.y,uQ.z,aC.y)); vec3 v=uO+uR*vQ.x+uU*vQ.y-uE; gl_Position=vec4(v.x*uK.x-v.z*uK.z,v.y*uK.y-v.z*uK.w,0.,-v.z); }`,n=`${e}
in vec2 vQ; out vec4 o;
uniform vec3 uL;      // 眼睛在這片牆的座標裡的位置
uniform ivec2 uRoom;  // 本來的房間、換上來的房間
uniform vec4 uS;      // 亮、冷、換到多高、整圈還剩多少
uniform vec4 uN;      // 門框的線走到哪、從上往下走嗎、斷了嗎、線有多亮
uniform vec4 uW;      // 會走的光在哪、多亮
uniform vec4 uP[3];   // 那句話在這片牆上的幾截：左、右、亮、冷
uniform vec4 uF;      // 這片牆受光：冷光、暖光、上緣、下緣
uniform vec3 uTilt[2];
uniform vec3 cWall,cTone,cAmber,cRose,cTeal,cPlum,cCream,cCold,cHot,cNight,cInk;
uniform float uLight;
const float A=.4,H=1.5,T=.2,Y0=.05;
int R; float PX; // 這個點是哪一種房間、一個畫素有多大

float ex(vec2 d){return length(max(d,0.))+min(max(d.x,d.y),0.);}
float arc(vec2 p,float a,float h){float y=p.y-h+a;return y>0.?length(vec2(p.x,y))-a:abs(p.x)-a;}
float aa(float d){return clamp(.5-d/max(fwidth(d),1e-5),0.,1.);}

// 房間裡的東西。0 柱廊　1 天窗與球　2 側面的樓梯　3 一重一重的拱　4 往上走的大階梯　5 圓窗　6 同一面牆，圓窗換成一扇窄門
float ob(vec3 p){
  if(R==0){vec3 q=p;q.x=abs(q.x)-.5;q.z-=.5+.5*clamp(floor((q.z-.25)/.5),0.,3.);
    float c=max(length(q.xz)-.068,p.y-1.4),cap=max(max(abs(q.x),abs(q.z))-.105,abs(p.y-1.42)-.035),base=max(max(abs(q.x),abs(q.z))-.1,p.y-.12),beam=max(abs(q.x)-.1,1.455-p.y);
    return min(min(c,base),min(cap,beam));}
  if(R==1){vec3 q=p-vec3(.0,0.,1.1);float drum=ex(vec2(length(q.xz)-.34,p.y-.4)),step=ex(vec2(length(q.xz)-.52,p.y-.13));return min(min(drum,step),length(q-vec3(0,.7,0))-.3);}
  if(R==2){float d=dot(p.xy-vec2(-.6,Y0+.135),vec2(-.669,.743));if(d<.14){d=9.;float k=floor((p.x+.6)/.15);for(int i=-1;i<2;i++){float f=clamp(k+float(i),0.,8.);d=min(d,ex(vec2(-.6+.15*f-p.x,p.y-Y0-.135*(f+1.))));}}return ex(vec2(d,.8-p.z));}
  if(R==3){float k=clamp(floor((p.z-.2)/.5),0.,3.),z=abs(p.z-.45-.5*k)-.05;return ex(vec2(z,-arc(p.xy,.35,1.32)));}
  if(R==4){float d=dot(p.zy-vec2(.38,Y0+.06),vec2(-.3511,.9363));if(d<.14){d=9.;float k=floor((p.z-.38)/.16);for(int i=-1;i<2;i++){float f=clamp(k+float(i),0.,8.);d=min(d,ex(vec2(.38+.16*f-p.z,p.y-Y0-.06*(f+1.))));}}
    return min(d,ex(vec2(abs(p.z-1.98)-.06,-arc(p.xy,.24,1.24))));}
  float z=abs(p.z-1.25)-.07,step=ex(vec2(1.02-p.z,p.y-Y0-.1));
  if(R==5)return min(step,ex(vec2(z,.45-length(p.xy-vec2(0.,.79)))));
  return min(step,ex(vec2(z,-max(abs(p.x+.17)-.15,p.y-1.2))));
}
float sh(vec3 p){return min(min(.95-abs(p.x),p.y-Y0),min(2.1-p.y,2.2-p.z));}
float mp(vec3 p){return min(ob(p),sh(p));}
vec3 nor(vec3 p){vec2 e=vec2(1,-1)*.0004;return normalize(e.xyy*mp(p+e.xyy)+e.yyx*mp(p+e.yyx)+e.yxy*mp(p+e.yxy)+e.xxx*mp(p+e.xxx));}
float shade(vec3 p,vec3 l){float t=.03,r=1.;for(int i=0;i<18;i++){float h=ob(p+l*t);r=min(r,12.*h/t);t+=clamp(h,.03,.3);if(r<.01||t>2.2)break;}r=clamp(r,0.,1.);return r*r*(3.-2.*r);}

vec3 tintOf(){return R==0?cAmber:R==1?cRose:R==2?cTone:R==3?cTeal:R==4?cPlum:mix(cTone,cCream,.22);}

vec3 inside(vec3 ro,vec3 rd,float lit,float cold){
  float t=0.,h;vec3 p=ro;for(int i=0;i<60;i++){h=mp(p);if(h<.0003+.0002*t)break;t+=h;p=ro+rd*t;}
  vec3 n=nor(p),l,e=vec3(0.),tint=tintOf();float key=1.05,mask=1.,sky=0.;
  if(R==0)l=vec3(-.76,.62,.16);
  else if(R==1){l=vec3(-.3,.93,-.2);vec2 g=p.xz+l.xz*(2.1-p.y)/l.y-vec2(-.34,.86);mask=mix(.1,1.,smoothstep(.56,.5,length(g)));key=1.25;}
  else if(R==2){l=vec3(-.42,.86,.2);key=1.15;}
  else if(R==3){l=vec3(.24,.42,.86);e=vec3(0.,.75,2.2);sky=1.;}
  else if(R==4){l=vec3(.05,.42,.9);e=vec3(0.,.95,2.2);sky=1.;}
  else if(R==5){l=vec3(-.2,.34,.92);e=vec3(0.,.79,2.2);sky=1.;}
  else{l=vec3(-.2,.34,.92);e=vec3(-.17,.7,2.2);sky=1.;}
  l=normalize(l);
  float dif=max(dot(n,l),0.);if(dif>0.)dif*=shade(p+n*.01,l)*mask;
  float ao=1.;for(int i=1;i<4;i++){float s=.07*float(i*i);ao-=max(s-mp(p+n*s),0.)*1.2/float(i);}ao=clamp(ao,.06,1.);
  // 亮的地方是光，暗的地方是同一個顏色的深處
  vec3 deep=tint*tint*.62+tint*.1+cNight*.3;
  vec3 c=tint*cCream*dif*key+deep*ao*ao*(.34+.12*n.y+.13*clamp(p.y,0.,1.6)-.05*p.z)*(1.+uLight*.9);
  if(R==1){float d=abs(dot(vec3(-.34,2.1,.86)-ro,normalize(cross(rd,l))));c+=tint*cCream*.17*smoothstep(.55,.12,d);}
  if(sky>0.){float back=smoothstep(2.17,2.19,p.z);vec3 s;
    if(R>4){s=mix(mix(cAmber*1.02,cRose*.82,smoothstep(.32,.78,p.y)),cTone*.34+cNight*.5,smoothstep(.7,1.32,p.y));float o=length(p.xy-vec2(R==5?.13:-.12,.88));s=mix(s,cCream*1.6,smoothstep(.15,.14,o));s+=cCream*.22*exp(-max(o-.14,0.)*9.);}
    else s=mix(mix(cCream,cAmber,.5),mix(cCream,tint,.86)*.62,smoothstep(.0,.95,p.y));
    c=mix(c,s,back);float b=length(cross(e-ro,rd));c+=cCream*tint*(exp(-b*3.2)*.3+exp(-b*1.2)*.07);}
  // 光照過來才亮，還沒走到的只有一點夜色
  float g=dot(c,vec3(.32,.5,.18));
  c=mix(uLight>.5?mix(cCold,cWall,.42)*(.4+.5*g):mix(cNight*1.4,cCold,.3)*g*.5+cNight*.22,c,lit);
  c=mix(c,uLight>.5?mix(cNight,cCold,.6)*(g*.8+.16):mix(cNight,cCold,.7)*(g*.62+.03),cold);
  // 會走的光
  vec3 w=uW.xyz,v=w-p;float d2=dot(v,v);
  if(uW.w>0.){
    c+=(tint*.75+.1)*cCream*uW.w*max(dot(n,normalize(v)),0.)*ao*.15/(.04+d2);
    float m=dot(w-ro,rd);
    if(m>0.&&m<t+.14){float r=length(ro+rd*m-w);
      vec3 b=cCream*(1.7*smoothstep(.078,.066,r)+.6*exp(-r*r*120.)+.26*exp(-r*5.5));
      for(int k=0;k<2;k++){float f=dot(rd,uTilt[k]),s=dot(w-ro,uTilt[k])/f,q=abs(length(ro+rd*s-w)-(k==0?.2:.145))*min(1.,abs(f)*1.4+.12);float rw=max(.0075,PX*.6);b+=cCream*(1.05*(1.-smoothstep(rw-PX*.5,rw+PX*.5,q))+.16*exp(-q*60.))*step(abs(s-m),.5);}
      c=mix(c,vec3(0.),uLight*smoothstep(.22,.02,r)*.25*uW.w)+b*uW.w;}
  }
  return c;
}

void main(){
  PX=fwidth(vQ.y);vec3 rd=vec3(vQ,0.)-uL;float k=T/max(-rd.z,1e-3);vec2 q=vQ,q1=vQ+rd.xy*k;
  float d0=max(arc(q,A,H),Y0-q.y),d1=max(arc(q1,A,H),Y0-q1.y),w1=max(fwidth(d1),1e-5),open=aa(d0),lit=uS.x,cold=uS.y,here=uS.w;vec2 fw=fwidth(vQ); // 螢幕微分都在分支外面先算好
  R=uS.z>.999||(uS.z>0.&&q.y<mix(-.08,1.6,uS.z))?uRoom.y:uRoom.x;
  vec3 tint=mix(tintOf(),cCold,cold)*mix(.12,1.,lit);
  // 牆：平的，受光看它朝哪邊；門邊沾到一點房間裡的光
  vec3 wall=cWall*uF.x+cTone*uF.y;
  float ed=abs(q.x)-.545;wall*=1.+.5*smoothstep(.02,.042,ed)*(1.-uLight);
  wall*=mix(.74,1.12,smoothstep(-.3,1.7,q.y))*(1.-.3*exp(-abs(q.y+.02)*14.)*step(uF.w,-.2));
  wall+=mix(tint*cCream,vec3(0.),uLight)*(exp(-max(d0,0.)*9.)*.17+exp(-max(d0,0.)*2.6)*.035)*lit*(1.-cold*.8);
  wall=mix(wall,wall*mix(vec3(1.),tint,.35),uLight*exp(-max(d0,0.)*8.)*.6);
  float top=uF.z-q.y,bot=q.y-uF.w;wall*=1.+(.8-uLight*.86)*smoothstep(.05,.04,top)+(.45-uLight*.5)*smoothstep(.045,.035,bot);
  vec3 c=wall;
  if(open>0.){
    // 門框的厚度
    vec2 along=q1-q,oc=q-vec2(0.,H-A);float sF=along.y<0.?(Y0-q.y)/along.y:9.,sS=(A+(along.x<0.?q.x:-q.x))/max(abs(along.x),1e-5);
    if(q.y+along.y*sS>H-A){float u=max(dot(along,along),1e-8),v=dot(oc,along);sS=(sqrt(max(v*v-u*(dot(oc,oc)-A*A),0.))-v)/u;}
    float s=clamp(min(sF,sS),0.,1.);vec2 j=q+along*s,g=sF<sS?vec2(0.,-1.):j.y>H-A?normalize(j-vec2(0.,H-A)):vec2(sign(along.x),0.);
    float face=.62+.38*dot(-g,normalize(vec2(-.5,.8)));
    vec3 r=mix(cWall*.4,tint*cCream,mix(.12,.8,s*s)*mix(.25,1.,lit))*face;
    if(d1<w1)r=mix(r,inside(vec3(q1,0.),normalize(vec3(rd.xy,-rd.z)),lit,cold),clamp(.5-d1/w1,0.,1.));
    // 換畫面的那一條縫
    if(uS.z>0.&&uS.z<1.){float y=abs(q.y-mix(-.08,1.6,uS.z));r+=mix(cCream,cInk,uLight)*(smoothstep(.012,.004,y)*1.3+exp(-y*16.)*.35);}
    c=mix(c,r,open);
  }
  // 門框的線：從那句話出發，上下兩圈各自沿著門走一圈
  float a=.462,hh=1.562,dl=abs(max(arc(q,a,hh),-.02-q.y))-.0,l=q.y>hh-a?(hh-a)+a*atan(q.y-hh+a,max(abs(q.x),1e-4)):max(q.y,0.),u=l/((hh-a)+a*1.5708);
  if(q.y<-.0)dl=9.;
  float way=mix(u,1.-u,uN.y),run=uN.x*1.06,on=smoothstep(run,run-.05,way),tip=on*smoothstep(run-.16,run,way)*(1.-smoothstep(.92,1.05,uN.x));
  float dash=mix(1.,step(.42,fract(way*13.)),uN.z);on*=smoothstep(0.,.12,uN.x)*uN.w;
  vec3 lc=mix(cCream*mix(vec3(1.),cTone,.35),cHot*1.25,uN.z);
  vec2 ln=q.y>hh-a?abs(normalize(q-vec2(0.,hh-a))):vec2(1.,0.);float pw=dot(ln,fw),lw=max(.0098,pw*.6),line=(1.-smoothstep(lw-pw*.5,lw+pw*.5,dl))*dash,halo=exp(-dl*20.)*mix(1.,.55,uN.z);
  if(uLight>.5)c=mix(c,mix(cInk,cHot,uN.z),on*clamp(line+halo*.16,0.,1.));else c+=lc*on*(line*(1.05+1.2*tip)+halo*(.26+.5*tip));
  // 那句話：長短不一的一截一截，繞在腰上
  for(int i=0;i<3;i++){vec4 p=uP[i];if(p.y<=p.x)continue;float m=.5*(p.x+p.y),w=.5*(p.y-p.x)-.042;
    float d=length(vec2(max(abs(q.x-m)-w,0.),q.y+.15))-.042;
    vec3 pc=mix(cCream*mix(vec3(1.),cTone,.42),cHot*1.2,p.w);
    if(uLight>.5)c=mix(c,mix(mix(cWall*.8,cInk,p.z),cHot,p.w),aa(d));
    else c+=pc*(aa(d)*mix(.09,1.02,p.z)+exp(-max(d,0.)*17.)*.34*p.z);}
  // 掉下去的那一圈：整片退進底色
  o=vec4(c*here,here);
}`,r=`${e}
layout(location=0) in vec2 aC;
uniform vec3 uO,uR,uU,uE; uniform vec4 uK;
out vec2 vQ;
void main(){ int i=gl_VertexID/3,j=gl_VertexID%3; float a=(float(i)+float(j==2?1:0)-.5)*.5235988; vQ=j==0?vec2(0.):vec2(sin(a),cos(a)); vec3 v=uO+uR*vQ.x+uU*vQ.y-uE; gl_Position=vec4(v.x*uK.x-v.z*uK.z,v.y*uK.y-v.z*uK.w,0.,-v.z); }`,i=`${e}
in vec2 vQ; out vec4 o; uniform vec3 cWall,cLine,cInk,cHot; uniform vec3 uG; uniform vec4 uPath,uCell[12]; uniform float uLight;
void main(){ float r=length(vQ),a=atan(vQ.x,vQ.y)/.5235988,h=(floor(a)+.5)*.5235988,f=abs(fract(a)-.5),w=fwidth(r)+1e-4; vec2 e=vec2(cos(h),-sin(h));
  float d=abs(dot(e,vQ)),wd=abs(dot(e,dFdx(vQ)))+abs(dot(e,dFdy(vQ)))+1e-4,far=r*mix(1.,1.035,f*2.);
  a=a<-.5?a+12.:a; float k=floor(a+.5),odd=uPath.y*step(abs(k-uPath.w),.1),rr=mix(.7,.47,odd);
  float wall=(1.-smoothstep(0.,wd*1.6,d-.004))*step(.36,r),ring=1.-smoothstep(0.,w*1.6,abs(r-.36)-.003),rim=smoothstep(.93,.97,far);
  float on=step(a+.5,uPath.x)*step(a,5.5)*uPath.z,dash=mix(1.,step(.35,fract(a*5.)),odd),path=(1.-smoothstep(0.,w*1.5,abs(r-rr)-.012))*on*dash,glow=exp(-abs(r-rr)*16.)*on*smoothstep(-.5,0.,a)*smoothstep(0.,.5,uPath.x-a-.5+step(5.9,uPath.x)*.5);
  vec3 c=cWall*uG.x*mix(.62,1.,smoothstep(.2,1.,r)),pc=mix(cInk,cHot,odd);
  vec4 cell=uCell[int(mod(k+24.,12.))];float pane=smoothstep(.0,.05,d)*smoothstep(.36,.4,r)*smoothstep(.965,.93,far)*mix(.45,1.,smoothstep(.4,.95,r));
  if(uLight>.5)c=mix(c,cell.rgb,cell.a*pane*.34);else c+=cell.rgb*cell.a*pane*.17;
  if(uLight>.5){c=mix(c,cLine,clamp((wall+ring)*.32+rim*.12,0.,1.)*uG.y);c=mix(c,pc,path*.85);}
  else c+=cLine*((wall+ring)*.16+rim*.2)*uG.y+pc*(path*1.05+glow*.16);
  o=vec4(c*uG.z,uG.z); }`,a=`${e}
out vec2 vUv; void main(){ vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2); vUv=p; gl_Position=vec4(p*2.-1.,0.,1.); }`,o=`${e}
in vec2 vUv; out vec4 o; uniform sampler2D uTex; uniform vec2 uDir; uniform int uMode;
vec3 s(vec2 u){return texture(uTex,u).rgb;}
vec3 k(vec2 u){vec3 c=s(u);if(uMode==1){float l=max(c.r,max(c.g,c.b));c=min(c*smoothstep(.55,1.25,l),vec3(2.5));}return c;}
void main(){ vec3 c; if(uMode>0)c=.25*(k(vUv+uDir)+k(vUv-uDir)+k(vUv+uDir*vec2(1,-1))+k(vUv+uDir*vec2(-1,1)));
  else{c=s(vUv)*.2270270; c+=(s(vUv+uDir*1.3846154)+s(vUv-uDir*1.3846154))*.3162162; c+=(s(vUv+uDir*3.2307692)+s(vUv-uDir*3.2307692))*.0702703;} o=vec4(c,1.); }`,s=`${e}
in vec2 vUv; out vec4 o; uniform sampler2D uTex,uB1,uB2; uniform vec3 cBg,cHalo,cSoft; uniform vec4 uC,uMask,uGlow; uniform float uLight;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){ vec4 m=texture(uTex,vUv)*smoothstep(0.,uC.w,vUv.y); vec2 q=(vUv*2.-1.-uC.xy)*vec2(uC.z,1.);
  float r=dot(q*vec2(.92,1.1),q*vec2(.92,1.1)); vec3 back=mix(cBg,cHalo,exp(-r*uGlow.z)*uGlow.w);
  float edge=smoothstep(uMask.x,uMask.y,vUv.x)*smoothstep(uMask.z,uMask.w,1.-vUv.y);
  vec2 rim=smoothstep(0.,.13,min(vUv,1.-vUv)); edge*=rim.x*rim.y; back=mix(cBg,back,edge);
  vec3 c=m.rgb+back*(1.-m.a); if(uLight<.5) c+=(texture(uB1,vUv).rgb*uGlow.x+texture(uB2,vUv).rgb*cSoft*uGlow.y)*edge;
  c=uLight>.5?min(c,1.):mix(c,1.-exp(-c),smoothstep(.55,1.6,c)*.9);
  c=pow(max(c,0.),vec3(1./2.2)); c+=(h(gl_FragCoord.xy)-.5)/255.; o=vec4(c,1.); }`,c=12,l=Math.PI/6,u=.59,d=u/Math.tan(l/2),f=u/Math.sin(l/2),p=Math.PI*2,m=18,h=12.7,g=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),_=(e,t,n)=>e+(t-e)*n,v=e=>e*e*(3-2*e),y=(e,t,n)=>v(g((e-t)/(n-t))),b=(e,t)=>(e%t+t)%t,x=[0,1,2,3,5,4],S=4,C=[{at:3,to:0,t:6.5},{at:5,to:1,t:7.75},{at:S,to:6,t:9,keep:!0}],w=[[[-.5,-.1],[.02,.24],[.34,.54]],[[-.5,-.26],[-.12,.4]],[[-.5,.06],[.18,.52]],[[-.46,-.2],[-.06,.16],[.28,.54]],[[-.5,.2],[.3,.5]],[[-.44,-.3],[-.18,.1],[.22,.54]]],T=10.75,E=.62,D=13.49,O=[[0,.5,.66],[5.2,3.72,.12],[10.6,3.98,.03],[13.7,4.12,.1],[m,6.5,.66]];function k(e){let t=0;for(;t<O.length-2&&e>=O[t+1][0];)t++;let[n,r,i]=O[t],[a,o,s]=O[t+1],c=a-n,l=(e-n)/c,u=l*l,d=u*l;return(2*d-3*u+1)*r+(d-2*u+l)*c*i+(-2*d+3*u)*o+(d-u)*c*s}var A=.1,j=.84;function ee(e){let t=y(e,5.05,6.25),n=y(e,13.91,14.94),r=t-y(e,14.19,16.09),i=y(e,15.8,17.8),a=.1*y(e,D,13.65)+1.15*Math.max(0,e-D-.22)**2.1,o=.12*y(e,D,13.65)+.95*Math.max(0,e-D-.22)**1.7,s=(e-A)/j,c=[];for(let t=0;t<6;t++){let n=A+j*t,r=t>S?14.11:T+E*Math.max(0,t-2),a=y(e,r,r+.5),o=1-y(e,15.1,16.4),s=_(.12,1,y(e,n+.02,n+.6)*(1-i)),l=C.find(e=>e.at===t),u=0,d=0,f=0;l&&(u=l.keep?y(e,l.t,l.t+.75):y(e,l.t,l.t+.42)-y(e,l.t+.86,l.t+1.2),l.keep||(f=y(e,l.t+.4,l.t+.54)*(1-y(e,l.t+.9,l.t+1.12))));let p=l?[y(e,l.t+(l.keep?.62:.32),l.t+(l.keep?1.05:.6)),1-y(e,l.t+(l.keep?1.35:.9),l.t+(l.keep?1.65:1.12))]:[0,0];t===S&&(d=y(e,r+.5,r+.85));let m=y(e,13.370000000000001+.11*Math.abs(t-S),13.790000000000001+.11*Math.abs(t-S));c.push({lit:s,test:p,read:a,hold:o,swap:u,to:l?.to??x[t],keep:!!l?.keep,cold:Math.max(d,m),wrong:f,r,came:n})}return{t:e,turn:k(e),out:t,two:r,gone:n,fall:a,slip:o,w:s,rooms:c,rest:i}}function M(e,C={}){let T,E;T=new Promise(e=>{E=e});let D=!1,O=!1,k=!1,A=!0,j=0,M=0,N=0,P=0,F=1,I=0,L=null,R=0,z=0,te=0,B=[],V=C.loop??m,H=C.start??h,ne=matchMedia(`(pointer: coarse)`).matches||Math.min(innerWidth,innerHeight)<500,re=ne?[1.5,1.25,1,.8]:[2,1.5,1.2,1,.8],U=C.quality??0,W={x:0,y:0,tx:0,ty:0},G=matchMedia(`(prefers-reduced-motion: reduce)`),ie=()=>{G.matches&&!C.force&&K(`calm`)},K=t=>{D||(C.onState?.(`gone`,t),e.dispatchEvent(new CustomEvent(`fx:gone`,{detail:t,bubbles:!1})),rn())},q=document.createElement(`canvas`);q.setAttribute(`aria-hidden`,`true`),q.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;pointer-events:none;transition:opacity .7s ease`,C.intro===!1&&(q.style.transition=`none`),getComputedStyle(e).position===`static`&&(e.style.position=`relative`),e.prepend(q);let J=q.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!!C.preserve}),ae={ready:T,setProgress(e){R=g(+e||0),O&&(z=R,L&&Q(H))},pause(){O=!0,cancelAnimationFrame(j),j=0,M=0},resume(){O&&(O=!1,en())},dispose:rn,stats:()=>({tier:U,dpr:F,width:N,height:P,drawn:I,clock:+H.toFixed(2),chip:oe}),renderAt(e,t=0){H=b(e,V),z=R=t,L&&Q(H)}},oe=``,Y={},X={},Z,se,ce,le,ue;if(!J)return queueMicrotask(()=>K(`no-webgl2`)),ae;{let e=J.getExtension(`WEBGL_debug_renderer_info`);oe=String(J.getParameter(e?e.UNMASKED_RENDERER_WEBGL:J.RENDERER))}if(!C.force&&(G.matches||/swiftshader|llvmpipe|software|basic render/i.test(oe)))return queueMicrotask(()=>K(G.matches?`calm`:`software`)),ae;let de=!!J.getExtension(`EXT_color_buffer_float`)||!!J.getExtension(`EXT_color_buffer_half_float`);J.getExtension(`OES_texture_float_linear`);let et=(e,t)=>{let n=J.createProgram(),r=[[J.VERTEX_SHADER,e],[J.FRAGMENT_SHADER,t]].map(([e,t])=>{let r=J.createShader(e);return J.shaderSource(r,t),J.compileShader(r),J.attachShader(n,r),r});return J.linkProgram(n),{p:n,sh:r,u:null}};Object.assign(Y,{panel:et(t,n),cap:et(r,i),blur:et(a,o),final:et(a,s)}),J.flush();let tt=()=>Object.entries(Y).every(([e,t])=>{if(!J.getProgramParameter(t.p,J.LINK_STATUS))return console.warn(e,J.getProgramInfoLog(t.p),...t.sh.map(e=>J.getShaderInfoLog(e))),!1;t.u={};for(let e=J.getProgramParameter(t.p,J.ACTIVE_UNIFORMS);e--;){let n=J.getActiveUniform(t.p,e).name.replace(/\[0\]$/,``);t.u[n]=J.getUniformLocation(t.p,n)}return!0});Z=J.createVertexArray(),se=J.createVertexArray();let nt=J.createBuffer();J.bindVertexArray(Z),J.bindBuffer(J.ARRAY_BUFFER,nt),J.bufferData(J.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),J.STATIC_DRAW),J.enableVertexAttribArray(0),J.vertexAttribPointer(0,2,J.FLOAT,!1,0,0),J.bindVertexArray(null);function rt(){let t=document.createElement(`i`);t.style.cssText=`position:absolute;visibility:hidden;pointer-events:none`,e.append(t);let n=document.createElement(`canvas`);n.width=n.height=1;let r=n.getContext(`2d`,{willReadFrequently:!0}),i=(e,n)=>(t.style.color=``,t.style.color=`var(${e}, ${n})`,r.fillStyle=`#000`,r.fillStyle=getComputedStyle(t).color,r.fillRect(0,0,1,1),[...r.getImageData(0,0,1,1).data].slice(0,3).map(e=>(e/255)**2.2)),a=(C.theme??e.closest(`[data-theme]`)?.dataset.theme??`dark`)===`light`,o=(e,t,n)=>e.map((e,r)=>_(e,t[r],n)),s=(e,t)=>e.map(e=>e*t),c=i(`--c-bg`,a?`#F1F4F8`:`#05080F`),l=i(`--c-raised`,a?`#E4EAF2`:`#121B2C`),u=i(`--c-surface`,a?`#FFFFFF`:`#0A101B`),d=i(`--topic-hpc`,a?`#2F53A0`:`#8FB4FF`),f=i(`--c-hot`,a?`#B2402A`:`#FF9077`),p=i(`--c-trail`,a?`#3E5F86`:`#BFE0FF`),m=i(`--c-core`,a?`#0D1524`:`#FFFFFF`),h=i(`--topic-drl`,a?`#8C5806`:`#F5BE68`),g=i(`--topic-generative`,a?`#75409D`:`#D2AAF7`),v=i(`--topic-language`,a?`#1C6E4D`:`#7FDDB1`),y=i(`--topic-cv`,a?`#0A6F88`:`#5FD4E8`),b=i(`--c-muted`,a?`#566379`:`#8E9BB2`),x=i(`--sky-horizon`,a?`#C9D8E8`:`#0D3355`);t.remove();let S=[1,1,1],w=(e,t)=>{let n=Math.max(...e);return e.map(e=>1-t+t*e/n)};L=a?{light:a,bg:c,wall:u,tone:w(d,.7),amber:w(o(h,f,.08),.8),rose:w(f,.7),teal:w(o(v,y,.45),.62).map(e=>e*.86),plum:w(g,.62),cream:o(S,w(h,.5),.3),cold:o(b,S,.2),hot:f,night:o(p,m,.2),ink:d,halo:x,line:p}:{light:a,bg:c,wall:o(l,x,.3).map(e=>e*.8),tone:d,amber:h,rose:o(f,g,.22),teal:o(v,y,.5),plum:o(g,d,.2),cream:o(S,h,.2),cold:o(b,p,.35),hot:f,night:o(s(x,.5),d,.03),ink:p,halo:x,line:d}}function it(e,t,n,r){let i=de?J.RGBA16F:J.RGBA8,a=de?J.HALF_FLOAT:J.UNSIGNED_BYTE;if(e.w!==t||e.h!==n){at(e),e.m=e.rb=null,e.w=t,e.h=n,e.t=J.createTexture(),J.bindTexture(J.TEXTURE_2D,e.t),J.texImage2D(J.TEXTURE_2D,0,i,t,n,0,J.RGBA,a,null);for(let[e,t]of[[J.TEXTURE_MIN_FILTER,J.LINEAR],[J.TEXTURE_MAG_FILTER,J.LINEAR],[J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE],[J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE]])J.texParameteri(J.TEXTURE_2D,e,t);if(e.f=J.createFramebuffer(),J.bindFramebuffer(J.FRAMEBUFFER,e.f),J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,e.t,0),r){let r=Math.min(F<1.4?4:2,...(J.getInternalformatParameter(J.RENDERBUFFER,i,J.SAMPLES)??[0]).slice(0,1));e.rb=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,e.rb),J.renderbufferStorageMultisample(J.RENDERBUFFER,r,i,t,n),e.m=J.createFramebuffer(),J.bindFramebuffer(J.FRAMEBUFFER,e.m),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,e.rb)}}}function at(e){e.t&&J.deleteTexture(e.t),e.f&&J.deleteFramebuffer(e.f),e.rb&&J.deleteRenderbuffer(e.rb),e.m&&J.deleteFramebuffer(e.m)}function ot(){let t=e.clientWidth||1,n=e.clientHeight||1;F=C.dpr??Math.min(Math.max(devicePixelRatio||1,1.5),re[U]),N=Math.max(2,Math.round(t*F)),P=Math.max(2,Math.round(n*F)),(q.width!==N||q.height!==P)&&(q.width=N,q.height=P);for(let[e,t]of[[`main`,1],[`a`,4],[`b`,4],[`c`,16],[`d`,16]])it(X[e]??={},Math.max(2,Math.ceil(N/t)),Math.max(2,Math.ceil(P/t)),e===`main`)}let st=[`amber`,`rose`,`tone`,`teal`,`plum`,`tone`],ct=new Float32Array(48);function lt(e,t){for(let n=0;n<12;n++){let r=e.rooms[n%6],i=t?n===S?L.hot:L.cold:L[st[x[n%6]]];ct.set([...i,n>5?0:t?n===S?1.6:.35:(r.lit-.12)/.88],n*4)}return ct}function Q(e){ot();let t=ee(m/V*e),n=N/P,r=n<1,i=r?`center`:(C.focus??`auto`)===`auto`?n>1.75?`right`:`center`:C.focus,a=v(z),o=12.6,s=3.72*((r?_(.97,.667,t.two)*Math.min(1,n/.75):_(1.32,.98,t.two)*Math.min(1,n/(i===`center`?1.45:1.9)))*_(1,1.16,a)),h=i===`right`?.385:i===`left`?-.385:0,b=r?-.36:.08,T=_(-.7,.24,t.two),E=[W.x*.6,_(2.9,2.6,t.two)+W.y*.4+a*.6,o],D=[s/n,s,0,0];D[2]=h+E[0]*D[0]/o,D[3]=b+E[1]*D[1]/o;let O=[-.62,.3,.72],k=[.8,.2,.55];J.bindFramebuffer(J.FRAMEBUFFER,X.main.m??X.main.f),J.viewport(0,0,N,P),J.clearColor(0,0,0,0),J.clear(J.COLOR_BUFFER_BIT),J.disable(J.BLEND);let A=n=>{let r=n?_(.955,1,y(e,6.05,6.35)):1,i=T+(n?_(-.06,-2.1,t.out)-t.fall:0),a=n?1-t.gone:1,o=1.8,s=n?-.12:-.3,m=t.turn+(n?t.slip:0);if(a<.004)return;if(E[1]>i+o*r){let{p:e,u:s}=Y.cap;J.useProgram(e),J.bindVertexArray(se);let c=-m*l,u=f*r;J.uniform3f(s.uO,0,i+o*r,0),J.uniform3f(s.uR,Math.cos(c)*u,0,-Math.sin(c)*u),J.uniform3f(s.uU,Math.sin(c)*u,0,Math.cos(c)*u),J.uniform3fv(s.uE,E),J.uniform4fv(s.uK,D),J.uniform3fv(s.cWall,L.wall),J.uniform3fv(s.cLine,L.line),J.uniform3fv(s.cInk,L.ink),J.uniform3fv(s.cHot,L.hot),J.uniform4f(s.uPath,g(t.w,0,6),+!!n,n?1:1-t.rest,S),J.uniform4fv(s.uCell,lt(t,n)),J.uniform3f(s.uG,(L.light?.95:.8)*(n?_(.4,1,y(t.fall,0,1.3)):1),1,a),J.uniform1f(s.uLight,+L.light),J.drawArrays(J.TRIANGLES,0,36)}let{p:h,u:v}=Y.panel;J.useProgram(h),J.bindVertexArray(Z),J.uniform3fv(v.uE,E),J.uniform4fv(v.uK,D),J.uniform1f(v.uLight,+L.light);for(let[e,t]of[[`cWall`,`wall`],[`cTone`,`tone`],[`cAmber`,`amber`],[`cRose`,`rose`],[`cTeal`,`teal`],[`cPlum`,`plum`],[`cCream`,`cream`],[`cCold`,`cold`],[`cHot`,`hot`],[`cNight`,`night`],[`cInk`,`ink`]])J.uniform3fv(v[e],L[t]);for(let f=0;f<c;f++){let c=(f-m)*l,h=Math.sin(c),g=Math.cos(c),b=[h*d*r,i,g*d*r],C=[E[0]-b[0],E[1]-b[1],E[2]-b[2]],T=C[0]*h+C[2]*g;if(T<.02)continue;let D=f%6,A=f<6,j=t.rooms[D],ee=[(C[0]*g-C[2]*h)/r,C[1]/r,T/r],M=y(T/Math.hypot(...C),.04,.3);J.uniform3fv(v.uO,b),J.uniform3f(v.uR,g*r,0,-h*r),J.uniform3f(v.uU,0,r,0),J.uniform4f(v.uQ,u,s,o,0),J.uniform3fv(v.uL,ee);let N=n&&A?j.swap:0,P=n?j.cold*(A?1:y(e,13.790000000000001,14.19)):0,F=A?j.lit:.12;J.uniform2i(v.uRoom,x[D],n&&A?j.to:x[D]),J.uniform4f(v.uS,F,P,N,a);let I=e<10.35,R=n&&A&&(I?!j.keep:D===S),z=A?I?j.test[0]:n&&D>S?0:j.read:0;R&&(z*=I?.7:.62),J.uniform4f(v.uN,z,+!!n,R?I?j.wrong:y(e,j.r+.42,j.r+.52):0,M*(I?j.test[1]:j.hold*(n?1-y(e,13.69,14.09)*+!R:1)));let te=Math.max(0,h*O[0]+g*O[2]),B=Math.max(0,h*k[0]+g*k[2]);J.uniform4f(v.uF,L.light?.5+.47*te:.3+1.05*te,L.light?0:.012+.03*B,o,s);{let r=t.w-f,i=!n&&A&&r>0&&r<1,a=2*r-1+.42*Math.sin(p*r)/Math.PI;J.uniform4f(v.uW,a*.95,.68+.035*Math.sin(e*2.6),.44,i?1-Math.abs(a)**8:0);let o=e*1.7,s=e*-1.3+1;J.uniform3fv(v.uTilt,[Math.cos(o)*.7,.62,Math.sin(o)*.7+.35,Math.sin(s)*.8,.3,Math.cos(s)*.8+.2].map(e=>e))}let V=new Float32Array(12);n||w[D].forEach(([n,r],i)=>{let a=(n+r)/4/u+.5,o=A?y(t.w-D,a-.12,a+.1):0,s=1-.38*y(e,5.2,6),c=A?y(e,j.r-.3+a*.4,j.r-.1+a*.4):0,l=_(o*s,1,c)*(1-t.rest);V.set([n,r,Math.max(.12,l)+j.wrong*.5*A,A?Math.max(j.wrong,D===S?y(e,j.r+.42,j.r+.6)*(1-y(e,14.09,14.790000000000001)):0):0],i*4)}),J.uniform4fv(v.uP,V),J.drawArrays(J.TRIANGLE_STRIP,0,4)}};if(t.out>.002&&A(!0),A(!1),X.main.m&&(J.bindFramebuffer(J.READ_FRAMEBUFFER,X.main.m),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,X.main.f),J.blitFramebuffer(0,0,N,P,0,0,N,P,J.COLOR_BUFFER_BIT,J.NEAREST),J.invalidateFramebuffer(J.READ_FRAMEBUFFER,[J.COLOR_ATTACHMENT0])),J.bindVertexArray(se),!L.light){let{p:e,u:t}=Y.blur;J.useProgram(e),J.uniform1i(t.uTex,0),J.activeTexture(J.TEXTURE0);let n=(e,n,r,i,a=0)=>{let o=a?e:n;J.bindFramebuffer(J.FRAMEBUFFER,n.f),J.viewport(0,0,n.w,n.h),J.bindTexture(J.TEXTURE_2D,e.t),J.uniform2f(t.uDir,r/o.w,i/o.h),J.uniform1i(t.uMode,a),J.drawArrays(J.TRIANGLES,0,3)},r=(e,t,r)=>{n(e,t,1,0),n(t,e,0,1),n(e,t,r,0),n(t,e,0,r)};n(X.main,X.a,1,1,1),r(X.a,X.b,1.6),n(X.a,X.c,1,1,2),r(X.c,X.d,1.7)}{let{p:e,u:t}=Y.final;J.useProgram(e),J.bindFramebuffer(J.FRAMEBUFFER,null),J.viewport(0,0,N,P),[[`uTex`,X.main],[`uB1`,X.a],[`uB2`,X.c]].forEach(([e,n],r)=>{J.activeTexture(J.TEXTURE0+r),J.bindTexture(J.TEXTURE_2D,n.t),J.uniform1i(t[e],r)}),J.uniform3fv(t.cBg,L.bg),J.uniform3fv(t.cHalo,L.halo),J.uniform3fv(t.cSoft,L.halo.map(e=>_(.35,e/Math.max(...L.halo),.6))),J.uniform4f(t.uC,h,b,n,r?.04:.08),J.uniform1f(t.uLight,+L.light),J.uniform4f(t.uGlow,L.light?0:.34,L.light?0:.26,3,(L.light,.75)),J.uniform4f(t.uMask,i===`right`?.34:-1,i===`right`?.5:-.5,r?.36:-1,r?.48:-.5),J.drawArrays(J.TRIANGLES,0,3)}I++}let $={sum:0,was:0,from:0,same:0,back:0,fine:0,up:0};function ut(e){if(C.quality!=null||(B.push(e),$.sum+=e,B.length<45&&$.sum<2500))return;let t=B.sort((e,t)=>e-t)[B.length>>1],n=re.length-1;if(B=[],$.sum=0,$.was&&t>$.was*.92){if(++$.same<2)return;U=$.from,$.was=$.same=0,$.back++,t>90&&K(`too-slow`)}else $.was=$.same=0,t<=21?(te=0,U&&t<18&&++$.fine>8&&$.up<2&&($.fine=0,$.up++,U--)):($.fine=0,U<n&&$.back<2?($.was=t,$.from=U,U=Math.min(n,U+(t>60?2:1))):t>45&&++te>2&&K(`too-slow`))}function dt(e){if(j=0,D||O||!A||document.hidden)M=0;else{if(M){let t=e-M;if(ut(t),D)return;H=b(H+Math.min(t,60)/1e3,V),z+=(R-z)*(1-Math.exp(-t/160)),W.x+=(W.tx-W.x)*(1-Math.exp(-t/400)),W.y+=(W.ty-W.y)*(1-Math.exp(-t/400))}M=e,Q(H),j=requestAnimationFrame(dt)}}function en(){j||D||k||O||!A||document.hidden||!L||(j=requestAnimationFrame(dt))}ce=new IntersectionObserver(([e])=>{A=e.isIntersecting,en()}),le=new ResizeObserver(()=>{L&&!j&&Q(H)}),ue=new MutationObserver(()=>{rt(),j||Q(H)});let tn=t=>{let n=e.getBoundingClientRect();W.tx=g((t.clientX-n.left)/n.width*2-1,-1,1),W.ty=g((t.clientY-n.top)/n.height*2-1,-1,1)},nn=e=>{e.preventDefault(),k=!0,cancelAnimationFrame(j),j=0,setTimeout(K,300,`context-lost`)};document.addEventListener(`visibilitychange`,en),G.addEventListener(`change`,ie),q.addEventListener(`webglcontextlost`,nn),C.interactive!==!1&&!ne&&addEventListener(`pointermove`,tn,{passive:!0}),ue.observe(document.documentElement,{attributes:!0,attributeFilter:[`data-theme`,`style`,`class`]});{let t=e.closest(`[data-theme]`);t&&t!==document.documentElement&&ue.observe(t,{attributes:!0,attributeFilter:[`data-theme`,`style`]})}function rn(){if(!D){if(D=!0,cancelAnimationFrame(j),ce?.disconnect(),le?.disconnect(),ue?.disconnect(),ce&&(document.removeEventListener(`visibilitychange`,en),G.removeEventListener(`change`,ie),removeEventListener(`pointermove`,tn),q.removeEventListener(`webglcontextlost`,nn)),J){for(let{p:e,sh:t}of Object.values(Y))t.forEach(e=>J.deleteShader(e)),J.deleteProgram(e);for(let e of Object.values(X))at(e);Z&&(J.deleteVertexArray(Z),J.deleteVertexArray(se)),J.getExtension(`WEBGL_lose_context`)?.loseContext()}q.remove(),E(!1)}}let an=J.getExtension(`KHR_parallel_shader_compile`);return(function t(){if(D)return;if(an&&Object.values(Y).some(({p:e})=>!J.getProgramParameter(e,37297)))return void setTimeout(t,16);if(!tt())return K(`shader`);try{rt(),Q(H)}catch(e){return console.warn(e),K(`draw`)}let n=J.getError();if(n)return console.warn(`gl`,n),K(`gl-error`);q.style.opacity=1,E(!0),C.onState?.(`ready`),ce.observe(e),le.observe(e),en()})(),ae}export{M as mount};