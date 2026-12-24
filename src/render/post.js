// The last touch on every picture: glow, colour, a little lens. Written small so phones keep up.
import * as THREE from 'three';
const VS = `precision highp float;in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
const mk = (fs, u) => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: 'precision highp float;in vec2 v;out vec4 o;\n' + fs, uniforms: u, depthTest: false, depthWrite: false });
export class Post {
  constructor(r) {
    this.r = r; this.scene = new THREE.Scene(); this.cam = new THREE.Camera(); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); this.q = new THREE.Mesh(g, null); this.q.frustumCulled = false; this.scene.add(this.q);
    this.bright = mk(`uniform sampler2D t;uniform vec2 px;void main(){vec4 a=texture(t,v+px*vec2(-1,-1)),b=texture(t,v+px*vec2(1,-1)),c=texture(t,v+px*vec2(-1,1)),d=texture(t,v+px);o=vec4((a.rgb*a.a+b.rgb*b.a+c.rgb*c.a+d.rgb*d.a)*.25,1.);}`, { t: { value: null }, px: { value: new THREE.Vector2() } });
    this.down = mk(`uniform sampler2D t;uniform vec2 px;void main(){vec3 c=texture(t,v).rgb*4.;c+=texture(t,v+px*vec2(1,1)).rgb+texture(t,v+px*vec2(-1,1)).rgb+texture(t,v+px*vec2(1,-1)).rgb+texture(t,v+px*vec2(-1,-1)).rgb;o=vec4(c/8.,1.);}`, { t: { value: null }, px: { value: new THREE.Vector2() } });
    this.up = mk(`uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 c=texture(t,v+px*vec2(2,0)).rgb+texture(t,v+px*vec2(-2,0)).rgb+texture(t,v+px*vec2(0,2)).rgb+texture(t,v+px*vec2(0,-2)).rgb;c+=2.*(texture(t,v+px*vec2(1,1)).rgb+texture(t,v+px*vec2(-1,1)).rgb+texture(t,v+px*vec2(1,-1)).rgb+texture(t,v+px*vec2(-1,-1)).rgb);o=vec4(c/12.*k+texture(b,v).rgb,1.);}`, { t: { value: null }, b: { value: null }, px: { value: new THREE.Vector2() }, k: { value: 0.9 } });
    this.final = mk(`uniform sampler2D t,b;uniform vec2 res,hitP;uniform float bloom,time,hit,vig,sat_,con,bars,flash,dark,grey;uniform vec3 lift,gain,flashC;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){ vec2 d=v-hitP; vec3 c;
 if(hit>.004){ c=vec3(0.); float w=0.; float far=smoothstep(.10,.55,length(d*vec2(res.x/res.y,1.))); for(int i=0;i<6;i++){ float q=float(i)/5.; float s=1.-hit*.050*q*far; vec2 u=hitP+d*s; vec3 e=vec3(texture(t,hitP+d*(s+hit*.006)).r,texture(t,u).g,texture(t,hitP+d*(s-hit*.006)).b); float k=1.-q*.6; c+=e*k; w+=k; } c/=w; } else c=texture(t,v).rgb;
 vec3 g=texture(b,v).rgb; c=1.-(1.-c)*(1.-clamp(g*bloom,0.,1.));
 float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,sat_); c=mix(c,c*c*(3.-2.*c),con); c=c*gain+lift*(1.-c); c=mix(c,vec3(l)*vec3(1.02,.99,.93),grey);
 vec2 q=(v-.5)*vec2(1.05,1.); float vg=1.-vig*smoothstep(.32,.86,length(q)); c*=vg; c=mix(c,flashC,flash); c*=1.-dark;
 c+=(h(gl_FragCoord.xy+fract(time)*61.)-.5)*.018;
 if(bars>0.){ float y=min(v.y,1.-v.y); c*=smoothstep(bars-.001,bars+.001,y); } o=vec4(c,1.); }`, { t: { value: null }, b: { value: null }, res: { value: new THREE.Vector2() }, hitP: { value: new THREE.Vector2(0.5, 0.5) }, bloom: { value: 0.85 }, time: { value: 0 }, hit: { value: 0 }, vig: { value: 0.42 }, sat_: { value: 1.06 }, con: { value: 0.22 }, bars: { value: 0 }, flash: { value: 0 }, dark: { value: 0 }, grey: { value: 0 }, lift: { value: new THREE.Vector3() }, gain: { value: new THREE.Vector3(1, 1, 1) }, flashC: { value: new THREE.Color(1, 0.98, 0.94) } });
    this.levels = []; this.w = 0;
  }
  size(w, h, msaa, depthTex) {
    if (this.w === w && this.h === h && this.ms === msaa) return; this.w = w; this.h = h; this.ms = msaa; this.main?.dispose(); for (const l of this.levels) { l.a.dispose(); l.b?.dispose(); } this.levels = [];
    const o = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, stencilBuffer: false, generateMipmaps: false };
    this.main = new THREE.WebGLRenderTarget(w, h, { ...o, depthBuffer: true, samples: msaa }); let a = w >> 2, b = h >> 2; for (let i = 0; i < 4 && a > 8 && b > 8; i++) { this.levels.push({ a: new THREE.WebGLRenderTarget(a, b, o), b: i ? null : null, u: new THREE.WebGLRenderTarget(a, b, o), w: a, h: b }); a >>= 1; b >>= 1; }
  }
  pass(m, target) { this.q.material = m; this.r.setRenderTarget(target); this.r.render(this.scene, this.cam); }
  run(target = null) {
    const L = this.levels; const F = this.final.uniforms;
    if (F.bloom.value > 0) { this.bright.uniforms.t.value = this.main.texture; this.bright.uniforms.px.value.set(1 / this.w, 1 / this.h); this.pass(this.bright, L[0].a);
      for (let i = 1; i < L.length; i++) { this.down.uniforms.t.value = L[i - 1].a.texture; this.down.uniforms.px.value.set(0.5 / L[i].w, 0.5 / L[i].h); this.pass(this.down, L[i].a); }
      let src = L[L.length - 1].a; for (let i = L.length - 2; i >= 0; i--) { this.up.uniforms.t.value = src.texture; this.up.uniforms.b.value = L[i].a.texture; this.up.uniforms.px.value.set(0.5 / L[i].w, 0.5 / L[i].h); this.pass(this.up, L[i].u); src = L[i].u; } F.b.value = src.texture; }
    F.t.value = this.main.texture; F.res.value.set(this.w, this.h); this.pass(this.final, target);
  }
}
