import{r as e}from"./FxSlot.astro_astro_type_script_index_0_lang.Dy91h7ad.js";var t=`#version 300 es
precision highp float;precision highp int;precision highp sampler2DArray;
layout(std140) uniform G{
  mat4 VP;
  vec4 EYE;
  vec4 TM;
  vec4 RG;
  vec4 CO;
  vec4 LN;
  vec4 VW;
  vec4 C[12];
};
#define TAU 6.2831853
const float SLOTS=8.,FILM=.93,R0=2.62,ASP=1.6;
const vec2 TOK=vec2(40.,25.);
float sat(float x){return clamp(x,0.,1.);}
float ease(float a,float b,float x){x=sat((x-a)/(b-a));return x*x*(3.-2.*x);}
uvec3 pcg(uvec3 v){v=v*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>16u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return v;}
vec3 rnd(uint a,uint b,uint c){return vec3(pcg(uvec3(a,b,c)))/4294967296.;}

float leave(vec2 cell,float k){vec3 r=rnd(uint(cell.x+cell.y*40.),uint(k+3.),9u);return sat(r.x*.62+.38*abs(cell.x/40.-.5)*2.)*.6;}
vec3 lean(vec3 p){return vec3(p.x,p.y*RG.z-p.z*RG.w,p.y*RG.w+p.z*RG.z);}

vec3 ring(float k,float v,out vec3 n){float th=k*TAU/SLOTS+RG.y;n=vec3(sin(th),0.,cos(th));float h=TAU*R0/SLOTS*FILM/ASP;return vec3(n.x*R0,v*h,n.z*R0)*RG.x;}

float side(float b){return (b-2.)*.5;}
vec3 lane(float b,float s){
  float l=side(b),g=s*(.47+.028*s),sw=.2*sin(TM.x*.23+b*1.7)*LN.y;
  float tw=(1.-sat(s/3.4))*1.1+sw;
  vec3 p=vec3((.66*s+.102*s*s)*(1.-.10*l*l),l*g*cos(tw)+.05*sin(TM.x*.5+b*2.+s)*sat(s*.4)-.12*(1.-l*l)*sat(s*.3),l*g*.95*sin(tw)+.085*s*s*(1.-.7*l*l)+.24*cos(b*2.6)*sat(s*.4));
  p.x*=LN.x;return p;
}
float wide(float s){return .50+.215*s;}

vec3 leaf(float b,float s,vec2 q,out vec3 n){
  vec3 c=lane(b,s),t=normalize(lane(b,s+.08)-lane(b,s-.08))*LN.x;
  vec3 u=normalize(vec3(t.x,t.y*.2,t.z*.8-.12*LN.x));n=normalize(cross(u,vec3(0.,1.,0.)));vec3 v=cross(n,u);
  float w=wide(s),x=q.x-.5;
  return c+u*x*w+v*(q.y-.5)*w/ASP-n*x*x*w*.42;
}

vec3 arc(float b,float f){return vec3(0.,(b>1.5?1.:-1.)*(.62+.26*abs(b-2.)),1.1)*2.*f*(1.-f);}
vec3 tint(float b){return b<.5?C[8].rgb:b<1.5?C[5].rgb:b<2.5?C[7].rgb:b<3.5?C[6].rgb:C[3].rgb;}
`,n=`#version 300 es
out vec2 uv;void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(uv*2.-1.,0.,1.);}`,r=`#version 300 es
precision highp float;precision highp int;
uniform sampler2D uH;
uniform vec4 uCam;
uniform vec4 uFut;
uniform vec4 uLook;
uniform vec4 uMore;
uniform vec3 uK[13];
uniform ivec2 uN;
in vec2 uv;out vec4 o;
#define sat(x) clamp(x,0.,1.)
float bendTo(float d,float b){float e=max(0.,d-uFut.y);return 2.1*sin(d*.155)+1.15*sin(d*.29+1.3)+b*e*e/(e+9.)*.95;}
float road(float d){return bendTo(d,uFut.x);}
float rise(float d,float k){return smoothstep(uMore.x,uMore.x-9.,d-uCam.x+6.*k);}
float hgt(ivec2 c){
  vec4 t=texelFetch(uH,c&63,0);
  float d=-float(c.y)-.5,off=abs(float(c.x)+.5-road(d));
  float h=t.r*1.08+step(.80,t.a)*t.g*uLook.z;
  h=floor((h*smoothstep(.8,6.,off)+.012*max(0.,off-5.))*13.)*.5;
  return h*rise(d,t.b);
}
bool march(vec3 ro,vec3 rd,int n,out float t,out vec3 nn,out ivec2 cell,out float h){
  
  t=ro.y>11.&&rd.y<0.?(11.-ro.y)/rd.y:0.;
  vec2 c=floor(ro.xz+rd.xz*t),iv=1./(abs(rd.xz)+1e-5),st=vec2(rd.x<0.?-1.:1.,rd.z<0.?-1.:1.);
  vec2 tm=(st*(c-ro.xz)+max(st,0.))*iv;nn=vec3(0.,1.,0.);bool sx=false;
  for(int i=0;i<n;i++){
    cell=ivec2(c);h=max(hgt(cell),uFut.z);
    float yi=ro.y+rd.y*t;
    if(yi<h&&i>0){nn=sx?vec3(-st.x,0.,0.):vec3(0.,0.,-st.y);return true;}
    float tn=min(tm.x,tm.y);
    if(ro.y+rd.y*tn<h){t=(h-ro.y)/rd.y;nn=vec3(0.,1.,0.);return true;}
    t=tn;sx=tm.x<tm.y;if(sx){tm.x+=iv.x;c.x+=st.x;}else{tm.y+=iv.y;c.y+=st.y;}
    if(rd.y>0.&&yi>14.)break;
  }
  
  if(rd.y>-.004)return false;
  t=-ro.y/rd.y;cell=ivec2(floor((ro+rd*t).xz));h=0.;nn=vec3(0.,1.,0.);return true;
}
vec3 sky(vec3 rd){
  float e=max(rd.y,0.);vec3 c=mix(uK[1],uK[0],1.-exp(-e*5.5));
  float a=atan(rd.x,-rd.z);
  float w=sin(a*3.+uLook.x*.05+4.*e)*.5+.5;
  c+=(uK[1]-uK[0])*.45*w*exp(-pow((e-.2-.07*sin(a*2.3+1.))*9.,2.));
  float s=length(vec2((a-.3)*.8,(rd.y-.01)*3.4));
  c*=1.-.5*(1.-uLook.y)*smoothstep(0.,.55,-rd.y);
  return c+(uK[1]*.24*exp(-s*s*3.)+uK[5]*(.20*exp(-s*s*9.)+.12*exp(-s*s*60.)))*mix(1.,.3,uLook.y);
}
void main(){
  float d0=uCam.x,up0=sat((uCam.y-5.2)/9.8),x0=mix(road(d0),road(d0+13.),up0),la=7.+13.*up0;
  vec3 ro=vec3(x0,uCam.y,-d0);
  float yaw=atan(road(d0+la)-x0,la)*.85,cy=cos(yaw),sy=sin(yaw),cp=cos(uCam.z),sp=sin(uCam.z);
  vec2 q=(uv*2.-1.-uMore.yz)*vec2(uCam.w,1.)*.56*uMore.w;
  vec3 r=normalize(vec3(q.x,q.y,-1.));
  r=vec3(r.x,r.y*cp+r.z*sp,r.z*cp-r.y*sp);
  vec3 rd=vec3(r.x*cy-r.z*sy,r.y,r.z*cy+r.x*sy);
  float t,h;vec3 n;ivec2 c;
  vec3 far=sky(rd),col=far,lit=vec3(0.);
  vec3 L=normalize(vec3(.62,.55,-.5));
  float edgeW=.56*uMore.w*2./float(textureSize(uH,0).x>0?uN.x>50?700:200:1);
  float hit=60.;
  if(march(ro,rd,uN.x,t,n,c,h)){
    hit=t;vec3 p=ro+rd*t;vec2 f=p.xz-vec2(c);
    float d=-p.z,up=n.y;
    bool wet=h<=uFut.z+.001&&uFut.z>0.;
    float hh=sat(h/6.);
    vec3 base=hh<.35?mix(uK[2],uK[3],hh/.35):mix(uK[3],uK[4],(hh-.35)/.65);
    base*=mix(.86,.95,uLook.y)+mix(.28,.07,uLook.y)*texelFetch(uH,c&63,0).b;
    float ao=1.;
    if(up>.5){
      float hx0=hgt(c-ivec2(1,0)),hx1=hgt(c+ivec2(1,0)),hz0=hgt(c-ivec2(0,1)),hz1=hgt(c+ivec2(0,1));
      vec4 dh=sat((vec4(hx0,hx1,hz0,hz1)-h)*.9);
      vec4 k=vec4(f.x,1.-f.x,f.y,1.-f.y);
      vec4 s=dh*(1.-smoothstep(0.,.62,k))*.62;ao=(1.-s.x)*(1.-s.y)*(1.-s.z)*(1.-s.w);
    }else ao=mix(.42,1.,smoothstep(0.,1.4,p.y-hgt(c+ivec2(n.xz))));
    float sh=1.;
    if(uN.y>0&&t<70.){float t2,h2;vec3 n2;ivec2 c2;if(march(p+n*.01+vec3(0.,.002,0.),L,uN.y,t2,n2,c2,h2))sh=.0;}
    float df=sat(dot(n,L))*sh,rx=road(d);vec2 rq=vec2(p.x-rx,p.y);float r2=dot(rq,rq);
    if(uLook.y>.5)col=mix(uK[2],base,sat(.16+ao*(up>.5?.60:.42)+df*.55));
    else col=base*(mix(uK[0],uK[1],.5+.5*up)*(ao*.95)+.035*ao+uK[5]*df*.62);
    
    float near=(up>.5?.30:sat(-n.x*sign(rq.x)*1.2+.12*abs(n.z)))/(1.+r2*.30)*mix(.55,1.,ao)*smoothstep(uFut.w+3.,uFut.w-1.,d);
    col=uLook.y>.5?mix(col,uK[6],sat(near*.42)):col+uK[6]*(base*1.6+.05)*near*1.7;
    
    vec2 g=up>.5?f:vec2(n.x!=0.?f.y:f.x,fract(p.y*2.)*.5+.25);
    vec2 m=min(g,1.-g);float w=edgeW*t*1.6;
    float ln=up>.5?1.-smoothstep(.012,.012+w,min(m.x,m.y)):1.-smoothstep(.012,.012+w,m.x);
    ln=max(ln,up>.5?0.:1.-smoothstep(.02,.02+w,h-p.y));
    col=mix(col,uK[7]*mix(1.,.9,uLook.y),ln*(up>.5?.5:.32)*exp(-t*.075)*mix(.55,1.,sh));
    if(uLook.w>0.&&d>uFut.y)for(int i=0;i<4;i++){float xx=bendTo(d,float(i<2?i-2:i-1)*.72),ee=abs(p.x-xx),k=uLook.w*(smoothstep(.07+w,.02,ee)*(.35+.65*smoothstep(.36,.42,abs(fract(d*.7-uLook.x*.25)-.5)))+.16*exp(-ee*ee*7.))*exp(-t*.022);col=uLook.y>.5?mix(col,uK[9+i],sat(k*.7)):col+uK[9+i]*k*.8;}
    
    float ri=rise(d,texelFetch(uH,c&63,0).b);col+=(uLook.y>.5?-.35*(1.-uK[1]):uK[7]*1.1)*ri*(1.-ri)*(ln*1.6+.12);
    if(wet){
      vec2 wv=sin(p.xz*vec2(5.,2.)+uLook.x*vec2(.7,.9))*.02;
      vec3 rr=reflect(rd,normalize(vec3(wv.x,1.,wv.y)));rr.y=abs(rr.y)+.01;float fr=.22+.78*pow(1.-sat(-rd.y),4.);
      col=mix(uK[2]*.55,sky(normalize(rr)),fr);
    }
    
    if(h<=.51||wet){
      float x=rx,sl=(road(d+.2)-x)/.2,e=abs(p.x-x)/sqrt(1.+sl*sl);
      float done=smoothstep(uFut.w+.2,uFut.w-.2,d);
      float dash=smoothstep(.38,.44,abs(fract(d*.8)-.5));
      float on=done+(1.-done)*dash*.55*exp(-max(0.,d-uFut.w)*.05);
      float ww=.085+w*.8;
      float run=.65+.6*pow(.5+.5*sin(d*1.1-uLook.x*3.),6.);
      vec3 gl=(uK[6]*(smoothstep(ww+w,ww*.6,e)*1.1+exp(-e*e*2.6)*.5*(up>.5?1.:.5))+(uK[6]*.5+.5)*smoothstep(ww*.9+w,0.,e)*.85)*on*run;
      col=uLook.y>.5?mix(col,uK[6],sat(smoothstep(ww+w,ww*.6,e)+exp(-e*e*4.)*.22)*on):col;lit=gl*(1.-uLook.y);
    }
    
    float air=exp(-pow(t*mix(.036,.0165,up0),mix(2.,2.3,up0)));col=mix(far,col,air)+lit*pow(air,.45);
  }
  
  vec3 a=vec3(road(uFut.w),.35,-uFut.w)-ro;float ta=dot(a,rd);
  if(ta>0.&&ta<hit+.8){float dd=length(a-rd*ta);vec3 g=vec3(.0065/(dd*dd+.004));col=uLook.y>.5?mix(col,uK[6],sat(g.x)):col+uK[6]*min(g,vec3(2.4));}
  
  float bz=34.+64.*max(0.,ceil((d0-31.)/64.));vec2 bc=vec2(road(bz)+5.5,-bz)-ro.xz;float tb=dot(bc,rd.xz)/dot(rd.xz,rd.xz);
  if(tb>0.){float dd=length(rd.xz*tb-bc)*length(vec3(rd.xz,0.))/length(rd.xz),y=ro.y+rd.y*tb;
    float vis=(tb<hit?1.:0.)*smoothstep(0.,3.,y)*exp(-max(y,0.)*.055)*smoothstep(3.5,11.,tb)*mix(1.,exp(-pow(tb*.017,2.)),up0);
    float g=(exp(-dd*dd*40.)*.9+.16*exp(-dd*dd*2.5))*vis;col=uLook.y>.5?mix(col,uK[8],sat(g*.8)):col+uK[8]*g;}
  o=vec4(max(col,0.),1.);
}`,i=`${t}
uniform vec4 uCore;
in vec2 uv;out vec4 o;
void main(){
  vec2 d=(uv-uCore.xy)*vec2(VW.x/VW.y,1.);float r=length(d);
  vec3 g=mix(mix(C[1].rgb,C[5].rgb,.25*TM.y),mix(C[1].rgb,C[7].rgb,.4),TM.w);
  float a=.34*exp(-r*r*2.6)+.16*exp(-r*1.5);
  vec3 c=CO.w>.5?mix(C[0].rgb,C[2].rgb,a*1.15):C[0].rgb+g*a*.62;
  o=vec4(c,1.);
}`,a=`${t}
uniform vec4 uA[34],uB[34];
uniform vec4 uW[3];
out vec2 vU;out vec3 vN,vP;flat out vec4 fA,fB;
const float M=.07;
void main(){
  vec4 A=uA[gl_InstanceID];fA=A;fB=uB[gl_InstanceID];
  vec2 u=(vec2(float(gl_VertexID>>1)/16.,float(gl_VertexID&1))-.5)*(1.+2.*M)+.5;
  vec3 p,n;
  if(A.x<.5){p=lean(ring(A.z+(u.x-.5)*FILM,u.y-.5,n));n=lean(n);}
  else if(A.x>2.5){
    float f=fB.y,g=f*f*(3.-2.*f);vec3 m;
    p=mix(lean(ring(A.w+(u.x-.5)*FILM,u.y-.5,n)),leaf(A.y,A.z,u,m),g)+arc(A.y,f);n=normalize(mix(lean(n),m,g));fB.y=0.;
  }
  else{
    p=leaf(A.y,A.z,u,n);
    if(A.x>1.5){float k=uW[0].w;p=mix(p,uW[0].xyz+uW[1].xyz*(u.x-.5)+uW[2].xyz*(u.y-.5),k);n=normalize(mix(n,normalize(EYE.xyz),k));}
  }
  vU=u;vN=n;vP=p;gl_Position=VP*vec4(p,1.);
}`,o=`${t}
uniform sampler2DArray uPics;uniform sampler2D uHero;uniform float uHeroOn;uniform vec4 uW[3];
in vec2 vU;in vec3 vN,vP;flat in vec4 fA,fB;out vec4 o;

float lum(vec2 u){return dot(min(texture(uHero,u).rgb,1.),vec3(.3,.59,.11));}
vec3 calm(vec2 u){
  vec2 r=1./vec2(textureSize(uHero,0));vec3 m=texture(uHero,u).rgb;
  float a=lum(u-r),b=lum(u+vec2(r.x,-r.y)),c=lum(u+vec2(-r.x,r.y)),d=lum(u+r),e=lum(u);
  float lo=min(e,min(min(a,b),min(c,d))),hi=max(e,max(max(a,b),max(c,d)));
  if(hi-lo<.012)return m;
  vec2 g=vec2(c+d-a-b,a+c-b-d);g=clamp(g/(min(abs(g.x),abs(g.y))+max((a+b+c+d)*.03,.008)),-8.,8.)*r;
  vec3 p=.5*(texture(uHero,u-g/6.).rgb+texture(uHero,u+g/6.).rgb),q=p*.5+.25*(texture(uHero,u-g*.5).rgb+texture(uHero,u+g*.5).rgb);
  float k=dot(min(q,1.),vec3(.3,.59,.11));return k<lo||k>hi?p:q;
}
void main(){
  
  bool inside=gl_FrontFacing;vec2 u=vU;if(inside)u.x=1.-u.x;
  vec2 e=vec2(ASP,1.);float r=.045;vec2 q=abs(vU-.5)*e-(.5*e-r);
  float sd=length(max(q,0.))+min(max(q.x,q.y),0.)-r,px=fwidth(sd);
  float in1=smoothstep(px*.6,-px*.6,sd);
  float win=fA.x>1.5&&fA.x<2.5?1.:0.,sg=fB.y;bool mem=fA.x>2.5;
  vec3 V=normalize(EYE.xyz-vP);float fc=abs(dot(normalize(vN),V));
  
  vec3 im=texture(uPics,vec3(clamp(u,.002,.998),fA.w),sg*4.4).rgb;
  if(win>.5&&uHeroOn>.5)im=calm(u);
  vec3 tn=mem?mix(C[1].rgb,mix(C[2].rgb,vec3(1.),.4),1.-CO.w):fA.x<.5?(fA.z>6.5?C[7].rgb:mix(C[1].rgb,C[2].rgb,.5)):tint(fA.y);
  if(sg>.004){
    float st=floor(TM.x*8.+fA.w*.37);
    float dens=mix(1.,.5,sat(fwidth(u.x)*90.-.4));
    vec2 g1=floor(u*vec2(112.,70.)*dens),g2=floor(u*vec2(28.,17.5));
    vec3 n1=rnd(uint(g1.x+g1.y*256.),uint(fA.w),uint(st)),n2=rnd(uint(g2.x+g2.y*256.),uint(fA.w)+50u,uint(floor(st*.5)));
    vec3 z=(n1-.5)*.58+(n2-.5)*.36*sg;
    z=mix(z,vec3(dot(z,vec3(.5))),.72);
    vec3 grey=mix(mix(C[0].rgb,tn,.38),mix(C[0].rgb,tn,.24),CO.w);
    im=mix(im,grey,sg*sg*.86)+z*mix(tn*1.15+.12,mix(vec3(.6),tn,.35),CO.w)*sg*mix(.95,.75,CO.w);
  }
  float a=in1*fB.x;
  
  float edge=0.;
  if(fB.z>0.){
    vec2 c=floor(clamp(u,0.,.999)*TOK);float t=leave(c,fA.z);
    float go=smoothstep(t,t+.05,fB.z);edge=go*(1.-go)*4.+.9*smoothstep(t-.10,t,fB.z)*(1.-go);
    vec2 f=abs(fract(u*TOK)-.5);float dot1=smoothstep(.30,.12,max(f.x,f.y));
    a*=mix(1.,.5*step(.4,dot1)*step(.55,fract(t*37.)),go);
  }
  vec3 cold=mix(C[2].rgb,C[1].rgb,CO.w);
  im+=edge*mix(cold*.55,-.25*(1.-cold),CO.w);
  
  float sh=u.x*.9-u.y*.6-.1+vN.x*.8;
  float fr=pow(1.-fc,3.);
  im=mix(im,mix(cold,C[2].rgb,.4),sat(fr*.32+.05*exp(-sh*sh*30.))*(1.-win));
  if((fA.x<.5||mem)&&CO.w<.5)im*=1.35;
  float back=inside||fA.x>.5?1.:.62;
  im=mix(C[0].rgb,im,back);
  
  float w=length(EYE.xyz-vP);float fog=fA.x<.5?sat((w-9.6)*.17):0.;
  im=mix(im,C[0].rgb,fog*mix(.72,.34,CO.w));
  
  im=mix(im,mix(im*1.25+tn*.3,mix(tn,vec3(1.),.35),CO.w),fB.w*mix(.8,.32,CO.w));
  
  float lw=max(px*.75,.004);
  float line=1.-smoothstep(lw,lw+px,abs(sd+lw));
  float bd=(fA.x<.5?.62*(1.-fog*.7)*mix(1.,.5,sat(fB.z*1.6)):mem?1.:mix(.55,1.,max(sg,fB.w)))*(1.-smoothstep(.55,1.,uW[0].w)*win);
  vec3 lc=mix(tn,mix(vec3(1.),C[9].rgb,CO.w),.18)*mix(1.25,.9,CO.w);
  im=mix(im,lc*(1.+fB.w*(1.-CO.w)),line*bd*in1);
  a=max(a,line*bd*fB.x*.9);
  if(a<.02)discard;
  o=vec4(im*a,a);
}`,s=`${t}
uniform sampler2DArray uPics;
uniform float uCount;
out vec4 vC;flat out float vR;
void main(){
  uint id=uint(gl_VertexID);vec3 r=rnd(id,1u,3u),q=rnd(id,2u,5u),w=rnd(id,3u,7u);
  float t=TM.x;
  
  float k=floor(r.x*7.);vec2 cell=floor(r.yz*TOK),uv=(cell+.5+(q.xy-.5)*.85)/TOK;
  float lv=leave(cell,k);
  float drip=0.;
  float a=ease(lv,lv+.4,TM.y);
  
  float tr=fract(t*.075+q.z);bool leak=w.z<.07;
  if(leak)a=max(a,ease(.02,.98,tr));
  vec3 n;vec3 p0=ring(k+(uv.x-.5)*FILM,uv.y-.5,n)+n*.015*RG.x;
  
  float sh=w.x<.08?0.:w.x<.25?1.:w.x<.55?2.:3.,lon=floor(w.y*56.),jit=(w.z-.5);
  float ph=(lon+.5*mod(sh,2.)+jit*.16)*TAU/56.+t*.10*(mod(sh,2.)<.5?1.:-.7);
  float run=fract(q.z+t*(.045+.012*sh)),la=run*3.14159,sl=sin(la);
  float big=(.52+.25*sh)*(1.+.05*sin(ph*3.+t*.8+sh*2.));
  vec3 dir=vec3(sl*cos(ph),cos(la),sl*sin(ph));
  float wv=sin(ph*2.+t*.7+sh*1.7)+sin(la*3.-t*1.3)+sin(ph*5.-t*.5);
  vec3 p1=dir*sl*sl*big*vec3(1.,1.75,1.)*CO.x;
  bool heart=q.x<.10;if(heart)p1=normalize(w-.5+1e-3)*pow(r.x*.99+.01,.6)*.26*CO.x*(1.+.12*sin(t*1.7));
  
  float th0=atan(p0.x,p0.z),th1=atan(p1.x,p1.z),r0=length(p0.xz),r1=length(p1.xz);
  float dt=mod(th1-th0+TAU*.5,TAU)-TAU*.5+TAU*.75*sin(q.z*3.+.4);
  float ea=a*a*(3.-2.*a),th=th0+dt*ea,rr=mix(r0,r1,ea)+.35*sin(a*3.14159)*(q.x-.5)*RG.x;
  vec3 p=lean(vec3(sin(th)*rr,mix(p0.y,p1.y,ea)+.5*sin(a*3.14159)*(q.y-.5),cos(th)*rr));
  
  float b=floor(r.x*5.*.9999),s0=pow(r.y,.62)*4.35+.25,s=floor(s0+.5);s=clamp(s,1.,4.);
  float late=.10*s+.22*q.z;
  float e=ease(late,late+.52,TM.z);
  float flow=fract(q.z+t*(.055+.05*w.y));
  bool river=w.x<.34;
  float sg=0.;vec3 nn,col2;
  vec2 u2=vec2(r.z,q.x);
  if(river){
    float ss=flow*4.7*e;vec3 c=lane(b,ss);
    vec3 off=(vec3(q.x,w.z,q.y)-.5)*(.10+.24*ss)*(.35+.65*w.y);
    p=mix(p,c+off,sat(e*3.));
  }else{
    float sx=s*mix(0.,1.,e);vec3 pl=leaf(b,max(sx,.02),u2,nn);
    sg=1.-ease(s*.13,s*.13+.4,TM.z*.75+.0);
    float cloud=(q.y-.5);cloud=cloud*abs(cloud)*4.*(.12+.85*sat(1.2-1.1*TM.z+.12*s))*(.4+.2*s);
    pl+=nn*(cloud+.02)+(vec3(w.z,q.z,w.y)-.5)*.5*(1.-e);
    p=mix(p,pl,sat(e*3.));
  }
  
  float cc=TM.w;
  float solid=sat(e*3.);
  if(cc>0.){vec3 dr=normalize(vec3(q.x-.4,q.y-.5,q.z-.2));p+=dr*cc*cc*(1.2+2.*w.y)*(b==2.?1.6:1.);}
  gl_Position=VP*vec4(p,1.);
  float wv2=gl_Position.w;
  
  vec3 c0=textureLod(uPics,vec3(uv,k),2.).rgb;
  vec3 hue=mix(C[1].rgb*1.2,C[2].rgb,sat(.5+.35*wv));
  hue=mix(hue,sh<1.5?C[5].rgb:C[8].rgb,.28+.28*sin(ph*2.+sh*2.));
  float beat=pow(sat(.5+.5*sin(la*2.-t*2.+lon*.9)),12.);
  vec3 c1=mix(mix(c0*1.5,hue,.62),mix(vec3(1.),mix(C[1].rgb,C[9].rgb,.35),CO.w),beat*mix(.55,.8,CO.w));if(CO.w>.5)c1=mix(c1,C[1].rgb,.55);
  vec3 ct2=tint(b);
  vec3 c2=river?mix(ct2,mix(vec3(1.),C[9].rgb,CO.w),.3*w.y):mix(ct2,textureLod(uPics,vec3(u2,7.+b*4.+s),1.).rgb*1.3,.45);
  vec3 fly=CO.w>.5?mix(c0,C[1].rgb,.45):c0*2.1+C[1].rgb*.16;
  vec3 c=mix(mix(fly,c1,ea*ea),c2,sat(e*2.));
  
  float al=leak?sin(tr*3.14159)*(1.-TM.y):0.;
  al=max(al,smoothstep(0.,.05,a)*step(lv,TM.y));
  if(leak&&TM.y<=lv)al*=1.-ease(.8,1.,tr);
  al*=mix(1.,heart?.75:.26+.30*smoothstep(1.,.3,sl)*step(.5,sh)+.6*beat,ea);
  float out2=river?sin(3.14159*flow):sg*.6*(1.-ease(.55,1.,TM.z)*.8);
  al*=mix(.46,1.,ea)*mix(1.,out2,sat(e*2.));
  if(heart)al*=mix(1.,.45,CO.w);
  
  if(!river||e<.01)al*=mix(1.,mix(.15,.34,CO.w)+mix(.85,.66,CO.w)*smoothstep(.0,mix(.8,.5,CO.w),length(p)/max(CO.x,.05)),ea*(1.-sat(e)));
  al*=1.-ease(.25,.95,cc)*(w.y<.12?.55:1.);
  float sz=.0165*mix(1.,1.32,1.-ea)*(.6+.9*q.y*q.y)*LN.z;
  sz*=mix(1.,.85+.10*s,sat(e));
  float pxs=sz*EYE.w/wv2;
  float keep=min(1.,pxs/1.35);
  gl_PointSize=max(pxs,1.35);
  al*=keep*keep;
  if(al<.004)gl_Position=vec4(2.,2.,2.,1.);
  vC=vec4(c,al*LN.w);vR=pxs>3.?1.:0.;
}`,c=`${t}
in vec4 vC;flat in float vR;out vec4 o;
void main(){
  vec2 q=abs(gl_PointCoord-.5);float d=max(q.x,q.y);
  float m=vR>.5?smoothstep(.5,.38,mix(d,length(q),.45)):1.;
  if(CO.w>.5)o=vec4(mix(vec3(1.),vC.rgb*.8,sat(vC.a*m*.9)),1.);else o=vec4(vC.rgb*vC.a*m,0.);
}`,l=`${t}
uniform vec4 uMem[5];
out vec4 vC;out float vE;out float vX;flat out float vK;
const float SEG=80.;
vec3 at(int i,float x,out float wd,out vec4 c){
  vec3 n;float t=TM.x;
  if(i<2){
    float v=i==0?.56:-.56;wd=1.1;c=vec4(mix(C[1].rgb,C[2].rgb,.55),.42*(1.-.75*TM.y));return lean(ring(x*SLOTS,v,n));
  }
  if(i<5){
    float j=float(i-2),a=x*TAU+t*(.3+.13*j),R=CO.x*(1.32+.17*j)+.06;vec3 p=vec3(cos(a),0.,sin(a))*R;
    float ti=.5+j*1.05+.1*sin(t*.2+j),y=p.y*cos(ti)-p.z*sin(ti);p=vec3(p.x,y,p.y*sin(ti)+p.z*cos(ti));
    wd=1.;c=vec4(mix(C[2].rgb,C[5].rgb,j*.4),pow(x,3.)*.75*ease(.25,.8,TM.y)*(1.-.75*TM.z)*(1.-TM.w));return p;
  }
  if(i<10){
    float b=float(i-5),e=TM.z;wd=b==2.?1.7:1.15;
    float s=x*4.9*ease(.05*b,.7+.05*b,e);
    float run=pow(sat(.5+.5*sin(s*2.2-t*2.4+b*2.)),10.);
    c=vec4(mix(tint(b),mix(vec3(1.),C[9].rgb,CO.w),.18*run),(.30+.85*run)*ease(.5,.95,e)*sat(x*12.)*ease(1.,.80,x)*(b==2.?1.-ease(.5,1.,TM.w):1.-ease(.1,.6,TM.w)));
    vec3 p=lane(b,s);return p-normalize(EYE.xyz-p)*.38;
  }
  vec4 m=uMem[i-10];vec3 A=lean(ring(m.x,0.,n)),nn,B=leaf(m.y,m.z,vec2(.5,.5),nn);
  float f=m.w,tail=smoothstep(f-.9,f,x)*step(x,f);
  wd=1.;c=vec4(mix(C[2].rgb,C[1].rgb,.4*CO.w),tail*tail*.55*sat(f*6.)*(1.-ease(.95,1.45,f)));
  return mix(A,B,x*x*(3.-2.*x))+arc(m.y,x);
}
void main(){
  int i=gl_InstanceID;float x=float(gl_VertexID>>1)/SEG,sd=float(gl_VertexID&1)*2.-1.,w1,w2;vec4 c,c2;
  vec4 a=VP*vec4(at(i,x,w1,c),1.),b=VP*vec4(at(i,min(x+.004,1.004),w2,c2),1.);
  vec2 d=(b.xy/b.w-a.xy/a.w)*VW.xy;d=length(d)>1e-5?normalize(d):vec2(1.,0.);
  float w=(w1*VW.z*(i<10?1.:1.15)+1.);
  a.xy+=vec2(-d.y,d.x)*sd*w*2./VW.xy*a.w;gl_Position=a;
  vC=c;vE=sd*w;vX=x;vK=float(i);
}`,u=`${t}
in vec4 vC;in float vE;in float vX;flat in float vK;out vec4 o;
void main(){
  float w=1.1*VW.z*(vK>4.?1.3:1.);float a=vC.a*smoothstep(w,w*.35,abs(vE));
  if(vK<2.){float f=abs(fract(vX*SLOTS*8.)-.5);a*=.55+1.2*smoothstep(.06,.03,f);}
  if(CO.w>.5)o=vec4(mix(vec3(1.),vC.rgb*.85,sat(a*1.15)),1.);else o=vec4(vC.rgb*a*1.35,0.);
}`,d=`#version 300 es
precision highp float;uniform sampler2D uT;uniform vec4 uP;in vec2 uv;out vec4 o;
void main(){vec2 h=uP.xy;vec3 c=texture(uT,uv).rgb*4.;c+=texture(uT,uv-h).rgb+texture(uT,uv+h).rgb+texture(uT,uv+vec2(h.x,-h.y)).rgb+texture(uT,uv+vec2(-h.x,h.y)).rgb;c*=.125;
if(uP.z>0.){float m=max(c.r,max(c.g,c.b));c*=smoothstep(uP.z,uP.w,m);c=min(c,vec3(5.));}o=vec4(c,1.);}`,f=`#version 300 es
precision highp float;uniform sampler2D uT;uniform vec4 uP;in vec2 uv;out vec4 o;
void main(){vec2 h=uP.xy;vec3 c=texture(uT,uv+vec2(-2.*h.x,0.)).rgb+texture(uT,uv+vec2(2.*h.x,0.)).rgb+texture(uT,uv+vec2(0.,2.*h.y)).rgb+texture(uT,uv+vec2(0.,-2.*h.y)).rgb;
c+=2.*(texture(uT,uv+vec2(-h.x,h.y)).rgb+texture(uT,uv+h).rgb+texture(uT,uv+vec2(h.x,-h.y)).rgb+texture(uT,uv-h).rgb);o=vec4(c/12.*uP.z,1.);}`,p=`${t}
uniform sampler2D uT,uGlow;uniform vec4 uCore,uQuiet,uEdge,uSide;
in vec2 uv;out vec4 o;
void main(){
  vec3 c=texture(uT,uv).rgb;
  vec2 d=(uv-uCore.xy)*vec2(VW.x/VW.y,1.);float r=length(d)/max(uCore.z,.001);
  if(CO.w<.5){
    c+=texture(uGlow,uv).rgb*1.05;
    c+=mix(C[2].rgb,vec3(1.),.35)*uCore.w*(.42*exp(-r*r*5.)+.09/(1.+r*r*3.)*exp(-r*.55));
    float m=max(c.r,max(c.g,c.b));if(m>.6){float k=.6+.4*(1.-exp((.6-m)*2.1));c=mix(c*k/m,vec3(k),.16*smoothstep(1.2,5.,m));}
  }
  
  vec2 lo=uQuiet.xy,hi=uQuiet.zw,g=max(max(lo-uv,uv-hi),0.)*vec2(VW.x/VW.y,1.);
  float qd=length(g)/uEdge.y,qz=exp(-qd*qd);
  c=mix(c,C[0].rgb,qz*uEdge.x);
  
  float sx=uEdge.w>1.5?1.-uv.y:uEdge.w>0.?uv.x:1.-uv.x;
  c=mix(c,C[0].rgb,uSide.z*(1.-smoothstep(uSide.x,uSide.y,sx)));
  vec3 n=rnd(uint(gl_FragCoord.x),uint(gl_FragCoord.y),uint(mod(TM.x*60.,997.)));
  o=vec4(c+(n-.5)*(1.6/255.),1.);
}`,m=8,ee=7,te=5,h=4,ne=28,re=2,ie=2.62,ae=10.4,g=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),_=(e,t,n)=>{let r=g((n-e)/(t-e));return r*r*(3-2*r)},v=(e,t,n)=>e+(t-e)*n,y=(e,t,n)=>[v(e[0],t[0],n),v(e[1],t[1],n),v(e[2],t[2],n)],oe=[[2,1.5,56e3,170,84,18,2],[1.6,1.5,42e3,110,76,14,2],[1.25,1.5,28e3,50,68,12,1],[1,1.2,16e3,28,60,8,1],[.8,1,9e3,15,52,0,0]];function b(e,t={}){let b=e=>{x!==e&&(x=e,t.onState?.(e))},x=`loading`,S=!1,C=document.createElement(`canvas`);C.setAttribute(`aria-hidden`,`true`),C.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .8s ease`;let w=C.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`}),se={dispose(){},pause(){},resume(){},setProgress(){},setFocus(){},setTheme(){},renderAt(){},stats:()=>({fps:0,frameMs:0,cpuMs:0,tier:4,tokens:0,dpr:1,width:0,height:0,progress:0,state:x})};if(!w)return queueMicrotask(()=>b(`gone`)),se;let ce=w.getExtension(`WEBGL_debug_renderer_info`),le=/swiftshader|llvmpipe|basic render|software/i.test(String(w.getParameter(ce?ce.UNMASKED_RENDERER_WEBGL:w.RENDERER))),ue=!!w.getExtension(`EXT_color_buffer_float`)||!!w.getExtension(`EXT_color_buffer_half_float`);w.getExtension(`OES_texture_float_linear`);let T=w.getExtension(`KHR_parallel_shader_compile`);e.append(C);let de=matchMedia(`(pointer: coarse)`).matches||Math.min(screen.width,screen.height)<600,et=matchMedia(`(prefers-reduced-motion: reduce)`),tt=t.reducedMotion===`auto`||t.reducedMotion===void 0?et.matches:t.reducedMotion,E=g(Math.round(t.quality??(de||navigator.hardwareConcurrency<6?2:1)),0,4),D=t.quality!==void 0,nt=t.focus??`right`,rt=t.theme??`auto`,O=0,k=g(t.progress??0),A=k,j=t.time??2.2,it=0,M=0,N=0,P=1,F=!1,I=!0,at=!0,L=0,ot=0,st=0,R=0,z={x:0,y:0,gx:0,gy:0},ct=0,lt=0,ut=0,B=0,V=0,dt=0,H=0,en=0,U=0,tn={world:[n,r],ground:[n,i],card:[a,o],tok:[s,c],line:[l,u],down:[n,d],up:[n,f],final:[n,p]},W=[],G={},nn=()=>{for(let[e,[t,n]]of Object.entries(tn)){let r=w.createProgram(),i=[[w.VERTEX_SHADER,t],[w.FRAGMENT_SHADER,n]].map(([e,t])=>{let n=w.createShader(e);return w.shaderSource(n,t),w.compileShader(n),w.attachShader(r,n),n});w.linkProgram(r),W.push({name:e,p:r,s:i})}w.flush()},rn=()=>{if(T&&W.some(e=>!w.getProgramParameter(e.p,T.COMPLETION_STATUS_KHR)))return!1;for(let{name:e,p:t,s:n}of W){if(!w.getProgramParameter(t,w.LINK_STATUS)&&!w.isContextLost())throw Error(`${e}: ${n.map(e=>w.getShaderInfoLog(e)).join(` `)} ${w.getProgramInfoLog(t)}`);n.forEach(e=>w.deleteShader(e));let r={},i=w.getProgramParameter(t,w.ACTIVE_UNIFORMS);for(let e=0;e<i;e++){let n=w.getActiveUniform(t,e).name.replace(`[0]`,``);r[n]=w.getUniformLocation(t,n)}let a=w.getUniformBlockIndex(t,`G`);a!==w.INVALID_INDEX&&w.uniformBlockBinding(t,a,0),G[e]={p:t,u:r}}return W.length=0,!0},K,an,on,sn,cn,q,J,Y=null,ln=null,un=[],dn=new Float32Array(88),er=de?256:384,tr=er/1.6,nr=(e,t,n)=>{let r=w.createTexture();return w.bindTexture(e,r),w.texParameteri(e,w.TEXTURE_MIN_FILTER,t),w.texParameteri(e,w.TEXTURE_MAG_FILTER,t===w.NEAREST?w.NEAREST:w.LINEAR),w.texParameteri(e,w.TEXTURE_WRAP_S,n),w.texParameteri(e,w.TEXTURE_WRAP_T,n),r},rr=(e,t)=>{let n=nr(w.TEXTURE_2D,w.LINEAR,w.CLAMP_TO_EDGE),r=w.createFramebuffer();return w.texStorage2D(w.TEXTURE_2D,1,ue?w.RGBA16F:w.RGBA8,e,t),w.bindFramebuffer(w.FRAMEBUFFER,r),w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,n,0),{f:r,t:n,w:e,h:t}},ir=e=>{e&&(w.deleteFramebuffer(e.f),w.deleteTexture(e.t))},ar=()=>{K=w.createVertexArray(),w.bindVertexArray(K),an=w.createBuffer(),w.bindBufferBase(w.UNIFORM_BUFFER,0,an),w.bufferData(w.UNIFORM_BUFFER,dn.byteLength,w.DYNAMIC_DRAW);let e=new Uint8Array(16384),t=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)},n=(e,n,r,i)=>{let a=e*r/64,o=n*r/64,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,d=l*l*(3-2*l),f=u*u*(3-2*u),p=(e,n)=>t(e%r,n%r,i);return v(v(p(s,c),p(s+1,c),d),v(p(s,c+1),p(s+1,c+1),d),f)};for(let r=0;r<64;r++)for(let i=0;i<64;i++){let a=1-Math.abs(2*n(i,r,6,3)-1),o=.5*a*a+.34*n(i,r,10,1)+.2*n(i,r,22,2),s=(r*64+i)*4;e[s]=255*g((o-.16)*1.25),e[s+1]=255*t(i,r,9),e[s+2]=255*t(i,r,5),e[s+3]=255*t(i,r,7)}on=nr(w.TEXTURE_2D,w.NEAREST,w.REPEAT),w.texImage2D(w.TEXTURE_2D,0,w.RGBA8,64,64,0,w.RGBA,w.UNSIGNED_BYTE,e),sn=nr(w.TEXTURE_2D_ARRAY,w.LINEAR_MIPMAP_LINEAR,w.CLAMP_TO_EDGE),w.texParameteri(w.TEXTURE_2D_ARRAY,w.TEXTURE_MAX_LEVEL,5),w.texStorage3D(w.TEXTURE_2D_ARRAY,6,w.RGBA8,er,tr,ne);let r=w.getExtension(`EXT_texture_filter_anisotropic`);r&&w.texParameteri(w.TEXTURE_2D_ARRAY,r.TEXTURE_MAX_ANISOTROPY_EXT,4),cn=w.createFramebuffer(),q=w.createFramebuffer(),J=w.createRenderbuffer(),Y=ln=null,un=[],M=N=0,R=0},X=[],or=()=>{let t=e.closest(`[data-theme]`)?.dataset.theme;O=+((rt===`auto`?t??`dark`:rt)===`light`);let n=document.createElement(`i`),r=document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0});n.style.display=`none`,e.append(n),X=[O?`var(--elsa-paper, #F4F6F8)`:`var(--elsa-night, #0B1020)`,`var(--elsa-accent, #37568F)`,`var(--elsa-accent-lt, #C6D3EA)`,`var(--topic-robotics, var(--elsa-hot, #D25D46))`,`var(--elsa-hot-lt, #F1CBC1)`,`var(--topic-cv, var(--elsa-info, #47899A))`,`var(--topic-language, var(--elsa-ok, #47896E))`,`var(--topic-drl, var(--elsa-warn, #C8913F))`,`var(--topic-generative, ${O?`#75409D`:`#D2AAF7`})`,`var(--elsa-ink, #14181F)`,`var(--elsa-hot, #D25D46)`,`var(--elsa-warn, #C8913F)`].map(e=>{n.style.color=``,n.style.color=e,r.fillStyle=`#000`,r.fillStyle=getComputedStyle(n).color,r.fillRect(0,0,1,1);let[t,i,a]=r.getImageData(0,0,1,1).data;return[t/255,i/255,a/255]}),n.remove(),R=0},Z={x:0,y:0,w:1,h:1},sr=[0,0,0,0],Q=!1,cr=e=>{let t=[],n=document.createRange(),r=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let e=r.nextNode();e;e=r.nextNode())if(e.textContent?.trim()){n.selectNodeContents(e);for(let e of n.getClientRects())e.width>2&&e.height>2&&t.push(e)}return t},$=()=>{let n=e.getBoundingClientRect(),r=n.width||1,i=n.height||1,a=g(t.margin??0,0,.4);Q=r<i*.92;let o=t.text?cr(t.text):[],s=o.length?{l:Math.min(...o.map(e=>e.left))-n.left,r:Math.max(...o.map(e=>e.right))-n.left,t:Math.min(...o.map(e=>e.top))-n.top,b:Math.max(...o.map(e=>e.bottom))-n.top}:null;if(Q){let e=s?g(s.b+6,i*.2,i*.7):i*.46;Z={x:0,y:e,w:r,h:i*(1-a)-e}}else if(nt===`center`)Z={x:r*.12,y:0,w:r*.76,h:i};else{let e=g((s?nt===`right`?s.r:r-s.l:r*.5)+r*.014,r*.46,r*.58);Z={x:nt===`right`?e:r*a,y:0,w:r*(1-a)-e,h:i}}sr=s?Q?[-.5,1-s.b/i,1.5,1.5]:[s.l/r,1-s.b/i,s.r/r,1-s.t/i]:[-2,-2,-2,-2];let c=oe[E][+!!de];P=Math.min(window.devicePixelRatio||1,c);let l=Math.max(2,Math.round(r*P)),u=Math.max(2,Math.round(i*P));if(l!==M||u!==N||!Y){M=l,N=u,C.width=M,C.height=N,ir(Y),ir(ln),un.forEach(ir),un=[],Y=rr(M,N),w.bindRenderbuffer(w.RENDERBUFFER,J),w.renderbufferStorage(w.RENDERBUFFER,w.DEPTH_COMPONENT16,M,N),w.framebufferRenderbuffer(w.FRAMEBUFFER,w.DEPTH_ATTACHMENT,w.RENDERBUFFER,J);let e=Math.min(1,Math.sqrt(oe[E][3]*1e4/(M*N)));ln=rr(Math.max(2,Math.round(M*e)),Math.max(2,Math.round(N*e)));for(let e=1;e<7&&Math.min(M,N)>>e>6;e++)un.push(rr(Math.max(2,M>>e),Math.max(2,N>>e)))}},lr=e=>X[[8,5,7,6,3][e]],ur=(e,t,n,r,i,a,o,s,c=0,l=[0,0,1],u=1)=>{let{p:d,u:f}=G.world,p=[1,1,1],m=e<0?y(X[2],X[1],O?.4:.35):lr(e);w.useProgram(d),w.activeTexture(w.TEXTURE0),w.bindTexture(w.TEXTURE_2D,on),w.uniform1i(f.uH,0),w.uniform4f(f.uCam,t,5.2+9.8*c,.2+.2*c,n),w.uniform4f(f.uFut,e<0?0:(e-re)*.72,18.5,e===1?1.01:e===3?.51:0,r),w.uniform4f(f.uLook,j,O,e===0?1.5:e===4?.9:.25,o),w.uniform4f(f.uMore,s,...l);let ee=O?[y(X[0],y(X[2],X[1],.26*u),v(.75,1,u)),y(p,m,e<0||e===re?.06:.2),y(X[2],X[1],v(.34,.72,u)),y(X[2],p,v(.42,.1,u)),p,y(p,m,.16),e<0?X[10]:e===re?y(X[10],X[11],.35):m,X[1],e<0?X[1]:y(p,X[1],.35)]:[y(X[0],X[1],.26),y(X[0],y(X[1],m,e<0?.25:e===re?.12:.5),.82),y(X[0],X[1],.7),y(X[1],X[2],.28),y(X[2],p,.15),y(m,X[4],.3),e<0?y(X[7],p,.25):y(m,p,.2),X[2],e<0?y(X[2],p,.6):y(X[0],m,.55)];w.uniform3fv(f.uK,[...ee,...[0,1,3,4].map(e=>lr(e))].flat()),w.uniform2i(f.uN,i,a),w.drawArrays(w.TRIANGLES,0,3)},dr=e=>{let t=e<m?-1:Math.floor((e-m)/h),n=e<m?0:(e-m)%h+1,r=e<m?e*2.3:17+n*2.6;w.bindFramebuffer(w.FRAMEBUFFER,cn),w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,sn,0,e),w.viewport(0,0,er,tr),ur(t,r,1.6,r+7.5+Math.sin(j*.4+e)*.8,46,12,0,90);for(let t=1;t<6;t++)w.bindFramebuffer(w.READ_FRAMEBUFFER,cn),w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,sn,t-1,e),w.bindFramebuffer(w.DRAW_FRAMEBUFFER,q),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,sn,t,e),w.blitFramebuffer(0,0,er>>t-1,tr>>t-1,0,0,er>>t,tr>>t,w.COLOR_BUFFER_BIT,w.LINEAR)},ei=(e,t,n=t?.w??M,r=t?.h??N)=>{w.bindFramebuffer(w.FRAMEBUFFER,t?.f??null),w.viewport(0,0,n,r),w.useProgram(e.p)},ti=(e,t,n,r)=>{w.activeTexture(w.TEXTURE0+e),w.bindTexture(t,n),r&&w.uniform1i(r,e)},ni=()=>{let[,,n,,r,i,a]=oe[E],o=_(.02,.31,A),s=_(.36,.7,A),c=_(.74,1,A),l=nt===`left`?-1:1,u=+!tt;if(R<ne)for(let e=0;e<(x===`loading`?8:4)&&R<ne;e++)dr(R++);else for(let e=0;e<a;e++){let e=s>.5?m:0,t=s>.5?20:m;dr(e+st++%t)}let d=M/P,f=N/P,p=Z.y+Z.h/2,y=tt||!F?0:Math.min(Math.max(0,-e.getBoundingClientRect().top)*.55,(f-p)*.6)*(1-c),b=[{x:.5,y:.5,k:Math.min(Z.w/5.9,Z.h/(Q?3.5:3.55))},{x:.5,y:.5,k:Math.min(Z.w/4.3,Z.h/3.7)},{x:Q?.13:.17,y:.5,k:Math.min(Z.w/(Q?7.4:7.9),Z.h/5.2)}].map(e=>({x:(Z.x+Z.w*(l>0?e.x:1-e.x))/d*2-1,y:1-(Z.y+Z.h*e.y+y)/f*2,k:e.k*P})),S=e=>v(v(b[0][e],b[1][e],o),b[2][e],s),C=S(`x`),se=S(`y`),ce=S(`k`)*(1+.06*c),le=ce*ae/(M/2),ue=ce*ae/(N/2),T=[z.x*.9+Math.sin(j*.17)*.12*u,.7-z.y*.5+v(0,.25,o)-.45*s,ae],et=Math.hypot(...T),D=[-T[0]/et,-T[1]/et,-T[2]/et],rt=Math.hypot(D[0],D[2]),k=[-D[2]/rt,0,D[0]/rt],I=[k[1]*D[2]-k[2]*D[1],k[2]*D[0]-k[0]*D[2],k[0]*D[1]-k[1]*D[0]],at=e=>-(e[0]*T[0]+e[1]*T[1]+e[2]*T[2]),L=[k,I,[-D[0],-D[1],-D[2]]],ot=[at(k),at(I),-at(D)],ct=dn;for(let e=0;e<4;e++){let t=t=>e<3?L[t][e]:ot[t],n=t(2);ct[e*4]=le*t(0)-C*n,ct[e*4+1]=ue*t(1)-se*n,ct[e*4+2]=-1.0100502512562815*n+(e===3?-.4020100502512563:0),ct[e*4+3]=-n}let lt=j/3.4,ut=Math.floor(lt)+_(0,.55,lt%1)+.03*Math.sin(j*.6),B=Math.PI*2/m,V=-ut*B-o*4.4-s*1.4,dt=v(.27,.4,o)+.03*Math.sin(j*.31)*u,H=v(v(1,.7,o),.24,s)*v(1,.6,c),en=v(v(.2,1,_(.15,1,o)),.3,s)*v(1,.4,c);dn.set([...T,ce*ae,j,o,s,c,H,V,Math.cos(dt),Math.sin(dt),en,1,s,O,l,u,v(1.15,1,E/4)*(n<2e4?1.35:1),(n<2e4?1.25:1)*.62,M,N,P,+!!de],16),X.forEach((e,t)=>dn.set([...e,1],40+t*4)),w.bindBuffer(w.UNIFORM_BUFFER,an),w.bufferSubData(w.UNIFORM_BUFFER,0,dn);let U=[C*.5+.5,se*.5+.5],tn=v(v(.1,.34,_(.2,1,o)),.42,s)*(1-.8*_(.2,1,c)),W=_(.02,.92,c),nn=Math.min(1,+W),rn=v(1.6,M/N,nn);if(w.disable(w.BLEND),w.disable(w.DEPTH_TEST),c>.001){let e=_(.25,1,c),t=v(1,Math.max(1,1.25/(M/N))**.62,nn),n=Math.tan(.2+.2*e)/(.56*t),a=Q||nt===`center`?0:.34*l,o=Q?1-2*((Z.y+Z.h*.3)/f):.36,s=[a*nn,(o-n)*nn,t];ei(G.world,ln);let u=27.4+it*_(0,.3,c);ur(re,u,rn,u+v(7.5,60,_(.3,1,c)**2)+Math.sin(j*.4+m+8+h-1)*.8,r,i,_(.3,.8,c),v(60,46,_(.1,.6,c)),e,s,1-_(.1,.9,c))}ei(G.ground,Y),w.uniform4f(G.ground.u.uCore,U[0],U[1],1,1),w.drawArrays(w.TRIANGLES,0,3),w.depthMask(!0),w.clear(w.DEPTH_BUFFER_BIT),w.enable(w.DEPTH_TEST),w.depthFunc(w.LEQUAL),w.enable(w.BLEND);let K=[],on=Array.from({length:te},(e,t)=>{let n=j/6.4+t*.41,r=Math.floor(n)+t*3,i=_(.72,.98,s)*(1-_(0,.18,c));return{from:r%ee,step:2+r%3,f:i>.001?n%1*1.75:0,on:i}}),cn=(e,t)=>{let n=(e-2)*.5,r=(1-g(t/3.4))*1.1+.2*Math.sin(j*.23+e*1.7)*u;return n*t*(.47+.028*t)*.95*Math.sin(r)+.085*t*t*(1-.7*n*n)+.24*Math.cos(e*2.6)*g(t*.4)};for(let e=0;e<m;e++){let t=(e-3)*B+V,n=(1-_(.05,.5,c))*(1-.92*_(0,.2,s)*(1-_(.55,.95,s))),r=0;if(e===ee){let e=(lt%m+m)%m,t=e%1;r=e<6?1-(Math.floor(e)+_(.1,.5,t))/6:e<7?0:_(.2,.9,t)}let i=o*(1-_(.25,.8,s));n>.004&&K.push({z:Math.cos(t)*ie*H,a:[0,0,e,e],b:[n*v(1,.86,o),Math.round(r*14)/14*(1-o),i,0]})}for(let e=0;e<te;e++)for(let t=1;t<=h;t++){let n=_(.02,.2,s),r=t*_(.03*(h-t),.72+.06*t,s);if(n<.004)continue;let i=e===re,a=cn(e,r),o=on[e],l=o.step===t?o.on:0,u=((j/9+e*.37-t*.045)%1+1)%1,d=u<.05?u/.05:1-_(.08,.46,u),f=l*_(.1,.55,o.f)*(1-_(.96,1.3,o.f))*.8,p=l*_(.93,1,o.f)*(1-_(1,1.5,o.f)),m=Math.max(1-_(.16*t,.16*t+.5,s),d*(t/h)**.8*(tt?.55:1)*(1-l),f),ee=i?m*(1-_(0,.35,c)):Math.max(m,_(0,.4,c)),te=i&&t===h,ne=te?1:i?1-_(.35,.8,c):1-_(.15,.75,c);ne>.004&&K.push({z:te?a+6*c:a,a:[te?2:1,e,r,7+e*h+t],b:[n*ne,Math.round(ee*16)/16,0,p]})}for(let e=0;e<te;e++){let{from:t,step:n,f:r,on:i}=on[e];i*r>.001&&r<1.06&&K.push({z:v(Math.cos((t-3)*B+V)*ie*H,cn(e,n),r*r*(3-2*r))+2.2*r*(1-r)+.05,a:[3,e,n,t],b:[i*_(0,.1,r)*(1-_(.97,1.06,r)),Math.min(1,r),0,0]})}K.sort((e,t)=>e.z-t.z);let q=G.card;w.useProgram(q.p),w.blendFunc(w.ONE,w.ONE_MINUS_SRC_ALPHA),w.uniform4fv(q.u.uA,new Float32Array(K.flatMap(e=>e.a))),w.uniform4fv(q.u.uB,new Float32Array(K.flatMap(e=>e.b)));let J=3.4,er=-C*J/le,tr=-se*J/ue,nr=2*J/le*1.03,rr=2*J/ue*1.03,ir=[0,1,2].map(e=>T[e]+D[e]*J+k[e]*er+I[e]*tr);w.uniform4fv(q.u.uW,[...ir,W,...k.map(e=>e*nr),0,...I.map(e=>e*rr),0]),ti(0,w.TEXTURE_2D_ARRAY,sn,q.u.uPics),ti(1,w.TEXTURE_2D,ln.t,q.u.uHero),w.uniform1f(q.u.uHeroOn,+(c>.001)),w.drawArraysInstanced(w.TRIANGLE_STRIP,0,34,K.length),w.depthMask(!1),O?w.blendFunc(w.ZERO,w.SRC_COLOR):w.blendFunc(w.ONE,w.ONE);let ar=G.line;w.useProgram(ar.p),w.uniform4fv(ar.u.uMem,on.flatMap((e,t)=>[e.from,t,e.step,e.on>.5?e.f:0])),w.drawArraysInstanced(w.TRIANGLE_STRIP,0,162,s>.02?15:5);let or=G.tok;w.useProgram(or.p),ti(0,w.TEXTURE_2D_ARRAY,sn,or.u.uPics),w.uniform1f(or.u.uCount,n),c<.99&&w.drawArrays(w.POINTS,0,n),w.disable(w.BLEND),w.disable(w.DEPTH_TEST);let cr=un.slice(0,6);if(!O){let e=Y,{u:t}=G.down;cr.forEach((n,r)=>{ei(G.down,n),ti(0,w.TEXTURE_2D,e.t,t.uT),w.uniform4f(t.uP,.5/n.w,.5/n.h,r?0:v(.5,.78,c),v(1.25,1.6,c)),w.drawArrays(w.TRIANGLES,0,3),e=n}),w.enable(w.BLEND),w.blendFunc(w.ONE,w.ONE);for(let e=cr.length-2;e>=0;e--){let t=cr[e],n=cr[e+1];ei(G.up,t),ti(0,w.TEXTURE_2D,n.t,G.up.u.uT),w.uniform4f(G.up.u.uP,.5/n.w,.5/n.h,.82,0),w.drawArrays(w.TRIANGLES,0,3)}w.disable(w.BLEND)}let $=G.final;ei($,null),ti(0,w.TEXTURE_2D,Y.t,$.u.uT),ti(1,w.TEXTURE_2D,(cr[0]??Y).t,$.u.uGlow),w.uniform4f($.u.uCore,U[0],U[1],en*ce*2/N*.5,tn),w.uniform4f($.u.uQuiet,sr[0],sr[1],sr[2],sr[3]);let lr=t.quiet??.72,ni=nt===`center`&&!Q,ri=Q?Z.y/f:l>0?Z.x/d:1-(Z.x+Z.w)/d;w.uniform4f($.u.uEdge,sr[0]<-1?0:ni?Math.max(lr,O?.93:.88):lr,Q?.1:.26,0,Q?2:l),w.uniform4f($.u.uSide,ri-v(Q?.14:.32,Q?.06:.1,c),ri+v(Q?.02:.015,Q?.24:.27,c),+!ni,0),w.drawArrays(w.TRIANGLES,0,3)},ri=e=>{if(L=0,S||!F||w.isContextLost())return;if(W.length){try{if(!rn()){L=requestAnimationFrame(ri);return}}catch(e){console.warn(`「想像」的著色器編不過`,e),F=!1,b(`gone`);return}or(),$(),ot=e}let t=e-ot;ot=e;let n=Math.min(.05,Math.max(0,t/1e3)),r=performance.now();j+=n,A+=(k-A)*(1-Math.exp(-n*7)),Math.abs(k-A)<4e-4&&(A=k),z.x+=(z.gx-z.x)*(1-Math.exp(-n*4)),z.y+=(z.gy-z.y)*(1-Math.exp(-n*4));let i=_(.74,1,A);if(it=i>.001?it+n*1.15*i:0,ni(),ut=v(ut,performance.now()-r,.08),x!==`ready`&&(b(`ready`),C.style.opacity=`1`,U=e,B=V=dt=H=0),t>0){let e=Math.min(t,250);lt=lt?v(lt,e,.06):e,ct=1e3/lt}if(!D&&t>0&&e-U>500&&(B+=t,V++,t>21&&dt++,t>60&&H++),V>=45||V>=5&&B>1500){let t=dt>V/4,n=H>V/2;if(en=n?en+1:0,B=V=dt=H=0,t&&E<4)E=Math.min(4,E+(n?2:1)),U=e,$();else if(en>2){F=!1,b(`gone`);return}}L=requestAnimationFrame(ri)},ii=()=>{try{if(W.length){for(;!rn(););or()}for($();R<ne;)dr(R++);ni(),C.style.opacity=`1`}catch(e){console.warn(`「想像」畫不出來`,e),b(`gone`)}},ai=()=>{let e=I&&at&&!tt&&!S&&!document.hidden&&x!==`gone`;e&&!F?(F=!0,U=ot=performance.now(),B=V=dt=H=en=0,L||=requestAnimationFrame(ri)):!e&&F&&(F=!1,cancelAnimationFrame(L),L=0)},oi=new AbortController,si={signal:oi.signal,passive:!0},ci=new ResizeObserver(()=>{W.length||S||w.isContextLost()||($(),F||ii())});ci.observe(e),t.text&&ci.observe(t.text);let li=new MutationObserver(()=>{W.length||S||(or(),F||ii())});for(let t of new Set([document.documentElement,e,e.closest(`[data-theme]`)]))t&&li.observe(t,{attributes:!0,attributeFilter:[`data-theme`,`class`]});let ui=new IntersectionObserver(([e])=>{at=!!e?.isIntersecting,ai()});if(ui.observe(e),document.addEventListener(`visibilitychange`,ai,si),t.interactive!==!1&&addEventListener(`pointermove`,t=>{let n=e.getBoundingClientRect();t.clientY>n.bottom||(z.gx=g((t.clientX-n.left)/n.width*2-1,-1,1),z.gy=g((t.clientY-n.top)/n.height*2-1,-1,1))},si),C.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),F=!1,cancelAnimationFrame(L),L=0},si),C.addEventListener(`webglcontextrestored`,()=>{ar(),nn(),x=`loading`,ai()},si),ar(),nn(),tt||le){if(le)queueMicrotask(()=>b(`gone`));else{tt=!0;let e=()=>{if(!S){if(T&&W.some(e=>!w.getProgramParameter(e.p,T.COMPLETION_STATUS_KHR)))return void setTimeout(e,30);ii(),x!==`gone`&&b(`still`)}};e()}}else ai();return{dispose(){S||(S=!0,F=!1,cancelAnimationFrame(L),oi.abort(),ci.disconnect(),li.disconnect(),ui.disconnect(),ir(Y),ir(ln),un.forEach(ir),w.getExtension(`WEBGL_lose_context`)?.loseContext(),C.remove())},pause(){I=!1,ai()},resume(){I=!0,ai()},setProgress(e){k=g(e),tt&&x===`still`&&(A=k,ii())},setFocus(e){nt=e,W.length||$()},setTheme(e){rt=e,W.length||or(),!F&&!W.length&&ii()},renderAt(e,t){I=!1,ai(),j=e,k=A=g(t),it=3*_(.74,1,A),R=0,ii()},stats:()=>({fps:ct,frameMs:lt,cpuMs:ut,tier:E,tokens:oe[E][2],dpr:P,width:M,height:N,progress:A,state:x})}}function x(t,n={}){let r=()=>{},i=new Promise(e=>{r=e}),a=b(t,{text:e(t),...n,onState:e=>{if(e!==`gone`)return r(!0);r(!1),t.dispatchEvent(new Event(`fx:gone`))}});return{dispose:()=>a.dispose(),pause:()=>a.pause(),resume:()=>a.resume(),setProgress:e=>a.setProgress(e),ready:i,stats:()=>({...a.stats()})}}export{x as mount};