// What moves in a place: flames, mist, beams of light, falling water, still water, dust and fireflies.
import * as THREE from 'three';
import { COMMON, LIGHT } from '../render/shaders.js';
const BL = { transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor };
const GLOWBL = { ...BL, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor };
const N2 = `float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`;
const HEAD = `precision highp float;in vec3 position;uniform mat4 viewMatrix,projectionMatrix;uniform vec3 uEye;uniform float uTime;`;
const quad = () => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; };
const attr = (g, n, a, k, dyn) => { const b = new THREE.InstancedBufferAttribute(a instanceof Float32Array ? a : new Float32Array(a), k); if (dyn) b.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, b); return b; };
function put(s, g, vs, fs, u, bl, order = 5) { const m = new THREE.Mesh(g, new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: vs, fragmentShader: fs, uniforms: { ...s.L, ...u }, ...bl })); m.frustumCulled = false; m.renderOrder = order; s.root.add(m); s.dep.push(g, m.material); return m; }

// flames: [x, y, z, height, seed?]; set(i, 0..1) puts one out
export function flames(s, list, o = {}) {
  const g = quad(); const n = list.length; attr(g, 'iP', list.flatMap((q) => [q[0], q[1], q[2], q[3]]), 4); const on = attr(g, 'iK', list.flatMap((q, i) => [1, q[4] ?? i * 3.7 + q[0]]), 2, true); g.instanceCount = n;
  const m = put(s, g, `${HEAD}in vec4 iP;in vec2 iK;uniform float uWind;out vec2 v;out float k,sd;void main(){k=iK.x;sd=iK.y;v=position.xy;vec3 p=iP.xyz;vec2 d=normalize(uEye.xz-p.xz);vec3 r=vec3(d.y,0.,-d.x);float h=iP.w*(.55+.45*k);float y=position.y*1.35-.18;float sw=sin(uTime*7.+sd)*.10+sin(uTime*15.3+sd*2.)*.05+uWind*(.18+.10*sin(uTime*4.+sd));p+=r*(position.x*h*${(o.fat ?? 0.42).toFixed(2)}+sw*h*y*y)+vec3(0.,y*h,0.);p+=normalize(uEye-p)*.02;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    `precision highp float;in vec2 v;in float k,sd;out vec4 o;uniform float uTime;uniform vec3 uIn,uOut;${N2}void main(){if(k<.01)discard;float y=v.y;float n=n2(vec2(v.x*2.2+sd,y*2.6-uTime*${(o.sp ?? 2.4).toFixed(1)}))-.5;float w=(1.-smoothstep(.12,1.,y))*smoothstep(-.02,.20,y)*.80+.02;float x=v.x+n*${(o.wild ?? 0.35).toFixed(2)}*y;float f=smoothstep(1.,.35,abs(x)/w);float core=smoothstep(.8,.1,abs(x)/w)*smoothstep(.75,.15,y);vec3 c=mix(uOut,uIn,core);c=mix(c,vec3(.25,.45,1.),smoothstep(.16,.04,y)*.35);float a=f*smoothstep(1.,.8,y)*k;o=vec4(c*a,a*.8);}`,
    { uWind: s.shared.uWind, uIn: { value: new THREE.Color(...(o.inn ?? [1.0, 0.93, 0.66])) }, uOut: { value: new THREE.Color(...(o.out ?? [1.0, 0.52, 0.12])) } }, GLOWBL, 6);
  return { m, n, set(i, v) { on.array[i * 2] = v; on.needsUpdate = true; }, get: (i) => on.array[i * 2] };
}

// round light in the air about a flame or lamp: [x, y, z, size]
export function halos(s, list, col, k = 0.3) {
  const g = quad(); attr(g, 'iP', list.flat(), 4); const on = attr(g, 'iK', list.flatMap((q, i) => [1, i * 2.3]), 2, true); g.instanceCount = list.length;
  const m = put(s, g, `${HEAD}in vec4 iP;in vec2 iK;out vec2 v;out float k;void main(){v=vec2(position.x,position.y*2.-1.);k=iK.x*(.92+.08*sin(uTime*9.+iK.y));vec3 f=normalize(uEye-iP.xyz);vec3 r=normalize(cross(vec3(0,1,0),f)),u=cross(f,r);vec3 p=iP.xyz+(r*v.x+u*v.y)*iP.w;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`, `precision highp float;in vec2 v;in float k;out vec4 o;uniform vec3 uC;uniform float uK;void main(){float r=length(v);float a=max(0.,1.-r);a=a*a*a*.7+a*a*.3;o=vec4(uC*a*k*uK,0.);}`, { uC: { value: new THREE.Color(...col) }, uK: { value: k } }, BL, 6);
  return { m, set(i, v) { on.array[i * 2] = v; on.needsUpdate = true; } };
}

// lying mist: [x, y, z, width, height, strength, drift]
export function mist(s, list, col) {
  const g = quad(); attr(g, 'iP', list.flatMap((q) => [q[0], q[1], q[2], q[3]]), 4); attr(g, 'iK', list.flatMap((q) => [q[4], q[5], q[6], q[2] * 1.7]), 4); g.instanceCount = list.length;
  return put(s, g, `${HEAD}in vec4 iP,iK;out vec2 v;out vec4 k;out float wx;void main(){v=vec2(position.x,position.y);k=iK;vec3 p=iP.xyz+vec3(position.x*iP.w*.5,(position.y-.5)*iK.x,0.);wx=p.x;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    `precision highp float;in vec2 v;in vec4 k;in float wx;out vec4 o;uniform vec3 uC;uniform float uK,uTime;${N2}void main(){float y=v.y;vec2 p=vec2(wx*.35+k.w,y*k.x*.55);float t=uTime*k.z;float n=n2(p+vec2(t,0.))*.55+n2(p*2.3+vec2(t*1.7,t*.2))*.3+n2(p*5.1+vec2(t*2.3,0.))*.15;float a=smoothstep(.28,.78,n)*smoothstep(0.,.35,y)*smoothstep(1.,.45,y)*smoothstep(1.,.7,abs(v.x))*k.y*uK;o=vec4(uC*a,a);}`, { uC: { value: new THREE.Color(...col) }, uK: { value: 1 } }, BL, 4);
}

// beams: [x top, y top, x foot, y foot, z, width top, width foot, strength]
export function rays(s, list, col) {
  const g = quad(); attr(g, 'iA', list.flatMap((q) => q.slice(0, 4)), 4); attr(g, 'iB', list.flatMap((q) => q.slice(4, 8)), 4); g.instanceCount = list.length;
  return put(s, g, `${HEAD}in vec4 iA,iB;out vec2 v;out float k,sd;void main(){v=position.xy;float t=1.-position.y;vec2 c=mix(iA.xy,iA.zw,t);float w=mix(iB.y,iB.z,t);k=iB.w;sd=iA.x*3.1+iB.x;vec3 p=vec3(c.x+position.x*w*.5,c.y,iB.x);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    `precision highp float;in vec2 v;in float k,sd;out vec4 o;uniform vec3 uC;uniform float uK,uTime;${N2}void main(){float a=pow(max(0.,1.-abs(v.x)),1.4)*smoothstep(0.,.35,v.y)*smoothstep(1.05,.7,v.y);float n=.55+.45*n2(vec2(v.x*3.+sd,uTime*.12+sd))*1.4;float d=.8+.4*n2(vec2(v.x*5.+sd+uTime*.05,v.y*7.-uTime*.08));o=vec4(uC*a*k*n*d*uK*(.8+.2*sin(uTime*.37+sd)),0.);}`, { uC: { value: new THREE.Color(...col) }, uK: { value: 1 } }, BL, 5);
}

// falling water: [x, y top, y foot, z, width, seed, speed, out, tint?]
export function falls(s, list, o = {}) {
  const g = new THREE.InstancedBufferGeometry(); const nx = 6, ny = 18, P = [], I = []; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { P.push(i / nx * 2 - 1, j / ny, 0); if (i < nx && j < ny) { const a = j * (nx + 1) + i; I.push(a, a + 1, a + nx + 1, a + 1, a + nx + 2, a + nx + 1); } } g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); g.setIndex(I);
  attr(g, 'iA', list.flatMap((q) => q.slice(0, 4)), 4); attr(g, 'iB', list.flatMap((q) => [q[4], q[5], q[6] ?? 1, q[7] ?? 0.4]), 4); attr(g, 'iC', list.flatMap((q) => [q[8] ?? 1]), 1); g.instanceCount = list.length;
  return put(s, g, `${HEAD}in vec4 iA,iB;in float iC;uniform float uFlow;out vec2 v;out vec3 wp;out float sd,sp,H,W,tn;void main(){v=vec2(position.x,1.-position.y);sd=iB.y;sp=iB.z;tn=iC;H=iA.y-iA.z;W=iB.x;float t=v.y;float w=iB.x*(.5+.10*t)*(.72+.28*uFlow);float dp=iB.w*(1.-exp(-t*5.))*(.4+.6*uFlow)+cos(position.x*1.5)*.25*iB.w;vec3 p=vec3(iA.x+position.x*w,mix(iA.y,iA.z,t),iA.w+dp);${o.wall ? 'p=vec3(iA.x-sign(iA.x)*iB.w*(sqrt(t)*(1.-.35*position.x*position.x)+.04*sin(position.x*7.+uTime*9.)*t),mix(iA.y+.05*cos(position.x*2.),iA.z,t),iA.w+position.x*w*(.75+.55*t));' : ''}wp=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    `precision highp float;in vec2 v;in vec3 wp;in float sd,sp,H,W,tn;out vec4 o;uniform vec3 uLit,uDeep,uEye,uFogC;uniform float uTime,uFlow,uFogK,uExpo;${N2}void main(){float y=v.y*H,x=v.x*W*.5;float t=uTime*sp;float fall=y+t*3.2;float wv=n2(vec2(x*.9+sd,fall*.22))*.7;float a=n2(vec2(x*5.2+sd+wv,fall*.62));float b=n2(vec2(x*13.+sd*2.+wv*2.,fall*1.25+t*1.1));float c=n2(vec2(x*31.+wv*3.,fall*2.7+t*2.3));float f=a*.46+b*.32+c*.22;float cl=n2(vec2(x*1.7+sd*3.,y*.30+t*2.2));f+=(cl-.5)*.35;float white=smoothstep(.36,.74,f+v.y*.10+uFlow*.06);float ed=smoothstep(1.,.80-.10*uFlow,abs(v.x)+(a-.5)*.35);float gap=smoothstep(.16,.36,f+uFlow*.14);vec3 col=mix(uDeep,uLit,white);col*=.86+.28*n2(vec2(x*2.,y*.5));float foot=smoothstep(.80,1.,v.y);col=mix(col,uLit*1.05,foot*.7);float al=ed*mix(.55,1.,gap)*smoothstep(0.,.02,v.y);al*=1.-smoothstep(.93,1.,v.y)*(.4+.6*c);float d=length(uEye-wp);float fg=1.-exp(-d*uFogK);col=mix(col,uFogC,fg*.85)*tn;o=vec4(col*al,al);}`,
    { uFlow: (o.flow ??= { value: 0.5 }), uLit: { value: new THREE.Color(...(o.lit ?? [0.9, 0.95, 1])) }, uDeep: { value: new THREE.Color(...(o.deep ?? [0.25, 0.42, 0.50])) }, uFogC: { value: new THREE.Color(...(o.fog ?? [0.6, 0.7, 0.75])) }, uFogK: { value: o.fogK ?? 0.012 } }, BL, 2);
}

// still or running water that mirrors the painting behind: o { y, x0, x1, z0, z1, deep, ripple, flow, k }
export function water(s, o) {
  const g = new THREE.BufferGeometry(); const { x0 = -40, x1 = 40, z0 = -46, z1 = -2, y = -1 } = o; const P = [], I = []; const n = 12; for (let j = 0; j <= n; j++) { const z = z1 + (z0 - z1) * (j / n) ** 2; for (let i = 0; i <= n; i++) { P.push(x0 + (x1 - x0) * i / n, y, z); if (i < n && j < n) { const a = j * (n + 1) + i; I.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1); } } } g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); const B = s.back.material.uniforms;
  const m = new THREE.Mesh(g, new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: `precision highp float;in vec3 position;uniform mat4 viewMatrix,projectionMatrix,modelMatrix;out vec3 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: COMMON + LIGHT + `in vec3 vP;out vec4 o;uniform sampler2D uB;uniform vec4 uLat;uniform float uBK,uRip,uFar,uMud,uStir,uSpec;uniform vec3 uCen,uDeep,uBT;uniform vec2 uRun;uniform vec3 uMoon,uMoonC;
float wv(vec2 p){return vnoise(p)*.6+vnoise(p*2.3+7.)*.28+vnoise(p*5.7+3.)*.12;}
void main(){vec2 q=vP.xz;float t=uTime;vec2 fl=uRun*t;float d=length(uEye-vP);float r=uRip*(1.+uStir*1.6);vec2 e=vec2(.05+d*.004,0.);vec2 p1=q*vec2(1.1,2.1)-fl+vec2(t*.11,t*.17),p2=q*vec2(2.9,4.3)-fl*1.4+vec2(-t*.23,t*.13);
 float a0=wv(p1)+wv(p2)*.42;float ax=wv(p1+e.xy*3.)+wv(p2+e.xy*3.)*.42,az=wv(p1+e.yx*3.)+wv(p2+e.yx*3.)*.42;vec2 gr=vec2(ax-a0,az-a0)/(e.x*3.)*r;gr*=exp(-d*.03);vec3 N=normalize(vec3(-gr.x,1.,-gr.y));vec3 V=normalize(uEye-vP);vec3 R=reflect(-V,N);R.y=abs(R.y);
 float lon=atan(R.x,-R.z);float lat=asin(clamp(R.y,-1.,1.));vec2 uv=panUV(lon,lat*1.02,uLat);vec3 sk=pow(textureLod(uB,clamp(uv,.002,.998),1.).rgb,vec3(2.2))*uBK*uBT;float ins=smoothstep(0.,.05,uv.x)*smoothstep(1.,.95,uv.x);sk=mix(envTex(R,.2),sk,ins);
 float nv=sat(dot(N,V));float fr=.03+.97*pow(1.-nv,4.);vec3 c=uDeep*(.6+.5*a0)*(ambient(N)*1.2+uKeyCol*.10)+sk*fr;
 for(int i=0;i<3;i++){if(uPL[i].w<=0.)continue;vec3 l=uPL[i].xyz-vP;float qd=dot(l,l);l/=sqrt(qd);float sp=pow(sat(dot(N,normalize(l+V))),mix(220.,60.,sat(r)));c+=uPC[i]*sp*uSpec/(1.+qd*.08);}
 {float mo=sat(dot(normalize(vec3(R.x,R.y*.45,R.z)),normalize(vec3(uMoon.x,uMoon.y*.45,uMoon.z))));float gl=smoothstep(.54,.76,vnoise(q*vec2(4.6,15.)+vec2(t*.55,t*.4))*.6+vnoise(q*vec2(10.,33.)-vec2(t*.45,t*.8))*.4);gl=mix(gl,.22,smoothstep(14.,30.,d));
 c+=uMoonC*fr*(pow(mo,420.)*(.05+.95*gl)+pow(mo,90.)*gl*gl*.22);} // the moon's path: single glints on dark water, not a sheet
 vec3 hk=normalize(uKeyDir+V);c+=uKeyCol*pow(sat(dot(N,hk)),300.)*.5*uSpec;c+=uFlash*uFlashCol*fr*.6;float fo=smoothstep(.80,.98,a0+uStir*.18)*uMud;c=mix(c,vec3(.55,.62,.62)*ambient(N)*2.,fo*.5);
 float f=1.-exp(-max(0.,d-uFar)*.045);vec4 s0=texture(uB,panUV(atan(-V.x,V.z),.006,uLat));c=mix(c,pow(s0.rgb,vec3(2.2))*uBK*uBT,sat(f));o=finish(c,0.);}`,
    uniforms: { ...s.L, uB: B.uB, uLat: B.uLat, uBK: B.uBK, uCen: B.uCen, uBT: B.uBT, uRip: { value: o.ripple ?? 0.35 }, uFar: { value: o.far ?? 14 }, uMud: { value: o.foam ?? 0 }, uStir: { value: 0 }, uSpec: { value: o.spec ?? 1 }, uDeep: { value: new THREE.Color(...(o.deep ?? [0.02, 0.05, 0.06])) }, uMoon: { value: new THREE.Vector3(...(o.moon ?? [0, 0, -1])) }, uMoonC: { value: new THREE.Color(...(o.moonC ?? [0, 0, 0])) }, uRun: { value: new THREE.Vector2(...(o.run ?? [0, 0])) } }, side: THREE.DoubleSide })); m.frustumCulled = false; m.renderOrder = -4; s.root.add(m); s.dep.push(g, m.material); m.u = m.material.uniforms; return m;
}

// small things afloat: o { n, box: [x0,x1,y0,y1,z0,z1], size, col, vel: [x,y,z], sway, glow, kind: 0 dust 1 ember/firefly 2 leaf }
export function motes(s, o) {
  const g = quad(); const a = new Float32Array(o.n * 4); for (let i = 0; i < a.length; i++) a[i] = Math.random(); attr(g, 'iR', a, 4); g.instanceCount = o.n; const [x0, x1, y0, y1, z0, z1] = o.box; const f3 = (q) => `vec3(${q.map((v) => v.toFixed(4)).join(',')})`;
  const m = put(s, g, `${HEAD}in vec4 iR;uniform float uWind,uK;out vec2 v;out float k,r;void main(){v=vec2(position.x,position.y*2.-1.);r=iR.w;vec3 lo=${f3([x0, y0, z0])},sz=${f3([x1 - x0, y1 - y0, z1 - z0])};float t=uTime;vec3 q=iR.xyz*sz+${f3(o.vel ?? [0, 0, 0])}*t*(.6+.8*iR.w)*mix(1.,uWind,${(o.windy ?? 0).toFixed(2)});q+=${(o.sway ?? 0.2).toFixed(3)}*vec3(sin(t*(.5+iR.w)+iR.x*40.),sin(t*(.7+iR.y)+iR.z*40.)*.7,cos(t*(.4+iR.z)+iR.y*40.));vec3 f=mod(q,sz)/sz;vec3 p=lo+f*sz;float ed=smoothstep(0.,.1,f.y)*smoothstep(1.,.9,f.y)*smoothstep(0.,.06,f.x)*smoothstep(1.,.94,f.x);k=ed*step(iR.w,uK)*smoothstep(1.5,2.9,length(uEye-p));${o.kind === 1 ? 'k*=pow(.5+.5*sin(t*(1.2+iR.x*2.)+iR.y*40.),2.);' : ''}vec3 fd=normalize(uEye-p);vec3 rt=normalize(cross(vec3(0,1,0),fd)),up=cross(fd,rt);float S=${(o.size ?? 0.01).toFixed(4)}*(.5+iR.x);vec2 c=v;${o.kind === 2 ? 'float an=t*(1.+iR.y*2.)+iR.z*9.;c=mat2(cos(an),-sin(an),sin(an),cos(an))*(v*vec2(1.,.55*abs(sin(t*2.3+iR.x*30.))+.12));' : ''}p+=(rt*c.x+up*c.y)*S;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    `precision highp float;in vec2 v;in float k,r;out vec4 o;uniform vec3 uC;uniform float uG;void main(){float d=length(v);${o.kind === 2 ? 'float a=smoothstep(1.,.9,abs(v.x))*smoothstep(1.,.7,abs(v.y)+v.x*v.x*.8);vec3 c=uC*(.6+.8*fract(r*17.))*(.8+.2*v.y);o=vec4(c*a*k,a*k);' : 'float a=pow(max(0.,1.-d),1.6)*k;o=vec4(uC*a,a*(1.-uG)*.6);'}}`, { uWind: s.shared.uWind, uK: { value: o.k ?? 1 }, uC: { value: new THREE.Color(...(o.col ?? [0.6, 0.55, 0.45])) }, uG: { value: o.glow ?? 1 } }, BL, 6);
  return m;
}

// turn a part of the set about a point: axis 'x' | 'y' | 'z', angle in radians, then move
const M4 = new THREE.Matrix4(), T4 = new THREE.Matrix4();
export function tip(m, pv, ax, an, mv = [0, 0, 0]) { if (!m) return; m.matrixAutoUpdate = false; m.matrix.makeTranslation(pv[0] + mv[0], pv[1] + mv[1], pv[2] + mv[2]); if (ax === 'x') M4.makeRotationX(an); else if (ax === 'y') M4.makeRotationY(an); else M4.makeRotationZ(an); m.matrix.multiply(M4).multiply(T4.makeTranslation(-pv[0], -pv[1], -pv[2])); m.matrixWorldNeedsUpdate = true; }
export const lerp = (a, b, t) => a + (b - a) * t; export const mix3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
export const flick = (t, i) => 0.86 + 0.10 * Math.sin(t * 9 + i * 4) + 0.08 * Math.sin(t * 23 + i * 7) + 0.05 * Math.sin(t * 41 + i);
