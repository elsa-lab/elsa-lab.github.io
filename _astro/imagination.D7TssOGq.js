import{r as e}from"./FxSlot.astro_astro_type_script_index_0_lang.mHtsmSjj.js";import{a as t}from"./pace.CZKDAirH.js";var n=`#version 300 es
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
`,r=`#version 300 es
out vec2 uv;void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(uv*2.-1.,0.,1.);}`,i=`#version 300 es
precision highp float;precision highp int;
uniform vec4 uCam;
uniform vec4 uFut;
float centerline(float d){return 2.1*sin(d*.155)+1.15*sin(d*.29+1.3);}
float bend(float e,float b){return b*e*e/(e+9.)*.95;}
float road(float d){return centerline(d)+bend(max(0.,d-uFut.y),uFut.x);}
`,a=`${i}
out vec2 uv;flat out vec4 vOrigin,vTurn;flat out vec3 vLeader;flat out vec2 vBeacon;
void main(){
  uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(uv*2.-1.,0.,1.);
  float d0=uCam.x,up0=clamp((uCam.y-5.2)/9.8,0.,1.),x0=mix(road(d0),road(d0+13.),up0),la=7.+13.*up0;
  vec3 ro=vec3(x0,uCam.y,-d0);
  float yaw=atan(road(d0+la)-x0,la)*.85;
  vOrigin=vec4(ro,up0);vTurn=vec4(cos(yaw),sin(yaw),cos(uCam.z),sin(uCam.z));
  vLeader=vec3(road(uFut.w),.35,-uFut.w)-ro;
  float bz=34.+64.*max(0.,ceil((d0-31.)/64.));vBeacon=vec2(road(bz)+5.5,-bz)-ro.xz;
}`,o=`${i}
uniform sampler2D uH;
uniform vec4 uLook;
uniform vec4 uMore;
uniform vec3 uK[13];
uniform ivec2 uN;
in vec2 uv;flat in vec4 vOrigin,vTurn;flat in vec3 vLeader;flat in vec2 vBeacon;out vec4 o;
#define sat(x) clamp(x,0.,1.)
float rise(float d,float k){return smoothstep(uMore.x,uMore.x-9.,d-uCam.x+6.*k);}
float hgt(ivec2 c,float d,float roadX){
  if(d-uCam.x>=uMore.x)return 0.; // rise 的過渡已結束，整列都還是平地
  vec4 t=texelFetch(uH,c&63,0);
  float off=abs(float(c.x)+.5-roadX);
  float h=t.r*1.08+step(.80,t.a)*t.g*uLook.z;
  h=floor((h*smoothstep(.8,6.,off)+.012*max(0.,off-5.))*13.)*.5;
  return h*rise(d,t.b);
}
float hgt(ivec2 c){float d=-float(c.y)-.5;return hgt(c,d,road(d));}
bool march(vec3 ro,vec3 rd,int n,out float t,out vec3 nn,out ivec2 cell,out float h){
  
  t=ro.y>11.&&rd.y<0.?(11.-ro.y)/rd.y:0.;
  vec2 c=floor(ro.xz+rd.xz*t),iv=1./(abs(rd.xz)+1e-5),st=vec2(rd.x<0.?-1.:1.,rd.z<0.?-1.:1.);
  vec2 tm=(st*(c-ro.xz)+max(st,0.))*iv;nn=vec3(0.,1.,0.);bool sx=false;
  float d=-c.y-.5,roadX=road(d);
  for(int i=0;i<n;i++){
    cell=ivec2(c);h=max(hgt(cell,d,roadX),uFut.z);
    float yi=ro.y+rd.y*t;
    if(yi<h&&i>0){nn=sx?vec3(-st.x,0.,0.):vec3(0.,0.,-st.y);return true;}
    float tn=min(tm.x,tm.y);
    if(ro.y+rd.y*tn<h){t=(h-ro.y)/rd.y;nn=vec3(0.,1.,0.);return true;}
    t=tn;sx=tm.x<tm.y;if(sx){tm.x+=iv.x;c.x+=st.x;}else{tm.y+=iv.y;c.y+=st.y;d=-c.y-.5;roadX=road(d);}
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
  vec2 sun=vec2((a-.3)*.8,(rd.y-.01)*3.4);float s2=dot(sun,sun);
  c*=1.-.5*(1.-uLook.y)*smoothstep(0.,.55,-rd.y);
  return c+(uK[1]*.24*exp(-s2*3.)+uK[5]*(.20*exp(-s2*9.)+.12*exp(-s2*60.)))*mix(1.,.3,uLook.y);
}
void main(){
  float up0=vOrigin.w,cy=vTurn.x,sy=vTurn.y,cp=vTurn.z,sp=vTurn.w;
  vec3 ro=vOrigin.xyz;
  vec2 q=(uv*2.-1.-uMore.yz)*vec2(uCam.w,1.)*.56*uMore.w;
  vec3 r=normalize(vec3(q.x,q.y,-1.));
  r=vec3(r.x,r.y*cp+r.z*sp,r.z*cp-r.y*sp);
  vec3 rd=vec3(r.x*cy-r.z*sy,r.y,r.z*cy+r.x*sy);
  float t,h;vec3 n;ivec2 c;
  vec3 far=sky(rd),col=far,lit=vec3(0.);
  vec3 L=normalize(vec3(.62,.55,-.5));
  float edgeW=.56*uMore.w*2./(uN.x>50?700.:200.);
  float hit=60.;
  if(march(ro,rd,uN.x,t,n,c,h)){
    hit=t;vec3 p=ro+rd*t;
    float d=-p.z,up=n.y,rx=road(d),w=edgeW*t*1.6;
    bool wet=h<=uFut.z+.001&&uFut.z>0.;
    if(wet){
      vec2 wv=sin(p.xz*vec2(5.,2.)+uLook.x*vec2(.7,.9))*.02;
      vec3 rr=reflect(rd,normalize(vec3(wv.x,1.,wv.y)));rr.y=abs(rr.y)+.01;float fr=.22+.78*pow(1.-sat(-rd.y),4.);
      col=mix(uK[2]*.55,sky(normalize(rr)),fr);
    }else{
      vec2 f=p.xz-vec2(c);float grain=texelFetch(uH,c&63,0).b;
      float hh=sat(h/6.);
      vec3 base=hh<.35?mix(uK[2],uK[3],hh/.35):mix(uK[3],uK[4],(hh-.35)/.65);
      base*=mix(.86,.95,uLook.y)+mix(.28,.07,uLook.y)*grain;
      float ao=1.;
      if(up>.5){
        float row=-float(c.y)-.5,rowX=road(row);
        float hx0=hgt(c-ivec2(1,0),row,rowX),hx1=hgt(c+ivec2(1,0),row,rowX),hz0=hgt(c-ivec2(0,1)),hz1=hgt(c+ivec2(0,1));
        vec4 dh=sat((vec4(hx0,hx1,hz0,hz1)-h)*.9);
        vec4 k=vec4(f.x,1.-f.x,f.y,1.-f.y);
        vec4 s=dh*(1.-smoothstep(0.,.62,k))*.62;ao=(1.-s.x)*(1.-s.y)*(1.-s.z)*(1.-s.w);
      }else ao=mix(.42,1.,smoothstep(0.,1.4,p.y-hgt(c+ivec2(n.xz))));
      vec2 g=up>.5?f:vec2(n.x!=0.?f.y:f.x,fract(p.y*2.)*.5+.25);
      vec2 m=min(g,1.-g);
      float ln=up>.5?1.-smoothstep(.012,.012+w,min(m.x,m.y)):1.-smoothstep(.012,.012+w,m.x);
      ln=max(ln,up>.5?0.:1.-smoothstep(.02,.02+w,h-p.y));
      float nl=sat(dot(n,L)),sh=1.;
      if(uN.y>0&&t<70.&&(nl>0.||ln>0.)){float t2,h2;vec3 n2;ivec2 c2;if(march(p+n*.01+vec3(0.,.002,0.),L,uN.y,t2,n2,c2,h2))sh=.0;}
      float df=nl*sh;vec2 rq=vec2(p.x-rx,p.y);float r2=dot(rq,rq);
      if(uLook.y>.5)col=mix(uK[2],base,sat(.16+ao*(up>.5?.60:.42)+df*.55));
      else col=base*(mix(uK[0],uK[1],.5+.5*up)*(ao*.95)+.035*ao+uK[5]*df*.62);
      
      float near=(up>.5?.30:sat(-n.x*sign(rq.x)*1.2+.12*abs(n.z)))/(1.+r2*.30)*mix(.55,1.,ao)*smoothstep(uFut.w+3.,uFut.w-1.,d);
      col=uLook.y>.5?mix(col,uK[6],sat(near*.42)):col+uK[6]*(base*1.6+.05)*near*1.7;
      
      col=mix(col,uK[7]*mix(1.,.9,uLook.y),ln*(up>.5?.5:.32)*exp(-t*.075)*mix(.55,1.,sh));
      if(uLook.w>0.&&d>uFut.y){
        float center=centerline(d),e=d-uFut.y,dash=.35+.65*smoothstep(.36,.42,abs(fract(d*.7-uLook.x*.25)-.5)),fade=exp(-t*.022);
        for(int i=0;i<4;i++){
          float xx=center+bend(e,float(i<2?i-2:i-1)*.72),ee=abs(p.x-xx);
          float k=uLook.w*(smoothstep(.07+w,.02,ee)*dash+.16*exp(-ee*ee*7.))*fade;
          col=uLook.y>.5?mix(col,uK[9+i],sat(k*.7)):col+uK[9+i]*k*.8;
        }
      }
      
      float ri=rise(d,grain);col+=(uLook.y>.5?-.35*(1.-uK[1]):uK[7]*1.1)*ri*(1.-ri)*(ln*1.6+.12);
    }
    
    if(h<=.51||wet){
      float x=rx,sl=(road(d+.2)-x)/.2,e=abs(p.x-x)/sqrt(1.+sl*sl);
      float done=smoothstep(uFut.w+.2,uFut.w-.2,d);
      float dash=smoothstep(.38,.44,abs(fract(d*.8)-.5));
      float on=done+(1.-done)*dash*.55*exp(-max(0.,d-uFut.w)*.05);
      float ww=.085+w*.8;
      float edge=smoothstep(ww+w,ww*.6,e);
      if(uLook.y>.5)col=mix(col,uK[6],sat(edge+exp(-e*e*4.)*.22)*on);
      else{
        float run=.65+.6*pow(.5+.5*sin(d*1.1-uLook.x*3.),6.);
        lit=(uK[6]*(edge*1.1+exp(-e*e*2.6)*.5*(up>.5?1.:.5))+(uK[6]*.5+.5)*smoothstep(ww*.9+w,0.,e)*.85)*on*run;
      }
    }
    
    float air=exp(-pow(t*mix(.036,.0165,up0),mix(2.,2.3,up0)));col=mix(far,col,air)+lit*pow(air,.45);
  }
  
  vec3 a=vLeader;float ta=dot(a,rd);
  if(ta>0.&&ta<hit+.8){vec3 delta=a-rd*ta;vec3 g=vec3(.0065/(dot(delta,delta)+.004));col=uLook.y>.5?mix(col,uK[6],sat(g.x)):col+uK[6]*min(g,vec3(2.4));}
  
  vec2 bc=vBeacon;float tb=dot(bc,rd.xz)/dot(rd.xz,rd.xz);
  float y=ro.y+rd.y*tb;
  if(tb>0.&&tb<hit&&y>0.){vec2 delta=rd.xz*tb-bc;float d2=dot(delta,delta);
    float vis=smoothstep(0.,3.,y)*exp(-y*.055)*smoothstep(3.5,11.,tb)*mix(1.,exp(-pow(tb*.017,2.)),up0);
    float g=(exp(-d2*40.)*.9+.16*exp(-d2*2.5))*vis;col=uLook.y>.5?mix(col,uK[8],sat(g*.8)):col+uK[8]*g;}
  o=vec4(max(col,0.),1.);
}`,s=`${n}
uniform vec4 uCore;
in vec2 uv;out vec4 o;
void main(){
  vec2 d=(uv-uCore.xy)*vec2(VW.x/VW.y,1.);float r=length(d);
  vec3 g=mix(mix(C[1].rgb,C[5].rgb,.25*TM.y),mix(C[1].rgb,C[7].rgb,.4),TM.w);
  float a=.34*exp(-r*r*2.6)+.16*exp(-r*1.5);
  vec3 c=CO.w>.5?mix(C[0].rgb,C[2].rgb,a*1.15):C[0].rgb+g*a*.62;
  o=vec4(c,1.);
}`,c=`${n}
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
}`,l=`${n}
uniform sampler2DArray uPics,uFuture;uniform sampler2D uHero;uniform float uHeroOn;uniform vec4 uW[3];
in vec2 vU;in vec3 vN,vP;flat in vec4 fA,fB;out vec4 o;

vec3 heroAt(vec2 u){return textureLod(uHero,u,0.).rgb;}
float lum(vec2 u){return dot(min(heroAt(u),1.),vec3(.3,.59,.11));}
vec3 calm(vec2 u){
  vec2 r=1./vec2(textureSize(uHero,0));vec3 m=heroAt(u);
  float a=lum(u-r),b=lum(u+vec2(r.x,-r.y)),c=lum(u+vec2(-r.x,r.y)),d=lum(u+r),e=dot(min(m,1.),vec3(.3,.59,.11));
  float lo=min(e,min(min(a,b),min(c,d))),hi=max(e,max(max(a,b),max(c,d)));
  if(hi-lo<.012)return m;
  vec2 g=vec2(c+d-a-b,a+c-b-d);g=clamp(g/(min(abs(g.x),abs(g.y))+max((a+b+c+d)*.03,.008)),-8.,8.)*r;
  vec3 p=.5*(heroAt(u-g/6.)+heroAt(u+g/6.)),q=p*.5+.25*(heroAt(u-g*.5)+heroAt(u+g*.5));
  float k=dot(min(q,1.),vec3(.3,.59,.11));return k<lo||k>hi?p:q;
}
void main(){
  
  bool inside=gl_FrontFacing;vec2 u=vU;if(inside)u.x=1.-u.x;
  vec2 e=vec2(ASP,1.);float r=.045;vec2 q=abs(vU-.5)*e-(.5*e-r);
  float sd=length(max(q,0.))+min(max(q.x,q.y),0.)-r,px=fwidth(sd);
  float in1=smoothstep(px*.6,-px*.6,sd);
  float win=fA.x>1.5&&fA.x<2.5?1.:0.,sg=fB.y;bool mem=fA.x>2.5;
  float a=in1*fB.x;
  
  float edge=0.;
  if(fB.z>0.){
    vec2 c=floor(clamp(u,0.,.999)*TOK);float t=leave(c,fA.z);
    float go=smoothstep(t,t+.05,fB.z);edge=go*(1.-go)*4.+.9*smoothstep(t-.10,t,fB.z)*(1.-go);
    vec2 f=abs(fract(u*TOK)-.5);float dot1=smoothstep(.30,.12,max(f.x,f.y));
    a*=mix(1.,.5*step(.4,dot1)*step(.55,fract(t*37.)),go);
  }
  float w=length(EYE.xyz-vP);float fog=fA.x<.5?sat((w-9.6)*.17):0.;
  float lw=max(px*.75,.004);
  float line=1.-smoothstep(lw,lw+px,abs(sd+lw));
  float bd=(fA.x<.5?.62*(1.-fog*.7)*mix(1.,.5,sat(fB.z*1.6)):mem?1.:mix(.55,1.,max(sg,fB.w)))*(1.-smoothstep(.55,1.,uW[0].w)*win);
  a=max(a,line*bd*fB.x*.9);
  
  bool hero=win>.5&&uHeroOn>.5;
  vec3 im;
  if(!hero){
    vec2 texUV=clamp(u,.002,.998);
    im=fA.w<SLOTS?texture(uPics,vec3(texUV,fA.w),sg*4.4).rgb:texture(uFuture,vec3(texUV,fA.w-SLOTS),sg*4.4).rgb;
  }
  float dens=sg>.004?mix(1.,.5,sat(fwidth(u.x)*90.-.4)):1.;
  if(a<.02)discard;
  if(hero){
    im=calm(u);
    if(sg==0.&&fB.w==0.&&bd==0.){o=vec4(im*a,a);return;}
  }
  vec3 tn=mem?mix(C[1].rgb,mix(C[2].rgb,vec3(1.),.4),1.-CO.w):fA.x<.5?(fA.z>6.5?C[7].rgb:mix(C[1].rgb,C[2].rgb,.5)):tint(fA.y);
  
  if(sg>.004){
    float st=floor(TM.x*8.+fA.w*.37);
    vec2 g1=floor(u*vec2(112.,70.)*dens),g2=floor(u*vec2(28.,17.5));
    vec3 n1=rnd(uint(g1.x+g1.y*256.),uint(fA.w),uint(st)),n2=rnd(uint(g2.x+g2.y*256.),uint(fA.w)+50u,uint(floor(st*.5)));
    vec3 z=(n1-.5)*.58+(n2-.5)*.36*sg;
    z=mix(z,vec3(dot(z,vec3(.5))),.72);
    vec3 grey=mix(mix(C[0].rgb,tn,.38),mix(C[0].rgb,tn,.24),CO.w);
    im=mix(im,grey,sg*sg*.86)+z*mix(tn*1.15+.12,mix(vec3(.6),tn,.35),CO.w)*sg*mix(.95,.75,CO.w);
  }
  vec3 cold=mix(C[2].rgb,C[1].rgb,CO.w);
  im+=edge*mix(cold*.55,-.25*(1.-cold),CO.w);
  
  vec3 V=normalize(EYE.xyz-vP);float fc=abs(dot(normalize(vN),V));
  float sh=u.x*.9-u.y*.6-.1+vN.x*.8;
  float fr=pow(1.-fc,3.);
  im=mix(im,mix(cold,C[2].rgb,.4),sat(fr*.32+.05*exp(-sh*sh*30.))*(1.-win));
  if((fA.x<.5||mem)&&CO.w<.5)im*=1.35;
  float back=inside||fA.x>.5?1.:.62;
  im=mix(C[0].rgb,im,back);
  
  im=mix(im,C[0].rgb,fog*mix(.72,.34,CO.w));
  
  im=mix(im,mix(im*1.25+tn*.3,mix(tn,vec3(1.),.35),CO.w),fB.w*mix(.8,.32,CO.w));
  
  vec3 lc=mix(tn,mix(vec3(1.),C[9].rgb,CO.w),.18)*mix(1.25,.9,CO.w);
  im=mix(im,lc*(1.+fB.w*(1.-CO.w)),line*bd*in1);
  o=vec4(im*a,a);
}`,u=`${n}
uniform sampler2DArray uPics,uFuture;
out vec4 vC;flat out float vR;
void hideToken(){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.35;vC=vec4(0.);vR=0.;}
void main(){
  uint id=uint(gl_VertexID);vec3 w=rnd(id,3u,7u);bool leak=w.z<.07;
  if((TM.y==0.&&!leak)||(TM.w>=.95&&w.y>=.12)){hideToken();return;}
  vec3 r=rnd(id,1u,3u),q=rnd(id,2u,5u);
  float t=TM.x;
  
  float k=floor(r.x*7.);vec2 cell=floor(r.yz*TOK),uv=(cell+.5+(q.xy-.5)*.85)/TOK;
  float lv=leave(cell,k);
  float a=ease(lv,lv+.4,TM.y);
  
  float tr=fract(t*.075+q.z);
  if(leak)a=max(a,ease(.02,.98,tr));else if(a==0.){hideToken();return;}
  float b=floor(r.x*5.*.9999),s0=pow(r.y,.62)*4.35+.25,s=clamp(floor(s0+.5),1.,4.);
  float late=.10*s+.22*q.z,e=ease(late,late+.52,TM.z),ea=a*a*(3.-2.*a);
  float sh=w.x<.08?0.:w.x<.25?1.:w.x<.55?2.:3.,lon=floor(w.y*56.),jit=(w.z-.5);
  float ph=(lon+.5*mod(sh,2.)+jit*.16)*TAU/56.+t*.10*(mod(sh,2.)<.5?1.:-.7);
  float run=fract(q.z+t*(.045+.012*sh)),la=run*3.14159,sl=sin(la);
  bool heart=q.x<.10;
  vec3 p=vec3(0.);
  if(e*3.<1.){
    
    vec3 n;vec3 p0=ring(k+(uv.x-.5)*FILM,uv.y-.5,n)+n*.015*RG.x,p1;
    if(heart)p1=normalize(w-.5+1e-3)*pow(r.x*.99+.01,.6)*.26*CO.x*(1.+.12*sin(t*1.7));
    else{
      float big=(.52+.25*sh)*(1.+.05*sin(ph*3.+t*.8+sh*2.));
      vec3 dir=vec3(sl*cos(ph),cos(la),sl*sin(ph));p1=dir*sl*sl*big*vec3(1.,1.75,1.)*CO.x;
    }
    float th0=atan(p0.x,p0.z),th1=atan(p1.x,p1.z),r0=length(p0.xz),r1=length(p1.xz);
    float dt=mod(th1-th0+TAU*.5,TAU)-TAU*.5+TAU*.75*sin(q.z*3.+.4);
    float th=th0+dt*ea,rr=mix(r0,r1,ea)+.35*sin(a*3.14159)*(q.x-.5)*RG.x;
    p=lean(vec3(sin(th)*rr,mix(p0.y,p1.y,ea)+.5*sin(a*3.14159)*(q.y-.5),cos(th)*rr));
  }
  
  bool river=w.x<.34;
  float out2=0.;
  if(e>0.){
    if(river){
      float flow=fract(q.z+t*(.055+.05*w.y));
      float ss=flow*4.7*e;vec3 c=lane(b,ss);
      vec3 off=(vec3(q.x,w.z,q.y)-.5)*(.10+.24*ss)*(.35+.65*w.y);
      p=mix(p,c+off,sat(e*3.));
      out2=sin(3.14159*flow);
    }else{
      vec3 nn;vec2 u2=vec2(r.z,q.x);
      float sx=s*mix(0.,1.,e);vec3 pl=leaf(b,max(sx,.02),u2,nn);
      float sg=1.-ease(s*.13,s*.13+.4,TM.z*.75+.0);
      float cloud=(q.y-.5);cloud=cloud*abs(cloud)*4.*(.12+.85*sat(1.2-1.1*TM.z+.12*s))*(.4+.2*s);
      pl+=nn*(cloud+.02)+(vec3(w.z,q.z,w.y)-.5)*.5*(1.-e);
      p=mix(p,pl,sat(e*3.));
      out2=sg*.6*(1.-ease(.55,1.,TM.z)*.8);
    }
  }
  
  float cc=TM.w;
  if(cc>0.){vec3 dr=normalize(vec3(q.x-.4,q.y-.5,q.z-.2));p+=dr*cc*cc*(1.2+2.*w.y)*(b==2.?1.6:1.);}
  gl_Position=VP*vec4(p,1.);
  float wv2=gl_Position.w;
  float beat=pow(sat(.5+.5*sin(la*2.-t*2.+lon*.9)),12.);
  
  float al=leak?sin(tr*3.14159)*(1.-TM.y):0.;
  al=max(al,smoothstep(0.,.05,a)*step(lv,TM.y));
  if(leak&&TM.y<=lv)al*=1.-ease(.8,1.,tr);
  al*=mix(1.,heart?.75:.26+.30*smoothstep(1.,.3,sl)*step(.5,sh)+.6*beat,ea);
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
  if(al<.004){hideToken();return;}
  vec3 c=vec3(0.);
  if(e*2.<1.){
    vec3 c0=textureLod(uPics,vec3(uv,k),2.).rgb;
    float wv=sin(ph*2.+t*.7+sh*1.7)+sin(la*3.-t*1.3)+sin(ph*5.-t*.5);
    vec3 hue=mix(C[1].rgb*1.2,C[2].rgb,sat(.5+.35*wv));
    hue=mix(hue,sh<1.5?C[5].rgb:C[8].rgb,.28+.28*sin(ph*2.+sh*2.));
    vec3 c1=mix(mix(c0*1.5,hue,.62),mix(vec3(1.),mix(C[1].rgb,C[9].rgb,.35),CO.w),beat*mix(.55,.8,CO.w));if(CO.w>.5)c1=mix(c1,C[1].rgb,.55);
    vec3 fly=CO.w>.5?mix(c0,C[1].rgb,.45):c0*2.1+C[1].rgb*.16;
    c=mix(fly,c1,ea*ea);
  }
  if(e>0.){
    vec3 ct2=tint(b);
    vec3 c2=river?mix(ct2,mix(vec3(1.),C[9].rgb,CO.w),.3*w.y):mix(ct2,textureLod(uFuture,vec3(r.z,q.x,b*4.+s-1.),1.).rgb*1.3,.45);
    c=mix(c,c2,sat(e*2.));
  }
  vC=vec4(c,al*LN.w);vR=pxs>3.?1.:0.;
}`,d=`${n}
in vec4 vC;flat in float vR;out vec4 o;
void main(){
  vec2 q=abs(gl_PointCoord-.5);float d=max(q.x,q.y);
  float m=vR>.5?smoothstep(.5,.38,mix(d,length(q),.45)):1.;
  if(CO.w>.5)o=vec4(mix(vec3(1.),vC.rgb*.8,sat(vC.a*m*.9)),1.);else o=vec4(vC.rgb*vC.a*m,0.);
}`,f=`${n}
uniform vec4 uMem[5];
uniform int uLines[15];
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
  int i=uLines[gl_InstanceID];float x=float(gl_VertexID>>1)/SEG,sd=float(gl_VertexID&1)*2.-1.,w1,w2;vec4 c,c2;
  vec4 a=VP*vec4(at(i,x,w1,c),1.),b=VP*vec4(at(i,min(x+.004,1.004),w2,c2),1.);
  vec2 d=(b.xy/b.w-a.xy/a.w)*VW.xy;d=length(d)>1e-5?normalize(d):vec2(1.,0.);
  float w=(w1*VW.z*(i<10?1.:1.15)+1.);
  a.xy+=vec2(-d.y,d.x)*sd*w*2./VW.xy*a.w;gl_Position=a;
  vC=c;vE=sd*w;vX=x;vK=float(i);
}`,p=`${n}
in vec4 vC;in float vE;in float vX;flat in float vK;out vec4 o;
void main(){
  float w=1.1*VW.z*(vK>4.?1.3:1.);float a=vC.a*smoothstep(w,w*.35,abs(vE));
  if(vK<2.){float f=abs(fract(vX*SLOTS*8.)-.5);a*=.55+1.2*smoothstep(.06,.03,f);}
  if(CO.w>.5)o=vec4(mix(vec3(1.),vC.rgb*.85,sat(a*1.15)),1.);else o=vec4(vC.rgb*a*1.35,0.);
}`,m=`#version 300 es
precision highp float;uniform sampler2D uT;uniform vec4 uP;in vec2 uv;out vec4 o;
void main(){vec2 h=uP.xy;vec3 c=texture(uT,uv).rgb*4.;c+=texture(uT,uv-h).rgb+texture(uT,uv+h).rgb+texture(uT,uv+vec2(h.x,-h.y)).rgb+texture(uT,uv+vec2(-h.x,h.y)).rgb;c*=.125;
if(uP.z>0.){float m=max(c.r,max(c.g,c.b));c*=smoothstep(uP.z,uP.w,m);c=min(c,vec3(5.));}o=vec4(c,1.);}`,ee=`#version 300 es
precision highp float;uniform sampler2D uT;uniform vec4 uP;in vec2 uv;out vec4 o;
void main(){vec2 h=uP.xy;vec3 c=texture(uT,uv+vec2(-2.*h.x,0.)).rgb+texture(uT,uv+vec2(2.*h.x,0.)).rgb+texture(uT,uv+vec2(0.,2.*h.y)).rgb+texture(uT,uv+vec2(0.,-2.*h.y)).rgb;
c+=2.*(texture(uT,uv+vec2(-h.x,h.y)).rgb+texture(uT,uv+h).rgb+texture(uT,uv+vec2(h.x,-h.y)).rgb+texture(uT,uv-h).rgb);o=vec4(c/12.*uP.z,1.);}`,te=`${n}
uniform sampler2D uT,uGlow;uniform vec4 uCore,uQuiet,uEdge,uSide;
in vec2 uv;out vec4 o;
void main(){
  float sx=uEdge.w>1.5?1.-uv.y:uEdge.w>0.?uv.x:1.-uv.x;
  float side=uSide.z*(1.-smoothstep(uSide.x,uSide.y,sx));
  vec3 c=C[0].rgb;
  if(side!=1.){
    c=textureLod(uT,uv,0.).rgb;
    if(CO.w<.5){
      vec2 d=(uv-uCore.xy)*vec2(VW.x/VW.y,1.);float r=length(d)/max(uCore.z,.001);
      c+=textureLod(uGlow,uv,0.).rgb*1.05;
      c+=mix(C[2].rgb,vec3(1.),.35)*uCore.w*(.42*exp(-r*r*5.)+.09/(1.+r*r*3.)*exp(-r*.55));
      float m=max(c.r,max(c.g,c.b));if(m>.6){float k=.6+.4*(1.-exp((.6-m)*2.1));c=mix(c*k/m,vec3(k),.16*smoothstep(1.2,5.,m));}
    }
    
    vec2 lo=uQuiet.xy,hi=uQuiet.zw,g=max(max(lo-uv,uv-hi),0.)*vec2(VW.x/VW.y,1.);
    float qd=length(g)/uEdge.y,qz=exp(-qd*qd);
    c=mix(c,C[0].rgb,qz*uEdge.x);
    c=mix(c,C[0].rgb,side);
  }
  vec3 n=rnd(uint(gl_FragCoord.x),uint(gl_FragCoord.y),uint(mod(TM.x*60.,997.)));
  o=vec4(c+(n-.5)*(1.6/255.),1.);
}`,h=8,ne=7,re=5,ie=4,g=28,ae=2,oe=2.62,se=10.4,ce=255,le=0xfffff00,ue=34,de=40,_=[8,5,7,6,3],et=.99,v=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),y=(e,t,n)=>{let r=v((n-e)/(t-e));return r*r*(3-2*r)},b=(e,t,n)=>e+(t-e)*n,x=(e,t,n)=>[b(e[0],t[0],n),b(e[1],t[1],n),b(e[2],t[2],n)];function tt(e,t,n,r=1){let i=[1,1,1],a=t=>e[_[t]],o=n<0?x(e[2],e[1],t?.4:.35):a(n),s=t?[x(e[0],x(e[2],e[1],.26*r),b(.75,1,r)),x(i,o,n<0||n===ae?.06:.2),x(e[2],e[1],b(.34,.72,r)),x(e[2],i,b(.42,.1,r)),i,x(i,o,.16),n<0?e[10]:n===ae?x(e[10],e[11],.35):o,e[1],n<0?e[1]:x(i,e[1],.35)]:[x(e[0],e[1],.26),x(e[0],x(e[1],o,n<0?.25:n===ae?.12:.5),.82),x(e[0],e[1],.7),x(e[1],e[2],.28),x(e[2],i,.15),x(o,e[4],.3),n<0?x(e[7],i,.25):x(o,i,.2),e[2],n<0?x(e[2],i,.6):x(e[0],o,.55)];return new Float32Array([...s,...[0,1,3,4].map(a)].flat())}var nt=[[2,1.5,56e3,170,84,18,2],[1.6,1.5,42e3,110,76,14,2],[1.25,1.5,28e3,50,68,12,1],[1,1.2,16e3,28,60,8,1],[.8,1,9e3,15,52,0,0]];function S(e,n={}){let i=e=>{_!==e&&(_=e,n.onState?.(e))},_=`loading`,x=!1,S=document.createElement(`canvas`);S.setAttribute(`aria-hidden`,`true`),S.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .8s ease`;let C=S.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`}),rt={dispose(){},pause(){},resume(){},setProgress(){},setFocus(){},setTheme(){},renderAt(){},stats:()=>({fps:0,frameMs:0,cpuMs:0,tier:4,tokens:0,dpr:1,width:0,height:0,progress:0,state:_})};if(!C)return queueMicrotask(()=>i(`gone`)),rt;let w=C.getExtension(`WEBGL_debug_renderer_info`),it=/swiftshader|llvmpipe|basic render|software/i.test(String(C.getParameter(w?w.UNMASKED_RENDERER_WEBGL:C.RENDERER))),at,ot;e.append(S);let st=matchMedia(`(pointer: coarse)`).matches||Math.min(screen.width,screen.height)<600,ct=matchMedia(`(prefers-reduced-motion: reduce)`),lt=n.reducedMotion===`auto`||n.reducedMotion===void 0?ct.matches:n.reducedMotion,T=v(Math.round(n.quality??(st||navigator.hardwareConcurrency<6?2:1)),0,4),ut=n.quality!==void 0,E=n.focus??`right`,dt=n.theme??`auto`,D=v(n.progress??0),O=D,k=n.time??2.2,en=0,A=0,j=0,M=1,N=!1,tn=!0,nn=!0,P=0,rn=0,an=0,F=0,I=!0,L=!0,on,sn,R={x:0,y:0,gx:0,gy:0},cn=0,z=0,ln=0,un=0,B=0,dn=0,er=0,tr=0,nr=0,rr={world:[a,o],ground:[r,s],card:[c,l],tok:[u,d],line:[f,p],down:[r,m],up:[r,ee],final:[r,te]},V=[],H={},ir=()=>{for(let[e,[t,n]]of Object.entries(rr)){let r=C.createProgram(),i=[[C.VERTEX_SHADER,t],[C.FRAGMENT_SHADER,n]].map(([e,t])=>{let n=C.createShader(e);return C.shaderSource(n,t),C.compileShader(n),C.attachShader(r,n),n});C.linkProgram(r),V.push({name:e,p:r,s:i})}C.flush()},ar=()=>{let e=ot?.COMPLETION_STATUS_KHR;return e===void 0||V.every(t=>C.getProgramParameter(t.p,e))},or=()=>{for(let{name:e,p:t,s:n}of V){if(!C.getProgramParameter(t,C.LINK_STATUS)&&!C.isContextLost())throw Error(`${e}: ${n.map(e=>C.getShaderInfoLog(e)).join(` `)} ${C.getProgramInfoLog(t)}`);n.forEach(e=>C.deleteShader(e));let r={},i=C.getProgramParameter(t,C.ACTIVE_UNIFORMS);for(let e=0;e<i;e++){let n=C.getActiveUniform(t,e).name.replace(`[0]`,``);r[n]=C.getUniformLocation(t,n)}let a=C.getUniformBlockIndex(t,`G`);a!==C.INVALID_INDEX&&C.uniformBlockBinding(t,a,0);let o=e===`card`?r.uHero:e===`final`?r.uGlow:null;o&&(C.useProgram(t),C.uniform1i(o,1)),r.uFuture&&(C.useProgram(t),C.uniform1i(r.uFuture,2)),H[e]={p:t,u:r}}V.length=0},sr,cr,lr,ur,dr,ei,ti,ni,U=null,W=null,G=[],ri=0,ii=0,K=new Float32Array(88),q=st?256:384,ai=q/1.6,oi=new Float64Array(g),si=Array(g),ci=0,li=0,ui=0,di=!0,ea,ta,na=(e,t,n)=>{let r=C.createTexture();return C.bindTexture(e,r),C.texParameteri(e,C.TEXTURE_MIN_FILTER,t),C.texParameteri(e,C.TEXTURE_MAG_FILTER,t===C.NEAREST?C.NEAREST:C.LINEAR),C.texParameteri(e,C.TEXTURE_WRAP_S,n),C.texParameteri(e,C.TEXTURE_WRAP_T,n),r},ra=(e,t)=>{let n=na(C.TEXTURE_2D,C.LINEAR,C.CLAMP_TO_EDGE),r=C.createFramebuffer();return C.texStorage2D(C.TEXTURE_2D,1,at?C.RGBA16F:C.RGBA8,e,t),C.bindFramebuffer(C.FRAMEBUFFER,r),C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,n,0),{f:r,t:n,w:e,h:t}},J=e=>{e&&(C.deleteFramebuffer(e.f),C.deleteTexture(e.t))},ia=()=>{V.length=0,at=!!C.getExtension(`EXT_color_buffer_float`)||!!C.getExtension(`EXT_color_buffer_half_float`),C.getExtension(`OES_texture_float_linear`),ot=C.getExtension(`KHR_parallel_shader_compile`),sr=C.createVertexArray(),C.bindVertexArray(sr),cr=C.createBuffer(),C.bindBufferBase(C.UNIFORM_BUFFER,0,cr),C.bufferData(C.UNIFORM_BUFFER,K.byteLength,C.DYNAMIC_DRAW);let e=new Uint8Array(16384),t=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)},n=(e,n,r,i)=>{let a=e*r/64,o=n*r/64,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,d=l*l*(3-2*l),f=u*u*(3-2*u),p=(e,n)=>t(e%r,n%r,i);return b(b(p(s,c),p(s+1,c),d),b(p(s,c+1),p(s+1,c+1),d),f)};for(let r=0;r<64;r++)for(let i=0;i<64;i++){let a=1-Math.abs(2*n(i,r,6,3)-1),o=.5*a*a+.34*n(i,r,10,1)+.2*n(i,r,22,2),s=(r*64+i)*4;e[s]=255*v((o-.16)*1.25),e[s+1]=255*t(i,r,9),e[s+2]=255*t(i,r,5),e[s+3]=255*t(i,r,7)}lr=na(C.TEXTURE_2D,C.NEAREST,C.REPEAT),C.texImage2D(C.TEXTURE_2D,0,C.RGBA8,64,64,0,C.RGBA,C.UNSIGNED_BYTE,e);let r=C.getExtension(`EXT_texture_filter_anisotropic`),i=e=>{let t=na(C.TEXTURE_2D_ARRAY,C.LINEAR_MIPMAP_LINEAR,C.CLAMP_TO_EDGE);return C.texParameteri(C.TEXTURE_2D_ARRAY,C.TEXTURE_MAX_LEVEL,5),C.texStorage3D(C.TEXTURE_2D_ARRAY,6,C.RGBA8,q,ai,e),r&&C.texParameteri(C.TEXTURE_2D_ARRAY,r.TEXTURE_MAX_ANISOTROPY_EXT,4),t};ur=i(h),dr=i(20),ei=C.createFramebuffer(),ti=C.createFramebuffer(),ni=C.createRenderbuffer(),U=W=null,G=[],A=j=0,F=0,si.fill(void 0),ci=0,ea=ta=void 0,di=I=L=!0,li=ui=0},aa,oa=()=>{let t=e.closest(`[data-theme]`)?.dataset.theme,n=+((dt===`auto`?t??`dark`:dt)===`light`),r=document.createElement(`i`),i=document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0});r.style.display=`none`,e.append(r);let a=[n?`var(--elsa-paper, #F4F6F8)`:`var(--elsa-night, #0B1020)`,`var(--elsa-accent, #37568F)`,`var(--elsa-accent-lt, #C6D3EA)`,`var(--topic-robotics, var(--elsa-hot, #D25D46))`,`var(--elsa-hot-lt, #F1CBC1)`,`var(--topic-cv, var(--elsa-info, #47899A))`,`var(--topic-language, var(--elsa-ok, #47896E))`,`var(--topic-drl, var(--elsa-warn, #C8913F))`,`var(--topic-generative, ${n?`#75409D`:`#D2AAF7`})`,`var(--elsa-ink, #14181F)`,`var(--elsa-hot, #D25D46)`,`var(--elsa-warn, #C8913F)`].map(e=>{r.style.color=``,r.style.color=e,i.fillStyle=`#000`,i.fillStyle=getComputedStyle(r).color,i.fillRect(0,0,1,1);let[t,n,a]=i.getImageData(0,0,1,1).data;return[t/255,n/255,a/255]});r.remove(),L=!1,aa?.light===n&&a.every((e,t)=>e.every((e,n)=>e===aa.colors[t][n]))||(aa={light:n,colors:a,worlds:Array.from({length:6},(e,t)=>tt(a,n,t-1))},a.forEach((e,t)=>K.set([...e,1],de+t*4)),di=!0,F=0)},Y={x:0,y:0,w:1,h:1},sa=[0,0,0,0],X=!1,ca=[],la=e=>{let t=[],n=document.createRange(),r=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let e=r.nextNode();e;e=r.nextNode())if(e.textContent?.trim()){n.selectNodeContents(e);for(let e of n.getClientRects())e.width>2&&e.height>2&&t.push(e)}return t},ua=()=>{I=!1;let t=e.getBoundingClientRect(),r=t.width||1,i=t.height||1,a=v(n.margin??0,0,.4);X=r<i*.92;let o=n.text?la(n.text):[],s=o.length?{l:Math.min(...o.map(e=>e.left))-t.left,r:Math.max(...o.map(e=>e.right))-t.left,t:Math.min(...o.map(e=>e.top))-t.top,b:Math.max(...o.map(e=>e.bottom))-t.top}:null;if(X){let e=s?v(s.b+6,i*.2,i*.7):i*.46;Y={x:0,y:e,w:r,h:i*(1-a)-e}}else if(E===`center`)Y={x:r*.12,y:0,w:r*.76,h:i};else{let e=v((s?E===`right`?s.r:r-s.l:r*.5)+r*.014,r*.46,r*.58);Y={x:E===`right`?e:r*a,y:0,w:r*(1-a)-e,h:i}}sa=s?X?[-.5,1-s.b/i,1.5,1.5]:[s.l/r,1-s.b/i,s.r/r,1-s.t/i]:[-2,-2,-2,-2];let c=nt[T][+!!st];M=Math.min(window.devicePixelRatio||1,c);let l=Math.max(2,Math.round(r*M)),u=Math.max(2,Math.round(i*M));l===A&&u===j&&U||(A=l,j=u,S.width!==A&&(S.width=A),S.height!==j&&(S.height=j),J(U),G.forEach(J),G=[],U=ra(A,j),C.bindRenderbuffer(C.RENDERBUFFER,ni),C.renderbufferStorage(C.RENDERBUFFER,C.DEPTH_COMPONENT16,A,j),C.framebufferRenderbuffer(C.FRAMEBUFFER,C.DEPTH_ATTACHMENT,C.RENDERBUFFER,ni));let d=Math.min(1,Math.sqrt(nt[T][3]*1e4/(A*j)));ri=Math.max(2,Math.round(A*d)),ii=Math.max(2,Math.round(j*d)),W&&(W.w!==ri||W.h!==ii)&&(J(W),W=null);let f=A/M;ca=[{x:.5,k:Math.min(Y.w/5.9,Y.h/(X?3.5:3.55))},{x:.5,k:Math.min(Y.w/4.3,Y.h/3.7)},{x:X?.13:.17,k:Math.min(Y.w/(X?7.4:7.9),Y.h/5.2)}].map(e=>({x:(Y.x+Y.w*(E===`left`?1-e.x:e.x))/f*2-1,k:e.k*M}))},Z=(e,t,n)=>{C.activeTexture(C.TEXTURE0+e),C.bindTexture(t,n)},da=(e,t,n,r,i,a,o,s,c,l,u=0,d=[0,0,1],f=1)=>{let{u:p}=H.world;C.uniform4f(p.uCam,t,5.2+9.8*u,.2+.2*u,n),C.uniform4f(p.uFut,e<0?0:(e-ae)*.72,18.5,e===1?1.01:e===3?.51:0,r),C.uniform4f(p.uLook,c,l.light,e===0?1.5:e===4?.9:.25,o),C.uniform4f(p.uMore,s,...d);let m=l.worlds[e+1];l.light&&f!==1&&((ta?.palette!==l||ta.deep!==f)&&(ta={palette:l,deep:f,values:tt(l.colors,l.light,e,f)}),m=ta.values),m!==ea&&(C.uniform3fv(p.uK,m),ea=m),C.uniform2i(p.uN,i,a),C.drawArrays(C.TRIANGLES,0,3)},eo=(e,t,n)=>{let r=e<h?-1:Math.floor((e-h)/ie),i=e<h?0:(e-h)%ie+1,a=e<h?e*2.3:17+i*2.6;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,e<h?ur:dr,0,e<h?e:e-h),da(r,a,1.6,a+7.5+Math.sin(t*.4+e)*.8,46,12,0,90,t,n),e<h?li|=1<<e:ui|=1<<e-h},to=e=>{(oi[e]!==k||si[e]!==aa)&&(ci|=1<<e,oi[e]=k,si[e]=aa)},no=e=>{for(C.bindFramebuffer(C.FRAMEBUFFER,ei),C.viewport(0,0,q,ai),ci&=~e;e;){let t=e&-e,n=31-Math.clz32(t);eo(n,oi[n],si[n]),e^=t}},ro=(e,t,n)=>{let r=0;for(let e=t;e;e&=e-1)r++;if(r*2>=n)C.bindFramebuffer(C.FRAMEBUFFER,null),Z(0,C.TEXTURE_2D_ARRAY,e),C.generateMipmap(C.TEXTURE_2D_ARRAY);else for(C.bindFramebuffer(C.READ_FRAMEBUFFER,ei),C.bindFramebuffer(C.DRAW_FRAMEBUFFER,ti);t;){let n=t&-t,r=31-Math.clz32(n);for(let t=1;t<6;t++)C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,e,t-1,r),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,e,t,r),C.blitFramebuffer(0,0,q>>t-1,ai>>t-1,0,0,q>>t,ai>>t,C.COLOR_BUFFER_BIT,C.LINEAR);t^=n}},io=e=>{C.bindFramebuffer(C.FRAMEBUFFER,e?.f??null),C.viewport(0,0,e?.w??A,e?.h??j)},ao=(e,t)=>{io(t),C.useProgram(e.p)},oo=Array.from({length:ue},()=>({z:0,a:[0,0,0,0],b:[0,0,0,0]})),Q=[],so=new Float32Array(136),co=new Float32Array(136),lo=Array.from({length:re},()=>({from:0,step:0,f:0})),uo=new Float32Array(20),es=new Int32Array(15),ts=(e,t,n,r,i,a,o,s,c)=>{let l=oo[Q.length];l.z=e;let{a:u,b:d}=l;u[0]=t,u[1]=n,u[2]=r,u[3]=i,d[0]=a,d[1]=o,d[2]=s,d[3]=c,Q.push(l)},ns=e=>{let t=nt[T][6];if(F<g)for(let e=0;e<(_===`loading`?8:4)&&F<g;e++)to(F++);else for(let n=0;n<t;n++){let t=e>.5?h:0,n=e>.5?20:h;to(t+an++%n)}},rs=t=>{I&&ua();let[,,r,,i,a]=nt[T],o=y(.02,.31,O),s=y(.74,1,O),c=E===`left`?-1:1,l=+!lt,{light:u}=aa,d=A/M,f=j/M,p=Y.y+Y.h/2,m=1-(p+(lt||!N||s===1?0:Math.min(Math.max(0,-e.getBoundingClientRect().top)*.55,(f-p)*.6)*(1-s)))/f*2,ee=e=>b(b(ca[0][e],ca[1][e],o),ca[2][e],t),te=ee(`x`),g=ee(`k`)*(1+.06*s),ue=g*se/(A/2),_=g*se/(j/2),x=[R.x*.9+Math.sin(k*.17)*.12*l,.7-R.y*.5+b(0,.25,o)-.45*t,se],tt=Math.hypot(...x),S=[-x[0]/tt,-x[1]/tt,-x[2]/tt],rt=Math.hypot(S[0],S[2]),w=[-S[2]/rt,0,S[0]/rt],it=[w[1]*S[2]-w[2]*S[1],w[2]*S[0]-w[0]*S[2],w[0]*S[1]-w[1]*S[0]],at=e=>-(e[0]*x[0]+e[1]*x[1]+e[2]*x[2]),ot=[w,it,[-S[0],-S[1],-S[2]]],ct=[at(w),at(it),-at(S)],ut=K;for(let e=0;e<4;e++){let t=t=>e<3?ot[t][e]:ct[t],n=t(2);ut[e*4]=ue*t(0)-te*n,ut[e*4+1]=_*t(1)-m*n,ut[e*4+2]=-1.0100502512562815*n+(e===3?-.4020100502512563:0),ut[e*4+3]=-n}let dt=k/3.4,D=Math.floor(dt)+y(0,.55,dt%1)+.03*Math.sin(k*.6),tn=Math.PI*2/h,nn=-D*tn-o*4.4-t*1.4,P=b(.27,.4,o)+.03*Math.sin(k*.31)*l,rn=b(b(1,.7,o),.24,t)*b(1,.6,s),an=b(b(.2,1,y(.15,1,o)),.3,t)*b(1,.4,s);K.set([...x,g*se,k,o,t,s,rn,nn,Math.cos(P),Math.sin(P),an,1,t,u,c,l,b(1.15,1,T/4)*(r<2e4?1.35:1),(r<2e4?1.25:1)*.62,A,j,M,+!!st],16),C.bindBuffer(C.UNIFORM_BUFFER,cr),C.bufferSubData(C.UNIFORM_BUFFER,0,K,0,di?K.length:de),di=!1;let F=[te*.5+.5,m*.5+.5],L=b(b(.1,.34,y(.2,1,o)),.42,t)*(1-.8*y(.2,1,s)),on=y(.02,.92,s),sn=Math.min(1,+on),cn=b(1.6,A/j,sn);C.disable(C.BLEND),C.disable(C.DEPTH_TEST);let z=s<et,ln=s>.001,un=z&&s<.5,B=z&&t>.02;ln&&!W&&(W=ra(ri,ii));let dn=N?ci:ci&((un?ce:0)|(B?le:0));if((dn||ln)&&(C.useProgram(H.world.p),Z(0,C.TEXTURE_2D,lr),dn&&no(dn)),ln){let e=y(.25,1,s),t=b(1,Math.max(1,1.25/(A/j))**.62,sn),n=Math.tan(.2+.2*e)/(.56*t),r=X||E===`center`?0:.34*c,o=X?1-2*((Y.y+Y.h*.3)/f):.36,l=[r*sn,(o-n)*sn,t];io(W);let u=27.4+en*y(0,.3,s);da(ae,u,cn,u+b(7.5,60,y(.3,1,s)**2)+Math.sin(k*.4+h+8+ie-1)*.8,i,a,y(.3,.8,s),b(60,46,y(.1,.6,s)),k,aa,e,l,1-y(.1,.9,s))}un&&li&&(ro(ur,li,h),li=0),B&&ui&&(ro(dr,ui,20),ui=0);let er=E===`center`&&!X,tr=X?Y.y/f:c>0?Y.x/d:1-(Y.x+Y.w)/d,nr=tr-b(X?.14:.32,X?.06:.1,s);if(!u&&!G.length)for(let e=1;e<7&&Math.min(A,j)>>e>6;e++)G.push(ra(Math.max(2,A>>e),Math.max(2,j>>e)));let rr=X?j:A,V=1/rr;if(!u&&G.length){let e=rr;for(let[t,n]of G.entries()){let r=X?n.h:n.w;V+=.5/r+1/e+(t?2/r:1/r),e=r}}let ir=er?0:Math.max(0,Math.floor((Math.fround(nr)-V)*rr)-1);ir&&(C.enable(C.SCISSOR_TEST),X?C.scissor(0,0,A,j-ir):C.scissor(c>0?ir:0,0,A-ir,j)),ao(H.ground,U),Z(0,C.TEXTURE_2D_ARRAY,ur),Z(2,C.TEXTURE_2D_ARRAY,dr),C.uniform4f(H.ground.u.uCore,F[0],F[1],1,1),C.drawArrays(C.TRIANGLES,0,3),C.depthMask(!0),C.clear(C.DEPTH_BUFFER_BIT),C.enable(C.DEPTH_TEST),C.depthFunc(C.LEQUAL),C.enable(C.BLEND),Q.length=0;let ar=y(.72,.98,t)*(1-y(0,.18,s));for(let e=0;e<re;e++){let t=k/6.4+e*.41,n=Math.floor(t)+e*3,r=lo[e];r.from=n%ne,r.step=2+n%3,r.f=ar>.001?t%1*1.75:0,ar>.5&&(uo[e*4]=r.from,uo[e*4+1]=e,uo[e*4+2]=r.step,uo[e*4+3]=r.f)}let or=(e,t)=>{let n=(e-2)*.5,r=(1-v(t/3.4))*1.1+.2*Math.sin(k*.23+e*1.7)*l;return n*t*(.47+.028*t)*.95*Math.sin(r)+.085*t*t*(1-.7*n*n)+.24*Math.cos(e*2.6)*v(t*.4)},sr=(1-y(.05,.5,s))*(1-.92*y(0,.2,t)*(1-y(.55,.95,t))),ei=o*(1-y(.25,.8,t));if(sr>.004)for(let e=0;e<h;e++){let t=(e-3)*tn+nn,n=0;if(e===ne){let e=(dt%h+h)%h,t=e%1;n=e<6?1-(Math.floor(e)+y(.1,.5,t))/6:e<7?0:y(.2,.9,t)}ts(Math.cos(t)*oe*rn,0,0,e,e,sr*b(1,.86,o),Math.round(n*14)/14*(1-o),ei,0)}let ti=y(.02,.2,t);for(let e=0;e<re;e++)for(let n=1;n<=ie;n++){if(ti<.004)continue;let r=e===ae,i=r&&n===ie,a=i?1:r?1-y(.35,.8,s):1-y(.15,.75,s);if(a>.004){let o=n*y(.03*(ie-n),.72+.06*n,t),c=or(e,o),l=lo[e],u=l.step===n?ar:0,d=((k/9+e*.37-n*.045)%1+1)%1,f=d<.05?d/.05:1-y(.08,.46,d),p=u*y(.1,.55,l.f)*(1-y(.96,1.3,l.f))*.8,m=u*y(.93,1,l.f)*(1-y(1,1.5,l.f)),ee=Math.max(1-y(.16*n,.16*n+.5,t),f*(n/ie)**.8*(lt?.55:1)*(1-u),p),te=r?ee*(1-y(0,.35,s)):Math.max(ee,y(0,.4,s));ts(i?c+6*s:c,i?2:1,e,o,7+e*ie+n,ti*a,Math.round(te*16)/16,0,m)}}for(let e=0;e<re;e++){let{from:t,step:n,f:r}=lo[e];ar*r>.001&&r<1.06&&ts(b(Math.cos((t-3)*tn+nn)*oe*rn,or(e,n),r*r*(3-2*r))+2.2*r*(1-r)+.05,3,e,n,t,ar*y(0,.1,r)*(1-y(.97,1.06,r)),Math.min(1,r),0,0)}Q.sort((e,t)=>e.z-t.z);for(let e=0;e<Q.length;e++)so.set(Q[e].a,e*4),co.set(Q[e].b,e*4);let ni=H.card;C.useProgram(ni.p),C.blendFunc(C.ONE,C.ONE_MINUS_SRC_ALPHA),C.uniform4fv(ni.u.uA,so,0,Q.length*4),C.uniform4fv(ni.u.uB,co,0,Q.length*4);let q=3.4,ai=-te*q/ue,oi=-m*q/_,si=2*q/ue*1.03,ea=2*q/_*1.03,ta=[0,1,2].map(e=>x[e]+S[e]*q+w[e]*ai+it[e]*oi);C.uniform4fv(ni.u.uW,[...ta,on,...w.map(e=>e*si),0,...it.map(e=>e*ea),0]),Z(1,C.TEXTURE_2D,W?.t??lr),C.uniform1f(ni.u.uHeroOn,+!!ln),C.drawArraysInstanced(C.TRIANGLE_STRIP,0,34,Q.length),C.depthMask(!1),u?C.blendFunc(C.ZERO,C.SRC_COLOR):C.blendFunc(C.ONE,C.ONE);let na=H.line;C.useProgram(na.p);let J=2;es[0]=0,es[1]=1;let ia=K[23];if(K[21]>.25&&ia<1)for(let e=2;e<5;e++)es[J++]=e;if(t>.02&&K[22]>.5&&ia<1)for(let e=0;e<re;e++)(e===ae||ia<.6)&&(es[J++]=5+e);let oa=J;if(t>.02&&ar>.5)for(let e=0;e<re;e++){let t=uo[e*4+3];t>0&&t<Math.fround(1.45)&&(es[J++]=10+e)}if(J>oa&&C.uniform4fv(na.u.uMem,uo),C.uniform1iv(na.u.uLines,es,0,J),C.drawArraysInstanced(C.TRIANGLE_STRIP,0,162,J),z){let e=H.tok;C.useProgram(e.p),C.drawArrays(C.POINTS,0,r)}if(C.disable(C.BLEND),C.disable(C.DEPTH_TEST),ir&&C.disable(C.SCISSOR_TEST),C.invalidateFramebuffer(C.FRAMEBUFFER,[C.DEPTH_ATTACHMENT]),!u){let e=U,{u:t}=H.down;G.forEach((n,r)=>{ao(H.down,n),Z(0,C.TEXTURE_2D,e.t),C.uniform4f(t.uP,.5/n.w,.5/n.h,r?0:b(.5,.78,s),b(1.25,1.6,s)),C.drawArrays(C.TRIANGLES,0,3),e=n}),C.enable(C.BLEND),C.blendFunc(C.ONE,C.ONE);for(let t=G.length-2;t>=0;t--){let n=G[t];ao(H.up,n),Z(0,C.TEXTURE_2D,e.t),C.uniform4f(H.up.u.uP,.5/e.w,.5/e.h,.82,0),C.drawArrays(C.TRIANGLES,0,3),e=n}C.disable(C.BLEND)}let la=H.final;ao(la,null),Z(0,C.TEXTURE_2D,U.t),u||Z(1,C.TEXTURE_2D,(G[0]??U).t),C.uniform4f(la.u.uCore,F[0],F[1],an*g*2/j*.5,L),C.uniform4f(la.u.uQuiet,sa[0],sa[1],sa[2],sa[3]);let eo=n.quiet??.72;C.uniform4f(la.u.uEdge,sa[0]<-1?0:er?Math.max(eo,u?.93:.88):eo,X?.1:.26,0,X?2:c),C.uniform4f(la.u.uSide,nr,tr+b(X?.02:.015,X?.24:.27,s),+!er,0),C.drawArrays(C.TRIANGLES,0,3)},is=e=>{if(P=0,x||C.isContextLost())return;if(!N){if(!I&&!L)return;t(S,e)?as():P=requestAnimationFrame(is);return}let n=V.length>0;if(n&&!ar()){P=requestAnimationFrame(is);return}let r=t(S,e);if(n){if(!r){P=requestAnimationFrame(is);return}try{or()}catch(e){console.warn(`「想像」的著色器編不過`,e),N=!1,i(`gone`);return}rn=e}let a=e-rn;rn=e;let o=Math.min(.05,Math.max(0,a/1e3)),s=performance.now();k+=o,O+=(D-O)*(1-Math.exp(-o*7)),Math.abs(D-O)<4e-4&&(O=D),R.x+=(R.gx-R.x)*(1-Math.exp(-o*4)),R.y+=(R.gy-R.y)*(1-Math.exp(-o*4));let c=y(.74,1,O);en=c>.001?en+o*1.15*c:0,L&&oa();let l=y(.36,.7,O);if(ns(l),r&&rs(l),ln=b(ln,performance.now()-s,.08),r&&_!==`ready`&&(i(`ready`),S.style.opacity=`1`,nr=e,un=B=dn=er=0),r){if(on!==void 0&&e>on){let t=Math.min(e-on,250);z=z?b(z,t,.06):t,cn=1e3/z}on=e}if(!ut&&a>0&&e-nr>500&&(un+=a,B++,a>21&&dn++,a>60&&er++),B>=45||B>=5&&un>1500){let t=dn>B/4,n=er>B/2;if(tr=n?tr+1:0,un=B=dn=er=0,t&&T<4)T=Math.min(4,T+(n?2:1)),nr=e,I=!0;else if(tr>2){N=!1,i(`gone`);return}}N&&!P&&(P=requestAnimationFrame(is))},as=()=>{if(!C.isContextLost())try{for(V.length&&or(),L&&oa(),lt&&(O=D);F<g;)to(F++);let e=y(.36,.7,O);ns(e),rs(e),S.style.opacity=`1`}catch(e){console.warn(`「想像」畫不出來`,e),i(`gone`)}},$=()=>{let e=nn&&!x&&!document.hidden&&_!==`gone`&&!C.isContextLost(),t=e&&tn&&!lt;t&&!N&&(nr=rn=performance.now(),on=void 0,un=B=dn=er=tr=0),N=t,t||e&&!V.length&&(I||L)?P||=requestAnimationFrame(is):P&&=(cancelAnimationFrame(P),0)},os=new AbortController,ss={signal:os.signal,passive:!0},cs=new ResizeObserver(()=>{I=!0,$()});cs.observe(e),n.text&&cs.observe(n.text);let ls=new MutationObserver(()=>{L=!0,$()});for(let t of new Set([document.documentElement,e,e.closest(`[data-theme]`)]))t&&ls.observe(t,{attributes:!0,attributeFilter:[`data-theme`,`class`]});let us=new IntersectionObserver(([e])=>{nn=!!e?.isIntersecting,$()});us.observe(e),document.addEventListener(`visibilitychange`,$,ss),n.interactive!==!1&&addEventListener(`pointermove`,t=>{let n=e.getBoundingClientRect();t.clientY>n.bottom||(R.gx=v((t.clientX-n.left)/n.width*2-1,-1,1),R.gy=v((t.clientY-n.top)/n.height*2-1,-1,1))},ss),S.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),N=!1,cancelAnimationFrame(P),P=0,window.clearTimeout(sn)},{signal:os.signal});let ds=()=>{if(ia(),ir(),_=`loading`,it){queueMicrotask(()=>i(`gone`));return}if(!lt&&tn){$();return}let e=()=>{x||C.isContextLost()||(ar()?(as(),_!==`gone`&&i(lt?`still`:`ready`)):sn=window.setTimeout(e,30))};e()};return S.addEventListener(`webglcontextrestored`,ds,ss),ds(),{dispose(){x||(x=!0,N=!1,cancelAnimationFrame(P),window.clearTimeout(sn),os.abort(),cs.disconnect(),ls.disconnect(),us.disconnect(),J(U),J(W),G.forEach(J),C.getExtension(`WEBGL_lose_context`)?.loseContext(),S.remove())},pause(){tn=!1,$()},resume(){tn=!0,$()},setProgress(e){D=v(e),lt&&_===`still`&&O!==D&&(O=D,as())},setFocus(e){E=e,I=!0,$()},setTheme(e){dt=e,L=!0,$()},renderAt(e,t){tn=!1,$(),k=e,D=O=v(t),en=3*y(.74,1,O),F=0,I=!0,as()},stats:()=>({fps:cn,frameMs:z,cpuMs:ln,tier:T,tokens:nt[T][2],dpr:M,width:A,height:j,progress:O,state:_})}}function C(t,n={}){let r=()=>{},i=new Promise(e=>{r=e}),a=S(t,{text:e(t),...n,onState:e=>{if(e!==`gone`)return r(!0);r(!1),t.dispatchEvent(new Event(`fx:gone`))}});return{dispose:()=>a.dispose(),pause:()=>a.pause(),resume:()=>a.resume(),setProgress:e=>a.setProgress(e),ready:i,stats:()=>({...a.stats()})}}export{C as mount};