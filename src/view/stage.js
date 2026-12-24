// A place to fight in: modelled, painted and lit beforehand, then given live weather and light.
import * as THREE from 'three';
import { COMMON, LIGHT } from '../render/shaders.js';
import { inflate, unpack, loadTexture } from '../render/fighter.js';
import { setLight } from '../render/lights.js';
import { STAGES } from '../stages/index.js';

const SVS = /* glsl */`precision highp float; precision highp int; in vec3 position,normal; in vec4 tangent; in vec2 uv; in vec2 aM; uniform mat4 viewMatrix,projectionMatrix,modelMatrix; uniform vec3 uLo; uniform float uExt,uTime,uWind,uRefY; out vec3 vP,vN,vT,vB; out vec2 vUv; out float vW;
void main(){ vec3 p=uLo+position*uExt; float w=aM.x; if(w>0.){ float t=uTime; vec3 q=p; float f=sin(t*2.1+q.x*1.7+q.y*1.3)*.5+sin(t*3.7+q.x*3.1-q.y*2.2)*.3+sin(t*6.3+q.y*4.)*.14; p.z+=w*uWind*(f+.35)*.34; p.x+=w*uWind*(.25+f*.18)*.8; p.y+=w*w*uWind*.10*abs(f); }
 vec4 W=modelMatrix*vec4(p,1.); vP=W.xyz; mat3 m=mat3(modelMatrix); vN=m*normal; vT=m*tangent.xyz; vB=cross(vN,vT)*(tangent.w>0.?1.:-1.); vUv=uv; vW=w; W.y*=uRefY; gl_Position=projectionMatrix*viewMatrix*W; }`;
const SFS = COMMON + LIGHT + /* glsl */`in vec3 vP,vN,vT,vB; in vec2 vUv; in float vW; out vec4 o; uniform sampler2D uA,uN,uL; uniform vec3 uLT; uniform float uLK,uWetF,uRain,uGlowK,uDim; uniform sampler2D uRefl; uniform float uReflOn; uniform vec2 uRes; uniform vec4 uFoot[4]; uniform vec4 uFire;
void main(){ vec4 A=texture(uA,vUv); vec3 alb=A.rgb; vec4 T=texture(uN,vUv); vec4 lm=texture(uL,vUv); vec3 li=lm.rgb*lm.rgb*uLK*uLT; float glow=A.a<.99?0.:0.; vec2 nn=T.xy*2.-1.; float rough=T.z;
 vec3 n0=normalize(vN); if(!gl_FrontFacing) n0=-n0; vec3 N=normalize(normalize(vT)*nn.x+normalize(vB)*nn.y+n0*sqrt(max(.05,1.-dot(nn,nn)))); vec3 V=normalize(uEye-vP); float nv=sat(dot(N,V))+.001; float d=length(uEye-vP);
 float up=smoothstep(.6,.95,n0.y); float wet=0.; float pud=0.;
 if(uWetF>0.){ float h=T.z; pud=up*smoothstep(.46,.62,vnoise(vP.xz*.55+3.)+(.5-h)*.35+vnoise(vP.xz*2.1)*.18); wet=uWetF*mix(.55,1.,pud)*mix(.75,1.,up); alb*=mix(1.,.55,wet*.8); rough=mix(rough,mix(.32,.05,pud),wet); N=normalize(mix(N,n0,wet*(.25+.7*pud)));
  if(uRain>0.&&up>.5){ vec2 q=vP.xz*3.2; vec3 r=vec3(0.); for(int i=0;i<2;i++){ vec2 c=floor(q),f=fract(q)-.5; float k=hash(c+float(i)*17.); float t=fract(uTime*(1.1+k*.5)+k*7.); vec2 e=f-(vec2(hash(c+3.),hash(c+9.))-.5)*.5; float l=length(e); float w=sin((l-t*.42)*30.)*smoothstep(.10,.0,abs(l-t*.42))*(1.-t)*(1.-t)*smoothstep(0.,.1,t); r.xz+=e/(l+.01)*w; q=q*1.37+5.1; } N=normalize(N+r*uRain*.26); } }

 if(up>.5) for(int i=0;i<4;i++){ vec4 q=uFoot[i]; vec2 e=vP.xz-q.xy; alb*=1.-q.w*.72*exp(-dot(e,e)/(q.z*q.z)); }
 float sh=shadowAt(vP,n0); float kd=sat(dot(N,uKeyDir)); vec3 c=alb*li*mix(1.,.24+.76*sh,smoothstep(3.5,1.5,length(vP.xz-uEye.xz)*.0+max(abs(vP.z)-1.8,0.)));
 c+=alb*uKeyCol*kd*sh*.16;
 for(int i=0;i<3;i++){ vec3 e=uPL[i].xyz-vP; float q=dot(e,e); if(uPL[i].w<=0.) continue; float at=sat(1.-q/(uPL[i].w*uPL[i].w)); at*=at/(q*.7+.35); vec3 l=normalize(e); c+=uPC[i]*at*(alb*sat(dot(N,l)*.8+.2)+.04*ggx(sat(dot(N,normalize(l+V))),max(rough*rough,.03))*.3); }
 vec3 h=normalize(uKeyDir+V); float a2=max(rough*rough,.03); c+=uKeyCol*sh*kd*min(ggx(sat(dot(N,h)),a2)*vis(kd,nv,a2),12.)*.04*(1.+wet*2.);
 float fr=.04+.96*pow(1.-nv,5.); vec3 R=reflect(-V,N); vec3 env=envTex(R,rough); vec3 rf=env*fr*(1.-rough)*(1.-rough)*(.6+wet*1.6);
 if(uReflOn>0.&&up>.5){ vec2 s=gl_FragCoord.xy/uRes+N.xz*vec2(.05,.09); vec2 sp=vec2(0.,mix(.030,.006,pud)); vec4 m=texture(uRefl,s)*.4+texture(uRefl,s+sp)*.2+texture(uRefl,s-sp)*.2+texture(uRefl,s+sp*2.1)*.1+texture(uRefl,s-sp*2.1)*.1; m.rgb/=max(m.a,.02); float k=m.a*mix(.18,.85,max(pud*wet,wet*.35))*mix(.25,1.,fr*2.2+.2); rf=mix(rf,pow(m.rgb,vec3(2.2))*.9,sat(k)); }
 rf*=.5+.5*sh; c+=rf; c+=uFlash*uFlashCol*alb*(sat(dot(N,uFlashDir))*1.1+.08+wet*.5*pow(sat(dot(N,normalize(uFlashDir+V))),30.)); float gl=lm.a<.5?1.-lm.a*2.:0.; c+=alb*alb*gl*uGlowK*3.4; c*=uDim; c=fogged(c,vP,d); o=finish(c,gl*uGlowK*.55); }`;
const BVS = `precision highp float;in vec3 position;uniform mat4 viewMatrix,projectionMatrix;out vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+vec3(0.),1.);}`;
const BFS = COMMON + LIGHT + `in vec3 vP;out vec4 o;uniform sampler2D uB,uB2;uniform vec4 uLat;uniform float uBK;uniform vec3 uCen,uBT,uSunC;uniform vec4 uSun;void main(){vec3 d=normalize(vP-uCen);float lon=atan(d.x,-d.z);float lat=asin(clamp(d.y,-1.,1.));vec2 uv=vec2((lon-uLat.x)/(uLat.y-uLat.x),1.-(lat-uLat.z)/(uLat.w-uLat.z));uv=clamp(uv,.001,.999);vec4 t=texture(uB,uv);float up=max(0.,lat-uLat.w);if(up>0.){float m=min(uv.y+up*.55,.5);vec3 q=texture(uB,vec2(uv.x,m)).rgb;t.rgb=mix(t.rgb,q,sat(up*5.));t.rgb*=1.-.45*sat(up*1.1);}vec3 c=pow(t.rgb,vec3(2.2))*uBK*uBT;float sg=max(0.,dot(d,uSun.xyz));c+=uSunC*(smoothstep(cos(uSun.w),cos(uSun.w*.88),sg)*1.6*sat(c.b*0.+1.)+pow(sg,60.)*.35+pow(sg,9.)*.10);float l=dot(c,vec3(.33));c+=uFlash*uFlashCol*(c*3.+.05)*smoothstep(-.1,.7,d.y+.2);c=c*c*0.+c;vec3 e=film(c);e=pow(e,vec3(1./2.2));o=vec4(e,smoothstep(.75,1.6,l*uExpo));}`;

export class Stage {
  constructor(id, light, gfx) { this.id = id; this.L = light; this.gfx = gfx; this.root = new THREE.Group(); this.def = STAGES[id]; this.time = 0; this.meshes = []; this.live = []; this.dep = []; }
  async load(base, onprog, texMax = 4096) {
    const dir = `${base}assets/s/${this.id}/`; const v = Stage.v ?? ''; let done = 0; const tick = (x) => { done++; onprog?.(done / 6); return x; };
    const meta = await fetch(dir + 'stage.json' + v).then((r) => r.json()); this.meta = meta;
    const [bin, back, env] = await Promise.all([fetch(dir + 'mesh.bin' + v).then((r) => r.arrayBuffer()).then(inflate).then(unpack).then(tick), loadTexture(dir + 'back.webp' + v, false, texMax).then(tick), loadTexture(dir + 'env.webp' + v, true, 512, THREE.RepeatWrapping).then(tick)]);
    const { A, head } = bin; this.L.uEnv.value = env; const tex = {};
    await Promise.all(head.atlases.map(async (n) => { const q = texMax <= 2048 ? '-s' : ''; const [a, b, l] = await Promise.all([loadTexture(`${dir}${n}a${q}.webp${v}`, true, texMax), loadTexture(`${dir}${n}n${q}.webp${v}`, false, texMax), loadTexture(`${dir}${n}l.webp${v}`, false, texMax)]); tick(); tex[n] = { a, n: b, l }; }));
    const mkAttr = () => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(A.pos.a, 3, true)); g.setAttribute('normal', new THREE.BufferAttribute(A.nor.a, 3, true)); g.setAttribute('tangent', new THREE.BufferAttribute(A.tan.a, 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(A.uv.a, 2, true)); g.setAttribute('aM', new THREE.BufferAttribute(A.m.a, 2, true)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 2, 0), 60); return g; };
    const index = new THREE.BufferAttribute(A.i.a, 1); this.shared = { uTime: this.L.uTime, uWind: { value: 1 }, uWetF: { value: this.def.wet ?? 0 }, uRain: { value: this.def.rain ?? 0 }, uGlowK: { value: 1 }, uLT: { value: new THREE.Color(1, 1, 1) }, uDim: { value: 1 }, uRefl: { value: this.gfx.refl }, uReflOn: { value: 0 }, uRes: { value: this.gfx.res }, uLK: { value: meta.lk }, uFire: { value: new THREE.Vector4() }, uFoot: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, 0.1, 0)) } }; this.parts = {};
    for (const p of head.parts) {
      const g = mkAttr(); g.setIndex(index); g.setDrawRange(p.o, p.n); const t = tex[p.atlas]; const own = { uLo: { value: new THREE.Vector3(...head.lo) }, uExt: { value: head.ext }, uA: { value: t.a }, uN: { value: t.n }, uL: { value: t.l } };
      const m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: SVS, fragmentShader: SFS, uniforms: { ...this.L, ...this.shared, ...own }, side: THREE.DoubleSide }); const mesh = new THREE.Mesh(g, m); mesh.name = p.name; mesh.frustumCulled = false; if (p.pivot) { mesh.userData.pivot = p.pivot; } this.root.add(mesh); this.parts[p.name] = mesh; mesh.userData.part = p; this.dep.push(g, m);
    }
    // what lies far off: one great painting wrapped round the back
    const [l0, l1, a0, a1] = meta.back; const rad = 30, seg = 48; const pos = [], ix = []; const rows = 15; for (let j = 0; j <= rows; j++) for (let i = 0; i <= seg; i++) { const lo = l0 + (l1 - l0) * (i / seg), la = j <= 10 ? a0 + (a1 - a0) * (j / 10) : a1 + (1.5 - a1) * ((j - 10) / 5); pos.push(meta.cen[0] + Math.sin(lo) * Math.cos(la) * rad, meta.cen[1] + Math.sin(la) * rad, meta.cen[2] - Math.cos(lo) * Math.cos(la) * rad); if (i < seg && j < rows) { const a = j * (seg + 1) + i; ix.push(a, a + 1, a + seg + 1, a + 1, a + seg + 2, a + seg + 1); } }
    const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); bg.setIndex(ix); this.back = new THREE.Mesh(bg, new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: BVS, fragmentShader: BFS, uniforms: { ...this.L, uB: { value: back }, uLat: { value: new THREE.Vector4(l0, l1, a0, a1) }, uBK: { value: meta.bk ?? 1 }, uCen: { value: new THREE.Vector3(...meta.cen) }, uBT: { value: new THREE.Color(1, 1, 1) }, uSun: { value: new THREE.Vector4(0, 0, -1, 0.02) }, uSunC: { value: new THREE.Color(0, 0, 0) } }, side: THREE.DoubleSide, depthWrite: false })); this.back.frustumCulled = false; this.back.renderOrder = -5; this.root.add(this.back); this.dep.push(bg, this.back.material); this.tex = [back, env, ...Object.values(tex).flatMap((t) => [t.a, t.n, t.l])];
    setLight(this.L, this.def.light); this.bt = this.back.material.uniforms; this.def.setup?.(this); return this;
  }
  update(dt, sim, fight) { this.time += dt / 60; this.L.uTime.value = this.time; this.def.update?.(this, dt, sim, fight); }
  event(e, fight) { this.def.event?.(this, e, fight); }
  dispose() { for (const d of this.dep) d.dispose(); for (const t of this.tex ?? []) t.dispose(); this.def.dispose?.(this); }
}
