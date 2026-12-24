// All light in the game goes through this one file, so fighters and stages always sit in the same air.
export const COMMON = /* glsl */`
precision highp float; precision highp int; precision highp sampler2DShadow;
#define PI 3.14159265
float sat(float x){return clamp(x,0.,1.);} vec3 sat3(vec3 x){return clamp(x,0.,1.);}
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
`;
export const LIGHT = /* glsl */`
uniform vec3 uKeyDir,uKeyCol,uSky,uGround,uSide,uRimDir,uRimCol,uRim2Dir,uRim2Col,uFogCol,uEye;
uniform vec4 uPL[3]; uniform vec3 uPC[3]; uniform vec4 uFog; uniform float uTime,uFlash,uExpo; uniform vec3 uFlashCol,uFlashDir;
uniform sampler2D uEnv; uniform float uEnvK,uCov;
uniform mediump sampler2DShadow uShadow; uniform mat4 uShadowMat; uniform float uShadowOn,uShadowTex;
vec2 panUV(float lon,float lat,vec4 L){vec2 t=atan((L.zw-.18)*1.3);return vec2(.5+.5*atan(lon*1.3)/atan(L.y*1.3),1.-(atan((lat-.18)*1.3)-t.x)/(t.y-t.x));}   // the far view is stored bent: more points in the middle (unbend in art/lib/stage.py)
vec3 envTex(vec3 d,float r){vec2 uv=vec2(atan(d.z,d.x)/(2.*PI)+.5,acos(clamp(d.y,-1.,1.))/PI);return textureLod(uEnv,uv,r*5.5).rgb*uEnvK;}
float shadowAt(vec3 wp,vec3 n){
  if(uShadowOn<.5) return 1.;
  vec4 s=uShadowMat*vec4(wp+n*.012,1.); vec3 c=s.xyz; if(any(lessThan(c.xy,vec2(.005)))||any(greaterThan(c.xy,vec2(.995)))||c.z>1.) return 1.;
  c.z-=.0016; float t=uShadowTex; float a=0.;
  a+=texture(uShadow,vec3(c.xy+vec2(-.7,-.35)*t,c.z)); a+=texture(uShadow,vec3(c.xy+vec2(.35,-.7)*t,c.z));
  a+=texture(uShadow,vec3(c.xy+vec2(.7,.35)*t,c.z)); a+=texture(uShadow,vec3(c.xy+vec2(-.35,.7)*t,c.z)); return a*.25;
}
float ggx(float nh,float a){float a2=a*a;float d=nh*nh*(a2-1.)+1.;return a2/(PI*d*d+1e-5);}
float vis(float nl,float nv,float a){float k=a*.5+.03;return .25/((nl*(1.-k)+k)*(nv*(1.-k)+k));}
vec3 ambient(vec3 n){float u=n.y*.5+.5;return mix(uGround,uSky,u*u*(3.-2.*u))+uSide*max(0.,dot(n,uRim2Dir))*.5;}
// filmic curve, kept rich in the darks
vec3 film(vec3 x){x*=uExpo;vec3 a=x*(2.51*x+.03),b=x*(2.43*x+.59)+.14;return sat3(a/b);}
vec4 finish(vec3 c,float glow){
  float l=dot(c,vec3(.3,.55,.15))*uExpo; float g=sat((l-1.05)*.45)+glow;
  c=film(c); c=pow(c,vec3(1./2.2)); return vec4(c,uCov>.5?1.:sat(g));
}
vec3 fogged(vec3 c,vec3 wp,float d){float f=1.-exp(-max(0.,d-uFog.x)*uFog.y);f*=mix(1.,exp(-max(0.,wp.y-uFog.z)*uFog.w),.85);return mix(c,uFogCol,sat(f));}
`;

export const FIGHTER_VS = /* glsl */`
precision highp float; precision highp int; precision highp sampler2D;
in vec3 position; in vec3 normal; in vec4 tangent; in vec2 uv; in vec4 aB; in vec4 aW;
uniform mat4 modelMatrix,viewMatrix,projectionMatrix; uniform sampler2D uBones; uniform vec3 uLo; uniform float uExt,uMir,uGrow,uRefY; uniform vec4 uGrin;
out vec3 vP,vL; centroid out vec3 vN,vT,vB; centroid out vec2 vUv; // centroid: at an outline the direction is read inside the shape, or it sparkles
void main(){
  ivec4 b=ivec4(aB+.5)*3; vec4 r0=vec4(0.),r1=vec4(0.),r2=vec4(0.);
  for(int i=0;i<4;i++){ float w=aW[i]; if(w<=0.) continue; int k=b[i];
    r0+=texelFetch(uBones,ivec2(k,0),0)*w; r1+=texelFetch(uBones,ivec2(k+1,0),0)*w; r2+=texelFetch(uBones,ivec2(k+2,0),0)*w; }
  vec4 p=vec4(uLo+position*uExt,1.); vec3 n=normal; if(uGrin.w>0.&&int(aB.x+.5)==int(uGrin.x)){ float z=clamp(p.z/uGrin.z,-1.,1.),r=p.y-uGrin.y; p.y=uGrin.y+mix(r,r*(r>0.?.30:1.25),uGrin.w)+uGrin.w*(z*z*(.45+.55*z*z)*.036-.010); p.z*=1.+1.05*uGrin.w; p.x-=uGrin.w*z*z*.010; } p.xyz+=n*uGrow; vec3 q=vec3(dot(r0,p),dot(r1,p),dot(r2,p));
  n=vec3(dot(r0.xyz,n),dot(r1.xyz,n),dot(r2.xyz,n)); vec3 t=vec3(dot(r0.xyz,tangent.xyz),dot(r1.xyz,tangent.xyz),dot(r2.xyz,tangent.xyz));
  vec4 w=modelMatrix*vec4(q,1.); vP=w.xyz; vL=p.xyz; mat3 m=mat3(modelMatrix);
  vN=m*n; vT=m*t; vB=cross(vN,vT)*(tangent.w>0.?1.:-1.)*uMir; vUv=uv;
  w.y*=uRefY; gl_Position=projectionMatrix*viewMatrix*w;
}`;
export const DEPTH_FS = `precision mediump float; out vec4 o; void main(){o=vec4(1.);}`;
export const FIGHTER_FS = COMMON + LIGHT + /* glsl */`
in vec3 vP,vL; centroid in vec3 vN,vT,vB; centroid in vec2 vUv; out vec4 outC;
uniform sampler2D uA,uN,uM; uniform float uWet,uHit,uFury,uDark,uFade,uAlt,uInk; uniform vec4 uAR,uAY,uAG,uAB; uniform vec3 uHitCol,uTint; uniform float uDirt;
void main(){
  if(uFade<1.){ float h=hash(floor(gl_FragCoord.xy)); if(h>uFade) discard; }
  vec3 alb=texture(uA,vUv).rgb; vec3 nt=texture(uN,vUv).xyz; vec3 mm=texture(uM,vUv).rgb;
  float ao=mm.r, metal=mm.g, kd=mm.b, rough=nt.z; float glow=kd>.5?sat((kd-.56)/.44):0.; float skin=kd<.5?sat(kd/.44):0.;
  if(uAlt>0.){ // second outfit: each family of colour (reds, browns, greens, blues) may be swapped for another; skin and greys stay
    float mx=max(alb.r,max(alb.g,alb.b)),mn=min(alb.r,min(alb.g,alb.b)),dl=mx-mn+1e-4; float s=smoothstep(.12,.34,dl/(mx+1e-3))*(1.-smoothstep(.75,.95,skin));
    float h=mx==alb.r?(alb.g-alb.b)/dl:mx==alb.g?(alb.b-alb.r)/dl+2.:(alb.r-alb.g)/dl+4.; float wy=smoothstep(.20,.42,h)*(1.-smoothstep(1.15,1.4,h)),wg=smoothstep(1.15,1.4,h)*(1.-smoothstep(2.8,3.1,h)),wb=smoothstep(2.8,3.1,h)*(1.-smoothstep(4.9,5.2,h)),wr=sat(1.-wy-wg-wb);
    float l=dot(alb,vec3(.3,.59,.11)); vec4 c=uAR*wr+uAY*wy+uAG*wg+uAB*wb; alb=mix(alb,min(c.rgb*l,vec3(1.)),s*c.a); alb*=uTint; }
  vec2 nn=nt.xy*2.-1.; vec3 n0=normalize(vN); vec3 N=normalize(normalize(vT)*nn.x+normalize(vB)*nn.y+n0*sqrt(max(.05,1.-dot(nn,nn))));
  vec3 V=normalize(uEye-vP); if(dot(n0,V)<0.){N=-N;n0=-n0;} N=normalize(N+V*max(0.,.03-dot(N,V))); float nv=sat(dot(N,V))+.001; // a fold of cloth is lit on the side we see, never as an edge
  // rain: darker cloth, a skin of water on whatever faces up, beads running down
  float wet=uWet*(.55+.45*sat(n0.y+.35));
  if(uWet>0.){ float run=vnoise(vec2(atan(vL.z,vL.x)*26.,vL.y*7.+uTime*1.7))*vnoise(vec2(vL.z*60.,vL.y*22.+uTime*2.6)); wet*=.72+.5*smoothstep(.25,.6,run); alb*=mix(1.,.66,wet*(1.-metal)*(1.-skin*.7)); rough=mix(rough,.24,wet*.72); N=normalize(mix(N,n0,wet*.25)); }
  alb*=mix(1.,.62,uDark);
  vec3 qx=dFdx(N),qy=dFdy(N); float vr=min(dot(qx,qx)+dot(qy,qy),2.); rough=pow(rough*rough*rough*rough+min(vr*.35,.30),.25); // finer than a pixel: soften, do not sparkle
  vec3 F0=mix(vec3(.04),alb,metal); vec3 dif=alb*(1.-metal); float a=max(.045,rough*rough);
  float sh=shadowAt(vP,n0); vec3 L=uKeyDir; float nl=dot(N,L); float cloth=smoothstep(.15,.35,skin)*(1.-smoothstep(.6,.9,skin)); float sk=smoothstep(.7,.95,skin); sh*=mix(smoothstep(-.10,.10,dot(n0,L)),1.,sk);
  // how fast the surface turns away, per metre of picture: a head or a limb does, a cape seen from its edge does not, so it must not glow all over
  float ng=dot(n0,V); vec3 px=dFdx(vP); px-=V*dot(px,V); float bend=mix(.16,1.,smoothstep(2.5,11.,length(vec2(dFdx(ng),dFdy(ng)))/(length(px)+1e-5)));
  float w=mix(.12,.34,sk); float dl=sat((nl+w)/((1.+w)*(1.+w))); vec3 shc=mix(vec3(sh),vec3(mix(.16,1.,sh),mix(.04,1.,sh),mix(.02,1.,sh)),sk*.22);
  vec3 H=normalize(L+V); float nh=sat(dot(N,H)),vh=sat(dot(V,H)); vec3 F=F0+(1.-F0)*pow(1.-vh,5.);
  vec3 c=dif*uKeyCol*dl*shc; c+=min(ggx(nh,a)*vis(sat(nl),nv,a),24.)*F*uKeyCol*sat(nl)*sh;
  if(sk>.0) c+=dif*uKeyCol*vec3(.13,.03,.012)*sk*exp(-pow(nl*3.2,2.))*mix(.4,1.,sh);
  vec3 amb=ambient(N); c+=dif*amb*mix(ao,sqrt(ao),sk); c+=dif*sk*(uKeyCol*.16+amb*.55)*pow(nv,1.5)*mix(.5,1.,ao); // a soft lift on faces, so a hat never hides who it is
  vec3 Rf=reflect(-V,N); vec3 env=envTex(Rf,rough);
  float fr=pow(1.-nv,5.); vec3 Fe=F0+(max(vec3(1.-rough),F0)-F0)*fr; float so=sat(ao*1.4-.2+nv*.2); c+=env*mix(F0,Fe,bend)*so;
  c+=cloth*alb*(amb+uKeyCol*.12*sh)*pow(1.-nv,2.5)*1.2*ao*bend; // soft light in the nap of cloth
  // two rims: cut the shape out of the dark
  float rf=bend*pow(1.-nv,mix(3.2,2.2,cloth))/(1.+vr*.9); vec3 rim=uRimCol*sat(dot(N,uRimDir)*.75+.25)+uRim2Col*sat(dot(N,uRim2Dir)*.75+.25);
  c+=rim*rf*(.35+.65*ao)*(alb*.75+.22+metal*alb*1.2)*(1.+wet*.8);
  for(int i=0;i<3;i++){ vec3 d=uPL[i].xyz-vP; float q=dot(d,d); if(uPL[i].w<=0.) continue; float at=sat(1.-q/(uPL[i].w*uPL[i].w)); at*=at/(q*.7+.35); vec3 l=normalize(d); float k=sat(dot(N,l)*.8+.2); vec3 h=normalize(l+V); c+=uPC[i]*at*(dif*k+F0*ggx(sat(dot(N,h)),max(a,.03))*.25*sat(dot(N,l))); }
  c+=uFlash*uFlashCol*(dif*(sat(dot(N,uFlashDir))*1.2+.12)+F0*pow(sat(dot(N,normalize(uFlashDir+V))),40.)*3.);
  c+=alb*glow*3.2;
  float edge=pow(1.-nv,2.);
  if(uFury>0.){ float fl=vnoise(vec2(atan(vL.z,vL.x)*4.,vL.y*5.-uTime*3.2))*.6+vnoise(vec2(vL.x*14.,vL.y*13.-uTime*6.))*.4; c+=vec3(1.,.42,.10)*uFury*(edge*edge*.95*smoothstep(.30,.85,fl)); }
  c=c*(1.+.45*uHit)+uHitCol*(1.7*edge*edge+.035)*uHit; // struck: their own colours, lit hard along the outline
  if(uInk>0.){ float fl=vnoise(vP.xy*9.+vec2(0.,-uTime*2.)); float an=atan(vL.z,vL.x); float dr=vnoise(vec2(an*5.+vL.x*9.,vL.y*2.6-uTime*.5)); float up=uInk>1.5?1.:smoothstep(.05,-.03,vL.y-uInk*(.34+.44*dr*dr)); // up the legs in runs; 2 = the whole of her, a shadow
    c=mix(c,vec3(.006,.007,.012)+vec3(.10,.13,.22)*pow(edge,1.6)*(.6+fl)+uKeyCol*.05*pow(sat(dot(N,H)),60.),up*min(uInk,1.)); }
  float d=length(uEye-vP); c=fogged(c,vP,d*.55);
  outC=finish(c,sat(glow*.8+uHit*.25)+uFury*edge*edge*.08);
}`;
