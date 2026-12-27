var e=4.4,t=2.9,n=2.35,r=-1.95,i=.14,a=.55,o=.33,s=.54,c=.055,l=e=>.52+e*.84,u=e=>e?-.62:.62,d=.5,f=[[{hit:[1],miss:[[0,2,0]]},{hit:[0],miss:[[1,3,1]]},{hit:[1],miss:[[0,0,1]]},{hit:[0],miss:[[1,1,0]]}],[{hit:[1],miss:[[0,1,1]]},{hit:[1,0],miss:[]},{hit:[1],miss:[[0,3,0]]},{hit:[1,0],miss:[]}],[{hit:[1],miss:[[0,2,1]]},{hit:[0],miss:[[1,0,0]]},{hit:[1,0],miss:[]},{hit:[],miss:[[0,3,1],[1,1,0]]}],[{hit:[1],miss:[[0,1,0]]},{hit:[0],miss:[[1,2,1]]},{hit:[1],miss:[[0,4,1]]},{hit:[0],miss:[[1,2,0]]}]],p=2.6,m=3.85,h=2.55,g=(e,t)=>(e%t+t)%t,_=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),v=(e,t,n)=>{let r=_((n-e)/(t-e));return r*r*(3-2*r)},y=e=>(e=_(e))*e*e*(e*(6*e-15)+10),b=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],x=(e,t,n)=>e+(t-e)*n,ee=(e,t)=>{let n=1-t,r=n*n*n,i=3*n*n*t,a=3*n*t*t,o=t*t*t;return[0,1,2].map(t=>r*e[0][t]+i*e[1][t]+a*e[2][t]+o*e[3][t])},S=e=>()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},C=(e,t)=>{let n=new Float32Array(16);for(let r=0;r<4;r++)for(let i=0;i<4;i++)n[r*4+i]=e[i]*t[r*4]+e[4+i]*t[r*4+1]+e[8+i]*t[r*4+2]+e[12+i]*t[r*4+3];return n},w=e=>{let t=Math.hypot(...e)||1;return e.map(e=>e/t)},T=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],E=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],D=(e,t)=>g(t+e-3,4),O=(e,t)=>g(t-e+3,4),te=[0,1,2,3].map(e=>{let t=[0,1,2,3].map(t=>[.5,1,1.1][f[t][O(t,e)].miss.length]),n=t[0]+t[1]+t[2]+t[3];return t.map(e=>e/n*p)}),k=te.map(e=>e.map((t,n)=>e.slice(0,n).reduce((e,t)=>e+t,0))),ne=(e,t)=>e*m+Math.floor(t/4)*p+k[g(e,4)][g(t,4)],A=.26,re=.7,ie=.95;function j(e,t){let n=Math.floor((t-Math.floor(e/4)*p)/m);for(;ne(n,e)>t;)n--;for(;ne(n+1,e)<=t;)n++;return{k:n,j:O(e,n),age:t-ne(n,e),dur:te[g(n,4)][g(e,4)]}}var M=(e,t)=>[.28+.13*Math.cos(e*1.5708+t*1.1),1.1+.08*Math.sin(e*1.5708+t*1.9),0];function ae(e,t,n){let r=y(n),i=x(e[1],t[1]+.4,v(.2,.84,r))-.4*v(.86,1,n);return[x(e[0]-.02,t[0],r),i,x(e[2],t[2],v(.3,.8,r))]}function oe(e){let t=[],n=[],r=2*e+2,i=t=>t<=e?[-1,-45+45*t/e]:[1,45*(t-e-1)/e];for(let e=0;e<3;e++)for(let a of[-1,1]){let o=t.length/6;for(let n=0;n<r;n++)for(let o=0;o<r;o++){let[r,s]=i(n),[c,l]=i(o),u=[0,0,0],d=[0,0,0];u[e]=d[e]=a,u[(e+1)%3]=r,d[(e+1)%3]=Math.tan(s*Math.PI/180),u[(e+2)%3]=c,d[(e+2)%3]=Math.tan(l*Math.PI/180),t.push(...u,...w(d))}for(let e=0;e<r-1;e++)for(let t=0;t<r-1;t++){let i=o+e*r+t,s=i+r;n.push(...a>0?[i,s,i+1,s,s+1,i+1]:[i,i+1,s,s,i+1,s+1])}}return{v:new Float32Array(t),idx:new Uint16Array(n)}}var N=8,P=6,se=6,F=`
uniform vec3 cBg, cFloor, cBase, cCoolA, cCoolB, cWarmA, cWarmB, cRim, cShade, cHalo, cCore; uniform float u_dark, u_end;
vec3 sky(vec3 d){ // 走道盡頭有一點光，光就是往那裡去
  float x=(d.x-.15)*(d.x-.15), y=(d.y-.02)*(d.y-.02), front=smoothstep(.15,-.6,d.z);
  float g=(exp(-(x*46.+y*120.))*.80+exp(-(x*16.+y*22.))*.20)*front;
  return u_dark>.5 ? cBg+cHalo*g*u_end : mix(cBg,vec3(1.),g*.8);
}
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float haze(float dist){ return max(1.-exp(-pow(max(dist-7.,0.)/15.5,1.6)),smoothstep(17.,27.5,dist)); }
`,ce=`#version 300 es
precision highp float;
layout(location=0) in vec3 a_c; layout(location=1) in vec3 a_n;
layout(location=2) in vec4 i0; layout(location=3) in vec4 i1; layout(location=4) in vec4 i2;
uniform mat4 u_vp; uniform float u_mir;
centroid out vec3 v_p, v_n, v_l; flat out vec4 v_a; flat out vec3 v_h; flat out float v_k;
void main(){
  vec3 l=a_c*(i1.xyz-i0.w)+a_n*i0.w, p=l+i0.xyz;
  v_p=p; v_n=a_n; v_l=l; v_a=i2; v_h=i1.xyz; v_k=i1.w;
  if(u_mir>.5) p.y=${(2*i).toFixed(2)}-p.y;
  gl_Position=u_vp*vec4(p,1.);
}`,le=`#version 300 es
precision highp float; precision highp int;
centroid in vec3 v_p, v_n, v_l; flat in vec4 v_a; flat in vec3 v_h; flat in float v_k;
${F}
uniform vec3 u_eye; uniform float u_time, u_mir; uniform vec2 u_res;
uniform sampler2D u_ra, u_rb;
uniform vec4 u_lp[${N}]; uniform vec3 u_lc[${N}]; uniform int u_ln;
uniform vec4 u_bay[16];                 // 每一層：兩格有沒有放東西、CPU 多忙、GPU 多忙
uniform vec4 u_rip[${P}], u_mv[${se}]; // GPU 上一圈一圈傳出去的光；正在搬的塊（x、z、離地多高、多實）
layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
float rr(vec2 p, vec2 b, float r){ vec2 d=abs(p)-b+r; return length(max(d,0.))+min(max(d.x,d.y),0.)-r; }
vec3 room(vec3 p, vec3 r){ // 頭上沿著走道一條長長的柔光，照在塊上是一道往深處收的亮帶
  float t=(6.5-p.y)/max(r.y,.05), hx=p.x+r.x*t, on=smoothstep(.03,.16,r.y);
  float s=(smoothstep(2.3,1.3,abs(hx+1.4))+.35*smoothstep(1.2,.5,abs(hx-4.6)))*on;
  return u_dark>.5 ? sky(r)+cRim*s*.95 : mix(sky(r),vec3(1.),.35+.65*s);
}
void main(){
  int k=int(v_k+.5); vec3 N=normalize(v_n), toEye=u_eye-v_p, p=v_p; float dist=length(toEye); vec3 V=toEye/dist, aN=abs(N);
  float ndv=max(dot(N,V),0.), heat=v_a.x, cool=v_a.y, own=v_a.z, seed=v_a.w;
  bool block=k<=2, wall=k==0; if(k==2) cool=smoothstep(-.25,-1.15,p.x);
  float bay=floor(-p.z/${t.toFixed(2)}+.5), bz=p.z+bay*${t.toFixed(2)}; vec4 B=u_bay[int(mod(bay,16.))];
  vec3 hue=mix(cWarmA,cCoolA,cool), hot=mix(cWarmB,cCoolB,cool), e=vec3(0.), base=cBase; float ao=1., refl=1., under=0.; // under：CPU 那一排的光從下面照上來

  if(block){
    /* 表面：一格一格的小方格（權重），平常只有一點點，算的時候才亮 */
    vec2 q,hf; if(aN.x>aN.y&&aN.x>aN.z){ q=v_l.zy; hf=v_h.zy; } else if(aN.y>aN.z){ q=v_l.zx; hf=v_h.zx; } else { q=v_l.xy; hf=v_h.xy; }
    vec2 u=(q+hf-.075)/(2.*hf-.15), n=floor((2.*hf-.15)/.058+.5), g=u*n, id=floor(g), f=abs(fract(g)-.5), aw=fwidth(g); float aa=max(aw.x,aw.y);
    float in_=step(0.,min(u.x,u.y))*step(max(u.x,u.y),1.)*smoothstep(.985,.999,max(aN.x,max(aN.y,aN.z))), fade=smoothstep(.9,.3,aa);
    float cell=mix(.62,smoothstep(.40+aa*.6,.40-aa*.6,max(f.x,f.y)),fade)*in_, wr=hash(vec2(id.y,seed*71.)), wc=hash(vec2(seed*37.+5.,id.x)), w=clamp(wr*wc*1.5+.25*hash(id+seed*vec2(71.,37.)),0.,1.), w2=hash(id*1.7+mod(floor(u_time*7.+w*7.),126.)*.37+seed*13.);
    w=mix(.42,w,fade); w2=mix(.5,w2,fade);
    float edge=(1.-max(aN.x,max(aN.y,aN.z)))/(1.+length(fwidth(N))*.8);
    if(wall){
      float d=p.x-${n.toFixed(2)}, gap=mix(.50,.035,smoothstep(0.,.42,d)); ao=mix(gap,.92,aN.x)*mix(.55,1.,smoothstep(0.,3.2,p.y));
      base=u_dark>.5?mix(cBase*.8,cBase*1.5,w*cell):cBase*mix(.86,1.,w*cell);
      under=exp(-(p.y-.14)*.85)*(.16+.55*B.z)*mix(1.,.25,smoothstep(.0,.5,d));
      /* 八道一起掃：每一道自己的快慢差一點點 */
      float lane=hash(vec2(id.y,seed*91.)), go=own*(1.12+.26*lane), at=1.-u.x, lit=smoothstep(go,go-.03,at), tip=exp(-pow((at-go)/.05,2.))*step(own,.999)*step(.001,own);
      if(aN.x<.7) { lit=own; tip=0.; }
      float v=cell*(lit*(.35+.75*w2)+tip*2.2);
      e+=(mix(cWarmA,cWarmB,clamp(v,0.,1.))*(v*1.15+.20*lit)+cWarmA*edge*1.3)*heat;
      base=mix(base,cWarmA*.30,heat*.6);
    } else {
      float glow=k==1?1.:own;
      base=mix(cBase,mix(cWarmA,u_dark>.5?cCoolA:mix(cCoolA,cCoolB,.42),cool)*(u_dark>.5?.36:1.),(u_dark>.5?.78:.86)*glow);
      ao=mix(1.,.55,smoothstep(.45,.0,p.y-${i.toFixed(2)})*step(aN.y,.6));
      float wave=.5+.5*sin(id.x*.34+id.y*.52-u_time*2.7925+hash(vec2(id.y,seed*91.))*.9), v=cell*(k==1?(.03+.10*w+heat*(.16+.46*w2)):(.08+.10*w+.52*mix(.4,wave,fade)));
      e+=mix(hue,hot,clamp(v*1.0+heat*.10,0.,1.))*v*glow+hue*edge*(k==1?.45+1.7*heat:1.25)*glow+hue*heat*(k==1?.36:.55);
    }
  } else {
    /* 地上的東西：兩片晶片與中間的走道 */
    float up=max(N.y,0.), px=dist*.0011/max(ndv,.08);
    base=mix(cFloor,cBase,k==5?.0:.35); refl=k==5?.75:1.;
    ao=1.-.75*exp(-max(${n.toFixed(2)}-p.x,0.)*1.9)*step(p.x,${n.toFixed(2)}); if(p.x>${n.toFixed(2)}) ao=.10;
    vec2 g0=vec2(p.x-(${r.toFixed(2)}),bz-${u(0).toFixed(2)}), g1=vec2(p.x-(${r.toFixed(2)}),bz-(${u(1).toFixed(2)}));
    float d0=rr(g0,vec2(${a},${s}),.06), d1=rr(g1,vec2(${a},${s}),.06);
    ao*=(1.-.7*B.x*exp(-max(d0,0.)*5.))*(1.-.7*B.y*exp(-max(d1,0.)*5.));
    for(int i=0;i<${se};i++){ vec4 m=u_mv[i]; if(m.w<=0.) continue; float s=.10+m.z*.42; ao*=1.-m.w*.62*exp(-max(rr(p.xz-m.xy,vec2(${a},${s}),.1),0.)/s)/(1.+m.z*.7); }
    if(k==3&&up>.6){ // GPU：滿滿的小核心，一亮就是一整片
      vec2 g=vec2(p.x,p.z)/.128, id=floor(g), f=abs(fract(g)-.5); vec2 aw=vec2(fwidth(g.x),fwidth(g.y)); float aa=max(aw.x,aw.y), fade=smoothstep(1.1,.35,aa);
      float x0=p.x-(${r.toFixed(2)}), c=mix(.55,smoothstep(.36+aa*.5,.36-aa*.5,max(f.x,f.y)),fade)*step(abs(x0),1.02), w=mix(.5,hash(id),fade), h=.02+.06*w*w;
      for(int i=0;i<${P};i++){ vec4 m=u_rip[i]; if(m.w<=0.) continue; float r=length(p.xz-m.xy)+w*.18, q=(r-m.z*3.6)/.42; h+=m.w*(exp(-q*q)*.36+.14*exp(-r*r*.7)); }
      float socket=min(d0,d1), inside=smoothstep(.0,-.02,socket); c*=1.-inside;
      e+=mix(cCoolA,cCoolB,clamp(h*.45,0.,1.))*c*h*.80;
      float l=smoothstep(.016+px,.016-px*.3,abs(socket-.055)), empty=d0<d1?1.-B.x:1.-B.y;
      e+=cCoolA*(l*(.03+.05*empty)+inside*empty*(.012+.045*smoothstep(-.30,.0,socket)));
      e+=cCoolA*smoothstep(.014+px,.014-px*.3,abs(x0-1.12))*(.42+.8*B.w);
      e+=cCoolA*smoothstep(.014+px,.014-px*.3,abs(x0+1.12))*(.16+.35*B.w);
    }
    if(k==4&&up>.6){ // CPU：少少幾顆大核心，一忙起來就整排一起亮
      float x0=p.x-${1.9100000000000001.toFixed(2)}, z=(bz+${(t/2).toFixed(2)})/${(t/4).toFixed(4)}, id=floor(z), zz=(fract(z)-.5)*${(t/4).toFixed(4)}; vec2 c=vec2(x0,zz);
      float d=rr(c,vec2(.29,.31),.05), w=smoothstep(px,-px,d+.03), ring=smoothstep(.010+px,.010-px*.3,abs(d)), s=hash(vec2(id+bay*4.,3.)), busy=B.z;
      float on=.55+.6*hash(vec2(id+bay*7.,mod(floor(u_time*6.+s*5.),108.)*.31)), in_=smoothstep(.0,-.24,d);
      e+=mix(cWarmA,cWarmB,clamp(busy*on*(.35+.8*in_),0.,1.))*(w*(.05+.05*in_+busy*on*(.45+.75*in_))+ring*(.20+busy*.8));
      e+=mix(cWarmA,cWarmB,busy*.6)*smoothstep(.014+px,.014-px*.3,abs(p.x-${1.4300000000000002.toFixed(2)}))*(.55+1.3*busy);
    }
    if(k==5){ // 走道：兩片晶片之間一條一條的線
      float z=bz/.155, w=max(fwidth(z),.03), l=smoothstep(.10+w,.10-w*.3,abs(fract(z)-.5))*smoothstep(.75,.2,w)*step(abs(abs(bz)-.62),.54);
      l*=step(${(-.75).toFixed(2)},p.x)*step(p.x,${1.35.toFixed(2)}); base=mix(base,cBase*1.6,l*.6); e+=mix(cCoolA,cWarmA,smoothstep(-.6,1.2,p.x))*l*(.03+.24*max(B.z,B.w)); cool=l;
    }
  }

  /* 附近正在算的塊、光頭、正在搬的塊，照亮旁邊 */
  vec3 lit=vec3(0.), gl=vec3(0.);
  for(int i=0;i<u_ln;i++){
    vec3 d=u_lp[i].xyz-p; float r2=dot(d,d), w=u_lp[i].w; if(r2>w*w) continue; vec3 l=d/sqrt(r2+1e-4);
    float a=1./(1.+r2*2.2)*pow(clamp(1.-r2/(w*w),0.,1.),2.), n=clamp((dot(N,l)+.2)/1.2,0.,1.);
    lit+=u_lc[i]*a*n; vec3 h=normalize(l+V); gl+=u_lc[i]*a*pow(max(dot(N,h),0.),70.)*1.8;
  }

  float bend=length(fwidth(N)), F=(.045+.955*pow(1.-ndv,5.))*(wall?.26:1.)/(1.+bend*2.6); vec3 c;
  if(u_dark>.5){
    float key=max(dot(N,normalize(vec3(-.62,.70,.34))),0.);
    vec3 amb=mix(cBg*2.,cRim*(wall?.26:.42),N.y*.5+.5);
    c=base*(amb+cRim*(wall?.40:.62)*key)*ao+base*lit*3.4*mix(.35,1.,ao)+lit*.035*ao+gl*.5*ao+mix(cWarmA,cWarmB,.42)*under*ao*mix(1.,.55,aN.y)*(.08+.13*base.b/max(cBase.b,1e-3));
    if(block) c+=room(p,reflect(-V,N))*F*.9*mix(.12,1.,ao);
    else {
      vec3 r=sky(reflect(-V,vec3(0.,1.,0.)))*.8; vec2 s=gl_FragCoord.xy/u_res; vec4 a=texture(u_ra,s), b=texture(u_rb,s); vec4 m=mix(a,b,.45);
      r=r*(1.-m.a)+m.rgb; float gloss=mix(.16,.92,pow(1.-ndv,2.2))*max(N.y,0.)*refl; c+=r*gloss*mix(.45,1.,ao);
    }
    c+=e*1.1;
  } else {
    float key=max(dot(N,normalize(vec3(-.55,.76,.34))),0.), s=clamp(mix(.30,1.,ao)*(.42+.66*key),0.,1.);
    c=base*mix(cShade,vec3(1.),s); c=mix(c,c*mix(cWarmA,cWarmB,.5)*1.25,clamp(under*.9,0.,.6));
    if(block) c=mix(c,room(p,reflect(-V,N)),F*.55*ao);
    else { vec2 q=gl_FragCoord.xy/u_res; vec4 m=mix(texture(u_ra,q),texture(u_rb,q),.45); float gloss=mix(.16,.75,pow(1.-ndv,2.2))*max(N.y,0.)*refl; c=mix(c,m.rgb/max(m.a,1e-3),gloss*m.a); if(k==5) c=mix(c,cShade,cool*.35*ao); }
    float w=max(lit.r,max(lit.g,lit.b)); vec3 tint=lit/max(w,1e-4); c*=mix(vec3(1.),tint,clamp(w*1.1,0.,.72));
    float ew=max(e.r,max(e.g,e.b)); c=mix(c,e/max(ew,1e-4),clamp(ew*1.05,0.,1.));
  }
  float h=haze(dist); if(wall||k==4) h=max(h,smoothstep(.080,.038,1./dist)); c=mix(c,sky(-V),h); e*=(1.-h)*(1.-h);
  o0=vec4(min(c,vec3(2.)),u_mir>.5?1.:min(.5/dist,1.)); o1=vec4(min(e,vec3(1.6)),1.);
}`,ue=`#version 300 es
precision highp float;
layout(location=0) in vec3 a_p; layout(location=1) in vec3 a_q; layout(location=2) in vec4 a_t; layout(location=3) in vec3 a_k; layout(location=4) in vec3 a_o; layout(location=5) in vec3 a_n; // 兩端；兩端的（時間、冷暖）；種類、粗細、頭尾；前一點與後一點
uniform mat4 u_vp; uniform vec3 u_eye; uniform float u_mir, u_asp, u_z, u_f, u_min, u_dark;
flat out vec4 v_ab, v_t, v_w, v_k, v_c;
vec2 flatten(vec3 p){ p.z+=u_z; if(u_mir>.5) p.y=${(2*i).toFixed(2)}-p.y; vec4 c=u_vp*vec4(p,1.); return c.xy/max(c.w,.1)*vec2(u_asp,1.); }
void main(){ // 光是一節一節的膠囊：從哪個方向看都是圓的，正對著鏡頭也不會打結
  vec3 p=a_p, q=a_q; p.z+=u_z; q.z+=u_z; if(u_mir>.5){ p.y=${(2*i).toFixed(2)}-p.y; q.y=${(2*i).toFixed(2)}-q.y; }
  vec4 A=u_vp*vec4(p,1.), B=u_vp*vec4(q,1.), t=a_t; const float N=.10; gl_Position=vec4(2.,2.,2.,1.); v_ab=v_t=v_w=v_c=vec4(0.); v_k=vec4(a_k.xy,1.,1.);
  if(A.w<N&&B.w<N) return;
  if(A.w<N){ float k=(N-A.w)/(B.w-A.w); A=mix(A,B,k); t.xz=mix(t.xz,t.yw,k); } else if(B.w<N){ float k=(N-B.w)/(A.w-B.w); B=mix(B,A,k); t.yw=mix(t.yw,t.xz,k); }
  vec2 w=(a_k.x>.5?.050:u_dark>.5?.115:.140)*a_k.y*u_f/max(vec2(A.w,B.w),2.6), far=vec2(length(p-u_eye),length(q-u_eye)), v=min(vec2(1.),w/u_min)*exp(-pow(max(far-9.,0.)/15.5,vec2(1.6)))*(1.-smoothstep(vec2(17.),vec2(27.5),far)); w=max(w,u_min);
  v*=smoothstep(.25,1.6,vec2(A.w,B.w))*(1.-t.zw*smoothstep(vec2(.080),vec2(.038),1./far)); // 貼到鏡頭前面的淡掉；伸到牆上的那一頭跟著牆一起溶進遠處
  vec2 r=vec2(u_asp,1.), a=A.xy/A.w*r, b=B.xy/B.w*r, d=b-a; float L=length(d), m=max(w.x,w.y); d=L>1e-6?d/L:vec2(1.,0.);
  bool end=(gl_VertexID&1)==1; vec4 E=end?B:A; vec2 s=(end?b+d*m:a-d*m)+vec2(-d.y,d.x)*(gl_VertexID>1?m:-m);
  { vec2 o=a-flatten(a_o), n=flatten(a_n)-b; float lo=length(o), ln=length(n); bool head=mod(a_k.z,2.)>.5, tail=a_k.z>1.5; if(!head) v_c.xy=d+(lo>1e-6?o/lo:d); if(!tail) v_c.zw=d+(ln>1e-6?n/ln:d); }
  v_ab=vec4(a,b); v_t=t; v_w=vec4(w,v); v_k.zw=vec2(A.w,B.w); gl_Position=vec4(s/r*E.w,E.z,E.w);
}`,de=`#version 300 es
precision highp float; flat in vec4 v_ab, v_t, v_w, v_k, v_c;
uniform vec3 cCoolA, cCoolB, cWarmA, cWarmB, cCore; uniform float u_dark, u_mode, u_asp, u_age, u_near; uniform vec2 u_res;
layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
void main(){
  vec2 q=(gl_FragCoord.xy/u_res*2.-1.)*vec2(u_asp,1.), d=v_ab.zw-v_ab.xy; float h=clamp(dot(q-v_ab.xy,d)/max(dot(d,d),1e-10),0.,1.), r=mix(v_w.x,v_w.y,h), x=length(q-v_ab.xy-d*h)/r;
  if(x>1.||(u_mode>.5&&u_dark<.5&&(dot(q-v_ab.xy,v_c.xy)<0.||dot(q-v_ab.zw,v_c.zw)>0.))) discard;
  float thin=min(1.,.030*r*r*u_res.y*u_res.y*.5); // 線芯細到不足一個點時放寬一點、亮度跟著降，遠處才不會斷成一節一節
  float f=mix(v_w.z,v_w.w,h), dt=u_age-mix(v_t.x,v_t.y,h), on=step(0.,dt), warm=mix(v_t.z,v_t.w,h); vec3 c, e; float w;
  if(v_k.x>.5){ // 八顆核心連到塊的細線
    float hold=v_k.x-1.; w=on*smoothstep(0.,.05,dt)*(dt<hold?1.:exp(-(dt-hold)*5.))*exp(-x*x*9.)*(1.-smoothstep(.8,1.,x))*f;
    c=mix(cWarmA,cWarmB,.6); e=cWarmA*w*.30; if(u_dark<.5) c=cWarmA; else c*=.85; w*=u_dark>.5?1.:.62;
  } else {
    float head=on*exp(-dt*5.5)*smoothstep(-.01,.05,dt), glow=on*smoothstep(-.01,.05,dt)*(.86*exp(-dt*2.2)+.10*exp(-dt*.8))+(v_k.x<-.5?.018:0.), z=x*(1.15-.15*head), core=exp(-z*z*46.*thin)*sqrt(thin), halo=exp(-z*z*7.)*(1.-smoothstep(.75,1.,x)), young=clamp(glow*1.4+head,0.,1.);
    vec3 a=mix(cCoolA,cWarmA,warm), b=mix(cCoolB,cWarmB,warm);
    if(u_dark>.5){ c=mix(mix(a,b,young),cCore,head*.7)*core*(glow*1.35+head*.75)+a*halo*(glow*.16+head*.30); c*=f; w=1.; e=(a*core*glow*.55+mix(a,b,.5)*(core+halo*.35)*head*.62)*f; if(u_mode>1.5) w=min(1.,core*glow); }
    else { c=mix(a,b,core*.2*young); w=clamp(core*(glow*1.5+head*1.6)+halo*(glow*.07+head*.3),0.,1.)*f; e=a*(core*glow*.32+(core+halo*.35)*head*.8)*f; }
  }
  // 深色取較亮的、淺色取較深的，倒影照一般的疊法
  float close=min(.5/mix(v_k.z,v_k.w,h),1.);
  if(u_mode<.5){ c=v_k.x>.5?c*w:c; o0=vec4(c,close*step(.05,max(c.r,max(c.g,c.b)))); } else if(u_mode<1.5) o0=u_near>.5?vec4(0.,0.,0.,close*step(.05,w)):vec4(c*w,w); else o0=u_dark>.5?vec4(v_k.x<.5?c:c*w,w)*.45:vec4(c*w,w)*.6;
  o1=vec4(min(e,vec3(1.6)),1.);
}`,et=`#version 300 es
precision highp float; out vec2 v_uv; void main(){ vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2); v_uv=p; gl_Position=vec4(p*2.-1.,0.,1.); }`,tt=`#version 300 es
precision highp float; in vec2 v_uv; ${F}
uniform vec3 u_ri, u_up, u_fw; uniform float u_f, u_asp; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
void main(){ vec2 q=v_uv*2.-1.; vec3 d=normalize(u_fw+u_ri*q.x*u_asp/u_f+u_up*q.y/u_f); o0=vec4(sky(d),.008); o1=vec4(0.); }`,nt=`#version 300 es
precision highp float; in vec2 v_uv; uniform sampler2D u_a; uniform vec2 u_px; out vec4 o;
void main(){ vec2 h=u_px*.5; o=(texture(u_a,v_uv)*4.+texture(u_a,v_uv-h)+texture(u_a,v_uv+h)+texture(u_a,v_uv+vec2(h.x,-h.y))+texture(u_a,v_uv-vec2(h.x,-h.y)))/8.; }`,rt=`#version 300 es
precision highp float; in vec2 v_uv; uniform sampler2D u_a, u_b; uniform vec2 u_px; uniform float u_mix, u_keep; out vec4 o;
void main(){ vec2 h=u_px*.5; vec4 s=texture(u_a,v_uv+vec2(-h.x*2.,0.))+texture(u_a,v_uv+vec2(h.x*2.,0.))+texture(u_a,v_uv+vec2(0.,h.y*2.))+texture(u_a,v_uv-vec2(0.,h.y*2.))
 +2.*(texture(u_a,v_uv+h)+texture(u_a,v_uv-h)+texture(u_a,v_uv+vec2(h.x,-h.y))+texture(u_a,v_uv-vec2(h.x,-h.y))); o=s/12.*u_mix+texture(u_b,v_uv)*u_keep; }`,it=`#version 300 es
precision highp float; in vec2 v_uv; uniform sampler2D u_a; uniform vec2 u_px; uniform float u_k, u_most, u_step; out vec4 o;
float blur(float d){ return min(max(abs(1./max(d,.3)-1./6.2)-.036,0.)*u_k,u_most); } // 對焦在走道中段；離得越近、越遠就越糊
void main(){ // 晶片很小，像微距鏡頭那樣只有一段是清楚的。照黃金角繞圈取樣，亮的地方會散成一顆一顆的光點
  vec4 c=texture(u_a,v_uv); float dc=.5/max(c.a,.008), sc=blur(dc), n=1., near=0., r=u_step; vec3 sum=c.rgb; vec2 p=vec2(1.,0.); const mat2 turn=mat2(-.7373688,.6754903,-.6754903,-.7373688);
  for(int i=0;i<72;i++){ if(r>=u_most) break; p=turn*p; vec4 s=texture(u_a,v_uv+p*r*u_px); float ds=.5/max(s.a,.008), ss=blur(ds); if(ds>dc) ss=min(ss,sc*2.); float m=smoothstep(r-.5,r+.5,ss); sum+=mix(sum/n,s.rgb,m); near+=m*step(ds,dc-.4); n+=1.; r+=u_step/r; }
  o=vec4(sum/n,max(smoothstep(.3,1.4,sc),smoothstep(.02,.30,near/n)));
}`,at=`#version 300 es
precision highp float; in vec2 v_uv; uniform sampler2D u_a, u_b, u_c; uniform float u_dark, u_tall, u_clean, u_lens; uniform vec3 cBg; out vec4 o;
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
void main(){
  /* 字的那一邊留乾淨：橫的留左邊，直的留上面；上下緣跟頁面接起來 */
  float side=mix(smoothstep(.36,.50,v_uv.x),smoothstep(.62,.44,v_uv.y),u_tall), m=mix(1.,side,u_clean);
  m*=smoothstep(0.,.13,v_uv.y)*mix(smoothstep(1.,.88,v_uv.y),1.,u_tall);
  vec3 c=cBg;
  if(m>0.){
    vec3 s=textureLod(u_a,v_uv,0.).rgb, b=textureLod(u_b,v_uv,0.).rgb;
    if(u_lens>0.){vec4 soft=textureLod(u_c,v_uv,0.);s=mix(s,soft.rgb,soft.a*u_lens);}
    if(u_dark>.5){ c=(s+b*.40)*mix(m*m,m,.35); c=1.-exp(-c*1.15); c+=cBg*(1.-m); } // 先淡再曝光：亮的地方暗下去時還是藍的，不會變成一片灰
    else { float w=max(b.r,max(b.g,b.b)); vec3 t=b/max(w,1e-4); c=min(s,vec3(1.))*mix(vec3(1.),mix(t,vec3(1.),.25),clamp(w*.36,0.,.5)); c=mix(cBg,c,m); }
  }
  c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));
  o=vec4(c+(hash(gl_FragCoord.xy)-.5)/255.,1.);
}`,ot=()=>{let e=document.createElement(`canvas`);return e.width=e.height=1,e.getContext(`2d`,{willReadFrequently:!0})};function st(e,t,n={}){let r=getComputedStyle(e),i=ot(),a=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,o=(e,t)=>{i.clearRect(0,0,1,1),i.fillStyle=t,i.fillStyle=n[e]||r.getPropertyValue(e).trim()||t,i.fillRect(0,0,1,1);let[o,s,c]=i.getImageData(0,0,1,1).data;return[a(o/255),a(s/255),a(c/255)]},s=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),c=o(`--c-bg`,t?`#05080F`:`#F1F4F8`),l=o(`--c-raised`,t?`#121B2C`:`#E4EAF2`),u=o(`--elsa-accent`,`#2F53A0`),d=o(`--elsa-accent-lt`,`#BFE0FF`),f=o(`--elsa-info`,`#3FA9C4`),p=o(`--elsa-hot`,`#E0664C`),m=o(`--elsa-warn`,`#F5BE68`),h=o(`--sky-halo`,t?`#3E86D8`:`#8FB2DC`),g=o(`--topic-hpc`,t?`#8FB4FF`:`#2F53A0`);return t?{cBg:c,cFloor:s(c,l,.35),cBase:s(l,h,.2),cCoolA:s(h,g,.45),cCoolB:d,cWarmA:p,cWarmB:m,cRim:s(h,d,.35),cShade:c,cHalo:h,cCore:o(`--c-core`,`#FFFFFF`)}:{cBg:c,cFloor:c,cBase:o(`--c-surface`,`#FFFFFF`),cCoolA:s(u,f,.18),cCoolB:s(f,d,.35),cWarmA:p,cWarmB:m,cRim:s(d,u,.2),cShade:s(s(h,u,.25),c,.12),cHalo:h,cCore:o(`--c-core`,`#0D1524`)}}var ct=[{most:24e5,dpr:2,msaa:4,glow:6,lens:1.45},{most:15e5,dpr:1.5,msaa:4,glow:5,lens:1.45},{most:9e5,dpr:1.25,msaa:2,glow:5,lens:1.6},{most:5e5,dpr:1,msaa:2,glow:4,lens:0}];function lt(O,k={}){let F=document.createElement(`canvas`);F.setAttribute(`aria-hidden`,`true`),F.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none`,getComputedStyle(O).position===`static`&&(O.style.position=`relative`);let ot={dispose(){},pause(){},resume(){},setProgress(){},seek(){},ready:Promise.resolve(!1),stats:()=>null},lt=e=>{console.warn(`cpugpu-page：${e}，改放靜態圖`),queueMicrotask(()=>O.dispatchEvent(new CustomEvent(`fx:gone`,{detail:e})))},I=F.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});if(!I)return lt(`沒有 WebGL2`),ot;let L=I.getExtension(`EXT_color_buffer_float`)||I.getExtension(`EXT_color_buffer_half_float`)?[I.RGBA16F,I.RGBA,I.HALF_FLOAT]:[I.RGBA8,I.RGBA,I.UNSIGNED_BYTE],R=I.getExtension(`EXT_color_buffer_float`)?[I.R11F_G11F_B10F,I.RGB,I.HALF_FLOAT]:[...L],z=(e,t)=>{let n=I.createProgram(),r=[[I.VERTEX_SHADER,e],[I.FRAGMENT_SHADER,t]].map(([e,t])=>{let r=I.createShader(e);return I.shaderSource(r,t),I.compileShader(r),I.attachShader(n,r),r});return I.linkProgram(n),{p:n,parts:r,u:{}}},B={box:z(ce,le),line:z(ue,de),sky:z(et,tt),down:z(et,nt),up:z(et,rt),lens:z(et,it),out:z(et,at)};for(let[e,t]of Object.entries(B)){if(!I.getProgramParameter(t.p,I.LINK_STATUS)){let n=[I.getProgramInfoLog(t.p),...t.parts.map(e=>I.getShaderInfoLog(e))].filter(Boolean).join(`
`);return I.isContextLost()||console.error(e,n),lt(`著色器 ${e} 編不過`),ot}let n=I.getProgramParameter(t.p,I.ACTIVE_UNIFORMS);for(let e=0;e<n;e++){let{name:n}=I.getActiveUniform(t.p,e);t.u[n.replace(`[0]`,``)]=I.getUniformLocation(t.p,n)}t.parts.forEach(e=>I.deleteShader(e))}let ut=new Float32Array(2352),dt=(()=>{let{v:e,idx:t}=oe(3),n=I.createVertexArray(),r=I.createBuffer(),i=I.createBuffer(),a=I.createBuffer();I.bindVertexArray(n),I.bindBuffer(I.ARRAY_BUFFER,r),I.bufferData(I.ARRAY_BUFFER,e,I.STATIC_DRAW);for(let e of[0,1])I.enableVertexAttribArray(e),I.vertexAttribPointer(e,3,I.FLOAT,!1,24,e*12);I.bindBuffer(I.ELEMENT_ARRAY_BUFFER,i),I.bufferData(I.ELEMENT_ARRAY_BUFFER,t,I.STATIC_DRAW),I.bindBuffer(I.ARRAY_BUFFER,a),I.bufferData(I.ARRAY_BUFFER,ut.byteLength,I.DYNAMIC_DRAW);for(let e of[2,3,4])I.enableVertexAttribArray(e),I.vertexAttribDivisor(e,1),I.vertexAttribPointer(e,4,I.FLOAT,!1,48,(e-2)*16);return{buf:a,draw(e){I.bindVertexArray(n),I.drawElementsInstanced(I.TRIANGLES,t.length,I.UNSIGNED_SHORT,0,e)}}})(),en={},tn=(()=>{let e=[],r=S(11),i=[],a=(t,n,r,i,a)=>{let o=t.length-1;for(let s=0;s<o;s++)e.push(...t[s],...t[s+1],n(s/o),n((s+1)/o),r(s/o),r((s+1)/o),i,a,+!s+(s<o-1?0:2))};e.push(...Array(13).fill(0));let s=e=>Array.from({length:e+1},(t,n)=>n/e);for(let c=0;c<4;c++)for(let d=0;d<4;d++){let p=D(c,d),m=te[p][c],h=e.length/13,g=f[c][d],_=M(c,p),y=M(c+1,p),S=[],C=e=>[x(_[0],y[0],v(0,1,e)),x(_[1],y[1],v(0,1,e)),t/2-t*e],w=e=>m*(e<.4?A*e/.4:e<.6?x(A,re,(e-.4)/.2):x(re,1,(e-.6)/.4));for(let e=0;e<3;e++)a(s(20).map(t=>{let n=(e/3+(c+t)/4)*Math.PI*2;return b(C(t),[Math.cos(n)*.055,Math.sin(n)*.055,0])}),w,()=>0,e?0:-1,e?.8:1.25);let T=[...g.hit.map(e=>({hit:1,at:[-1.75,.8300000000000001,u(e)],face:[.5,.87,0]})),...g.miss.map(([,e,t])=>({hit:0,r:e,c:t,at:[n,l(e),u(t)],face:[-1,.05,0]}))];for(let e of T){let t=+!e.hit,n=b(e.at,e.face,.95),i=.08,c=.94,l=C(i),d=C(c),f=w(i),p=w(c),h=[l,b(l,[0,0,-.75]),b(n,[0,0,.2]),e.at],g=[e.at,b(n,[0,0,-.2]),b(d,[0,0,.75]),d];S.push({a:h,b:g,warm:t,ta:f,tb:p});for(let e=0;e<3;e++){let n=e?[(r()-.5)*.3,(r()-.5)*.3,(r()-.5)*.26]:[0,0,0],i=e*.018,o=e=>s(22).map(t=>b(ee(e,t),n,Math.sin(Math.PI*t)**2)),c=e?.62:.9;a(o(h),e=>x(f,m*A,e)+i*e,e=>t*v(.25,.95,e),0,c),a(o(g),e=>x(m*re,p,e)+i*(1-e),e=>t*v(.25,.95,1-e),0,c)}if(!e.hit&&e.r>0)for(let t=0;t<8;t++){let n=e.at[2]+(t-3.5)*.125,r=[1.9100000000000001+(t%2?.1:-.1),.15000000000000002,u(e.c)+(t-3.5)*.19],i=[2.345,e.at[1]-o+.03,n];a(s(12).map(e=>ee([r,b(r,[0,.55,0]),b(i,[-.16,-.5,0]),i],e)),e=>m*A+e*.05+t%3*.012,()=>1,1+m*.43999999999999995+.06,1)}}en[c*4+d]={out:S,trunk:C,pass:w,dur:m},i[c*4+d]=[h,e.length/13-h]}e.push(...Array(13).fill(0));let c=I.createBuffer();I.bindBuffer(I.ARRAY_BUFFER,c),I.bufferData(I.ARRAY_BUFFER,new Float32Array(e),I.STATIC_DRAW);let d=i.map(([e,t])=>{let n=I.createVertexArray();I.bindVertexArray(n);for(let[t,n,r]of[[0,3,0],[1,3,12],[2,4,24],[3,3,40],[4,3,-52],[5,3,64]])I.enableVertexAttribArray(t),I.vertexAttribDivisor(t,1),I.vertexAttribPointer(t,n,I.FLOAT,!1,52,e*52+r);return{vao:n,count:t}});return I.bindVertexArray(null),{draw(e){let{vao:t,count:n}=d[e];I.bindVertexArray(t),I.drawArraysInstanced(I.TRIANGLE_STRIP,0,4,n)}}})(),nn=I.createVertexArray(),rn=matchMedia(`(pointer: coarse)`).matches,V=k.quality??0,H=0,U=0,W=null,G=!1,an=(e,t,n)=>{let r=I.createTexture();I.bindTexture(I.TEXTURE_2D,r),I.texImage2D(I.TEXTURE_2D,0,n[0],e,t,0,n[1],n[2],null);for(let[e,t]of[[I.TEXTURE_MIN_FILTER,I.LINEAR],[I.TEXTURE_MAG_FILTER,I.LINEAR],[I.TEXTURE_WRAP_S,I.CLAMP_TO_EDGE],[I.TEXTURE_WRAP_T,I.CLAMP_TO_EDGE]])I.texParameteri(I.TEXTURE_2D,e,t);return r},on=e=>{let t=I.createFramebuffer();return I.bindFramebuffer(I.FRAMEBUFFER,t),I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,e,0),t};function sn(){W&&=(W.bufs.forEach(e=>I.deleteRenderbuffer(e)),W.tex.forEach(e=>I.deleteTexture(e)),W.fbo.forEach(e=>I.deleteFramebuffer(e)),null)}function cn(){sn();let e=ct[V],t={bufs:[],tex:[],fbo:[]},n=(e,n,r)=>{let i=an(e,n,r);t.tex.push(i);let a=on(i);return t.fbo.push(a),{t:i,f:a,w:e,h:n}},r=e=>I.getInternalformatParameter(I.RENDERBUFFER,e,I.SAMPLES)?.[0]??0,i=Math.min(e.msaa,r(L[0]),r(R[0]),r(I.DEPTH_COMPONENT24)),a=I.createFramebuffer();t.fbo.push(a),I.bindFramebuffer(I.FRAMEBUFFER,a);for(let[e,n]of[[I.COLOR_ATTACHMENT0,L[0]],[I.COLOR_ATTACHMENT1,R[0]],[I.DEPTH_ATTACHMENT,I.DEPTH_COMPONENT24]]){let r=I.createRenderbuffer();t.bufs.push(r),I.bindRenderbuffer(I.RENDERBUFFER,r),I.renderbufferStorageMultisample(I.RENDERBUFFER,i,n,H,U),I.framebufferRenderbuffer(I.FRAMEBUFFER,e,I.RENDERBUFFER,r)}if(I.drawBuffers([I.COLOR_ATTACHMENT0,I.COLOR_ATTACHMENT1]),I.checkFramebufferStatus(I.FRAMEBUFFER)!==I.FRAMEBUFFER_COMPLETE){if(L[0]!==I.RGBA8){for(let e of[L,R])e.splice(0,3,I.RGBA8,I.RGBA,I.UNSIGNED_BYTE);return W=t,cn()}lt(`中間的圖建不起來`),G=!0,sa(!1)}let o=[n(H,U,L),n(H,U,R)],s=e=>[Math.max(2,H>>e),Math.max(2,U>>e)],c=n(...s(1),L);{let e=I.createRenderbuffer();t.bufs.push(e),I.bindRenderbuffer(I.RENDERBUFFER,e),I.renderbufferStorage(I.RENDERBUFFER,I.DEPTH_COMPONENT16,c.w,c.h),I.framebufferRenderbuffer(I.FRAMEBUFFER,I.DEPTH_ATTACHMENT,I.RENDERBUFFER,e)}let l=[2,3,4,3,2].map(e=>n(...s(e),L)),u=Array.from({length:e.glow},(e,t)=>({a:n(...s(t+1),R),b:n(...s(t+1),R)})),d=[n(...s(1),L),n(...s(1),L)];W={...t,main:a,flat:o,mirror:c,soft:l,glow:u,lens:d}}function ln(){let e=O.getBoundingClientRect(),t=ct[V],n=Math.min(devicePixelRatio||1,k.maxDpr??t.dpr),r=k.maxDpr?n:Math.min(n,Math.sqrt(t.most/Math.max(1,e.width*e.height))),i=Math.max(2,Math.round(e.width*r)),a=Math.max(2,Math.round(e.height*r));return i===H&&a===U&&W?!1:(H=F.width=i,U=F.height=a,cn(),!0)}let un=!0,K={},dn=()=>k.theme??O.closest(`[data-theme]`)?.dataset.theme??`dark`,er=()=>{un=dn()!==`light`,K=st(O,un,k.colors)};er();let tr=[0,0],nr=[0,0],rr=0;function ir(e){let n=H/U,r=n<1.15,i=e/18*Math.PI*2,a=y(rr)*.35+rr*.65,o=r?1.36:2.3*Math.min(1,n/1.75),s=r?-.55:0,c=(r?-.22:.2)-a*.03,l=e/18*4-.32+a*1.7,u=[-2.72+.1*Math.sin(i)+a*.75+nr[0]*.12,2.42+.06*Math.sin(i+1)-a*.62-nr[1]*.08,-l*t],d=Math.atan(s*n/o)+nr[0]*.012,f=Math.atan(c/o),p=w([-Math.sin(d),-Math.sin(f),-Math.cos(d)]),m=w(T(p,[0,1,0])),h=T(m,p),g=new Float32Array([m[0],h[0],-p[0],0,m[1],h[1],-p[1],0,m[2],h[2],-p[2],0,-E(m,u),-E(h,u),E(p,u),1]),_=1/-69.6;return{eye:u,fw:p,ri:m,up:h,f:o,asp:n,tall:r,at:l,vp:C(new Float32Array([o/n,0,0,0,0,o,0,0,0,0,70.4*_,-1,0,0,56*_,0]),g)}}let ar=(e,t,n,r,i,a,o,s,c,l,u,d,f)=>{e*=12;let p=ut;p[e]=t,p[e+1]=n,p[e+2]=r,p[e+3]=i,p[e+4]=a,p[e+5]=o,p[e+6]=s,p[e+7]=c,p[e+8]=l,p[e+9]=u,p[e+10]=d,p[e+11]=f},or=(e,t,n)=>e<0?0:e<.08?v(0,.08,e):e<t?1:Math.exp(-(e-t)/n),sr=new Float32Array(32),cr=new Float32Array(24),lr=new Float32Array(64),ur=new Float32Array(24),dr=new Float32Array(24),ei=0,ti=0,ni=[],ri=.2;function ii(e,n){let y=Math.floor(n.at)+7;ri=0;for(let t=Math.floor((e-Math.floor(y/4)*p)/m)-1,r=0;r<4;r++,t++){let r=(e-ne(t,y)+.8*(n.at-Math.floor(n.at)))/.75;ri+=Math.exp(-r*r)}ri=.24+.2*Math.min(1,ri);let S=[],C=[],w=[],{cCoolA:T,cCoolB:E,cWarmA:D,cWarmB:O}=K,k=(e,t)=>[0,1,2].map(n=>x(T[n]*.55+E[n]*.45,D[n]*.55+O[n]*.45,e)*t),M=+Math.floor(n.at),oe=e=>1/(1+.012*((e[0]-n.eye[0])**2+(e[2]-n.eye[2])**2)),F=0;ni=[],lr.fill(0),ur.fill(0),dr.fill(0);for(let n=M;n<M+11;n++){let i=j(n,e),p=g(n,4),m=-n*t,y=new Float32Array(14),T=new Float32Array(14).fill(1),E=[0,0],D=[1,1],O=[1,1],M=0,N=0;for(let t of[0,1]){let a=g(i.j-t,4),o=i.k-t,s=t?te[g(o,4)][p]:i.dur,c=t?e-ne(o,n):i.age,x=f[p][a],j=c-s*A,P=s*.43999999999999995;ni.push([p*4+a,m,c]);for(let e of x.hit){let t=or(j,P,.55);E[e]=Math.max(E[e],t),N=Math.max(N,or(j,P,.8)),j>0&&j<2.6&&C.push([r,m+u(e),j,Math.exp(-j*1.5),oe([r,0,m])]),t>.02&&S.push({p:[-1.8499999999999999,1.2,m+u(e)],r:3.2,c:k(0,t*.7),k:t})}for(let[e,n,i]of x.miss){let a=n*2+i,o=or(j,P+.1,.75);if(o>y[a]&&(y[a]=o,T[a]=_(j/P)),M=Math.max(M,or(j,P,.9)),o>.02&&S.push({p:[1.8,l(n),m+u(i)],r:3.6,c:k(1,o*2.1),k:o*1.1}),t)continue;let s=(c-ie)/h,f=(p*10+a)*.618;if(s<1&&(O[e]=1-v(.02,.26,s),D[e]=O[e],s>0)){let t=ae([2.9000000000000004,l(n),m+u(i)],[r,d,m+u(e)],s),a=v(-.25,-1.15,t[0]),o=v(0,.1,s);w.push({p:t,cool:a,show:o,seed:f,near:oe(t)}),S.push({p:b(t,[-.15,-.35,.2]),r:2.6,c:k(1-a,.75*o),k:.55*o}),D[e]=Math.max(D[e],v(.93,1,s))}}if(!t&&c<s){let{out:e,trunk:t,pass:n}=en[p*4+a],r=0;for(;r<1&&n(r)<c;)r+=.04;S.push({p:b(t(Math.min(1,r)),[0,0,m]),r:3.6,c:k(0,1.1),k:1.3});for(let{a:t,b:n,warm:r,ta:i,tb:a}of e){let e=c<s*A,o=e?(c-i)/(s*A-i):(c-s*re)/(a-s*re);o>.15&&o<.95&&S.push({p:b(ee(e?t:n,o),[0,0,m]),r:2.8,c:k(r*(e?o:1-o),.7*Math.sin(Math.PI*o)),k:.8})}}}lr.set([D[0],D[1],M,N],g(n,16)*4);for(let e=0;e<14;e++)ar(F++,2.9000000000000004,l(e>>1),m+u(e&1),c,a,o,s,0,y[e],0,y[e]>0?T[e]:0,(p*10+e)*.618%1);for(let e of[0,1])if(O[e]>.02){let t=O[e];ar(F++,r,d-o*(1-t),m+u(e),c*t,a*x(.9,1,t),o*t,s*x(.9,1,t),1,E[e],1,1,(p*.37+e*.21+i.j*.11)%1)}}w.sort((e,t)=>t.near-e.near),w.slice(0,se).forEach((e,t)=>{ar(F++,...e.p,c,a*.985,o*.985,s*.985,2,.16*e.show,e.cool,e.show,e.seed%1),dr.set([e.p[0],e.p[2],e.p[1]-o-i,e.show],t*4)}),ei=F,C.sort((e,t)=>t[3]*t[4]-e[3]*e[4]),C.slice(0,P).forEach((e,t)=>ur.set(e.slice(0,4),t*4));for(let e of S)e.k*=oe(e.p);S.sort((e,t)=>t.k-e.k),ti=Math.min(N,S.length);for(let e=0;e<ti;e++){let t=S[e],n=e>5?v(0,.25,t.k):1;sr.set([...t.p,t.r],e*4),cr.set(t.c.map(e=>e*n),e*3)}let ce=n.eye[2]-24;ar(F,r,-.15999999999999998,ce,.03,1.28,.3,32,3,0,1,0,0),ar(F+1,2.97,-.15999999999999998,ce,.03,1.66,.3,32,4,0,0,0,0),ar(F+2,0,-.5,ce,.01,60,.5,44,5,0,0,0,0)}let q=(e,t)=>{I.useProgram(e.p);for(let[n,r]of Object.entries(t)){let t=e.u[n];t!==void 0&&(typeof r==`number`?I.uniform1f(t,r):r.length===2?I.uniform2fv(t,r):r.length===3?I.uniform3fv(t,r):I.uniformMatrix4fv(t,!1,r))}},J=(e,t,n,r)=>{I.activeTexture(I.TEXTURE0+e),I.bindTexture(I.TEXTURE_2D,t),I.uniform1i(n.u[r],e)},ai=e=>{I.bindFramebuffer(I.FRAMEBUFFER,e.f),I.viewport(0,0,e.w,e.h)},oi=(e,t)=>{ai(t),q(B.down,{u_px:[1/t.w,1/t.h]}),J(0,e.t,B.down,`u_a`),I.drawArrays(I.TRIANGLES,0,3)},si=(e,t,n,r,i)=>{ai(n),q(B.up,{u_px:[1/e.w,1/e.h],u_mix:r,u_keep:i}),J(0,e.t,B.up,`u_a`),J(1,t.t,B.up,`u_b`),I.drawArrays(I.TRIANGLES,0,3)};function ci(e){if(G||I.isContextLost())return;let t=ir(e);ii(e,t),I.bindVertexArray(null),I.bindBuffer(I.ARRAY_BUFFER,dt.buf),I.bufferSubData(I.ARRAY_BUFFER,0,ut,0,(ei+3)*12);let n=+!!un,r=r=>{q(B.box,{...K,u_vp:t.vp,u_eye:r?[t.eye[0],2*i-t.eye[1],t.eye[2]]:t.eye,u_dark:n,u_end:ri,u_time:e,u_mir:+!!r,u_res:[H,U]});let a=B.box.u;J(0,r?null:W.soft[4].t,B.box,`u_ra`),J(1,r?null:W.soft[3].t,B.box,`u_rb`),I.uniform4fv(a.u_lp,sr),I.uniform3fv(a.u_lc,cr),I.uniform1i(a.u_ln,ti),I.uniform4fv(a.u_bay,lr),I.uniform4fv(a.u_rip,ur),I.uniform4fv(a.u_mv,dr)},a=(e,r,i)=>{let a=e?2:+!un;I.enable(I.BLEND),I.depthMask(!1),I.disable(I.CULL_FACE),I.blendFunc(I.ONE,e?I.ONE_MINUS_SRC_ALPHA:I.ONE),e&&un&&I.blendEquation(I.MAX),q(B.line,{...K,u_vp:t.vp,u_eye:t.eye,u_dark:n,u_mode:a,u_mir:+!!e,u_asp:t.asp,u_f:t.f,u_min:3/i,u_res:[r,i],u_near:0});let o=()=>{for(let e=ni.length-1;e>=0;e--){let[t,n,r]=ni[e];I.uniform1f(B.line.u.u_z,n),I.uniform1f(B.line.u.u_age,r),tn.draw(t)}};a===1?(I.drawBuffers([I.COLOR_ATTACHMENT0,I.NONE]),I.blendFuncSeparate(I.ONE,I.ONE_MINUS_SRC_ALPHA,I.ZERO,I.ONE),o(),I.colorMask(!1,!1,!1,!0),I.uniform1f(B.line.u.u_near,1),I.blendEquation(I.MAX),o(),I.colorMask(!0,!0,!0,!0),I.drawBuffers([I.NONE,I.COLOR_ATTACHMENT1]),o(),I.drawBuffers([I.COLOR_ATTACHMENT0,I.COLOR_ATTACHMENT1])):(a===0&&I.blendEquation(I.MAX),o()),I.blendEquation(I.FUNC_ADD),I.depthMask(!0),I.disable(I.BLEND)};I.enable(I.DEPTH_TEST),I.enable(I.CULL_FACE),I.disable(I.BLEND),I.depthMask(!0),ai(W.mirror),I.clearColor(0,0,0,0),I.clear(I.COLOR_BUFFER_BIT|I.DEPTH_BUFFER_BIT),I.frontFace(I.CW),r(!0),dt.draw(ei),a(!0,W.mirror.w,W.mirror.h),I.disable(I.DEPTH_TEST),I.disable(I.CULL_FACE),I.bindVertexArray(nn),oi(W.mirror,W.soft[0]),oi(W.soft[0],W.soft[1]),oi(W.soft[1],W.soft[2]),si(W.soft[2],W.soft[1],W.soft[3],.6,.4),si(W.soft[1],W.soft[0],W.soft[4],.45,.55),I.bindFramebuffer(I.FRAMEBUFFER,W.main),I.viewport(0,0,H,U),q(B.sky,{...K,u_dark:n,u_end:ri,u_ri:t.ri,u_up:t.up,u_fw:t.fw,u_f:t.f,u_asp:t.asp}),I.drawArrays(I.TRIANGLES,0,3),I.clear(I.DEPTH_BUFFER_BIT),I.enable(I.DEPTH_TEST),I.enable(I.CULL_FACE),I.frontFace(I.CCW),r(!1),dt.draw(ei+3),a(!1,H,U),I.disable(I.DEPTH_TEST),I.disable(I.CULL_FACE),I.bindFramebuffer(I.READ_FRAMEBUFFER,W.main),W.flat.forEach((e,t)=>{I.readBuffer(I.COLOR_ATTACHMENT0+t),I.bindFramebuffer(I.DRAW_FRAMEBUFFER,e.f),I.blitFramebuffer(0,0,H,U,0,0,H,U,I.COLOR_BUFFER_BIT,I.NEAREST)}),I.invalidateFramebuffer(I.READ_FRAMEBUFFER,[I.COLOR_ATTACHMENT0,I.COLOR_ATTACHMENT1,I.DEPTH_ATTACHMENT]),I.bindVertexArray(nn);let o=ct[V].lens;if(o){let[e,t]=W.lens,n=e.h/602;oi(W.flat[0],e),ai(t),q(B.lens,{u_px:[1/e.w,1/e.h],u_k:50*n,u_most:11*n,u_step:o*Math.max(.6,n)}),J(0,e.t,B.lens,`u_a`),I.drawArrays(I.TRIANGLES,0,3)}let s=W.flat[1];for(let{a:e}of W.glow)oi(s,e),s=e;for(let e=W.glow.length-2;e>=0;e--)si(s,W.glow[e].a,W.glow[e].b,1.12,1),s=W.glow[e].b;I.bindFramebuffer(I.FRAMEBUFFER,null),I.viewport(0,0,H,U),q(B.out,{u_dark:n,u_tall:+!!t.tall,u_clean:k.clean===!1?0:1,cBg:K.cBg}),J(0,W.flat[0].t,B.out,`u_a`),J(1,s.t,B.out,`u_b`),J(2,W.lens[1].t,B.out,`u_c`),I.uniform1f(B.out.u.u_lens,+!!o),I.drawArrays(I.TRIANGLES,0,3),I.bindVertexArray(null)}let li=matchMedia(`(prefers-reduced-motion: reduce)`),ui=()=>k.still??li.matches,Y=k.time??e,X=0,Z=0,di=!1,ea=!0,ta=0,na=0,ra=0,ia=1,Q=16.7,aa=0,oa=0,sa,ca=new Promise(e=>{sa=e}),la=()=>!G&&!di&&ea&&!document.hidden&&!ui();function ua(e){if(Z=0,!la())return;if(X&&e-X<9.3){Z=requestAnimationFrame(ua);return}let t=X?e-X:16.7;X=e,Y=g(Y+Math.min(t,100)/1e3,18),nr=nr.map((e,n)=>e+(tr[n]-e)*Math.min(1,t/350)),rr+=(oa-rr)*Math.min(1,t/140);let n=performance.now();if(ln(),ci(Y),aa+=(performance.now()-n-aa)*.08,t<200&&(Q+=(t-Q)*.06,na++),k.quality===void 0&&na>45&&(Q>(rn?36:22)?ta++:ta=Math.max(0,ta-2),(ra=V&&ia&&Q<18?ra+t:0)>6e3&&(ra=0,na=0,ia=2,V--,sn(),H=0),ta>25)){if(ta=0,na=0,ia>1&&(ia=0),V<ct.length-1)V++,sn(),H=0;else if(Q>50){da(),G=!0,lt(`太慢`);return}}sa(!0),Z=requestAnimationFrame(ua)}let da=()=>{cancelAnimationFrame(Z),Z=0,X=0},eo=()=>{Z||G||(rr=oa,ln(),ci(Y))},$=()=>{G||(la()?Z||=(X=0,requestAnimationFrame(ua)):(da(),ui()&&(Y=k.time??e,eo(),sa(!0))))},to=e=>{if(e.pointerType===`touch`)return;let t=O.getBoundingClientRect();tr=[_((e.clientX-t.left)/t.width*2-1,-1,1),_((e.clientY-t.top)/t.height*2-1,-1,1)]},no=()=>{tr=[0,0]},ro=e=>{e.preventDefault(),da(),G=!0,sa(!1),lt(`顯示晶片把畫布收走了`)},io=new ResizeObserver(()=>{!Z&&!G&&W&&ln()&&ci(Y)}),ao,oo=new IntersectionObserver(e=>{ea=e[e.length-1].isIntersecting,clearTimeout(ao),ea||(ao=setTimeout(()=>{G||sn()},4e3)),$()},{rootMargin:`80px`}),so=new MutationObserver(()=>{er(),!Z&&!G&&W&&ci(Y)});for(let e=O;e;e=e.parentElement)so.observe(e,{attributes:!0,attributeFilter:[`data-theme`]});return F.addEventListener(`webglcontextlost`,ro),document.addEventListener(`visibilitychange`,$),li.addEventListener(`change`,$),k.interactive!==!1&&(O.addEventListener(`pointermove`,to),O.addEventListener(`pointerleave`,no)),O.append(F),io.observe(O),oo.observe(O),ln(),$(),{ready:ca,pause(){di=!0,da()},resume(){di=!1,$()},setProgress(e){li.matches&&k.still===void 0||(oa=_(e),!Z&&W&&ea&&eo())},seek(e){Y=g(e,18),rr=oa,ln(),ci(Y)},stats:()=>({fps:+(1e3/Q).toFixed(1),frame:+Q.toFixed(2),cpu:+aa.toFixed(2),tier:V,width:H,height:U}),dispose(){da(),G=!0,clearTimeout(ao),io.disconnect(),oo.disconnect(),so.disconnect(),document.removeEventListener(`visibilitychange`,$),li.removeEventListener(`change`,$),O.removeEventListener(`pointermove`,to),O.removeEventListener(`pointerleave`,no),F.removeEventListener(`webglcontextlost`,ro),sn(),F.remove(),I.getExtension(`WEBGL_lose_context`)?.loseContext()}}}export{lt as mount};