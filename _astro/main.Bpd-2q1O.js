var e=2.56,t=1.08,n=.84,r=.43,i=.225,a={x:-2.35,z:-.75},o={x:5.1,z:-.35},s=(e,r,i)=>[a.x+r-3.5,n+e*t,a.z+i-.5],c=(e,r)=>[o.x+r-.5,n+e*t,o.z],l=[[[[0],[1,5,1]],[[0],[1]],[[0],[1,2,1]]],[[[1],[0,3,1]],[[1],[0,6,1]],[[1],[0,1,1]]],[[[0],[1]],[[0,4,1],[1,7,1]],[[0,0,1],[1,5,1]]],[[[1],[0,2,1]],[[1],[0,5,1]],[[1],[0]]],[[[-1,5,1],[-1,1,1]],[[-1,4,1],[-1,0,1]],[[-1,6,1],[-1,2,1]]],[[[-1,7,1],[-1,3,1]],[[-1,6,1],[-1,2,0]],[[-1,5,1],[-1,0,1]]]],u=e=>(e%13+13)%13,d=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),f=(e,t,n)=>{let r=d((n-e)/(t-e));return r*r*(3-2*r)},p=e=>(e=d(e))*e*e*(e*(6*e-15)+10),m=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],h=(e,t)=>{let n=1-t,r=n*n*n,i=3*n*n*t,a=3*n*t*t,o=t*t*t;return[0,1,2].map(t=>r*e.p[0][t]+i*e.p[1][t]+a*e.p[2][t]+o*e.p[3][t])},g=e=>()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},_=(e,t)=>{let n=new Float32Array(16);for(let r=0;r<4;r++)for(let i=0;i<4;i++)n[r*4+i]=e[i]*t[r*4]+e[4+i]*t[r*4+1]+e[8+i]*t[r*4+2]+e[12+i]*t[r*4+3];return n},v=e=>{let t=Math.hypot(...e)||1;return e.map(e=>e/t)},y=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],b=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],ee=(e,t,n=[0,1,0])=>{let r=v(m(e,t,-1)),i=v(y(n,r)),a=y(r,i);return new Float32Array([i[0],a[0],r[0],0,i[1],a[1],r[1],0,i[2],a[2],r[2],0,-b(i,e),-b(a,e),-b(r,e),1])},x=(e,t,n,r)=>{let i=1/Math.tan(e/2),a=1/(n-r);return new Float32Array([i/t,0,0,0,0,i,0,0,0,0,(r+n)*a,-1,0,0,2*r*n*a,0])},te=(e,t,n)=>new Float32Array([1/e,0,0,0,0,1/e,0,0,0,0,-2/(n-t),0,0,0,-(n+t)/(n-t),1]);function ne(){let e=e=>[2.86+.2*Math.cos(e*2.1),n+(e-.5)*t,.6+.22*Math.sin(e*2.1)],a=[],o=[],u=[],d=0;for(let t=0;t<3;t++){let n=e(0);a.push({p:[[2.66,-.26,3.5],[2.66,-.2,1.9],m(n,[0,-.42,.25]),n],t0:d,t1:d+.32,ease:1,m0:.06,m1:.06,enter:1}),d+=.32;for(let n=0;n<6;n++){let f=l[n][t],p=f.some(e=>e.length>1),h=.26,g=p?.26:.1,_=.26,v=e(n),y=e(n+1);f.forEach((e,t)=>{let[l,f,p]=e,b=e.length===1,ee=b?c(n,l):s(n,f,p),x=b?l?`front`:`left`:p===1?`front`:`top`,te={front:[.25,.25,.94],left:[-.94,.1,.33],top:[.5,.85,.2]}[x],ne=m(ee,[x===`left`?-.43:0,x===`top`?i:0,x===`front`?r:0],.7),S=Math.abs(ne[0]-v[0]),C=b?1:-1,w=x===`front`?.75+S*.16:.6,re=Math.min(2.6,S*.42),ie=(t?.5:.1)+S*.09,ae=m(m(ne,te,w),[-C*re*.75,0,0]),oe=+!b;a.push({p:[v,m(v,[C*(.1+S*.05),.5,ie*.6]),m(ae,[0,-.06,0]),ne],t0:d,t1:d+h,ease:1,m0:.06,m1:oe,inside:1}),a.push({p:[ne,m(ae,[0,.2,0]),m(y,[C*(.1+S*.05),-.5,ie*.6]),y],t0:d+h+g,t1:d+h+g+_,ease:-1,m0:oe,m1:.06,inside:1}),o.push({at:d+h,hold:g+.04,hit:b,f:n,way:l,ix:f,iz:p,pos:ee}),!b&&l>=0&&u.push({t0:d+h+g+.15,f:n,way:l,src:(n*2+p)*8+f,from:ee,to:c(n,l)})}),d+=h+g+_}let f=e(6);a.push({p:[f,m(f,[0,.4,0]),m(f,[.02,.8,0]),m(f,[.12,1.25,0])],t0:d,t1:d+.4,ease:0,m0:.06,m1:0,fade:1}),d+=.2}let f=13/d;for(let e of a)e.t0*=f,e.t1*=f;for(let e of o)e.at*=f,e.hold*=f;for(let e of u)e.t0*=f,e.t1=e.t0+3;return{threads:a,jobs:o,moves:u}}function S(e,t){let n=p((t-.08)/.84),r=.5*f(0,.18,t)*(1-f(.86,1,t)),i=Math.sin(Math.PI*d(n))*.55;return[e.from[0]+(e.to[0]-e.from[0])*n,e.from[1]+r,e.from[2]+(e.to[2]-e.from[2])*f(.25,.8,n)+i]}function C(e){let t=[],n=[],r=2*e+2,i=t=>t<=e?[-1,-45+45*t/e]:[1,45*(t-e-1)/e];for(let e=0;e<3;e++)for(let a of[-1,1]){let o=t.length/6;for(let n=0;n<r;n++)for(let o=0;o<r;o++){let[r,s]=i(n),[c,l]=i(o),u=[0,0,0],d=[0,0,0];u[e]=a,d[e]=a,u[(e+1)%3]=r,d[(e+1)%3]=Math.tan(s*Math.PI/180),u[(e+2)%3]=c,d[(e+2)%3]=Math.tan(l*Math.PI/180),t.push(...u,...v(d))}for(let e=0;e<r-1;e++)for(let t=0;t<r-1;t++){let i=o+e*r+t,s=i+r;n.push(...a>0?[i,s,i+1,s,s+1,i+1]:[i,i+1,s,s,i+1,s+1])}}return{v:new Float32Array(t),idx:new Uint16Array(n)}}var w=`float ss(float a, float b, float x){ x=clamp((x-a)/(b-a),0.,1.); return x*x*(3.-2.*x); }
#define smoothstep ss`,re=10,ie=256,ae=`#version 300 es
precision highp float;
layout(location=0) in vec3 a_c; layout(location=1) in vec3 a_n;
layout(location=2) in vec4 i0; layout(location=3) in vec4 i1; layout(location=4) in vec4 i2;
uniform mat4 u_vp;
centroid out vec3 v_p, v_n, v_l; flat out vec4 v_a; flat out vec3 v_h; flat out float v_k;
void main(){
  vec3 l = a_c*(i1.xyz-i0.w)+a_n*i0.w, p = l+i0.xyz;
  v_p=p; v_n=a_n; v_l=l; v_a=i2; v_h=i1.xyz; v_k=i1.w;
  gl_Position = u_vp*vec4(p,1.);
}`,oe=`#version 300 es
precision highp float; precision highp sampler2DShadow;
${w}
centroid in vec3 v_p, v_n, v_l; flat in vec4 v_a; flat in vec3 v_h; flat in float v_k;
uniform vec3 u_eye, u_sun; uniform float u_dark, u_time; uniform mat4 u_sm; uniform sampler2DShadow u_sh, u_soft;
uniform vec4 u_lp[${re}]; uniform vec3 u_lc[${re}]; uniform int u_ln; uniform vec2 u_act;
uniform vec3 cBg, cBase, cCoolA, cCoolB, cWarmA, cWarmB, cRim, cShade, cFloor;
uniform vec4 u_host, u_gpu, u_hs, u_gs; // 兩座塔與兩片底板的位置：中心、半寬
layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
float hash(vec3 p){ p=fract(p*.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); }
float into(vec2 p, vec4 b){ vec2 d=b.zw-abs(p-b.xy); return min(d.x,d.y); }           // 在裡面多深
float off(vec2 p, vec4 b, float r){ vec2 d=abs(p-b.xy)-b.zw+r; return length(max(d,0.))+min(max(d.x,d.y),0.)-r; }
float sun(vec3 p, vec3 n){
  vec4 q=u_sm*vec4(p+n*.05,1.); vec3 s=q.xyz*.5+.5; s.z-=.0012; float a=0., r=1.6/2048.;
  float w=hash(vec3(gl_FragCoord.xy,1.))*6.283; mat2 m=mat2(cos(w),-sin(w),sin(w),cos(w));
  a+=texture(u_sh,vec3(s.xy+m*vec2(.4,.9)*r*2.,s.z)); a+=texture(u_sh,vec3(s.xy+m*vec2(-.9,.3)*r*2.,s.z));
  a+=texture(u_sh,vec3(s.xy+m*vec2(.1,-.95)*r*2.,s.z)); a+=texture(u_sh,vec3(s.xy+m*vec2(.95,-.2)*r*4.,s.z));
  a+=texture(u_sh,vec3(s.xy+m*vec2(-.5,-.6)*r*4.,s.z)); a+=texture(u_sh,vec3(s.xy+m*vec2(-.3,.8)*r*4.,s.z));
  return a/6.;
}
float far(vec3 p, vec3 n){ // 地面與底板離塔遠，影子是柔的：小張的影子圖，九點平均
  vec4 q=u_sm*vec4(p+n*.05,1.); vec3 s=q.xyz*.5+.5; s.z-=.004; float a=0.;
  for(int y=-1;y<2;y++) for(int x=-1;x<2;x++) a+=float((2-abs(x))*(2-abs(y)))*texture(u_soft,vec3(s.xy+vec2(x,y)/${ie}.,s.z));
  return a/16.;
}
vec3 room(vec3 p, vec3 r){ // 攝影棚：頭上一大片柔光箱（有寬窄的光帶），右邊一條細光
  float t=(13.-p.y)/max(r.y,.06); vec2 h=p.xz+r.xz*t;
  float s=h.x*.62+h.y*.31, box=(.5+.5*sin(s)*smoothstep(1.4,.25,fwidth(s)))*smoothstep(-40.,-15.,h.y)*smoothstep(.02,.2,r.y);
  float strip=smoothstep(.80,.93,dot(r,normalize(vec3(.75,.3,.58))));
  return u_dark>.5 ? cRim*(box*1.25+strip*1.1)+cBg : vec3(1.)*(.74+.34*box+.25*strip);
}
void main(){
  int k=int(v_k+.5); vec3 N=normalize(v_n), V=normalize(u_eye-v_p), p=v_p;
  float ndv=clamp(dot(N,V),0.,1.), heat=v_a.x, up=max(N.y,0.);
  bool slab=k==5||k==6, ground=k==7;
  /* 遮蔽：塔裡面暗、外圈亮；塔底下、底板旁邊有影子 */
  float ao=1., grain=0., cell=1.;
  if(k<=2){
    float g=k==0?0.:k==1?1.:v_a.z, y1=mix(float(5),float(3),step(.5,g))*${t.toFixed(3)}+${(n-.5*t).toFixed(3)};
    vec4 b=g>.5?u_gpu:u_host; float d=into(p.xz+N.xz*.25,b), dd=max(into(p.xz,b),0.);
    float side=d>0.?.13:.92, lid=p.y<y1?mix(.2,.86,exp(-dd*1.35)):1., under=mix(.12,.5,exp(-dd*1.6));
    vec3 w=N*N; ao=w.x*side+w.z*side+w.y*(N.y>0.?lid:under);
    if(k==2) ao=mix(.95,ao,max(smoothstep(.12,.0,g),smoothstep(.88,1.,g)));
  }
  if(slab||ground||k==3||k==4){
    ao*=1.-.62*smoothstep(-1.1,.7,into(p.xz,u_host))*(k==3?.0:1.);
    ao*=1.-.42*smoothstep(-.7,.5,into(p.xz,u_gpu));
  }
  if(ground){ float d=min(off(p.xz,u_hs,.2),off(p.xz,u_gs,.2)); ao*=1.-.55*exp(-max(d,0.)*2.2);
    float x0=u_hs.x+u_hs.z, x1=u_gs.x-u_gs.z, z=(p.z-.45)/.15, i=floor(z), w=max(fwidth(z),.02);
    grain=smoothstep(.10+w,.10-w*.3,abs(fract(z)-.5))*step(x0,p.x)*step(p.x,x1)*step(abs(i+.5),7.)*smoothstep(.6,.2,w);
    float dash=fract((p.x-x0)*.42-u_time*floor(3.+5.*hash(vec3(i,2.,3.)))/13.+hash(vec3(i,5.,1.))); cell=.16+smoothstep(.62,.98,dash)*(.35+.9*max(u_act.x,u_act.y)); }
  float ndl=max(dot(N,u_sun),0.), sh=ndl>0.?(slab||ground?far(p,N):sun(p,N)):0.;

  /* 塊的表面：一格一格的小方格，平常幾乎看不見，算的時候一格一格亮 */
  vec3 aN=abs(N); vec2 q=aN.y>max(aN.x,aN.z)?v_l.xz:(aN.x>aN.z?v_l.zy:v_l.xy);
  if(k<=2){
    vec2 hf=aN.y>max(aN.x,aN.z)?v_h.xz:(aN.x>aN.z?v_h.zy:v_h.xy), g=q/.09+vec2(0.,hf.y<.3?.5:0.), id=floor(g), f=abs(fract(g)-.5); float aa=max(fwidth(g.x),fwidth(g.y));
    vec2 ins=step(abs(q),vec2(hf.x-.066,hf.y<.3?.136:hf.y-.066));
    float box=smoothstep(.40+aa*.5,.40-aa*.5,max(f.x,f.y)); float flat_=smoothstep(.985,.999,max(aN.x,max(aN.y,aN.z)));
    float fade=smoothstep(.75,.25,aa);
    cell=hash(vec3(id,v_a.w*91.)+floor(u_time*4.+hash(vec3(id.yx,v_a.w))*4.)*.37);
    grain=box*fade*flat_*ins.x*ins.y; cell=mix(.55,cell,fade);
  }
  float ring=0.; if(k==3){ vec2 g=abs(v_l.xz)-v_h.xz+.09; float d=length(max(g,0.))+min(max(g.x,g.y),0.)-.05, w=clamp(fwidth(d),.004,.03), top=step(.99,up); ring=smoothstep(.011+w,.011-w,abs(d+.066))*top; // 變化率要在整個面上取：放進逐點的分支裡，換一家顯示晶片就會冒虛點
    vec2 r=v_h.xz-.2, a=v_l.xz/r; float cut=.017+w*.6, id, gap=abs(a.x-.2)*r.x; // 核心上的分區：左邊一大塊加底下兩小塊，右邊三塊
    if(a.x<.2){ gap=min(gap,abs(a.y-.34)*r.y); id=0.; if(a.y>.34){ gap=min(gap,abs(a.x+.44)*r.x); id=a.x<-.44?1.:2.; } }
    else { gap=min(gap,min(abs(a.y+.42),abs(a.y-.12))*r.y); id=a.y<-.42?3.:a.y<.12?4.:5.; }
    grain=smoothstep(w,-w,d+.125)*smoothstep(cut-w,cut+w,gap)*top; cell=.55+.65*hash(vec3(id,id*.7+1.,v_a.w*57.)+floor(u_time*5.+hash(vec3(id,3.,v_a.w))*3.)*.31); }

  vec3 base=ground?cFloor:slab?mix(cFloor,cBase,.55):cBase;
  float tone=k<=2?hash(vec3(floor(q/.09+vec2(0.,v_h.y<.3&&aN.y<.5?.5:0.)),v_a.w*7.)):0.;
  if(k<=2) base*=1.+(u_dark>.5?.5:-.05)*grain*(tone-.35);
  vec3 hue=mix(cWarmA,cCoolA,v_a.y), hot=mix(cWarmB,cCoolB,v_a.y);
  if(k==1) base=u_dark>.5?mix(base,cCoolA*.35,.55):cRim;
  if(k==2){ float go=smoothstep(0.,.14,v_a.z), won=smoothstep(.25,.95,v_a.z); base=u_dark>.5?mix(base,mix(cWarmA,cCoolA,won)*.35,.6*go):mix(base,mix(mix(vec3(1.),cWarmA,.46),cRim,won),go); }

  if((k==1||k==2)&&u_dark<.5) base=mix(base,vec3(1.),.34*grain*tone*v_a.z); // 淺色：到了 GPU 的塊也看得到一格一格

  /* 附近正在算的塊與光頭，照亮旁邊 */
  vec3 lit=vec3(0.), gl=vec3(0.); float R=ground||slab?.35:.5;
  for(int i=0;i<u_ln;i++){
    vec3 d=u_lp[i].xyz-p; float r2=dot(d,d), w=u_lp[i].w; if(r2>w*w) continue; vec3 l=d/sqrt(r2+1e-4);
    float a=1./(1.+r2*2.4)*pow(clamp(1.-r2/(w*w),0.,1.),2.);
    float n=clamp((dot(N,l)+.25)/1.25,0.,1.); lit+=u_lc[i]*a*n*(k==3?.22:1.);
    vec3 h=normalize(l+V); gl+=u_lc[i]*a*pow(max(dot(N,h),0.),60.)*1.6;
  }
  vec3 e=vec3(0.); float F=.04+.96*pow(1.-ndv,5.); vec3 refl=room(p,reflect(-V,N));
  vec2 c0=v_l.xz/v_h.xz; float mid=exp(-dot(c0,c0)*.9);

  /* 自己發的光 */
  if(k<=2){ e=mix(hue,hot,clamp(heat*mid*1.1+grain*cell*.35,0.,1.))*heat*(.42+.55*mid+grain*(cell*1.25-.25)); float edge=1.-max(aN.x,max(aN.y,aN.z)); e+=hue*v_a.z*(edge*1.1+grain*cell*.10)*(u_dark>.5?1.:.35); }
  if(k==3){ e=mix(cWarmA,cWarmB,clamp(heat*(.25+.6*grain*cell),0.,1.))*(heat*(.012+grain*cell*1.05+ring*.8)+ring*.16+grain*.035); }
  if(k==4){ e=mix(cCoolA,cCoolB,heat)*heat*mix(.30,1.25,smoothstep(.35,.85,up)); }
  if(ground) e=mix(cWarmA,cCoolA,smoothstep(u_hs.x+u_hs.z,u_gs.x-u_gs.z,p.x))*grain*cell*(u_dark>.5?.55:.4);
  if(slab){
    vec4 b=k==5?u_hs:u_gs; float d=-off(p.xz,b,.16), px=clamp(fwidth(d),.004,.06);
    float line=smoothstep(.020+px,.020-px*.2,abs(d-.25))*step(.9,up), act=k==5?u_act.x:u_act.y;
    vec3 c=k==5?cWarmA:cCoolA, ch=k==5?cWarmB:cCoolB;
    e+=mix(c,ch,act)*line*(.30+1.1*act)*(u_dark>.5?1.:.8);
  }

  vec3 c;
  if(u_dark>.5){
    vec3 amb=mix(cBg*3.,cRim*.62,N.y*.5+.5);
    c=base*(amb*ao+cRim*.75*ndl*sh*(.35+.65*ao))+refl*F*(ground?.12:.85)*mix(.25,1.,ao)+base*lit*3.2*mix(.55,1.,ao)+lit*.05+gl*(ground?.15:.5);
    if(ground){ float r=length((p.xz-vec2(.2,.3))*vec2(.8,1.)); c=mix(cBg,cBg+(c-cBg)*.6,smoothstep(12.,3.,r));
      float dh=max(off(p.xz,u_hs,.2),0.), dg=max(off(p.xz,u_gs,.2),0.); c+=(mix(cWarmA,cWarmB,.25)*.13*u_act.x*exp(-dh*1.7)+cCoolA*(.05+.17*u_act.y)*exp(-dg*1.7)+cRim*.022*exp(-min(dh,dg)*.5))*(.35+.65*ao); }
    c+=e*1.15;
  } else {
    float s=mix(.36,1.,ndl>0.?clamp(sh*ndl*1.25,0.,1.):0.);
    vec3 shade=mix(cShade,vec3(1.),clamp((.12+.88*ao)*mix(.66,1.,s),0.,1.));
    if(ground){ float g=mix(.62,1.,sh)*ao; shade=mix(cShade,vec3(1.),g); float r=length(p.xz*vec2(.85,1.)); shade=mix(vec3(1.),shade,smoothstep(14.,6.,r)); }
    else shade*=mix(vec3(1.),mix(cShade,vec3(1.),.45),clamp(1.-(N.y*.5+.5+N.z*.22),0.,1.));
    c=base*shade; c=mix(c,refl*base,ground?0.:F*.6);
    float w=max(lit.r,max(lit.g,lit.b)); vec3 tint=lit/max(w,1e-4); c*=mix(vec3(1.),tint,clamp(w*1.25,0.,.8));
    float ew=max(e.r,max(e.g,e.b)); c=mix(c,e/max(ew,1e-4),clamp(ew*1.15,0.,1.));
  }
  o0=vec4(min(c,vec3(1.5)),1.); o1=vec4(min(e,vec3(1.5)),1.);
}`,se=`#version 300 es
precision highp float;
layout(location=0) in vec3 a_c; layout(location=1) in vec3 a_n; layout(location=2) in vec4 i0; layout(location=3) in vec4 i1;
uniform mat4 u_vp; void main(){ gl_Position=u_vp*vec4(a_c*(i1.xyz-i0.w)+a_n*i0.w+i0.xyz,1.); }`,ce=`#version 300 es
precision mediump float; void main(){}`,le=`#version 300 es
precision highp float;
${w}
layout(location=0) in vec3 a_p; layout(location=1) in vec3 a_d; layout(location=2) in vec4 a_x; // 哪一邊、光什麼時候到、冷暖、種類（0 光、1 搬東西的尾跡、2 到頂端淡掉）
uniform mat4 u_vp; uniform float u_w, u_asp, u_t;
out float v_s, v_i, v_h, v_w, v_k, v_q;
void main(){
  vec4 c=u_vp*vec4(a_p,1.), c2=u_vp*vec4(a_p+a_d*.02,1.);
  vec2 d=(c2.xy/c2.w-c.xy/c.w)*vec2(u_asp,1.); d=length(d)>1e-6?normalize(d):vec2(1.,0.);
  float dt=mod(u_t-a_x.y,${13 .toFixed(1)}), soon=${13 .toFixed(1)}-dt, w=u_w; v_k=a_x.w;
  if(a_x.w>.5&&a_x.w<1.5){ v_h=0.; v_i=exp(-dt*1.7)*smoothstep(.0,.5,dt)*(a_x.w-.6)/.8; w*=1.5; }
  else if(a_x.w>2.5){ v_h=0.; float on=a_x.w-3.; v_i=smoothstep(0.,.05,dt)*(dt<on?1.:exp(-(dt-on)*7.)); w*=.62; }
  else { v_h=exp(-dt*15.)+(soon<.04?1.-soon/.04:0.); v_i=.62*exp(-dt*2.6)+.32*exp(-dt*.55)+.02; w*=1.15; if(a_x.w<.5){ float f=1.-a_x.w*2.5; v_h*=f; v_i*=f; } if(a_x.w>1.5){ float f=1.-smoothstep(${6.78.toFixed(2)},${7.78.toFixed(2)},a_p.y); v_h*=f; v_i*=f; } }
  v_w=a_x.z; v_s=a_x.x; v_q=a_x.y; c.xy+=vec2(-d.y/u_asp,d.x)*a_x.x*w; gl_Position=c;
}`,ue=`#version 300 es
precision highp float;
${w}
in float v_s, v_i, v_h, v_w, v_k, v_q; uniform float u_dark, u_t; uniform vec3 cCoolA, cCoolB, cWarmA, cWarmB, cCore;
layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
void main(){
  float x=abs(v_s), z=x*1.15/(1.+min(v_h,1.)*.75), core=exp(-z*z*88.), halo=exp(-z*z*9.)*(1.-smoothstep(.8,1.,x));
  vec3 a=mix(cCoolA,cWarmA,v_w), b=mix(cCoolB,cWarmB,v_w); float young=clamp(v_i*1.6+v_h,0.,1.);
  if(v_k>.5&&v_k<1.5){ float s=exp(-x*x*5.)*(1.-smoothstep(.6,1.,x))*v_i; o0=u_dark>.5?vec4(a*s*.42,0.):vec4(a,1.)*s*.20; o1=vec4(a*s*.10,0.); return; }
  if(v_k>2.5){ bool cool=v_w<3.; float dim=v_w-(cool?2.:4.); a=cool?cCoolA:mix(cCoolA,cWarmA,.88); b=cool?cCoolB:cWarmB; float s=exp(-x*x*22.)*v_i*dim*(cool&&u_dark<.5?.5:1.)*(.30+.70*pow(max(.5+.5*sin((u_t-v_q)*42.),0.),3.))*min(1.,(v_k-3.)*8.); vec3 h=mix(a,b,.55);
    o0=u_dark>.5?vec4(h*s*.85,0.):vec4(a,1.)*s*.55; o1=vec4(a*s*.22,0.); return; }
  if(u_dark>.5){
    vec3 c=(mix(mix(a,b,young),cCore,clamp(v_h,0.,1.)*.9)*core*(v_i*1.5+v_h*3.)+a*halo*(v_i*.14+v_h*.55));
    o0=vec4(min(c,vec3(1.8)),0.); o1=vec4((a*core*v_i*.6+mix(a,b,.55)*(core+halo*.4)*v_h*1.15),0.);
  } else {
    float w=clamp(core*(v_i*1.7+v_h*2.)+halo*(v_i*.10+v_h*.40),0.,1.); vec3 c=mix(a,b,core*.25*young);
    o0=vec4(c*w,w); o1=vec4(a*(core*v_i*.35+(core+halo*.4)*v_h),0.);
  }
}`,de=`#version 300 es
precision highp float; out vec2 v_uv; void main(){ vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2); v_uv=p; gl_Position=vec4(p*2.-1.,0.,1.); }`,et=`#version 300 es
precision highp float; in vec2 v_uv; uniform sampler2D u_a; uniform vec2 u_px; out vec4 o;
void main(){ vec2 h=u_px*.5; o=(texture(u_a,v_uv)*4.+texture(u_a,v_uv-h)+texture(u_a,v_uv+h)+texture(u_a,v_uv+vec2(h.x,-h.y))+texture(u_a,v_uv-vec2(h.x,-h.y)))/8.; }`,tt=`#version 300 es
precision highp float; in vec2 v_uv; uniform sampler2D u_a, u_b; uniform vec2 u_px; uniform float u_mix; out vec4 o;
void main(){ vec2 h=u_px*.5; vec4 s=texture(u_a,v_uv+vec2(-h.x*2.,0.))+texture(u_a,v_uv+vec2(h.x*2.,0.))+texture(u_a,v_uv+vec2(0.,h.y*2.))+texture(u_a,v_uv-vec2(0.,h.y*2.))
 +2.*(texture(u_a,v_uv+h)+texture(u_a,v_uv-h)+texture(u_a,v_uv+vec2(h.x,-h.y))+texture(u_a,v_uv-vec2(h.x,-h.y))); o=s/12.*u_mix+texture(u_b,v_uv); }`,nt=`#version 300 es
precision highp float;
${w}
in vec2 v_uv; uniform sampler2D u_a, u_b; uniform float u_dark, u_edge; uniform vec3 cBg; out vec4 o;
vec3 srgb(vec3 c){ return mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c)); }
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
void main(){
  vec2 q=abs(v_uv*2.-1.); q*=q; q*=q; float e=mix(1.,1.-smoothstep(.5,1.,q.x+q.y),u_edge); // 四邊變透明，後面有別的東西也不會看到框
  float a=floor(e*255.+hash(gl_FragCoord.xy))/255.;
  if(a==0.){ o=vec4(0.); return; }
  vec3 s=textureLod(u_a,v_uv,0.).rgb, b=textureLod(u_b,v_uv,0.).rgb, c;
  if(u_dark>.5){ c=s+b*.42; c=1.-exp(-c*1.12); }
  else { float w=max(b.r,max(b.g,b.b)); vec3 t=b/max(w,1e-4); c=min(s,vec3(1.))*mix(vec3(1.),mix(t,vec3(1.),.25),clamp(w*.42,0.,.5)); }
  c=srgb(c);
  vec3 k=srgb(cBg)*255.*(1.-a); // 透明度只有 256 階：先定階、再把跟底色合起來時的捨入差扣掉，淡出的地方才沒有一圈一圈
  o=vec4(clamp(c*a+(k-floor(k+.5)+hash(gl_FragCoord.yx+17.)-.5)/255.,0.,a),a);
}`,T=()=>{let e=document.createElement(`canvas`);return e.width=e.height=1,e.getContext(`2d`,{willReadFrequently:!0})};function rt(e,t,n={}){let r=getComputedStyle(e),i=T(),a=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,o=(e,t)=>{i.clearRect(0,0,1,1),i.fillStyle=t,i.fillStyle=n[e]||r.getPropertyValue(e).trim()||t,i.fillRect(0,0,1,1);let[o,s,c]=i.getImageData(0,0,1,1).data;return[a(o/255),a(s/255),a(c/255)]},s=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),c=o(`--c-bg`,t?`#05080F`:`#F1F4F8`),l=o(`--c-raised`,t?`#121B2C`:`#E4EAF2`),u=o(`--elsa-accent`,`#2F53A0`),d=o(`--elsa-accent-lt`,`#BFE0FF`),f=o(`--elsa-info`,`#3FA9C4`),p=o(`--elsa-hot`,`#E0664C`),m=o(`--elsa-warn`,`#F5BE68`),h=o(`--sky-halo`,t?`#3E86D8`:`#8FB2DC`),g=o(`--topic-hpc`,t?`#8FB4FF`:`#2F53A0`);return t?{cBg:c,cFloor:s(c,l,.35),cBase:s(l,h,.2),cCoolA:s(h,g,.45),cCoolB:d,cWarmA:p,cWarmB:m,cRim:s(h,d,.35),cShade:c,cCore:o(`--c-core`,`#FFFFFF`)}:{cBg:c,cFloor:c,cBase:o(`--c-surface`,`#FFFFFF`),cCoolA:s(u,f,.18),cCoolB:s(f,d,.35),cWarmA:p,cWarmB:m,cRim:s(d,u,.2),cShade:s(s(h,u,.25),c,.12),cCore:o(`--c-core`,`#0D1524`)}}var it=[{scale:1,msaa:4,shadow:1536,glow:5},{scale:.75,msaa:4,shadow:1024,glow:5},{scale:.6,msaa:2,shadow:1024,glow:4},{scale:.45,msaa:2,shadow:512,glow:4}];function E(t,n={}){let l=document.createElement(`canvas`);l.setAttribute(`aria-hidden`,`true`),l.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none`,getComputedStyle(t).position===`static`&&(t.style.position=`relative`);let y={dispose(){},pause(){},resume(){},setProgress(){},seek(){},ready:Promise.resolve(!1),stats:()=>null},b=e=>{console.warn(`cpugpu：${e}，改放靜態圖`),queueMicrotask(()=>t.dispatchEvent(new CustomEvent(`fx:gone`,{detail:e})))},w=l.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});if(!w)return b(`沒有 WebGL2`),y;let T=w.getExtension(`EXT_color_buffer_float`)||w.getExtension(`EXT_color_buffer_half_float`)?[w.RGBA16F,w.RGBA,w.HALF_FLOAT]:[w.RGBA8,w.RGBA,w.UNSIGNED_BYTE],E=w.getExtension(`EXT_color_buffer_float`)?[w.R11F_G11F_B10F,w.RGB,w.HALF_FLOAT]:[...T],D=(e,t)=>{let n=w.createProgram(),r=[[w.VERTEX_SHADER,e],[w.FRAGMENT_SHADER,t]].map(([e,t])=>{let r=w.createShader(e);return w.shaderSource(r,t),w.compileShader(r),w.attachShader(n,r),r});return w.linkProgram(n),{p:n,parts:r,u:{}}},O={box:D(ae,oe),shadow:D(se,ce),line:D(le,ue),down:D(de,et),up:D(de,tt),out:D(de,nt)};w.flush();let at=w.getExtension(`KHR_parallel_shader_compile`),ot=!1;function st(){if(ot||L||w.isContextLost())return ot&&!L;if(at&&Object.values(O).some(e=>!w.getProgramParameter(e.p,at.COMPLETION_STATUS_KHR)))return!1;for(let[e,t]of Object.entries(O)){if(!w.getProgramParameter(t.p,w.LINK_STATUS))return console.error(e,[w.getProgramInfoLog(t.p),...t.parts.map(e=>w.getShaderInfoLog(e))].filter(Boolean).join(`
`)),Q(),L=!0,Z(!1),b(`著色器 ${e} 編不過`),!1;let n=w.getProgramParameter(t.p,w.ACTIVE_UNIFORMS);for(let e=0;e<n;e++){let{name:n}=w.getActiveUniform(t.p,e);t.u[n.replace(`[0]`,``)]=w.getUniformLocation(t.p,n)}t.parts.forEach(e=>w.deleteShader(e))}return ot=!0}let{threads:ct,jobs:lt,moves:ut}=ne(),dt=g(7),k={x:a.x,z:.06,hx:4.45,hz:2.24},A={x:o.x+.02,z:.03,hx:1.92,hz:2.1},en=[],j=[];for(let e=0;e<8;e++)en.push({x:a.x+e-3.5,z:1.42,lag:dt()*.09,k:.85+dt()*.3});for(let e=0;e<16;e++)for(let t=0;t<16;t++)j.push({x:A.x-1.5+t*.2,z:A.z-1.34+e*.2,r:dt()});let tn=[0,1].map(e=>{let[t,,n]=c(0,e);return Float64Array.from(j,e=>Math.hypot(e.x-t,e.z-n))}),nn=104+ut.length+en.length,M=new Float32Array((nn+3)*12),rn=new Float32Array(j.length*12),[an,on]=[C(3),C(1)].map(({v:e,idx:t},n)=>{let r=w.createVertexArray(),i=w.createBuffer(),a=w.createBuffer(),o=w.createBuffer();w.bindVertexArray(r),w.bindBuffer(w.ARRAY_BUFFER,i),w.bufferData(w.ARRAY_BUFFER,e,w.STATIC_DRAW);for(let e of[0,1])w.enableVertexAttribArray(e),w.vertexAttribPointer(e,3,w.FLOAT,!1,24,e*12);w.bindBuffer(w.ELEMENT_ARRAY_BUFFER,a),w.bufferData(w.ELEMENT_ARRAY_BUFFER,t,w.STATIC_DRAW),w.bindBuffer(w.ARRAY_BUFFER,o),w.bufferData(w.ARRAY_BUFFER,(n?rn:M).byteLength,w.DYNAMIC_DRAW);for(let e of[2,3,4])w.enableVertexAttribArray(e),w.vertexAttribDivisor(e,1);return{vao:r,inst:o,count:t.length,aim(e){w.bindBuffer(w.ARRAY_BUFFER,o);for(let t of[2,3,4])w.vertexAttribPointer(t,4,w.FLOAT,!1,48,e*48+(t-2)*16)}}}),sn=(()=>{let e=[],t=[],n=(n,r,i,a)=>{let o=e.length/10;n.forEach((s,c)=>{let l=v(m(n[Math.min(36,c+1)],n[Math.max(0,c-1)],-1));for(let t of[-1,1])e.push(...s,...l,t,r(c/36),i(c/36),typeof a==`function`?a(c/36):a);if(c<36){let e=o+c*2;t.push(e,e+1,e+2,e+1,e+3,e+2)}})},i=Array.from({length:37},(e,t)=>t/36),a=e=>.24+.52*e;for(let e of ut)n(i.map(t=>S(e,a(t))),t=>e.t0+(e.t1-e.t0)*a(t),e=>.55*(1-f(.1,.6,e)),e=>.6+.8*f(0,.3,e)*(1-f(.65,1,e)));let o=(e,t,r,a,o,s)=>n(i.map(n=>h({p:[e,m(e,[0,.5+s*.5,s*.18]),m(t,[0,-.55,.3+s*.12]),t]},n)),e=>r.at-.05+a+e*.09,e=>(o?2:4)+.99*(1-Math.min(.88,r.f*.2)*Math.sin(Math.PI*e)**.6),3+r.hold+.02);for(let e of lt){if(e.hit){for(let t=0;t<14;t++){let n=j[Math.floor((t+.5)/14*j.length+dt()*9)%j.length];o([n.x,.2,n.z],m(e.pos,[(n.x-A.x)*.2,-.225,(n.z-A.z)*.18]),e,dt()*.05,!0,.2)}continue}let t=lt.filter(t=>!t.hit&&t.at===e.at).sort((e,t)=>e.pos[0]-t.pos[0]),n=en.length/t.length,i=en.slice(t.indexOf(e)*n,(t.indexOf(e)+1)*n);for(let t of i)o([t.x,.42,t.z],m(e.pos,[(t.x-e.pos[0])*.045,-.135,e.iz===1?r:0]),e,t.lag*.6,!1,.6+e.f*.12)}for(let e of ct)n(i.map(t=>h(e,t)),t=>e.t0+(e.t1-e.t0)*(e.ease>0?1-Math.sqrt(1-t):e.ease<0?Math.sqrt(t):t),t=>e.m0>e.m1?e.m1+(e.m0-e.m1)*f(.15,.85,1-t):e.m0+(e.m1-e.m0)*f(.15,.85,t),e.fade?2:t=>.4*(e.enter?1-f(0,.55,t):e.inside?f(.86,.97,e.ease>0?t:1-t):0));let s=w.createVertexArray(),c=w.createBuffer(),l=w.createBuffer();return w.bindVertexArray(s),w.bindBuffer(w.ARRAY_BUFFER,c),w.bufferData(w.ARRAY_BUFFER,new Float32Array(e),w.STATIC_DRAW),w.enableVertexAttribArray(0),w.vertexAttribPointer(0,3,w.FLOAT,!1,40,0),w.enableVertexAttribArray(1),w.vertexAttribPointer(1,3,w.FLOAT,!1,40,12),w.enableVertexAttribArray(2),w.vertexAttribPointer(2,4,w.FLOAT,!1,40,24),w.bindBuffer(w.ELEMENT_ARRAY_BUFFER,l),w.bufferData(w.ELEMENT_ARRAY_BUFFER,new Uint16Array(t),w.STATIC_DRAW),w.bindVertexArray(null),{vao:s,count:t.length}})(),cn=w.createVertexArray(),ln=matchMedia(`(pointer: coarse)`).matches,N=n.quality??0,P=0,F=0,I=null,L=!1,un=(e,t,n,r=w.LINEAR)=>{let i=w.createTexture();w.bindTexture(w.TEXTURE_2D,i),w.texImage2D(w.TEXTURE_2D,0,n[0],e,t,0,n[1],n[2],null);for(let[e,t]of[[w.TEXTURE_MIN_FILTER,r],[w.TEXTURE_MAG_FILTER,r],[w.TEXTURE_WRAP_S,w.CLAMP_TO_EDGE],[w.TEXTURE_WRAP_T,w.CLAMP_TO_EDGE]])w.texParameteri(w.TEXTURE_2D,e,t);return i},dn=e=>{let t=w.createFramebuffer();return w.bindFramebuffer(w.FRAMEBUFFER,t),w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,e,0),t};function er(){I&&=(I.bufs.forEach(e=>w.deleteRenderbuffer(e)),I.tex.forEach(e=>w.deleteTexture(e)),I.fbo.forEach(e=>w.deleteFramebuffer(e)),null)}function tr(){er();let e=it[N],t={bufs:[],tex:[],fbo:[]},n=e=>w.getInternalformatParameter(w.RENDERBUFFER,e,w.SAMPLES)?.[0]??0,r=Math.min(e.msaa,n(T[0]),n(E[0]),n(w.DEPTH_COMPONENT24)),i=w.createFramebuffer();t.fbo.push(i),w.bindFramebuffer(w.FRAMEBUFFER,i);for(let[e,n]of[[w.COLOR_ATTACHMENT0,T[0]],[w.COLOR_ATTACHMENT1,E[0]],[w.DEPTH_ATTACHMENT,w.DEPTH_COMPONENT24]]){let i=w.createRenderbuffer();t.bufs.push(i),w.bindRenderbuffer(w.RENDERBUFFER,i),w.renderbufferStorageMultisample(w.RENDERBUFFER,r,n,P,F),w.framebufferRenderbuffer(w.FRAMEBUFFER,e,w.RENDERBUFFER,i)}if(w.drawBuffers([w.COLOR_ATTACHMENT0,w.COLOR_ATTACHMENT1]),w.checkFramebufferStatus(w.FRAMEBUFFER)!==w.FRAMEBUFFER_COMPLETE){if(T[0]!==w.RGBA8){for(let e of[T,E])e.splice(0,3,w.RGBA8,w.RGBA,w.UNSIGNED_BYTE);return I=t,tr()}b(`中間的圖建不起來`),L=!0,Z(!1)}let a=[T,E].map(e=>{let n=un(P,F,e);t.tex.push(n);let r=dn(n);return t.fbo.push(r),{t:n,f:r,w:P,h:F}}),o=[];for(let n=0,r=P,i=F;n<e.glow;n++){r=Math.max(2,r>>1),i=Math.max(2,i>>1);let e=()=>{let e=un(r,i,E);t.tex.push(e);let n=dn(e);return t.fbo.push(n),{t:e,f:n,w:r,h:i}};o.push({a:e(),b:e()})}let s=e=>{let n=w.createTexture();t.tex.push(n),w.bindTexture(w.TEXTURE_2D,n),w.texImage2D(w.TEXTURE_2D,0,w.DEPTH_COMPONENT24,e,e,0,w.DEPTH_COMPONENT,w.UNSIGNED_INT,null);for(let[e,t]of[[w.TEXTURE_MIN_FILTER,w.LINEAR],[w.TEXTURE_MAG_FILTER,w.LINEAR],[w.TEXTURE_WRAP_S,w.CLAMP_TO_EDGE],[w.TEXTURE_WRAP_T,w.CLAMP_TO_EDGE],[w.TEXTURE_COMPARE_MODE,w.COMPARE_REF_TO_TEXTURE],[w.TEXTURE_COMPARE_FUNC,w.LEQUAL]])w.texParameteri(w.TEXTURE_2D,e,t);let r=w.createFramebuffer();return t.fbo.push(r),w.bindFramebuffer(w.FRAMEBUFFER,r),w.framebufferTexture2D(w.FRAMEBUFFER,w.DEPTH_ATTACHMENT,w.TEXTURE_2D,n,0),w.drawBuffers([w.NONE]),w.readBuffer(w.NONE),{t:n,f:r,n:e}};I={...t,main:i,flat:a,glow:o,shadow:s(e.shadow),soft:s(ie)}}function nr(){let e=t.getBoundingClientRect(),r=Math.min(devicePixelRatio||1,n.maxDpr??(ln?2.5:2))*it[N].scale,i=Math.max(2,Math.round(e.width*r)),a=Math.max(2,Math.round(e.height*r));return i===P&&a===F&&I?!1:(P=l.width=i,F=l.height=a,tr(),!0)}let rr=!0,R={},ir=()=>n.theme??t.closest(`[data-theme]`)?.dataset.theme??`dark`,ar=()=>{rr=ir()!==`light`,R=rt(t,rr,n.colors)};ar();let or=(e,t,n,r=.1)=>e<r?f(0,r,e):e<t?1:Math.exp(-(e-t)/n),z=(e,t,n,r,i,a,o,s,c,l,u,d,f,p)=>{t*=12,e[t]=n,e[t+1]=r,e[t+2]=i,e[t+3]=a,e[t+4]=o,e[t+5]=s,e[t+6]=c,e[t+7]=l,e[t+8]=u,e[t+9]=d,e[t+10]=f,e[t+11]=p},sr=new Float32Array(40),cr=new Float32Array(30),lr=new Float32Array(96),ur=new Float32Array(8),dr=new Float32Array(8),ei=[],ti=[];for(let e=0;e<6;e++)for(let t=1;t>=0;t--)for(let n=7;n>=0;n--){let a=(e*2+t)*8+n;z(M,ti.length,...s(e,n,t),.07,r,i,r,0,0,0,0,a*.61803%1),ti.push(a)}let B=0,ni=0,ri=[0,0];function ii(e){let t=[];lr.fill(0),ur.fill(0),dr.fill(1),ei.length=0;let n=0,o=0,{cCoolA:s,cCoolB:l,cWarmA:p,cWarmB:g}=R,_=(e,t)=>[0,1,2].map(n=>(e?s[n]*.6+l[n]*.4:p[n]*.6+g[n]*.4)*t);for(let r of lt){let i=u(e-r.at),a=or(i,r.hold,r.hit?.42:.5),s=or(i,r.hold,.75,.2);if(r.hit?(o=Math.max(o,s),i<2.4&&ei.push({radius:i*3.4,fade:Math.exp(-i*1.5),distance:tn[r.way]})):n=Math.max(n,s),!(a<.004)){if(r.hit){let e=r.f*2+r.way;ur[e]=Math.max(ur[e],a)}else{let e=(r.f*2+r.iz)*8+r.ix;lr[e]=Math.max(lr[e],a)}t.push({p:m(r.pos,[0,.12,0]),r:2.7,c:_(r.hit,a*1.9),k:a})}}for(let n of ct){let r=u(e-n.t0),i=n.t1-n.t0;if(r>i)continue;let a=r/i,o=n.ease>0?1-(1-a)**2:n.ease<0?a*a:a,s=n.m0+(n.m1-n.m0)*o;t.push({p:h(n,o),r:3,c:[0,1,2].map(e=>(l[e]*(1-s)+g[e]*s)*1.5),k:.9})}if(n>.02)for(let e of[-2,2])t.push({p:[a.x+e,.85,1.15],r:4.4,c:_(!1,n*1.7),k:n*.97});t.sort((e,t)=>t.k-e.k),ni=Math.min(re,t.length);for(let e=0;e<ni;e++){let n=t[e];sr.set([...n.p,n.r],e*4),cr.set(n.c,e*3)}let v=ti.length;for(let e=0;e<v;e++)M[e*12+8]=lr[ti[e]];for(let t of ut){let n=u(e-t.t0)/(t.t1-t.t0),a=t.f*2+t.way;if(n>=1)continue;dr[a]=1-f(.5,.72,n);let o=.985+.015*f(0,.2,n),s=lr[t.src];z(M,v++,...S(t,n),.07,r*o,i*o,r*o,2,Math.max(s*(1-f(.05,.4,n)),.26*Math.sin(Math.PI*d(n))),f(.2,.78,n),f(.08,.96,n),(a*.37+.11)%1)}for(let e=0;e<4;e++)for(let t=0;t<2;t++){let n=e*2+t,a=dr[n];if(a>.02){let o=c(e,t);z(M,v++,...o,.07*a,r*a,i*a,r*a,1,ur[n],1,1,(n*.37+.11)%1)}}for(let t of en){let n=0;for(let r of lt)r.hit||(n=Math.max(n,or(u(e-r.at-t.lag+.02),r.hold*t.k,.3)));n>1&&(n=1),z(M,v++,t.x,.13+n*.15,t.z,.07,.43,.16,.52,3,n,0,0,t.lag)}B=v,j.forEach((t,n)=>{let r=.1+.09*Math.sin(6.2832*(t.r+e/13*(3+Math.floor(t.r*5))));for(let e of ei){let t=(e.distance[n]-e.radius)/.42;r+=Math.exp(-t*t)*e.fade*1.1}r=Math.min(1.2,Math.max(0,r)),z(rn,n,t.x,.045+r*.1,t.z,.022,.066,.06,.066,4,r*(.75+.25*t.r),1,0,t.r)}),ri=[n,o]}let ai=v([-.34,1,.38]),oi=_(te(9.2,1,40),ee(m([.3,3,0],ai,20),[.3,3,0],[0,0,-1])),V=(e,t)=>{w.useProgram(e.p);for(let[n,r]of Object.entries(t)){let t=e.u[n];t!==void 0&&(typeof r==`number`?w.uniform1f(t,r):r.length===2?w.uniform2fv(t,r):r.length===3?w.uniform3fv(t,r):r.length===4?w.uniform4fv(t,r):w.uniformMatrix4fv(t,!1,r))}},H=(e,t,n,r)=>{w.activeTexture(w.TEXTURE0+e),w.bindTexture(w.TEXTURE_2D,t),w.uniform1i(n.u[r],e)},si=[0,0],ci=[0,0],li=1;function U(e){if(L||w.isContextLost()||!st())return;ii(e),z(M,B,k.x,-.15,k.z,.12,k.hx,.15,k.hz,5,0,0,0,0),z(M,B+1,A.x,-.15,A.z,.12,A.hx,.15,A.hz,6,0,1,0,0),z(M,B+2,0,-1.32,0,.01,60,1,60,7,0,0,0,0),w.bindVertexArray(null),w.bindBuffer(w.ARRAY_BUFFER,an.inst),w.bufferSubData(w.ARRAY_BUFFER,0,M,0,(B+3)*12),w.bindBuffer(w.ARRAY_BUFFER,on.inst),w.bufferSubData(w.ARRAY_BUFFER,0,rn);let t=(e,t,n)=>{w.bindVertexArray(e.vao),e.aim(t),w.drawElementsInstanced(w.TRIANGLES,e.count,w.UNSIGNED_SHORT,0,n)};w.enable(w.DEPTH_TEST),w.enable(w.CULL_FACE),w.disable(w.BLEND),w.depthMask(!0),w.frontFace(w.CCW),V(O.shadow,{u_vp:oi});for(let e of[I.shadow,I.soft])w.bindFramebuffer(w.FRAMEBUFFER,e.f),w.viewport(0,0,e.n,e.n),w.clear(w.DEPTH_BUFFER_BIT),t(an,0,B+2);let r=e/13*Math.PI*2,i=.42+.06*Math.sin(r)+ci[0]*.07,s=.322+.016*Math.sin(r+1.2)-ci[1]*.03+(1-li)*.06,c=19.5+(1-li)*1.8,u=[.14,2.4,0],f=P/F,p=.545*Math.max(1,1.6/f),h=m(u,[Math.sin(i)*Math.cos(s),Math.sin(s),Math.cos(i)*Math.cos(s)],c),g=_(x(p,f,4,70),ee(h,u)),v={...R,u_vp:g,u_eye:h,u_dark:+!!rr,u_time:e,u_sm:oi,u_sun:ai,u_act:ri,u_host:[a.x,a.z,3.93,1-.07],u_gpu:[o.x,o.z,.93,.43],u_hs:[k.x,k.z,k.hx,k.hz],u_gs:[A.x,A.z,A.hx,A.hz]},y={...R,u_vp:g,u_dark:+!!rr,u_t:e,u_w:.2/Math.tan(p/2)*d(1+(620-l.clientWidth)/420,1,1.7),u_asp:f};w.bindFramebuffer(w.FRAMEBUFFER,I.main),w.viewport(0,0,P,F),w.clearBufferfv(w.COLOR,0,[...R.cBg,1]),w.clearBufferfv(w.COLOR,1,[0,0,0,0]),w.clear(w.DEPTH_BUFFER_BIT),V(O.box,v),H(0,I.shadow.t,O.box,`u_sh`),H(1,I.soft.t,O.box,`u_soft`),w.uniform4fv(O.box.u.u_lp,sr),w.uniform3fv(O.box.u.u_lc,cr),w.uniform1i(O.box.u.u_ln,ni),t(an,0,B),t(on,0,j.length),t(an,B,3),w.enable(w.BLEND),w.blendFunc(w.ONE,w.ONE_MINUS_SRC_ALPHA),w.depthMask(!1),w.disable(w.CULL_FACE),V(O.line,y),w.bindVertexArray(sn.vao),w.drawElements(w.TRIANGLES,sn.count,w.UNSIGNED_SHORT,0),w.depthMask(!0),w.disable(w.BLEND),w.disable(w.DEPTH_TEST),w.invalidateFramebuffer(w.FRAMEBUFFER,[w.DEPTH_ATTACHMENT]),w.bindFramebuffer(w.READ_FRAMEBUFFER,I.main),I.flat.forEach((e,t)=>{w.readBuffer(w.COLOR_ATTACHMENT0+t),w.bindFramebuffer(w.DRAW_FRAMEBUFFER,e.f),w.blitFramebuffer(0,0,P,F,0,0,P,F,w.COLOR_BUFFER_BIT,w.NEAREST)}),w.invalidateFramebuffer(w.READ_FRAMEBUFFER,[w.COLOR_ATTACHMENT0,w.COLOR_ATTACHMENT1]),w.bindVertexArray(cn);let b=I.flat[1];for(let{a:e}of I.glow)w.bindFramebuffer(w.FRAMEBUFFER,e.f),w.viewport(0,0,e.w,e.h),V(O.down,{u_px:[1/e.w,1/e.h]}),H(0,b.t,O.down,`u_a`),w.drawArrays(w.TRIANGLES,0,3),b=e;for(let e=I.glow.length-2;e>=0;e--){let t=I.glow[e].b;w.bindFramebuffer(w.FRAMEBUFFER,t.f),w.viewport(0,0,t.w,t.h),V(O.up,{u_px:[1/b.w,1/b.h],u_mix:1.15}),H(0,b.t,O.up,`u_a`),H(1,I.glow[e].a.t,O.up,`u_b`),w.drawArrays(w.TRIANGLES,0,3),b=t}w.bindFramebuffer(w.FRAMEBUFFER,null),w.viewport(0,0,P,F),V(O.out,{u_dark:+!!rr,u_edge:n.edge===`full`?0:1,cBg:R.cBg}),H(0,I.flat[0].t,O.out,`u_a`),H(1,b.t,O.out,`u_b`),w.drawArrays(w.TRIANGLES,0,3),w.bindVertexArray(null)}let ui=matchMedia(`(prefers-reduced-motion: reduce)`),di=()=>n.still??ui.matches,W=n.time??e,G=0,K=0,ea=!1,ta=!0,q=!1,J=0,Y=0,na=3,ra=0,X=16.7,ia=0,Z,aa=new Promise(e=>{Z=e}),oa=()=>!L&&(ea?n.startPaused&&!q:ta||!q)&&!document.hidden&&!di();function sa(e){if(K=0,!oa())return;if(!st()){L||(K=requestAnimationFrame(sa));return}if(!n.shouldDraw&&G&&e-G<9.3){K=requestAnimationFrame(sa);return}let t=G?e-G:16.7;if(G=e,W=u(W+Math.min(t,100)/1e3),ci=ci.map((e,n)=>e+(si[n]-e)*Math.min(1,t/350)),!q||n.shouldDraw?.(l,e)!==!1){let e=performance.now();nr(),U(W),ia+=(performance.now()-e-ia)*.08}if(t<200&&(X+=(t-X)*.06,ra++),n.quality===void 0&&ra>45){let e=ln?36:23;if(X>e?(J++,Y=0):(J=Math.max(0,J-2),Y=X<e*.85?Y+t:0),J>25){if(N===it.length-1&&X>50){Q(),L=!0,b(`太慢`);return}N<it.length-1&&(N++,er()),J=ra=Y=0}else N>0&&Y>8e3&&na>0&&(na--,N--,er(),J=ra=Y=0)}q=!0,Z(!0),oa()&&(K=requestAnimationFrame(sa))}let Q=()=>{cancelAnimationFrame(K),K=0,G=0},$=()=>{L||(oa()?K||=(G=0,requestAnimationFrame(sa)):(Q(),di()&&(st()?(W=n.time??e,nr(),U(W),q=!0,Z(!0)):L||(K=requestAnimationFrame(()=>{K=0,$()})))))},ca=e=>{if(e.pointerType===`touch`)return;let n=t.getBoundingClientRect();si=[d((e.clientX-n.left)/n.width*2-1,-1,1),d((e.clientY-n.top)/n.height*2-1,-1,1)]},la=()=>{si=[0,0]},ua=e=>{e.preventDefault(),Q(),L=!0,Z(!1),b(`顯示晶片把畫布收走了`)},da=new ResizeObserver(()=>{!K&&!L&&I&&nr()&&U(W)}),eo,to=new IntersectionObserver(e=>{ta=e[e.length-1].isIntersecting,clearTimeout(eo),ta||(eo=setTimeout(()=>{L||er()},4e3)),$()},{rootMargin:`80px`}),no=new MutationObserver(()=>{ar(),!K&&!L&&I&&U(W)});for(let e=t;e;e=e.parentElement)no.observe(e,{attributes:!0,attributeFilter:[`data-theme`]});return l.addEventListener(`webglcontextlost`,ua),document.addEventListener(`visibilitychange`,$),ui.addEventListener(`change`,$),n.interactive!==!1&&(t.addEventListener(`pointermove`,ca),t.addEventListener(`pointerleave`,la)),t.append(l),da.observe(t),to.observe(t),$(),{ready:aa,pause(){ea=!0,(!n.startPaused||q)&&Q()},resume(){ea=!1,$()},setProgress(e){li=1-p(e),!K&&!L&&I&&U(W)},seek(e){W=u(e),nr(),U(W)},stats:()=>({fps:+(1e3/X).toFixed(1),frame:+X.toFixed(2),cpu:+ia.toFixed(2),tier:N,width:P,height:F}),dispose(){Q(),L=!0,Z(!1),clearTimeout(eo),da.disconnect(),to.disconnect(),no.disconnect(),document.removeEventListener(`visibilitychange`,$),ui.removeEventListener(`change`,$),t.removeEventListener(`pointermove`,ca),t.removeEventListener(`pointerleave`,la),l.removeEventListener(`webglcontextlost`,ua),er(),l.remove(),w.getExtension(`WEBGL_lose_context`)?.loseContext()}}}export{E as default,E as mount};