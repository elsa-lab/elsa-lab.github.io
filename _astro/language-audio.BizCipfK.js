import{n as e}from"./FxSlot.astro_astro_type_script_index_0_lang.svM0xyfB.js";var t=`#version 300 es
precision highp float;
precision highp int;
`,n=`
float h1(float n){return fract(sin(n*127.1+3.7)*43758.5453);}
float vn(float x){float i=floor(x),f=x-i;f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
float env(float s){return smoothstep(.2,.8,mix(.5+.5*sin(s*3.4+1.2*sin(s*.83)),vn(s*2.1),.45))*mix(.45,1.,vn(s*.53+9.));}
float osc(float s){return sin(s*27.)*.58+sin(s*43.3+1.)*.28+sin(s*66.7+2.)*.14;}
float spec(float s,float f,float e){
  float f0=.075+.03*vn(s*.7+3.)+.008*sin(s*1.9);
  float h=.5+.5*cos(6.28318*f/f0);
  vec3 F=vec3(.1+.13*vn(s*1.2+20.),.34+.2*vn(s+40.),.67+.14*vn(s*.8+60.));
  vec3 g=(f-F)/vec3(.08,.075,.08);
  vec3 b=exp(-g*g);
  float air=smoothstep(.6,.95,vn(s*2.7+80.))*smoothstep(.4,.95,f)*(.3+.7*vn(s*9.+f*31.));
  return e*(dot(b,vec3(1.,.84,.62))*(.38+.62*h)+.05*h)+air*.36;
}`,r=`
uniform mat4 uVP;
uniform vec4 uView; // 寬、高（像素）、一單位在 w=1 時幾個像素、最細幾個像素
uniform vec2 uLens; // 對焦距離、散景強度
void capsule(vec3 a,vec3 b,float width,float halo,vec2 q,out vec4 pos,out vec4 px,out float dim){
  vec4 A=uVP*vec4(a,1.),B=uVP*vec4(b,1.);
  float w=.5*(A.w+B.w);
  if(min(A.w,B.w)<.35){pos=vec4(2.,2.,2.,1.);px=vec4(0.);dim=0.;return;}
  vec2 pa=A.xy/A.w*uView.xy*.5,pb=B.xy/B.w*uView.xy*.5,d=pb-pa;
  float len=length(d);d=len>.01?d/len:vec2(0.,1.);
  float want=width*uView.z/w,coc=uLens.y*uView.z*abs(1./w-1./uLens.x);
  float hw=max(want,uView.w)+coc;
  dim=want/hw*exp(-max(0.,w-uLens.x-2.)*.055);
  float pad=hw*1.15+1.5+halo*hw;
  vec2 at=(q.y<.5?pa-d*pad:pb+d*pad)+vec2(-d.y,d.x)*q.x*pad;
  px=vec4(q.y<.5?-pad:len+pad,q.x*pad,len,hw);
  vec4 C=q.y<.5?A:B;
  pos=vec4(at/uView.xy*2.,C.z/C.w,1.);
}`,i=`${t}${n}${r}
uniform vec4 uGrid; // 欄、列、每片幾欄、每片幾列
uniform vec4 uPh;   // 攤開、切開、時間、鏡面高度（不是倒影時給 99）
uniform vec4 uBox;  // 寬、深、地面高度、最高
uniform vec4 uTok[64]; // 每一片的中心與縮放
uniform vec4 uRot[64]; // 轉向（四元數的 xyz），第四個是「飛走多少」
uniform vec3 uHue,uHue2,uHue3;
uniform vec3 uPoke; // 指標在哪一欄、多強
uniform vec3 uEye;
out vec4 vPx;out vec4 vCol;out vec3 vTip;
vec3 turn(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void main(){
  vec2 q=vec2(float(gl_VertexID&1)*2.-1.,float(gl_VertexID>>1));
  float id=float(gl_InstanceID),i=mod(id,uGrid.x),j=floor(id/uGrid.x);
  float u=(i+.5)/uGrid.x,f=(j+.5)/uGrid.y,x=(u-.5)*uBox.x,s=uPh.z*.3-x*.36+40.;
  float a=clamp(uPh.x*1.8-(1.-u)*.8,0.,1.);a=a*a*(3.-2.*a);
  bool split=uPh.x>=1.;vec2 cell;int k;
  if(split){
    cell=floor(vec2(i,j)/uGrid.zw);k=int(cell.x+cell.y*floor(uGrid.x/uGrid.z)+.5);
    if(smoothstep(.3,.85,uRot[k].w)==1.){gl_Position=vec4(2.,2.,2.,1.);return;}
  }
  float near=exp(-pow((x-uPoke.x)*.8,2.))*uPoke.z,r1=h1(i*1.31+j*17.7),r2=h1(i*3.1+7.);
  float e=env(s),amp=.022+e*(.3+.7*mix(r2,abs(osc(s)),.45))*(1.+near*.7);
  float S=a>0.?spec(s,f,e)*(1.+near*.5):0.;
  // 圍成一圈（a=0）攤開成一片（a=1）
  float th=((f*2.-1.)*3.14159+mod(i,2.)*3.14159/uGrid.y)*(1.-a),half_=mix(.05,uBox.y*.5,a),rho=half_/max(3.14159*(1.-a),.002);
  vec2 n=vec2(cos(th),-sin(th));
  float K=1.-exp(-S*1.15),L0=amp*1.6*(.95+.05*r1),L1=uBox.w*K*sqrt(K)*1.15+.012;
  vec3 o=vec3(x,mix(0.,uBox.z,a)-rho*(1.-n.x),mix(rho*n.y,uBox.y*(.42-f),step(.999,a))-uBox.y*.08*a*step(a,.999)),up=vec3(0.,n);
  float len=mix(L0,L1,a),go=0.;
  if(split){ // 切成一片一片之後，跟著自己那一片走
    vec2 c=(cell+.5)*uGrid.zw/uGrid.xy;
    vec4 T=uTok[k],R=uRot[k];go=R.w;R.w=sqrt(max(0.,1.-dot(R.xyz,R.xyz)));
    vec3 l=vec3(u-c.x,0.,-(f-c.y))*vec3(uBox.x,0.,uBox.y)*(1.-.16*uPh.y)*T.w;
    o=T.xyz+turn(R,l);up=turn(R,vec3(0.,1.,0.));len*=(1.-smoothstep(0.,.6,go))*T.w;
  }
  vec3 A=o,B=o+up*len;
  float fade=1.;
  if(uPh.w<90.){A.y=2.*uPh.w-A.y;B.y=2.*uPh.w-B.y;fade=exp((min(A.y,B.y)-uPh.w)*.75)*step(A.y,uPh.w+.05);}
  float dim;capsule(A,B,mix(.0098,.0145,a),1.1,q,gl_Position,vPx,dim);
  float face=mix(.3+.95*smoothstep(-.75,.8,dot(up,normalize(uEye-o))),1.,a); // 朝著鏡頭的那一面亮，背面暗
  float ends=smoothstep(0.,.1,u)*smoothstep(1.,.93,u),tw=.72+.28*sin(uPh.z*(1.+r1)+r1*40.);
  float loud=smoothstep(.1,.9,amp);
  vec3 c0=mix(uHue2,uHue,smoothstep(.05,.5,amp)),c1=mix(mix(uHue3,uHue2,smoothstep(.03,.2,S)),uHue,smoothstep(.16,.5,S));
  vCol=vec4(mix(c0,c1,a),mix(.25+.75*loud,smoothstep(.4,.95,K),a));
  float I=mix((.34+.86*loud)*tw*face,.06+1.5*K,a)*ends*dim*(1.-smoothstep(.3,.85,go))*fade;
  vTip=vec3(I,a,0.);
  if(I<.004)gl_Position=vec4(2.,2.,2.,1.);
}`,a=`${t}
uniform vec3 uCore;uniform float uGain;
in vec4 vPx;in vec4 vCol;in vec3 vTip;out vec4 o;
void main(){
  float l=vPx.x,L=vPx.z,h=vPx.w,d=length(vec2(max(0.,max(-l,l-L)),vPx.y));
  float core=smoothstep(h+.8,h-.8,d),halo=exp(-d*d/(h*h*2.2))*.22,v=clamp(l/max(L,1.),0.,1.),a=min(vTip.y,1.);
  if(vTip.y>1.5){o=vec4(vCol.rgb*(core*.8+halo)*vTip.x*uGain,0.);return;} // 灰塵
  // 波形：針身很淡，尖端一顆亮點；頻譜：越往上越亮
  float thin=mix(smoothstep(h*.4+.7,h*.4-.7,d),core,a),run=mix(.13+.1*v,.08+.92*v*v,a),tip=exp(-pow((l-L)/(h*mix(1.05,1.5,a)+mix(.4,1.,a)),2.));
  vec3 c=vCol.rgb*(thin+halo*a)*run+mix(vCol.rgb,uCore,mix(.2+.3*vCol.a,.6,a))*(core+halo*(1.-a)*2.2)*tip*mix(1.7,.75*(.35+vCol.a),a)+uCore*core*vCol.a*.35*run*a;
  o=vec4(c*vTip.x*uGain,0.);
}`,o=`${t}${n}
uniform mat4 uVP;uniform vec4 uView;uniform vec2 uLens;uniform float uSeg,uPlane,uT;
uniform vec4 uCage; // 分流從哪裡開始、到哪裡結束、多寬、轉多少
layout(location=0)in vec4 aA;layout(location=1)in vec4 aB;layout(location=2)in vec4 aC;layout(location=3)in vec4 aD;
out vec4 vA;out vec4 vB;out vec3 vHue;
vec3 at(float u){
  int k=int(aC.w+.5);
  if(k==0){float t=u*3.14159265;return mix(aA.xyz,aB.xyz,.5-.5*cos(t))+vec3(0.,aC.yz)*pow(max(sin(t),0.),.82);}
  if(k==1||k==4){
    float x=mix(aA.z,aA.w,u),c=clamp((x-uCage.x)/(uCage.y-uCage.x),0.,1.),b=sin(c*3.14159265);b*=b;
    float th=aA.x+uCage.w,r=uCage.z*b*aA.y+aB.x*(1.-b);
    return vec3(x,cos(th)*r,sin(th)*r);
  }
  if(k==2){float t=u*6.2831853;vec2 c=vec2(cos(t),sin(t)),s=sign(c)*pow(abs(c),vec2(.42));return aA.xyz+vec3(0.,s.y,s.x)*aA.w;}
  if(k==5){float x=mix(aA.x,aA.y,u),s=uT*.3-x*.36+40.+aB.x;return vec3(x,env(s)*osc(s)*aA.z,aB.y);}
  return mix(aA.xyz,aB.xyz,u);
}
void main(){
  float u=float(gl_VertexID>>1)/uSeg,side=float(gl_VertexID&1)*2.-1.,e=.5/uSeg,fade=1.;
  vec3 p=at(u),a=at(u-e),b=at(u+e);
  float along=smoothstep(-7.4,-5.6,p.x)*smoothstep(7.4,6.2,p.x);
  if(uPlane<90.){p.y=2.*uPlane-p.y;a.y=2.*uPlane-a.y;b.y=2.*uPlane-b.y;fade=exp((p.y-uPlane)*.9)*step(p.y,uPlane+.02);}
  vec4 P=uVP*vec4(p,1.),A=uVP*vec4(a,1.),B=uVP*vec4(b,1.);
  if(min(P.w,min(A.w,B.w))<.3){gl_Position=vec4(2.,2.,2.,1.);vA=vec4(0.);vB=vec4(0.);vHue=vec3(0.);return;}
  vec2 d=B.xy/B.w-A.xy/A.w;d*=uView.xy;float n=length(d);d=n>1e-4?d/n:vec2(1.,0.);
  float want=aD.w*uView.z/P.w,coc=uLens.y*uView.z*abs(1./P.w-1./uLens.x),hw=max(want,uView.w*.8)+coc,pad=hw*3.2+1.5;
  gl_Position=vec4(P.xy/P.w+vec2(-d.y,d.x)*side*pad/uView.xy*2.,P.z/P.w,1.);
  vA=vec4(u,side*pad,hw,want/hw*exp(-max(0.,P.w-uLens.x-2.)*.055)*fade*aC.x*(aC.w>4.5?along:1.));vB=vec4(aB.w,aC.w,aA.w,0.);vHue=aD.rgb;
}`,s=`${t}
uniform vec3 uCore;uniform float uGain,uT;
in vec4 vA;in vec4 vB;in vec3 vHue;out vec4 o;
void main(){
  float u=vA.x,d=abs(vA.y),h=vA.z,I=1.,hot=0.;
  float core=smoothstep(h+.8,h-.8,d),halo=exp(-d*d/(h*h*3.))*.35;
  int k=int(vB.y+.5);
  if(k==0){ // 平常淡淡的；輪到那個 token 的時候整條亮，一顆光走過去
    float z=vB.x-u,t=z>0.?exp(-z*3.4):exp(z*42.);
    I=(.19+vB.z*(.55+2.1*t))*smoothstep(0.,.02,u)*smoothstep(1.,.98,u);hot=vB.z*t*1.3;
  }else if(k==1){
    float z=fract(u*2.2-uT*.13+vB.x*7.31),t=pow(z,10.)*smoothstep(1.,.985,z);
    I=(.13+.8*t)*smoothstep(0.,.12,u)*smoothstep(1.,.88,u);hot=t*.7;
  }else if(k==2){hot=vB.x;}
  else if(k==3){float z=fract(u*1.5-uT*.08+vB.x),t=pow(z,8.)*smoothstep(1.,.97,z);I=(.16+.9*t)*smoothstep(0.,.1,u)*smoothstep(1.,.88,u);hot=t*.6;}
  else if(k==4){I=u*u*u;hot=u*u*u*.8;}
  else hot=1.5;
  o=vec4((vHue*(core+halo)+mix(vHue,uCore,.75)*core*hot)*I*vA.w*uGain,0.);
}`,c=`${t}
uniform mat4 uVP;uniform float uPlane;
layout(location=0)in vec3 aS;layout(location=1)in vec3 aN;
layout(location=2)in vec4 iPos; // 中心、不透明
layout(location=3)in vec4 iHalf; // 半寬、半高、半厚、種類
layout(location=4)in vec4 iRot;
layout(location=5)in vec4 iHue; // 顏色、亮度
layout(location=6)in vec4 iTag; // 種子、（影像）第幾格 x、y、輸出的程度
out vec3 vL;out vec3 vN;out vec3 vW;flat out vec4 fHalf;flat out vec4 fHue;flat out vec4 fTag;out float fA;
vec3 turn(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void main(){
  vec3 h=iHalf.xyz;float r=min(.3*min(h.x,h.y),h.z*.98);
  vec3 p=aS*(h-r)+aN*r;
  vL=p;vN=turn(iRot,aN);vW=iPos.xyz+turn(iRot,p);fA=iPos.w;
  if(uPlane<90.){fA*=step(uPlane,iPos.y);vW.y=2.*uPlane-vW.y;vN.y=-vN.y;fA*=exp((vW.y-uPlane)*1.1);}
  fHalf=iHalf;fHue=iHue;fTag=iTag;
  gl_Position=uVP*vec4(vW,1.);
}`,l=`${t}${n}
uniform vec3 uEye,uCore,uPicA,uPicB,uPicC,uGlass;uniform float uGain,uT,uInk;
in vec3 vL;in vec3 vN;in vec3 vW;flat in vec4 fHalf;flat in vec4 fHue;flat in vec4 fTag;in float fA;out vec4 o;
float box(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
vec3 pic(vec2 u){ // 抽象的一張風景：天色、一顆太陽、兩道山
  vec2 v=vec2(u.x*2.,u.y);
  float s=length(v-vec2(1.36,.66)),a=.3+.27*exp(-pow((v.x-.66)*1.75,2.))+.035*sin(v.x*6.),b=.13+.2*exp(-pow((v.x-1.62)*1.5,2.))+.025*sin(v.x*8.+1.);
  vec3 c=mix(uPicB*.62,uPicA*.2,smoothstep(.25,.95,u.y))+uPicC*(smoothstep(.17,.16,s)*1.25+.4*exp(-s*s*10.));
  c=mix(c,uPicA*(.16+1.05*pow(smoothstep(a-.42,a,u.y),2.)),smoothstep(a+.008,a-.008,u.y));
  return mix(c,uPicA*.07+uPicB*1.05*pow(smoothstep(b-.24,b,u.y),2.),smoothstep(b+.008,b-.008,u.y));
}
void main(){
  if(fA<.004)discard;
  vec3 N=normalize(vN),V=normalize(uEye-vW);
  vec2 h=fHalf.xy,p=vL.xy;float m=min(h.x,h.y),aa=(fwidth(p.x)+fwidth(p.y))/m;
  float front=smoothstep(.6,.96,abs(vL.z)/fHalf.z),d=min(box(p,h,.3*m)/m,0.); // 多重取樣時邊上的座標會跑到方塊外面，不夾住邊框會爆成一顆亮點
  float rim=exp(d*9.)*front,line=smoothstep(.03+aa,.03-aa*.3,abs(d+.075))*front,edge=1.-front;
  vec2 u=p/h;
  float kind=fHalf.w,k=0.,out_=fTag.w;vec3 c=vec3(0.);
  if(kind<.5){ // 聲音：一小片頻譜
    vec2 g=(u*.5+.5)*7.-.5,q=floor(g),f=g-q-.5;
    if(q.x>=0.&&q.y>=0.&&q.x<6.&&q.y<6.){float s=fTag.x*3.7+q.x*.045,S=spec(s,fTag.y+q.y*.035,env(s));k=smoothstep(.42+aa*2.,.34-aa*2.,length(f))*(.07+1.7*S);}
    c=(fHue.rgb*k+uCore*k*k*.16)*front;
  }else if(kind<1.5){ // 文字：長短不一的橫線，不是字
    float w1=.22+.44*h1(fTag.x),w2=.05+.5*h1(fTag.x+5.);
    k=smoothstep(aa,-aa,min(box(u-vec2(-.6+w1,.24),vec2(w1,.1),.1),box(u-vec2(-.6+w2,-.24),vec2(w2,.1),.1)));
    c=mix(fHue.rgb,uCore,.4)*k*1.25*front;
  }else if(kind<2.5){ // 影像：一張畫的其中一格（gx、gy 是第幾格，種子帶一格有多大）
    vec2 q=(fTag.yz+(u*.5+.5)*fTag.x)/vec2(8.,4.);
    c=pic(q)*smoothstep(-.1,-.17,d)*front*1.15;
  }
  float lamp=exp(-dot(u,u)*1.7)*smoothstep(-.1,-.4,d)*front; // 變成輸出之後：每一塊都是同一種燈
  c=mix(c,fHue.rgb*(.1*front+1.35*lamp)+uCore*lamp*lamp*.3,out_);
  float fres=pow(1.-max(dot(N,V),0.),3.);
  vec3 R=reflect(-V,N);
  float key=pow(max(dot(R,normalize(vec3(.35,.8,.45))),0.),30.),soft=pow(max(dot(R,normalize(vec3(-.6,.5,.3))),0.),5.);
  float g=fHue.w;
  vec3 col=c*g+fHue.rgb*(rim*.42+line*.85+edge*.7)*(.3+.9*g)+uCore*line*.2*g+fHue.rgb*fres*.32+mix(fHue.rgb,uCore,.5)*(key*.8+soft*.05);
  col+=uGlass*(.5+.5*N.y+.4*(u.y*.5+.5)*front);
  o=vec4(col*uGain*fA,fA*mix(.88,.97,uInk));
}`,u=`${t}${r}
uniform vec4 uAir; // 時間、中心 x、範圍、強度
uniform vec3 uHue,uHue2;
out vec4 vPx;out vec4 vCol;out vec3 vTip;
float r(float n){return fract(sin(n*78.233)*43758.5453);}
void main(){
  vec2 q=vec2(float(gl_VertexID&1)*2.-1.,float(gl_VertexID>>1));
  float id=float(gl_InstanceID)+1.,a=r(id),b=r(id+.31),c=r(id+.67),e=r(id+.93);
  float x=(fract(a+uAir.x*(.003+.006*b)-uAir.y/uAir.z)-.5)*uAir.z;
  vec3 p=vec3(uAir.y+x,-1.3+4.4*b+.2*sin(uAir.x*.24+c*20.),mix(4.5,-6.,c));
  float dim;capsule(p,p+vec3(.001,0.,0.),.0045+.009*e*e*e,.9,q,gl_Position,vPx,dim);
  float tw=.25+.75*pow(.5+.5*sin(uAir.x*(.3+.7*a)+c*40.),2.);
  vCol=vec4(mix(uHue,uHue2,step(.55,e)),0.);
  vTip=vec3(uAir.w*tw*dim*min(1.,dim*2.2)*smoothstep(.5,.38,abs(x)/uAir.z)*(.4+.6*e),2.,0.);
}`,d=`${t}
out vec2 uv;void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));uv=p;gl_Position=vec4(p*2.-1.,0.,1.);}`,f=`${t}
uniform sampler2D uTex;uniform vec2 uPx;uniform float uCut;in vec2 uv;out vec4 o;
void main(){vec2 h=uPx*.5;vec3 c=texture(uTex,uv).rgb*4.;
c+=texture(uTex,uv-h).rgb+texture(uTex,uv+h).rgb+texture(uTex,uv+vec2(h.x,-h.y)).rgb+texture(uTex,uv-vec2(h.x,-h.y)).rgb;
c*=.125;c=min(c,vec3(20.));float l=max(c.r,max(c.g,c.b));c*=uCut>0.?smoothstep(0.,uCut,l):1.;o=vec4(c,1.);}`,p=`${t}
uniform sampler2D uTex;uniform vec2 uPx;uniform float uAmt;in vec2 uv;out vec4 o;
void main(){vec2 h=uPx;vec3 c=texture(uTex,uv+vec2(-h.x*2.,0.)).rgb+texture(uTex,uv+vec2(h.x*2.,0.)).rgb+texture(uTex,uv+vec2(0.,h.y*2.)).rgb+texture(uTex,uv-vec2(0.,h.y*2.)).rgb;
c+=2.*(texture(uTex,uv+vec2(-h.x,h.y)).rgb+texture(uTex,uv+h).rgb+texture(uTex,uv+vec2(h.x,-h.y)).rgb+texture(uTex,uv-h).rgb);
o=vec4(c/12.*uAmt,0.);}`,m=`${t}
uniform sampler2D uTex,uGlow;uniform vec3 uBg,uSky,uSky2;uniform vec4 uAvoid;uniform vec4 uMood; // 光暈、深0淺1、字那一側收多少、曝光
uniform vec2 uHalo;uniform vec2 uFull;uniform float uSeed,uSide; // uSide：1 主體在右、-1 在左、0 不分邊
in vec2 uv;out vec4 o;
vec3 enc(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));}
float n(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){
  vec3 s=texture(uTex,uv).rgb+texture(uGlow,uv).rgb*uMood.x;
  // 字的位置：量得到就照字的外框，量不到就整個那一側
  vec2 lo=uAvoid.xy,hi=uAvoid.zw,e=max(lo-uv,uv-hi)*uFull/min(uFull.x,uFull.y);
  float keep=mix(1.,mix(uMood.z,1.,smoothstep(.015,.26,length(max(e,0.)))),step(lo.x,hi.x));
  if(uSide!=0.)keep=min(keep,mix(.05,1.,smoothstep(.27,.6,uSide>0.?uv.x:1.-uv.x))); // 放字的那半邊收乾淨
  float ends=smoothstep(0.,.14,uv.y)*smoothstep(1.,.88,uv.y);
  s*=keep*mix(.2,1.,ends)*uMood.w;
  s/=1.+max(s.r,max(s.g,s.b))*pow(1.-keep,4.)*4.; // 字的正後面：只壓最亮的那幾條線，暗的不動
  vec2 g=(uv-uHalo)*vec2(uFull.x/uFull.y,1.);
  float halo=exp(-dot(g,g)*3.2)*ends*mix(.4,1.,keep);
  vec3 c;
  if(uMood.y<.5){ // 亮度壓下來的時候留住顏色，只有最亮的地方才燒成白
    s=max(mix(vec3(dot(s,vec3(.2126,.7152,.0722))),s,1.32),0.);
    float m=max(s.r,max(s.g,s.b))+1e-5,t=1.-exp(-m*1.3);
    s=mix(s/m*t,vec3(t),smoothstep(1.6,11.,m)*.85);
    c=uBg+uSky*halo*.26+uSky2*exp(-dot(g,g)*12.)*.02*ends;c+=s*(1.-c);
  }else{ // 墨疊再多也不會變成黑的，還是那個顏色
    float m=max(s.r,max(s.g,s.b))+1e-5;
    c=mix(uBg,uSky,pow(halo,.8)*.45)*exp(-s/m*4.6*(1.-exp(-m/3.4)));
  }
  c=enc(c);
  o=vec4(c+(n(gl_FragCoord.xy+uSeed)-.5)/255.,1.);
}`,h=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),g=(e,t,n)=>e+(t-e)*n,_=(e,t,n)=>{let r=h((n-e)/(t-e));return r*r*(3-2*r)},v=e=>{let t=Math.sin(e*91.7+13.1)*43758.5453;return t-Math.floor(t)},y=(e,t)=>[e[3]*t[0]+e[0]*t[3]+e[1]*t[2]-e[2]*t[1],e[3]*t[1]-e[0]*t[2]+e[1]*t[3]+e[2]*t[0],e[3]*t[2]+e[0]*t[1]-e[1]*t[0]+e[2]*t[3],e[3]*t[3]-e[0]*t[0]-e[1]*t[1]-e[2]*t[2]],b=(e,t,n,r)=>{let i=Math.sin(r/2);return[e*i,t*i,n*i,Math.cos(r/2)]},ee=(e,t,n)=>{let r=e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]<0?-1:1,i=[0,1,2,3].map(i=>e[i]*(1-n)+t[i]*r*n),a=(i[3]<0?-1:1)/Math.hypot(...i);return i.map(e=>e*a)},x=15,te=4.8,S=-1.35,ne=2.7,C=16,re=4,w=128,ie=.46,T=.17,E=ie*16,ae=19.32,oe=w*ie,D={from:5.4,to:12,wide:2.25},O=8,se=[0,0,0,1,1,2,2,0,0,0,0,1,1,2,2,0],ce=[[0,8.4,1.5,7.4,.6,-.05,-.4,32,.32],[.2,5.6,3.9,9.4,.4,-.5,-.8,33,.3],[.31,4.6,3.7,9.6,.4,-.1,-1.2,34,.3],[.5,9.4,2.1,5.8,.9,.5,0,35,.32],[.7,16.8,3.3,7.8,8.3,0,0,40,.3],[.78,18.8,2.9,6.8,8.8,0,0,38.5,.36],[.86,20.6,2.5,5.8,9.2,0,0,36,.42],[1,24,2.9,3.4,8.7,.05,0,30,.39]],le=[[0,9.4,2.6,7.6,2.2,0,-.2,44],[.2,7.2,5.6,10.4,.6,-.4,-.8,47],[.31,5,5.4,12.2,.1,.1,-1.6,50],[.5,9.4,3.2,6.8,2.8,.4,0,46],[.7,16.2,3.9,9.2,8.9,0,0,57],[.84,20.6,4,5.4,9,0,0,49],[1,23.8,3.7,1.6,8.7,-.1,0,47]],ue=(e,t)=>{let n=0;for(;n<e.length-2&&t>e[n+1][0];)n++;let r=e[Math.max(0,n-1)],i=e[n],a=e[n+1],o=e[Math.min(e.length-1,n+2)],s=a[0]-i[0],c=h((t-i[0])/s),l=c*c,u=l*c;return i.map((t,d)=>{let f=n===0?0:(a[d]-r[d])/(a[0]-r[0])*s,p=n===e.length-2?0:(o[d]-t)/(o[0]-i[0])*s;return(2*u-3*l+1)*t+(u-2*l+c)*f+(-2*u+3*l)*a[d]+(u-l)*p})},k={audio:[`--topic-language`,`#7FDDB1`,`#1C6E4D`],text:[`--c-trail`,`#BFE0FF`,`#3E5F86`],image:[`--topic-generative`,`#D2AAF7`,`#75409D`],image2:[`--topic-robotics`,`#FF9077`,`#B23C27`],image3:[`--topic-drl`,`#F5BE68`,`#8C5806`],cool:[`--topic-cv`,`#5FD4E8`,`#0A6F88`],deep:[`--topic-hpc`,`#8FB4FF`,`#2F53A0`],core:[`--c-core`,`#FFFFFF`,`#0D1524`],bg:[`--c-bg`,`#05080F`,`#F1F4F8`],sky:[`--sky-horizon`,`#0D3355`,`#C9D8E8`],halo:[`--sky-halo`,`#3E86D8`,`#8FB2DC`]},de=[`--topic-language`,`--topic-cv`,`--topic-hpc`,`--topic-generative`,`--topic-eda`,`--topic-robotics`,`--topic-drl`,`--topic-sim2real`],A=[`#7FDDB1`,`#5FD4E8`,`#8FB4FF`,`#D2AAF7`,`#F79EC5`,`#FF9077`,`#F5BE68`,`#BDCF6E`],et=[`#1C6E4D`,`#0A6F88`,`#2F53A0`,`#75409D`,`#953466`,`#B23C27`,`#8C5806`,`#596517`];function tt(e){let t=[],n=[],r=[],i=[];for(let t=0;t<=e;t++)i.push([-Math.tan(Math.PI/4*(1-t/e)),-1]);for(let t=0;t<=e;t++)i.push([Math.tan(Math.PI/4*(t/e)),1]);for(let e=0;e<6;e++){let a=e>>1,o=e&1?-1:1,s=t.length/3;for(let[e,r]of i)for(let[s,c]of i){let i=[0,0,0],l=[0,0,0],u=(a+1)%3,d=(a+2)%3,f=Math.hypot(1,s,e);i[a]=o/f,i[u]=s/f,i[d]=e/f,l[a]=o,l[u]=c,l[d]=r,n.push(...i),t.push(...l)}let c=i.length;for(let e=0;e<c-1;e++)for(let t=0;t<c-1;t++){let n=s+e*c+t,i=n+1,a=n+c,l=a+1;r.push(...o>0?[n,i,l,n,l,a]:[n,l,i,n,a,l])}}return{S:new Float32Array(t),N:new Float32Array(n),I:new Uint16Array(r)}}function j(e,t={}){let{focus:n=`right`,avoid:r=null,onReady:j,onGone:M}=t,N=document.createElement(`canvas`);N.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block`,N.setAttribute(`aria-hidden`,`true`);let P=N.getContext(`webgl2`,{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!1}),nt=P?.getExtension(`WEBGL_debug_renderer_info`),rt=P?String(P.getParameter(nt?nt.UNMASKED_RENDERER_WEBGL:P.RENDERER)):``;if(!P||/swiftshader|llvmpipe|software|basic render/i.test(rt))return j?.(!1),M?.(P?`software`:`no-webgl2`),null;let F=matchMedia(`(pointer: coarse)`).matches||Math.min(screen.width,screen.height)<600,it=!!P.getExtension(`EXT_color_buffer_float`),at=it||!!P.getExtension(`EXT_color_buffer_half_float`);P.getExtension(`OES_texture_float_linear`);let ot=[],I=(e,t)=>{let n=P.createProgram();for(let[r,i]of[[P.VERTEX_SHADER,e],[P.FRAGMENT_SHADER,t]]){let e=P.createShader(r);if(P.shaderSource(e,i),P.compileShader(e),P.attachShader(n,e),!P.getShaderParameter(e,P.COMPILE_STATUS))throw Error(P.getShaderInfoLog(e)??`著色器編不過`);P.deleteShader(e)}if(P.linkProgram(n),!P.getProgramParameter(n,P.LINK_STATUS))throw Error(P.getProgramInfoLog(n)??`著色器連不起來`);ot.push(n);let r={};for(let e=0,t=P.getProgramParameter(n,P.ACTIVE_UNIFORMS);e<t;e++){let{name:t}=P.getActiveUniform(n,e);r[t.replace(/\[0\]$/,``)]=P.getUniformLocation(n,t)}return{p:n,u:r}},st,ct,lt,ut,dt,en,tn;try{st=I(i,a),ct=I(c,l),lt=I(o,s),ut=I(u,a),dt=I(d,f),en=I(d,p),tn=I(d,m)}catch(e){return console.warn(`language-audio：`,e),j?.(!1),M?.(`shader`),null}let nn=[],rn=[],an=(e,t=P.ARRAY_BUFFER,n=P.STATIC_DRAW)=>{let r=P.createBuffer();return nn.push(r),P.bindBuffer(t,r),P.bufferData(t,e,n),r},on=()=>{let e=P.createVertexArray();return rn.push(e),P.bindVertexArray(e),e},sn=on(),cn=tt(F?2:3),ln=new Float32Array(4800),un=new Float32Array(7360),dn=on();an(cn.S),P.enableVertexAttribArray(0),P.vertexAttribPointer(0,3,P.FLOAT,!1,0,0),an(cn.N),P.enableVertexAttribArray(1),P.vertexAttribPointer(1,3,P.FLOAT,!1,0,0);let er=an(ln.byteLength,P.ARRAY_BUFFER,P.DYNAMIC_DRAW);for(let e=0;e<5;e++)P.enableVertexAttribArray(2+e),P.vertexAttribPointer(2+e,4,P.FLOAT,!1,80,e*16),P.vertexAttribDivisor(2+e,1);an(cn.I,P.ELEMENT_ARRAY_BUFFER);let tr=on(),nr=an(un.byteLength,P.ARRAY_BUFFER,P.DYNAMIC_DRAW);for(let e=0;e<4;e++)P.enableVertexAttribArray(e),P.vertexAttribPointer(e,4,P.FLOAT,!1,64,e*16),P.vertexAttribDivisor(e,1);P.bindVertexArray(null);let L=!1,R={},rr=[];function ir(){let t=e.closest(`[data-theme]`)?.dataset.theme;L=t?t===`light`:matchMedia(`(prefers-color-scheme: light)`).matches;let n=document.createElement(`i`);n.style.cssText=`position:absolute;visibility:hidden`,e.append(n);let r=(e,t)=>{n.style.color=t,n.style.color=`var(${e}, ${t})`;let r=getComputedStyle(n).color,i=r.match(/-?[\d.]+/g).map(Number),a=r.startsWith(`rgb`)?255:1;return i.slice(0,3).map(e=>{let t=e/a;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4})};for(let[e,[t,n,i]]of Object.entries(k))R[e]=r(t,L?i:n);let i=R.bg,a=e=>L?e.map((e,t)=>-Math.log(h(e/i[t],.004,1))):e;for(let e of[`audio`,`text`,`image`,`image2`,`image3`,`cool`,`deep`,`core`])R[e]=a(R[e]);L&&(R.core=R.core.map((e,t)=>e*.35+R.audio[t]*.55)),de.forEach((e,t)=>{rr[t]=a(r(e,(L?et:A)[t]))}),n.remove()}let z=null,B=t.quality??+!!F,ar=1,V=0,H=0,U=[{dpr:2,px:25e5,ms:4,cols:240,rows:48},{dpr:1.5,px:17e5,ms:4,cols:192,rows:40},{dpr:1.25,px:11e5,ms:2,cols:128,rows:32},{dpr:1,px:6e5,ms:0,cols:96,rows:24}],or=(e,t,n)=>{let r=P.createTexture(),i=P.createFramebuffer();P.bindTexture(P.TEXTURE_2D,r),P.texStorage2D(P.TEXTURE_2D,1,n,e,t);for(let[e,t]of[[P.TEXTURE_MIN_FILTER,P.LINEAR],[P.TEXTURE_MAG_FILTER,P.LINEAR],[P.TEXTURE_WRAP_S,P.CLAMP_TO_EDGE],[P.TEXTURE_WRAP_T,P.CLAMP_TO_EDGE]])P.texParameteri(P.TEXTURE_2D,e,t);return P.bindFramebuffer(P.FRAMEBUFFER,i),P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r,0),{fbo:i,tex:r,w:e,h:t}},sr=()=>{if(z){for(let e of[z.scene,...z.chain,...z.floor])P.deleteTexture(e.tex),P.deleteFramebuffer(e.fbo);P.deleteFramebuffer(z.ms),P.deleteRenderbuffer(z.color),P.deleteRenderbuffer(z.depth),P.deleteRenderbuffer(z.floorDepth),z=null}},cr=t=>{let n=U[t];return Math.min(devicePixelRatio||1,F?Math.min(1.5,n.dpr):n.dpr,Math.sqrt(n.px/(e.clientWidth*e.clientHeight||1)))},lr=e=>cr(e)**2*(4+U[e].ms);function ur(){let t=e.clientWidth,n=e.clientHeight,r=U[B];if(!t||!n)return!1;ar=cr(B);let i=Math.max(2,Math.round(t*ar)),a=Math.max(2,Math.round(n*ar));if(z&&i===V&&a===H)return!0;V=N.width=i,H=N.height=a,sr();let o=it?P.R11F_G11F_B10F:at?P.RGBA16F:P.RGBA8,s=at?P.RGBA16F:P.RGBA8,c=or(V,H,o),l=P.createRenderbuffer(),u=P.getInternalformatParameter(P.RENDERBUFFER,o,P.SAMPLES)?.[0]??0,d=Math.min(r.ms,u),f=null,p=null;if(P.bindRenderbuffer(P.RENDERBUFFER,l),P.renderbufferStorageMultisample(P.RENDERBUFFER,d,P.DEPTH_COMPONENT24,V,H),d>0?(p=P.createRenderbuffer(),P.bindRenderbuffer(P.RENDERBUFFER,p),P.renderbufferStorageMultisample(P.RENDERBUFFER,d,o,V,H),f=P.createFramebuffer(),P.bindFramebuffer(P.FRAMEBUFFER,f),P.framebufferRenderbuffer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.RENDERBUFFER,p)):P.bindFramebuffer(P.FRAMEBUFFER,c.fbo),P.framebufferRenderbuffer(P.FRAMEBUFFER,P.DEPTH_ATTACHMENT,P.RENDERBUFFER,l),P.checkFramebufferStatus(P.FRAMEBUFFER)!==P.FRAMEBUFFER_COMPLETE&&!P.isContextLost())return X=!0,M?.(`framebuffer`),!1;let m=[];for(let e=0,t=V,n=H;e<6&&(t=Math.max(2,t>>1),n=Math.max(2,n>>1),!(Math.min(t,n)<8));e++)m.push(or(t,n,s));let h=Math.max(2,V>>2),g=Math.max(2,H>>2),_=[or(h,g,s),or(Math.max(2,h>>1),Math.max(2,g>>1),s)],v=P.createRenderbuffer();return P.bindRenderbuffer(P.RENDERBUFFER,v),P.renderbufferStorage(P.RENDERBUFFER,P.DEPTH_COMPONENT24,h,g),P.bindFramebuffer(P.FRAMEBUFFER,_[0].fbo),P.framebufferRenderbuffer(P.FRAMEBUFFER,P.DEPTH_ATTACHMENT,P.RENDERBUFFER,v),z={scene:c,ms:f,color:p,depth:l,chain:m,floor:_,floorDepth:v},!0}let dr=new Float32Array(16),ei=new Float32Array(256),ti=new Float32Array(256),W=F?3:5,ni=new Float32Array(O*W),ri=b(1,0,0,-Math.PI/2),ii=b(1,0,0,Math.PI/2),ai=[];for(let e=0,t=0;e<3;e++)for(let n=0,r=-4.1;n<(e<2?3:2);n++,t++){let n=.3+.32*v(t*3+5);ai.push({at:[r+n,2.35-e*.5,-4.3],half:n}),r+=n*2+.14}let oi=[0,0,1],si=1,ci=10,li=.5,ui=null,di=0,ea=0,ta=0,na=0,ra=0,ia=0,aa=!1,oa=1/60,sa=0,G=0,K=0;function ca(t,r,i,a){let o=n===`left`?-1:1,s=t[1]+Math.sin(r*.11)*.4+ta*.6,c=t[2]+Math.sin(r*.083+1)*.2-na*.35,l=t[3],u=t[7]*Math.PI/180,d=t[4]-s,f=t[5]-c,p=t[6]-l,m=Math.hypot(d,f,p);d/=m,f/=m,p/=m;let v=-p,y=d,b=Math.hypot(v,y);v/=b,y/=b;let ee=-y*f,x=y*d-v*p,te=v*f,S=e.getBoundingClientRect(),ne=h(-S.top/(S.height||1)),C=h((innerHeight-S.top)/(S.height||1)),re=(1-oo(i)[1]+C)/2;li=h(Math.max(i?Math.max(.64,re):n===`center`?Math.max(.5,re):.5,(ne+C)/2),0,.86);let w=oo(i),ie=_(.5,.68,a)*h((n===`left`?1-w[0]:w[2])-.39,-.08,.2),T=g(1,h((C-ne)/Math.min(1,innerHeight/(S.height||1))),i?.35:.55)/Math.tan(u/2),E=V/H,ae=n===`center`?0:(t[8]??0)+(i?0:ie),oe=1-2*li,D=[v,ee,-d,0,0,x,-f,0,y,te,-p,0,-(v*s+y*l),-(ee*s+x*c+te*l),d*s+f*c+p*l,1],O=[T/E*o,0,0,0,0,T,0,0,-ae*o,-oe,-1.00445434298441,-1,0,0,-.400890868596882,0];for(let e=0;e<4;e++)for(let t=0;t<4;t++)dr[e*4+t]=O[t]*D[e*4]+O[4+t]*D[e*4+1]+O[8+t]*D[e*4+2]+O[12+t]*D[e*4+3];oi=[s,c,l],si=T*H/2,ci=m,ui=(e,t)=>{let n=(e-ae*o)*E/(T*o),r=(t-oe)/T;return[d+v*n+ee*r,f+x*r,p+y*n+te*r]}}let la=(e,t,n,r,i,a,o,s,c,l,u)=>{t<.004||G*20+20>ln.length||ln.set([...e,t,...n,r,...i,...a,o,s,c,l,u],G++*20)},q=(e,t,n,r,i,a,o)=>{i*o<.004||K*16+16>un.length||un.set([...e,...t,o,n[1],n[2],n[3],r[0]*i,r[1]*i,r[2]*i,a],K++*16)},J=new Float32Array(w),ua=new Float32Array(w),da=new Float32Array(w),eo=new Float32Array(w);function to(e,t,n){let r=_(.2,.29,t),i=h((t-.31)/.17),a=_(.4,.51,t),o=_(.5,.62,t),s=h((t-.13)/.14),c=_(.84,1,t),l=1-.5*c,u=e*.06,d=Math.round(sa/E),f=g(d*E,sa,_(.45,.55,t)),p=_(.4,.5,t);G=K=0,ni.fill(0);let m=0,ne=0,ce=0,le=(D.from+D.to)/2,ue=D.to+e*.17%1*15;for(let e=0;e<w;e++){let a=((e-d*16)%w+w)%w,l=e>=26&&e<58,E=se[e%16],k=v(a),de=v(a+300),A=(a+.5)*ie+f;(A=A-Math.floor(A/oe)*oe-ae)>D.to&&(A+=(A-D.to)*g(.42,1.05,c)*o);let et=h((A-D.from)/(D.to-D.from)),tt=Math.sin(et*Math.PI)**2*o,j=Math.floor(v(a*3+7)*O),M=j/O*Math.PI*2+u,N=[A,Math.cos(M)*D.wide*tt,Math.sin(M)*D.wide*tt],P=_(D.to-.5,D.to+.35,A)*_(.46,.56,t),nt=Math.exp(-(((A-D.to)/.45)**2))*o+.55*P*Math.exp(-(((A-ue)/.6)**2)),rt=_(g(-19.32,-11,o),g(-17.72,-3,o),A)*(1-_(36.56,39.56,A)),F=E===0?R.audio:E===1?R.text:R.image,it=rr[j],at=_(.1,.4,et)*(1-P)*o,ot=y(b(0,1,0,.56+tt*.2*Math.sin(M)+.4*P*c),b(1,0,0,-.05-.12*P*c)),I=T*(1+.16*P),st=e=>[0,1,2].map(t=>g(g(F[t],it[t],at*e),R.audio[t],P*e)),ct=(e,t,n,r)=>{let i=[g(e[0],N[0],.4),g(e[1],N[1],.5)+n,g(e[2],N[2],.5)+r];return[0,1,2].map(n=>(1-t)**2*e[n]+2*t*(1-t)*i[n]+t*t*N[n])};J[a]=A,ua[a]=N[1],da[a]=N[2],eo[a]=1;let lt=1-(A+7.4)/14.8;if(!l)la(N,rt*p,[I,I,.05],E,ot,st(1),.8+1.5*nt,E===2?2:a,E===2?Math.floor(k*4)*2:k,E===2?Math.floor(de*2)*2:0,P);else{let e=_(0,1,i*1.7-(lt*.8+k*.2)*.7),t=1-_(.78,1,e),o=.075*_(.2,.7,e)*(1-_(.8,1,e));eo[a]=+(e>.97);let c=e=>[Math.sin(.56)*(e-1.5)*o,0,Math.cos(.56)*(e-1.5)*o];if(E===0){let n=m++;for(let i=0;i<re;i++){let a=[((n+.5)/C-.5)*x,S,te*(.42-(i+.5)/re)],o=x/C/2*(1-.16*r),s=te/re/2*(1-.16*r),l=h(e*1.12-.04*i),u=ct(a,l,.9+.7*k+.1*i,.4),d=c(i);u[0]+=d[0],u[2]+=d[2];let f=ee(ri,ot,_(.12,.85,l)),p=y(f,ii),m=p[3]<0?-1:1;ei.set([u[0],u[1],u[2],g(1,I/o,l)],(n+i*C)*4),ti.set([p[0]*m,p[1]*m,p[2]*m,l],(n+i*C)*4),la(u,Math.max(r*.9,l)*g(1,rt,l)*(i?t:1),[g(o,I,l),g(s,I,l),g(.018,.05,l)],0,f,st(l),g(.3,.8,l)+1.5*nt,n+i*.13,i/re,0,P)}}else if(E===1){let t=ai[ne++],r=_(0,1,s*1.6-ne/8*.6),i=[t.at[0]-(1-r)*1.2-(n?.8:0),t.at[1],t.at[2]];la(ct(i,e,.6+k,.8+de),r*g(1,rt,e),[g(t.half,I,e),g(.17,I,e),.05],1,ee(b(0,1,0,.3),ot,e),st(e),.8+1.5*nt,a,0,0,P)}else{let r=ce%4,i=Math.floor(ce/4);ce++;for(let a=0;a<4;a++){let o=r*2+(a&1),l=i*2+(a>>1),u=_(0,1,s*1.6-(o+l)/10*.6),d=ct([(n?-1:.5)+o*.47,.7+l*.47,-4.4-(1-u)*1.5],e,.5+k,.8+de),f=c(a);d[0]+=f[0],d[2]+=f[2];let p=a?0:_(.82,1,e);la(d,u*g(1,rt,e)*(a?t:1),[g(.222,I,e),g(.222,I,e),.05],2,ee(b(0,1,0,.3),ot,e),st(e),.85+1.5*nt,1+p,o,l,P)}}}if(o>.05&&A>D.from&&A<D.to+1.6){for(let e=0;e<W;e++)ni[j*W+e]+=Math.exp(-(((A-le-(e-(W-1)/2)*.24)/.34)**2));q([j/O*Math.PI*2,o,A-1.7,A],[0,0,0,0],[0,0,0,4],it,1.05,.03,o*_(D.from,D.from+1.4,A)*(1-_(D.to,D.to+1.6,A)))}}let k=1-_(.01,.07,t);if(k>0)for(let e=0;e<5;e++)for(let t=0;t<20;t++)q([(t/20-.5)*x,((t+1)/20-.5)*x,1.02-e*.13,0],[e*.016,e*-.03,0,0],[0,0,0,5],e?R.cool:R.text,[1.7,.42,.3,.2,.14][e],e?.006:.0085,k);let de=-8+e*.85%13.4,A=-8+(e*.85+6.7)%13.4;if(a>.01)for(let e=0;e<w;e++)for(let n=0;n<3;n++){let r=v(e*7+n*131),i=1+Math.floor(r*r*14)+n,s=(e+w-i)%w;if(!eo[e]||!eo[s]||J[s]>=J[e]||J[s]<-10||J[e]>D.from+.6)continue;let c=(1-_(.82,.95,t))*_(g(-10,-8,o),g(-7.5,-1,o),J[s])*(1-_(D.from-.8,D.from+.5,J[e])),l=de-J[e],u=A-J[e],d=Math.max(Math.exp(-((l/.42)**2)),Math.exp(-((u/.42)**2)))*_(.42,.49,t),f=Math.floor(v(e*5+n*17)*4),p=[-.9,-.3,.28,.85][f],m=.44*i**.8*a,y=h((Math.abs(l)<Math.abs(u)?l:u)/1.1+.55),b=[R.audio,R.cool,R.image,R.text][f];q([J[e],T*1.05,0,d],[J[s],T*1.05,0,y*1.15],[0,Math.cos(p)*m,Math.sin(p)*m,0],b,1,.0105+.008*d*(1-r),c*a)}if(o>.01)for(let t=0;t<O;t++){let n=t/O*Math.PI*2,r=n+u,i=rr[t],a=Math.cos(r)*D.wide*o,s=Math.sin(r)*D.wide*o;for(let e=0;e<4;e++)q([n+(e-1.5)*.04,o*(1+(e%2-.5)*.05),D.from-1,D.to+1],[(e-1.5)*.03,0,0,v(t*9+e)],[0,0,0,1],i,.75,.0075,o*l);for(let n=0;n<W;n++){let r=h(ni[t*W+n]),c=n-(W-1)/2;q([le+c*.24,a,s,(.46-.05*Math.abs(c))*o],[0,0,0,r],[0,0,0,2],i,.46+.16*Math.sin(e*.7-t*.785)+1.3*r,.0135,o*l)}}for(let e of[D.from-.25,D.to+.25])q([e,0,0,.34*o],[0,0,0,.5],[0,0,0,2],R.text,.7,.012,o);let et=_(.66,.86,t);if(et>0)for(let e of[-.33,.33])q([D.to+.3,e,0,0],[D.to+24,e,0,v(e+2)],[0,0,0,3],R.audio,.6,.008,et)}let no=e=>(P.useProgram(e.p),e.u);function ro(e,t,n){P.uniformMatrix4fv(e.uVP,!1,dr),P.uniform4f(e.uView,V*n,H*n,si*n,n<1?.5:.55*ar),P.uniform2f(e.uLens,ci,t)}function io(e,t,r,i,a){let o=U[B],s=_(.015,.2,t)>=1?1:h((t-.015)/.185)*.999;if(P.enable(P.BLEND),P.blendFunc(P.ONE,P.ONE_MINUS_SRC_ALPHA),P.enable(P.DEPTH_TEST),G){let t=no(ct);P.depthMask(!0),P.enable(P.CULL_FACE),P.cullFace((r<90?-1:1)*(n===`left`?-1:1)<0?P.FRONT:P.BACK),P.uniformMatrix4fv(t.uVP,!1,dr),P.uniform1f(t.uPlane,r),P.uniform3fv(t.uEye,oi),P.uniform3fv(t.uCore,R.core),P.uniform3fv(t.uPicA,R.image),P.uniform3fv(t.uPicB,R.image2),P.uniform3fv(t.uPicC,R.image3),P.uniform3fv(t.uGlass,L?[.06,.05,.04]:[.004,.008,.015]),P.uniform1f(t.uGain,a),P.uniform1f(t.uT,e),P.uniform1f(t.uInk,+!!L),P.bindVertexArray(dn),P.drawElementsInstanced(P.TRIANGLES,cn.I.length,P.UNSIGNED_SHORT,0,G),P.disable(P.CULL_FACE)}if(P.depthMask(!1),t<.5){let n=no(st);ro(n,.03,i),P.uniform4f(n.uGrid,o.cols,o.rows,o.cols/C,o.rows/re),P.uniform4f(n.uPh,s,_(.2,.29,t),e,r<90?S:99),P.uniform4f(n.uBox,x,te,S,ne),P.uniform4fv(n.uTok,ei),P.uniform4fv(n.uRot,ti),P.uniform3fv(n.uHue,R.audio),P.uniform3fv(n.uHue2,R.cool),P.uniform3fv(n.uHue3,R.deep),P.uniform3fv(n.uCore,R.core),P.uniform3f(n.uPoke,ia,0,ra),P.uniform3fv(n.uEye,oi),P.uniform1f(n.uGain,a),P.bindVertexArray(sn),P.drawArraysInstanced(P.TRIANGLE_STRIP,0,4,o.cols*o.rows)}if(K&&r>90){let t=no(lt),n=F?32:56;ro(t,.025,i),P.uniform1f(t.uSeg,n),P.uniform1f(t.uPlane,r),P.uniform4f(t.uCage,D.from,D.to,D.wide,e*.06),P.uniform1f(t.uT,e),P.uniform3fv(t.uCore,R.core),P.uniform1f(t.uGain,a),P.bindVertexArray(tr),P.drawArraysInstanced(P.TRIANGLE_STRIP,0,n*2+2,K)}}function ao(t,r){if(!z)return;let i=e.clientWidth/e.clientHeight<.9,a=ue(i?le:ce,r),o=L?.7:1;if(ca(a,t,i,r),ui){let e=ui(di,-ea),t=-oi[2]/e[2],n=oi[0]+e[0]*t,r=oi[1]+e[1]*t,i=aa&&t>0?Math.exp(-((r/1.7)**2)):0;i>.05&&(ia+=(n-ia)*(1-Math.exp(-oa*7.5))),ra+=(i-ra)*(1-Math.exp(-oa*3.7))}to(t,r,i);let{scene:s,chain:c,floor:l,ms:u}=z;G&&(P.bindBuffer(P.ARRAY_BUFFER,er),P.bufferSubData(P.ARRAY_BUFFER,0,ln,0,G*20)),K&&(P.bindBuffer(P.ARRAY_BUFFER,nr),P.bufferSubData(P.ARRAY_BUFFER,0,un,0,K*16)),P.clearColor(0,0,0,0),P.activeTexture(P.TEXTURE0);let d=(e,t,n,r)=>{let i=no(e);P.bindFramebuffer(P.FRAMEBUFFER,n.fbo),P.viewport(0,0,n.w,n.h),P.bindTexture(P.TEXTURE_2D,t.tex),P.bindVertexArray(sn),P.uniform1i(i.uTex,0),r(i),P.drawArrays(P.TRIANGLES,0,3)},f=B<3&&r>.06;f&&(P.bindFramebuffer(P.FRAMEBUFFER,l[0].fbo),P.viewport(0,0,l[0].w,l[0].h),P.depthMask(!0),P.clear(P.COLOR_BUFFER_BIT|P.DEPTH_BUFFER_BIT),io(t,r,g(S,-.46,_(.36,.48,r)),l[0].w/V,o),P.disable(P.DEPTH_TEST),P.disable(P.BLEND),d(dt,l[0],l[1],e=>{P.uniform2f(e.uPx,1.6/l[0].w,1.6/l[0].h),P.uniform1f(e.uCut,0)}));let p={fbo:u??s.fbo,w:V,h:H};P.bindFramebuffer(P.FRAMEBUFFER,p.fbo),P.viewport(0,0,V,H),P.depthMask(!0),P.clear(P.COLOR_BUFFER_BIT|P.DEPTH_BUFFER_BIT),f&&(P.depthMask(!1),P.disable(P.DEPTH_TEST),d(en,l[1],p,e=>{P.uniform2f(e.uPx,.9/l[1].w,.9/l[1].h),P.uniform1f(e.uAmt,_(.06,.2,r)*(L?.13:.14))})),io(t,r,99,1,o);{let e=no(ut);ro(e,.03,1),P.uniform4f(e.uAir,t,a[4],24,L?.5:.8),P.uniform3fv(e.uHue,R.audio),P.uniform3fv(e.uHue2,R.text),P.uniform3fv(e.uCore,R.core),P.uniform1f(e.uGain,o),P.bindVertexArray(sn),P.drawArraysInstanced(P.TRIANGLE_STRIP,0,4,F?80:170)}P.disable(P.DEPTH_TEST),u&&(P.bindFramebuffer(P.READ_FRAMEBUFFER,u),P.bindFramebuffer(P.DRAW_FRAMEBUFFER,s.fbo),P.blitFramebuffer(0,0,V,H,0,0,V,H,P.COLOR_BUFFER_BIT,P.NEAREST),P.invalidateFramebuffer(P.READ_FRAMEBUFFER,[P.COLOR_ATTACHMENT0,P.DEPTH_ATTACHMENT])),P.disable(P.BLEND),c.forEach((e,t)=>{let n=t?c[t-1]:s;d(dt,n,e,e=>{P.uniform2f(e.uPx,1/n.w,1/n.h),P.uniform1f(e.uCut,t?0:.5)})}),P.enable(P.BLEND),P.blendFunc(P.ONE,P.ONE);for(let e=c.length-2;e>=0;e--){let t=c[e+1];d(en,t,c[e],e=>{P.uniform2f(e.uPx,.5/t.w,.5/t.h),P.uniform1f(e.uAmt,.9)})}P.disable(P.BLEND),P.activeTexture(P.TEXTURE1),P.bindTexture(P.TEXTURE_2D,c[0].tex),P.activeTexture(P.TEXTURE0),d(tn,s,{fbo:null,w:V,h:H},e=>{let r=oo(i);P.uniform1i(e.uGlow,1),P.uniform3fv(e.uBg,R.bg),P.uniform3fv(e.uSky,R.sky),P.uniform3fv(e.uSky2,R.halo),P.uniform4f(e.uAvoid,r[0],r[1],r[2],r[3]),P.uniform4f(e.uMood,L?.09:.2,+!!L,L?.07:.028,rs),P.uniform2f(e.uHalo,i||n===`center`?.5:n===`left`?.33:.67,1-li),P.uniform2f(e.uFull,V,H),P.uniform1f(e.uSide,i||n===`center`?0:n===`left`?-1:1),P.uniform1f(e.uSeed,t*60%64)})}function oo(t){let i=r?.getBoundingClientRect(),a=e.getBoundingClientRect();return i&&i.width>4&&a.width?[(i.left-a.left)/a.width,1-(i.bottom-a.top)/a.height,(i.right-a.left)/a.width,1-(i.top-a.top)/a.height]:t?[0,.62,1,1]:n===`center`?[1,1,0,0]:n===`left`?[.62,0,1,1]:[0,0,.36,1]}let Y=0,so=!1,X=!1,co=0,lo=0,Z=h(t.progress??0),Q=Z,uo=!1,$=16.7,es=0,ts=0,ns=0,rs=0,is=null,as=!1,os=matchMedia(`(prefers-reduced-motion: reduce)`);function ss(e){if(Y=0,X||so)return;let t=lo?e-lo:16.7;lo=e;let n=oa=Math.min(.05,t/1e3);co+=n,Q+=(Z-Q)*(1-Math.exp(-n*6)),Math.abs(Z-Q)<1e-4&&(Q=Z),ta+=(di-ta)*(1-Math.exp(-n*3)),na+=(ea-na)*(1-Math.exp(-n*3)),Q>.55&&(sa=(sa+n*.42)%oe),rs=os.matches?1:Math.min(1,rs+n/.9),ur()&&(ao(co,Q),ns++,uo||(uo=!0,j?.(!0)),ls(t)),!X&&!os.matches&&(Y=requestAnimationFrame(ss))}let cs=e=>{B=e,sr(),V=H=0,$=16.7,es=ts=0};function ls(e){let t=Math.min(e,250);if((es+=t)<600||($+=(t-$)*.08,(ts=$>22?ts+t:0)<1e3))return;if($>80&&(as||B===U.length-1)){X=!0,M?.(`slow`);return}if(as)return;if(is&&$>is.mean*.88){as=!0,$<80&&cs(is.level);return}if(B===U.length-1){as=!0;return}let n=B+1;for(;n<U.length-1&&lr(n)>lr(B)*.78;)n++;is={level:B,mean:$},cs(Math.min(U.length-1,n+ +($>55)))}let us=()=>{Y||so||X||(lo=0,Y=requestAnimationFrame(ss))},ds=()=>{X||(so&&uo?ur()&&ao(co,Q):us())},ec=new ResizeObserver(ds);ec.observe(e);let tc=new MutationObserver(()=>{ir(),ds()});tc.observe(document.documentElement,{attributes:!0,attributeFilter:[`data-theme`]});for(let t=e;t&&t!==document.documentElement;t=t.parentElement)tc.observe(t,{attributes:!0,attributeFilter:[`data-theme`]});let nc=t=>{let n=e.getBoundingClientRect();(aa=t.pointerType!==`touch`&&t.clientY>n.top&&t.clientY<n.bottom)&&(di=(t.clientX-n.left)/n.width*2-1,ea=(t.clientY-n.top)/n.height*2-1)};addEventListener(`pointermove`,nc,{passive:!0});let rc=e=>{e.preventDefault(),X=!0,cancelAnimationFrame(Y)};return N.addEventListener(`webglcontextlost`,rc),e.append(N),ir(),us(),{dispose(){X=!0,cancelAnimationFrame(Y),ec.disconnect(),tc.disconnect(),removeEventListener(`pointermove`,nc),N.removeEventListener(`webglcontextlost`,rc),sr(),nn.forEach(e=>P.deleteBuffer(e)),rn.forEach(e=>P.deleteVertexArray(e)),ot.forEach(e=>P.deleteProgram(e)),P.getExtension(`WEBGL_lose_context`)?.loseContext(),N.remove()},pause(){so=!0,cancelAnimationFrame(Y),Y=0},resume(){so&&(so=!1,us())},setProgress(e){Z=h(e),uo||(Q=Z),os.matches&&(Q=Z,us())},stats:()=>uo?{fps:Math.round(1e3/$),frameMs:+$.toFixed(1),frames:ns,level:B,scale:+ar.toFixed(2),width:V,height:H,progress:+Q.toFixed(3),renderer:rt}:null,draw(e,t){so=!0,cancelAnimationFrame(Y),Y=0,co=e,Z=Q=h(t),sa=e*.42%oe,rs=1,ur()&&ao(e,Q)}}}function M(t,{focus:n=`right`,progress:r}={}){let i=()=>{},a=new Promise(e=>{i=e}),o=e(t),s=j(t,{focus:n,progress:r,avoid:o.box,onReady:e=>i(e),onGone:()=>{i(!1),t.dispatchEvent(new Event(`fx:gone`))}});return{dispose(){s?.dispose(),o.dispose()},pause:()=>s?.pause(),resume:()=>s?.resume(),setProgress:e=>{r===void 0&&s?.setProgress(e)},ready:a,stats:()=>s?.stats()??null}}export{M as mount};