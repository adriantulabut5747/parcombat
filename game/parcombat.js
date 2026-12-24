var yd=Object.defineProperty;var _d=(s,t)=>{for(var e in t)yd(s,e,{get:t[e],enumerable:!0})};var oh=0,mc=1,ah=2;var kr=1,ch=2,Js=3,Kn=0,oi=1,Se=2,vs=0,js=1,gc=2,vc=3,xc=4,Fn=5;var sn=100,lh=101,hh=102,uh=103,dh=104,Nn=200,bi=201,fh=202,ph=203,yc=204,xs=205,mh=206,gh=207,vh=208,xh=209,yh=210,_h=211,bh=212,wh=213,Sh=214,zo=0,Ho=1,Go=2,Ws=3,Vo=4,Wo=5,qo=6,Xo=7,_c=0,Mh=1,Th=2,yn=0,bc=1,wc=2,Sc=3,Mc=4,Tc=5,Ec=6,Ac=7;var Rc=300,kn=301,Yn=302,Ur=303,Or=304,Gn=1e3,Oi=1001,Ko=1002,Ne=1003,ma=1004;var Cc=1005;var ke=1006,Eh=1007;var rn=1008;var Fi=1009,Lc=1010,Ic=1011,Qs=1012,ga=1013,Ni=1014,gi=1015,on=1016,va=1017,xa=1018,ys=1020,Pc=35902,Dc=35899,Fc=1021,Nc=1022,ai=1023,pn=1026,_n=1027,kc=1028,ya=1029,$n=1030,_a=1031;var ba=1033,Br=33776,zr=33777,Hr=33778,Gr=33779,wa=35840,Sa=35841,Ma=35842,Ta=35843,Ea=36196,Aa=37492,Ra=37496,Ca=37488,La=37489,Vr=37490,Ia=37491,Pa=37808,Da=37809,Fa=37810,Na=37811,ka=37812,Ua=37813,Oa=37814,Ba=37815,za=37816,Ha=37817,Ga=37818,Va=37819,Wa=37820,qa=37821,Xa=36492,Ka=36494,Ya=36495,$a=36283,Za=36284,Wr=36285,Ja=36286;var Sr=2300,Yo=2301,Oo=2302,lc=2303,hc=2400,uc=2401,dc=2402;var Ah=3200;var Uc=0,Rh=1,an="",ri="srgb",hs="srgb-linear",Mr="linear",me="srgb";var Bo=7680;var Ch=519,Lh=512,Ih=513,Ph=514,tr=515,Dh=516,Fh=517,Oc=518,Bc=519,Nh=35044,Zn=35048;var Ae="300 es",Bi=2e3,Tr=2001;function bd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var wd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wd.Float16Array=Float16Array);function Sd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Er(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function kh(){let s=Er("canvas");return s.style.display="block",s}var kl={},qs=null;function zc(...s){let t="THREE."+s.shift();qs?qs("log",t,...s):console.log(t,...s)}function Uh(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Xt(...s){s=Uh(s);let t="THREE."+s.shift();if(qs)qs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Vt(...s){s=Uh(s);let t="THREE."+s.shift();if(qs)qs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function fn(...s){let t=s.join(" ");t in kl||(kl[t]=!0,Xt(...s))}function Oh(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Bh={[zo]:zo,[Go]:qo,[Vo]:Vo,[Ws]:Wo,[Ho]:Ho,[qo]:Go,[Xo]:Xo,[Wo]:Ws},mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var z0=Math.PI/180,$o=180/Math.PI;function qr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(di[s&255]+di[s>>8&255]+di[s>>16&255]+di[s>>24&255]+"-"+di[t&255]+di[t>>8&255]+"-"+di[t>>16&15|64]+di[t>>24&255]+"-"+di[e&63|128]+di[e>>8&255]+"-"+di[e>>16&255]+di[e>>24&255]+di[i&255]+di[i>>8&255]+di[i>>16&255]+di[i>>24&255]).toLowerCase()}function le(s,t,e){return Math.max(t,Math.min(e,s))}function Md(s,t){return(s%t+t)%t}function H0(s,t,e){return(1-e)*s+e*t}function ja(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Hc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Td(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Hc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Ed(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Hc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Jt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],h=i[n+1],c=i[n+2],u=i[n+3],d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(u!==v||l!==d||h!==f||c!==p){let m=l*d+h*f+c*p+u*v;m<0&&(d=-d,f=-f,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),_=Math.sin(y);g=Math.sin(g*y)/_,a=Math.sin(a*y)/_,l=l*g+d*a,h=h*g+f*a,c=c*g+p*a,u=u*g+v*a}else{l=l*g+d*a,h=h*g+f*a,c=c*g+p*a,u=u*g+v*a;let y=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=y,h*=y,c*=y,u*=y}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],h=i[n+2],c=i[n+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+c*u+l*f-h*d,t[e+1]=l*p+c*d+h*u-a*f,t[e+2]=h*p+c*f+a*d-l*u,t[e+3]=c*p-a*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(i/2),c=a(n/2),u=a(r/2),d=l(i/2),f=l(n/2),p=l(r/2);switch(o){case"XYZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"YXZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"ZXY":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"ZYX":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"YZX":this._x=d*c*u+h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u-d*f*p;break;case"XZY":this._x=d*c*u-h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u+d*f*p;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(o-n)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(c-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+h)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-h)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-n)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+o*a+n*h-r*l,this._y=n*c+o*l+r*a-i*h,this._z=r*c+o*h+i*l-n*a,this._w=o*c-i*a-n*l-r*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let h=Math.acos(a),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ul.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ul.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*n-a*i),c=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+l*h+o*u-a*c,this.y=i+l*c+a*h-r*u,this.z=n+l*u+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return G0.copy(this).projectOnVector(t),this.sub(G0)}reflect(t){return this.sub(G0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},G0=new q,Ul=new zi,Yt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,h)}set(t,e,i,n,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=n,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],f=i[5],p=i[8],v=n[0],m=n[3],g=n[6],y=n[1],_=n[4],E=n[7],w=n[2],S=n[5],x=n[8];return r[0]=o*v+a*y+l*w,r[3]=o*m+a*_+l*S,r[6]=o*g+a*E+l*x,r[1]=h*v+c*y+u*w,r[4]=h*m+c*_+u*S,r[7]=h*g+c*E+u*x,r[2]=d*v+f*y+p*w,r[5]=d*m+f*_+p*S,r[8]=d*g+f*E+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-i*r*c+i*a*l+n*r*h-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=c*o-a*h,d=a*l-c*r,f=h*r-o*l,p=e*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(n*h-c*i)*v,t[2]=(a*i-n*o)*v,t[3]=d*v,t[4]=(c*e-n*l)*v,t[5]=(n*r-a*e)*v,t[6]=f*v,t[7]=(i*l-h*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+t,-n*h,n*l,-n*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return fn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(V0.makeScale(t,e)),this}rotate(t){return fn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(V0.makeRotation(-t)),this}translate(t,e){return fn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(V0.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},V0=new Yt,Ol=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bl=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ad(){let s={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(n.r=Dn(n.r),n.g=Dn(n.g),n.b=Dn(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(n.r=Vs(n.r),n.g=Vs(n.g),n.b=Vs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===an?Mr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[hs]:{primaries:t,whitePoint:i,transfer:Mr,toXYZ:Ol,fromXYZ:Bl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ri},outputColorSpaceConfig:{drawingBufferColorSpace:ri}},[ri]:{primaries:t,whitePoint:i,transfer:me,toXYZ:Ol,fromXYZ:Bl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ri}}}),s}var ce=Ad();function Dn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Vs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ls,Zo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ls===void 0&&(Ls=Er("canvas")),Ls.width=t.width,Ls.height=t.height;let n=Ls.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Ls}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Er("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=Dn(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Dn(e[i]/255)*255):e[i]=Dn(e[i]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rd=0,Xs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=qr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(W0(n[o].image)):r.push(W0(n[o]))}else r=W0(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function W0(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Zo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var Cd=0,q0=new q,mi=class s extends mn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Oi,n=Oi,r=ke,o=rn,a=ai,l=Fi,h=s.DEFAULT_ANISOTROPY,c=an){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=qr(),this.name="",this.source=new Xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(q0).x}get height(){return this.source.getSize(q0).y}get depth(){return this.source.getSize(q0).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gn:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case Ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gn:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case Ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mi.DEFAULT_IMAGE=null;mi.DEFAULT_MAPPING=Rc;mi.DEFAULT_ANISOTROPY=1;var he=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(h+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,E=(f+1)/2,w=(g+1)/2,S=(c+d)/4,x=(u+v)/4,b=(p+m)/4;return _>E&&_>w?_<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(_),n=S/i,r=x/i):E>w?E<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(E),i=S/n,r=b/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=x/r,n=b/r),this.set(i,n,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(d-c)*(d-c));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-v)/y,this.z=(d-c)/y,this.w=Math.acos((h+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jo=class extends mn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new mi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Xs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},We=class extends Jo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ar=class extends mi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jo=class extends mi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ye=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,o,a,l,h,c,u,d,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,h,c,u,d,f,p,v,m)}set(t,e,i,n,r,o,a,l,h,c,u,d,f,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=h,g[6]=c,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Is.setFromMatrixColumn(t,0).length(),r=1/Is.setFromMatrixColumn(t,1).length(),o=1/Is.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),h=Math.sin(n),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*c,f=o*u,p=a*c,v=a*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+p*h,e[5]=d-v*h,e[9]=-a*l,e[2]=v-d*h,e[6]=p+f*h,e[10]=o*l}else if(t.order==="YXZ"){let d=l*c,f=l*u,p=h*c,v=h*u;e[0]=d+v*a,e[4]=p*a-f,e[8]=o*h,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=f*a-p,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*c,f=l*u,p=h*c,v=h*u;e[0]=d-v*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*c,e[9]=v-d*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*c,f=o*u,p=a*c,v=a*u;e[0]=l*c,e[4]=p*h-f,e[8]=d*h+v,e[1]=l*u,e[5]=v*h+d,e[9]=f*h-p,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*h,p=a*l,v=a*h;e[0]=l*c,e[4]=v-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=f*u+p,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*l,f=o*h,p=a*l,v=a*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+v,e[5]=o*c,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*c,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ld,t,Id)}lookAt(t,e,i){let n=this.elements;return Ii.subVectors(t,e),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),On.crossVectors(i,Ii),On.lengthSq()===0&&(Math.abs(i.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),On.crossVectors(i,Ii)),On.normalize(),fo.crossVectors(Ii,On),n[0]=On.x,n[4]=fo.x,n[8]=Ii.x,n[1]=On.y,n[5]=fo.y,n[9]=Ii.y,n[2]=On.z,n[6]=fo.z,n[10]=Ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],f=i[13],p=i[2],v=i[6],m=i[10],g=i[14],y=i[3],_=i[7],E=i[11],w=i[15],S=n[0],x=n[4],b=n[8],D=n[12],R=n[1],A=n[5],F=n[9],C=n[13],I=n[2],N=n[6],V=n[10],O=n[14],H=n[3],G=n[7],j=n[11],rt=n[15];return r[0]=o*S+a*R+l*I+h*H,r[4]=o*x+a*A+l*N+h*G,r[8]=o*b+a*F+l*V+h*j,r[12]=o*D+a*C+l*O+h*rt,r[1]=c*S+u*R+d*I+f*H,r[5]=c*x+u*A+d*N+f*G,r[9]=c*b+u*F+d*V+f*j,r[13]=c*D+u*C+d*O+f*rt,r[2]=p*S+v*R+m*I+g*H,r[6]=p*x+v*A+m*N+g*G,r[10]=p*b+v*F+m*V+g*j,r[14]=p*D+v*C+m*O+g*rt,r[3]=y*S+_*R+E*I+w*H,r[7]=y*x+_*A+E*N+w*G,r[11]=y*b+_*F+E*V+w*j,r[15]=y*D+_*C+E*O+w*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15],y=l*f-h*d,_=a*f-h*u,E=a*d-l*u,w=o*f-h*c,S=o*d-l*c,x=o*u-a*c;return e*(v*y-m*_+g*E)-i*(p*y-m*w+g*S)+n*(p*_-v*w+g*x)-r*(p*E-v*S+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],o=t[5],a=t[9],l=t[2],h=t[6],c=t[10];return e*(o*c-a*h)-i*(r*c-a*l)+n*(r*h-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],y=e*a-i*o,_=e*l-n*o,E=e*h-r*o,w=i*l-n*a,S=i*h-r*a,x=n*h-r*l,b=c*v-u*p,D=c*m-d*p,R=c*g-f*p,A=u*m-d*v,F=u*g-f*v,C=d*g-f*m,I=y*C-_*F+E*A+w*R-S*D+x*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/I;return t[0]=(a*C-l*F+h*A)*N,t[1]=(n*F-i*C-r*A)*N,t[2]=(v*x-m*S+g*w)*N,t[3]=(d*S-u*x-f*w)*N,t[4]=(l*R-o*C-h*D)*N,t[5]=(e*C-n*R+r*D)*N,t[6]=(m*E-p*x-g*_)*N,t[7]=(c*x-d*E+f*_)*N,t[8]=(o*F-a*R+h*b)*N,t[9]=(i*R-e*F-r*b)*N,t[10]=(p*S-v*E+g*y)*N,t[11]=(u*E-c*S-f*y)*N,t[12]=(a*D-o*A-l*b)*N,t[13]=(e*A-i*D+n*b)*N,t[14]=(v*_-p*w-m*y)*N,t[15]=(c*w-u*_+d*y)*N,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+i,h*a-n*l,h*l+n*a,0,h*a+n*l,c*a+i,c*l-n*o,0,h*l-n*a,c*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,u=a+a,d=r*h,f=r*c,p=r*u,v=o*c,m=o*u,g=a*u,y=l*h,_=l*c,E=l*u,w=i.x,S=i.y,x=i.z;return n[0]=(1-(v+g))*w,n[1]=(f+E)*w,n[2]=(p-_)*w,n[3]=0,n[4]=(f-E)*S,n[5]=(1-(d+g))*S,n[6]=(m+y)*S,n[7]=0,n[8]=(p+_)*x,n[9]=(m-y)*x,n[10]=(1-(d+v))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Is.set(n[0],n[1],n[2]).length(),a=Is.set(n[4],n[5],n[6]).length(),l=Is.set(n[8],n[9],n[10]).length();r<0&&(o=-o),Zi.copy(this);let h=1/o,c=1/a,u=1/l;return Zi.elements[0]*=h,Zi.elements[1]*=h,Zi.elements[2]*=h,Zi.elements[4]*=c,Zi.elements[5]*=c,Zi.elements[6]*=c,Zi.elements[8]*=u,Zi.elements[9]*=u,Zi.elements[10]*=u,e.setFromRotationMatrix(Zi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,n,r,o,a=Bi,l=!1){let h=this.elements,c=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Bi)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Tr)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Bi,l=!1){let h=this.elements,c=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Bi)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Tr)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Is=new q,Zi=new ye,Ld=new q(0,0,0),Id=new q(1,1,1),On=new q,fo=new q,Ii=new q,zl=new ye,Hl=new zi,gn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],h=n[5],c=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-le(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return zl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hl.setFromEuler(this),this.setFromQuaternion(Hl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pd=0,Gl=new q,Ps=new zi,Rn=new ye,po=new q,yr=new q,Dd=new q,Fd=new zi,Vl=new q(1,0,0),Wl=new q(0,1,0),ql=new q(0,0,1),Xl={type:"added"},Nd={type:"removed"},Ds={type:"childadded",child:null},X0={type:"childremoved",child:null},K0=!0,Y0=!0,vn=class s extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new q,e=new gn,i=new zi,n=new q(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ye},normalMatrix:{value:new Yt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=K0,this.matrixWorldAutoUpdate=Y0,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(Vl,t)}rotateY(t){return this.rotateOnAxis(Wl,t)}rotateZ(t){return this.rotateOnAxis(ql,t)}translateOnAxis(t,e){return Gl.copy(t).applyQuaternion(this.quaternion),this.position.add(Gl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vl,t)}translateY(t){return this.translateOnAxis(Wl,t)}translateZ(t){return this.translateOnAxis(ql,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?po.copy(t):po.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(yr,po,this.up):Rn.lookAt(po,yr,this.up),this.quaternion.setFromRotationMatrix(Rn),n&&(Rn.extractRotation(n.matrixWorld),Ps.setFromRotationMatrix(Rn),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xl),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nd),X0.child=t,this.dispatchEvent(X0),X0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xl),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,t,Dd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,Fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),K0}static set DEFAULT_MATRIX_AUTO_UPDATE(t){fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),K0=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Y0}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Y0=t}};vn.DEFAULT_UP=new q(0,1,0);var en=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},kd={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),g=this._getHandJoint(h,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,p=.005;h.inputState.pinching&&d>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kd)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new en;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},rs={h:0,s:0,l:0};function $0(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ri){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ce.workingColorSpace){if(t=Md(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=$0(o,r,t+1/3),this.g=$0(o,r,t),this.b=$0(o,r,t-1/3)}return ce.colorSpaceToWorking(this,n),this}setStyle(t,e=ri){function i(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ri){let i=zh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Dn(t.r),this.g=Dn(t.g),this.b=Dn(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ri){return ce.workingToColorSpace(fi.copy(this),t),Math.round(le(fi.r*255,0,255))*65536+Math.round(le(fi.g*255,0,255))*256+Math.round(le(fi.b*255,0,255))}getHexString(t=ri){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(fi.copy(this),e);let i=fi.r,n=fi.g,r=fi.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(fi.copy(this),e),t.r=fi.r,t.g=fi.g,t.b=fi.b,t}getStyle(t=ri){ce.workingToColorSpace(fi.copy(this),t);let e=fi.r,i=fi.g,n=fi.b;return t!==ri?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ji),this.setHSL(Ji.h+t,Ji.s+e,Ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ji),t.getHSL(rs),Ji.s===0&&(Ji.h=rs.h),rs.s===0&&(rs.h=Ji.h);let i=H0(Ji.h,rs.h,e),n=H0(Ji.s,rs.s,e),r=H0(Ji.l,rs.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fi=new Wt;Wt.NAMES=zh;var nn=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ji=new q,Cn=new q,Z0=new q,Ln=new q,Fs=new q,Ns=new q,Kl=new q,J0=new q,j0=new q,Q0=new q,tc=new he,ec=new he,ic=new he,Cr=class s{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ji.subVectors(t,e),n.cross(ji);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){ji.subVectors(n,e),Cn.subVectors(i,e),Z0.subVectors(t,e);let o=ji.dot(ji),a=ji.dot(Cn),l=ji.dot(Z0),h=Cn.dot(Cn),c=Cn.dot(Z0),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(h*l-a*c)*d,p=(o*c-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(o,Ln.y),l.addScaledVector(a,Ln.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return tc.setScalar(0),ec.setScalar(0),ic.setScalar(0),tc.fromBufferAttribute(t,e),ec.fromBufferAttribute(t,i),ic.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(tc,r.x),o.addScaledVector(ec,r.y),o.addScaledVector(ic,r.z),o}static isFrontFacing(t,e,i,n){return ji.subVectors(i,e),Cn.subVectors(t,e),ji.cross(Cn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ji.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),ji.cross(Cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;Fs.subVectors(n,i),Ns.subVectors(r,i),J0.subVectors(t,i);let l=Fs.dot(J0),h=Ns.dot(J0);if(l<=0&&h<=0)return e.copy(i);j0.subVectors(t,n);let c=Fs.dot(j0),u=Ns.dot(j0);if(c>=0&&u<=c)return e.copy(n);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(i).addScaledVector(Fs,o);Q0.subVectors(t,r);let f=Fs.dot(Q0),p=Ns.dot(Q0);if(p>=0&&f<=p)return e.copy(r);let v=f*h-l*p;if(v<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(i).addScaledVector(Ns,a);let m=c*p-f*u;if(m<=0&&u-c>=0&&f-p>=0)return Kl.subVectors(r,n),a=(u-c)/(u-c+(f-p)),e.copy(n).addScaledVector(Kl,a);let g=1/(m+v+d);return o=v*g,a=d*g,e.copy(i).addScaledVector(Fs,o).addScaledVector(Ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vn=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qi):Qi.fromBufferAttribute(r,o),Qi.applyMatrix4(t.matrixWorld),this.expandByPoint(Qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),mo.copy(i.boundingBox)),mo.applyMatrix4(t.matrixWorld),this.union(mo)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Qi),Qi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(_r),go.subVectors(this.max,_r),ks.subVectors(t.a,_r),Us.subVectors(t.b,_r),Os.subVectors(t.c,_r),!nc(Ud,ks,Us,Os,go)))return!1;Bn.subVectors(Us,ks),zn.subVectors(Os,Us),os.subVectors(ks,Os);let e=[0,-Bn.z,Bn.y,0,-zn.z,zn.y,0,-os.z,os.y,Bn.z,0,-Bn.x,zn.z,0,-zn.x,os.z,0,-os.x,-Bn.y,Bn.x,0,-zn.y,zn.x,0,-os.y,os.x,0];return nc(e,ks,Us,Os,go)?(vo.crossVectors(Bn,zn),e=[vo.x,vo.y,vo.z],nc(e,ks,Us,Os,go)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},In=[new q,new q,new q,new q,new q,new q,new q,new q],Qi=new q,mo=new Vn,ks=new q,Us=new q,Os=new q,Bn=new q,zn=new q,os=new q,_r=new q,go=new q,vo=new q,as=new q,Ud=[1,0,0,0,1,0,0,0,1];function nc(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){as.fromArray(s,r);let a=n.x*Math.abs(as.x)+n.y*Math.abs(as.y)+n.z*Math.abs(as.z),l=t.dot(as),h=e.dot(as),c=i.dot(as);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var $e=new q,xo=new Jt,Od=0,jt=class extends mn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Od++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Nh,this.updateRanges=[],this.gpuType=gi,this.version=0,this._normalizationScale=t!==void 0?Hc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)xo.fromBufferAttribute(this,e),xo.applyMatrix3(t),this.setXY(e,xo.x,xo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Td(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ed(t,this.array)}};var Lr=class extends jt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ir=class extends jt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var pi=class extends jt{constructor(t,e,i){super(new Float32Array(t),e,i)}},Bd=new Vn,br=new q,sc=new q,Ci=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Bd.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;br.subVectors(t,this.center);let e=br.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(br,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(br.copy(t.center).add(sc)),this.expandByPoint(br.copy(t.center).sub(sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zd=0,Ui=new ye,rc=new vn,Bs=new q,Pi=new Vn,wr=new Vn,un=new q,yo=new q,_o=new q,Le=class s extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bd(t)?Ir:Lr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ui.makeRotationFromQuaternion(t),this.applyMatrix4(Ui),this}rotateX(t){return Ui.makeRotationX(t),this.applyMatrix4(Ui),this}rotateY(t){return Ui.makeRotationY(t),this.applyMatrix4(Ui),this}rotateZ(t){return Ui.makeRotationZ(t),this.applyMatrix4(Ui),this}translate(t,e,i){return Ui.makeTranslation(t,e,i),this.applyMatrix4(Ui),this}scale(t,e,i){return Ui.makeScale(t,e,i),this.applyMatrix4(Ui),this}lookAt(t){return rc.lookAt(t),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pi(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Pi.setFromBufferAttribute(r),this.morphTargetsRelative?(yo.addVectors(this.boundingBox.min,Pi.min),_o.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(yo),this.boundingBox.expandByPoint(_o)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let i=this.boundingSphere.center;if(Pi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];wr.setFromBufferAttribute(a),this.morphTargetsRelative?(yo.addVectors(Pi.min,wr.min),_o.addVectors(Pi.max,wr.max),Pi.expandByPoint(yo),Pi.expandByPoint(_o)):(Pi.expandByPoint(wr.min),Pi.expandByPoint(wr.max))}Pi.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)un.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(un));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)un.fromBufferAttribute(a,h),l&&(Bs.fromBufferAttribute(t,h),un.add(Bs)),n=Math.max(n,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new jt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],h=new Uint8Array(i.count);for(let D=0;D<i.count;D++)a[D]=new q,l[D]=new q;let c=new q,u=new q,d=new q,f=new Jt,p=new Jt,v=new Jt,m=new q,g=new q;function y(D,R,A){h[D]=h[R]=h[A]=1,c.fromBufferAttribute(i,D),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,A),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,A),u.sub(c),d.sub(c),p.sub(f),v.sub(f);let F=1/(p.x*v.y-v.x*p.y);isFinite(F)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(F),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(F),a[D].add(m),a[R].add(m),a[A].add(m),l[D].add(g),l[R].add(g),l[A].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let D=0,R=_.length;D<R;++D){let A=_[D],F=A.start,C=A.count;for(let I=F,N=Math.min(t.count,F+C);I<N;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let E=new q,w=new q,S=new q,x=new q;function b(D){S.fromBufferAttribute(n,D),x.copy(S);let R=a[D];E.copy(R),E.sub(S.multiplyScalar(S.dot(R))).normalize(),E.lengthSq()===0&&(Math.abs(x.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(x,E).normalize()),w.crossVectors(x,R);let F=w.dot(l[D])<0?-1:1;o.setXYZW(D,E.x,E.y,E.z,F)}for(let D=0,R=i.count;D<R;++D)h[D]&&b(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new jt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new q,r=new q,o=new q,a=new q,l=new q,h=new q,c=new q,u=new q;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),c.subVectors(o,r),u.subVectors(n,r),c.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,m),a.add(c),l.add(c),h.add(c),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),c.subVectors(o,r),u.subVectors(n,r),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,u=a.normalized,d=new h.constructor(l.length*c),f=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*c;for(let g=0;g<c;g++)d[p++]=h[f++]}return new jt(d,c,u)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],h=t(l,i);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(n[l]=c,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let h in n){let c=n[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var oc=new q,Hd=new q,Gd=new Yt,tn=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=oc.subVectors(i,e).cross(Hd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(oc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Gd.getNormalMatrix(t),n=this.coplanarPoint(oc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Vd=0,us=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=qr(),this.name="",this.type="Material",this.blending=js,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=xs,this.blendEquation=sn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bo,this.stencilZFail=Bo,this.stencilZPass=Bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new tn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Jt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Pn=new q,ac=new q,bo=new q,wo=new q,Qo=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){ac.copy(t).add(e).multiplyScalar(.5),bo.copy(e).sub(t).normalize(),wo.copy(this.origin).sub(ac);let r=t.distanceTo(e)*.5,o=-this.direction.dot(bo),a=wo.dot(this.direction),l=-wo.dot(bo),h=wo.lengthSq(),c=Math.abs(1-o*o),u,d,f,p;if(c>0)if(u=o*l-a,d=o*a-l,p=r*c,u>=0)if(d>=-p)if(d<=p){let v=1/c;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+h}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(ac).addScaledVector(bo,d),f}intersectSphere(t,e){if(t.radius<0)return null;Pn.subVectors(t.center,this.origin);let i=Pn.dot(this.direction),n=Pn.dot(Pn)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,n=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,n=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,o=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,o=(t.min.y-d.y)*c),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,i,n,r){let o=this.origin,a=this.direction,l=a.x,h=a.y,c=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,v=e.y-o.y,m=e.z-o.z,g=i.x-o.x,y=i.y-o.y,_=i.z-o.z,E=Math.abs(l),w=Math.abs(h),S=Math.abs(c),x,b,D,R,A,F,C,I,N,V,O,H;if(E>=w&&E>=S?(D=l,F=u,N=p,H=g,l>=0?(x=h,b=c,R=d,A=f,C=v,I=m,V=y,O=_):(x=c,b=h,R=f,A=d,C=m,I=v,V=_,O=y)):w>=S?(D=h,F=d,N=v,H=y,h>=0?(x=c,b=l,R=f,A=u,C=m,I=p,V=_,O=g):(x=l,b=c,R=u,A=f,C=p,I=m,V=g,O=_)):(D=c,F=f,N=m,H=_,c>=0?(x=l,b=h,R=u,A=d,C=p,I=v,V=g,O=y):(x=h,b=l,R=d,A=u,C=v,I=p,V=y,O=g)),D===0)return null;let G=x/D,j=b/D,rt=1/D,at=R-G*F,Dt=A-j*F,Q=C-G*N,ct=I-j*N,wt=V-G*H,Ft=O-j*H,_t=wt*ct-Ft*Q,kt=at*Ft-Dt*wt,Pe=Q*Dt-ct*at;if(n){if(_t<0||kt<0||Pe<0)return null}else if((_t<0||kt<0||Pe<0)&&(_t>0||kt>0||Pe>0))return null;let Ot=_t+kt+Pe;if(Ot===0)return null;let oe=rt*(_t*F+kt*N+Pe*H);return(Ot>0?oe<0:oe>0)?null:this.at(oe/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ta=class extends us{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=_c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Yl=new ye,cs=new Qo,So=new Ci,$l=new q,Mo=new q,To=new q,Eo=new q,Zl=new q,Jl=new q,jl=new q,Ao=new Jt,Ro=new Jt,Co=new Jt,cc=new he,Lo=new he,Ql=new q,Io=new q,ge=class extends vn{constructor(t=new Le,e=new ta){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],o=n.morphAttributes[t],a=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Lo.setScalar(0);for(let h=0,c=o.length;h<c;h++){let u=l[h];u!==0&&(cc.fromBufferAttribute(o[h],e),a?Lo.addScaledVector(cc,u):Lo.addScaledVector(cc.sub(i),u))}i.add(Lo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(So.containsPoint(cs.origin)===!1&&(cs.intersectSphere(So,$l)===null||cs.origin.distanceToSquared($l)>(t.far-t.near)**2))&&(Yl.copy(r).invert(),cs.copy(t.ray).applyMatrix4(Yl),!(i.boundingBox!==null&&cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let E=y,w=_;E<w;E+=3){let S=a.getX(E),x=a.getX(E+1),b=a.getX(E+2);n=Po(this,g,t,i,h,c,u,S,x,b),n&&(n.faceIndex=Math.floor(E/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let y=a.getX(m),_=a.getX(m+1),E=a.getX(m+2);n=Po(this,o,t,i,h,c,u,y,_,E),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let E=y,w=_;E<w;E+=3){let S=E,x=E+1,b=E+2;n=Po(this,g,t,i,h,c,u,S,x,b),n&&(n.faceIndex=Math.floor(E/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let y=m,_=m+1,E=m+2;n=Po(this,o,t,i,h,c,u,y,_,E),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Wd(s,t,e,i,n,r,o,a){let l;if(t.side===oi?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===Kn,a),l===null)return null;Io.copy(a),Io.applyMatrix4(s.matrixWorld);let h=e.ray.origin.distanceTo(Io);return h<e.near||h>e.far?null:{distance:h,point:Io.clone(),object:s}}function Po(s,t,e,i,n,r,o,a,l,h){s.getVertexAttribute("position",a,Mo),s.getVertexAttribute("position",l,To),s.getVertexAttribute("position",h,Eo);let c=Wd(s,t,e,i,Mo,To,Eo,Ql);if(c){let u=new q;Cr.getBarycoord(Ql,Mo,To,Eo,u),n&&(s.getVertexAttribute("uv",a,Ao),s.getVertexAttribute("uv",l,Ro),s.getVertexAttribute("uv",h,Co),c.uv=new Jt().addScaledVector(Ao,u.x).addScaledVector(Ro,u.y).addScaledVector(Co,u.z)),r&&(s.getVertexAttribute("uv1",a,Ao),s.getVertexAttribute("uv1",l,Ro),s.getVertexAttribute("uv1",h,Co),c.uv1=new Jt().addScaledVector(Ao,u.x).addScaledVector(Ro,u.y).addScaledVector(Co,u.z)),o&&(s.getVertexAttribute("normal",a,Zl),s.getVertexAttribute("normal",l,Jl),s.getVertexAttribute("normal",h,jl),c.normal=new q().addScaledVector(Zl,u.x).addScaledVector(Jl,u.y).addScaledVector(jl,u.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new q,materialIndex:0};Cr.getNormal(Mo,To,Eo,d.normal),c.face=d,c.barycoord=u}return c}var Hi=class extends mi{constructor(t=null,e=1,i=1,n,r,o,a,l,h=Ne,c=Ne,u,d){super(null,o,a,l,h,c,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ds=class extends jt{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ls=new Ci,qd=new Jt(.5,.5),Do=new q,fs=class{constructor(t=new tn,e=new tn,i=new tn,n=new tn,r=new tn,o=new tn){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bi,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],h=r[3],c=r[4],u=r[5],d=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],y=r[12],_=r[13],E=r[14],w=r[15];if(n[0].setComponents(h-o,f-c,g-p,w-y).normalize(),n[1].setComponents(h+o,f+c,g+p,w+y).normalize(),n[2].setComponents(h+a,f+u,g+v,w+_).normalize(),n[3].setComponents(h-a,f-u,g-v,w-_).normalize(),i)n[4].setComponents(l,d,m,E).normalize(),n[5].setComponents(h-l,f-d,g-m,w-E).normalize();else if(n[4].setComponents(h-l,f-d,g-m,w-E).normalize(),e===Bi)n[5].setComponents(h+l,f+d,g+m,w+E).normalize();else if(e===Tr)n[5].setComponents(l,d,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){ls.center.set(0,0,0);let e=qd.distanceTo(t.center);return ls.radius=.7071067811865476+e,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Do.x=n.normal.x>0?t.max.x:t.min.x,Do.y=n.normal.y>0?t.max.y:t.min.y,Do.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Do)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},th=new ye,ea=class s{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];th.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new fs),i[n].setFromProjectionMatrix(th,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new fs),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Pr=class extends mi{constructor(t=[],e=kn,i,n,r,o,a,l,h,c){super(t,e,i,n,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Gi=class extends mi{constructor(t,e,i=Ni,n,r,o,a=Ne,l=Ne,h,c=pn,u=1){if(c!==pn&&c!==_n)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,o,a,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Dr=class extends Gi{constructor(t,e=Ni,i=kn,n,r,o=Ne,a=Ne,l,h=pn){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,i,n,r,o,a,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fr=class extends mi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ys=class s extends Le{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,n,o,2),p("x","z","y",1,-1,t,i,-e,n,o,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new pi(h,3)),this.setAttribute("normal",new pi(c,3)),this.setAttribute("uv",new pi(u,2));function p(v,m,g,y,_,E,w,S,x,b,D){let R=E/x,A=w/b,F=E/2,C=w/2,I=S/2,N=x+1,V=b+1,O=0,H=0,G=new q;for(let j=0;j<V;j++){let rt=j*A-C;for(let at=0;at<N;at++){let Dt=at*R-F;G[v]=Dt*y,G[m]=rt*_,G[g]=I,h.push(G.x,G.y,G.z),G[v]=0,G[m]=0,G[g]=S>0?1:-1,c.push(G.x,G.y,G.z),u.push(at/x),u.push(1-j/b),O+=1}}for(let j=0;j<b;j++)for(let rt=0;rt<x;rt++){let at=d+rt+N*j,Dt=d+rt+N*(j+1),Q=d+(rt+1)+N*(j+1),ct=d+(rt+1)+N*j;l.push(at,Dt,ct),l.push(Dt,Q,ct),H+=6}a.addGroup(f,H,D),f+=H,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ps=class s extends Le{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),h=a+1,c=l+1,u=t/a,d=e/l,f=[],p=[],v=[],m=[];for(let g=0;g<c;g++){let y=g*d-o;for(let _=0;_<h;_++){let E=_*u-r;p.push(E,-y,0),v.push(0,0,1),m.push(_/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let _=y+h*g,E=y+h*(g+1),w=y+1+h*(g+1),S=y+1+h*g;f.push(_,E,S),f.push(E,w,S)}this.setIndex(f),this.setAttribute("position",new pi(p,3)),this.setAttribute("normal",new pi(v,3)),this.setAttribute("uv",new pi(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function _s(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(eh(n))n.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(eh(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function vi(s){let t={};for(let e=0;e<s.length;e++){let i=_s(s[e]);for(let n in i)t[n]=i[n]}return t}function eh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Xd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Gc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Hh={clone:_s,merge:vi},Kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends us{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kd,this.fragmentShader=Yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=Xd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Wt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Jt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new q().fromArray(n.value);break;case"v4":this.uniforms[i].value=new he().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Yt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ye().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},we=class extends xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ia=class extends us{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ah,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},na=class extends us{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Fo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Wn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sa=class extends Wn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hc,endingEnd:hc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case uc:r=t,a=2*e-i;break;case dc:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case uc:o=t,l=2*i-e;break;case dc:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let h=(i-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,_=(-1-f)*m+(1.5+f)*v+.5*p,E=f*m-f*v;for(let w=0;w!==a;++w)r[w]=g*o[c+w]+y*o[h+w]+_*o[l+w]+E*o[u+w];return r}},ra=class extends Wn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(i-e)/(n-e),u=1-c;for(let d=0;d!==a;++d)r[d]=o[h+d]*u+o[l+d]*c;return r}},oa=class extends Wn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},aa=class extends Wn{interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let p=(i-e)/(n-e),v=1-p;for(let m=0;m!==a;++m)r[m]=o[h+m]*v+o[l+m]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let v=o[h+p],m=o[l+p],g=f*d+p*2,y=u[g],_=u[g+1],E=t*d+p*2,w=c[E],S=c[E+1],x=Zd(i,e,y,w,n);r[p]=Gh(x,v,_,S,m)}return r}};function Gh(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function $d(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Zd(s,t,e,i,n){let r=(s-t)/(n-t);for(let o=0;o<8;o++){let a=Gh(r,t,e,i,n)-s;if(Math.abs(a)<1e-10)break;let l=$d(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Di=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zs(e,this.TimeBufferType),this.values=zs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:zs(t.times,Array),values:zs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Fo(t.settings)&&(i.settings={inTangents:zs(t.settings.inTangents,Array),outTangents:zs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new aa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Sr:e=this.InterpolantFactoryMethodDiscrete;break;case Yo:e=this.InterpolantFactoryMethodLinear;break;case Oo:e=this.InterpolantFactoryMethodSmooth;break;case lc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return Yo;case this.InterpolantFactoryMethodSmooth:return Oo;case this.InterpolantFactoryMethodBezier:return lc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Fo(this.settings)&&(ih(this.settings.inTangents,t),ih(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Fo(this.settings)&&(nh(this.settings.inTangents,t),nh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Vt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Vt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&Sd(n))for(let a=0,l=n.length;a!==l;++a){let h=n[a];if(isNaN(h)){Vt("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Oo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(n)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let v=e[u+p];if(v!==e[d+p]||v!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Fo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ih(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function nh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=Yo;var qn=class extends Di{constructor(t,e,i){super(t,e,i)}};qn.prototype.ValueTypeName="bool";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=Sr;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var ca=class extends Di{constructor(t,e,i,n){super(t,e,i,n)}};ca.prototype.ValueTypeName="color";var la=class extends Di{constructor(t,e,i,n){super(t,e,i,n)}};la.prototype.ValueTypeName="number";var ha=class extends Wn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),h=t*a;for(let c=h+a;h!==c;h+=4)zi.slerpFlat(r,0,o,h-a,o,h,l);return r}},Nr=class extends Di{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new ha(this.times,this.values,this.getValueSize(),t)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xn=class extends Di{constructor(t,e,i){super(t,e,i)}};Xn.prototype.ValueTypeName="string";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=Sr;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var ua=class extends Di{constructor(t,e,i,n){super(t,e,i,n)}};ua.prototype.ValueTypeName="vector";var da=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){a++,r===!1&&n.onStart!==void 0&&n.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,n.onProgress!==void 0&&n.onProgress(c,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],p=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vh=new da,fa=class{constructor(t){this.manager=t!==void 0?t:Vh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};fa.DEFAULT_MATERIAL_NAME="__DEFAULT";var No=new q,ko=new zi,dn=new q,ms=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(No,ko,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,ko,dn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(No,ko,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,ko,dn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Hn=new q,sh=new Jt,rh=new Jt,_i=class extends ms{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$o*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(z0*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $o*2*Math.atan(Math.tan(z0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z)}getViewSize(t,e){return this.getViewBounds(t,sh,rh),e.subVectors(rh,sh)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(z0*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/h,n*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var $s=class extends ms{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var gs=class extends Le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Hs=-90,Gs=1,Zs=class extends vn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new _i(Hs,Gs,t,e);n.layers=this.layers,this.add(n);let r=new _i(Hs,Gs,t,e);r.layers=this.layers,this.add(r);let o=new _i(Hs,Gs,t,e);o.layers=this.layers,this.add(o);let a=new _i(Hs,Gs,t,e);a.layers=this.layers,this.add(a);let l=new _i(Hs,Gs,t,e);l.layers=this.layers,this.add(l);let h=new _i(Hs,Gs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Tr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},pa=class extends _i{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Vc="\\[\\]\\.:\\/",Jd=new RegExp("["+Vc+"]","g"),Wc="[^"+Vc+"]",jd="[^"+Vc.replace("\\.","")+"]",Qd=/((?:WC+[\/:])*)/.source.replace("WC",Wc),tf=/(WCOD+)?/.source.replace("WCOD",jd),ef=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wc),nf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wc),sf=new RegExp("^"+Qd+tf+ef+nf+"$"),rf=["material","materials","bones","map"],Uo=["__proto__","constructor","prototype"],fc=class{constructor(t,e,i){let n=i||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ce=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jd,"")}static parseTrackName(t){let e=sf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);rf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Uo.includes(i)||Uo.includes(e.objectIndex)||Uo.includes(n)||Uo.includes(r)){Vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[n];if(o===void 0){let h=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+h+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=fc;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Av=new Float32Array(1);var pc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};function qc(s,t,e,i){let n=of(i);switch(e){case Fc:return s*t;case kc:return s*t/n.components*n.byteLength;case ya:return s*t/n.components*n.byteLength;case $n:return s*t*2/n.components*n.byteLength;case _a:return s*t*2/n.components*n.byteLength;case Nc:return s*t*3/n.components*n.byteLength;case ai:return s*t*4/n.components*n.byteLength;case ba:return s*t*4/n.components*n.byteLength;case Br:case zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Hr:case Gr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sa:case Ta:return Math.max(s,16)*Math.max(t,8)/4;case wa:case Ma:return Math.max(s,8)*Math.max(t,8)/2;case Ea:case Aa:case Ca:case La:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ra:case Vr:case Ia:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Da:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Na:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ka:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case za:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Va:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Wa:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case qa:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Xa:case Ka:case Ya:return Math.ceil(s/4)*Math.ceil(t/4)*16;case $a:case Za:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Wr:case Ja:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function of(s){switch(s){case Fi:case Lc:return{byteLength:1,components:1};case Qs:case Ic:case on:return{byteLength:2,components:1};case va:case xa:return{byteLength:2,components:4};case Ni:case ga:case gi:return{byteLength:4,components:1};case Pc:case Dc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function uu(){let s=null,t=!1,e=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function cf(s){let t=new WeakMap;function e(l,h){let c=l.array,u=l.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(h,f),s.bufferData(h,c,u),l.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=s.HALF_FLOAT;else if(c instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,h,c){let u=h.array,d=h.updateRanges;if(s.bindBuffer(c,l),d.length===0)s.bufferSubData(c,0,u);else{d.sort(n);let f=0;for(let p=1;p<d.length;p++){let v=d[f],m=d[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){let m=d[p];s.bufferSubData(c,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function n(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(s.deleteBuffer(h.buffer),t.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,h),c.version=l.version}}return{get:r,remove:o,update:a}}var lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,df=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,wf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Sf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,If=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Pf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Df=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Ff=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Of="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Hf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Vf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$f=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Zf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,tp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ip=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,op=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,ap=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,xp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Tp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ap=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ip=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Up=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Xp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Kp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Yp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$p=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Zp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,jp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,i1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,n1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,a1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,m1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,g1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,v1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,b1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,w1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,S1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,T1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,A1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,C1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,L1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,I1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,D1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,N1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,k1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,U1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,O1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,B1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,z1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,H1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ie={alphahash_fragment:lf,alphahash_pars_fragment:hf,alphamap_fragment:uf,alphamap_pars_fragment:df,alphatest_fragment:ff,alphatest_pars_fragment:pf,aomap_fragment:mf,aomap_pars_fragment:gf,batching_pars_vertex:vf,batching_vertex:xf,begin_vertex:yf,beginnormal_vertex:_f,bsdfs:bf,iridescence_fragment:wf,bumpmap_pars_fragment:Sf,clipping_planes_fragment:Mf,clipping_planes_pars_fragment:Tf,clipping_planes_pars_vertex:Ef,clipping_planes_vertex:Af,color_fragment:Rf,color_pars_fragment:Cf,color_pars_vertex:Lf,color_vertex:If,common:Pf,defaultnormal_vertex:Df,displacementmap_pars_vertex:Ff,displacementmap_vertex:Nf,emissivemap_fragment:kf,emissivemap_pars_fragment:Uf,colorspace_fragment:Of,colorspace_pars_fragment:Bf,envmap_fragment:zf,envmap_common_pars_fragment:Hf,envmap_pars_fragment:Gf,envmap_pars_vertex:Vf,envmap_physical_pars_fragment:tp,envmap_vertex:Wf,fog_vertex:qf,fog_pars_vertex:Xf,fog_fragment:Kf,fog_pars_fragment:Yf,gradientmap_pars_fragment:$f,lightmap_pars_fragment:Zf,lights_lambert_fragment:Jf,lights_lambert_pars_fragment:jf,lights_pars_begin:Qf,lights_toon_fragment:ep,lights_toon_pars_fragment:ip,lights_phong_fragment:np,lights_phong_pars_fragment:sp,lights_physical_fragment:rp,lights_physical_pars_fragment:op,lights_fragment_begin:ap,lights_fragment_maps:cp,lights_fragment_end:lp,lightprobes_pars_fragment:hp,logdepthbuf_fragment:up,logdepthbuf_pars_fragment:dp,logdepthbuf_pars_vertex:fp,logdepthbuf_vertex:pp,map_fragment:mp,map_pars_fragment:gp,map_particle_fragment:vp,map_particle_pars_fragment:xp,metalnessmap_fragment:yp,metalnessmap_pars_fragment:_p,morphinstance_vertex:bp,morphcolor_vertex:wp,morphnormal_vertex:Sp,morphtarget_pars_vertex:Mp,morphtarget_vertex:Tp,normal_fragment_begin:Ep,normal_fragment_maps:Ap,normal_pars_fragment:Rp,normal_pars_vertex:Cp,normal_vertex:Lp,normalmap_pars_fragment:Ip,clearcoat_normal_fragment_begin:Pp,clearcoat_normal_fragment_maps:Dp,clearcoat_pars_fragment:Fp,iridescence_pars_fragment:Np,opaque_fragment:kp,packing:Up,premultiplied_alpha_fragment:Op,project_vertex:Bp,dithering_fragment:zp,dithering_pars_fragment:Hp,roughnessmap_fragment:Gp,roughnessmap_pars_fragment:Vp,shadowmap_pars_fragment:Wp,shadowmap_pars_vertex:qp,shadowmap_vertex:Xp,shadowmask_pars_fragment:Kp,skinbase_vertex:Yp,skinning_pars_vertex:$p,skinning_vertex:Zp,skinnormal_vertex:Jp,specularmap_fragment:jp,specularmap_pars_fragment:Qp,tonemapping_fragment:t1,tonemapping_pars_fragment:e1,transmission_fragment:i1,transmission_pars_fragment:n1,uv_pars_fragment:s1,uv_pars_vertex:r1,uv_vertex:o1,worldpos_vertex:a1,background_vert:c1,background_frag:l1,backgroundCube_vert:h1,backgroundCube_frag:u1,cube_vert:d1,cube_frag:f1,depth_vert:p1,depth_frag:m1,distance_vert:g1,distance_frag:v1,equirect_vert:x1,equirect_frag:y1,linedashed_vert:_1,linedashed_frag:b1,meshbasic_vert:w1,meshbasic_frag:S1,meshlambert_vert:M1,meshlambert_frag:T1,meshmatcap_vert:E1,meshmatcap_frag:A1,meshnormal_vert:R1,meshnormal_frag:C1,meshphong_vert:L1,meshphong_frag:I1,meshphysical_vert:P1,meshphysical_frag:D1,meshtoon_vert:F1,meshtoon_frag:N1,points_vert:k1,points_frag:U1,shadow_vert:O1,shadow_frag:B1,sprite_vert:z1,sprite_frag:H1},Yr=class extends We{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Pr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new Ys(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:_s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:oi,blending:vs});r.uniforms.tEquirect.value=e;let o=new ge(n,r),a=e.minFilter;return e.minFilter===rn&&(e.minFilter=ke),new Zs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},e0=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Zs(1,10,null),this._boxMesh=new ge(new Ys(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===kn||t.mapping===Yn?(this._cubemapMaterial===null&&(this._cubemapMaterial=qh(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function i0(s,t,e){return new Yr(s,{minFilter:rn,generateMipmaps:t,type:on,colorSpace:hs,depthBuffer:e})}function ir(s,t,e){return new xn({name:s,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:oi,blending:vs,depthTest:!1,depthWrite:!1})}function Wh(s){return ir(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function qh(s){return ir(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var G1=256,Xh=256,V1=512,Yc=class{constructor(t){this._cubeMapGenerator=new e0(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,o=Math.min(Math.max(ja(6/r),16),G1),a=Math.min(2*o,Xh),l=2/a,h=2/o,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=i0(o,!1,!1),i.texture.minFilter=ke);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=W1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(c*c),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===kn||t.mapping===Yn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ja(n),Xh),V1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=i0(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function W1(){return ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Et={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},wn={basic:{uniforms:vi([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:vi([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:vi([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:vi([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:vi([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:vi([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:vi([Et.points,Et.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:vi([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:vi([Et.common,Et.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:vi([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:vi([Et.sprite,Et.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:vi([Et.common,Et.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:vi([Et.lights,Et.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};wn.physical={uniforms:vi([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Qa={r:0,b:0,g:0},q1=new ye,du=new Yt;du.set(-1,0,0,0,1,0,0,0,1);function X1(s,t,e,i,n,r){let o=new Wt(0),a=n===!0?0:1,l,h,c=null,u=0,d=null,f=new WeakMap,p=null;function v(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let x=S.mapping;(x===kn||x===Yn||x===Ur||x===Or)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=t.get(S)}return S}function m(w){let S=w.background,x=f.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(w,x));let b=w.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==b){let D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new Yc(s)),x.renderTarget=p.fromTexture(S,b,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function g(w){let S=!1,x=v(w);x===null?_(o,a):x&&x.isColor&&(_(x,1),S=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(w,S){let x=v(S);x&&x.isCubeTexture?(h===void 0&&(h=new ge(new Ys(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:_s(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(q1.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(du),h.material.toneMapped=ce.getTransfer(x.colorSpace)!==me,(c!==x||u!==x.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,c=x,u=x.version,d=s.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ge(new ps(2,2),new xn({name:"BackgroundMaterial",uniforms:_s(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ce.getTransfer(x.colorSpace)!==me,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(c!==x||u!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,c=x,u=x.version,d=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function _(w,S){w.getRGB(Qa,Gc(s)),e.buffers.color.setClear(Qa.r,Qa.g,Qa.b,S,r)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),a=S,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,_(o,a)},render:g,addToRenderList:y,dispose:E}}function K1(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,o=!1;function a(A,F,C,I,N){let V=!1,O=u(A,I,C,F);r!==O&&(r=O,h(r.object)),V=f(A,I,C,N),V&&p(A,I,C,N),N!==null&&t.update(N,s.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,E(A,F,C,I),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return s.createVertexArray()}function h(A){return s.bindVertexArray(A)}function c(A){return s.deleteVertexArray(A)}function u(A,F,C,I){let N=I.wireframe===!0,V=i[F.id];V===void 0&&(V={},i[F.id]=V);let O=A.isInstancedMesh===!0?A.id:0,H=V[O];H===void 0&&(H={},V[O]=H);let G=H[C.id];G===void 0&&(G={},H[C.id]=G);let j=G[N];return j===void 0&&(j=d(l()),G[N]=j),j}function d(A){let F=[],C=[],I=[];for(let N=0;N<e;N++)F[N]=0,C[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:C,attributeDivisors:I,object:A,attributes:{},index:null}}function f(A,F,C,I){let N=r.attributes,V=F.attributes,O=0,H=C.getAttributes();for(let G in H)if(H[G].location>=0){let rt=N[G],at=V[G];if(at===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(at=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(at=A.instanceColor)),rt===void 0||rt.attribute!==at||at&&rt.data!==at.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function p(A,F,C,I){let N={},V=F.attributes,O=0,H=C.getAttributes();for(let G in H)if(H[G].location>=0){let rt=V[G];rt===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(rt=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(rt=A.instanceColor));let at={};at.attribute=rt,rt&&rt.data&&(at.data=rt.data),N[G]=at,O++}r.attributes=N,r.attributesNum=O,r.index=I}function v(){let A=r.newAttributes;for(let F=0,C=A.length;F<C;F++)A[F]=0}function m(A){g(A,0)}function g(A,F){let C=r.newAttributes,I=r.enabledAttributes,N=r.attributeDivisors;C[A]=1,I[A]===0&&(s.enableVertexAttribArray(A),I[A]=1),N[A]!==F&&(s.vertexAttribDivisor(A,F),N[A]=F)}function y(){let A=r.newAttributes,F=r.enabledAttributes;for(let C=0,I=F.length;C<I;C++)F[C]!==A[C]&&(s.disableVertexAttribArray(C),F[C]=0)}function _(A,F,C,I,N,V,O){O===!0?s.vertexAttribIPointer(A,F,C,N,V):s.vertexAttribPointer(A,F,C,I,N,V)}function E(A,F,C,I){v();let N=I.attributes,V=C.getAttributes(),O=F.defaultAttributeValues;for(let H in V){let G=V[H];if(G.location>=0){let j=N[H];if(j===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(j=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(j=A.instanceColor)),j!==void 0){let rt=j.normalized,at=j.itemSize,Dt=t.get(j);if(Dt===void 0)continue;let Q=Dt.buffer,ct=Dt.type,wt=Dt.bytesPerElement,Ft=ct===s.INT||ct===s.UNSIGNED_INT||j.gpuType===ga;if(j.isInterleavedBufferAttribute){let _t=j.data,kt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,Pe=j.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Ot=0;Ot<G.locationSize;Ot++)g(G.location+Ot,_t.meshPerAttribute);A.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Ot=0;Ot<G.locationSize;Ot++)m(G.location+Ot);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let Ot=0;Ot<G.locationSize;Ot++)_(G.location+Ot,at/G.locationSize,ct,rt,kt*wt,(Pe+at/G.locationSize*Ot)*wt,Ft)}else{if(j.isInstancedBufferAttribute){for(let _t=0;_t<G.locationSize;_t++)g(G.location+_t,j.meshPerAttribute);A.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let _t=0;_t<G.locationSize;_t++)m(G.location+_t);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let _t=0;_t<G.locationSize;_t++)_(G.location+_t,at/G.locationSize,ct,rt,at*wt,at/G.locationSize*_t*wt,Ft)}}else if(O!==void 0){let rt=O[H];if(rt!==void 0)switch(rt.length){case 2:s.vertexAttrib2fv(G.location,rt);break;case 3:s.vertexAttrib3fv(G.location,rt);break;case 4:s.vertexAttrib4fv(G.location,rt);break;default:s.vertexAttrib1fv(G.location,rt)}}}}y()}function w(){D();for(let A in i){let F=i[A];for(let C in F){let I=F[C];for(let N in I){let V=I[N];for(let O in V)c(V[O].object),delete V[O];delete I[N]}}delete i[A]}}function S(A){if(i[A.id]===void 0)return;let F=i[A.id];for(let C in F){let I=F[C];for(let N in I){let V=I[N];for(let O in V)c(V[O].object),delete V[O];delete I[N]}}delete i[A.id]}function x(A){for(let F in i){let C=i[F];for(let I in C){let N=C[I];if(N[A.id]===void 0)continue;let V=N[A.id];for(let O in V)c(V[O].object),delete V[O];delete N[A.id]}}}function b(A){for(let F in i){let C=i[F],I=A.isInstancedMesh===!0?A.id:0,N=C[I];if(N!==void 0){for(let V in N){let O=N[V];for(let H in O)c(O[H].object),delete O[H];delete N[V]}delete C[I],Object.keys(C).length===0&&delete i[F]}}}function D(){R(),o=!0,r!==n&&(r=n,h(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:D,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Y1(s,t,e){let i;function n(l){i=l}function r(l,h){s.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,c){c!==0&&(s.drawArraysInstanced(i,l,h,c),e.update(h,i,c))}function a(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=h[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function $1(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(x){return!(x!==ai&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===on&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Fi&&x!==gi&&!b&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(Xt("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:E,maxSamples:w,samples:S}}function Z1(s){let t=this,e=null,i=0,n=!1,r=!1,o=new tn,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!n||p===null||p.length===0||r&&!m)r?c(null):h();else{let y=r?0:i,_=y*4,E=g.clippingState||null;l.value=E,E=c(p,d,_,f);for(let w=0;w!==_;++w)E[w]=e[w];g.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,d,f,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,E=f;_!==v;++_,E+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(m,E),m[E+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Kh=256,J1=3,j1=20,fu=256,pu=16,Q1=3,tm=new q,em=new Wt,n0=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new e0(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=tm}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(em));let m=new Zs(i,n,c);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Kh,ja(t))}_fromTexture(t,e){t.mapping===kn||t.mapping===Yn?this._setSize(t.image.length===0?Kh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=i0(t,!1,!1),i=Math.log2(t)-J1;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=i0(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=im(),this._integrationMaterial=nm());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pu);for(let o=0;o<=i;o++){let a=s.lodToRoughness(o,i);if(o>i-Q1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(fu*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=sm());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function im(){return ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function nm(){return ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sm(){return ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${j1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function rm(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ur||f===Or)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new Yr(p.height);return v.fromEquirectangularTexture(s,d),t.set(d,v),d.addEventListener("dispose",h),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Ur||f===Or,v=f===kn||f===Yn;if(p||v){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new n0(s)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new n0(s)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",c),m.texture):null}}}return d}function a(d,f){return f===Ur?d.mapping=kn:f===Or&&(d.mapping=Yn),d}function l(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function om(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&fn("WebGLRenderer: "+i+" extension not supported."),n}}}function am(s,t,e,i){let n={},r=new WeakMap,o=new FinalizationRegistry(p=>delete n[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete n[p.id],o.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,v){return n[v.id]!==void 0||(v.addEventListener("dispose",a),n[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function c(p){let v=p.attributes;for(let m in v)t.update(v[m],s.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,_=m.count>=65535?Ir:Lr,E=new _(Math.ceil(y/3)*6,1),w=E.array;if(v!==null){let x=v.array;g=v.version;for(let b=0,D=0;b<y;b+=3){let R=x[b+0],A=x[b+1],F=x[b+2];w[D++]=R,w[D++]=A,w[D++]=A,w[D++]=F,w[D++]=F,w[D++]=R}}else{g=m.version;for(let x=0,b=0;x<y;x+=3){let D=x+0,R=x+1,A=x+2;w[b++]=D,w[b++]=R,w[b++]=R,w[b++]=A,w[b++]=A,w[b++]=D}}E.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,E)}function d(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in n){let v=n[p].deref();v!==void 0&&l(v)}}return{get:h,update:c,getWireframeAttribute:d,dispose:f}}function cm(s,t,e){let i;function n(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*o),e.update(d,i,1)}function h(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*o,f),e.update(d,i,f))}function c(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];e.update(v,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function lm(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Vt("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function hm(s,t,e){let i=new WeakMap,n=new he;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,d=i.get(a);if(d===void 0||d.count!==u){let D=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let E=a.attributes.position.count*_,w=1;E>t.maxTextureSize&&(w=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let S=new Float32Array(E*w*4*u),x=new Ar(S,E,w,u);x.type=gi,x.needsUpdate=!0;let b=_*4;for(let R=0;R<u;R++){let A=m[R],F=g[R],C=y[R],I=E*w*4*R;for(let N=0;N<A.count;N++){let V=N*b;f===!0&&(n.fromBufferAttribute(A,N),S[I+V+0]=n.x,S[I+V+1]=n.y,S[I+V+2]=n.z,S[I+V+3]=0),p===!0&&(n.fromBufferAttribute(F,N),S[I+V+4]=n.x,S[I+V+5]=n.y,S[I+V+6]=n.z,S[I+V+7]=0),v===!0&&(n.fromBufferAttribute(C,N),S[I+V+8]=n.x,S[I+V+9]=n.y,S[I+V+10]=n.z,S[I+V+11]=C.itemSize===4?n.w:1)}}d={count:u,texture:x,size:new Jt(E,w)},i.set(a,d),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<h.length;v++)f+=h[v];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function um(s,t,e,i,n){let r=new WeakMap;function o(h){let c=n.render.frame,u=h.geometry,d=t.get(h,u);if(r.get(d)!==c&&(t.update(d),r.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,s.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function a(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var dm={[bc]:"LINEAR_TONE_MAPPING",[wc]:"REINHARD_TONE_MAPPING",[Sc]:"CINEON_TONE_MAPPING",[Mc]:"ACES_FILMIC_TONE_MAPPING",[Ec]:"AGX_TONE_MAPPING",[Ac]:"NEUTRAL_TONE_MAPPING",[Tc]:"CUSTOM_TONE_MAPPING"};function fm(s,t,e,i,n,r){let o=new We(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,h=null,c=new Le;c.setAttribute("position",new pi([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new pi([0,2,0,0,2,0],2));let u=new we({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new ge(c,u),f=new $s(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,y=null,_=[],E=!1,w=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),l!==null&&l.setSize(S,x);for(let b=0;b<_.length;b++){let D=_[b];D.setSize&&D.setSize(S,x)}},this.setEffects=function(S){_=S,E=_.length>0&&_[0].isRenderPass===!0;let x=o.width,b=o.height;_.length>0&&a===null&&(a=new We(x,b,{type:on,depthBuffer:!1,stencilBuffer:!1}),l=new We(x,b,{type:on,depthBuffer:!1,stencilBuffer:!1}));let D=n===!0&&_.some(R=>R.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&h===null&&(h=new Gi(x,b),r===!0&&(h.format=_n,h.type=ys)),o.dispose(),o.depthTexture=D?h:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let R=0;R<_.length;R++){let A=_[R];A.setSize&&A.setSize(x,b),D&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(h)}},this.begin=function(S,x){if(m||S.toneMapping===yn&&_.length===0)return!1;if(y=x,x!==null){let b=x.width,D=x.height;(o.width!==b||o.height!==D)&&this.setSize(b,D)}return E===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=yn,!0},this.hasRenderPass=function(){return E},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),b=(x-w)/1e3;w=x;let D=o,R=a;for(let A=0;A<_.length;A++){let F=_[A];F.enabled!==!1&&(F.render(S,R,D,b),F.needsSwap!==!1&&(D=R,R=R===a?l:a))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,u.defines={},ce.getTransfer(p)===me&&(u.defines.SRGB_TRANSFER="");let A=dm[v];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(y),S.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),u.dispose()}}var mu=new mi,gu=new Gi(1,1),vu=new Dr(1),xu=new Ar,yu=new jo,_u=new Pr,Yh=[],$h=[],Zh=new Float32Array(16),Jh=new Float32Array(9),jh=new Float32Array(4);function nr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Yh[n];if(r===void 0&&(r=new Float32Array(n),Yh[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function je(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Qe(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function r0(s,t){let e=$h[t];e===void 0&&(e=new Int32Array(t),$h[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function pm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function mm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2fv(this.addr,t),Qe(e,t)}}function gm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;s.uniform3fv(this.addr,t),Qe(e,t)}}function vm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4fv(this.addr,t),Qe(e,t)}}function xm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;jh.set(i),s.uniformMatrix2fv(this.addr,!1,jh),Qe(e,i)}}function ym(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;Jh.set(i),s.uniformMatrix3fv(this.addr,!1,Jh),Qe(e,i)}}function _m(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;Zh.set(i),s.uniformMatrix4fv(this.addr,!1,Zh),Qe(e,i)}}function bm(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function wm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2iv(this.addr,t),Qe(e,t)}}function Sm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;s.uniform3iv(this.addr,t),Qe(e,t)}}function Mm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4iv(this.addr,t),Qe(e,t)}}function Tm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Em(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2uiv(this.addr,t),Qe(e,t)}}function Am(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;s.uniform3uiv(this.addr,t),Qe(e,t)}}function Rm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4uiv(this.addr,t),Qe(e,t)}}function o0(s){return s.version===0&&(s.compareFunction=Bc,s.needsUpdate=!0),s}function Cm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=o0(gu):r=mu,e.setTexture2D(t||r,n)}function Lm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||yu,n)}function Im(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=o0(vu):r=_u,e.setTextureCube(t||r,n)}function Pm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||xu,n)}function Dm(s){switch(s){case 5126:return pm;case 35664:return mm;case 35665:return gm;case 35666:return vm;case 35674:return xm;case 35675:return ym;case 35676:return _m;case 5124:case 35670:return bm;case 35667:case 35671:return wm;case 35668:case 35672:return Sm;case 35669:case 35673:return Mm;case 5125:return Tm;case 36294:return Em;case 36295:return Am;case 36296:return Rm;case 35678:case 36198:case 36298:case 36306:case 35682:return Cm;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return Im;case 36289:case 36303:case 36311:case 36292:return Pm}}function Fm(s,t){s.uniform1fv(this.addr,t)}function Nm(s,t){let e=nr(t,this.size,2);s.uniform2fv(this.addr,e)}function km(s,t){let e=nr(t,this.size,3);s.uniform3fv(this.addr,e)}function Um(s,t){let e=nr(t,this.size,4);s.uniform4fv(this.addr,e)}function Om(s,t){let e=nr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Bm(s,t){let e=nr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function zm(s,t){let e=nr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Hm(s,t){s.uniform1iv(this.addr,t)}function Gm(s,t){s.uniform2iv(this.addr,t)}function Vm(s,t){s.uniform3iv(this.addr,t)}function Wm(s,t){s.uniform4iv(this.addr,t)}function qm(s,t){s.uniform1uiv(this.addr,t)}function Xm(s,t){s.uniform2uiv(this.addr,t)}function Km(s,t){s.uniform3uiv(this.addr,t)}function Ym(s,t){s.uniform4uiv(this.addr,t)}function $m(s,t,e){let i=this.cache,n=t.length,r=r0(e,n);je(i,r)||(s.uniform1iv(this.addr,r),Qe(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=o0(gu):o=mu;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,r[a])}function Zm(s,t,e){let i=this.cache,n=t.length,r=r0(e,n);je(i,r)||(s.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||yu,r[o])}function Jm(s,t,e){let i=this.cache,n=t.length,r=r0(e,n);je(i,r)||(s.uniform1iv(this.addr,r),Qe(i,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=o0(vu):o=_u;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,r[a])}function jm(s,t,e){let i=this.cache,n=t.length,r=r0(e,n);je(i,r)||(s.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||xu,r[o])}function Qm(s){switch(s){case 5126:return Fm;case 35664:return Nm;case 35665:return km;case 35666:return Um;case 35674:return Om;case 35675:return Bm;case 35676:return zm;case 5124:case 35670:return Hm;case 35667:case 35671:return Gm;case 35668:case 35672:return Vm;case 35669:case 35673:return Wm;case 5125:return qm;case 36294:return Xm;case 36295:return Km;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return jm}}var $c=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Dm(e.type)}},Zc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qm(e.type)}},Jc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},Xc=/(\w+)(\])?(\[|\.)?/g;function Qh(s,t){s.seq.push(t),s.map[t.id]=t}function t2(s,t,e){let i=s.name,n=i.length;for(Xc.lastIndex=0;;){let r=Xc.exec(i),o=Xc.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===n){Qh(e,h===void 0?new $c(a,s,t):new Zc(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Jc(a),Qh(e,u)),e=u}}}var er=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);t2(a,l,this)}let n=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function tu(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var e2=37297,i2=0;function n2(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var eu=new Yt;function s2(s){ce._getMatrix(eu,ce.workingColorSpace,s);let t=`mat3( ${eu.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(s)){case Mr:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function iu(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+n2(s.getShaderSource(t),a)}else return r}function r2(s,t){let e=s2(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var o2={[bc]:"Linear",[wc]:"Reinhard",[Sc]:"Cineon",[Mc]:"ACESFilmic",[Ec]:"AgX",[Ac]:"Neutral",[Tc]:"Custom"};function a2(s,t){let e=o2[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var t0=new q;function c2(){ce.getLuminanceCoefficients(t0);let s=t0.x.toFixed(4),t=t0.y.toFixed(4),e=t0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function h2(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function u2(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Kr(s){return s!==""}function nu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function su(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var d2=/^[ \t]*#include +<([\w\d./]+)>/gm;function jc(s){return s.replace(d2,f2)}function f2(s,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jc(e)}var p2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ru(s){return s.replace(p2,m2)}function m2(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function ou(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var g2={[kr]:"SHADOWMAP_TYPE_PCF",[Js]:"SHADOWMAP_TYPE_VSM"};function v2(s){return g2[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var x2={[Yn]:"ENVMAP_MODE_REFRACTION"};function y2(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":x2[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _2={[_c]:"ENVMAP_BLENDING_MULTIPLY",[Mh]:"ENVMAP_BLENDING_MIX",[Th]:"ENVMAP_BLENDING_ADD"};function b2(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":_2[s.combine]||"ENVMAP_BLENDING_NONE"}function w2(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=v2(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=y2(e),u=b2(e),d=l2(e),f=h2(r),p=n.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Kr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Kr).join(`
`),m.length>0&&(m+=`
`)):(v=[ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),m=[ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yn?"#define TONE_MAPPING":"",e.toneMapping!==yn?ie.tonemapping_pars_fragment:"",e.toneMapping!==yn?a2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,r2("linearToOutputTexel",e.outputColorSpace),c2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Kr).join(`
`)),o=jc(o),o=nu(o,e),o=su(o,e),a=jc(a),a=nu(a,e),a=su(a,e),o=ru(o),a=ru(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Ae?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ae?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+o,_=g+m+a,E=tu(n,n.VERTEX_SHADER,y),w=tu(n,n.FRAGMENT_SHADER,_);n.attachShader(p,E),n.attachShader(p,w),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function S(R){if(s.debug.checkShaderErrors){let A=n.getProgramInfoLog(p)||"",F=n.getShaderInfoLog(E)||"",C=n.getShaderInfoLog(w)||"",I=A.trim(),N=F.trim(),V=C.trim(),O=!0,H=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,E,w);else{let G=iu(n,E,"vertex"),j=iu(n,w,"fragment");Vt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+G+`
`+j)}else I!==""?Xt("WebGLProgram: Program Info Log:",I):(N===""||V==="")&&(H=!1);H&&(R.diagnostics={runnable:O,programLog:I,vertexShader:{log:N,prefix:v},fragmentShader:{log:V,prefix:m}})}n.deleteShader(E),n.deleteShader(w),x=new er(n,p),b=u2(n,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=n.getProgramParameter(p,e2)),D},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=w,this}var S2=0,Qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new tl(t),e.set(t,i)),i}},tl=class{constructor(t){this.id=S2++,this.code=t,this.usedTimes=0}};function M2(s){return s===$n||s===Vr||s===Wr}function T2(s,t,e,i,n,r){let o=new Rr,a=new Qc,l=new Set,h=[],c=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,D,R,A,F){let C=R.fog,I=A.geometry,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=t.get(x.envMap||N,V),H=d[x.type],G=i.precision;x.precision!==null&&(G=i.getMaxPrecision(x.precision),G!==x.precision&&Xt("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let j=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,rt=j!==void 0?j.length:0,at=0;I.morphAttributes.position!==void 0&&(at=1),I.morphAttributes.normal!==void 0&&(at=2),I.morphAttributes.color!==void 0&&(at=3);let Dt,Q,ct,wt;if(H){let Mt=wn[H];Dt=Mt.vertexShader,Q=Mt.fragmentShader}else{Dt=x.vertexShader,Q=x.fragmentShader;let Mt=a.getVertexShaderStage(x),ee=a.getFragmentShaderStage(x);a.update(x,Mt,ee),ct=Mt.id,wt=ee.id}let Ft=s.getRenderTarget(),_t=s.state.buffers.depth.getReversed(),kt=A.isInstancedMesh===!0,Pe=A.isBatchedMesh===!0,Ot=!!x.map,oe=!!x.matcap,Me=!!O,Qt=Me&&O.isPMREMTexture===!0,De=!!x.aoMap,Fe=!!x.lightMap,Ai=!!x.bumpMap&&x.wireframe===!1,fe=!!x.normalMap,Xe=!!x.displacementMap,xe=!!x.emissiveMap,Ke=!!x.metalnessMap,ii=!!x.roughnessMap,Ri=x.anisotropy>0,B=x.clearcoat>0,xi=x.diffuseRoughness>0,Te=x.dispersion>0,_e=x.retroreflectivity>0,mt=x.iridescence>0,Ve=x.sheen>0,Ht=x.transmission>0,$t=Ri&&!!x.anisotropyMap,L=B&&!!x.clearcoatMap,M=B&&!!x.clearcoatNormalMap,X=B&&!!x.clearcoatRoughnessMap,lt=xi&&!!x.diffuseRoughnessMap,st=mt&&!!x.iridescenceMap,pt=mt&&!!x.iridescenceThicknessMap,vt=Ve&&!!x.sheenColorMap,it=Ve&&!!x.sheenRoughnessMap,nt=!!x.specularMap,gt=!!x.specularColorMap,Ct=!!x.specularIntensityMap,P=Ht&&!!x.transmissionMap,et=Ht&&!!x.thicknessMap,ht=!!x.gradientMap,dt=!!x.alphaMap,bt=x.alphaTest>0,St=!!x.alphaHash,Gt=!!x.extensions,ut=yn;x.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(ut=s.toneMapping);let te=Qt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ut={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:Dt,fragmentShader:Q,defines:x.defines,customVertexShaderID:ct,customFragmentShaderID:wt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Pe,batchingColor:Pe&&A._colorsTexture!==null,instancing:kt,instancingColor:kt&&A.instanceColor!==null,instancingMorph:kt&&A.morphTexture!==null,outputColorSpace:Ft===null?s.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ot,matcap:oe,envMap:Me,envMapMode:Me&&O.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?te.length-1:null,envMapSize:Qt?te[0].width:null,aoMap:De,lightMap:Fe,bumpMap:Ai,normalMap:fe,displacementMap:Xe,emissiveMap:xe,normalMapObjectSpace:fe&&x.normalMapType===Rh,normalMapTangentSpace:fe&&x.normalMapType===Uc,packedNormalMap:fe&&x.normalMapType===Uc&&M2(x.normalMap.format),metalnessMap:Ke,roughnessMap:ii,anisotropy:Ri,anisotropyMap:$t,clearcoat:B,clearcoatMap:L,clearcoatNormalMap:M,clearcoatRoughnessMap:X,diffuseRoughness:xi,diffuseRoughnessMap:lt,dispersion:Te,retroreflection:_e,iridescence:mt,iridescenceMap:st,iridescenceThicknessMap:pt,sheen:Ve,sheenColorMap:vt,sheenRoughnessMap:it,specularMap:nt,specularColorMap:gt,specularIntensityMap:Ct,transmission:Ht,transmissionMap:P,thicknessMap:et,gradientMap:ht,opaque:x.transparent===!1&&x.blending===js&&x.alphaToCoverage===!1,alphaMap:dt,alphaTest:bt,alphaHash:St,combine:x.combine,mapUv:Ot&&f(x.map.channel),aoMapUv:De&&f(x.aoMap.channel),lightMapUv:Fe&&f(x.lightMap.channel),bumpMapUv:Ai&&f(x.bumpMap.channel),normalMapUv:fe&&f(x.normalMap.channel),displacementMapUv:Xe&&f(x.displacementMap.channel),emissiveMapUv:xe&&f(x.emissiveMap.channel),metalnessMapUv:Ke&&f(x.metalnessMap.channel),roughnessMapUv:ii&&f(x.roughnessMap.channel),anisotropyMapUv:$t&&f(x.anisotropyMap.channel),clearcoatMapUv:L&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:it&&f(x.sheenRoughnessMap.channel),specularMapUv:nt&&f(x.specularMap.channel),specularColorMapUv:gt&&f(x.specularColorMap.channel),specularIntensityMapUv:Ct&&f(x.specularIntensityMap.channel),transmissionMapUv:P&&f(x.transmissionMap.channel),thicknessMapUv:et&&f(x.thicknessMap.channel),alphaMapUv:dt&&f(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(fe||Ri),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!I.attributes.uv&&(Ot||dt),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&fe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:at,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:ut,decodeVideoTexture:Ot&&x.map.isVideoTexture===!0&&ce.getTransfer(x.map.colorSpace)===me,decodeVideoTextureEmissive:xe&&x.emissiveMap.isVideoTexture===!0&&ce.getTransfer(x.emissiveMap.colorSpace)===me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Se,flipSided:x.side===oi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Gt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&x.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)b.push(D),b.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let b=d[x.type],D;if(b){let R=wn[b];D=Hh.clone(R.uniforms)}else D=x.uniforms;return D}function _(x,b){let D=c.get(b);return D!==void 0?++D.usedTimes:(D=new w2(s,b,x,n),h.push(D),c.set(b,D)),D}function E(x){if(--x.usedTimes===0){let b=h.indexOf(x);h[b]=h[h.length-1],h.pop(),c.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:_,releaseProgram:E,releaseShaderCache:w,programs:h,dispose:S}}function E2(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function A2(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function au(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function cu(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,v,m,g){let y=s[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},s[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=o(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=m,y.group=g),t++,y}function l(d,f,p,v,m,g,y){y.reversedDepth===!0&&(m=-m);let _=a(d,f,p,v,m,g);p.transmission>0?i.push(_):p.transparent===!0?n.push(_):e.push(_)}function h(d,f,p,v,m,g){let y=a(d,f,p,v,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?n.unshift(y):e.unshift(y)}function c(d,f){e.length>1&&e.sort(d||A2),i.length>1&&i.sort(f||au),n.length>1&&n.sort(f||au)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:h,finish:u,sort:c}}function R2(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new cu,s.set(i,[o])):n>=r.length?(o=new cu,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function C2(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new Wt};break;case"SpotLight":e={position:new q,direction:new q,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new q,halfWidth:new q,halfHeight:new q};break}return s[t.id]=e,e}}}function L2(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var I2=0;function P2(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function D2(s){let t=new C2,e=L2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new q,r=new ye,o=new ye;function a(h){let c=0,u=0,d=0,f=0,p=0,v=0,m=0,g=0,y=0,_=0,E=0,w=0,S=0,x=0,b=0,D=0;h.sort(P2);for(let A=0,F=h.length;A<F;A++){let C=h[A],I=C.color,N=C.intensity,V=C.distance,O=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===$n?O=C.shadow.map.texture:O=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)c+=I.r*N,u+=I.g*N,d+=I.b*N;else if(C.isSunLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,j=e.get(C);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[p]=j,i.sunShadowMap[p]=O;let rt=G.getViewportCount();for(let at=0;at<rt;at++)i.sunShadowMatrix[v+at]=G.getMatrix(at),i.sunShadowCascade[v+at]=G._cascadeData[at];v+=rt,p++}i.sun[f]=H,f++}else if(C.isDirectionalLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,j=e.get(C);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,i.directionalShadow[m]=j,i.directionalShadowMap[m]=O,i.directionalShadowMatrix[m]=C.shadow.matrix,w++}i.directional[m]=H,m++}else if(C.isSpotLight){let H=t.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(I).multiplyScalar(N),H.distance=V,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,i.spot[y]=H;let G=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,G.updateMatrices(C),C.castShadow&&D++),i.spotLightMatrix[y]=G.matrix,C.castShadow){let j=e.get(C);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,i.spotShadow[y]=j,i.spotShadowMap[y]=O,x++}y++}else if(C.isRectAreaLight){let H=t.get(C);H.color.copy(I).multiplyScalar(N),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),i.rectArea[_]=H,_++}else if(C.isPointLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){let G=C.shadow,j=e.get(C);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,j.shadowCameraNear=G.camera.near,j.shadowCameraFar=G.camera.far,i.pointShadow[g]=j,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=C.shadow.matrix,S++}i.point[g]=H,g++}else if(C.isHemisphereLight){let H=t.get(C);H.skyColor.copy(C.color).multiplyScalar(N),H.groundColor.copy(C.groundColor).multiplyScalar(N),i.hemi[E]=H,E++}}_>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==_||R.hemiLength!==E||R.numSunShadows!==p||R.numDirectionalShadows!==w||R.numPointShadows!==S||R.numSpotShadows!==x||R.numSpotMaps!==b)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=_,i.point.length=g,i.hemi.length=E,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-D,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=D,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=y,R.rectAreaLength=_,R.hemiLength=E,R.numSunShadows=p,R.numDirectionalShadows=w,R.numPointShadows=S,R.numSpotShadows=x,R.numSpotMaps=b,i.version=I2++)}function l(h,c){let u=0,d=0,f=0,p=0,v=0,m=0,g=c.matrixWorldInverse;for(let y=0,_=h.length;y<_;y++){let E=h[y];if(E.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(g),u++}else if(E.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(E.matrixWorld),n.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),d++}else if(E.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(E.matrixWorld),n.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),p++}else if(E.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(E.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(E.width*.5,0,0),w.halfHeight.set(0,E.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(E.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(g),f++}else if(E.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function lu(s){let t=new D2(s),e=[],i=[],n=[];function r(u){c.camera=u,e.length=0,i.length=0,n.length=0}function o(u){u.isLightProbeGrid?n.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function h(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function F2(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new lu(s),t.set(n,[a])):r>=o.length?(a=new lu(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var N2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,U2=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],O2=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],hu=new ye,Xr=new q,Kc=new q;function B2(s,t,e){let i=new fs,n=new Jt,r=new Jt,o=new he,a=new ia,l=new na,h={},c=e.maxTextureSize,u={[Kn]:oi,[oi]:Kn,[Se]:Se},d=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:N2,fragmentShader:k2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Le;p.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ge(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kr;let g=this.type;this.render=function(S,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===ch&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=kr);let D=s.getRenderTarget(),R=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),F=s.state;F.setBlending(vs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let C=g!==this.type;C&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(N=>N.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,N=S.length;I<N;I++){let V=S[I],O=V.shadow;if(O===void 0){Xt("WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);let H=O.getFrameExtents();n.multiply(H),r.copy(O.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(r.x=Math.floor(c/H.x),n.x=r.x*H.x,O.mapSize.x=r.x),n.y>c&&(r.y=Math.floor(c/H.y),n.y=r.y*H.y,O.mapSize.y=r.y));let G=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||C===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Js){if(V.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new We(n.x,n.y,{format:$n,type:on,minFilter:ke,magFilter:ke,generateMipmaps:!1}),O.map.texture.name=V.name+".shadowMap",O.map.depthTexture=new Gi(n.x,n.y,gi),O.map.depthTexture.name=V.name+".shadowMapDepth",O.map.depthTexture.format=pn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ne,O.map.depthTexture.magFilter=Ne}else V.isPointLight?(O.map=new Yr(n.x),O.map.depthTexture=new Dr(n.x,Ni)):(O.map=new We(n.x,n.y),O.map.depthTexture=new Gi(n.x,n.y,Ni)),O.map.depthTexture.name=V.name+".shadowMap",O.map.depthTexture.format=pn,this.type===kr?(O.map.depthTexture.compareFunction=G?Oc:tr,O.map.depthTexture.minFilter=ke,O.map.depthTexture.magFilter=ke):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ne,O.map.depthTexture.magFilter=Ne);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==n.x||O.map.height!==n.y)&&O.map.setSize(n.x,n.y);let j=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();V.isPointLight!==!0&&O.updateMatrices(V,b);let rt=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:b.layers;for(let at=0;at<j;at++){let Dt=O.getCamera(at);if(V.isPointLight){let Q=O.camera,ct=O.matrix,wt=V.distance||Q.far;wt!==Q.far&&(Q.far=wt,Q.updateProjectionMatrix()),Xr.setFromMatrixPosition(V.matrixWorld),Q.position.copy(Xr),Kc.copy(Q.position),Kc.add(U2[at]),Q.up.copy(O2[at]),Q.lookAt(Kc),Q.updateMatrixWorld(),ct.makeTranslation(-Xr.x,-Xr.y,-Xr.z),hu.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),O._frustum.setFromProjectionMatrix(hu,Q.coordinateSystem,Q.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,at),s.clear();else{at===0&&(s.setRenderTarget(O.map),s.clear());let Q=O.getViewport(at);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),F.viewport(o)}i=O.getFrustum(at),E(x,b,Dt,V,rt,this.type)}O.isPointLightShadow!==!0&&this.type===Js&&y(O,b),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(D,R,A)};function y(S,x){let b=t.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new We(n.x,n.y,{format:$n,type:on}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(x,null,b,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(x,null,b,f,v,null)}function _(S,x,b,D){let R=null,A=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)R=A;else if(R=b.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=R.uuid,C=x.uuid,I=h[F];I===void 0&&(I={},h[F]=I);let N=I[C];N===void 0&&(N=R.clone(),I[C]=N,x.addEventListener("dispose",w)),R=N}if(R.visible=x.visible,R.wireframe=x.wireframe,D===Js?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=s.properties.get(R);F.light=b}return R}function E(S,x,b,D,R,A){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===Js)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let I=t.update(S),N=S.material;if(Array.isArray(N)){let V=I.groups;for(let O=0,H=V.length;O<H;O++){let G=V[O],j=N[G.materialIndex];if(j&&j.visible){let rt=_(S,j,D,A);S.onBeforeShadow(s,S,x,b,I,rt,G),s.renderBufferDirect(b,null,I,rt,S,G),S.onAfterShadow(s,S,x,b,I,rt,G)}}}else if(N.visible){let V=_(S,N,D,A);S.onBeforeShadow(s,S,x,b,I,V,null),s.renderBufferDirect(b,null,I,V,S,null),S.onAfterShadow(s,S,x,b,I,V,null)}}let C=S.children;for(let I=0,N=C.length;I<N;I++)E(C[I],x,b,D,R,A)}function w(S){S.target.removeEventListener("dispose",w);for(let b in h){let D=h[b],R=S.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function z2(s,t){function e(){let P=!1,et=new he,ht=null,dt=new he(0,0,0,0);return{setMask:function(bt){ht!==bt&&!P&&(s.colorMask(bt,bt,bt,bt),ht=bt)},setLocked:function(bt){P=bt},setClear:function(bt,St,Gt,ut,te){te===!0&&(bt*=ut,St*=ut,Gt*=ut),et.set(bt,St,Gt,ut),dt.equals(et)===!1&&(s.clearColor(bt,St,Gt,ut),dt.copy(et))},reset:function(){P=!1,ht=null,dt.set(-1,0,0,0)}}}function i(){let P=!1,et=!1,ht=null,dt=null,bt=null;return{setReversed:function(St){if(et!==St){let Gt=t.get("EXT_clip_control");St?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),et=St;let ut=bt;bt=null,this.setClear(ut)}},getReversed:function(){return et},setTest:function(St){St?_t(s.DEPTH_TEST):kt(s.DEPTH_TEST)},setMask:function(St){ht!==St&&!P&&(s.depthMask(St),ht=St)},setFunc:function(St){if(et&&(St=Bh[St]),dt!==St){switch(St){case zo:s.depthFunc(s.NEVER);break;case Ho:s.depthFunc(s.ALWAYS);break;case Go:s.depthFunc(s.LESS);break;case Ws:s.depthFunc(s.LEQUAL);break;case Vo:s.depthFunc(s.EQUAL);break;case Wo:s.depthFunc(s.GEQUAL);break;case qo:s.depthFunc(s.GREATER);break;case Xo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}dt=St}},setLocked:function(St){P=St},setClear:function(St){bt!==St&&(bt=St,et&&(St=1-St),s.clearDepth(St))},reset:function(){P=!1,ht=null,dt=null,bt=null,et=!1}}}function n(){let P=!1,et=null,ht=null,dt=null,bt=null,St=null,Gt=null,ut=null,te=null;return{setTest:function(Ut){P||(Ut?_t(s.STENCIL_TEST):kt(s.STENCIL_TEST))},setMask:function(Ut){et!==Ut&&!P&&(s.stencilMask(Ut),et=Ut)},setFunc:function(Ut,Mt,ee){(ht!==Ut||dt!==Mt||bt!==ee)&&(s.stencilFunc(Ut,Mt,ee),ht=Ut,dt=Mt,bt=ee)},setOp:function(Ut,Mt,ee){(St!==Ut||Gt!==Mt||ut!==ee)&&(s.stencilOp(Ut,Mt,ee),St=Ut,Gt=Mt,ut=ee)},setLocked:function(Ut){P=Ut},setClear:function(Ut){te!==Ut&&(s.clearStencil(Ut),te=Ut)},reset:function(){P=!1,et=null,ht=null,dt=null,bt=null,St=null,Gt=null,ut=null,te=null}}}let r=new e,o=new i,a=new n,l={},h=new WeakMap,c={},u={},d={},f=new WeakMap,p=[],v=null,m=!1,g=null,y=null,_=null,E=null,w=null,S=null,x=null,b=new Wt(0,0,0),D=0,R=!1,A=null,F=null,C=null,I=null,N=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,H=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=H>=2);let j=null,rt={},at=s.getParameter(s.SCISSOR_BOX),Dt=s.getParameter(s.VIEWPORT),Q=new he().fromArray(at),ct=new he().fromArray(Dt);function wt(P,et,ht,dt){let bt=new Uint8Array(4),St=s.createTexture();s.bindTexture(P,St),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Gt=0;Gt<ht;Gt++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(et,0,s.RGBA,1,1,dt,0,s.RGBA,s.UNSIGNED_BYTE,bt):s.texImage2D(et+Gt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,bt);return St}let Ft={};Ft[s.TEXTURE_2D]=wt(s.TEXTURE_2D,s.TEXTURE_2D,1),Ft[s.TEXTURE_CUBE_MAP]=wt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[s.TEXTURE_2D_ARRAY]=wt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ft[s.TEXTURE_3D]=wt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_t(s.DEPTH_TEST),o.setFunc(Ws),fe(!1),Xe(mc),_t(s.CULL_FACE),Fe(vs);function _t(P){c[P]!==!0&&(s.enable(P),c[P]=!0)}function kt(P){c[P]!==!1&&(s.disable(P),c[P]=!1)}function Pe(P,et){return P===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===et&&d[s.READ_FRAMEBUFFER]===et?!1:(s.bindFramebuffer(s.FRAMEBUFFER,et),d[s.DRAW_FRAMEBUFFER]=et,d[s.READ_FRAMEBUFFER]=et,!0):d[P]===et?!1:(s.bindFramebuffer(P,et),d[P]=et,!0)}function Ot(P){return P===s.FRAMEBUFFER&&(P=s.DRAW_FRAMEBUFFER),d[P]||null}function oe(P,et){let ht=p,dt=!1;if(P){ht=f.get(et),ht===void 0&&(ht=[],f.set(et,ht));let bt=P.textures;if(ht.length!==bt.length||ht[0]!==s.COLOR_ATTACHMENT0){for(let St=0,Gt=bt.length;St<Gt;St++)ht[St]=s.COLOR_ATTACHMENT0+St;ht.length=bt.length,dt=!0}}else ht[0]!==s.BACK&&(ht[0]=s.BACK,dt=!0);dt&&s.drawBuffers(ht)}function Me(P){return v!==P?(s.useProgram(P),v=P,!0):!1}let Qt={[sn]:s.FUNC_ADD,[lh]:s.FUNC_SUBTRACT,[hh]:s.FUNC_REVERSE_SUBTRACT};Qt[uh]=s.MIN,Qt[dh]=s.MAX;let De={[Nn]:s.ZERO,[bi]:s.ONE,[fh]:s.SRC_COLOR,[yc]:s.SRC_ALPHA,[yh]:s.SRC_ALPHA_SATURATE,[vh]:s.DST_COLOR,[mh]:s.DST_ALPHA,[ph]:s.ONE_MINUS_SRC_COLOR,[xs]:s.ONE_MINUS_SRC_ALPHA,[xh]:s.ONE_MINUS_DST_COLOR,[gh]:s.ONE_MINUS_DST_ALPHA,[_h]:s.CONSTANT_COLOR,[bh]:s.ONE_MINUS_CONSTANT_COLOR,[wh]:s.CONSTANT_ALPHA,[Sh]:s.ONE_MINUS_CONSTANT_ALPHA};function Fe(P,et,ht,dt,bt,St,Gt,ut,te,Ut){if(P===vs){m===!0&&(kt(s.BLEND),m=!1);return}if(m===!1&&(_t(s.BLEND),m=!0),P!==Fn){if(P!==g||Ut!==R){if((y!==sn||w!==sn)&&(s.blendEquation(s.FUNC_ADD),y=sn,w=sn),Ut)switch(P){case js:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gc:s.blendFunc(s.ONE,s.ONE);break;case vc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Vt("WebGLState: Invalid blending: ",P);break}else switch(P){case js:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case vc:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xc:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",P);break}_=null,E=null,S=null,x=null,b.set(0,0,0),D=0,g=P,R=Ut}return}bt=bt||et,St=St||ht,Gt=Gt||dt,(et!==y||bt!==w)&&(s.blendEquationSeparate(Qt[et],Qt[bt]),y=et,w=bt),(ht!==_||dt!==E||St!==S||Gt!==x)&&(s.blendFuncSeparate(De[ht],De[dt],De[St],De[Gt]),_=ht,E=dt,S=St,x=Gt),(ut.equals(b)===!1||te!==D)&&(s.blendColor(ut.r,ut.g,ut.b,te),b.copy(ut),D=te),g=P,R=!1}function Ai(P,et){P.side===Se?kt(s.CULL_FACE):_t(s.CULL_FACE);let ht=P.side===oi;et&&(ht=!ht),fe(ht),P.blending===js&&P.transparent===!1?Fe(vs):Fe(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let dt=P.stencilWrite;a.setTest(dt),dt&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ke(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?_t(s.SAMPLE_ALPHA_TO_COVERAGE):kt(s.SAMPLE_ALPHA_TO_COVERAGE)}function fe(P){A!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),A=P)}function Xe(P){P!==oh?(_t(s.CULL_FACE),P!==F&&(P===mc?s.cullFace(s.BACK):P===ah?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):kt(s.CULL_FACE),F=P}function xe(P){P!==C&&(O&&s.lineWidth(P),C=P)}function Ke(P,et,ht){P?(_t(s.POLYGON_OFFSET_FILL),(I!==et||N!==ht)&&(I=et,N=ht,o.getReversed()&&(et=-et,ht=-ht),s.polygonOffset(et,ht))):kt(s.POLYGON_OFFSET_FILL)}function ii(P){P?_t(s.SCISSOR_TEST):kt(s.SCISSOR_TEST)}function Ri(P){P===void 0&&(P=s.TEXTURE0+V-1),j!==P&&(s.activeTexture(P),j=P)}function B(P,et,ht){ht===void 0&&(j===null?ht=s.TEXTURE0+V-1:ht=j);let dt=rt[ht];dt===void 0&&(dt={type:void 0,texture:void 0},rt[ht]=dt),(dt.type!==P||dt.texture!==et)&&(j!==ht&&(s.activeTexture(ht),j=ht),s.bindTexture(P,et||Ft[P]),dt.type=P,dt.texture=et)}function xi(){let P=rt[j];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Te(){try{s.compressedTexImage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function _e(){try{s.compressedTexImage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function mt(){try{s.texSubImage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function Ve(){try{s.texSubImage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function Ht(){try{s.compressedTexSubImage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function $t(){try{s.compressedTexSubImage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function L(){try{s.texStorage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function M(){try{s.texStorage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function X(){try{s.texImage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function lt(){try{s.texImage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function st(P){return u[P]!==void 0?u[P]:s.getParameter(P)}function pt(P,et){u[P]!==et&&(s.pixelStorei(P,et),u[P]=et)}function vt(P){Q.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),Q.copy(P))}function it(P){ct.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),ct.copy(P))}function nt(P,et){let ht=h.get(et);ht===void 0&&(ht=new WeakMap,h.set(et,ht));let dt=ht.get(P);dt===void 0&&(dt=s.getUniformBlockIndex(et,P.name),s.uniformBlockBinding(et,dt,dt),ht.set(P,dt))}function gt(P,et,ht){let bt=h.get(et).get(P);l[bt]!==ht&&(s.bindBufferBase(s.UNIFORM_BUFFER,bt,ht),l[bt]=ht)}function Ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),c={},u={},j=null,rt={},d={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,y=null,_=null,E=null,w=null,S=null,x=null,b=new Wt(0,0,0),D=0,R=!1,A=null,F=null,C=null,I=null,N=null,Q.set(0,0,s.canvas.width,s.canvas.height),ct.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_t,disable:kt,bindFramebuffer:Pe,getBoundFramebuffer:Ot,drawBuffers:oe,useProgram:Me,setBlending:Fe,setMaterial:Ai,setFlipSided:fe,setCullFace:Xe,setLineWidth:xe,setPolygonOffset:Ke,setScissorTest:ii,activeTexture:Ri,bindTexture:B,unbindTexture:xi,compressedTexImage2D:Te,compressedTexImage3D:_e,texImage2D:X,texImage3D:lt,pixelStorei:pt,getParameter:st,updateUBOMapping:nt,uniformBlockBinding:gt,texStorage2D:L,texStorage3D:M,texSubImage2D:mt,texSubImage3D:Ve,compressedTexSubImage2D:Ht,compressedTexSubImage3D:$t,scissor:vt,viewport:it,reset:Ct}}function H2(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Jt,c=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,M){return m?new OffscreenCanvas(L,M):Er("canvas")}function y(L,M,X){let lt=1,st=$t(L);if((st.width>X||st.height>X)&&(lt=X/Math.max(st.width,st.height)),lt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let pt=Math.floor(lt*st.width),vt=Math.floor(lt*st.height);d===void 0&&(d=g(pt,vt));let it=M?g(pt,vt):d;return it.width=pt,it.height=vt,it.getContext("2d").drawImage(L,0,0,pt,vt),Xt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+pt+"x"+vt+")."),it}else return"data"in L&&Xt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),L;return L}function _(L){return L.type===gi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function E(L){s.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(L,M,X,lt,st,pt=!1){if(L!==null){if(s[L]!==void 0)return s[L];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let vt;lt&&(vt=t.get("EXT_texture_norm16"),vt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=M;if(M===s.RED&&(X===s.FLOAT&&(it=s.R32F),X===s.HALF_FLOAT&&(it=s.R16F),X===s.UNSIGNED_BYTE&&(it=s.R8),X===s.UNSIGNED_SHORT&&vt&&(it=vt.R16_EXT),X===s.SHORT&&vt&&(it=vt.R16_SNORM_EXT)),M===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(it=s.R8UI),X===s.UNSIGNED_SHORT&&(it=s.R16UI),X===s.UNSIGNED_INT&&(it=s.R32UI),X===s.BYTE&&(it=s.R8I),X===s.SHORT&&(it=s.R16I),X===s.INT&&(it=s.R32I)),M===s.RG&&(X===s.FLOAT&&(it=s.RG32F),X===s.HALF_FLOAT&&(it=s.RG16F),X===s.UNSIGNED_BYTE&&(it=s.RG8),X===s.UNSIGNED_SHORT&&vt&&(it=vt.RG16_EXT),X===s.SHORT&&vt&&(it=vt.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(it=s.RG8UI),X===s.UNSIGNED_SHORT&&(it=s.RG16UI),X===s.UNSIGNED_INT&&(it=s.RG32UI),X===s.BYTE&&(it=s.RG8I),X===s.SHORT&&(it=s.RG16I),X===s.INT&&(it=s.RG32I)),M===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(it=s.RGB8UI),X===s.UNSIGNED_SHORT&&(it=s.RGB16UI),X===s.UNSIGNED_INT&&(it=s.RGB32UI),X===s.BYTE&&(it=s.RGB8I),X===s.SHORT&&(it=s.RGB16I),X===s.INT&&(it=s.RGB32I)),M===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(it=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(it=s.RGBA16UI),X===s.UNSIGNED_INT&&(it=s.RGBA32UI),X===s.BYTE&&(it=s.RGBA8I),X===s.SHORT&&(it=s.RGBA16I),X===s.INT&&(it=s.RGBA32I)),M===s.RGB&&(X===s.UNSIGNED_SHORT&&vt&&(it=vt.RGB16_EXT),X===s.SHORT&&vt&&(it=vt.RGB16_SNORM_EXT),X===s.UNSIGNED_INT_5_9_9_9_REV&&(it=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(it=s.R11F_G11F_B10F)),M===s.RGBA){let nt=pt?Mr:ce.getTransfer(st);X===s.FLOAT&&(it=s.RGBA32F),X===s.HALF_FLOAT&&(it=s.RGBA16F),X===s.UNSIGNED_BYTE&&(it=nt===me?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT&&vt&&(it=vt.RGBA16_EXT),X===s.SHORT&&vt&&(it=vt.RGBA16_SNORM_EXT),X===s.UNSIGNED_SHORT_4_4_4_4&&(it=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(it=s.RGB5_A1)}return(it===s.R16F||it===s.R32F||it===s.RG16F||it===s.RG32F||it===s.RGBA16F||it===s.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(L,M){let X;return L?M===null||M===Ni||M===ys?X=s.DEPTH24_STENCIL8:M===gi?X=s.DEPTH32F_STENCIL8:M===Qs&&(X=s.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ni||M===ys?X=s.DEPTH_COMPONENT24:M===gi?X=s.DEPTH_COMPONENT32F:M===Qs&&(X=s.DEPTH_COMPONENT16),X}function b(L,M){return _(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ne&&L.minFilter!==ke?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function D(L){let M=new WeakRef(L);i.get(L).__ref=M,p.add(M),v.register(L,M,M)}function R(L){let M=i.get(L).__ref;M!==void 0&&(p.delete(M),v.unregister(M))}function A(L){C(L.target)}function F(L){I(L.target)}function C(L){L.removeEventListener("dispose",A),R(L),V(L),L.isVideoTexture&&c.delete(L),L.isHTMLTexture&&u.delete(L)}function I(L){L.removeEventListener("dispose",F),R(L),H(L)}function N(){for(let L of p){let M=L.deref();M!==void 0&&(M.isRenderTarget===!0?I(M):C(M))}p.clear(),u.clear()}function V(L){let M=i.get(L);if(M.__webglInit===void 0)return;let X=L.source,lt=f.get(X);if(lt){let st=lt[M.__cacheKey];st.usedTimes--,st.usedTimes===0&&O(L),Object.keys(lt).length===0&&f.delete(X)}i.remove(L)}function O(L){let M=i.get(L);s.deleteTexture(M.__webglTexture);let X=L.source,lt=f.get(X);delete lt[M.__cacheKey],o.memory.textures--}function H(L){let M=i.get(L);M.__depthDisposeCallback&&M.__depthDisposeCallback();let X=L.depthTexture;if(X&&X.renderTarget===L&&C(X),L.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(M.__webglFramebuffer[st]))for(let pt=0;pt<M.__webglFramebuffer[st].length;pt++)s.deleteFramebuffer(M.__webglFramebuffer[st][pt]);else s.deleteFramebuffer(M.__webglFramebuffer[st]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[st])}else{if(Array.isArray(M.__webglFramebuffer))for(let st=0;st<M.__webglFramebuffer.length;st++)s.deleteFramebuffer(M.__webglFramebuffer[st]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let st=0;st<M.__webglColorRenderbuffer.length;st++)M.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[st]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let lt=L.textures;for(let st=0,pt=lt.length;st<pt;st++){let vt=i.get(lt[st]);vt.__webglTexture&&(s.deleteTexture(vt.__webglTexture),o.memory.textures--),i.remove(lt[st])}i.remove(L)}let G=0;function j(){G=0}function rt(){return G}function at(L){G=L}function Dt(){let L=G;return L>=n.maxTextures&&Xt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+n.maxTextures),G+=1,L}function Q(L){let M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.mipmapsAutoUpdate),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function ct(L,M){let X=i.get(L);if(L.isVideoTexture&&Ve(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let lt=L.image;if(lt===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(X,L,M);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+M)}function wt(L,M){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){Fe(X,L,M);return}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+M)}function Ft(L,M){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){Fe(X,L,M);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+M)}function _t(L,M){let X=i.get(L);if(L.version>0&&X.__version!==L.version){Ai(X,L,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+M)}let kt={[Gn]:s.REPEAT,[Oi]:s.CLAMP_TO_EDGE,[Ko]:s.MIRRORED_REPEAT},Pe={[Ne]:s.NEAREST,[ma]:s.NEAREST_MIPMAP_NEAREST,[Cc]:s.NEAREST_MIPMAP_LINEAR,[ke]:s.LINEAR,[Eh]:s.LINEAR_MIPMAP_NEAREST,[rn]:s.LINEAR_MIPMAP_LINEAR},Ot={[Lh]:s.NEVER,[Bc]:s.ALWAYS,[Ih]:s.LESS,[tr]:s.LEQUAL,[Ph]:s.EQUAL,[Oc]:s.GEQUAL,[Dh]:s.GREATER,[Fh]:s.NOTEQUAL};function oe(L,M){let X=M.magFilter,lt=M.minFilter;if(M.type===gi&&M.format!==pn&&M.format!==_n&&t.has("OES_texture_float_linear")===!1&&((X!==Ne||lt!==Ne&&lt!==ma)&&fn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Ne,lt=lt!==Ne&&lt!==ke&&M.mipmaps.length>0?ma:Ne),s.texParameteri(L,s.TEXTURE_WRAP_S,kt[M.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,kt[M.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,kt[M.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,Pe[X]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,Pe[lt]),M.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Ot[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ne||M.minFilter!==Cc&&M.minFilter!==rn||M.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Me(L,M){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",A),D(M));let lt=M.source,st=f.get(lt);st===void 0&&(st={},f.set(lt,st));let pt=Q(M);if(pt!==L.__cacheKey){st[pt]===void 0&&(st[pt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),st[pt].usedTimes++;let vt=st[L.__cacheKey];vt!==void 0&&(st[L.__cacheKey].usedTimes--,vt.usedTimes===0&&O(M)),L.__cacheKey=pt,L.__webglTexture=st[pt].texture}return X}function Qt(L,M,X){return Math.floor(Math.floor(L/X)/M)}function De(L,M,X,lt){let pt=L.updateRanges;if(pt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,X,lt,M.data);else{pt.sort((Ct,P)=>Ct.start-P.start);let vt=0;for(let Ct=1;Ct<pt.length;Ct++){let P=pt[vt],et=pt[Ct],ht=P.start+P.count,dt=Qt(et.start,M.width,4),bt=Qt(P.start,M.width,4);et.start<=ht+1&&dt===bt&&Qt(et.start+et.count-1,M.width,4)===dt?P.count=Math.max(P.count,et.start+et.count-P.start):(++vt,pt[vt]=et)}pt.length=vt+1;let it=e.getParameter(s.UNPACK_ROW_LENGTH),nt=e.getParameter(s.UNPACK_SKIP_PIXELS),gt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let Ct=0,P=pt.length;Ct<P;Ct++){let et=pt[Ct],ht=Math.floor(et.start/4),dt=Math.ceil(et.count/4),bt=ht%M.width,St=Math.floor(ht/M.width),Gt=dt,ut=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(s.UNPACK_SKIP_ROWS,St),e.texSubImage2D(s.TEXTURE_2D,0,bt,St,Gt,ut,X,lt,M.data)}L.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,it),e.pixelStorei(s.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(s.UNPACK_SKIP_ROWS,gt)}}function Fe(L,M,X){let lt=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(lt=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(lt=s.TEXTURE_3D);let st=Me(L,M),pt=M.source;e.bindTexture(lt,L.__webglTexture,s.TEXTURE0+X);let vt=i.get(pt);if(pt.version!==vt.__version||st===!0){if(e.activeTexture(s.TEXTURE0+X),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ut=ce.getPrimaries(ce.workingColorSpace),te=M.colorSpace===an?null:ce.getPrimaries(M.colorSpace),Ut=M.colorSpace===an||ut===te?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let nt=y(M.image,!1,n.maxTextureSize);nt=Ht(M,nt);let gt=r.convert(M.format,M.colorSpace),Ct=r.convert(M.type),P=S(M.internalFormat,gt,Ct,M.normalized,M.colorSpace,M.isVideoTexture);oe(lt,M);let et,ht=M.mipmaps,dt=M.isVideoTexture!==!0,bt=vt.__version===void 0||st===!0,St=pt.dataReady,Gt=b(M,nt);if(M.isDepthTexture)P=x(M.format===_n,M.type),bt&&(dt?e.texStorage2D(s.TEXTURE_2D,1,P,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,P,nt.width,nt.height,0,gt,Ct,null));else if(M.isDataTexture)if(ht.length>0){dt&&bt&&e.texStorage2D(s.TEXTURE_2D,Gt,P,ht[0].width,ht[0].height);for(let ut=0,te=ht.length;ut<te;ut++)et=ht[ut],dt?St&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,et.width,et.height,gt,Ct,et.data):e.texImage2D(s.TEXTURE_2D,ut,P,et.width,et.height,0,gt,Ct,et.data);M.generateMipmaps=!1}else dt?(bt&&e.texStorage2D(s.TEXTURE_2D,Gt,P,nt.width,nt.height),St&&De(M,nt,gt,Ct)):e.texImage2D(s.TEXTURE_2D,0,P,nt.width,nt.height,0,gt,Ct,nt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){dt&&bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Gt,P,ht[0].width,ht[0].height,nt.depth);for(let ut=0,te=ht.length;ut<te;ut++)if(et=ht[ut],M.format!==ai)if(gt!==null)if(dt){if(St)if(M.layerUpdates.size>0){let Ut=qc(et.width,et.height,M.format,M.type);for(let Mt of M.layerUpdates){let ee=et.data.subarray(Mt*Ut/et.data.BYTES_PER_ELEMENT,(Mt+1)*Ut/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,Mt,et.width,et.height,1,gt,ee)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,et.width,et.height,nt.depth,gt,et.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ut,P,et.width,et.height,nt.depth,0,et.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?St&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,et.width,et.height,nt.depth,gt,Ct,et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ut,P,et.width,et.height,nt.depth,0,gt,Ct,et.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{dt&&bt&&e.texStorage2D(s.TEXTURE_2D,Gt,P,ht[0].width,ht[0].height);for(let ut=0,te=ht.length;ut<te;ut++)et=ht[ut],M.format!==ai?gt!==null?dt?St&&e.compressedTexSubImage2D(s.TEXTURE_2D,ut,0,0,et.width,et.height,gt,et.data):e.compressedTexImage2D(s.TEXTURE_2D,ut,P,et.width,et.height,0,et.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?St&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,et.width,et.height,gt,Ct,et.data):e.texImage2D(s.TEXTURE_2D,ut,P,et.width,et.height,0,gt,Ct,et.data)}else if(M.isDataArrayTexture)if(dt){if(bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Gt,P,nt.width,nt.height,nt.depth),St)if(M.layerUpdates.size>0){let ut=qc(nt.width,nt.height,M.format,M.type);for(let te of M.layerUpdates){let Ut=nt.data.subarray(te*ut/nt.data.BYTES_PER_ELEMENT,(te+1)*ut/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,te,nt.width,nt.height,1,gt,Ct,Ut)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,gt,Ct,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,P,nt.width,nt.height,nt.depth,0,gt,Ct,nt.data);else if(M.isData3DTexture)dt?(bt&&e.texStorage3D(s.TEXTURE_3D,Gt,P,nt.width,nt.height,nt.depth),St&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,gt,Ct,nt.data)):e.texImage3D(s.TEXTURE_3D,0,P,nt.width,nt.height,nt.depth,0,gt,Ct,nt.data);else if(M.isFramebufferTexture){if(bt)if(dt)e.texStorage2D(s.TEXTURE_2D,Gt,P,nt.width,nt.height);else{let ut=nt.width,te=nt.height;for(let Ut=0;Ut<Gt;Ut++)e.texImage2D(s.TEXTURE_2D,Ut,P,ut,te,0,gt,Ct,null),ut>>=1,te>>=1}}else if(M.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ut=s.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==ut){ut.appendChild(nt),u.add(M),ut.onpaint=ee=>{let Ye=ee.changedElements;for(let Yi of u)Ye.includes(Yi.image)&&(Yi.needsUpdate=!0)},ut.requestPaint();return}let te;try{te=ut.getElementImageDefaultSize(nt)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;ut.requestPaint();return}let Ut=Math.ceil(te.width),Mt=Math.ceil(te.height);if(Ut===0||Mt===0)return;(bt||L.__width!==Ut||L.__height!==Mt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ut,Mt,0,s.RGBA,s.UNSIGNED_BYTE,null),L.__width=Ut,L.__height=Mt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,nt,{width:Ut,height:Mt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ht.length>0){if(dt&&bt){let ut=$t(ht[0]);e.texStorage2D(s.TEXTURE_2D,Gt,P,ut.width,ut.height)}for(let ut=0,te=ht.length;ut<te;ut++)et=ht[ut],dt?St&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,gt,Ct,et):e.texImage2D(s.TEXTURE_2D,ut,P,gt,Ct,et);M.generateMipmaps=!1}else if(dt){if(bt){let ut=$t(nt);e.texStorage2D(s.TEXTURE_2D,Gt,P,ut.width,ut.height)}St&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,Ct,nt)}else e.texImage2D(s.TEXTURE_2D,0,P,gt,Ct,nt);_(M)&&M.mipmapsAutoUpdate===!0&&E(lt),vt.__version=pt.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function Ai(L,M,X){if(M.image.length!==6)return;let lt=Me(L,M),st=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+X);let pt=i.get(st);if(st.version!==pt.__version||lt===!0){e.activeTexture(s.TEXTURE0+X);let vt=ce.getPrimaries(ce.workingColorSpace),it=M.colorSpace===an?null:ce.getPrimaries(M.colorSpace),nt=M.colorSpace===an||vt===it?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let gt=M.isCompressedTexture||M.image[0].isCompressedTexture,Ct=M.image[0]&&M.image[0].isDataTexture,P=[];for(let Mt=0;Mt<6;Mt++)!gt&&!Ct?P[Mt]=y(M.image[Mt],!0,n.maxCubemapSize):P[Mt]=Ct?M.image[Mt].image:M.image[Mt],P[Mt]=Ht(M,P[Mt]);let et=P[0],ht=r.convert(M.format,M.colorSpace),dt=r.convert(M.type),bt=S(M.internalFormat,ht,dt,M.normalized,M.colorSpace),St=M.isVideoTexture!==!0,Gt=pt.__version===void 0||lt===!0,ut=st.dataReady,te=b(M,et);oe(s.TEXTURE_CUBE_MAP,M);let Ut;if(M.isDepthTexture){if(bt=x(M.format===_n,M.type),Gt)if(St)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,bt,et.width,et.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,bt,et.width,et.height,0,ht,dt,null)}else if(gt){St&&Gt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,te,bt,et.width,et.height);for(let Mt=0;Mt<6;Mt++){Ut=P[Mt].mipmaps;for(let ee=0;ee<Ut.length;ee++){let Ye=Ut[ee];M.format!==ai?ht!==null?St?ut&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,0,0,Ye.width,Ye.height,ht,Ye.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,bt,Ye.width,Ye.height,0,Ye.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,0,0,Ye.width,Ye.height,ht,dt,Ye.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,bt,Ye.width,Ye.height,0,ht,dt,Ye.data)}}}else{if(Ut=M.mipmaps,St&&Gt){Ut.length>0&&te++;let Mt=$t(P[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,te,bt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Ct){St?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,P[Mt].width,P[Mt].height,ht,dt,P[Mt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,bt,P[Mt].width,P[Mt].height,0,ht,dt,P[Mt].data);for(let ee=0;ee<Ut.length;ee++){let Yi=Ut[ee].image[Mt].image;St?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,0,0,Yi.width,Yi.height,ht,dt,Yi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,bt,Yi.width,Yi.height,0,ht,dt,Yi.data)}}else{St?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,ht,dt,P[Mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,bt,ht,dt,P[Mt]);for(let ee=0;ee<Ut.length;ee++){let Ye=Ut[ee];St?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,0,0,ht,dt,Ye.image[Mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,bt,ht,dt,Ye.image[Mt])}}}_(M)&&M.mipmapsAutoUpdate===!0&&E(s.TEXTURE_CUBE_MAP),pt.__version=st.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function fe(L,M,X,lt,st,pt){let vt=r.convert(X.format,X.colorSpace),it=r.convert(X.type),nt=S(X.internalFormat,vt,it,X.normalized,X.colorSpace),gt=i.get(M),Ct=i.get(X);if(Ct.__renderTarget=M,!gt.__hasExternalTextures){let P=Math.max(1,M.width>>pt),et=Math.max(1,M.height>>pt);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,pt,nt,P,et,M.depth,0,vt,it,null):e.texImage2D(st,pt,nt,P,et,0,vt,it,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),mt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,st,Ct.__webglTexture,0,_e(M)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,lt,st,Ct.__webglTexture,pt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Xe(L,M,X){if(s.bindRenderbuffer(s.RENDERBUFFER,L),M.depthBuffer){let lt=M.depthTexture,st=lt&&lt.isDepthTexture?lt.type:null,pt=x(M.stencilBuffer,st),vt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;mt(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e(M),pt,M.width,M.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e(M),pt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,pt,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,vt,s.RENDERBUFFER,L)}else{let lt=M.textures;for(let st=0;st<lt.length;st++){let pt=lt[st],vt=r.convert(pt.format,pt.colorSpace),it=r.convert(pt.type),nt=S(pt.internalFormat,vt,it,pt.normalized,pt.colorSpace);mt(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e(M),nt,M.width,M.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e(M),nt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,nt,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function xe(L,M,X){let lt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=i.get(M.depthTexture);st.__renderTarget=M;let pt=lt?M.depthTexture.image[0]:M.depthTexture.image;(!st.__webglTexture||pt.width!==M.width||pt.height!==M.height)&&(pt.width=M.width,pt.height=M.height,M.depthTexture.needsUpdate=!0),lt?_t(M.depthTexture,0):ct(M.depthTexture,0);let vt=st.__webglTexture,it=_e(M),nt=lt?s.TEXTURE_CUBE_MAP_POSITIVE_X+X:s.TEXTURE_2D,gt=M.depthTexture.format===_n?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===pn)mt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,nt,vt,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,gt,nt,vt,0);else if(M.depthTexture.format===_n)mt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,nt,vt,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,gt,nt,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(L){let M=i.get(L),X=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){let lt=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),lt){let st=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,lt.removeEventListener("dispose",st)};lt.addEventListener("dispose",st),M.__depthDisposeCallback=st}M.__boundDepthTexture=lt}if(L.depthTexture&&!M.__autoAllocateDepthBuffer)if(X)for(let lt=0;lt<6;lt++)xe(M.__webglFramebuffer[lt],L,lt);else L.texture.mipmaps.length>0?xe(M.__webglFramebuffer[0],L,0):xe(M.__webglFramebuffer,L,0);else if(X){M.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[lt]),M.__webglDepthbuffer[lt]===void 0)M.__webglDepthbuffer[lt]=s.createRenderbuffer(),Xe(M.__webglDepthbuffer[lt],L,!1);else{let st=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=M.__webglDepthbuffer[lt];s.bindRenderbuffer(s.RENDERBUFFER,pt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,pt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),Xe(M.__webglDepthbuffer,L,!1);else{let st=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,pt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,pt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ii(L,M,X){let lt=i.get(L);M!==void 0&&fe(lt.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Ke(L)}function Ri(L){let M=L.texture,X=i.get(L),lt=i.get(M);L.addEventListener("dispose",F),D(L);let st=L.textures,pt=L.isWebGLCubeRenderTarget===!0,vt=st.length>1;if(vt||(lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture()),lt.__version=M.version,o.memory.textures++),pt){X.__webglFramebuffer=[];for(let it=0;it<6;it++)if(M.mipmaps.length>0){X.__webglFramebuffer[it]=[];for(let nt=0;nt<M.mipmaps.length;nt++)X.__webglFramebuffer[it][nt]=s.createFramebuffer()}else X.__webglFramebuffer[it]=s.createFramebuffer()}else{if(M.mipmaps.length>0){X.__webglFramebuffer=[];for(let it=0;it<M.mipmaps.length;it++)X.__webglFramebuffer[it]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(vt)for(let it=0,nt=st.length;it<nt;it++){let gt=i.get(st[it]);gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&mt(L)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let it=0;it<st.length;it++){let nt=st[it];X.__webglColorRenderbuffer[it]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[it]);let gt=r.convert(nt.format,nt.colorSpace),Ct=r.convert(nt.type),P=S(nt.internalFormat,gt,Ct,nt.normalized,nt.colorSpace,L.isXRRenderTarget===!0),et=_e(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,et,P,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+it,s.RENDERBUFFER,X.__webglColorRenderbuffer[it])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),Xe(X.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pt){e.bindTexture(s.TEXTURE_CUBE_MAP,lt.__webglTexture),oe(s.TEXTURE_CUBE_MAP,M);for(let it=0;it<6;it++)if(M.mipmaps.length>0)for(let nt=0;nt<M.mipmaps.length;nt++)fe(X.__webglFramebuffer[it][nt],L,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,nt);else fe(X.__webglFramebuffer[it],L,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);_(M)?E(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let it=0,nt=st.length;it<nt;it++){let gt=st[it],Ct=i.get(gt),P=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(P=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(P,Ct.__webglTexture),oe(P,gt),fe(X.__webglFramebuffer,L,gt,s.COLOR_ATTACHMENT0+it,P,0),_(gt)&&E(P)}e.unbindTexture()}else{let it=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(it=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(it,lt.__webglTexture),oe(it,M),M.mipmaps.length>0)for(let nt=0;nt<M.mipmaps.length;nt++)fe(X.__webglFramebuffer[nt],L,M,s.COLOR_ATTACHMENT0,it,nt);else fe(X.__webglFramebuffer,L,M,s.COLOR_ATTACHMENT0,it,0);_(M)?E(it):M.mipmaps.length>0&&s.texParameteri(it,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Ke(L)}function B(L){let M=L.textures;for(let X=0,lt=M.length;X<lt;X++){let st=M[X];if(_(st)&&st.mipmapsAutoUpdate===!0){let pt=w(L),vt=i.get(st).__webglTexture;e.bindTexture(pt,vt),E(pt),e.unbindTexture()}}}let xi=[];function Te(L){if(L.samples>0){if(mt(L)===!1){let M=L.textures,X=L.width,lt=L.height,st=s.COLOR_BUFFER_BIT,pt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=i.get(L),it=M.length>1;if(it)for(let gt=0;gt<M.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let gt=0;gt<M.length;gt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),it){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,vt.__webglColorRenderbuffer[gt]);let Ct=i.get(M[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ct,0)}s.blitFramebuffer(0,0,X,lt,0,0,X,lt,st,s.NEAREST),l===!0&&(xi.length=0,xi.push(s.COLOR_ATTACHMENT0+gt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&xi.push(pt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,xi))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),it)for(let gt=0;gt<M.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,vt.__webglColorRenderbuffer[gt]);let Ct=i.get(M[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,Ct,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let M=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function _e(L){return Math.min(n.maxSamples,L.samples)}function mt(L){let M=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ve(L){let M=o.render.frame;c.get(L)!==M&&(c.set(L,M),L.update())}function Ht(L,M){let X=L.colorSpace,lt=L.format,st=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==hs&&X!==an&&(ce.getTransfer(X)===me?(lt!==ai||st!==Fi)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",X)),M}function $t(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=Dt,this.resetTextureUnits=j,this.getTextureUnits=rt,this.setTextureUnits=at,this.setTexture2D=ct,this.setTexture2DArray=wt,this.setTexture3D=Ft,this.setTextureCube=_t,this.rebindTextures=ii,this.setupRenderTarget=Ri,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=mt,this.dispose=N}function G2(s,t){function e(i,n=an){let r,o=ce.getTransfer(n);if(i===Fi)return s.UNSIGNED_BYTE;if(i===va)return s.UNSIGNED_SHORT_4_4_4_4;if(i===xa)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Pc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Dc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lc)return s.BYTE;if(i===Ic)return s.SHORT;if(i===Qs)return s.UNSIGNED_SHORT;if(i===ga)return s.INT;if(i===Ni)return s.UNSIGNED_INT;if(i===gi)return s.FLOAT;if(i===on)return s.HALF_FLOAT;if(i===Fc)return s.ALPHA;if(i===Nc)return s.RGB;if(i===ai)return s.RGBA;if(i===pn)return s.DEPTH_COMPONENT;if(i===_n)return s.DEPTH_STENCIL;if(i===kc)return s.RED;if(i===ya)return s.RED_INTEGER;if(i===$n)return s.RG;if(i===_a)return s.RG_INTEGER;if(i===ba)return s.RGBA_INTEGER;if(i===Br||i===zr||i===Hr||i===Gr)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wa||i===Sa||i===Ma||i===Ta)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ea||i===Aa||i===Ra||i===Ca||i===La||i===Vr||i===Ia)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ea||i===Aa)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ra)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ca)return r.COMPRESSED_R11_EAC;if(i===La)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Vr)return r.COMPRESSED_RG11_EAC;if(i===Ia)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pa||i===Da||i===Fa||i===Na||i===ka||i===Ua||i===Oa||i===Ba||i===za||i===Ha||i===Ga||i===Va||i===Wa||i===qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Da)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Na)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ka)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ua)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Oa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ba)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===za)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ha)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ga)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Va)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xa||i===Ka||i===Ya)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Xa)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$a||i===Za||i===Wr||i===Ja)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===$a)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Za)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ys?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var V2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,el=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Fr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new xn({vertexShader:V2,fragmentShader:W2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new ps(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},il=class extends mn{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new el,g={},y=e.getContextAttributes(),_=null,E=null,w=[],S=[],x=new Jt,b=null,D=null,R=new _i;R.viewport=new he;let A=new _i;A.viewport=new he;let F=[R,A],C=new pa,I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ct=w[Q];return ct===void 0&&(ct=new Ks,w[Q]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(Q){let ct=w[Q];return ct===void 0&&(ct=new Ks,w[Q]=ct),ct.getGripSpace()},this.getHand=function(Q){let ct=w[Q];return ct===void 0&&(ct=new Ks,w[Q]=ct),ct.getHandSpace()};function V(Q){let ct=S.indexOf(Q.inputSource);if(ct===-1)return;let wt=w[ct];wt!==void 0&&(wt.update(Q.inputSource,Q.frame,h||o),wt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function O(){n.removeEventListener("select",V),n.removeEventListener("selectstart",V),n.removeEventListener("selectend",V),n.removeEventListener("squeeze",V),n.removeEventListener("squeezestart",V),n.removeEventListener("squeezeend",V),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",H);for(let Q=0;Q<w.length;Q++){let ct=S[Q];ct!==null&&(S[Q]=null,w[Q].disconnect(ct))}I=null,N=null,m.reset();for(let Q in g)delete g[Q];if(t.setRenderTarget(_),f=null,d=null,u=null,n=null,E=null,Dt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),D!==null){let Q=D.camera;Q.fov=D.fov,Q.zoom=D.zoom,Q.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(Q){h=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(Q){if(n=Q,n!==null){if(_=t.getRenderTarget(),n.addEventListener("select",V),n.addEventListener("selectstart",V),n.addEventListener("selectend",V),n.addEventListener("squeeze",V),n.addEventListener("squeezestart",V),n.addEventListener("squeezeend",V),n.addEventListener("end",O),n.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Ft=null,_t=null;y.depth&&(_t=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=y.stencil?_n:pn,Ft=y.stencil?ys:Ni);let kt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(kt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new We(d.textureWidth,d.textureHeight,{format:ai,type:Fi,depthTexture:new Gi(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let wt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,wt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new We(f.framebufferWidth,f.framebufferHeight,{format:ai,type:Fi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await n.requestReferenceSpace(a),Dt.setContext(n),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(Q){for(let ct=0;ct<Q.removed.length;ct++){let wt=Q.removed[ct],Ft=S.indexOf(wt);Ft>=0&&(S[Ft]=null,w[Ft].disconnect(wt))}for(let ct=0;ct<Q.added.length;ct++){let wt=Q.added[ct],Ft=S.indexOf(wt);if(Ft===-1){for(let kt=0;kt<w.length;kt++)if(kt>=S.length){S.push(wt),Ft=kt;break}else if(S[kt]===null){S[kt]=wt,Ft=kt;break}if(Ft===-1)break}let _t=w[Ft];_t&&_t.connect(wt)}}function G(Q,ct){ct===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ct.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(n===null)return;let ct=Q.near,wt=Q.far;m.texture!==null&&(m.depthNear>0&&(ct=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),C.near=A.near=R.near=ct,C.far=A.far=R.far=wt,(I!==C.near||N!==C.far)&&(n.updateRenderState({depthNear:C.near,depthFar:C.far}),I=C.near,N=C.far),C.layers.mask=Q.layers.mask|6,R.layers.mask=C.layers.mask&-5,A.layers.mask=C.layers.mask&-3;let Ft=Q.parent,_t=C.cameras;G(C,Ft);for(let kt=0;kt<_t.length;kt++)G(_t[kt],Ft);C.projectionMatrix.copy(R.projectionMatrix),C.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&Q.isPerspectiveCamera&&(D={camera:Q,fov:Q.fov,zoom:Q.zoom}),j(Q,C,Ft)};function j(Q,ct,wt){wt===null?Q.matrix.copy(ct.matrixWorld):(Q.matrix.copy(wt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ct.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ct.projectionMatrix),Q.projectionMatrixInverse.copy(ct.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=$o*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(Q){return g[Q]};let rt=null;function at(Q,ct){if(c=ct.getViewerPose(h||o),p=ct,c!==null){let wt=c.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let Ft=!1;wt.length!==C.cameras.length&&(C.cameras.length=0,Ft=!0);for(let Ot=0;Ot<wt.length;Ot++){let oe=wt[Ot],Me=null;if(f!==null)Me=f.getViewport(oe);else{let De=u.getViewSubImage(d,oe);Me=De.viewport,Ot===0&&(t.setRenderTargetTextures(E,De.colorTexture,De.depthStencilTexture),t.setRenderTarget(E))}let Qt=F[Ot];Qt===void 0&&(Qt=new _i,Qt.layers.enable(Ot),Qt.viewport=new he,F[Ot]=Qt),Qt.matrix.fromArray(oe.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(oe.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(Me.x,Me.y,Me.width,Me.height),Ot===0&&(C.matrix.copy(Qt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ft===!0&&C.cameras.push(Qt)}let _t=n.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Ot=u.getDepthInformation(wt[0]);Ot&&Ot.isValid&&Ot.texture&&m.init(Ot,n.renderState)}if(_t&&_t.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let Ot=0;Ot<wt.length;Ot++){let oe=wt[Ot].camera;if(oe){let Me=g[oe];Me||(Me=new Fr,g[oe]=Me);let Qt=u.getCameraImage(oe);Me.sourceTexture=Qt}}}}for(let wt=0;wt<w.length;wt++){let Ft=S[wt],_t=w[wt];Ft!==null&&_t!==void 0&&_t.update(Ft,ct,h||o)}rt&&rt(Q,ct),ct.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ct}),p=null}let Dt=new uu;Dt.setAnimationLoop(at),this.setAnimationLoop=function(Q){rt=Q},this.dispose=function(){}}},q2=new ye,bu=new Yt;bu.set(-1,0,0,0,1,0,0,0,1);function X2(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Gc(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,y,_,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),c(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,E)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,_):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===oi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===oi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),_=y.envMap,E=y.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(q2.makeRotationFromEuler(E)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(bu),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===oi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function K2(s,t,e,i){let n={},r={};function o(y,_){let E=_.program;i.uniformBlockBinding(y,E,n[y.id])}function a(y,_){let E=n[y.id];E===void 0&&(p(y),E=l(y),n[y.id]=E,y.addEventListener("dispose",m));let w=_.program;i.updateUBOMapping(y,w);let S=t.render.frame;r[y.id]!==S&&(h(y),r[y.id]=S)}function l(y){let _=s.createBuffer(),E=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,E,w),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function h(y){let _=n[y.id],E=y.uniforms,w=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let S=0,x=E.length;S<x;S++){let b=E[S];if(Array.isArray(b))for(let D=0,R=b.length;D<R;D++)c(b[D],S,D,w);else c(b,S,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function c(y,_,E,w){if(d(y,_,E,w)===!0){let S=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let D=0;D<x.length;D++){let R=x[D],A=v(R,!0);u(R,y.__data,b),b+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,y.__data)}}function u(y,_,E){typeof y=="number"||typeof y=="boolean"?_[E]=y:y.isMatrix3?(_[E]=y.elements[0],_[E+1]=y.elements[1],_[E+2]=y.elements[2],_[E+3]=0,_[E+4]=y.elements[3],_[E+5]=y.elements[4],_[E+6]=y.elements[5],_[E+7]=0,_[E+8]=y.elements[6],_[E+9]=y.elements[7],_[E+10]=y.elements[8],_[E+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-E),E):y.toArray(_,E)}function d(y,_,E,w){let S=y.value,x=_+"_"+E;if(Array.isArray(S)){w[x]===void 0&&(w[x]=[]);let b=w[x],D=!1;for(let R=0;R<S.length;R++)f(S[R],b,R)===!0&&(D=!0);return D}return f(S,w,x)}function f(y,_,E){if(_[E]===void 0)return typeof y=="number"||typeof y=="boolean"?_[E]=y:ArrayBuffer.isView(y)?_[E]=y.slice():_[E]=y.clone(),!0;{let w=_[E];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return _[E]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let _=y.uniforms,E=0,w=16;for(let x=0,b=_.length;x<b;x++){let D=Array.isArray(_[x])?_[x]:[_[x]];for(let R=0,A=D.length;R<A;R++){let F=D[R],C=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(_[x])||Array.isArray(F.value),N=E;for(let O=0,H=C.length;O<H;O++){let G=C[O],j=v(G,I),rt=E%w,at=rt%j.boundary,Dt=rt+at;E+=at,Dt!==0&&w-Dt<j.storage&&(E+=w-Dt),O===0&&(N=E),E+=j.storage}let V=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new V((E-N)/Float32Array.BYTES_PER_ELEMENT),F.__offset=N}}let S=E%w;return S>0&&(E+=w-S),y.__size=E,y.__cache={},this}function v(y,_){let E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=16,E.storage=48):y.isMatrix4?(E.boundary=16,E.storage=64):y.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(E.boundary=16,E.storage=y.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(y){let _=y.target;_.removeEventListener("dispose",m),s.deleteBuffer(n[_.id]),delete n[_.id],delete r[_.id]}function g(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:o,update:a,dispose:g}}var Y2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bn=null;function $2(){return bn===null&&(bn=new Hi(Y2,16,16,$n,on),bn.name="DFG_LUT",bn.minFilter=ke,bn.magFilter=ke,bn.wrapS=Oi,bn.wrapT=Oi,bn.generateMipmaps=!1,bn.needsUpdate=!0),bn}var s0=class{constructor(t={}){let{canvas:e=kh(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Fi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let v=f,m=new Set([ba,_a,ya]),g=new Set([Fi,Ni,Qs,ys,va,xa]),y=new Uint32Array(4),_=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,x=[],b=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,A=!1,F=null,C=null,I=null,N=null;this._outputColorSpace=ri;let V=0,O=0,H=null,G=-1,j=null,rt=new he,at=new he,Dt=null,Q=new Wt(0),ct=0,wt=e.width,Ft=e.height,_t=1,kt=null,Pe=null,Ot=new he(0,0,wt,Ft),oe=new he(0,0,wt,Ft),Me=!1,Qt=new fs,De=new ea,Fe=!1,Ai=!1,fe=new ye,Xe=new q,xe=new he,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ii=!1;function Ri(){return H===null?_t:1}let B=i;function xi(T,U){return e.getContext(T,U)}let Te,_e,mt,Ve,Ht,$t,L,M,X,lt,st,pt,vt,it,nt,gt,Ct,P,et,ht,dt,bt,St;try{let T={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),B===null){let U="webgl2";if(B=xi(U,T),B===null)throw xi(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(T){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Vt("WebGLRenderer: "+T.message),T}function Gt(){Te=new om(B),Te.init(),dt=new G2(B,Te),_e=new $1(B,Te,t,dt),mt=new z2(B,Te),_e.reversedDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),C=B.createFramebuffer(),I=B.createFramebuffer(),N=B.createFramebuffer(),Ve=new lm(B),Ht=new E2,$t=new H2(B,Te,mt,Ht,_e,dt,Ve),L=new rm(R),M=new cf(B),bt=new K1(B,M),X=new am(B,M,Ve,bt),lt=new um(B,X,M,bt,Ve),P=new hm(B,_e,$t),nt=new Z1(Ht),st=new T2(R,L,Te,_e,bt,nt),pt=new X2(R,Ht),vt=new R2,it=new F2(Te),Ct=new X1(R,L,mt,lt,p,l),gt=new B2(R,lt,_e),St=new K2(B,Ve,_e,mt),et=new Y1(B,Te,Ve),ht=new cm(B,Te,Ve),Ve.programs=st.programs,R.capabilities=_e,R.extensions=Te,R.properties=Ht,R.renderLists=vt,R.shadowMap=gt,R.state=mt,R.info=Ve}v!==Fi&&(D=new fm(v,e.width,e.height,a,n,r));let ut=new il(R,B);this.xr=ut,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=Te.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Te.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(T){T===void 0||T===_t||(_t=T,this.setSize(wt,Ft,!1))},this.getSize=function(T){return T.set(wt,Ft)},this.setSize=function(T,U,J=!0){if(ut.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=T,Ft=U,e.width=Math.floor(T*_t),e.height=Math.floor(U*_t),J===!0&&(e.style.width=T+"px",e.style.height=U+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(wt*_t,Ft*_t).floor()},this.setDrawingBufferSize=function(T,U,J){wt=T,Ft=U,_t=J,e.width=Math.floor(T*J),e.height=Math.floor(U*J),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(v===Fi){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(rt)},this.getViewport=function(T){return T.copy(Ot)},this.setViewport=function(T,U,J,K){T.isVector4?Ot.set(T.x,T.y,T.z,T.w):Ot.set(T,U,J,K),mt.viewport(rt.copy(Ot).multiplyScalar(Ri()).round())},this.getScissor=function(T){return T.copy(oe)},this.setScissor=function(T,U,J,K){T.isVector4?oe.set(T.x,T.y,T.z,T.w):oe.set(T,U,J,K),mt.scissor(at.copy(oe).multiplyScalar(Ri()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(T){mt.setScissorTest(Me=T)},this.setOpaqueSort=function(T){kt=T},this.setTransparentSort=function(T){Pe=T},this.getClearColor=function(T){return T.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,J=!0){let K=0;if(T){let Y=!1;if(H!==null){let xt=H.texture.format;Y=m.has(xt)}if(Y){let xt=H.texture.type,Lt=g.has(xt),yt=Ct.getClearColor(),At=Ct.getClearAlpha(),Bt=yt.r,qt=yt.g,ae=yt.b;Lt?(y[0]=Bt,y[1]=qt,y[2]=ae,y[3]=At,B.clearBufferuiv(B.COLOR,0,y)):(_[0]=Bt,_[1]=qt,_[2]=ae,_[3]=At,B.clearBufferiv(B.COLOR,0,_))}else K|=B.COLOR_BUFFER_BIT}U&&(K|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(K|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&B.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),D!==null&&D.dispose(),Ct.dispose(),vt.dispose(),it.dispose(),$t.dispose(),Ht.dispose(),L.dispose(),lt.dispose(),X.dispose(),bt.dispose(),St.dispose(),st.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",El),ut.removeEventListener("sessionend",Al),is.stop()};function te(T){T.preventDefault(),zc("WebGLRenderer: Context Lost."),A=!0}function Ut(){zc("WebGLRenderer: Context Restored."),A=!1;let T=Ve.autoReset,U=gt.enabled,J=gt.autoUpdate,K=gt.needsUpdate,Y=gt.type;Gt(),Ve.autoReset=T,gt.enabled=U,gt.autoUpdate=J,gt.needsUpdate=K,gt.type=Y}function Mt(T){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ee(T){let U=T.target;U.removeEventListener("dispose",ee),Ye(U)}function Ye(T){Yi(T),Ht.remove(T)}function Yi(T){let U=Ht.get(T).programs;U!==void 0&&(U.forEach(function(J){st.releaseProgram(J)}),(T.isShaderMaterial||T.isNodeMaterial)&&st.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,J,K,Y,xt){U===null&&(U=Ke);let Lt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,yt=gd(T,U,J,K,Y);mt.setMaterial(K,Lt);let At=J.index,Bt=1;if(K.wireframe===!0){if(At=X.getWireframeAttribute(J),At===void 0)return;Bt=2}let qt=J.drawRange,ae=J.attributes.position,Nt=qt.start*Bt,re=(qt.start+qt.count)*Bt;xt!==null&&(Nt=Math.max(Nt,xt.start*Bt),re=Math.min(re,(xt.start+xt.count)*Bt)),At!==null?(Nt=Math.max(Nt,0),re=Math.min(re,At.count)):ae!=null&&(Nt=Math.max(Nt,0),re=Math.min(re,ae.count));let ze=re-Nt;if(ze<0||ze===1/0)return;bt.setup(Y,K,yt,J,At);let Ee,be=et;if(At!==null&&(Ee=M.get(At),be=ht,be.setIndex(Ee)),Y.isMesh)K.wireframe===!0?(mt.setLineWidth(K.wireframeLinewidth*Ri()),be.setMode(B.LINES)):be.setMode(B.TRIANGLES);else if(Y.isLine){let hi=K.linewidth;hi===void 0&&(hi=1),mt.setLineWidth(hi*Ri()),Y.isLineSegments?be.setMode(B.LINES):Y.isLineLoop?be.setMode(B.LINE_LOOP):be.setMode(B.LINE_STRIP)}else Y.isPoints?be.setMode(B.POINTS):Y.isSprite&&be.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))be.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let hi=Y._multiDrawStarts,It=Y._multiDrawCounts,yi=Y._multiDrawCount,pe=At?M.get(At).bytesPerElement:1,ns=Ht.get(K).currentProgram.getUniforms();for(let ui=0;ui<yi;ui++)ns.setValue(B,"_gl_DrawID",ui),be.render(hi[ui]/pe,It[ui])}else if(Y.isInstancedMesh)be.renderInstances(Nt,ze,Y.count);else if(J.isInstancedBufferGeometry){let hi=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,It=Math.min(J.instanceCount,hi);be.renderInstances(Nt,ze,It)}else be.render(Nt,ze)};function Tl(T,U,J,K){F!==null&&T.isNodeMaterial&&F.setObject(K,T),Fe===!0&&nt.setState(T,J,!1),T.transparent===!0&&T.side===Se&&T.forceSinglePass===!1?(T.side=oi,T.needsUpdate=!0,xr(T,U,K),T.side=Kn,T.needsUpdate=!0,xr(T,U,K),T.side=Se):xr(T,U,K)}this.compile=function(T,U,J=null){J===null&&(J=T),F!==null&&F.renderStart(T,U,J),S=it.get(J),S.init(U),b.push(S),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),T!==J&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),Ai=this.localClippingEnabled,Fe=nt.init(this.clippingPlanes,Ai),Fe===!0&&nt.setGlobalState(this.clippingPlanes,U),F!==null&&gt.render(S.state.shadowsArray,J,U);let K=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let xt=Y.material;if(xt)if(Array.isArray(xt))for(let Lt=0;Lt<xt.length;Lt++){let yt=xt[Lt];Tl(yt,J,U,Y),K.add(yt)}else Tl(xt,J,U,Y),K.add(xt)}),S=b.pop(),F!==null&&F.renderEnd(),K},this.compileAsync=function(T,U,J=null){let K=this.compile(T,U,J);return new Promise(Y=>{function xt(){if(K.forEach(function(Lt){let At=Ht.get(Lt).currentProgram;(At===void 0||At.isReady())&&K.delete(Lt)}),K.size===0){Y(T);return}setTimeout(xt,10)}Te.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let O0=null;function pd(T){O0&&O0(T)}function El(){is.stop()}function Al(){is.start()}let is=new uu;is.setAnimationLoop(pd),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(T){O0=T,ut.setAnimationLoop(T),T===null?is.stop():is.start()},ut.addEventListener("sessionstart",El),ut.addEventListener("sessionend",Al),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;F!==null&&F.renderStart(T,U);let J=ut.enabled===!0&&ut.isPresenting===!0,K=D!==null&&(H===null||J)&&D.begin(R,H);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(U),U=ut.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,U,H),S=it.get(T,b.length),S.init(U),S.state.textureUnits=$t.getTextureUnits(),b.push(S),fe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?De.setFromArrayCamera(U):Qt.setFromProjectionMatrix(fe,Bi,U.reversedDepth),Ai=this.localClippingEnabled,Fe=nt.init(this.clippingPlanes,Ai),w=vt.get(T,x.length),w.init(),x.push(w),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Lt=R.xr.getDepthSensingMesh();Lt!==null&&B0(Lt,U,-1/0,R.sortObjects)}B0(T,U,0,R.sortObjects),w.finish(),F!==null&&F.updateLights(S.state.lightsArray),R.sortObjects===!0&&w.sort(kt,Pe),ii=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,ii&&Ct.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),Fe===!0&&nt.beginShadows();let Y=S.state.shadowsArray;if(gt.render(Y,T,U),Fe===!0&&nt.endShadows(),(K&&D.hasRenderPass())===!1){let Lt=w.opaque,yt=w.transmissive;if(S.setupLights(),U.isArrayCamera){let At=U.cameras;if(yt.length>0)for(let Bt=0,qt=At.length;Bt<qt;Bt++){let ae=At[Bt];Cl(Lt,yt,T,ae)}ii&&Ct.render(T);for(let Bt=0,qt=At.length;Bt<qt;Bt++){let ae=At[Bt];Rl(w,T,ae,ae.viewport)}}else yt.length>0&&Cl(Lt,yt,T,U),ii&&Ct.render(T),Rl(w,T,U)}H!==null&&O===0&&($t.updateMultisampleRenderTarget(H),$t.updateRenderTargetMipmap(H)),K&&D.end(R),T.isScene===!0&&T.onAfterRender(R,T,U),bt.resetDefaultState(),G=-1,j=null,b.pop(),b.length>0?(S=b[b.length-1],$t.setTextureUnits(S.state.textureUnits),Fe===!0&&nt.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,F!==null&&F.renderEnd()};function B0(T,U,J,K){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Lt=U.isArrayCamera?De:Qt;if(!T.frustumCulled||T.intersectsFrustum(Lt)){K&&xe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(fe);let yt=lt.update(T),At=T.material;At.visible&&w.push(T,yt,At,J,xe.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Lt=U.isArrayCamera?De:Qt;if(!T.frustumCulled||T.intersectsFrustum(Lt)){let yt=lt.update(T),At=T.material;if(K&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),xe.copy(T.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),xe.copy(yt.boundingSphere.center)),xe.applyMatrix4(T.matrixWorld).applyMatrix4(fe)),Array.isArray(At)){let Bt=yt.groups;for(let qt=0,ae=Bt.length;qt<ae;qt++){let Nt=Bt[qt],re=At[Nt.materialIndex];re&&re.visible&&w.push(T,yt,re,J,xe.z,Nt,U)}}else At.visible&&w.push(T,yt,At,J,xe.z,null,U)}}}let xt=T.children;for(let Lt=0,yt=xt.length;Lt<yt;Lt++)B0(xt[Lt],U,J,K)}function Rl(T,U,J,K){let{opaque:Y,transmissive:xt,transparent:Lt}=T;S.setupLightsView(J),Fe===!0&&nt.setGlobalState(R.clippingPlanes,J),K&&mt.viewport(rt.copy(K)),Y.length>0&&ho(Y,U,J),xt.length>0&&ho(xt,U,J),Lt.length>0&&ho(Lt,U,J),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Cl(T,U,J,K){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[K.id]===void 0){let Nt=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[K.id]=new We(1,1,{generateMipmaps:!0,type:Nt?on:Fi,minFilter:rn,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let xt=S.state.transmissionRenderTarget[K.id],Lt=K.viewport||rt;xt.setSize(Lt.z*R.transmissionResolutionScale,Lt.w*R.transmissionResolutionScale);let yt=R.getRenderTarget(),At=R.getActiveCubeFace(),Bt=R.getActiveMipmapLevel();R.setRenderTarget(xt),R.getClearColor(Q),ct=R.getClearAlpha(),ct<1&&R.setClearColor(16777215,.5),R.clear(),ii&&Ct.render(J);let qt=R.toneMapping;R.toneMapping=yn;let ae=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),S.setupLightsView(K),Fe===!0&&nt.setGlobalState(R.clippingPlanes,K),ho(T,J,K),$t.updateMultisampleRenderTarget(xt),$t.updateRenderTargetMipmap(xt),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let re=0,ze=U.length;re<ze;re++){let Ee=U[re],{object:be,geometry:hi,material:It,group:yi}=Ee;if(It.side===Se&&be.layers.test(K.layers)){let pe=It.side;It.side=oi,It.needsUpdate=!0,Ll(be,J,K,hi,It,yi),It.side=pe,It.needsUpdate=!0,Nt=!0}}Nt===!0&&($t.updateMultisampleRenderTarget(xt),$t.updateRenderTargetMipmap(xt))}R.setRenderTarget(yt,At,Bt),R.setClearColor(Q,ct),ae!==void 0&&(K.viewport=ae),R.toneMapping=qt}function ho(T,U,J){let K=U.isScene===!0?U.overrideMaterial:null;for(let Y=0,xt=T.length;Y<xt;Y++){let Lt=T[Y],{object:yt,geometry:At,group:Bt}=Lt,qt=Lt.material;qt.allowOverride===!0&&K!==null&&(qt=K),yt.layers.test(J.layers)&&Ll(yt,U,J,At,qt,Bt)}}function Ll(T,U,J,K,Y,xt){F!==null&&Y.isNodeMaterial&&F.setObject(T,Y),T.onBeforeRender(R,U,J,K,Y,xt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(R,U,J,K,T,xt),Y.transparent===!0&&Y.side===Se&&Y.forceSinglePass===!1?(Y.side=oi,Y.needsUpdate=!0,R.renderBufferDirect(J,U,K,Y,T,xt),Y.side=Kn,Y.needsUpdate=!0,R.renderBufferDirect(J,U,K,Y,T,xt),Y.side=Se):R.renderBufferDirect(J,U,K,Y,T,xt),T.onAfterRender(R,U,J,K,Y,xt)}function Il(T){let U=0;for(let J of T)J.texture!==null&&U++;return U}function xr(T,U,J){U.isScene!==!0&&(U=Ke);let K=Ht.get(T),Y=S.state.lights,xt=S.state.shadowsArray,Lt=Y.state.version,yt=st.getParameters(T,Y.state,xt,U,J,S.state.lightProbeGridArray),At=st.getProgramCacheKey(yt),Bt=K.programs;K.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,K.fog=U.fog;let qt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;K.envMap=L.get(T.envMap||K.environment,qt),K.envMapRotation=K.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Bt===void 0&&(T.addEventListener("dispose",ee),Bt=new Map,K.programs=Bt,K.programVariants=new Map);let ae=Bt.get(At);if(ae!==void 0){if(K.currentProgram===ae&&K.lightsStateVersion===Lt)return Dl(T,yt),ae}else yt.uniforms=st.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,J,yt),T.onBeforeCompile(yt,R),ae=st.acquireProgram(yt,At),Bt.set(At,ae),K.uniforms=yt.uniforms;let Nt=K.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Nt.clippingPlanes=nt.uniform),Dl(T,yt),K.needsLights=xd(T),K.lightsStateVersion=Lt,K.needsLights&&(Nt.ambientLightColor.value=Y.state.ambient,Nt.sunLights.value=Y.state.sun,Nt.sunLightShadows.value=Y.state.sunShadow,Nt.directionalLights.value=Y.state.directional,Nt.directionalLightShadows.value=Y.state.directionalShadow,Nt.spotLights.value=Y.state.spot,Nt.spotLightShadows.value=Y.state.spotShadow,Nt.rectAreaLights.value=Y.state.rectArea,Nt.ltc_1.value=Y.state.rectAreaLTC1,Nt.ltc_2.value=Y.state.rectAreaLTC2,Nt.pointLights.value=Y.state.point,Nt.pointLightShadows.value=Y.state.pointShadow,Nt.hemisphereLights.value=Y.state.hemi,Nt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Nt.sunShadowCascade.value=Y.state.sunShadowCascade,Nt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Nt.spotLightMatrix.value=Y.state.spotLightMatrix,Nt.spotLightMap.value=Y.state.spotLightMap,Nt.pointShadowMatrix.value=Y.state.pointShadowMatrix),K.numLightProbeGrids=Il(S.state.lightProbeGridArray),K.currentProgram=ae,K.uniformsList=null,ae}function md(T,U,J,K,Y){let xt=Ht.get(T),Lt=xt.currentProgram.id+","+K+","+Y,yt=xt.programVariants.get(Lt);return yt===void 0?(yt=xr(T,U,J),xt.programVariants.set(Lt,yt)):(xt.currentProgram=yt,xt.uniformsList=null,xt.outputColorSpace=K,xt.toneMapping=Y),yt}function Pl(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=er.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Dl(T,U){let J=Ht.get(T);J.outputColorSpace=U.outputColorSpace,J.batching=U.batching,J.batchingColor=U.batchingColor,J.instancing=U.instancing,J.instancingColor=U.instancingColor,J.instancingMorph=U.instancingMorph,J.skinning=U.skinning,J.morphTargets=U.morphTargets,J.morphNormals=U.morphNormals,J.morphColors=U.morphColors,J.morphTargetsCount=U.morphTargetsCount,J.numClippingPlanes=U.numClippingPlanes,J.numIntersection=U.numClipIntersection,J.vertexAlphas=U.vertexAlphas,J.vertexTangents=U.vertexTangents,J.toneMapping=U.toneMapping}function gd(T,U,J,K,Y){U.isScene!==!0&&(U=Ke),$t.resetTextureUnits();let xt=U.fog,Lt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?U.environment:null,yt=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ce.workingColorSpace,At=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Bt=L.get(K.envMap||Lt,At),qt=K.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ae=!!J.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Nt=!!J.morphAttributes.position,re=!!J.morphAttributes.normal,ze=!!J.morphAttributes.color,Ee=yn;K.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ee=R.toneMapping);let be=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,hi=be!==void 0?be.length:0,It=Ht.get(K),yi=S.state.lights;if(Fe===!0&&(Ai===!0||T!==j)){let Re=T===j&&K.id===G;nt.setState(K,T,Re)}let pe=!1,ns=!1;K.version===It.__version?It.needsLights&&It.lightsStateVersion!==yi.state.version||Y.isBatchedMesh&&It.batching===!1||!Y.isBatchedMesh&&It.batching===!0||Y.isBatchedMesh&&It.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&It.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&It.instancing===!1||!Y.isInstancedMesh&&It.instancing===!0||Y.isSkinnedMesh&&It.skinning===!1||!Y.isSkinnedMesh&&It.skinning===!0||Y.isInstancedMesh&&It.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&It.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&It.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&It.instancingMorph===!1&&Y.morphTexture!==null||It.envMap!==Bt||K.fog===!0&&It.fog!==xt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==nt.numPlanes||It.numIntersection!==nt.numIntersection)||It.vertexAlphas!==qt||It.vertexTangents!==ae||It.morphTargets!==Nt||It.morphNormals!==re||It.morphColors!==ze||It.morphTargetsCount!==hi||It.numLightProbeGrids!==Il(S.state.lightProbeGridArray)?pe=!0:(It.outputColorSpace!==yt||It.toneMapping!==Ee)&&(ns=!0):(pe=!0,It.__version=K.version);let ui=It.currentProgram;(pe===!0||ns===!0)&&(ui=ns===!0?md(K,U,Y,yt,Ee):xr(K,U,Y),F&&K.isNodeMaterial&&F.onUpdateProgram(K,ui,It));let uo=!1,Un=!1,ss=!1,ue=ui.getUniforms(),ni=It.uniforms;if(mt.useProgram(ui.program)&&(uo=!0,Un=!0,ss=!0),K.id!==G&&(G=K.id,Un=!0),uo||j!==T){mt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ue.setValue(B,"projectionMatrix",T.projectionMatrix),ue.setValue(B,"viewMatrix",T.matrixWorldInverse);let Je=ue.map.cameraPosition;Je!==void 0&&Je.setValue(B,Xe.setFromMatrixPosition(T.matrixWorld)),_e.logarithmicDepthBuffer&&ue.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ue.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),j!==T&&(j=T,Un=!0,ss=!0)}if(It.needsLights&&(yi.state.sunShadowMap.length>0&&ue.setValue(B,"sunShadowMap",yi.state.sunShadowMap,$t),yi.state.directionalShadowMap.length>0&&ue.setValue(B,"directionalShadowMap",yi.state.directionalShadowMap,$t),yi.state.spotShadowMap.length>0&&ue.setValue(B,"spotShadowMap",yi.state.spotShadowMap,$t),yi.state.pointShadowMap.length>0&&ue.setValue(B,"pointShadowMap",yi.state.pointShadowMap,$t)),Y.isSkinnedMesh){ue.setOptional(B,Y,"bindMatrix"),ue.setOptional(B,Y,"bindMatrixInverse");let Re=Y.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),ue.setValue(B,"boneTexture",Re.boneTexture,$t))}Y.isBatchedMesh&&(ue.setOptional(B,Y,"batchingTexture"),ue.setValue(B,"batchingTexture",Y._matricesTexture,$t),ue.setOptional(B,Y,"batchingIdTexture"),ue.setValue(B,"batchingIdTexture",Y._indirectTexture,$t),ue.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ue.setValue(B,"batchingColorTexture",Y._colorsTexture,$t));let $i=J.morphAttributes;if(($i.position!==void 0||$i.normal!==void 0||$i.color!==void 0)&&P.update(Y,J,ui),(Un||It.receiveShadow!==Y.receiveShadow)&&(It.receiveShadow=Y.receiveShadow,ue.setValue(B,"receiveShadow",Y.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&U.environment!==null&&(ni.envMapIntensity.value=U.environmentIntensity),ni.dfgLUT!==void 0&&(ni.dfgLUT.value=$2()),Un){if(ue.setValue(B,"toneMappingExposure",R.toneMappingExposure),It.needsLights&&vd(ni,ss),xt&&K.fog===!0&&pt.refreshFogUniforms(ni,xt),pt.refreshMaterialUniforms(ni,K,_t,Ft,S.state.transmissionRenderTarget[T.id]),It.needsLights&&It.numLightProbeGrids>0){let Re=E,Je=0;for(let hn of S.state.lightProbeGridArray)hn.texture!==null&&(Re.textures[Je]=hn.texture,Re.min[Je]=hn.boundingBox.min,Re.max[Je]=hn.boundingBox.max,Re.resolution[Je]=hn.resolution,Re.intensity[Je]=hn.intensity,Je++);for(let hn in Re)Re[hn].length=Je;ni.probesSH.value=Re.textures,ni.probesMin.value=Re.min,ni.probesMax.value=Re.max,ni.probesResolution.value=Re.resolution,ni.probesIntensity.value=Re.intensity}er.upload(B,Pl(It),ni,$t)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(er.upload(B,Pl(It),ni,$t),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ue.setValue(B,"center",Y.center),ue.setValue(B,"modelViewMatrix",Y.modelViewMatrix),ue.setValue(B,"normalMatrix",Y.normalMatrix),ue.setValue(B,"modelMatrix",Y.matrixWorld),K.uniformsGroups!==void 0){let Re=K.uniformsGroups;for(let Je=0,hn=Re.length;Je<hn;Je++){let Nl=Re[Je];St.update(Nl,ui),St.bind(Nl,ui)}}return ui}function vd(T,U){T.ambientLightColor.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function xd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(T,U,J){let K=Ht.get(T);K.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ht.get(T.texture).__webglTexture=U,Ht.get(T.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:J,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let J=Ht.get(T);J.__webglFramebuffer=U,J.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,J=0){H=T,V=U,O=J;let K=null,Y=!1,xt=!1;if(T){let yt=Ht.get(T);if(yt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(B.FRAMEBUFFER,yt.__webglFramebuffer),rt.copy(T.viewport),at.copy(T.scissor),Dt=T.scissorTest,mt.viewport(rt),mt.scissor(at),mt.setScissorTest(Dt),G=-1;return}else if(yt.__webglFramebuffer===void 0)$t.setupRenderTarget(T);else if(yt.__hasExternalTextures)$t.rebindTextures(T,Ht.get(T.texture).__webglTexture,Ht.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let qt=T.depthTexture;if(yt.__boundDepthTexture!==qt){if(qt!==null&&Ht.has(qt)&&(T.width!==qt.image.width||T.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(T)}}let At=T.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(xt=!0);let Bt=Ht.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Bt[U])?K=Bt[U][J]:K=Bt[U],Y=!0):T.samples>0&&$t.useMultisampledRTT(T)===!1?K=Ht.get(T).__webglMultisampledFramebuffer:Array.isArray(Bt)?K=Bt[J]:K=Bt,rt.copy(T.viewport),at.copy(T.scissor),Dt=T.scissorTest}else rt.copy(Ot).multiplyScalar(_t).round(),at.copy(oe).multiplyScalar(_t).round(),Dt=Me;if(J!==0&&(K=C),mt.bindFramebuffer(B.FRAMEBUFFER,K)&&mt.drawBuffers(T,K),mt.viewport(rt),mt.scissor(at),mt.setScissorTest(Dt),Y){let yt=Ht.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,yt.__webglTexture,J)}else if(xt){let yt=U;for(let At=0;At<T.textures.length;At++){let Bt=Ht.get(T.textures[At]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+At,Bt.__webglTexture,J,yt)}}else if(T!==null&&J!==0){let yt=Ht.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,yt.__webglTexture,J)}G=-1};function Fl(T){let U=Ht.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=_e.textureFormatReadable(T.format),U.__typeReadable=_e.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,J,K,Y,xt,Lt,yt=0){if(!(T&&T.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Ht.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Lt!==void 0&&(At=At[Lt]),Array.isArray(At)&&(At=At[0]),At){let Bt=mt.getBoundFramebuffer(B.READ_FRAMEBUFFER);mt.bindFramebuffer(B.READ_FRAMEBUFFER,At);try{let qt=T.textures[yt],ae=qt.format,Nt=qt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+yt);let re=Fl(qt);if(re.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(re.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-K&&J>=0&&J<=T.height-Y&&B.readPixels(U,J,K,Y,dt.convert(ae),dt.convert(Nt),xt)}finally{mt.bindFramebuffer(B.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(T,U,J,K,Y,xt,Lt,yt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Ht.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Lt!==void 0&&(At=At[Lt]),Array.isArray(At)&&(At=At[0]),At)if(U>=0&&U<=T.width-K&&J>=0&&J<=T.height-Y){let Bt=mt.getBoundFramebuffer(B.READ_FRAMEBUFFER);mt.bindFramebuffer(B.READ_FRAMEBUFFER,At);let qt=T.textures[yt],ae=qt.format,Nt=qt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+yt);let re=Fl(qt);if(re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ze),B.bufferData(B.PIXEL_PACK_BUFFER,xt.byteLength,B.STREAM_READ),B.readPixels(U,J,K,Y,dt.convert(ae),dt.convert(Nt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(B.READ_FRAMEBUFFER,Bt);let Ee=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Oh(B,Ee,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ze),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,xt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ze),B.deleteSync(Ee),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,J=0){let K=Math.pow(2,-J),Y=Math.floor(T.image.width*K),xt=Math.floor(T.image.height*K),Lt=U!==null?U.x:0,yt=U!==null?U.y:0;$t.setTexture2D(T,0),mt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,Lt,yt,Y,xt),mt.unbindTexture()},this.copyTextureToTexture=function(T,U,J=null,K=null,Y=0,xt=0){let Lt,yt,At,Bt,qt,ae,Nt,re,ze,Ee=T.isCompressedTexture?T.mipmaps[xt]:T.image;if(J!==null)Lt=J.max.x-J.min.x,yt=J.max.y-J.min.y,At=J.isBox3?J.max.z-J.min.z:1,Bt=J.min.x,qt=J.min.y,ae=J.isBox3?J.min.z:0;else{let ue=Math.pow(2,-Y);Lt=Math.floor(T.width*ue),yt=Math.floor(T.height*ue),T.isDataArrayTexture?At=Ee.depth:T.isData3DTexture?At=Math.floor(Ee.depth*ue):At=1,Bt=0,qt=0,ae=0}K!==null?(Nt=K.x,re=K.y,ze=K.z):(Nt=0,re=0,ze=0);let be=dt.convert(U.format),hi=dt.convert(U.type),It;U.isData3DTexture?($t.setTexture3D(U,0),It=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?($t.setTexture2DArray(U,0),It=B.TEXTURE_2D_ARRAY):($t.setTexture2D(U,0),It=B.TEXTURE_2D),mt.activeTexture(B.TEXTURE0),mt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),mt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),mt.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);let yi=mt.getParameter(B.UNPACK_ROW_LENGTH),pe=mt.getParameter(B.UNPACK_IMAGE_HEIGHT),ns=mt.getParameter(B.UNPACK_SKIP_PIXELS),ui=mt.getParameter(B.UNPACK_SKIP_ROWS),uo=mt.getParameter(B.UNPACK_SKIP_IMAGES);mt.pixelStorei(B.UNPACK_ROW_LENGTH,Ee.width),mt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ee.height),mt.pixelStorei(B.UNPACK_SKIP_PIXELS,Bt),mt.pixelStorei(B.UNPACK_SKIP_ROWS,qt),mt.pixelStorei(B.UNPACK_SKIP_IMAGES,ae);let Un=T.isDataArrayTexture||T.isData3DTexture,ss=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let ue=Ht.get(T),ni=Ht.get(U),$i=Ht.get(ue.__renderTarget),Re=Ht.get(ni.__renderTarget);mt.bindFramebuffer(B.READ_FRAMEBUFFER,$i.__webglFramebuffer),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Je=0;Je<At;Je++)Un&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ht.get(T).__webglTexture,Y,ae+Je),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ht.get(U).__webglTexture,xt,ze+Je)),B.blitFramebuffer(Bt,qt,Bt+Lt,qt+yt,Nt,re,Nt+Lt,re+yt,B.DEPTH_BUFFER_BIT,B.NEAREST);mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||Ht.has(T)){let ue=Ht.get(T),ni=Ht.get(U);mt.bindFramebuffer(B.READ_FRAMEBUFFER,I),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,N);for(let $i=0;$i<At;$i++)Un?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ue.__webglTexture,Y,ae+$i):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ue.__webglTexture,Y),ss?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ni.__webglTexture,xt,ze+$i):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ni.__webglTexture,xt),Y!==0?B.blitFramebuffer(Bt,qt,Bt+Lt,qt+yt,Nt,re,Nt+Lt,re+yt,B.COLOR_BUFFER_BIT,B.NEAREST):ss?B.copyTexSubImage3D(It,xt,Nt,re,ze+$i,Bt,qt,Lt,yt):B.copyTexSubImage2D(It,xt,Nt,re,Bt,qt,Lt,yt);mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ss?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(It,xt,Nt,re,ze,Lt,yt,At,be,hi,Ee.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(It,xt,Nt,re,ze,Ee.width,Ee.height,At,be,Ee.data):B.texSubImage3D(It,xt,Nt,re,ze,Lt,yt,At,be,hi,Ee):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,xt,Nt,re,Lt,yt,be,hi,Ee.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,xt,Nt,re,Ee.width,Ee.height,be,Ee.data):B.texSubImage2D(B.TEXTURE_2D,xt,Nt,re,Lt,yt,be,hi,Ee);mt.pixelStorei(B.UNPACK_ROW_LENGTH,yi),mt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,pe),mt.pixelStorei(B.UNPACK_SKIP_PIXELS,ns),mt.pixelStorei(B.UNPACK_SKIP_ROWS,ui),mt.pixelStorei(B.UNPACK_SKIP_IMAGES,uo),xt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(It),mt.unbindTexture()},this.initRenderTarget=function(T){Ht.get(T).__webglFramebuffer===void 0&&$t.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?$t.setTextureCube(T,0):T.isData3DTexture?$t.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?$t.setTexture2DArray(T,0):$t.setTexture2D(T,0),mt.unbindTexture()},this.resetState=function(){V=0,O=0,H=null,mt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};function wu(){let s=(r,o,a)=>({value:new q(r,o,a)}),t=(r,o,a)=>({value:new Wt(r,o,a)}),e=r=>({value:r}),i=new Hi(new Uint8Array([90,95,110,255]),1,1);i.needsUpdate=!0;let n=new Gi(4,4);return n.compareFunction=tr,n.minFilter=n.magFilter=ke,{uKeyDir:s(.4,.8,.45),uKeyCol:t(2,1.9,1.7),uSky:t(.3,.35,.45),uGround:t(.12,.1,.09),uSide:t(0,0,0),uRimDir:s(-.5,.4,-.75),uRimCol:t(1.6,1.9,2.6),uRim2Dir:s(.8,.2,-.5),uRim2Col:t(1.4,.9,.4),uFogCol:t(.05,.06,.09),uFog:{value:new he(6,.03,1,.3)},uEye:s(0,1,5),uPL:{value:[0,1,2].map(()=>new he(0,0,0,0))},uPC:{value:[0,1,2].map(()=>new Wt(0,0,0))},uTime:e(0),uCov:e(0),uRefY:e(1),uFlash:e(0),uFlashCol:t(1,1,1),uFlashDir:s(0,1,0),uExpo:e(1),uEnv:{value:i},uEnvK:e(1),uShadow:{value:n},uShadowMat:{value:new ye},uShadowOn:e(0),uShadowTex:e(1/1024)}}function Su(s,t){for(let e in t){let i=s[e];if(!i)continue;let n=t[e];typeof n=="number"?i.value=n:Array.isArray(n)?i.value.isColor?i.value.setRGB(n[0],n[1],n[2]):i.value.isVector3?(i.value.set(n[0],n[1],n[2]),e.endsWith("Dir")&&i.value.normalize()):i.value.set(...n):i.value=n}}var a0=class{constructor(t,e=1024){this.light=t,this.size=e,this.cam=new $s(-3,3,3,-3,.1,14);let i=new Gi(e,e,Ni);i.compareFunction=tr,i.minFilter=i.magFilter=ke,this.rt=new We(e,e,{depthTexture:i,generateMipmaps:!1}),t.uShadow.value=i,t.uShadowOn.value=1,t.uShadowTex.value=1.6/e,this.scene=new nn,this.bias=new ye().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1)}render(t,e,i,n,r,o){let a=this.cam,l=this.light.uKeyDir.value;a.left=-o,a.right=o,a.top=o,a.bottom=-o,a.updateProjectionMatrix();let h=2*o/this.size,c=d=>Math.round(d/h)*h;a.position.set(c(i)+l.x*7,n+l.y*7,c(r)+l.z*7),a.up.set(0,1,0),a.lookAt(c(i),n,c(r)),a.updateMatrixWorld(),this.light.uShadowMat.value.copy(this.bias).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse);let u=t.getRenderTarget();t.setRenderTarget(this.rt),t.clear(!0,!0,!1);for(let{mesh:d,mat:f}of e){let p=d.material,v=d.parent;d.material=f,t.render(d,a),d.material=p}t.setRenderTarget(u)}};var Z2="precision highp float;in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",c0=(s,t)=>new we({glslVersion:Ae,vertexShader:Z2,fragmentShader:`precision highp float;in vec2 v;out vec4 o;
`+s,uniforms:t,depthTest:!1,depthWrite:!1}),l0=class{constructor(t){this.r=t,this.scene=new nn,this.cam=new ms;let e=new Le;e.setAttribute("position",new jt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.q=new ge(e,null),this.q.frustumCulled=!1,this.scene.add(this.q),this.bright=c0("uniform sampler2D t;uniform vec2 px;void main(){vec4 a=texture(t,v+px*vec2(-1,-1)),b=texture(t,v+px*vec2(1,-1)),c=texture(t,v+px*vec2(-1,1)),d=texture(t,v+px);o=vec4((a.rgb*a.a+b.rgb*b.a+c.rgb*c.a+d.rgb*d.a)*.25,1.);}",{t:{value:null},px:{value:new Jt}}),this.down=c0("uniform sampler2D t;uniform vec2 px;void main(){vec3 c=texture(t,v).rgb*4.;c+=texture(t,v+px*vec2(1,1)).rgb+texture(t,v+px*vec2(-1,1)).rgb+texture(t,v+px*vec2(1,-1)).rgb+texture(t,v+px*vec2(-1,-1)).rgb;o=vec4(c/8.,1.);}",{t:{value:null},px:{value:new Jt}}),this.up=c0("uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 c=texture(t,v+px*vec2(2,0)).rgb+texture(t,v+px*vec2(-2,0)).rgb+texture(t,v+px*vec2(0,2)).rgb+texture(t,v+px*vec2(0,-2)).rgb;c+=2.*(texture(t,v+px*vec2(1,1)).rgb+texture(t,v+px*vec2(-1,1)).rgb+texture(t,v+px*vec2(1,-1)).rgb+texture(t,v+px*vec2(-1,-1)).rgb);o=vec4(c/12.*k+texture(b,v).rgb,1.);}",{t:{value:null},b:{value:null},px:{value:new Jt},k:{value:.9}}),this.final=c0(`uniform sampler2D t,b;uniform vec2 res,hitP;uniform float bloom,time,hit,vig,sat_,con,bars,flash,dark,grey;uniform vec3 lift,gain,flashC;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){ vec2 d=v-hitP; vec3 c;
 if(hit>.004){ c=vec3(0.); float w=0.; for(int i=0;i<6;i++){ float q=float(i)/5.; float s=1.-hit*.055*q; vec2 u=hitP+d*s; vec3 e=vec3(texture(t,hitP+d*(s+hit*.006)).r,texture(t,u).g,texture(t,hitP+d*(s-hit*.006)).b); float k=1.-q*.6; c+=e*k; w+=k; } c/=w; } else c=texture(t,v).rgb;
 vec3 g=texture(b,v).rgb; c=1.-(1.-c)*(1.-clamp(g*bloom,0.,1.));
 float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,sat_); c=mix(c,c*c*(3.-2.*c),con); c=c*gain+lift*(1.-c); c=mix(c,vec3(l)*vec3(1.02,.99,.93),grey);
 vec2 q=(v-.5)*vec2(1.05,1.); float vg=1.-vig*smoothstep(.32,.86,length(q)); c*=vg; c=mix(c,flashC,flash); c*=1.-dark;
 c+=(h(gl_FragCoord.xy+fract(time)*61.)-.5)*.018;
 if(bars>0.){ float y=min(v.y,1.-v.y); c*=smoothstep(bars-.001,bars+.001,y); } o=vec4(c,1.); }`,{t:{value:null},b:{value:null},res:{value:new Jt},hitP:{value:new Jt(.5,.5)},bloom:{value:.85},time:{value:0},hit:{value:0},vig:{value:.42},sat_:{value:1.06},con:{value:.22},bars:{value:0},flash:{value:0},dark:{value:0},grey:{value:0},lift:{value:new q},gain:{value:new q(1,1,1)},flashC:{value:new Wt(1,.98,.94)}}),this.levels=[],this.w=0}size(t,e,i,n){if(this.w===t&&this.h===e&&this.ms===i)return;this.w=t,this.h=e,this.ms=i,this.main?.dispose();for(let l of this.levels)l.a.dispose(),l.b?.dispose();this.levels=[];let r={minFilter:ke,magFilter:ke,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1};this.main=new We(t,e,{...r,depthBuffer:!0,samples:i});let o=t>>2,a=e>>2;for(let l=0;l<4&&o>8&&a>8;l++)this.levels.push({a:new We(o,a,r),b:null,u:new We(o,a,r),w:o,h:a}),o>>=1,a>>=1}pass(t,e){this.q.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}run(t=null){let e=this.levels,i=this.final.uniforms;if(i.bloom.value>0){this.bright.uniforms.t.value=this.main.texture,this.bright.uniforms.px.value.set(1/this.w,1/this.h),this.pass(this.bright,e[0].a);for(let r=1;r<e.length;r++)this.down.uniforms.t.value=e[r-1].a.texture,this.down.uniforms.px.value.set(.5/e[r].w,.5/e[r].h),this.pass(this.down,e[r].a);let n=e[e.length-1].a;for(let r=e.length-2;r>=0;r--)this.up.uniforms.t.value=n.texture,this.up.uniforms.b.value=e[r].a.texture,this.up.uniforms.px.value.set(.5/e[r].w,.5/e[r].h),this.pass(this.up,e[r].u),n=e[r].u;i.b.value=n.texture}i.t.value=this.main.texture,i.res.value.set(this.w,this.h),this.pass(this.final,t)}};var nl=[{n:"low",px:62e4,msaa:0,refl:0,shadow:512,tex:1024,parts:.4,rain:.35,bloom:1},{n:"mid",px:1e6,msaa:2,refl:.33,shadow:1024,tex:2048,parts:.7,rain:.6,bloom:1},{n:"high",px:19e5,msaa:4,refl:.5,shadow:1536,tex:4096,parts:1,rain:1,bloom:1,reflSet:1},{n:"best",px:36e5,msaa:4,refl:.6,shadow:2048,tex:4096,parts:1.2,rain:1,bloom:1,reflSet:1}],h0=class{constructor(t,e={}){let i=this.r=new s0({canvas:t,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!e.keep});i.outputColorSpace=hs,i.autoClear=!1,i.setClearColor(329483,0),i.info.autoReset=!1,this.canvas=t,this.L=wu(),this.post=new l0(i),this.cam=new _i(30,2,.12,90),this.scene=new nn,this.scene.matrixWorldAutoUpdate=!0,this.res=new Jt(1,1),this.reflRT=new We(4,4,{generateMipmaps:!1}),this.refl=this.reflRT.texture,this.w=this.h=0,this.k=1,this.auto=e.auto??!0,this.ms=14,this.slow=0,this.fast=0,this.maxTex=Math.min(4096,i.capabilities.maxTextureSize),this.setTier(e.tier??this.guess())}guess(){let t=matchMedia?.("(pointer: coarse)").matches,e=navigator.deviceMemory??4,i=navigator.hardwareConcurrency??4;return t?e>=6&&i>=8?2:e<=3?0:1:i>=6?3:2}setTier(t){this.ti=Math.max(0,Math.min(3,t)),this.q={...nl[this.ti]},this.shadow?.rt.dispose(),this.shadow=new a0(this.L,this.q.shadow),this.w=0,this.k=1}size(t,e,i=1){let n=t*e*i*i,r=Math.min(1,Math.sqrt(this.q.px*this.k/n)),o=Math.max(2,Math.round(t*i*r/4)*4),a=Math.max(2,Math.round(e*i*r/4)*4);o===this.w&&a===this.h||(this.w=o,this.h=a,this.aspect=t/e,this.r.setPixelRatio(1),this.r.setSize(o,a,!1),this.post.size(o,a,this.q.msaa),this.res.set(o,a),this.q.refl&&this.reflRT.setSize(Math.max(2,o*this.q.refl|0),Math.max(2,a*this.q.refl|0)))}watch(t){if(!this.auto||t>200)return!1;if(this.ms+=(t-this.ms)*.05,this.ms>18.6){if(this.fast=0,++this.slow>45){if(this.slow=0,this.k>.62)this.k*=.84;else if(this.ti>0)return this.setTier(this.ti-1),!0;this.w=0}}else this.slow=Math.max(0,this.slow-1),this.ms<17.2&&this.k<1&&++this.fast>900&&(this.fast=0,this.k=Math.min(1,this.k*1.1),this.w=0);return!1}};var{sin:u0,cos:J2,sqrt:ki,abs:d0,max:sr,min:y_,atan2:j2,acos:Q2,PI:$r}=Math,cn=$r/180,ne=(s,t,e)=>s<t?t:s>e?e:s,ci=(s,t,e)=>s+(t-s)*e,Mu=(s,t,e)=>{let i=ne((e-s)/(t-s),0,1);return i*i*(3-2*i)},Z={add:(s,t)=>[s[0]+t[0],s[1]+t[1],s[2]+t[2]],sub:(s,t)=>[s[0]-t[0],s[1]-t[1],s[2]-t[2]],mul:(s,t)=>[s[0]*t,s[1]*t,s[2]*t],mad:(s,t,e)=>[s[0]+t[0]*e,s[1]+t[1]*e,s[2]+t[2]*e],dot:(s,t)=>s[0]*t[0]+s[1]*t[1]+s[2]*t[2],cross:(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],len:s=>ki(s[0]*s[0]+s[1]*s[1]+s[2]*s[2]),dist:(s,t)=>ki((s[0]-t[0])**2+(s[1]-t[1])**2+(s[2]-t[2])**2),unit:s=>{let t=ki(s[0]*s[0]+s[1]*s[1]+s[2]*s[2])||1;return[s[0]/t,s[1]/t,s[2]/t]},lerp:(s,t,e)=>[s[0]+(t[0]-s[0])*e,s[1]+(t[1]-s[1])*e,s[2]+(t[2]-s[2])*e]},ot={id:()=>[0,0,0,1],axis:(s,t,e,i)=>{let n=u0(i/2);return[s*n,t*n,e*n,J2(i/2)]},mul:(s,t)=>[s[3]*t[0]+s[0]*t[3]+s[1]*t[2]-s[2]*t[1],s[3]*t[1]-s[0]*t[2]+s[1]*t[3]+s[2]*t[0],s[3]*t[2]+s[0]*t[1]-s[1]*t[0]+s[2]*t[3],s[3]*t[3]-s[0]*t[0]-s[1]*t[1]-s[2]*t[2]],inv:s=>[-s[0],-s[1],-s[2],s[3]],rot:(s,t)=>{let[e,i,n,r]=s,o=2*(i*t[2]-n*t[1]),a=2*(n*t[0]-e*t[2]),l=2*(e*t[1]-i*t[0]);return[t[0]+r*o+i*l-n*a,t[1]+r*a+n*o-e*l,t[2]+r*l+e*a-i*o]},slerp:(s,t,e)=>{let i=s[0]*t[0]+s[1]*t[1]+s[2]*t[2]+s[3]*t[3],n=i<0?-1:1;i=d0(i);let r=1-e,o=e;if(i<.9995){let h=Q2(i),c=1/u0(h);r=u0((1-e)*h)*c,o=u0(e*h)*c}o*=n;let a=[s[0]*r+t[0]*o,s[1]*r+t[1]*o,s[2]*r+t[2]*o,s[3]*r+t[3]*o],l=ki(a[0]**2+a[1]**2+a[2]**2+a[3]**2)||1;return[a[0]/l,a[1]/l,a[2]/l,a[3]/l]},cols:(s,t,e)=>{let i=s[0],n=s[1],r=s[2],o=t[0],a=t[1],l=t[2],h=e[0],c=e[1],u=e[2],d=i+a+u,f,p;d>0?(f=.5/ki(d+1),p=[(l-c)*f,(h-r)*f,(n-o)*f,.25/f]):i>a&&i>u?(f=2*ki(1+i-a-u),p=[.25*f,(o+n)/f,(h+r)/f,(l-c)/f]):a>u?(f=2*ki(1+a-i-u),p=[(o+n)/f,.25*f,(c+l)/f,(h-r)/f]):(f=2*ki(1+u-i-a),p=[(h+r)/f,(c+l)/f,.25*f,(n-o)/f]);let v=ki(p[0]**2+p[1]**2+p[2]**2+p[3]**2)||1;return[p[0]/v,p[1]/v,p[2]/v,p[3]/v]},body:(s,t,e)=>ot.mul(ot.mul(ot.axis(0,1,0,s*cn),ot.axis(0,0,1,-t*cn)),ot.axis(1,0,0,e*cn)),between:(s,t)=>{let e=Z.cross(s,t),i=1+Z.dot(s,t);if(i<1e-5){let r=d0(s[0])<.8?[1,0,0]:[0,1,0],o=Z.unit(Z.cross(s,r));return[o[0],o[1],o[2],0]}let n=ki(e[0]**2+e[1]**2+e[2]**2+i*i);return[e[0]/n,e[1]/n,e[2]/n,i/n]}},W={p:0,b:3,c:6,h:9,hl:12,rh:13,re:16,rw:19,rr:22,rk:23,lh:24,le:27,lw:30,lr:33,lk:34,rf:35,lf:40,r:45,turn:47,air:48,g:49,two:51,sl:53,eye:54,brow:55,mouth:56,vr:57,vl:58,x:59,gr:65,gl:66,kr:67,kl:68,two2:69,y:71,N:72},ti=W.N,tg=[3,4,5,6,7,8,9,10,11,22,33,37,39,42,44,47],Tu=tg;function Eu(){let s=new Float64Array(ti);return s[W.p+1]=-.07,s[W.hl]=1,s.set([.28,-.05,.12],W.rh),s.set([-.35,-1,.35],W.re),s.set([.4,1,0],W.rw),s[W.rk]=1,s.set([.34,-.02,-.08],W.lh),s.set([-.35,-1,-.35],W.le),s.set([.4,1,0],W.lw),s[W.lk]=0,s.set([-.16,.13,-35,0,0],W.rf),s.set([.16,-.1,5,0,0],W.lf),s[W.g]=1,s[W.g+1]=1,s[W.eye]=1,s[W.vr]=1,s[W.vl]=1,s}var rr=(s,t)=>{let e=Z.cross(t,s);return ot.cols(s,e,t)},f0=class{constructor(t,e=1){this.size=e,this.names=t.bones.map(o=>o[0]),this.ix=Object.fromEntries(this.names.map((o,a)=>[o,a])),this.parent=t.bones.map(o=>o[1]==null?-1:this.ix[o[1]]),this.bind=t.bones.map(o=>o[2]),this.n=this.names.length,this.P=Array.from({length:this.n},()=>[0,0,0]),this.R=Array.from({length:this.n},()=>[0,0,0,1]),this.S=new Float64Array(this.n).fill(1),this.dyn=new Uint8Array(this.n);let i=o=>this.bind[this.ix[o]];this.off=this.bind.map((o,a)=>this.parent[a]<0?o:Z.sub(o,this.bind[this.parent[a]])),this.hipY=i("hips")[1],this.anchor=[0,i("armR")[1]-i("chest")[1],0],this.arm={},this.leg={};for(let[o,a]of[["R",1],["L",-1]]){let l=i("arm"+o),h=i("fore"+o),c=i("hand"+o),u=Z.unit(Z.sub(h,l)),d=Z.unit(Z.sub(c,h)),f=[-1,0,0],p=Z.unit(Z.cross(u,f)),v=d,m=Z.unit(Z.mul(Z.cross([1,0,0],v),a)),g=Z.mul(Z.unit(Z.cross(v,m)),-a);this.arm[o]={z:a,l1:Z.dist(l,h),l2:Z.dist(h,c),f1:ot.inv(rr(u,p)),f2:ot.inv(rr(d,Z.unit(Z.sub(p,Z.mul(d,Z.dot(p,d)))))),hf:ot.inv(ot.cols(v,g,Z.cross(v,g))),X:v,T:g,Y:m,i:["clav","arm","fore","hand","fA","fB","th","wpn"].map(b=>this.ix[b+o]),curl:Z.mul(g,a),gripOff:Z.sub(i("wpn"+o),c)};let y=i("thigh"+o),_=i("shin"+o),E=i("foot"+o),w=Z.unit(Z.sub(_,y)),S=Z.unit(Z.sub(E,_)),x=Z.unit(Z.cross(w,[1,0,0]));this.leg[o]={z:a,l1:Z.dist(y,_),l2:Z.dist(_,E),f1:ot.inv(rr(w,x)),f2:ot.inv(rr(S,Z.unit(Z.sub(x,Z.mul(S,Z.dot(x,S)))))),ankle:E[1],i:["thigh","shin","foot","toe"].map(b=>this.ix[b+o]),toe:Z.sub(i("toe"+o),E)}}this.core=["hips","spine","chest","neck","head"].map(o=>this.ix[o]),this.face={eR:this.ix.eyeR,eL:this.ix.eyeL,bR:this.ix.browR,bL:this.ix.browL,m:this.ix.mouth};let n=new Set([...this.core,...this.arm.R.i,...this.arm.L.i,...this.leg.R.i,...this.leg.L.i,...Object.values(this.face).filter(o=>o!=null)]);this.rest=this.names.map((o,a)=>a).filter(o=>!n.has(o)),this.drive={};for(let[o,a,l,h,c,u,d]of t.meta?.drive??[])this.drive[this.ix[o]]={ax:[a,l,h],ch:c,a0:u*cn,d:(d-u)*cn};this.hide={};for(let[o,a]of t.meta?.hide??[])this.hide[this.ix[o]]=a;this.hold={R:null,L:null};let r=t.meta?.wpn??{};this.wlen={};for(let o of["R","L"])r[o]&&(this.wlen[o]=[r[o].y1,...r[o].tail?[r[o].tail]:[]])}child(t,e){let i=this.parent[t];this.P[t]=Z.add(this.P[i],ot.rot(this.R[i],this.off[t])),this.R[t]=e?ot.mul(this.R[i],e):this.R[i]}solve(t,e={}){let{P:i,R:n,S:r,core:o}=this,[a,l,h,c,u]=o,d=V=>[t[V],t[V+1],t[V+2]],f=ot.axis(0,1,0,t[W.turn]*cn),p=V=>ot.rot(f,V);i[a]=p([t[0],this.hipY+t[1],t[2]]),n[a]=ot.mul(f,ot.body(t[3],t[4],t[5]));let v=t[6],m=t[7],g=t[8];i[l]=Z.add(i[a],ot.rot(n[a],this.off[l])),n[l]=ot.mul(n[a],ot.body(v*.38,m*.45,g*.45)),i[h]=Z.add(i[l],ot.rot(n[l],this.off[h])),n[h]=ot.mul(n[l],ot.body(v*.62,m*.55,g*.55));let y=t[W.hl],_=ot.mul(ot.mul(f,ot.axis(0,1,0,0)),ot.body(t[9],t[10],t[11])),E=ot.mul(n[h],ot.body(t[9],t[10],t[11])),w=y>=1?_:y<=0?E:ot.slerp(E,_,y);i[c]=Z.add(i[h],ot.rot(n[h],this.off[c])),n[c]=ot.slerp(n[h],w,.45),i[u]=Z.add(i[c],ot.rot(n[c],this.off[u])),n[u]=w;let S=t[W.air],x=S>0?ot.slerp(f,n[a],S):f,b=Z.add(i[h],ot.rot(n[h],this.anchor));this.anchorNow=b;let D=t[W.two2]>0?"L":"R",R=D==="R"?"L":"R";this.armSolve(D,t,x,b,e,null);let A=D==="R"?W.two:W.two2,F=null;if(t[A]>0){let V=this.arm[D],O=V.i[7],H=ot.rot(n[V.i[3]],V.T);F={w:t[A],p:Z.mad(i[O],H,t[A+1]),ax:H}}this.armSolve(R,t,x,b,e,F);for(let V of["R","L"])this.legSolve(V,t,f,S);let C=this.face,I=t[W.eye],N=t[W.brow];if(this.blink=I,C.eR!=null)for(let V of[C.eR,C.eL])this.child(V);if(C.bR!=null)for(let[V,O]of[[C.bR,1],[C.bL,-1]])this.child(V,ot.axis(1,0,0,O*N*.42)),i[V]=Z.add(i[V],ot.rot(n[u],[0,-.012*d0(N)-(1-I)*.012,0]));C.m!=null&&(this.child(C.m),r[C.m]=sr(.001,t[W.mouth]));for(let V of this.rest)if(!this.dyn[V]){let O=this.drive[V];this.child(V,O?ot.axis(...O.ax,O.a0+O.d*t[W.x+O.ch]):void 0);let H=this.hide[V];H!==void 0&&(r[V]=sr(1e-4,1-t[W.x+H]))}return this}armSolve(t,e,i,n,r,o){let{P:a,R:l,S:h}=this,c=this.arm[t],[u,d,f,p,v,m,g,y]=c.i,_=this.core[2],E=t==="R"?W.rh:W.lh,w=t==="R"?W.re:W.le,S=t==="R"?W.rw:W.lw,x=e[t==="R"?W.rr:W.lr],b=e[t==="R"?W.rk:W.lk],D=e[W.g+(t==="R"?0:1)],R=t==="R"?e[W.sl]:0,A=e[t==="R"?W.vr:W.vl],F=this.size,C=Z.unit(ot.rot(i,[e[S],e[S+1],e[S+2]])),I=Z.add(n,ot.rot(i,[e[E],e[E+1],e[E+2]])),N=this.wlen?.[t];if(N&&!o&&(t==="R"?e[W.rk]:e[W.lk])>.5){let fe=.035-e[W.y]-I[1];for(let Xe of N){let xe=fe/Xe;if(Xe>0?C[1]<xe:C[1]>xe){let Ke=ne(xe,-.98,.98),ii=ki(sr(1e-6,1-Ke*Ke))/(ki(C[0]*C[0]+C[2]*C[2])||.001);C=[C[0]*ii,Ke,C[2]*ii]}}}let V=Z.add(a[_],ot.rot(l[_],Z.add(this.off[u],this.off[d]))),O=c.l1+c.l2,H=null;if(o){let fe=o.w;C=Z.unit(Z.lerp(C,o.ax,fe)),H=o.p}let G=t==="R"?r.grabR:r.grabL,j=e[t==="R"?W.gr:W.gl];G&&j>0&&(I=Z.lerp(I,G,j));let rt=Z.sub(I,V),at=Z.len(rt)||1e-6,Dt=Z.mul(rt,1/at),Q=ne(at/O,0,1.25),ct=Z.dot(Dt,ot.rot(l[_],[0,1,0])),wt=Z.add(Z.mad(V,Dt,.05*Q*Q),ot.rot(l[_],[0,.032*Mu(-.35,.8,ct),0]));a[u]=Z.add(a[_],ot.rot(l[_],this.off[u]));let Ft=ot.between(Z.unit(Z.sub(V,a[u])),Z.unit(Z.sub(wt,a[u])));l[u]=ot.mul(Ft,l[_]),a[d]=wt;let _t=Z.unit(ot.rot(ot.slerp(i,l[_],.6),[e[w],e[w+1],e[w+2]])),kt=null,Pe=I;for(let fe=0;fe<(H?3:2);fe++){this.limb(wt,Pe,c.l1,c.l2,_t,d,f,c,!1);let Xe=this.fdir,xe=Z.sub(Xe,Z.mul(C,Z.dot(Xe,C))),Ke=Z.len(xe),ii=Z.sub([0,-1,0],Z.mul(C,-C[1])),Ri=Z.len(ii)||1,B=Mu(.12,.45,Ke);if(xe=Z.unit(Z.add(Z.mul(xe,B/(Ke||1)),Z.mul(ii,(1-B)/Ri))),x){let Ve=ot.axis(C[0],C[1],C[2],x*cn);xe=ot.rot(Ve,xe)}let xi=ot.mul(ot.cols(xe,C,Z.cross(xe,C)),c.hf),Te=ot.axis(Xe[0],Xe[1],Xe[2],b<1?x*cn:0),_e=ot.mul(Te,l[f]);kt=b>=1?xi:b<=0?_e:ot.slerp(_e,xi,b);let mt=ot.rot(kt,Z.mad(c.gripOff,c.T,0));if(H?Pe=Z.lerp(I,Z.sub(H,mt),o.w):b>0&&R&&(Pe=I),!H)break}a[f]=this.mid,a[p]=this.end,l[p]=kt;let Ot=ot.mul(ot.inv(l[f]),kt),oe=c.X,Me=Ot[0]*oe[0]+Ot[1]*oe[1]+Ot[2]*oe[2],Qt=2*j2(Me,Ot[3]);Qt>$r&&(Qt-=2*$r),Qt<-$r&&(Qt+=2*$r),l[f]=ot.mul(l[f],ot.axis(oe[0],oe[1],oe[2],ne(Qt,-2.2,2.2)*.55));let De=c.curl,Fe=D*1.38+.1,Ai=D*1.62+.14;a[v]=Z.add(a[p],ot.rot(kt,this.off[v])),l[v]=ot.mul(kt,ot.axis(De[0],De[1],De[2],Fe)),a[m]=Z.add(a[v],ot.rot(l[v],this.off[m])),l[m]=ot.mul(l[v],ot.axis(De[0],De[1],De[2],Ai)),a[g]=Z.add(a[p],ot.rot(kt,this.off[g])),l[g]=ot.mul(kt,ot.mul(ot.axis(c.X[0],c.X[1],c.X[2],c.z*-D*.95),ot.axis(c.Y[0],c.Y[1],c.Y[2],c.z*D*-.55))),a[y]=Z.add(a[p],ot.rot(kt,Z.mad(this.off[y],c.T,-R))),l[y]=kt,h[y]=sr(1e-4,A)}limb(t,e,i,n,r,o,a,l){let{R:h}=this,c=Z.sub(e,t),u=Z.len(c)||1e-6,d=Z.mul(c,1/u),f=i+n,p=f*.94;u>p&&(u=p+(f*.998-p)*(1-Math.exp(-(u-p)/(f*.998-p)))),u=sr(u,d0(i-n)+.02);let v=Z.cross(d,r);Z.len(v)<.001&&(v=Z.cross(d,[.01,0,1])),v=Z.unit(v);let m=ne((i*i+u*u-n*n)/(2*i*u),-1,1),g=ki(1-m*m),y=Z.cross(v,d),_=Z.add(Z.mad(t,d,i*m),Z.mul(y,i*g)),E=Z.mad(t,d,u),w=Z.unit(Z.sub(_,t)),S=Z.unit(Z.sub(E,_));return h[o]=ot.mul(rr(w,v),l.f1),h[a]=ot.mul(rr(S,v),l.f2),this.mid=_,this.end=E,this.fdir=S,u}legSolve(t,e,i,n){let{P:r,R:o}=this,a=this.leg[t],[l,h,c,u]=a.i,d=this.core[0],f=t==="R"?W.rf:W.lf;r[l]=Z.add(r[d],ot.rot(o[d],this.off[l]));let p=e[f],v=e[f+1],m=e[f+2],g=e[f+3],y=e[f+4],_=a.l1+a.l2,E,w,S=C=>{let I=ot.axis(0,1,0,m*cn),N=ot.mul(I,ot.axis(0,0,1,-C*cn)),V=C>0?[a.toe[0]*.9,0,0]:[-.05,0,0],O=[0,a.ankle,0];return[N,Z.add(Z.add([p,g,v],ot.rot(I,V)),ot.rot(N,Z.sub(O,V)))]};if([w,E]=S(y),n<1&&g<.02)for(let C=0;C<7&&Z.dist(r[l],E)>_*.985&&y<62;C++)y=sr(y,0)+9,[w,E]=S(y);if(n>0){let C=ot.mul(o[d],ot.body(m-e[W.turn],y,0)),I=Z.add(r[d],ot.rot(o[d],[p,g-this.hipY,v]));E=Z.lerp(E,I,n),w=ot.slerp(w,C,n)}let x=e[t==="R"?W.kr:W.kl],b=ot.rot(w,[1,0,0]),D=ot.rot(o[d],[1,0,0]),R=ot.rot(n>.5?o[d]:i,[0,0,a.z]),A=Z.unit(Z.add(Z.add(Z.mul([b[0],b[1]*.2+.05,b[2]],.75),Z.mul(D,.45)),Z.mul(R,.16+x)));this.limb(r[l],E,a.l1,a.l2,A,l,h,a),r[h]=this.mid,r[c]=this.end,o[c]=w,r[u]=Z.add(r[c],ot.rot(w,a.toe));let F=ne(y,0,65)*(n>0?.15:.9);o[u]=ot.mul(w,ot.axis(0,0,1,F*cn))}point(t,e=[0,0,0]){let i=this.ix[t];return Z.add(this.P[i],ot.rot(this.R[i],e))}};var p0=class{constructor(t,e){this.rig=t,this.t=0,this.first=!0,this.ch=e.map(o=>{let a=o.b.length,l=o.b.map(c=>t.bind[c]),h=l.map((c,u)=>u?Z.dist(c,l[u-1]):0);for(let c=1;c<a;c++)t.dyn[o.b[c]]=1;return t.dyn[o.b[0]]=1,{...o,n:a,rest:l,len:h,x:l.map(c=>c.slice()),o:l.map(c=>c.slice()),par:t.parent[o.b[0]],tgt:l.map(c=>c.slice()),dir:l.map((c,u)=>u<a-1?Z.unit(Z.sub(l[u+1],c)):null),dead:!1}});for(let o of this.ch)if(o.link!=null){let a=this.ch[o.link];o.side=o.rest.map((l,h)=>a.rest[h]?Z.dist(l,a.rest[h]):0)}let i=t.ix,n=(o,a,l,h=0)=>({a:i[o],b:i[a],r:l,e:h}),r=t.legR??1;this.caps=[n("hips","chest",.125),n("thighR","shinR",.112*r),n("thighL","shinL",.112*r),n("shinR","footR",.082*r),n("shinL","footL",.082*r),n("armR","foreR",.07),n("armL","foreL",.07)],this.headR=(t.headR??.27)+.01,this.headOff=t.headOff??[.012,.225,0]}reset(){this.first=!0}step(t,e,i,n,r,o=1,a=0){let{rig:l,ch:h}=this,{P:c,R:u}=l,d=l.size;this.t+=o/60;let f=ot.axis(0,1,0,n),p=[t/d,e/d,i/d],v=b=>Z.add(ot.rot(f,b),p),m=b=>ot.rot(f,b),g=this.caps.map(b=>({a:v(c[b.a]),b:v(c[b.b]),r:b.r})),y=l.ix,_=v(Z.add(c[y.head],ot.rot(u[y.head],this.headOff))),E=this.first?40:2,w=1/60/2;for(let b of h){let D=c[b.par],R=u[b.par],A=l.bind[b.par];for(let F=0;F<b.n;F++)b.tgt[F]=v(Z.add(D,ot.rot(R,Z.sub(b.rest[F],A))));if(this.first)for(let F=0;F<b.n;F++)b.x[F]=b.tgt[F].slice(),b.o[F]=b.tgt[F].slice()}if(!this.first)for(let b of h){let D=Z.sub(b.tgt[0],b.x[0]);if(Z.len(D)>.55)for(let R=0;R<b.n;R++)b.x[R]=Z.add(b.x[R],D),b.o[R]=Z.add(b.o[R],D)}for(let b=0;b<E;b++){let D=(b+1)/E,R=.6+.5*Math.sin(this.t*1.7+b*.02)+.35*Math.sin(this.t*4.3);for(let A=0;A<h.length;A++){let F=h[A],C=F.x,I=F.o,N=1-F.damp,V=this.first?F.tgt[0]:Z.lerp(C[0],F.tgt[0],1/(E-b));I[0]=C[0],C[0]=V;for(let O=1;O<F.n;O++){let H=C[O],G=I[O],j=F.wind*R,rt=Math.sin(this.t*7.1+A*1.3+O*.9)*.35+Math.sin(this.t*11.7+A*2.1-O)*.2,at=ne((H[0]-G[0])*N,-.12,.12),Dt=ne((H[1]-G[1])*N,-.12,.12),Q=ne((H[2]-G[2])*N,-.12,.12),ct=[H[0]+at+r[0]*j*w*w*(1+rt),H[1]+Dt+(-9.8*F.grav+r[1]*j)*w*w,H[2]+Q+(r[2]*j+r[0]*rt*j*.4)*w*w],wt=F.stiff*(1-.6*(O-1)/F.n)*.25,Ft=F.tgt[O];ct[0]+=(Ft[0]-ct[0])*wt,ct[1]+=(Ft[1]-ct[1])*wt,ct[2]+=(Ft[2]-ct[2])*wt,I[O]=H,C[O]=ct}for(let O=0;O<2;O++){for(let H=1;H<F.n;H++){let G=C[H-1],j=C[H],rt=Z.sub(j,G),at=Z.len(rt)||1e-6,Q=(F.len[H]-at)/at;if(H===1)j[0]+=rt[0]*Q,j[1]+=rt[1]*Q,j[2]+=rt[2]*Q;else{let ct=Q*.5;j[0]+=rt[0]*ct*1.5,j[1]+=rt[1]*ct*1.5,j[2]+=rt[2]*ct*1.5,G[0]-=rt[0]*ct*.5,G[1]-=rt[1]*ct*.5,G[2]-=rt[2]*ct*.5}}if(F.link!=null){let H=h[F.link];for(let G=1;G<F.n;G++){let j=H.x[G],rt=C[G];if(!j)continue;let at=Z.sub(rt,j),Dt=Z.len(at)||1e-6,Q=F.side[G];if(Dt>Q*1.04||Dt<Q*.55){let ct=((Dt>Q?Q*1.04:Q*.55)-Dt)/Dt*.5;rt[0]+=at[0]*ct,rt[1]+=at[1]*ct,rt[2]+=at[2]*ct,j[0]-=at[0]*ct,j[1]-=at[1]*ct,j[2]-=at[2]*ct}}}}for(let O=1;O<F.n;O++){let H=C[O];if(H[1]<a/d+F.rad){H[1]=a/d+F.rad;let at=I[O];at[0]+=(H[0]-at[0])*.4,at[2]+=(H[2]-at[2])*.4}if(F.nohit)continue;for(let at of g){let Dt=Z.sub(at.b,at.a),Q=ne(Z.dot(Z.sub(H,at.a),Dt)/(Z.dot(Dt,Dt)||1),0,1),ct=[H[0]-at.a[0]-Dt[0]*Q,H[1]-at.a[1]-Dt[1]*Q,H[2]-at.a[2]-Dt[2]*Q],wt=Z.len(ct),Ft=at.r+F.rad;if(wt<Ft&&wt>1e-6){let _t=(Ft-wt)/wt;H[0]+=ct[0]*_t,H[1]+=ct[1]*_t,H[2]+=ct[2]*_t;let kt=I[O];kt[0]+=(H[0]-kt[0])*.12,kt[2]+=(H[2]-kt[2])*.12}}let G=Z.sub(H,_),j=Z.len(G),rt=this.headR+F.rad;if(j<rt&&j>1e-6){let at=(rt-j)/j;H[0]+=G[0]*at,H[1]+=G[1]*at,H[2]+=G[2]*at}}}}this.first=!1;let S=ot.inv(f),x=b=>ot.rot(S,Z.sub(b,p));for(let b of h){let R=u[b.par];for(let A=0;A<b.n;A++){let F=b.b[A];if(c[F]=x(b.x[A]),A<b.n-1){let C=Z.unit(ot.rot(S,Z.sub(b.x[A+1],b.x[A]))),I=ot.rot(R,b.dir[A]);R=ot.mul(ot.between(I,C),R)}u[F]=R}}}};var Vi=`
precision highp float; precision highp int; precision highp sampler2DShadow;
#define PI 3.14159265
float sat(float x){return clamp(x,0.,1.);} vec3 sat3(vec3 x){return clamp(x,0.,1.);}
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
`,Wi=`
uniform vec3 uKeyDir,uKeyCol,uSky,uGround,uSide,uRimDir,uRimCol,uRim2Dir,uRim2Col,uFogCol,uEye;
uniform vec4 uPL[3]; uniform vec3 uPC[3]; uniform vec4 uFog; uniform float uTime,uFlash,uExpo; uniform vec3 uFlashCol,uFlashDir;
uniform sampler2D uEnv; uniform float uEnvK,uCov;
uniform mediump sampler2DShadow uShadow; uniform mat4 uShadowMat; uniform float uShadowOn,uShadowTex;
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
`,bs=`
precision highp float; precision highp int; precision highp sampler2D;
in vec3 position; in vec3 normal; in vec4 tangent; in vec2 uv; in vec4 aB; in vec4 aW;
uniform mat4 modelMatrix,viewMatrix,projectionMatrix; uniform sampler2D uBones; uniform vec3 uLo; uniform float uExt,uMir,uGrow,uRefY;
out vec3 vP,vN,vT,vB,vL; out vec2 vUv;
void main(){
  ivec4 b=ivec4(aB+.5)*3; vec4 r0=vec4(0.),r1=vec4(0.),r2=vec4(0.);
  for(int i=0;i<4;i++){ float w=aW[i]; if(w<=0.) continue; int k=b[i];
    r0+=texelFetch(uBones,ivec2(k,0),0)*w; r1+=texelFetch(uBones,ivec2(k+1,0),0)*w; r2+=texelFetch(uBones,ivec2(k+2,0),0)*w; }
  vec4 p=vec4(uLo+position*uExt,1.); vec3 n=normal; p.xyz+=n*uGrow; vec3 q=vec3(dot(r0,p),dot(r1,p),dot(r2,p));
  n=vec3(dot(r0.xyz,n),dot(r1.xyz,n),dot(r2.xyz,n)); vec3 t=vec3(dot(r0.xyz,tangent.xyz),dot(r1.xyz,tangent.xyz),dot(r2.xyz,tangent.xyz));
  vec4 w=modelMatrix*vec4(q,1.); vP=w.xyz; vL=p.xyz; mat3 m=mat3(modelMatrix);
  vN=m*n; vT=m*t; vB=cross(vN,vT)*(tangent.w>0.?1.:-1.)*uMir; vUv=uv;
  w.y*=uRefY; gl_Position=projectionMatrix*viewMatrix*w;
}`,m0="precision mediump float; out vec4 o; void main(){o=vec4(1.);}",Zr=Vi+Wi+`
in vec3 vP,vN,vT,vB,vL; in vec2 vUv; out vec4 outC;
uniform sampler2D uA,uN,uM; uniform float uWet,uHit,uFury,uDark,uFade,uAlt,uInk; uniform vec3 uHitCol,uTint; uniform float uDirt;
void main(){
  if(uFade<1.){ float h=hash(floor(gl_FragCoord.xy)); if(h>uFade) discard; }
  vec3 alb=texture(uA,vUv).rgb; vec3 nt=texture(uN,vUv).xyz; vec3 mm=texture(uM,vUv).rgb;
  float ao=mm.r, metal=mm.g, kd=mm.b, rough=nt.z; float glow=kd>.5?sat((kd-.56)/.44):0.; float skin=kd<.5?sat(kd/.44):0.;
  if(uAlt>0.){ // second colours: turn the strong hues, leave skin and greys
    float mx=max(alb.r,max(alb.g,alb.b)),mn=min(alb.r,min(alb.g,alb.b)); float s=(mx-mn)/(mx+1e-3)*(1.-smoothstep(.75,.95,skin));
    vec3 k=vec3(.57735); float ca=cos(uAlt),sa=sin(uAlt); vec3 r=alb*ca+cross(k,alb)*sa+k*dot(k,alb)*(1.-ca); alb=mix(alb,max(r,0.),smoothstep(.15,.5,s)); alb*=uTint; }
  vec2 nn=nt.xy*2.-1.; vec3 n0=normalize(vN); vec3 N=normalize(normalize(vT)*nn.x+normalize(vB)*nn.y+n0*sqrt(max(.05,1.-dot(nn,nn))));
  if(!gl_FrontFacing){N=-N;n0=-n0;}
  vec3 V=normalize(uEye-vP); float nv=sat(dot(N,V))+.001;
  // rain: darker cloth, a skin of water on whatever faces up, beads running down
  float wet=uWet*(.55+.45*sat(n0.y+.35));
  if(uWet>0.){ float run=vnoise(vec2(atan(vL.z,vL.x)*26.,vL.y*7.+uTime*1.7))*vnoise(vec2(vL.z*60.,vL.y*22.+uTime*2.6)); wet*=.72+.5*smoothstep(.25,.6,run); alb*=mix(1.,.66,wet*(1.-metal)*(1.-skin*.7)); rough=mix(rough,.24,wet*.72); N=normalize(mix(N,n0,wet*.25)); }
  alb*=mix(1.,.62,uDark);
  vec3 F0=mix(vec3(.04),alb,metal); vec3 dif=alb*(1.-metal); float a=max(.045,rough*rough);
  float sh=shadowAt(vP,n0); vec3 L=uKeyDir; float nl=dot(N,L); float cloth=smoothstep(.15,.35,skin)*(1.-smoothstep(.6,.9,skin)); float sk=smoothstep(.7,.95,skin);
  float w=mix(.12,.34,sk); float dl=sat((nl+w)/((1.+w)*(1.+w))); vec3 shc=mix(vec3(sh),vec3(mix(.16,1.,sh),mix(.04,1.,sh),mix(.02,1.,sh)),sk*.5);
  vec3 H=normalize(L+V); float nh=sat(dot(N,H)),vh=sat(dot(V,H)); vec3 F=F0+(1.-F0)*pow(1.-vh,5.);
  vec3 c=dif*uKeyCol*dl*shc; c+=min(ggx(nh,a)*vis(sat(nl),nv,a),24.)*F*uKeyCol*sat(nl)*sh;
  if(sk>.0) c+=dif*uKeyCol*vec3(.13,.03,.012)*sk*exp(-pow(nl*3.2,2.))*mix(.4,1.,sh);
  vec3 amb=ambient(N); c+=dif*amb*ao*1.0; vec3 Rf=reflect(-V,N); vec3 env=envTex(Rf,rough);
  float fr=pow(1.-nv,5.); vec3 Fe=F0+(max(vec3(1.-rough),F0)-F0)*fr; float so=sat(ao*1.4-.2+nv*.2); c+=env*Fe*so;
  c+=cloth*alb*(amb+uKeyCol*.12*sh)*pow(1.-nv,2.5)*1.2*ao; // soft light in the nap of cloth
  // two rims: cut the shape out of the dark
  float rf=pow(1.-nv,mix(3.2,2.2,cloth)); vec3 rim=uRimCol*sat(dot(N,uRimDir)*.75+.25)+uRim2Col*sat(dot(N,uRim2Dir)*.75+.25);
  c+=rim*rf*(.35+.65*ao)*(alb*.75+.22+metal*alb*1.2)*(1.+wet*.8);
  for(int i=0;i<3;i++){ vec3 d=uPL[i].xyz-vP; float q=dot(d,d); if(uPL[i].w<=0.) continue; float at=sat(1.-q/(uPL[i].w*uPL[i].w)); at*=at/(q*.7+.35); vec3 l=normalize(d); float k=sat(dot(N,l)*.8+.2); vec3 h=normalize(l+V); c+=uPC[i]*at*(dif*k+F0*ggx(sat(dot(N,h)),max(a,.03))*.25*sat(dot(N,l))); }
  c+=uFlash*uFlashCol*(dif*(sat(dot(N,uFlashDir))*1.2+.12)+F0*pow(sat(dot(N,normalize(uFlashDir+V))),40.)*3.);
  c+=alb*glow*3.2;
  float edge=pow(1.-nv,2.);
  if(uFury>0.){ float fl=vnoise(vec2(atan(vL.z,vL.x)*4.,vL.y*5.-uTime*3.2))*.6+vnoise(vec2(vL.x*14.,vL.y*13.-uTime*6.))*.4; c+=vec3(1.,.42,.10)*uFury*(edge*1.5*smoothstep(.25,.8,fl)); }
  c=mix(c,uHitCol*(.10+dot(c,vec3(.4))+1.9*edge),uHit);
  if(uInk>0.){ float fl=vnoise(vP.xy*9.+vec2(0.,-uTime*2.)); c=mix(c,vec3(.006,.007,.012)+vec3(.10,.13,.22)*pow(edge,1.6)*(.6+fl),uInk); }
  float d=length(uEye-vP); c=fogged(c,vP,d*.55);
  outC=finish(c,sat(glow*.8+uHit*.25)+uFury*edge*.12);
}`;async function Jr(s){let t=new DecompressionStream("deflate");return new Response(new Blob([s]).stream().pipeThrough(t)).arrayBuffer()}var eg={uint16:Uint16Array,int8:Int8Array,uint8:Uint8Array,uint32:Uint32Array,float32:Float32Array};function jr(s){let t=new DataView(s).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,t))),i=4+t,n={};for(let[r,o,a,l,h]of e.arr)n[r]={a:new eg[o](s,i+a,l),w:h};return{head:e,A:n}}async function wi(s,t,e=4096,i=Oi){let n=await(await fetch(s)).blob(),r=await createImageBitmap(n,{premultiplyAlpha:"none",colorSpaceConversion:"none"});if(r.width>e){let a=e/r.width,l=await createImageBitmap(r,{resizeWidth:e,resizeHeight:Math.round(r.height*a),resizeQuality:"medium",premultiplyAlpha:"none"});r.close(),r=l}let o=new mi(r);return o.flipY=!1,o.colorSpace=t?ri:an,o.anisotropy=4,o.generateMipmaps=!0,o.minFilter=rn,o.wrapS=o.wrapT=i,o.needsUpdate=!0,o.onUpdate=()=>{r.close?.(),o.onUpdate=null},o}var ws=new Map;function Si(s,t=2048,e){let i=s+t;return ws.has(i)||ws.set(i,(async()=>{let n=`${Si.base}assets/f/${s}/`,r=Si.v,o=0,a=v=>(o++,e?.(o/4),v),[l,h,c,u]=await Promise.all([fetch(n+"mesh.bin"+r).then(v=>{if(!v.ok)throw new Error("no "+s);return v.arrayBuffer()}).then(Jr).then(jr).then(a),wi(n+"a.webp"+r,!0,t).then(a),wi(n+"n.webp"+r,!1,t).then(a),wi(n+"m.webp"+r,!1,t/2).then(a)]),d=new Le,{A:f,head:p}=l;return d.setAttribute("position",new jt(f.pos.a,3,!0)),d.setAttribute("normal",new jt(f.nor.a,3,!0)),d.setAttribute("tangent",new jt(f.tan.a,4,!0)),d.setAttribute("uv",new jt(f.uv.a,2,!0)),d.setAttribute("aB",new jt(f.b.a,4,!1)),d.setAttribute("aW",new jt(f.w.a,4,!0)),d.setIndex(new jt(f.i.a,1)),d.boundingSphere=new Ci(new q(0,1,0),3),{head:p,g:d,a:h,n:c,m:u,tris:p.t}})().catch(n=>{throw ws.delete(i),n})),ws.get(i)}Si.base="";Si.v="";function Au(s){for(let[t,e]of ws)t.startsWith(s)&&(ws.delete(t),e.then(i=>{i.g.dispose(),i.a.dispose(),i.n.dispose(),i.m.dispose()}))}var Ru=()=>[...ws.keys()],or=class{constructor(t,e,i={}){this.data=t;let n=i.size??1;this.size=n;let r=t.head.meta.S;this.rig=new f0(t.head,n),this.rig.headR=r.headR,this.rig.headOff=[.012,r.headUp,0],this.cloth=new p0(this.rig,t.head.chains);let o=this.rig.n;this.buf=new Float32Array(o*3*4),this.tex=new Hi(this.buf,o*3,1,ai,gi),this.tex.needsUpdate=!0,this.u={uBones:{value:this.tex},uLo:{value:new q(...t.head.lo)},uExt:{value:t.head.ext},uMir:{value:1},uGrow:{value:0},uA:{value:t.a},uN:{value:t.n},uM:{value:t.m},uWet:{value:0},uHit:{value:0},uHitCol:{value:new Wt(1,.96,.88)},uFury:{value:0},uDark:{value:0},uFade:{value:1},uAlt:{value:i.alt??0},uTint:{value:new Wt(1,1,1)},uInk:{value:0},uDirt:{value:0}},this.mat=new we({glslVersion:Ae,vertexShader:bs,fragmentShader:Zr,uniforms:{...e,...this.u}}),this.rmat=new we({glslVersion:Ae,vertexShader:bs,fragmentShader:Zr,uniforms:this.mat.uniforms,side:oi}),this.mesh=new ge(t.g,this.mat),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.name=t.head.name,this.dmat=new we({glslVersion:Ae,vertexShader:bs,fragmentShader:m0,uniforms:{...this.u,uRefY:{value:1}},side:Se,colorWrite:!1}),this.x=0,this.y=0,this.z=0,this.yaw=0,this.side=1,this.wind=[.6,0,.1]}place(t,e,i,n,r){r!==this.side&&this.cloth.reset(),this.x=t,this.y=e,this.z=i,this.yaw=n,this.side=r;let o=this.size,a=Math.cos(n),l=Math.sin(n);this.mesh.matrix.set(a*o*r,0,l*o*r,t,0,o,0,e,-l*o,0,a*o,i,0,0,0,1),this.mesh.matrixWorldNeedsUpdate=!0,this.u.uMir.value=r}update(t,e=1,i={},n=0){let{rig:r}=this;r.solve(t,i),i.after&&i.after(r),(e>0||this.cloth.first)&&this.cloth.step(this.x*this.side,this.y,this.z,this.yaw,[this.wind[0]*this.side,this.wind[1],this.wind[2]],e,n),this.upload()}upload(){let{rig:t,buf:e}=this,{P:i,R:n,S:r,bind:o,n:a}=t,l=t.blink??1,h=t.ix.eyeR,c=t.ix.eyeL;for(let u=0;u<a;u++){let[d,f,p,v]=n[u],m=r[u],g=u===h||u===c?Math.max(.07,l):1,y=g<1?1+(1-g)*.35:1,_=o[u],E=i[u],w=u*12,S=(1-2*(f*f+p*p))*m,x=2*(d*f-v*p)*m*g,b=2*(d*p+v*f)*m*y,D=2*(d*f+v*p)*m,R=(1-2*(d*d+p*p))*m*g,A=2*(f*p-v*d)*m*y,F=2*(d*p-v*f)*m,C=2*(f*p+v*d)*m*g,I=(1-2*(d*d+f*f))*m*y;e[w]=S,e[w+1]=x,e[w+2]=b,e[w+3]=E[0]-S*_[0]-x*_[1]-b*_[2],e[w+4]=D,e[w+5]=R,e[w+6]=A,e[w+7]=E[1]-D*_[0]-R*_[1]-A*_[2],e[w+8]=F,e[w+9]=C,e[w+10]=I,e[w+11]=E[2]-F*_[0]-C*_[1]-I*_[2]}this.tex.needsUpdate=!0}world(t,e){let i=this.rig.point(t,e);return this.toWorld(i)}toWorld(t){let e=Math.cos(this.yaw),i=Math.sin(this.yaw),n=this.size;return[(e*t[0]+i*t[2])*n*this.side+this.x,t[1]*n+this.y,(-i*t[0]+e*t[2])*n+this.z]}toLocal(t){let e=Math.cos(this.yaw),i=Math.sin(this.yaw),n=this.size,r=(t[0]-this.x)*this.side/n,o=(t[2]-this.z)/n;return[e*r-i*o,(t[1]-this.y)/n,i*r+e*o]}dispose(){this.mat.dispose(),this.rmat.dispose(),this.dmat.dispose(),this.tex.dispose()}};var Zt=(s,t,e)=>({t:s,e:t,o:e??{}}),ig={calm:[1,0,0],fierce:[1,1,0],shout:[1,1,1],strain:[.75,1,.55],hurt:[.3,-.8,.85],shut:[.06,-.6,0],pain:[.06,-1,1],wide:[1.18,-.7,.6],smile:[.85,-.25,0],sly:[.6,.6,0],focus:[.72,.7,0]},sl={lin:s=>s,io:s=>s*s*(3-2*s),io5:s=>s*s*s*(s*(s*6-15)+10),in2:s=>s*s,in3:s=>s*s*s,in4:s=>s**4,out2:s=>1-(1-s)**2,out3:s=>1-(1-s)**3,out4:s=>1-(1-s)**4,snap:s=>1-Math.pow(1-s,5),hold:s=>s>=1?1:0,back:s=>{let e=s-1;return 1+(1.4+1)*e*e*e+1.4*e*e},wind:s=>(1.1+1)*s*s*s-1.1*s*s};function to(s,t){for(let e in t){let i=t[e];switch(e){case"f":{let n=typeof i=="string"?ig[i]:i;s[W.eye]=n[0],s[W.brow]=n[1],s[W.mouth]=n[2];break}case"rf":case"lf":{let n=W[e];s[n]=i[0],s[n+1]=i[1],s[n+2]=i[2]??s[n+2],s[n+3]=i[3]??0,s[n+4]=i[4]??0;break}case"x":for(let n in i)s[W.x+ +n]=i[n];break;case"two":s[W.two]=i[0],i.length>1&&(s[W.two+1]=i[1]);break;case"two2":s[W.two2]=i[0],i.length>1&&(s[W.two2+1]=i[1]);break;default:{let n=W[e];if(n===void 0)throw new Error("no such pose part: "+e);if(typeof i=="number")s[n]=i;else for(let r=0;r<i.length;r++)i[r]!=null&&(s[n+r]=i[r])}}}return s}var Mi=(s,...t)=>{let e=Float64Array.from(s??Eu());for(let i of t)to(e,i);return e};function ng(s,t,e=0){let i=Float64Array.from(s);return i[W.rf]+=t,i[W.lf]+=t,i[W.rf+1]+=e,i[W.lf+1]+=e,i[W.r]+=t,i[W.r+1]+=e,i}var Lu=[W.rf,W.lf];function eo(s,t,e){let i=[],n=Float64Array.from(e??t);for(let a of s){let l=Float64Array.from(n),h=a.o;if(h.S){let c=h.r?h.r[0]:l[W.r],u=h.r?h.r[1]??0:l[W.r+1],d=l[W.turn];l=ng(t,c,u),l[W.turn]=Math.round(d/360)*360;for(let f of[W.rf+2,W.lf+2])l[f]+=Math.round((n[f]-l[f])/360)*360;l[W.b+2]=Math.round(n[W.b+2]/360)*360+t[W.b+2],l[W.b+1]=Math.round(n[W.b+1]/360)*360+t[W.b+1],h={...h},delete h.S,delete h.r}to(l,h),i.push({t:a.t,e:a.e??"c",p:l}),n=l}i[0].t>0&&i.unshift({t:0,e:"c",p:Float64Array.from(e??t)});let r=i.length,o=i[r-1].t;for(let a=0;a<r;a++){let l=new Float64Array(ti),h=i[a-1],c=i[a],u=i[a+1];if(h&&u&&c.t>h.t&&u.t>c.t)for(let d=0;d<ti;d++){let f=(c.p[d]-h.p[d])/(c.t-h.t),p=(u.p[d]-c.p[d])/(u.t-c.t);l[d]=f*p<=0?0:3*(c.t-h.t+(u.t-c.t))/((2*(u.t-c.t)+(c.t-h.t))/f+(u.t-c.t+2*(c.t-h.t))/p)}c.v=l}for(let a=0;a<r-1;a++){let l=i[a],h=i[a+1];l.step=Lu.map(c=>{let u=Math.hypot(h.p[c]-l.p[c],h.p[c+1]-l.p[c+1]),d=Math.abs(h.p[c+2]-l.p[c+2]);return l.p[c+3]<.01&&h.p[c+3]<.01&&l.p[W.air]<.5&&h.p[W.air]<.5&&!(h.p[W.x+5]>0)?u>.035?Math.min(.11,.03+u*.22):d>30?.012:0:0})}return{ks:i,len:o,loop:!1}}var sg=[[W.rh,1],[W.lh,-1]],rg=[W.rw,W.lw];function g0(s,t,e){let{ks:i}=s;e=e??new Float64Array(ti),s.loop&&(t=(t%s.len+s.len)%s.len);let n=0;for(;n<i.length-2&&t>=i[n+1].t;)n++;let r=i[n],o=i[n+1];if((!o||t<=r.t)&&(e.set(r.p),t<=r.t||!o))return e;if(t>=o.t)return e.set(o.p),e;let a=o.t-r.t,l=(t-r.t)/a,h=r.p,c=o.p,u=sl[o.e];if(u){let d=u(l);for(let f=0;f<ti;f++)e[f]=h[f]+(c[f]-h[f])*d;Cu(e,h,c,d)}else{let d=l*l,f=d*l,p=2*f-3*d+1,v=f-2*d+l,m=-2*f+3*d,g=f-d;for(let y=0;y<ti;y++)e[y]=p*h[y]+v*a*r.v[y]+m*c[y]+g*a*o.v[y];Cu(e,h,c,m)}for(let d=0;d<2;d++){let f=Lu[d],p=r.step?.[d]??0;if(p>0){let v=sl.io(ne(l*1.12-.06,0,1));for(let m=0;m<3;m++)e[f+m]=h[f+m]+(c[f+m]-h[f+m])*v;e[f+3]=p*Math.sin(Math.PI*ne(l*1.12-.06,0,1)),e[f+4]=h[f+4]+(c[f+4]-h[f+4])*v+26*Math.sin(Math.PI*2*l)*(l<.5?1:.55)}else if(h[f+3]<.01&&c[f+3]<.01&&h[W.air]<.5&&c[W.air]<.5){let v=sl.io(l);for(let m=0;m<3;m++)e[f+m]=h[f+m]+(c[f+m]-h[f+m])*v;e[f+3]=0}}return e}function Cu(s,t,e,i){for(let[n,r]of sg){let l=.19*r,h=t[n]-0,c=t[n+1]-0,u=t[n+2]-l,d=e[n]-0,f=e[n+1]-0,p=e[n+2]-l,v=Math.hypot(h,c,u),m=Math.hypot(d,f,p),g=(h*d+c*f+u*p)/(v*m+1e-9);if(g<.95&&g>-.97&&v>.05&&m>.05){let y=Math.acos(ne(g,-1,1)),_=Math.sin(y),E=ne(i,-.25,1.25),w=Math.sin((1-E)*y)/_/v,S=Math.sin(E*y)/_/m,x=v+(m-v)*E,b=Math.min(1,(.95-g)*4);s[n]+=(0+(h*w+d*S)*x-s[n])*b,s[n+1]+=(0+(c*w+f*S)*x-s[n+1])*b,s[n+2]+=(l+(u*w+p*S)*x-s[n+2])*b}}for(let n of rg){let r=Math.hypot(t[n],t[n+1],t[n+2])||1,o=Math.hypot(e[n],e[n+1],e[n+2])||1,a=ne((t[n]*e[n]+t[n+1]*e[n+1]+t[n+2]*e[n+2])/(r*o),-1,1);if(a>.9995)continue;let l=Math.acos(a);l>3.05&&(l=3.05);let h=Math.sin(l),c=Math.sin((1-i)*l)/h/r,u=Math.sin(i*l)/h/o;for(let d=0;d<3;d++)s[n+d]=t[n+d]*c+e[n+d]*u}}var Qr=class{constructor(){this.off=new Float64Array(ti),this.vel=new Float64Array(ti),this.k=0,this.last=null,this.prev=null,this.t=0,this.len=0}start(t,e){if(!this.last)return;let{off:i,last:n,prev:r}=this;for(let o=0;o<ti;o++){let a=n[o]-t[o];i[o]=a,this.vel[o]=r?ne(n[o]-r[o],-.5,.5):0}for(let o of Tu)i[o]=(i[o]%360+540)%360-180,this.vel[o]=r?ne(((n[o]-r[o])%360+540)%360-180,-14,14):0;i[W.r]=i[W.r+1]=0,this.t=0,this.len=e}run(t,e=1){if(this.t<this.len){let i=this.len,n=this.t/i,r=1-n*n*n*(n*(n*6-15)+10),o=this.t*(1-n)*(1-n)*(1-n);for(let a=0;a<ti;a++)t[a]+=this.off[a]*r+this.vel[a]*o*.6;this.t+=e}return this.last?(this.prev=this.prev??new Float64Array(ti),this.prev.set(this.last)):(this.last=new Float64Array(ti),this.prev=null),this.last.set(t),t}};var{abs:He,min:no,max:jn}=Math,ve={LOG:1,TRAP:2,NET:3,WALL:4,DOG:5,INK:6,HOOK:7,WAVE:8};function Jn(s,t,e,i,n,r=0,o=0){let a=s.S,l=a.e.find(h=>!h.k);if(t===ve.TRAP){let h=a.e.filter(c=>c.k===t&&c.o===e&&c.on<2);h.length>=3&&(l=h.reduce((c,u)=>c.t>u.t?c:u))}return l||(l=a.e[ol-1]),l.k=t,l.o=e,l.x=i,l.z=n,l.y=o,l.vx=r,l.vy=l.vz=0,l.t=0,l.a=l.b=0,l.on=1,s.emit("spawn",{ent:t,who:e,x:i,z:n}),l}function Iu(s,t,e,i){t.cd=i.cdMax,t.e0=0,t.e1=0,t.e2=0,s.emit("skill",{who:s.ix(t),sk:i.moves[t.mv].sk})}function Pu(s,t,e,i,n,r){let o=s.ix(t),a=s.half;switch(n.sk){case"vanish":if(r===9&&(t.hid=36,s.emit("vanish",{who:o,x:t.x,z:t.z}),t.e2=s.back(t)?1:0),t.hid>0&&(t.hid--,t.inv=jn(t.inv,1),r===20&&s.back(t)&&(t.e2=1),t.hid===0)){let l=t.e2?-t.side*.98:t.side*.98,h=e.x+l;He(h)>a-.05&&(h=e.x-l),t.x=h,t.z=e.z*.5,t.side=e.x<t.x?-1:1,t.fx=t.side,t.fz=0,s.emit("appear",{who:o,x:t.x,z:t.z})}break;case"wall":if(r===24){let l=e.x<t.x?-1:1,h=e.x+l*1.15,c=a-.1;h=jn(-c,no(c,h));for(let u of s.S.e)u.k===ve.WALL&&u.o===o&&(u.k=0);He(h-e.x)>.42&&Jn(s,ve.WALL,o,h,e.z)}break;case"trap":r===20&&Jn(s,ve.TRAP,o,jn(-a+.3,no(a-.3,t.x+t.side*.72)),t.z);break;case"net":r===18&&Jn(s,ve.NET,o,t.x+t.side*.5,t.z,t.side*.115,1);break;case"hook":if(r===15){let l=Jn(s,ve.HOOK,o,t.x+t.side*.7,t.z,t.side*.19,1);t.e2=1,l.b=0}break;case"dog":r===13&&Jn(s,ve.DOG,o,t.x+t.side*.35,t.z+.1,t.side*.078,0);break;case"ink":if(r===9&&Jn(s,ve.INK,o,jn(-a+.8,no(a-.8,t.x+t.side*1.25)),t.z),r>=12&&r<=38&&(t.hid=1,t.inv=jn(t.inv,1),t.x+=t.side*.098),r===39){t.hid=0,t.face0=0;let l=e.x<t.x?-1:1;He(e.x-t.x)<.8&&(t.x=e.x-l*.8),t.side=l,t.fx=l,t.fz=0,He(t.x)>a&&(t.x=t.x>0?a:-a),s.emit("appear",{who:o,x:t.x,z:t.z,ink:1})}break;case"wave":r===27&&Jn(s,ve.WAVE,o,t.x+t.side*.5,t.z,t.side*.088,0);break}}function Du(s,t,e,i,n,r){if(t.t<i.ctr[0]||t.t>i.ctr[1])return!1;let o=s.ix(t),a=t.x,l=t.z;Jn(s,ve.LOG,o,a,l);let h=e.x-e.side*.98,c=s.half,u=e.side;return He(h)>c&&(h=e.x>0?c:-c,e.x=h+u*.9),t.x=h,t.z=e.z,t.side=u,t.fx=u,t.fz=0,t.pvx=t.pvz=0,t.act=k.ATK,t.mv=s.ch(t).cmd.S2,t.t=0,t.hit=0,t.conn=0,t.nxt=-1,t.inv=12,t.cr=0,s.set(e,k.HURT,34),e.hk=tt.ST,e.hpow=1,e.hdir=0,e.cmb=0,s.S.freeze=6,s.emit("decoy",{who:o,x:a,z:l,bx:h}),!0}var io=s=>s.inv<=0&&!(s.hid>0)&&s.act!==k.THROWN&&s.act!==k.VICTIM&&s.act!==k.CINE&&s.act!==k.THROW&&s.act!==k.DOWN&&!(s.act===k.GETUP&&s.t<12)&&s.hp>0;function rl(s,t,e,i,n,r,o,a,l){let h=e.cmb;return e.cmb++,s.hurt(e,i,jn(1,Math.floor(n*(h>1?.6:1)+.5)),0),e.net=0,e.hp<=0?(s.kill(e,i,{k:tt.KB,pow:3},a,0),!0):(r>=0&&(s.set(e,k.HURT,o),e.hk=r,e.low=0,e.hdir=0,e.hpow=2,e.pvx=a*l),!1)}function Fu(s){let t=s.S,e=s.half;for(let i of t.e){if(!i.k)continue;i.t++;let n=t.p[i.o],r=t.p[1-i.o],o=i.o;switch(i.k){case ve.LOG:i.t>80&&(i.k=0);break;case ve.TRAP:if(i.on===1){for(let a of t.p){let l=a===n;if(!(i.t<(l?50:14))&&!(!io(a)||a.y>.05||a.act===k.CAUGHT||a.act===k.STEPU||a.act===k.STEPD)&&He(a.x-i.x)<.2&&He(a.z-i.z)<.34){i.on=2,i.t=0,i.a=a===n?1:2;let h=a.cmb;a.cmb++,s.hurt(a,a===n?r:n,h>1?6:10,0),a.net=0,s.emit("trap",{who:o,d:s.ix(a),x:i.x,z:i.z}),a.hp<=0?s.kill(a,a===n?r:n,{k:tt.L2,pow:2}):(s.set(a,k.CAUGHT,46),a.x=i.x,a.pvx=0,a.hk=tt.L1);break}}i.t>1500&&(i.on=2,i.t=0)}else i.t>60&&(i.k=0);break;case ve.NET:if(i.on===1){if(i.x+=i.vx,i.y-=.004,i.t>40||He(i.x)>e+.6){i.on=2,i.t=0;break}if(He(i.x-r.x)<.42&&He(i.z-r.z)<.62&&io(r)){i.on=3,i.t=0;let a=s.guard(r,1);a?(s.set(r,a===2?k.CBLOCK:k.BLOCK,18),r.pvx=n.side*.03,s.emit("block",{who:o,d:1-o,x:r.x,y:1.1,z:r.z,pow:1,lv:1,m:-1})):r.act===k.AIR?(r.vy=.06,r.vx*=.2,r.jug++):(r.net=170,s.set(r,k.HURT,24),r.hk=tt.G1,r.low=0,r.hpow=1,s.hurt(r,n,4,0),s.emit("net",{who:o,d:1-o,x:r.x,z:r.z}))}}else i.t>40&&(i.k=0);break;case ve.WALL:i.on===1?i.t>540&&(i.on=2,i.t=0):i.t>70&&(i.k=0);break;case ve.DOG:{if(i.on===1){let a=i.vx>0?1:-1;if(i.x+=i.vx,i.z+=(r.z-i.z)*.1,i.t>70||He(i.x)>e+.4){i.on=3,i.t=0;break}if(He(i.x-r.x)<.42&&He(i.z-r.z)<.4&&io(r)&&r.y<1.1){let l=r.act===k.AIR?0:s.guard(r,1);if(i.t=0,l)i.on=3,s.set(r,l===2?k.CBLOCK:k.BLOCK,14),s.emit("block",{who:o,d:1-o,x:r.x,y:.5,z:r.z,pow:1,lv:1,m:-1});else{i.on=2;let h=r.act===k.AIR;s.emit("bite",{who:o,d:1-o,x:r.x,y:h?r.y+.4:.5,z:r.z}),rl(s,i,r,n,9,h?-1:tt.L1,40,a,0)||(h?(s.set(r,k.AIR),r.hk=tt.LA,r.vy=.1,r.vx=0,r.y=jn(r.y,.1)):(s.set(r,k.CAUGHT,48),r.hk=tt.L1))}}}else i.on===2?(i.x=r.x-(i.vx>0?1:-1)*.34,(i.t>44||r.act!==k.CAUGHT&&i.t>6)&&(i.on=3,i.t=0)):(i.x+=(n.x<i.x?-1:1)*.07,(He(i.x-n.x)<.25||i.t>90)&&(i.k=0));break}case ve.INK:i.t>480?i.k=0:i.t>12&&He(r.x-i.x)<1.05&&r.y<.05&&He(r.z-i.z)<1.1&&(r.slow=3,r.ink=24);break;case ve.HOOK:if(i.on===1){if(i.x+=i.vx,i.t>21||He(i.x)>e+.3||n.act!==k.ATK){i.on=2,i.t=0;break}let a=r.act===k.AIR;if(He(i.x-r.x)<.34&&He(i.z-r.z)<(a?.7:.42)&&io(r)&&!(r.jug>=8)){let l=a?0:s.guard(r,1);if(!a&&s.crouching(r)&&!l)break;l?(i.on=2,i.t=0,s.set(r,k.BLOCK,22),s.emit("block",{who:o,d:1-o,x:r.x,y:1,z:r.z,pow:2,lv:1,m:-1})):(i.on=3,i.t=0,i.a=a?1:0,s.emit("hook",{who:o,d:1-o,x:r.x,y:r.y+.9,z:r.z}),rl(s,i,r,n,10,a?-1:tt.ST,40,0,0)?i.on=2:a&&(s.set(r,k.AIR),r.hk=tt.LA,r.vy=.125,r.jug++))}}else if(i.on===3){let l=n.x+n.side*.92-r.x;i.t<20&&(r.act===k.AIR||r.act===k.HURT)?(r.x+=l*.14,r.z+=(n.z-r.z)*.14,r.vx=0,i.x=r.x,i.y=r.y+.9):(i.on=2,i.t=0)}else i.x+=(n.x-i.x)*.25,i.t>14&&(i.k=0);break;case ve.WAVE:{let a=i.vx>0?1:-1;if(i.on===1){i.x+=i.vx;let l=He(i.x)>e-.35&&i.x*a>0;if(i.a?0:He(i.x-r.x)<.5&&He(i.z-r.z)<1&&io(r)){let c=r.act===k.AIR?0:s.guard(r,1);c?(i.a=2,s.set(r,c===2?k.CBLOCK:k.BLOCK,26),r.pvx=a*.16,s.emit("block",{who:o,d:1-o,x:r.x,y:1,z:r.z,pow:3,lv:1,m:-1})):(i.a=1,s.emit("wave",{who:o,d:1-o,x:r.x,z:r.z}),rl(s,i,r,n,16,-1,0,a,0)?i.a=2:(s.set(r,k.CAUGHT,200),r.hk=tt.KB))}i.a===1&&(r.act===k.CAUGHT?(r.x=i.x+a*.1,r.t=no(r.t,150),r.y=no(.5,r.y+.04),l&&(s.set(r,k.AIR),r.vx=a*.1,r.vy=.04,r.hpow=2,r.hk=tt.KB,r.jug=jn(r.jug,3))):i.a=2),(l||i.t>95)&&(i.on=2,i.t=0)}else i.t>50&&(i.k=0);break}}}}var $={L:1,R:2,U:4,D:8,F:16,H:32,W:64,G:128,S:256,V:512,X:1024},k={IDLE:0,WALKF:1,WALKB:2,CROUCH:3,RISE:4,DASH:5,RUN:6,BDASH:7,STEPU:8,STEPD:9,ATK:10,THROW:11,THROWN:12,BLOCK:13,CBLOCK:14,HURT:15,AIR:16,DOWN:17,GETUP:18,SPLAT:19,WIN:21,INTRO:22,BREAK:23,CAUGHT:24,CINE:25,VICTIM:26,LOSE:28},z=k,tt={H1:0,H2:1,G1:2,G2:3,L1:4,L2:5,CR:6,LA:7,KB:8,SP:9,SL:10,DN:11,ST:12},zt={INTRO:0,READY:1,FIGHT:2,KO:3,OVER:4,MATCH:5,BREAK:6},Ie={RISE:0,ROLLU:1,ROLLD:2,KICKM:3,KICKL:4,TECH:5},ar=8,og=.88,ag=.0084,{abs:Ti,sqrt:Ss,min:Ue,max:Oe,floor:cg}=Math,Nu=[1,1,.72,.6,.5,.44,.38,.33,.28,.24,.2,.18,.16],so=8,lg=.25,Uu=["x","z","y","vx","vy","vz","fx","fz","side","hp","act","t","mv","stun","hit","conn","inp","pinp","bF","bH","bW","bG","bS","bX","fT","bT","dT","cr","ris","ssT","dshT","cmb","cdmg","jug","slam","wall","cd","fury","fin","inv","hk","hdir","hpow","htx","e0","e1","e2","e3","net","slow","nxt","gk","low","wins","push","pvx","pvz","ch","thb","wasB","wsh","hid","ink","lag"],hg=["f","ph","pt","time","freeze","round","win","slowN","slowC","part","cx","last","last2","spl","gate"],Ou=["k","o","x","y","z","vx","vy","vz","t","a","b","on"],ol=10,ku=()=>{let s={};for(let t of Uu)s[t]=0;return s},ug=()=>{let s={};for(let t of Ou)s[t]=0;return s};function al(){let s={};for(let t of hg)s[t]=0;return s.p=[ku(),ku()],s.e=Array.from({length:ol},ug),s}var v0=class{constructor(t){this.env={rounds:3,time:60,intro:1,...t},this.S=al(),this.ev=[],this.loud=!0,this.reset()}emit(t,e){this.loud&&(e=e||{},e.k=t,e.f=this.S.f,this.ev.push(e))}ch(t){return this.env.ch[t===this.S.p[0]?0:1]}ix(t){return t===this.S.p[0]?0:1}opp(t){return t===this.S.p[0]?this.S.p[1]:this.S.p[0]}get half(){let t=this.env.stage;return this.S.part&&t.half2?t.half2:t.half}reset(){let t=this.S;t.round=0,t.f=0,t.part=0,t.p[0].wins=t.p[1].wins=0,this.newRound(!0)}newRound(t){let e=this.S,{env:i}=this;for(let n=0;n<2;n++){let r=e.p[n],o=r.wins;for(let a of Uu)r[a]=0;r.wins=o,r.x=n?1.1:-1.1,r.side=n?-1:1,r.fx=r.side,r.hp=i.ch[n].hp,r.mv=-1,r.nxt=-1,r.net=0,r.fT=r.bT=r.dT=99,r.ssT=r.dshT=99,r.bF=r.bH=r.bW=r.bG=r.bS=r.bX=99,r.act=t&&i.intro?z.INTRO:z.IDLE}for(let n of e.e)for(let r of Ou)n[r]=0;if(e.round++,e.time=i.time*60,e.freeze=0,e.win=-1,e.slowN=0,e.slowC=0,e.cx=0,e.spl=0,e.gate=0,e.ph=t&&i.intro?zt.INTRO:zt.READY,e.pt=0,e.last=e.p[0].wins===i.rounds-1||e.p[1].wins===i.rounds-1?1:0,e.part)for(let n of e.p)n.x+=e.part*0;this.emit("round",{n:e.round,last:e.last})}step(t,e){let i=this.S;i.f++;let n=[t,e];for(let h=0;h<2;h++)this.read(i.p[h],n[h]);if(i.freeze>0){i.freeze--;return}if(i.slowN>1){if(i.slowC++,i.slowC<i.slowN)return;i.slowC=0}if(this.phase(),i.ph===zt.MATCH&&i.pt>1){this.anim();return}let r=i.p[0],o=i.p[1];for(let h of i.p){let c=this.opp(h);this.canTurn(h)&&this.face(h,c,1)}this.act(r,o),this.act(o,r),this.move(r,o),this.move(o,r),this.unwind(r,o),this.collide(r,o);let a=this.scan(r,o),l=this.scan(o,r);a&&this.land(r,o,a),l&&this.land(o,r,l),Fu(this),i.ph===zt.FIGHT&&this.after()}anim(){for(let t of this.S.p)t.t++}read(t,e){t.pinp=t.inp,t.inp=e;let i=e&~t.pinp,r=this.S.freeze>0?0:1;t.bF+=r,t.bH+=r,t.bW+=r,t.bG+=r,t.bS+=r,t.bX+=r,t.fT+=r,t.bT+=r,t.dT+=r,i&$.F&&(t.bF=0),i&$.H&&(t.bH=0),i&$.W&&(t.bW=0),i&$.G&&(t.bG=0),i&$.S&&(t.bS=0),i&$.X&&(t.bX=0),t.net>0&&i&($.F|$.H|$.W|$.L|$.R)&&(t.net=Oe(0,t.net-5))}fwd(t){return t.inp&(t.side>0?$.R:$.L)&&!(t.inp&(t.side>0?$.L:$.R))}back(t){return t.inp&(t.side>0?$.L:$.R)&&!(t.inp&(t.side>0?$.R:$.L))}tap(t,e){return t.inp&e&&!(t.pinp&e)}tapF(t){return this.tap(t,t.side>0?$.R:$.L)}tapB(t){return this.tap(t,t.side>0?$.L:$.R)}canTurn(t){let e=t.act;return e<=z.RISE||e===z.RUN||e===z.BLOCK||e===z.CBLOCK||e===z.GETUP&&t.t>10||e===z.STEPU||e===z.STEPD||e===z.BREAK}face(t,e,i){let n=e.x-t.x,r=e.z-t.z,o=Ss(n*n+r*r);if(o<.02)return;n/=o,r/=o,n*n<.2&&(n=(n<0||n===0&&t.side<0?-1:1)*.45,r=r<0?-.893:.893);let a=n<0?-1:1;if(a!==t.side){t.side=a,t.fx=n,t.fz=r;return}t.fx+=(n-t.fx)*i,t.fz+=(r-t.fz)*i;let l=Ss(t.fx*t.fx+t.fz*t.fz)||1;t.fx/=l,t.fz/=l}wx(t,e,i){return t.x+t.fx*e-t.fz*t.side*i}wz(t,e,i){return t.z+t.fz*e+t.fx*t.side*i}set(t,e,i=0){t.act=e,t.t=0,t.stun=i,t.mv=-1,t.nxt=-1,t.hit=0,t.conn=0}crouching(t){return t.act===z.CROUCH?t.cr>=4:t.act===z.CBLOCK||t.act===z.HURT&&t.low===1||t.act===z.RISE&&t.t<3}airborne(t){return t.act===z.AIR||t.y>.02}free(t){return t.act<=z.RISE}phase(){let t=this.S,{env:e}=this;if(t.pt++,t.ph===zt.INTRO){let i=t.p[0].inp&~t.p[0].pinp&2032||t.p[1].inp&~t.p[1].pinp&2032,n=e.introLen||230;if(t.pt>=n||i&&t.pt>20&&!e.net){t.ph=zt.READY,t.pt=0;for(let r of t.p)this.set(r,z.IDLE)}else for(let r of t.p)r.t++;return}if(t.ph===zt.READY){t.pt===1&&this.emit("ready",{n:t.round,last:t.last}),t.pt>=(e.readyLen||80)&&(t.ph=zt.FIGHT,t.pt=0,this.emit("fight"));return}if(t.ph===zt.FIGHT){e.train||(t.time--,t.time%60===0&&t.time<=600&&t.time>0&&this.emit("tick",{n:t.time/60}));return}if(t.ph===zt.KO){if(t.pt===26&&(t.slowN=0),t.pt===100)for(let i=0;i<2;i++){let n=t.p[i];(t.win===i||t.win===2)&&(this.free(n)||n.act===z.ATK||n.act===z.BDASH?(this.set(n,t.win===2?z.IDLE:z.WIN),t.win!==2&&this.emit("win",{who:i,match:n.wins>=e.rounds?1:0})):t.pt--)}if(t.pt>=290||t.pt>160&&!e.net&&(t.p[0].inp&~t.p[0].pinp&2032||t.p[1].inp&~t.p[1].pinp&2032))if(t.p[0].wins>=e.rounds||t.p[1].wins>=e.rounds){t.ph=zt.MATCH,t.pt=0;let i=t.p[0].wins>=e.rounds?0:1;t.win=i,this.emit("match",{who:i})}else this.newRound(!1)}t.ph===zt.BREAK&&t.pt>=96&&(t.ph=zt.FIGHT,t.pt=0)}act(t,e){let i=this.S,n=this.ch(t);t.t++,t.cd>0&&t.cd--,t.inv>0&&t.inv--,t.ssT<99&&t.ssT++,t.dshT<99&&t.dshT++,t.ris>0&&t.ris--,t.slow>0&&t.slow--,t.ink>0&&t.ink--,t.wsh>0&&t.wsh--,t.net>0&&t.act!==z.THROWN&&(t.net--,t.net===0&&this.emit("netoff",{who:this.ix(t)}));let r=i.ph===zt.FIGHT||i.ph===zt.KO,o=t.act;if(this.tapF(t)&&(t.wasB=t.fT<14?1:0,t.fT=0),this.tapB(t)&&(t.wasB=t.bT<14?2:0,t.bT=0),!(o===z.INTRO||o===z.WIN||o===z.LOSE)){if(o<=z.RISE){r&&i.ph===zt.FIGHT?this.freeAct(t,e):(this.set0(t,z.IDLE),t.cr=0);return}switch(o){case z.DASH:if(this.guardNow(t)&&t.t>3){this.set(t,z.IDLE);return}if(t.t>=5&&this.command(t,e))return;t.t>=n.dash.len&&(this.fwd(t)&&i.ph===zt.FIGHT?this.set(t,z.RUN):this.set(t,z.IDLE),t.dshT=0);break;case z.RUN:if(t.dshT=0,this.command(t,e))return;(!this.fwd(t)||Ti(e.x-t.x)<.95||i.ph!==zt.FIGHT)&&this.set(t,z.IDLE);break;case z.BDASH:if(t.t>=9&&this.command(t,e))return;t.t>=n.bdash.len&&this.set(t,z.IDLE);break;case z.STEPU:case z.STEPD:if(t.ssT=0,t.t>=7&&this.command(t,e))return;if(t.t>=9&&(this.back(t)||t.inp&$.D)){this.set(t,z.IDLE),t.ssT=1;return}t.t>=n.step.len&&this.set(t,z.IDLE);break;case z.ATK:this.attack(t,e,n);break;case z.THROW:this.throwing(t,e,n);break;case z.THROWN:case z.VICTIM:break;case z.CINE:this.cine(t,e,n);break;case z.BLOCK:case z.CBLOCK:t.t>=t.stun&&(this.set(t,o===z.CBLOCK?z.CROUCH:z.IDLE),o===z.CBLOCK&&(t.cr=10),this.freeAct(t,e));break;case z.HURT:if(t.t>=t.stun)if(t.hk===tt.CR)this.set(t,z.DOWN),t.stun=26,t.gk=0;else{t.cmb=0,t.cdmg=0;let a=t.low;this.set(t,a?z.CROUCH:z.IDLE),a&&(t.cr=10),this.freeAct(t,e)}break;case z.BREAK:t.t>=t.stun&&this.set(t,z.IDLE);break;case z.CAUGHT:t.t>=t.stun&&(t.cmb=0,t.cdmg=0,this.set(t,z.IDLE),t.inv=12);break;case z.SPLAT:t.t>=t.stun&&(t.act=z.AIR,t.t=0,t.hk=tt.CR,t.vx=0,t.vz=0,t.vy=0,t.y=Oe(t.y,.06),t.jug=so);break;case z.DOWN:this.down(t,e);break;case z.GETUP:this.getup(t,e,n);break}}}set0(t,e){t.act!==e&&(t.act=e,t.t=0,t.stun=0)}guardNow(t){return this.back(t)}freeAct(t,e){let i=this.ch(t);if(t.jug=0,t.slam=0,t.wall=0,t.mv=-1,t.act!==z.HURT&&(t.cmb=0,t.cdmg=0),this.command(t,e))return;let n=t.inp&$.D,r=this.S;if(t.net<=0){if(this.tap(t,$.U)&&!n){this.set(t,z.STEPU),this.emit("step",{who:this.ix(t)});return}if(this.tap(t,$.V)){this.set(t,z.STEPD),this.emit("step",{who:this.ix(t)});return}if(this.tap(t,$.D)){if(t.dT<13){this.set(t,z.STEPD),this.emit("step",{who:this.ix(t)});return}t.dT=0}if(this.tapF(t)&&t.wasB===1&&!n){this.set(t,z.DASH),this.emit("dash",{who:this.ix(t),b:0});return}if(this.tapB(t)&&t.wasB===2&&!n){this.set(t,z.BDASH),this.emit("dash",{who:this.ix(t),b:1});return}}if(n){t.act!==z.CROUCH&&(this.set0(t,z.CROUCH),t.cr=0),t.cr=Ue(10,t.cr+1);return}if(t.act===z.CROUCH){this.set0(t,z.RISE),t.ris=t.cr>=6?11:0,t.cr=0;return}t.act===z.RISE&&t.t<9||(this.fwd(t)?this.set0(t,z.WALKF):this.back(t)?this.set0(t,z.WALKB):this.set0(t,z.IDLE))}command(t,e){if(this.S.ph!==zt.FIGHT||t.net>0)return!1;let n=this.ch(t),r=Ue(t.bF,t.bH,t.bW,t.bG,t.bS,t.bX);if(r>ar)return!1;if((t.bX<=ar||t.bH<=4&&t.bS<=4)&&t.fury&&!t.fin&&n.cmd.FIN!==void 0)return this.eat(t),t.fin=1,this.start(t,n.cmd.FIN,e),this.emit("finstart",{who:this.ix(t)}),!0;if(t.bX===r&&t.bX<=ar)return t.bX=99,!1;let o=this.fwd(t),a=this.back(t),l=t.inp&$.D;if(t.bG===r){let u=o?n.cmd.TF:a?n.cmd.TB:n.cmd.T;return this.eat(t),this.start(t,u,e),!0}if(t.bS===r)return t.cd>0?(t.bS=99,this.emit("nocd",{who:this.ix(t)}),!1):(this.eat(t),this.start(t,n.cmd.S,e),Iu(this,t,e,n),!0);let h=t.bF===r?"F":t.bH===r?"H":"L",c;return(t.act===z.DASH||t.act===z.RUN||t.dshT<5)&&(c=n.cmd["r"+h]),c===void 0&&t.ris>0&&!l&&(c=n.cmd["w"+h]),c===void 0&&t.ssT<9&&!l&&(c=n.cmd["s"+h]),c===void 0&&l&&(c=n.cmd["d"+h]),c===void 0&&o&&(c=n.cmd["f"+h]),c===void 0&&a&&(c=n.cmd["b"+h]),c===void 0&&(c=n.cmd[h]),this.eat(t),this.start(t,c,e),!0}eat(t){t.bF=t.bH=t.bW=t.bG=t.bS=t.bX=99}start(t,e,i){let n=this.crouching(t);t.act=z.ATK,t.t=0,t.mv=e,t.hit=0,t.conn=0,t.nxt=-1,t.stun=0,t.ris=0,t.ssT=99,t.dshT=99,t.low=n?1:0,t.cr=0,t.e3=0,this.emit("start",{who:this.ix(t),m:e})}attack(t,e,i){let n=i.moves[t.mv],r=t.t;if(n.next)for(let o of n.next){let a=o.b===0?t.bF:o.b===1?t.bH:o.b===2?t.bW:o.b===3?t.bG:t.bS;t.nxt<0&&a<r&&a<=24&&r<=o.at+6&&(!o.d||(o.d===1?this.fwd(t):o.d===2?this.back(t):t.inp&$.D))&&(t.nxt=o.i,t.stun=o.at,o.b===0?t.bF=99:o.b===1?t.bH=99:o.b===2&&(t.bW=99))}if(r<=5&&t.fury&&!t.fin&&t.bS<=5&&n.btn===1&&i.cmd.FIN!==void 0){this.eat(t),t.fin=1,this.start(t,i.cmd.FIN,e),this.emit("finstart",{who:this.ix(t)});return}if(t.nxt>=0&&r>=t.stun&&(!n.onHit||t.conn)){let o=t.nxt,a=t.conn;this.start(t,o,e),t.e3=a?1:0,this.emit("chain",{who:this.ix(t)}),this.face(t,e,.6);return}if(r<n.i-2&&this.face(t,e,n.track?.35:r<4?.3:n.slack||.07),!n.thr&&n.hits.length&&r<n.i0&&r>1&&e.hid<=0){let o=n.hits[0],a=n.root,l=a.length/2-1,h=(a[Ue(n.i0,l)*2]-a[Ue(r,l)*2])/1e3,u=(e.x-t.x)*t.fx+(e.z-t.z)*t.fz-(o.far+h+.12);if(u>0&&u<(t.e3?.55:.16)){let d=Ue(.05,u/(n.i0-r));t.x+=t.fx*d,t.z+=t.fz*d}}if(n.inv&&r>=n.inv[0]&&r<=n.inv[1]&&(t.inv=Oe(t.inv,1)),n.sk&&Pu(this,t,e,i,n,r),n.thr&&r>=n.i&&r<n.i+n.a&&!t.conn&&this.tryThrow(t,e,n),t.act===z.ATK&&r>=(t.conn===1&&n.quick&&e.act===z.AIR?n.quick:n.tot)){let o=n.endLow;this.set(t,o?z.CROUCH:z.IDLE),o&&(t.cr=10),t.y=0,e&&this.freeAct(t,e)}}tryThrow(t,e,i){let n=e.x-t.x,r=e.z-t.z,o=n*t.fx+r*t.fz,a=Ti(-n*t.fz+r*t.fx);if(!((e.act<=z.RISE||e.act===z.DASH||e.act===z.RUN||e.act===z.BDASH||e.act===z.ATK||e.act===z.STEPU||e.act===z.STEPD)&&!this.crouching(e)&&e.y<.02&&e.inv<=0&&!(e.act===z.ATK&&this.moveOf(e).crushT&&e.t<this.moveOf(e).i+4))||o>i.reach||o<0||a>.42||e.hid>0)return;if(e.act===z.ATK&&this.moveOf(e).thr&&!e.conn&&e.t>=this.moveOf(e).i){for(let c of[t,e])this.set(c,z.BREAK,26),c.hdir=1;this.emit("break",{who:this.ix(e),x:(t.x+e.x)/2,z:(t.z+e.z)/2}),t.pvx=-t.side*.055,e.pvx=-e.side*.055;return}let h=e.act===z.ATK&&e.t<this.moveOf(e).i+2?1:0;t.act=z.THROW,t.t=0,t.conn=1,t.hit=0,t.thb=h?0:i.thr.brk,t.e3=h,t.side=e.x<t.x?-1:1,e.side=-t.side,e.mv=t.mv,e.act=z.THROWN,e.t=0,e.stun=0,e.cmb=1,e.cdmg=0,e.net=0,e.bG=e.bG<=6&&!h?0:99,e.y=0,t.fx=t.side*Ss(Oe(0,1-t.fz*t.fz)),e.fx=-t.fx,e.fz=-t.fz,this.emit("grab",{who:this.ix(t),m:t.mv,ch:h})}throwing(t,e,i){let r=i.moves[t.mv].thr,o=t.t;if(e.t=o,e.act!==z.THROWN){this.set(t,z.IDLE);return}if(o<=t.thb&&e.bG<o+7&&e.bG<=20){for(let f of[t,e])this.set(f,z.BREAK,f===t?28:24),f.hdir=f===t?0:1,f.cmb=0,f.y=0;t.pvx=-t.side*.05,e.pvx=-e.side*.05,t.bG=e.bG=99,this.emit("break",{who:this.ix(e),x:(t.x+e.x)/2,z:(t.z+e.z)/2});return}for(let f of r.hits)o===f[0]&&(this.hurt(e,t,f[1]*(t.e3?1.2:1),0),this.emit("hit",{who:this.ix(t),d:this.ix(e),thr:1,x:e.x,y:.9+e.y,z:e.z,pow:f[2]??2,m:t.mv,dmg:f[1]}),this.S.freeze=f[2]>2?7:3);let a=r.vic,l=Ue(o,r.len)*3,h=a[l]/1e3,c=a[l+1]/1e3,u=a[l+2]/1e3;e.x=this.wx(t,h,c),e.z=this.wz(t,h,c),e.y=u,e.fx=-t.fx,e.fz=-t.fz;let d=this.half;if(Ti(e.x)>d){let f=Ti(e.x)-d,p=e.x>0?-f:f;e.x+=p,t.x+=p}if(o>=r.len){let f=e.hp<=0;e.mv=-1,e.act=z.DOWN,e.t=0,e.stun=r.down??30,e.y=0,e.gk=r.face?1:0,e.inv=0,e.vx=0,r.swap&&(t.side=-t.side,t.fx=-t.fx,t.fz=-t.fz,e.side=-t.side,e.fx=-t.fx,e.fz=-t.fz),this.set(t,z.IDLE),t.inv=0,f&&this.kill(e,t)}}cine(t,e,i){let r=i.moves[t.mv].cine,o=t.t;e.t=o;for(let h of r.hits)o===h[0]&&(this.hurt(e,t,h[1],0),this.emit("hit",{who:this.ix(t),d:this.ix(e),cine:1,x:e.x,y:1+e.y,z:e.z,pow:h[2]??3,m:t.mv,dmg:h[1]}));let a=Ue(o,r.len)*6,l=r.path;if(t.x=t.e0+t.side*l[a]/1e3,t.z=t.e1+l[a+1]/1e3,t.y=l[a+2]/1e3,e.x=t.e0+t.side*l[a+3]/1e3,e.z=t.e1+l[a+4]/1e3,e.y=l[a+5]/1e3,t.fx=t.side,t.fz=0,e.side=-t.side,e.fx=-t.side,e.fz=0,o>=r.len){let h=e.hp<=0;e.mv=-1,e.act=z.DOWN,e.t=0,e.stun=40,e.y=0,e.gk=r.face?1:0,t.y=0,e.x*t.side<t.x*t.side&&(t.side=-t.side,t.fx=-t.fx,e.side=-t.side,e.fx=-t.fx),this.set(t,z.IDLE),this.emit("cineend",{who:this.ix(t)}),h&&this.kill(e,t)}}down(t,e){let i=this.S;if(!(t.hp<=0||i.ph!==zt.FIGHT)&&(t.stun--,!(t.t<4))){if(t.t<9&&t.gk<2&&t.wsh===0&&(t.bF<10||t.bH<10||t.bG<10||t.bW<10)){this.eat(t),this.rise(t,Ie.TECH);return}if(!(t.stun>0)){if(t.bH<=ar){this.eat(t),this.rise(t,Ie.KICKM);return}if(t.bW<=ar||t.bF<=ar){this.eat(t),this.rise(t,Ie.KICKL);return}if(t.inp&$.U){this.rise(t,Ie.ROLLU);return}if(t.inp&$.V||t.inp&$.D&&t.t>40){this.rise(t,Ie.ROLLD);return}(this.back(t)||this.fwd(t)||t.t>70||t.inp&496)&&this.rise(t,Ie.RISE)}}}rise(t,e){t.act=z.GETUP,t.t=0,t.gk=e,t.hit=0,t.cmb=0,t.cdmg=0,t.jug=0,t.slam=0,t.wall=0,t.conn=0,t.mv=-1,t.wsh=0,t.inv=e===Ie.TECH?20:e===Ie.RISE?14:12,this.emit("getup",{who:this.ix(t),g:e})}getup(t,e,i){let n=t.gk,r=i.get[n];if(n===Ie.TECH&&t.t>=20&&this.S.ph===zt.FIGHT&&(this.back(t)||t.inp&$.D)){this.set(t,z.IDLE),this.freeAct(t,e);return}t.t>=r.len&&this.set(t,z.IDLE)}move(t,e){let i=this.ch(t),n=this.S,r=0,o=0,a=t.act,l=t.slow>0?.62:1;if(a===z.WALKF)r=i.walkF*l;else if(a===z.WALKB)r=-i.walkB*l;else if(a===z.DASH)r=this.curve(i.dash.dist,i.dash.len,t.t)*l;else if(a===z.BDASH)r=-this.curve(i.bdash.dist,i.bdash.len,t.t)*l;else if(a===z.RUN)r=i.run*l;else if(a===z.STEPU||a===z.STEPD)o=this.curve(i.step.dist,i.step.len-5,t.t)*(a===z.STEPU?-1:1)*l;else if(a===z.ATK){let h=i.moves[t.mv],c=h.root,u=c.length/2-1,d=Ue(t.t,u),f=Ue(t.t-1,u);r=(c[d*2]-c[f*2])/1e3,o=(c[d*2+1]-c[f*2+1])/1e3,h.stop&&t.conn&&(r*=.06),h.steer&&(r*=this.fwd(t)?1.25:this.back(t)?.55:1),h.ry&&(t.y=h.ry[Ue(t.t,h.ry.length-1)]/1e3)}else if(a===z.GETUP){let h=i.get[t.gk];o=t.gk===Ie.ROLLU?-this.curve(.95,h.len-8,t.t):t.gk===Ie.ROLLD?this.curve(.95,h.len-8,t.t):0,t.gk===Ie.TECH&&(r=-this.curve(.7,22,t.t)),t.gk===Ie.KICKM&&(r=this.curve(.35,18,t.t))}if((r||o)&&(t.x+=t.fx*r-t.fz*t.side*o,t.z+=t.fz*r+t.fx*t.side*o),a<=z.WALKB&&a>0&&(t.z-=t.z*.012),(t.pvx||t.pvz)&&(t.x+=t.pvx,t.z+=t.pvz,t.pvx*=.8,t.pvz*=.8,Ti(t.pvx)<.001&&(t.pvx=0),Ti(t.pvz)<.001&&(t.pvz=0)),a===z.AIR&&(t.vy-=ag*(1+.055*t.jug),t.y+=t.vy,t.x+=t.vx,t.z+=t.vz,t.y<=0)){t.y=0;let h=t.vy<-.1||t.slam===2;t.slam===2?(t.slam=3,t.vy=.105,t.vx*=.35,t.vz=0,t.y=.01,t.t=0,t.hk=tt.SL,this.emit("land",{who:this.ix(t),x:t.x,z:t.z,hard:2})):(this.emit("land",{who:this.ix(t),x:t.x,z:t.z,hard:h?1:0}),t.act=z.DOWN,t.t=0,t.stun=22,t.gk=t.hk===tt.L2||t.hk===tt.SP?1:0,t.pvx=t.vx*.6,t.vx=t.vy=t.vz=0)}a===z.THROWN||a===z.VICTIM||a===z.CINE||this.walls(t,e)}curve(t,e,i){if(i>e||e<1)return 0;let n=(i-1)/e,r=i/e,o=a=>1-(1-a)*(1-a)*(1-a*.4);return t*(o(r)-o(n))}walls(t,e){let i=this.env.stage,n=this.half,r=this.S,o=i.depth??1.5;t.z>o&&(t.z=o),t.z<-o&&(t.z=-o);let a=0;t.x>n?(t.x=n,a=1):t.x<-n&&(t.x=-n,a=-1);let l=null;for(let u of r.e)if(u.k===4&&u.on===1&&Ti(u.z-t.z)<1.1){let d=t.x-u.x;if(Ti(d)<.36){let f=t.x-t.vx-t.pvx*2<u.x?-1:1;(t.act===z.AIR||t.act===z.HURT||t.pvx)&&(t.x=u.x+f*.36,a=-f,l=u)}}if(!a)return;let c=(t.act===z.AIR?t.vx:t.pvx)*a;if(c>.034&&(t.act===z.AIR||t.act===z.HURT&&t.hpow>=3)&&t.hp>0){let u=t.y;if(i.breaks&&!l&&r.gate===0&&r.part===0&&t.act===z.AIR&&t.hpow>=3&&r.ph===zt.FIGHT){this.breakWall(t,e,a);return}t.wall?t.act===z.AIR?t.vx=-t.vx*.15:t.pvx=0:(t.wall=1,this.set(t,z.SPLAT,46),t.y=Ue(u,.45),t.vx=t.vz=t.vy=0,t.pvx=0,t.jug=Oe(t.jug,3),t.hdir=a,this.hurt(t,e,6*Nu[Ue(12,t.cmb)],1),r.spl++,this.emit("splat",{who:this.ix(t),x:t.x+a*.2,y:1+t.y,z:t.z,dir:a,ent:l?1:0}),l&&(l.on=2,l.t=0),r.freeze=6)}else t.act===z.AIR&&(t.vx=0),t.pvx=0;t.hp<=0&&t.act===z.AIR&&c>.05&&(this.emit("splat",{who:this.ix(t),x:t.x+a*.2,y:1+t.y,z:t.z,dir:a,ko:1}),t.vx=-a*.008)}breakWall(t,e,i){let n=this.S;n.gate=1,n.part=1,n.ph=zt.BREAK,n.pt=0,this.hurt(t,e,10,1);for(let r of n.e)for(let o in r)r[o]=0;this.emit("gate",{who:this.ix(t),dir:i,x:t.x,z:t.z}),n.freeze=8,t.x=i*.6,t.z=0,t.act=z.AIR,t.t=0,t.y=3.2,t.vy=0,t.vx=i*.004,t.vz=0,t.jug=so,t.hk=tt.KB,e.x=t.x-i*1.7,e.z=0,this.set(e,z.IDLE),e.y=0,e.side=i,e.fx=i,e.fz=0,t.side=-i,t.fx=-i,t.fz=0}unwind(t,e){let i=p=>p.act===z.THROW||p.act===z.THROWN||p.act===z.CINE||p.act===z.VICTIM||p.hid>0;if(i(t)||i(e))return;let n=e.x-t.x,r=e.z-t.z,o=Ti(n),a=Ti(r);if(a<.02||o+a<.3)return;let l=a>1.05*o?.055:a>.1*o?.009:.004*a/(.1*o+1e-6),h=(n<0?-l:l)*(r<0?-1:1),c=Ss(1-h*h),u=(t.x+e.x)/2,d=(t.z+e.z)/2,f=(p,v,m)=>{let g=p[v],y=p[m];p[v]=g*c+y*h,p[m]=y*c-g*h};for(let p of[t,e])p.x-=u,p.z-=d,f(p,"x","z"),p.x+=u,p.z+=d,f(p,"fx","fz"),f(p,"vx","vz"),f(p,"pvx","pvz")}collide(t,e){let i=p=>p.act===z.THROW||p.act===z.THROWN||p.act===z.CINE||p.act===z.VICTIM||p.y>.75||p.hid>0;if(i(t)||i(e))return;let r=t.act===z.DOWN||e.act===z.DOWN?.55:og,o=e.x-t.x,a=e.z-t.z,l=Ss(o*o+a*a);if(l>=r)return;l<1e-4&&(o=t.side,a=0,l=1);let h=o/l,c=a/l;Ti(h)<.75&&(h=(e.x===t.x?t.side:o>0?1:-1)*.8,c=a>0?.6:-.6);let u=r-l,d=this.half,f=.5;Ti(t.x)>=d-.01&&t.x*h<0?f=0:Ti(e.x)>=d-.01&&e.x*h>0?f=1:t.act===z.DOWN?f=.2:e.act===z.DOWN&&(f=.8),t.x-=h*u*f,t.z-=c*u*f,e.x+=h*u*(1-f),e.z+=c*u*(1-f)}moveOf(t){return this.ch(t).moves[t.mv]}scan(t,e){if(this.S.ph!==zt.FIGHT)return null;let n,r=t.t;if(t.act===z.ATK)n=this.moveOf(t).hits;else if(t.act===z.GETUP&&t.gk>=Ie.KICKM&&t.gk<=Ie.KICKL)n=this.ch(t).get[t.gk].hits;else return null;if(!n)return null;for(let o=0;o<n.length;o++){let a=n[o];if(r<a.i||r>=a.i+a.a||t.hit>>o&1)continue;let l=this.touch(t,e,a.caps[r-a.i],a);if(l)return{h:a,i:o,p:l,m:t.act===z.ATK?this.moveOf(t):this.ch(t).get[t.gk],mv:t.mv}}return null}body(t){let e=this.ch(t),i=.1,n=1.62,r=.21,o=.02;if(t.act===z.AIR?(i=t.y+.12,n=t.y+.75,r=.34):t.act===z.DOWN?(i=.08,n=.26,r=.42):this.crouching(t)?(n=1.18,r=.24):t.act===z.SPLAT?(i=t.y,n=t.y+1.5,r=.26):(i+=t.y,n+=t.y),t.act===z.ATK){let a=this.moveOf(t),l=Ue(t.t,a.lean?a.lean.length-1:0);a.lean&&(o=a.lean[l]/1e3),a.crH&&t.t>=a.crH[0]&&t.t<=a.crH[1]&&(n=Ue(n,1.12))}return{y0:i,y1:n,r:r*(e.wide??1),x:this.wx(t,o,0),z:this.wz(t,o,0)}}touch(t,e,i,n){let r=this.body(e),o=null,a=1e9,l=n.wide??0;for(let h=0;h+6<i.length+0;h+=7){let c=this.wx(t,i[h]/1e3,i[h+2]/1e3),u=this.wz(t,i[h]/1e3,i[h+2]/1e3),d=i[h+1]/1e3,f=this.wx(t,i[h+3]/1e3,i[h+5]/1e3),p=this.wz(t,i[h+3]/1e3,i[h+5]/1e3),v=i[h+4]/1e3,m=i[h+6]/1e3+l,g=f-c,y=p-u,_=g*g+y*y,E=_>1e-6?((r.x-c)*g+(r.z-u)*y)/_:0;E=E<0?0:E>1?1:E;let w=c+g*E-r.x,S=u+y*E-r.z,x=Ss(w*w+S*S)-m-r.r,b=d+(v-d)*E,D=0;if(!((e.act===z.AIR||e.act===z.DOWN||e.y>.02)&&(D=b<r.y0?r.y0-b:b>r.y1?b-r.y1:0,D>(e.act===z.DOWN?.3:.42)))&&x<0&&x<a){a=x;let R=Ss(w*w+S*S)||1,A=Ue(R,r.r*.8)/R;o={x:r.x+w*A,y:Oe(r.y0,Ue(r.y1+.05,b)),z:r.z+S*A}}}return o}guard(t,e){if(t.net>0||this.S.ph!==zt.FIGHT||!(t.act<=z.RISE||t.act===z.BLOCK||t.act===z.CBLOCK||t.act===z.GETUP&&t.t>=14&&t.gk!==Ie.KICKM&&t.gk!==Ie.KICKL))return 0;let n=t.inp&$.D,r=this.back(t),o=n?2:r||t.act===z.BLOCK?1:t.act===z.CBLOCK?2:0;return t.wsh>0&&(o=0),o===1?e<=1?1:0:o===2&&e===2?2:0}land(t,e,i){let{h:n,i:r,p:o,m:a,mv:l}=i,h=this.S,c=this.ch(t);if(n.cine&&t.act!==z.ATK)return;let u=this.ix(t),d=this.ix(e);if(e.inv>0||e.hid>0||e.act===z.THROWN||e.act===z.VICTIM||e.act===z.CINE||e.act===z.THROW)return;let f=this.airborne(e),p=e.act===z.ATK?this.moveOf(e):null;if(e.act===z.GETUP&&e.t<10||!f&&e.act!==z.DOWN&&(n.lv===0&&(this.crouching(e)||p&&p.crH&&e.t>=p.crH[0]&&e.t<=p.crH[1])||n.lv===2&&p&&p.crL&&e.t>=p.crL[0]&&e.t<=p.crL[1]||n.lv===2&&e.act===z.SPLAT)||e.act===z.DOWN&&(!(n.gnd||n.lv===2)||e.hp<=0||e.t<6||e.wsh>0)||e.act===z.AIR&&(e.jug>=so||n.lv===0&&e.y<.16||n.lv===2&&e.y>.5))return;t.hit|=1<<r;let v=t.conn===0,m=n.pow;if(p&&p.ctr&&Du(this,e,t,p,n,o))return;if(p&&p.arm&&e.t>=p.arm[0]&&e.t<=p.arm[1]&&n.lv!==2&&!n.unb){this.hurt(e,t,n.d*.7,1),h.freeze=7,t.conn=1,this.emit("armor",{who:d,x:o.x,y:o.y,z:o.z});return}let g=n.unb?0:this.guard(e,n.lv),y=a.tot-a.i0,_=n.push,E=t.fx,w=t.fz;if(g){let rt=Oe(6,y+n.ob);this.set(e,g===2?z.CBLOCK:z.BLOCK,rt),e.hpow=m,e.hdir=n.dir,e.pvx=E*_*.2,e.pvz=w*_*.2,Ti(e.x)>=this.half-.02&&(t.pvx=-E*_*.16),t.conn=Oe(t.conn,2),h.freeze=m>=3?5:3,n.chip&&this.hurt(e,t,Ue(n.d*n.chip,e.hp-1),1),this.emit("block",{who:u,d,x:o.x,y:o.y,z:o.z,pow:m,lv:n.lv,m:l,adv:n.ob,wpn:n.wpn});return}let S=p&&e.t<p.i0+(p.a0??2),x=S?1:0,b=p&&!S?1:0,D=e.act===z.DOWN,R=f||D||e.act===z.SPLAT||e.act===z.HURT&&e.hk===tt.CR;R&&e.jug++;let A=e.cmb;e.cmb++;let F=n.d*(R||A>3?Nu[Ue(12,A)]:1)*(x?1.2:1)*(t.fury?1.1:1);D&&(F*=.6),n.pun&&(b||x)&&(F*=n.pun),F=Oe(1,cg(F+.5)),t.conn=1,this.hurt(e,t,F,0),t.cd>0&&(t.cd=Oe(0,t.cd-12));let C=x&&n.chk!==void 0?n.chk:n.k,I=e.hp<=0,N=n.vx,V=n.vy;e.hpow=m,e.hdir=n.dir,e.htx=o.y,e.net=0,e.nxt=-1;let O=x?1:0;h.freeze=I?14:m>=4?11:m===3?8:m===2?5:3,x&&(h.freeze+=3);let H=x?n.ch:n.oh,G=y+H+(t.act===z.ATK,0);if(n.cine&&!f&&!D){this.beginCine(t,e,c),this.emit("cine",{who:u});return}if(this.emit("hit",{who:u,d,x:o.x,y:o.y,z:o.z,pow:m,lv:n.lv,kind:C,ctr:x,pun:b,jug:R?e.jug:0,m:l,dmg:F,adv:H,ko:I?1:0,wpn:n.wpn,dir:n.dir,n:e.cmb,tot:e.cdmg,nx:E,nz:w}),I){this.kill(e,t,n,E,w);return}if(D){e.act=z.DOWN,e.t=6,e.stun=Oe(e.stun,16),e.wsh=250,e.pvx=E*.03,e.pvz=w*.03;return}if(e.act===z.SPLAT&&C!==tt.KB&&e.jug<so){e.t=0,e.stun=Oe(14,34-e.jug*4),e.wall=2;return}if(f||e.act===z.HURT&&e.hk===tt.CR){this.set(e,z.AIR),e.y=Oe(e.y,.12);let rt=n.slam&&!e.slam,at=Oe(.05,(n.jy??.104)-.0048*e.jug);if(rt)e.slam=2,e.vy=-.16,e.vx=E*.02,e.vz=w*.02,e.hk=tt.SL;else{e.vy=at;let Dt=n.jx??.024;e.vx=E*Dt,e.vz=w*Dt,e.hk=C===tt.KB||m>=4?tt.KB:tt.LA,C===tt.KB&&(e.vx=E*Oe(Dt,N||.075),e.vz=w*Oe(Dt,N||.075),e.vy=.075)}return}let j=this.crouching(e);if(C===tt.LA||C===tt.KB||C===tt.L2||C===tt.SP||C===tt.DN){this.set(e,z.AIR),e.hk=C,e.y=.03,e.jug=e.jug||(C===tt.LA?0:4);let rt=C===tt.LA?[.16,.011]:C===tt.KB?[.084,.082]:C===tt.L2?[.068,.018]:C===tt.SP?[.078,.045]:[.02,.01];C!==tt.LA&&(e.jug=Oe(e.jug,5)),e.vy=V??rt[0];let at=N??rt[1];e.vx=E*at,e.vz=w*at;return}A>0&&(C===tt.ST||C===tt.CR)&&(C=tt.G2),A>2&&(G-=(A-2)*3),C===tt.CR&&(G=58),C===tt.ST&&(G=Oe(G,40)),this.set(e,z.HURT,Oe(8,G)),e.hk=C,e.low=j&&n.lv===2?1:0,e.cr=0,e.pvx=E*_*.22,e.pvz=w*_*.22,Ti(e.x)>=this.half-.02&&(t.pvx=-E*_*.16)}beginCine(t,e,i){let n=i.moves[t.mv],r=this.S;t.act=z.CINE,t.t=0,e.act=z.VICTIM,e.mv=t.mv,e.t=0,e.net=0;let o=n.cine.room,a=this.half,l=t.x,h=l+t.side*o[1],c=l+t.side*o[0],u=Oe(h,c,l),d=Ue(h,c,l);u>a&&(l-=u-a),d<-a&&(l+=-a-d),t.e0=l,t.e1=t.z*.4,t.pvx=e.pvx=t.pvz=e.pvz=0,r.freeze=10;for(let f of r.e)(f.k===5||f.k===4)&&(f.on=f.k===4?2:0)}hurt(t,e,i,n){let r=this.S;if(this.env.train&&this.env.train.hp){t.cdmg+=i,t.hp=Oe(t.hp-i,1),this.env.train.fury&&(t.fury=1);return}if(r.ph!==zt.FIGHT&&r.ph!==zt.BREAK)return;t.hp=Oe(0,t.hp-i),t.cdmg+=i;let o=this.ch(t);!t.fury&&t.hp>0&&t.hp<=o.hp*lg&&(t.fury=1,this.emit("fury",{who:this.ix(t)})),n&&t.hp<=0&&(t.hp=1)}kill(t,e,i,n=0,r=0){let o=this.S;if(o.ph!==zt.FIGHT)return;let a=e&&e.hp<=0;if(i){this.set(t,z.AIR),t.hk=i.k===tt.LA||i.k===tt.L2?i.k:i.pow>=3?tt.KB:tt.SP,t.y=Oe(t.y,.03),t.vy=i.k===tt.LA?.17:.105;let l=i.pow>=3?.07:.045;t.vx=n*l,t.vz=r*l,t.jug=so}o.ph=zt.KO,o.pt=0,o.slowN=3,o.slowC=0,o.win=a?2:this.ix(e),a?(o.p[0].wins=Ue(o.p[0].wins+1,this.env.rounds-(o.p[0].wins===o.p[1].wins?1:0)),o.p[1].wins=Ue(o.p[1].wins+1,this.env.rounds-(o.p[0].wins>=this.env.rounds?1:0))):e.wins++,this.emit("ko",{who:o.win,x:t.x,z:t.z,perfect:!a&&e.hp>=this.ch(e).hp?1:0,match:o.p[0].wins>=this.env.rounds||o.p[1].wins>=this.env.rounds?1:0})}after(){let t=this.S,[e,i]=t.p,{env:n}=this;if(t.time<=0&&!n.train){let r=e.hp/n.ch[0].hp,o=i.hp/n.ch[1].hp;t.ph=zt.KO,t.pt=30,t.win=r>o?0:o>r?1:2,t.win===2?(e.wins<n.rounds-1&&e.wins++,i.wins<n.rounds-1&&i.wins++):t.p[t.win].wins++,this.emit("timeup",{who:t.win})}if(n.train){for(let r of t.p)if(n.train.hp&&r.act<=z.RISE){let o=this.ch(r);r.hp<o.hp&&(r.hp=Ue(o.hp,r.hp+3)),n.train.cd&&(r.cd=Ue(r.cd,30)),n.train.fury?(r.fury=1,r.fin=0):r.fury=0}}}};var dg=["H1","H2","G1","G2","L1","L1","CR","H2","G2","H2","G2","H1","ST"],Qn=s=>s*s*(3-2*s),cl=new Map;function fg(s,t,e){let i=s.id+t.id+e.id;if(!cl.has(i)){let n=t.thr??t.cine;cl.set(i,eo(n.vkeys.map(r=>Zt(...r)),e.st,e.st))}return cl.get(i)}var ll=new Map;function Bu(s,t){let e=s.id+t.id;if(!ll.has(e)){let i=t.cine??t.thr;ll.set(e,eo(i.keys.map(n=>Zt(...n)),s.st,s.st))}return ll.get(e)}var x0=class{constructor(){this.x=0,this.z=0,this.yaw=0,this.h=0,this.pt=0,this.s=-1,this.n=8,this.fx=0,this.fz=0,this.fy=0,this.ox=0,this.oz=0,this.air=!1,this.lift=.06}},cr=class{constructor(t,e,i){this.F=t,this.v=e,this.i=i,this.pose=new Float64Array(ti),this.tmp=new Float64Array(ti),this.blend=new Qr,this.key="",this.clock=Math.random()*60,this.walk=0,this.feet=[new x0,new x0],this.first=!0,this.sp=new Float64Array(6),this.sv=new Float64Array(6),this.guard=0,this.side=0,this.flip=0,this.lx=0,this.lz=0,this.gaze=0,this.dust=[],this.shake=0,this.landY=0}reset(){this.first=!0,this.key="",this.blend=new Qr,this.sp.fill(0),this.sv.fill(0),this.flip=0,this.guard=0}kick(t,e,i){let n=2.2+i*1.7;this.sv[0]+=t*n*(e===1?.5:1),this.sv[1]+=(e===1?1:-1)*n*.8,this.sv[2]+=t*n*.35,this.sv[3]+=t*n*(e===0?1.3:.4),this.sv[4]+=(e===0?-1:.6)*n,this.shake=Math.max(this.shake,i)}pick(t,e,i,n){let{F:r}=this,o=r.A,a=t.t+i,l=this.clock,h=(c,u,d,f=6,p="lock")=>({k:c,tr:u,t:d,bl:f,feet:p});switch(t.act){case k.INTRO:return h("intro",o.intro,Math.max(0,a-(this.i?(n.env.introLen||230)/2:0)),0);case k.WIN:return h("win",o.win,a,14);case k.LOSE:return h("lose",o.lose,a,14);case k.IDLE:return t.net>0?h("net",o.net,l,5,"step"):h("idle",o.idle,l*(t.fury?1.5:1),10,"step");case k.WALKF:return h("wf",t.net>0?o.net:o.walkF,t.net>0?l:this.walk,9,"walk");case k.WALKB:return h("wb",o.walkB,this.walk,9,"walk");case k.CROUCH:return t.t<8?h("ci",o.crouchIn,a,3,"step"):h("cr",o.crouch,l,6,"step");case k.RISE:return h("ri",o.rise,a,4,"step");case k.DASH:return h("df",o.dashF,a*(18/r.dash.len),4,"walk");case k.BDASH:return h("db",o.dashB,a*(22/r.bdash.len),4,"hop");case k.RUN:return h("run",o.run,this.walk,8,"walk");case k.STEPU:return h("su",o.stepU,a*(22/r.step.len),4,"side");case k.STEPD:return h("sd",o.stepD,a*(22/r.step.len),4,"side");case k.ATK:{let c=r.moves[t.mv];return h("a"+t.mv+(t.t<2?"x":""),r.T[c.id],a,4)}case k.THROW:{let c=r.moves[t.mv];return h("T"+t.mv,Bu(r,c),a,4)}case k.CINE:{let c=r.moves[t.mv];return h("C"+t.mv,Bu(r,c),a,0)}case k.THROWN:case k.VICTIM:{let c=n.env.ch[1-this.i],u=c.moves[t.mv];return{...h("V"+t.mv,fg(c,u,r),a,4),vic:1}}case k.BLOCK:return h("bl"+(t.t<2?t.stun:""),o.block,a<7?a:Math.max(7,16-(t.stun-a)),1,"step");case k.CBLOCK:return h("bc"+(t.t<2?t.stun:""),o.blockL,a<7?a:Math.max(7,16-(t.stun-a)),1,"step");case k.HURT:{let c=dg[t.hk]??"H1";t.low&&c==="H1"&&(c="H1c");let u=o[c+(t.hdir<0?"b":"a")],d=t.stun-a,f;if(c==="CR")f=a;else{let p=u.hold;f=a<p?a:d<u.out?p+(100-p)*Qn(1-d/u.out):p}return h("h"+c+t.hdir+(t.t<2?this.hitN:""),u,f,1,"step")}case k.AIR:return{...h("air"+t.hk+(t.t<3?t.jug:""),null,a,t.jug?2:3,"free"),air:1};case k.DOWN:return h("dn"+(t.gk?1:0),t.gk?o.downF:o.down,Math.min(59,a),3,"free");case k.GETUP:{let c=t.gk,u=this.face?1:0;if(c===Ie.KICKM||c===Ie.KICKL){let d=r.moves[r.ix[c===Ie.KICKM?"KM":"KL"]];return h("gk"+c,r.T[d.id],a,8,t.t<9?"free":"lock")}return h("gu"+c,o["get"+c+u],a,5,t.t<12?"free":"lock")}case k.SPLAT:return h("sp"+(t.t<2?t.stun:""),o.splat,t.wall===2&&t.t<2?1:a,2,"free");case k.BREAK:return h("br",o.breakA,a,2,"step");case k.CAUGHT:return h("ca",o.caught,Math.min(47,t.stun>100?4+a%8*.4:a),3,"step");default:return h("idle",o.idle,l,8,"step")}}update(t,e,i,n,r){let{F:o,v:a,tmp:l}=this,h=i.S;this.clock+=r,t.act===k.DOWN?this.face=t.gk:t.act!==k.GETUP&&(this.face=0);let c=t.x,u=t.z,d=t.y;this.first&&(this.lx=c,this.lz=u,this.yy=d);let f=Math.abs(c-this.lx)+Math.abs(u-this.lz)>.6,p=f?0:(c-this.lx)/Math.max(r,.2),v=f?0:(u-this.lz)/Math.max(r,.2);r>0&&(this.vx=ci(this.vx||0,p,.5),this.vz=ci(this.vz||0,v,.5),this.lx=c,this.lz=u),this.side&&t.side!==this.side&&!this.first&&(this.flip=1,this.blend.last=null),this.side=t.side;let m=(this.vx||0)*t.fx+(this.vz||0)*t.fz;this.walk+=Math.abs(m)*r*60/(o.style.stride??1.25);let g=this.pick(t,e,n,i),y=this.pose;if(g.air?this.airPose(y,t,g.t):g0(g.tr,g.t,y),g.vic)y[W.rf]-=0;else{let I=y[W.r],N=y[W.r+1];y[W.rf]-=I,y[W.lf]-=I,y[W.rf+1]-=N,y[W.lf+1]-=N}y[W.r]=y[W.r+1]=0;let _=e&&e.act===k.ATK&&Math.abs(e.x-t.x)<2.4&&e.t<(i.env.ch[1-this.i].moves[e.mv].i0??0)+4,E=t.act===k.WALKB||t.act===k.CROUCH&&t.t>6,w=_&&E?1:0;if(this.guard+=(w-this.guard)*Math.min(1,.4*r),this.guard>.01){let I=t.act===k.CROUCH?o.A.guardLP:o.A.guardP;for(let N=0;N<ti;N++)(N<W.rf||N>=W.g)&&(y[N]+=(I[N]-y[N])*this.guard)}if(g.k!==this.key){!this.first&&g.bl>0?this.blend.start(y,g.bl):(this.blend.last=null,this.blend.t=this.blend.len),this.key=g.k;for(let I of[W.rf,W.lf])if(g.feet!=="free")for(let N=0;N<3;N++)this.blend.off[I+N]=0,this.blend.vel[I+N]=0}this.blend.run(y,r);let{sp:S,sv:x}=this,b=Math.max(1,Math.round(r*2)),D=r/b;for(let I=0;I<b;I++)for(let N=0;N<6;N++)x[N]+=(-S[N]*.1-x[N]*.24)*D,S[N]+=x[N]*D;y[W.c]+=S[0],y[W.c+1]+=S[1],y[W.c+2]+=S[2],y[W.h]+=S[3],y[W.h+1]+=S[4],this.flip>0&&(y[W.turn]+=105*Qn(this.flip),this.flip=Math.max(0,this.flip-r/11));let R=y[W.hl];if(e&&R>0){let I=(e.y+(e.act===k.DOWN?-.9:0))*.7,N=Math.max(.8,Math.abs(e.x-t.x));this.gaze=ci(this.gaze,ne(-Math.atan2(I,N)*57,-38,26),.12*r),y[W.h]+=(o.style.look??-27)*R,y[W.h+1]+=this.gaze*R}let A=(this.clock*1+this.i*77)%210;A<7&&(y[W.eye]=Math.min(y[W.eye],Math.abs(A-3.5)/3.5)),t.hid>0&&(this.first=!0);let F=Math.atan2(-t.fz,t.fx*t.side),C=h.freeze>0&&this.shake>0&&(t.act===k.HURT||t.act===k.AIR||t.act===k.SPLAT||t.act===k.BLOCK||t.act===k.CBLOCK)?Math.sin(h.freeze*2.6)*.004*this.shake:0;return h.freeze<=0&&(this.shake=0),this.stand(y,g,t,c,u,r),a.place(c+C,d,u,F,t.side),this.first=!1,y}airPose(t,e,i){let n=this.F.A,r=e.hk,o=e.vy,a=ne((o+.02)/.13,0,1),l=ne(-(o-.01)/.12,0,1),h=r===tt.KB?n.airKB:r===tt.SP||r===tt.L2?n.airSP:n.airTop,c=ne(1-i/9,0,1);for(let d=0;d<ti;d++){let f=h[d];f+=(n.airUp[d]-f)*Qn(a)*(r===tt.KB?.4:1),f+=(n.airDn[d]-f)*Qn(l),t[d]=f}if(c>0&&e.jug>1)for(let d=0;d<ti;d++)t[d]+=(n.airHit[d]-t[d])*Qn(c)*.9;if(e.slam>=2&&(t[W.b+1]+=e.slam===2?26:-8),r===tt.SP||r===tt.L2){let d=ne(i/22,0,1);t[W.b+2]+=e.hdir*180*Qn(d),t[W.b+1]=ci(t[W.b+1],-84,0)}let u=ne(1-e.y/.35,0,1);t[W.p+1]-=u*.3*Qn(l)}stand(t,e,i,n,r,o){let a=i.side,l=i.fx,h=i.fz,c=Math.max(o,0),u=Math.atan2(-i.fz,i.fx*i.side)*57.29578;this.stepped=0;let d=e.feet==="free"||t[W.air]>.5||i.y>.03||t[W.y]>.03,f=e.feet==="walk",p=this.vx||0,v=this.vz||0,m=Math.hypot(p,v);for(let g=0;g<2;g++){let y=g?W.lf:W.rf,_=this.feet[g],E=this.feet[1-g],w=t[y],S=t[y+1],x=n+l*w-h*a*S,b=r+h*w+l*a*S,D=t[y+2]+u,R=t[y+3];if(this.first||d){_.x=x,_.z=b,_.yaw=D,_.s=-1,_.air=d||R>.012,_.ox=_.oz=0;continue}if(R>.012&&!f){_.air||(_.ox=_.x-x,_.oz=_.z-b,_.oy=_.yaw-D,_.air=!0,_.s=-1);let N=Math.pow(.68,c);_.ox*=N,_.oz*=N,_.oy=(_.oy||0)*N,_.x=x+_.ox,_.z=b+_.oz,_.yaw=D+_.oy}else{_.air&&(_.air=!1,_.s=-1,Math.hypot(_.x-x,_.z-b)<.05&&(_.x=x,_.z=b,_.yaw=D),this.stepped=1);let N=_.s>=0?.5*_.n:1.5*_.n,V=f||e.feet==="side"||e.feet==="hop"?x+ne(p*N,-.34,.34):x,O=f||e.feet==="side"||e.feet==="hop"?b+ne(v*N,-.34,.34):b;if(_.s<0){let H=Math.hypot(x-_.x,b-_.z),G=Math.abs(D-_.yaw),j=f?.07+m*1.6:e.feet==="step"?.085:e.feet==="lock"?.035:.09,rt=E.s>=0,at=H>=Math.hypot(E.lastd||0)-.01||!f;_.lastd=H,(H>j||G>28)&&(!rt||H>.42||e.feet==="lock"&&H>.1)&&at&&(_.s=0,_.n=f?ne(12.5-m*70,5.5,12):e.feet==="lock"?5:ne(6+H*8,6,10),_.fx=_.x,_.fz=_.z,_.fy=_.yaw,_.lift=f?.045+m*1.1:.03+Math.min(.06,H*.2))}if(_.s>=0){_.s+=c/_.n;let H=Math.min(1,_.s),G=Qn(H);_.x=_.fx+(V-_.fx)*G,_.z=_.fz+(O-_.fz)*G,_.yaw=_.fy+(D-_.fy)*G;let j=Math.sin(Math.PI*H);t[y+3]=Math.max(R,_.lift*j),t[y+4]+=28*Math.sin(Math.PI*2*H)*(H<.5?1:.5)*Math.min(1,_.lift*14),f&&(t[W.p+1]+=.008*j),H>=1&&(_.s=-1,this.stepped=1,this.stepAt=[_.x,_.z,m])}}let A=_.x-n,F=_.z-r,C=A*l+F*h,I=(-A*h+F*l)*a;t[y]=C,t[y+1]=I,t[y+2]=_.yaw-u}}};var zu=(s,t,e)=>[s[0]+(t[0]-s[0])*e,s[1]+(t[1]-s[1])*e,s[2]+(t[2]-s[2])*e],y0=class{constructor(){this.eye=[0,1.3,6],this.at=[0,1,0],this.fov=30,this.ang=0,this.t=0,this.mx=0,this.mz=0,this.d=5,this.y=0,this.push=0,this.pv=0,this.sh=0,this.sx=0,this.sy=0,this.shT=0,this.cut=!0,this.roll=0,this.rv=0,this.shot=null,this.bias=0,this.side=1}kick(t,e=1){t*=this.calm??1,this.pv+=.012*t,this.sh=Math.max(this.sh,.012*t),this.shDir=e,this.rv+=e*.0016*t}reset(){this.cut=!0,this.shot=null,this.push=this.pv=this.sh=0}keyed(t,e,i,n){let r=0;for(;r<t.length-1&&e>=t[r+1][0];)r++;let o=t[r],a=t[r+1];a&&a[1].cut&&(a=null);let l=a?ne((e-o[0])/(a[0]-o[0]),0,1):0,h=l*l*(3-2*l),c=a?zu(o[1].eye,a[1].eye,h):o[1].eye,u=a?zu(o[1].at,a[1].at,h):o[1].at,d=a?ci(o[1].fov,a[1].fov,h):o[1].fov;return{eye:[i[0]+c[0]*n,c[1],i[1]+c[2]],at:[i[0]+u[0]*n,u[1],i[1]+u[2]],fov:d}}update(t,e,i,n){this.t+=t/60;let r=this.t,o=e.x<=i.x?e:i,a=o===e?i:e,l=a.x-o.x,h=a.z-o.z,c=Math.hypot(l,h),u=Math.atan2(h,Math.max(l,.3))*.84,d=H=>1-Math.pow(1-H,t),f=this.cut;this.ang=f?u:ci(this.ang,u,d(.12));let p=Math.max(e.y,i.y),v=(e.x+i.x)/2,m=(e.z+i.z)/2,g=n.aspect,y=ne(1.95/g,.92,2.2),_=(ne(3.9+Math.max(0,c-1.3)*1.02,3.9,9)+p*.55)*(g<1.95?y:.96)*(n.tight??1);f?(this.mx=v,this.mz=m,this.d=_,this.y=p):(this.mx=ci(this.mx,v,d(.11)),this.mz=ci(this.mz,m,d(.08)),this.d=ci(this.d,_,d(_>this.d?.1:.045)),this.y=ci(this.y,p,d(.1)));let E=2;for(let H=0;H<E;H++){let G=t/E;this.pv+=(-this.push*.05-this.pv*.22)*G,this.push+=this.pv*G,this.rv+=(-this.roll*.06-this.rv*.2)*G,this.roll+=this.rv*G}this.sh*=Math.pow(.86,t);let w=(n.half??6)-.55*this.d*.32,S=ne(this.mx,-Math.max(.5,w),Math.max(.5,w)),x=Math.sin(r*.9)*.022+Math.sin(r*.37)*.03,b=this.d*(1-this.push),D=this.ang+Math.sin(r*.31)*.012,R=Math.sin(D),A=Math.cos(D),F=[S-R*b+x,1.18+(this.d-3.7)*.1+this.y*.45+Math.sin(r*.7)*.012,this.mz+A*b];this.lift=ci(this.lift??0,n.lift??0,d(.06));let C=[S,.95+(this.d-3.7)*.035+this.y*.5+this.lift,this.mz],I=30;n.shot?(this.shotOn!==n.shot.id&&(this.shotOn=n.shot.id),F=n.shot.eye,C=n.shot.at,I=n.shot.fov*(g<1.6?1.6/g:1),this.blendOut=1):this.blendOut>0&&(this.blendOut=0,this.cut=!0);let N=this.sh,V=(Math.sin(r*91)+Math.sin(r*57+1))*.5*N,O=(Math.sin(r*83+2)+Math.sin(r*47))*.5*N*1.3;this.eye=[F[0]+V,F[1]+O,F[2]],this.at=[C[0]+V*.8,C[1]+O*.8,C[2]],this.fov=I,n.shot||(this.cut=!1)}apply(t,e){t.fov=this.fov,t.aspect=e,t.position.set(...this.eye),t.up.set(Math.sin(this.roll),Math.cos(this.roll),0),t.lookAt(...this.at),t.updateProjectionMatrix(),t.updateMatrixWorld()}};var Mn=Math.random,Pt=(s,t)=>s+(t-s)*Mn(),Hu=(s,t,e)=>s<t?t:s>e?e:s,de={SMOKE:0,SPARK:4,FLARE:5,RING:6,BURST:7,FEATHER:8,LEAF:9,DROP:10,INK:11,CRACK:12,CHIP:13,WISP:14,GLOW:15},pg=`precision highp float; precision highp int;
in vec3 position; in vec4 iA,iB,iC,iD; uniform mat4 viewMatrix,projectionMatrix; uniform vec3 uEye; out vec2 vUv; out vec4 vC; out float vG,vLit; out vec3 vP;
void main(){ // iA xyz size \xB7 iB vel dir xyz stretch \xB7 iC rgba \xB7 iD cell rot glow mode
  vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),u=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
  vec2 q=position.xy; vec3 p=iA.xyz; float c=cos(iD.y),s=sin(iD.y);
  if(iD.w>1.5){ vec2 k=vec2(q.x*c-q.y*s,q.x*s+q.y*c); p+=vec3(k.x,0.,-k.y)*iA.w; }           // flat on the floor
  else if(iB.w>0.){ vec3 d=normalize(iB.xyz); vec3 n=normalize(cross(d,uEye-p)); p+=d*q.x*iA.w*(1.+iB.w)+n*q.y*iA.w; } // drawn out along its flight
  else { vec2 k=vec2(q.x*c-q.y*s,q.x*s+q.y*c); if(iD.w>.5) k.x*=cos(iB.x); p+=(r*k.x+u*k.y)*iA.w; }
  float ce=iD.x; vec2 uv=q*vec2(.5,-.5)+.5; vUv=(vec2(mod(ce,4.),floor(ce/4.))+clamp(uv,.01,.99))/4.; vC=iC; vG=iD.z; vP=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,mg=Vi+Wi+`in vec2 vUv; in vec4 vC; in float vG; in vec3 vP; out vec4 o; uniform sampler2D uAtlas;
void main(){ vec4 t=texture(uAtlas,vUv); float a=t.a*vC.a; if(a<.004) discard; vec3 c=vC.rgb*t.r;
  if(vG<=0.){ vec3 amb=mix(uGround,uSky,.7)+uKeyCol*.42+uRimCol*.10; for(int i=0;i<3;i++){ vec3 d=uPL[i].xyz-vP; float q=dot(d,d); if(uPL[i].w>0.) amb+=uPC[i]*sat(1.-q/(uPL[i].w*uPL[i].w))/(q+.6)*.5; } amb+=uFlash*uFlashCol*.5; c=film(c*amb*(.5+t.r)); c=pow(c,vec3(1./2.2)); o=vec4(c*a,a); }
  else { c=pow(c,vec3(1./1.6)); o=vec4(c*a,0.); }
}`,lr=class{constructor(t,e=900){this.max=e,this.p=[],this.light=t;let i=new gs;i.setAttribute("position",new jt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),i.setIndex([0,1,2,0,2,3]),this.at=["iA","iB","iC","iD"].map(r=>{let o=new ds(new Float32Array(e*4),4);return o.setUsage(Zn),i.setAttribute(r,o),o}),i.instanceCount=0,i.boundingSphere=new Ci(new q,1e4),this.u={uAtlas:{value:null}};let n=new we({glslVersion:Ae,vertexShader:pg,fragmentShader:mg,uniforms:{...t,...this.u},transparent:!0,depthWrite:!1,side:Se,blending:Fn,blendSrc:bi,blendDst:xs,blendEquation:sn,blendSrcAlpha:Nn,blendDstAlpha:bi});this.mesh=new ge(i,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,this.g=i,this.scale=1}async load(t){this.u.uAtlas.value=await wi(t+"assets/fx/atlas.webp",!1)}add(t){this.p.length>=this.max&&this.p.shift(),this.p.push({c:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,d:0,s:.1,gs:0,col:[1,1,1],a:1,l:20,t:0,rot:0,vr:0,glow:0,st:0,m:0,fi:.1,fl:null,tw:Mn()*6,...t})}step(t,e=0){let i=this.p,n=0;for(let c=0;c<i.length;c++){let u=i[c];if(u.t+=t,u.t>=u.l)continue;let d=Math.pow(1-u.d,t);u.vx*=d,u.vy=u.vy*d-u.g*t,u.vz*=d,u.m===1&&(u.tw+=.16*t,u.vx+=Math.sin(u.tw)*9e-4*t),u.x+=(u.vx+e*(u.w??0))*t,u.y+=u.vy*t,u.z+=u.vz*t,u.rot+=u.vr*t,u.s+=u.gs*t,u.gs*=Math.pow(.95,t),u.fl!==null&&u.y<u.fl&&(u.y=u.fl,u.vy*=-.34,u.vx*=.6,u.vz*=.6,u.vr*=.5),i[n++]=u}i.length=n;let[r,o,a,l]=this.at,h=Math.min(n,this.max);for(let c=0;c<h;c++){let u=i[c],d=c*4,f=u.t/u.l,p=(f<u.fi?f/u.fi:1)*(u.glow>0?1-f*f:1-f*f*f);r.array[d]=u.x,r.array[d+1]=u.y,r.array[d+2]=u.z,r.array[d+3]=u.s*(u.sh?1-f:1),o.array[d]=u.m===1?u.tw:u.vx,o.array[d+1]=u.vy,o.array[d+2]=u.vz,o.array[d+3]=u.st*Math.min(3,Math.hypot(u.vx,u.vy,u.vz)*18),a.array[d]=u.col[0],a.array[d+1]=u.col[1],a.array[d+2]=u.col[2],a.array[d+3]=u.a*p,l.array[d]=u.c,l.array[d+1]=u.rot,l.array[d+2]=u.glow,l.array[d+3]=u.m}for(let c of this.at)c.clearUpdateRanges(),c.addUpdateRange(0,h*4),c.needsUpdate=!0;this.g.instanceCount=h}n(t){return Math.max(1,Math.round(t*this.scale))}sparks(t,e,i,n,r,o=[1,.72,.36]){for(let a=0,l=this.n(5+r*7);a<l;a++){let h=Pt(-1.2,1.2),c=Pt(.03,.09+r*.02);this.add({c:de.SPARK,x:t,y:e,z:i,vx:n*Math.cos(h)*c+Pt(-.02,.02),vy:Math.sin(h)*c+.02,vz:Pt(-.05,.05),g:.0028,d:.05,s:Pt(.018,.034),st:2.2,col:o,a:1,l:Pt(9,20+r*4),glow:1,fi:0,fl:.02})}this.add({c:de.FLARE,x:t,y:e,z:i,s:.2+r*.1,gs:.02,col:o,a:.9,l:5+r,glow:1,rot:Mn()*3,fi:0}),this.add({c:de.GLOW,x:t,y:e,z:i,s:.32+r*.16,col:[o[0],o[1]*.8,o[2]*.7],a:.4,l:8+r*2,glow:1,fi:0})}blow(t,e,i,n,r,o=[1,.93,.8]){this.add({c:de.BURST,x:t,y:e,z:i,s:.15+r*.1,gs:.03+r*.012,col:o,a:.95,l:5+r*1.5,glow:1,rot:Mn()*6,fi:0}),r>1&&this.add({c:de.RING,x:t,y:e,z:i,s:.1+r*.03,gs:.035+r*.022,col:o,a:.5,l:8+r*2,glow:1,fi:0});for(let a=0,l=this.n(3+r*2);a<l;a++)this.add({c:de.SMOKE+(a&3),x:t+Pt(-.06,.06),y:e+Pt(-.06,.06),z:i+Pt(-.05,.1),vx:n*Pt(0,.03+r*.008),vy:Pt(-.005,.018),vz:Pt(-.012,.012),d:.09,s:Pt(.06,.12),gs:.012,col:[.8,.77,.72],a:.34,l:Pt(16,30),rot:Mn()*6,vr:Pt(-.03,.03)});for(let a=0,l=this.n(r*4);a<l;a++){let h=Pt(-1.3,1.3),c=Pt(.03,.06+r*.014);this.add({c:de.SPARK,x:t,y:e,z:i,vx:n*Math.cos(h)*c,vy:Math.sin(h)*c,vz:Pt(-.04,.04),g:.001,d:.1,s:Pt(.012,.022),st:1.8,col:o,l:Pt(7,14),glow:1,fi:0})}}dust(t,e,i,n=1,r=[.62,.58,.52],o=.04){for(let a=0,l=this.n(3+5*n);a<l;a++)this.add({c:de.SMOKE+(a&3),x:t+Pt(-.12,.12)*n,y:o+Pt(0,.05),z:e+Pt(-.1,.14),vx:(i?-i*Pt(0,.02):Pt(-.022,.022))*n,vy:Pt(.001,.008)*n,vz:Pt(-.008,.012)*n,d:.06,s:Pt(.06,.13)*(.7+n*.4),gs:.007,col:r,a:.36,l:Pt(24,48),rot:Mn()*6,vr:Pt(-.02,.02),w:.4})}splash(t,e,i=1,n=.02){for(let r=0,o=this.n(5+9*i);r<o;r++){let a=Mn()*6.28,l=Pt(.008,.03)*(.6+i*.7);this.add({c:de.DROP,x:t+Math.cos(a)*.06,y:n,z:e+Math.sin(a)*.05,vx:Math.cos(a)*l,vy:Pt(.02,.055)*(.6+i*.5),vz:Math.sin(a)*l,g:.0042,d:.02,s:Pt(.008,.022),st:.8,col:[1.5,1.7,2],a:.75,l:Pt(14,28)})}this.add({c:de.RING,x:t,y:.015,z:e,s:.1,gs:.02*(.5+i),col:[.5,.62,.8],a:.35,l:22,glow:1,m:2})}feathers(t,e,i,n,r=[.1,.11,.16],o=.05){for(let a=0;a<this.n(n);a++)this.add({c:de.FEATHER,x:t+Pt(-.2,.2),y:e+Pt(-.4,.4),z:i+Pt(-.2,.2),vx:Pt(-o,o),vy:Pt(-.01,o),vz:Pt(-o,o)*.7,g:9e-4,d:.06,s:Pt(.045,.09),col:r,a:1,l:Pt(50,110),rot:Mn()*6,vr:Pt(-.07,.07),m:1,fl:.02,w:.6})}smoke(t,e,i,n,r=.25,o=[.55,.57,.62],a=.03,l=.6,h=50){for(let c=0;c<this.n(n);c++)this.add({c:de.SMOKE+(c&3),x:t+Pt(-.2,.2),y:e+Pt(-.5,.5),z:i+Pt(-.15,.2),vx:Pt(-a,a),vy:Pt(-.004,a*.6),vz:Pt(-a,a)*.6,d:.07,s:Pt(r*.6,r),gs:r*.045,col:o,a:l,l:Pt(h*.6,h),rot:Mn()*6,vr:Pt(-.03,.03),w:.5})}chips(t,e,i,n,r,o=[.5,.46,.4],a=.035,l=.05){for(let h=0;h<this.n(r);h++)this.add({c:de.CHIP,x:t+Pt(-.15,.15),y:e+Pt(-.2,.2),z:i+Pt(-.25,.25),vx:n*Pt(.005,.07),vy:Pt(0,l),vz:Pt(-.03,.05),g:.0045,d:.015,s:Pt(a*.4,a),col:o.map(c=>c*Pt(.7,1.2)),a:1,l:Pt(40,80),rot:Mn()*6,vr:Pt(-.2,.2),fl:.02,fi:0})}},gg="precision highp float;in vec3 position;in vec2 uv;uniform mat4 viewMatrix,projectionMatrix;out vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",vg=`precision highp float;in vec2 v;out vec4 o;uniform vec3 col;uniform float k,time;float h(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}float n(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}
void main(){float a=1.-v.x;float s=n(v.y*34.)*.5+n(v.y*90.+7.)*.3+n(v.y*13.)*.2;float e=smoothstep(0.,.10,v.y)*smoothstep(1.0,.93,v.y);float edge=smoothstep(.72,.96,v.y)*smoothstep(1.,.965,v.y);float st=smoothstep(0.,.05,v.x);float b=a*a*(.05+.62*pow(s,1.6)*(.3+.7*v.y)+edge*1.4)*e*v.y*(.3+.7*st);o=vec4(col*b*k+vec3(1.)*edge*a*a*a*.5*k*st,0.);}`,ro=class{constructor(t=26){this.n=t;let e=new Le;this.pos=new jt(new Float32Array(t*2*3),3).setUsage(Zn),this.uv=new jt(new Float32Array(t*2*2),2).setUsage(Zn),e.setAttribute("position",this.pos),e.setAttribute("uv",this.uv);let i=[];for(let n=0;n<t-1;n++){let r=n*2;i.push(r,r+1,r+2,r+1,r+3,r+2)}e.setIndex(i),this.u={col:{value:new Wt(.8,.9,1)},k:{value:1},time:{value:0}},this.mesh=new ge(e,new we({glslVersion:Ae,vertexShader:gg,fragmentShader:vg,uniforms:this.u,transparent:!0,depthWrite:!1,side:Se,blending:Fn,blendSrc:bi,blendDst:bi,blendSrcAlpha:Nn,blendDstAlpha:bi})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9,this.h=[],this.mesh.visible=!1}push(t,e,i,n){let r=this.h;if(n===0&&r.length){this.draw();return}for(let o of r)o.t+=n;for(;r.length&&r[r.length-1].t>10;)r.pop();i>0&&(r.unshift({a:t,b:e,t:0,on:i}),r.length>14&&r.pop()),this.draw()}draw(){let t=this.h;if(this.mesh.visible=t.length>1,t.length<2)return;let e=this.n,i=t.length-1,n=(r,o,a,l)=>{let h=p=>r[Hu(p,0,i)][l],c=h(o-1),u=h(o),d=h(o+1),f=h(o+2);return[0,1,2].map(p=>.5*(2*u[p]+(d[p]-c[p])*a+(2*c[p]-5*u[p]+4*d[p]-f[p])*a*a+(3*u[p]-c[p]-3*d[p]+f[p])*a*a*a))};for(let r=0;r<e;r++){let o=r/(e-1)*i,a=Math.min(i-1,Math.floor(o)),l=o-a,h=n(t,a,l,"a"),c=n(t,a,l,"b"),u=(t[a].t+(t[a+1].t-t[a].t)*l)/10,d=t[a].on+(t[a+1].on-t[a].on)*l;this.pos.array.set(h,r*6),this.pos.array.set(c,r*6+3);let f=1-(1-Hu(u,0,1))*d;this.uv.array.set([f,0,f,1],r*4)}this.pos.needsUpdate=this.uv.needsUpdate=!0}clear(){this.h.length=0,this.mesh.visible=!1}},xg="precision highp float;in vec3 position,nrm;in vec2 uv;uniform mat4 viewMatrix,projectionMatrix;out vec3 vP,vN;out vec2 v;void main(){vP=position;vN=nrm;v=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",yg=Vi+Wi+`in vec3 vP,vN;in vec2 v;out vec4 o;uniform float kind;uniform vec3 col;
void main(){ vec3 n=normalize(vN); vec3 V=normalize(uEye-vP); vec3 a=col; float me=0.,r=.7; 
 if(kind<.5){ float t=fract(v.y); float side=v.x*2.-1.; float odd=mod(floor(v.y),2.); float hole=smoothstep(.55,.4,abs(side))*smoothstep(.36,.26,abs(t-.5)); if(odd<.5&&hole>.5) discard; if(odd>.5&&abs(side)>.42) discard; me=1.; r=.35; }
 else { float s=fract(v.y*1.6+v.x*1.5); a*=.45+.7*sqrt(max(0.,1.-pow(2.*s-1.,2.))); n=normalize(n+vec3(0.,(s-.5)*.7,0.)); }
 float sh=shadowAt(vP,n); vec3 c=a*(1.-me)*(uKeyCol*sat(dot(n,uKeyDir))*sh+ambient(n)); vec3 h=normalize(uKeyDir+V); c+=uKeyCol*sh*pow(sat(dot(n,h)),mix(12.,50.,me))*mix(.04,.9,me)*mix(vec3(1.),a*2.,me); c+=me*a*envTex(reflect(-V,n),r)*1.6; c+=uRimCol*pow(1.-sat(dot(n,V)),2.5)*.3*(a+.1); o=finish(c,0.); }`,_0=class{constructor(t,e=14,i=.012,n=0,r=[.36,.38,.42]){this.n=e,this.r=i,this.kind=n,this.p=Array.from({length:e},()=>[0,0,0]),this.o=this.p.map(h=>h.slice()),this.first=!0;let o=6;this.S=o;let a=new Le;this.P=new jt(new Float32Array(e*(o+1)*3),3).setUsage(Zn),this.N=new jt(new Float32Array(e*(o+1)*3),3).setUsage(Zn),this.U=new jt(new Float32Array(e*(o+1)*2),2).setUsage(Zn),a.setAttribute("position",this.P),a.setAttribute("nrm",this.N),a.setAttribute("uv",this.U);let l=[];for(let h=0;h<e-1;h++)for(let c=0;c<o;c++){let u=h*(o+1)+c,d=u+o+1;l.push(u,u+1,d,d,u+1,d+1)}a.setIndex(l),this.mat=new we({glslVersion:Ae,vertexShader:xg,fragmentShader:yg,uniforms:{...t,kind:{value:n},col:{value:new Wt(...r)}},side:Se}),this.mesh=new ge(a,this.mat),this.mesh.frustumCulled=!1,this.mesh.visible=!1}set(t,e,i,n,r=.006){let{n:o,p:a,o:l}=this;if(this.first){for(let d=0;d<o;d++){let f=d/(o-1);a[d]=t.map((p,v)=>p+(e[v]-p)*f),l[d]=a[d].slice()}this.first=!1}let c=Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2])*i/(o-1),u=n>0?2:0;for(let d=0;d<u;d++){for(let f=1;f<o-1;f++){let p=a[f],v=[0,1,2].map(m=>(p[m]-l[f][m])*.92);l[f]=p,a[f]=[p[0]+v[0],Math.max(.015,p[1]+v[1]-r*.5),p[2]+v[2]]}a[0]=t.slice(),a[o-1]=e.slice();for(let f=0;f<5;f++)for(let p=0;p<o-1;p++){let v=a[p],m=a[p+1],g=[m[0]-v[0],m[1]-v[1],m[2]-v[2]],y=Math.hypot(...g)||1e-6,_=(y-c)/y,E=p===0?0:p===o-2?1:.5;for(let w=0;w<3;w++)v[w]+=g[w]*_*E,m[w]-=g[w]*_*(1-E)}}a[0]=t.slice(),a[o-1]=e.slice(),this.build()}build(){let{n:t,p:e,S:i,r:n}=this,r=0,o=[0,1,0];for(let a=0;a<t;a++){let l=e[Math.max(0,a-1)],h=e[Math.min(t-1,a+1)],c=[h[0]-l[0],h[1]-l[1],h[2]-l[2]],u=Math.hypot(...c)||1;c=c.map(v=>v/u),Math.abs(c[1])>.95&&(o=[1,0,0]);let d=[o[1]*c[2]-o[2]*c[1],o[2]*c[0]-o[0]*c[2],o[0]*c[1]-o[1]*c[0]],f=Math.hypot(...d)||1;d=d.map(v=>v/f);let p=[c[1]*d[2]-c[2]*d[1],c[2]*d[0]-c[0]*d[2],c[0]*d[1]-c[1]*d[0]];a&&(r+=Math.hypot(e[a][0]-e[a-1][0],e[a][1]-e[a-1][1],e[a][2]-e[a-1][2]));for(let v=0;v<=i;v++){let m=v/i*6.2832,g=Math.cos(m),y=Math.sin(m),_=a*(i+1)+v;for(let E=0;E<3;E++){let w=d[E]*g+p[E]*y;this.P.array[_*3+E]=e[a][E]+w*n,this.N.array[_*3+E]=w}this.U.array[_*2]=v/i*2%1,this.U.array[_*2+1]=r/(n*3.1)}}this.P.needsUpdate=this.N.needsUpdate=this.U.needsUpdate=!0}};var _g=`precision highp float;in vec3 position;in vec4 iR;uniform mat4 viewMatrix,projectionMatrix;uniform vec3 uEye;uniform float uTime,uK;out vec2 v;out float a;
void main(){float t=fract(iR.w+uTime*(1.55+iR.w*.5));vec3 dir=normalize(vec3(-.20,-1.,.05));vec3 p=vec3(iR.x*9.,0.,iR.z*5.5+1.2);p.x+=floor(uEye.x)*.5;p-=dir*(6.5*(1.-t));vec3 n=normalize(cross(dir,uEye-p));float L=.30+.18*iR.y;p+=dir*position.y*L+n*position.x*(.0032+.0016*iR.y)*(.6+length(uEye-p)*.13);v=position.xy;a=(.35+.65*iR.y)*step(iR.w,uK);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,bg="precision highp float;in vec2 v;in float a;out vec4 o;uniform float uFlash;void main(){float k=(1.-abs(v.x))*smoothstep(1.,-.2,abs(v.y));o=vec4(vec3(.42,.50,.64)*k*a*(.26+uFlash*.8),0.);}",wg=(s,t,e=.75)=>{let i=new gs;i.setAttribute("position",new jt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),i.setIndex([0,1,2,0,2,3]);let n=new Float32Array(t*4);for(let o=0;o<t;o++)n.set([Math.random()*2-1,Math.random(),Math.random()*2-1,Math.random()],o*4);i.setAttribute("iR",new ds(n,4)),i.instanceCount=t;let r=new ge(i,new we({glslVersion:Ae,vertexShader:_g,fragmentShader:bg,uniforms:{...s,uK:{value:e}},transparent:!0,depthWrite:!1,side:Se,blending:Fn,blendSrc:bi,blendDst:bi,blendSrcAlpha:Nn,blendDstAlpha:bi}));return r.frustumCulled=!1,r.renderOrder=12,r},Sg=[[-4.7,2.36,-3.45],[0,2.36,-3.45],[4.7,2.36,-3.45]],Gu={name:"Storm Keep",place:"The high terrace, midnight",half:6,depth:1.45,wet:1,rain:1,floor:"stone",step:"wet",music:"keep",wall:"tile",light:{uKeyDir:[-.42,.74,.6],uKeyCol:[1.75,1.95,2.35],uSky:[.24,.3,.42],uGround:[.13,.115,.11],uSide:[.05,.03,.02],uRimDir:[-.55,.45,-.72],uRimCol:[1,1.45,2.3],uRim2Dir:[.65,.35,-.7],uRim2Col:[2.5,1.25,.42],uFogCol:[.05,.066,.098],uFog:[7,.018,1,.16],uExpo:1.18,uEnvK:.95,uFlashCol:[1.5,1.8,2.4],uFlashDir:[-.3,.75,-.5]},grade:{lift:[.004,.008,.02],gain:[1,1,1.05],bloom:.9,sat:1.08,con:.26},setup(s){s.rain=wg(s.L,900),s.root.add(s.rain),s.dep.push(s.rain.geometry,s.rain.material),s.next=6,s.fl=0,s.flq=[],s.shared.uWind.value=1.1},update(s,t,e,i){let n=s.time,r=e&&e.S.last;s.heat=(s.heat??0)+((r?1:0)-(s.heat??0))*.02*t;let o=s.heat;if(s.shared.uWind.value=1.1+o*.7,s.rain.material.uniforms.uK.value=.62+o*.38,s.rain.geometry.instanceCount=Math.round(900*(i?.q?.rain??1)),s.next-=t/60,s.next<=0&&(s.next=(r?3.5:7)+Math.random()*(r?5:10),s.flq=[[0,1],[.09,.15],[.16,.8+Math.random()*.5],[.6,0]],s.fq=0,s.L.uFlashDir.value.set(Math.random()-.5,.8,-.55).normalize(),i?.sound?.("thunder",{d:.4+Math.random()*1.1,v:r?1:.7})),s.flq.length){s.fq+=t/60;let h=0;for(let c=0;c<s.flq.length-1;c++)if(s.fq>=s.flq[c][0]){let u=s.flq[c],d=s.flq[c+1],f=Math.min(1,(s.fq-u[0])/(d[0]-u[0]));h=u[1]+(d[1]-u[1])*f}s.fq>.6&&(s.flq=[]),s.fl=h}else s.fl*=.8;s.L.uFlash.value=s.fl*(i?.q?.calm?.35:1)*.8;let a=s.L.uPL.value,l=s.L.uPC.value;for(let h=0;h<3;h++){let c=.86+.1*Math.sin(n*9+h*4)+.08*Math.sin(n*23+h*7)+.05*Math.sin(n*41+h),[u,d,f]=Sg[h];a[h].set(u,d-.35,f+.5,6),l[h].setRGB(3.6*c,1.85*c,.66*c)}s.shared.uGlowK.value=.92+.08*Math.sin(n*13),o>.05&&(s.L.uRim2Col.value.setRGB(2.5+2.2*o*(.8+.2*Math.sin(n*7)),1.25+.5*o,.42),i&&Math.random()<.28*o*t&&i.fx.add({c:de.SPARK,x:(Math.random()-.3)*9,y:.4+Math.random()*2.4,z:-3+Math.random()*2.5,vx:-.016-Math.random()*.018,vy:.004+Math.random()*.01,vz:.004,d:.004,s:.013,st:.6,col:[1,.46,.12],glow:1,l:90})),i&&Math.random()<.5*t&&i.fx.add({c:de.RING,x:(Math.random()-.5)*9,y:.012,z:-2.4+Math.random()*4,s:.02,gs:.006,col:[.36,.44,.58],a:.3,l:14,glow:1,m:2})},event(s,t,e){if(t.k==="splat"&&!t.ent&&Math.abs(t.x)>5){let i=t.dir<0?"L":"R";s.broke??={};let n=s.broke[i]??0,r=s.parts["tile"+i+(2-n)];e.fx.chips(t.x+t.dir*.3,1.5,-.1-n*1.2,-t.dir,34,[.16,.36,.5],.05,.07),e.sound("tiles",{v:1}),r&&(r.visible=!1,s.broke[i]=n+1)}if(t.k==="round"&&t.n===1){s.broke={};for(let i in s.parts)s.parts[i].visible=!0}t.k==="ko"&&(s.next=0)}};var qi={keep:Gu},Ms=["keep"];var Mg=`precision highp float; precision highp int; in vec3 position,normal; in vec4 tangent; in vec2 uv; in vec2 aM; uniform mat4 viewMatrix,projectionMatrix,modelMatrix; uniform vec3 uLo; uniform float uExt,uTime,uWind,uRefY; out vec3 vP,vN,vT,vB; out vec2 vUv; out float vW;
void main(){ vec3 p=uLo+position*uExt; float w=aM.x; if(w>0.){ float t=uTime; vec3 q=p; float f=sin(t*2.1+q.x*1.7+q.y*1.3)*.5+sin(t*3.7+q.x*3.1-q.y*2.2)*.3+sin(t*6.3+q.y*4.)*.14; p.z+=w*uWind*(f+.35)*.34; p.x+=w*uWind*(.25+f*.18)*.8; p.y+=w*w*uWind*.10*abs(f); }
 vec4 W=modelMatrix*vec4(p,1.); vP=W.xyz; mat3 m=mat3(modelMatrix); vN=m*normal; vT=m*tangent.xyz; vB=cross(vN,vT)*(tangent.w>0.?1.:-1.); vUv=uv; vW=w; W.y*=uRefY; gl_Position=projectionMatrix*viewMatrix*W; }`,Tg=Vi+Wi+`in vec3 vP,vN,vT,vB; in vec2 vUv; in float vW; out vec4 o; uniform sampler2D uA,uN,uL; uniform float uLK,uWetF,uRain,uGlowK,uDim; uniform sampler2D uRefl; uniform float uReflOn; uniform vec2 uRes; uniform vec4 uFoot[4]; uniform vec4 uFire;
void main(){ vec4 A=texture(uA,vUv); vec3 alb=A.rgb; vec4 T=texture(uN,vUv); vec4 lm=texture(uL,vUv); vec3 li=lm.rgb*lm.rgb*uLK; float glow=A.a<.99?0.:0.; vec2 nn=T.xy*2.-1.; float rough=T.z;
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
 rf*=.5+.5*sh; c+=rf; c+=uFlash*uFlashCol*alb*(sat(dot(N,uFlashDir))*1.1+.08+wet*.5*pow(sat(dot(N,normalize(uFlashDir+V))),30.)); float gl=lm.a<.5?1.-lm.a*2.:0.; c+=alb*alb*gl*uGlowK*3.4; c*=uDim; c=fogged(c,vP,d); o=finish(c,gl*uGlowK*.55); }`,Eg="precision highp float;in vec3 position;uniform mat4 viewMatrix,projectionMatrix;out vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+vec3(0.),1.);}",Ag=Vi+Wi+"in vec3 vP;out vec4 o;uniform sampler2D uB,uB2;uniform vec4 uLat;uniform float uBK,uMix;uniform vec3 uCen;void main(){vec3 d=normalize(vP-uCen);float lon=atan(d.x,-d.z);float lat=asin(clamp(d.y,-1.,1.));vec2 uv=vec2((lon-uLat.x)/(uLat.y-uLat.x),1.-(lat-uLat.z)/(uLat.w-uLat.z));uv=clamp(uv,.001,.999);vec4 t=texture(uB,uv);vec3 c=pow(t.rgb,vec3(2.2))*uBK;float l=dot(c,vec3(.33));c+=uFlash*uFlashCol*(c*3.+.05)*smoothstep(-.1,.7,d.y+.2);c=c*c*0.+c;vec3 e=film(c);e=pow(e,vec3(1./2.2));o=vec4(e,smoothstep(.75,1.6,l*uExpo));}",oo=class s{constructor(t,e,i){this.id=t,this.L=e,this.gfx=i,this.root=new en,this.def=qi[t],this.time=0,this.meshes=[],this.live=[],this.dep=[]}async load(t,e,i=4096){let n=`${t}assets/s/${this.id}/`,r=s.v??"",o=0,a=R=>(o++,e?.(o/6),R),l=await fetch(n+"stage.json"+r).then(R=>R.json());this.meta=l;let[h,c,u]=await Promise.all([fetch(n+"mesh.bin"+r).then(R=>R.arrayBuffer()).then(Jr).then(jr).then(a),wi(n+"back.webp"+r,!1,i).then(a),wi(n+"env.webp"+r,!0,512,Gn).then(a)]),{A:d,head:f}=h;this.L.uEnv.value=u;let p={};await Promise.all(f.atlases.map(async R=>{let[A,F,C]=await Promise.all([wi(`${n}${R}a.webp${r}`,!0,i),wi(`${n}${R}n.webp${r}`,!1,i),wi(`${n}${R}l.webp${r}`,!1,i)]);a(),p[R]={a:A,n:F,l:C}}));let v=()=>{let R=new Le;return R.setAttribute("position",new jt(d.pos.a,3,!0)),R.setAttribute("normal",new jt(d.nor.a,3,!0)),R.setAttribute("tangent",new jt(d.tan.a,4,!0)),R.setAttribute("uv",new jt(d.uv.a,2,!0)),R.setAttribute("aM",new jt(d.m.a,2,!0)),R.boundingSphere=new Ci(new q(0,2,0),60),R},m=new jt(d.i.a,1);this.shared={uTime:this.L.uTime,uWind:{value:1},uWetF:{value:this.def.wet??0},uRain:{value:this.def.rain??0},uGlowK:{value:1},uDim:{value:1},uRefl:{value:this.gfx.refl},uReflOn:{value:0},uRes:{value:this.gfx.res},uLK:{value:l.lk},uFire:{value:new he},uFoot:{value:[0,1,2,3].map(()=>new he(0,0,.1,0))}},this.parts={};for(let R of f.parts){let A=v();A.setIndex(m),A.setDrawRange(R.o,R.n);let F=p[R.atlas],C={uLo:{value:new q(...f.lo)},uExt:{value:f.ext},uA:{value:F.a},uN:{value:F.n},uL:{value:F.l}},I=new we({glslVersion:Ae,vertexShader:Mg,fragmentShader:Tg,uniforms:{...this.L,...this.shared,...C},side:Se}),N=new ge(A,I);N.name=R.name,N.frustumCulled=!1,R.pivot&&(N.userData.pivot=R.pivot),this.root.add(N),this.parts[R.name]=N,N.userData.part=R,this.dep.push(A,I)}let[g,y,_,E]=l.back,w=30,S=48,x=[],b=[];for(let R=0;R<=10;R++)for(let A=0;A<=S;A++){let F=g+(y-g)*(A/S),C=_+(E-_)*(R/10);if(x.push(l.cen[0]+Math.sin(F)*Math.cos(C)*w,l.cen[1]+Math.sin(C)*w,l.cen[2]-Math.cos(F)*Math.cos(C)*w),A<S&&R<10){let I=R*(S+1)+A;b.push(I,I+1,I+S+1,I+1,I+S+2,I+S+1)}}let D=new Le;return D.setAttribute("position",new pi(x,3)),D.setIndex(b),this.back=new ge(D,new we({glslVersion:Ae,vertexShader:Eg,fragmentShader:Ag,uniforms:{...this.L,uB:{value:c},uLat:{value:new he(g,y,_,E)},uBK:{value:l.bk??1},uCen:{value:new q(...l.cen)}},side:Se,depthWrite:!1})),this.back.frustumCulled=!1,this.back.renderOrder=-5,this.root.add(this.back),this.dep.push(D,this.back.material),this.tex=[c,u,...Object.values(p).flatMap(R=>[R.a,R.n,R.l])],Su(this.L,this.def.light),this.def.setup?.(this),this}update(t,e,i){this.time+=t/60,this.L.uTime.value=this.time,this.def.update?.(this,t,e,i)}event(t,e){this.def.event?.(this,t,e)}dispose(){for(let t of this.dep)t.dispose();for(let t of this.tex??[])t.dispose();this.def.dispose?.(this)}};var{sin:ei,cos:Ts,min:hr,max:ts,PI:ur,abs:hl}=Math,Kt=Math.random,Tn=s=>s<0?0:s>1?1:s,Es=s=>1-(1-Tn(s))**3;var b0=new Map;function Rg(s,t,e,i){return b0.has(s)||b0.set(s,(async()=>{let n=`${t}assets/p/${s}/`,[r,o,a,l]=await Promise.all([fetch(n+"mesh.bin"+e).then(d=>d.arrayBuffer()).then(Jr).then(jr),wi(n+"a.webp"+e,!0,i),wi(n+"n.webp"+e,!1,i),wi(n+"m.webp"+e,!1,i)]),{A:h,head:c}=r,u=new Le;for(let[d,f,p,v]of[["position","pos",3,1],["normal","nor",3,1],["tangent","tan",4,1],["uv","uv",2,1],["aB","b",4,0],["aW","w",4,1]])u.setAttribute(d,new jt(h[f].a,p,!!v));return u.setIndex(new jt(h.i.a,1)),u.boundingSphere=new Ci(new q,9),{head:c,g:u,a:o,n:a,m:l}})().catch(n=>{throw b0.delete(s),n})),b0.get(s)}var w0=new zi,Vu=new gn,ul=new q,S0=new ye,Wu=new q(1,1,1),dl=class{constructor(t,e,i){this.d=t;let n=t.head.bones.length;this.n=n,this.ix=Object.fromEntries(t.head.bones.map((o,a)=>[o[0],a])),this.par=t.head.bones.map(o=>o[1]?this.ix[o[1]]:-1),this.bind=t.head.bones.map(o=>o[2]),this.rot=t.head.bones.map(()=>[0,0,0]),this.off=t.head.bones.map(()=>[0,0,0]),this.W=t.head.bones.map(()=>new ye),this.buf=new Float32Array(n*12),this.tex=new Hi(this.buf,n*3,1,ai,gi);let r=this.u={uBones:{value:this.tex},uLo:{value:new q(...t.head.lo)},uExt:{value:t.head.ext},uMir:{value:1},uGrow:{value:0},uA:{value:t.a},uN:{value:t.n},uM:{value:t.m},uWet:{value:i},uHit:{value:0},uHitCol:{value:new Wt(1,1,1)},uFury:{value:0},uDark:{value:0},uFade:{value:1},uAlt:{value:0},uTint:{value:new Wt(1,1,1)},uInk:{value:0},uDirt:{value:0}};this.mat=new we({glslVersion:Ae,vertexShader:bs,fragmentShader:Zr,uniforms:{...e,...r},side:Se}),this.dmat=new we({glslVersion:Ae,vertexShader:bs,fragmentShader:m0,uniforms:{...r,uRefY:{value:1}},side:Se,colorWrite:!1}),this.mesh=new ge(t.g,this.mat),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.visible=!1}r(t,e,i,n){let r=this.rot[this.ix[t]];r[0]=e,r[1]=i,r[2]=n}o(t,e,i,n){let r=this.off[this.ix[t]];r[0]=e,r[1]=i,r[2]=n}put(t,e,i,n=1,r=1,o=0,a=0,l=0){for(let u=0;u<this.n;u++){let d=this.bind[u],f=this.par[u],p=this.off[u],v=f>=0?this.bind[f]:[0,0,0];ul.set(d[0]-v[0]+p[0],d[1]-v[1]+p[1],d[2]-v[2]+p[2]),w0.setFromEuler(Vu.set(...this.rot[u],"YZX")),S0.compose(ul,w0,Wu),this.W[u].copy(S0),f>=0&&this.W[u].premultiply(this.W[f]);let m=this.W[u].elements,g=u*12,y=this.buf;for(let _=0;_<3;_++)y[g+_*4]=m[_],y[g+_*4+1]=m[_+4],y[g+_*4+2]=m[_+8],y[g+_*4+3]=m[_+12]-m[_]*d[0]-m[_+4]*d[1]-m[_+8]*d[2]}this.tex.needsUpdate=!0,w0.setFromEuler(Vu.set(o,a,l,"YZX")),S0.compose(ul.set(0,0,0),w0,Wu);let h=this.mesh.matrix.identity();h.multiply(S0);let c=h.elements;for(let u=0;u<3;u++)c[u*4]*=n*r,c[u*4+1]*=n,c[u*4+2]*=n;c[12]=t,c[13]=e,c[14]=i,this.mesh.matrixWorldNeedsUpdate=!0,this.u.uMir.value=r,this.mesh.visible=!0}dispose(){this.mat.dispose(),this.dmat.dispose(),this.tex.dispose()}},Cg="precision highp float;in vec3 position;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;out vec2 v;out vec3 vP;void main(){v=position.xz;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",Lg=Vi+Wi+`in vec2 v;in vec3 vP;out vec4 o;uniform float uK,uSeed,uEnd;void main(){float a=atan(v.y,v.x);float r=length(v);float n=vnoise(v*3.1+uSeed)*.5+vnoise(v*7.+uSeed*2.)*.25;float ed=.62+.26*vnoise(vec2(a*1.9+uSeed,3.))+.12*sin(a*5.+uSeed)+.10*sin(a*11.);float R=r+n*.22-.10;float m=smoothstep(ed*uK,ed*uK-.05,R);float dr=0.;for(int i=0;i<7;i++){float q=hash(vec2(float(i),uSeed))*6.28;float l=.86+.13*hash(vec2(uSeed,float(i)));dr=max(dr,smoothstep(.055,.035,length(v-vec2(cos(q),sin(q))*l*uK)*(1.+hash(vec2(float(i),2.)))));}m=max(m,dr*step(.5,uK));m*=1.-uEnd;if(m<.01)discard;
 vec3 N=normalize(vec3((vnoise(v*9.+vec2(uTime*.7,0.))-.5)*.35,1.,(vnoise(v*9.+vec2(4.,uTime*.6))-.5)*.35));vec3 V=normalize(uEye-vP);vec3 H=normalize(uKeyDir+V);float f=.04+.96*pow(1.-sat(dot(N,V)),5.);vec3 c=vec3(.004,.005,.010)+envTex(reflect(-V,N),.12)*f*1.6+uKeyCol*min(ggx(sat(dot(N,H)),.06),20.)*.05;float rim=smoothstep(ed*uK-.10,ed*uK-.02,R);c+=vec3(.05,.07,.16)*rim*.6;c=film(c);o=vec4(pow(c,vec3(1./2.2))*m,m*.96);}`,Ig=`precision highp float;in vec3 position;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;uniform float uTime,uK,uEnd;out vec3 vP,vL;out float vF;float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(12.98,78.2)),dot(i+vec2(1,0),vec2(12.98,78.2)),dot(i+vec2(0,1),vec2(12.98,78.2)),dot(i+vec2(1,1),vec2(12.98,78.2))))*43758.5);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
void main(){vec3 p=position;float h=p.y;float a=p.x;float q=p.z;float top=(2.15+.35*n(vec2(q*2.2,uTime*2.)))*uK*(1.-uEnd*.9);float cur=h*h;float th=(.34-.16*h)*(1.+uEnd*1.6);vec3 w;w.y=h*top-cur*cur*.28*uK;w.x=a*th+cur*.42*uK+.09*sin(q*5.+uTime*7.+h*5.)*h+.06*n(vec2(q*7.,h*5.-uTime*9.));w.z=q*1.18+.05*sin(h*8.+uTime*9.);w.x+=uEnd*.9*(1.-h);vF=h;vL=vec3(a,h,q);vec4 W=modelMatrix*vec4(w,1.);vP=W.xyz;gl_Position=projectionMatrix*viewMatrix*W;}`,Pg=Vi+Wi+"in vec3 vP,vL;in float vF;out vec4 o;uniform float uK,uEnd;void main(){vec3 N=normalize(cross(dFdx(vP),dFdy(vP)));vec3 V=normalize(uEye-vP);if(dot(N,V)<0.)N=-N;vec2 u=vec2(vL.z*3.+vL.x,vF*2.6+uTime*2.4);float s=vnoise(vec2(u.x*3.,u.y*1.1))*.5+vnoise(vec2(u.x*9.,u.y*2.2))*.3+vnoise(vec2(u.x*23.,u.y*3.7))*.2;N=normalize(N+vec3((s-.5)*.9,.0,(vnoise(u*5.)-.5)*.9));float nv=sat(dot(N,V));float fr=.05+.95*pow(1.-nv,4.);float foam=smoothstep(.50,.72,s+.45*smoothstep(.72,1.,vF)+.35*smoothstep(.22,.0,vF)+.10*abs(vL.z));vec3 deep=vec3(.02,.13,.17);vec3 li=ambient(N)+uKeyCol*(.25+.5*sat(dot(N,uKeyDir)));vec3 c=deep*li*1.6+vec3(.05,.22,.24)*uKeyCol*pow(sat(dot(-V,uKeyDir)*.5+.5),2.)*.5;c+=envTex(reflect(-V,N),.15)*fr*1.3;vec3 H=normalize(uKeyDir+V);c+=uKeyCol*min(ggx(sat(dot(N,H)),.05),20.)*.06;c=mix(c,vec3(.86,.93,.97)*li*1.15,foam);c+=uRimCol*pow(1.-nv,3.)*.35;float a=mix(.80,.97,foam)*smoothstep(1.02,.86,vF+s*.18*(1.-foam))*(1.-uEnd);o=vec4(pow(film(c),vec3(1./2.2))*a,a);}",qu={transparent:!0,depthWrite:!1,blending:Fn,blendSrc:bi,blendDst:xs,blendEquation:sn,blendSrcAlpha:Nn,blendDstAlpha:bi},Dg={kalpe:["log"],shade:["crow"],bourbon:["wall"],emman:["trap"],ken:["net","netd"],harry:["hook"],william:["dog"],calli:[],sniper:[],mae:[],henry:[]},dr=class s{static async load(t,e,i){let n=new Set(i.flatMap(o=>Dg[o.id]??[])),r={};return await Promise.all([...n].map(async o=>{r[o]=await Rg(o,t,s.v??"",e>1024?1024:512)})),s.data={...s.data??{},...r},r}constructor(t,e){this.F=t,this.scene=e,this.group=new en,e.add(this.group),this.pool={},this.crows=[],this.t=0,this.ink=[],this.wave=null,this.wet=(t.stage.def.wet??0)*.45,this.lines=[]}get(t,e){let i=this.pool[t]??=[];for(;i.length<=e;){let n=new dl(s.data[t],this.F.L,this.wet);this.group.add(n.mesh),i.push(n)}return i[e]}mkInk(t){if(!this.ink[t]){let e=new ps(2,2);e.rotateX(-ur/2);let i=new ge(e,new we({glslVersion:Ae,vertexShader:Cg,fragmentShader:Lg,uniforms:{...this.F.L,uK:{value:0},uSeed:{value:t*3.7},uEnd:{value:0}},...qu}));i.renderOrder=2,i.frustumCulled=!1,this.group.add(i),this.ink[t]=i}return this.ink[t]}mkWave(){if(!this.wave){let t=[],e=[];for(let a of[1,-1]){let l=t.length/3;for(let h=0;h<=22;h++)for(let c=0;c<=22;c++){let u=c/22*2-1;if(t.push(a*Math.sqrt(ts(0,1-u**6)),h/22,u),h<22&&c<22){let d=l+h*23+c;e.push(d,d+1,d+22+1,d+1,d+22+2,d+22+1)}}}let o=new Le;o.setAttribute("position",new pi(t,3)),o.setIndex(e),this.wave=new ge(o,new we({glslVersion:Ae,vertexShader:Ig,fragmentShader:Pg,uniforms:{...this.F.L,uK:{value:0},uEnd:{value:0}},side:Se,...qu,depthWrite:!0})),this.wave.frustumCulled=!1,this.wave.renderOrder=4,this.group.add(this.wave)}return this.wave}update(t,e){this.t+=t;let i=this.t/60,n={},r=c=>(n[c]=(n[c]??0)+1,this.get(c,n[c]-1)),{fx:o}=this.F,a=0,l=0,h=s.data??{};this.wave&&(this.wave.visible=!1);for(let c of this.ink)c&&(c.visible=!1);for(let c of e.e){if(!c.k)continue;let u=e.p[c.o],d=e.p[1-c.o],f=c.t,p=c.vx>0?1:c.vx<0?-1:u.side;switch(c.k){case ve.LOG:{if(!h.log)break;let v=r("log"),m=Es(f/7),g=Tn((f-7)/16),y=g*g,_=-u.side*(m*.16+y*1.41),E=f>23?hl(ei((f-23)*.35))*.06*ts(0,1-(f-23)/18):0;v.u.uFade.value=1-Tn((f-66)/14),v.put(c.x+u.side*-0-u.side*-y*.1,E+.13*y+(f<4?(4-f)*.03:0),c.z,1.12,1,0,.5,_),f>=23&&!c.dust&&(c.dust=1);break}case ve.TRAP:{if(!h.trap)break;let v=r("trap"),m=c.on===2&&c.a?Es(f/3):0,g=c.on===1?Es((f-4)/9):1,y=m*1.35+(1-g)*1.2;v.r("jawA",-y,0,0),v.r("jawB",y,0,0),v.u.uFade.value=c.on===2?1-Tn((f-44)/16):1,v.put(c.x,c.on===1?ts(0,.35-f*.05):0,c.z+.02,1.05,1,0,.35,0),c.on===1&&f>14&&(f|0)%80<t&&o.add({c:de.FLARE,x:c.x+.12,y:.07,z:c.z+.14,s:.09,col:c.o?[.6,.8,1]:[1,.8,.45],a:.8,l:16,glow:1});break}case ve.NET:{if(c.on===1||c.on===2){if(!h.net)break;let v=r("net"),m=hr(1,.25+f/14);v.u.uFade.value=c.on===2?1-Tn(f/30):1,c.on===1?v.put(c.x,c.y+.05,c.z,m,p,i*5,0,.12*ei(i*9)):v.put(c.x+p*hr(f,8)*.03,ts(.04,c.y-f*.05),c.z,1,p,0,0,-1.5*Es(f/10))}break}case ve.WALL:{if(!h.wall)break;let v=r("wall"),m=f<40?f:40;for(let g=0;g<5;g++){let y=hl(g-2)*3,_=c.on===1?Es((m-y)/10):1-Tn((f-y*.6)/34)**2,E=c.on===1&&f<30?ei(f*1.3+g)*.012*(1-f/30):0;v.o("s"+g,E,-1.9*(1-_),0),v.r("s"+g,0,0,(g%2?.05:-.04)+(c.on===2?Tn(f/34)*.3*(g%2?1:-1):0))}v.put(c.x,0,c.z,1,1,0,0,0),(c.on===1&&f<14||c.on===2&&f<30)&&Kt()<.8*t&&(o.dust(c.x,c.z+(Kt()-.5)*1.3,0,.9,[.42,.33,.24]),o.chips(c.x,.1,c.z+(Kt()-.5)*1.4,0,2,[.36,.28,.2],.035,.07));break}case ve.DOG:{if(!h.dog)break;let v=r("dog"),m=c.on===3,g=m?u.x<c.x?-1:1:p;if(c.on===2){let y=ei(f*.9);v.r("neck",0,y*.25,.15+y*.1),v.r("head",y*.35,y*.35,-.05),v.r("jaw",0,0,-.1);for(let _ of["R","L"])v.r("f1"+_,0,0,.35+y*.1),v.r("f2"+_,0,0,-.2),v.r("b1"+_,0,0,.45-y*.08),v.r("b2"+_,0,0,-.7);v.r("body",0,y*.12,.1),v.r("chest",0,y*.1,-.05),v.r("tail",0,y*.8,.3),v.put(c.x,0,c.z+.04,1.12,g,0,0,.06+y*.03),Kt()<.12*t&&o.dust(c.x,c.z,0,.3)}else{let y=f*.62,_=Ts(y),E=ei(y);v.r("body",0,0,.16*E),v.r("chest",0,0,-.3*E),v.r("neck",0,0,-.15+.12*E),v.r("head",0,0,.12),v.r("jaw",0,0,c.on===1?-.25-.2*ts(0,E):-.15);for(let[w,S]of[["R",0],["L",.5]])v.r("f1"+w,0,0,.95*ei(y+S)),v.r("f2"+w,0,0,-.75*ts(0,Ts(y+S))),v.r("b1"+w,0,0,.95*ei(y+ur+S)),v.r("b2"+w,0,0,-.3-.7*ts(0,Ts(y+ur+S))),v.r("ear"+w,0,0,-.5-.4*_);v.r("tail",0,.35*ei(y*1.5),.2),v.r("tail2",0,.3*ei(y*1.5-1),.1),v.u.uFade.value=1,v.put(c.x,.05+.07*ts(0,E)+(f<8&&!m?(1-f/8)*.5:0),c.z+.04,1.12,g,0,0,0),E>.9&&Kt()<.3*t&&o.dust(c.x-g*.2,c.z,g,.35,this.F.stage.def.dust)}break}case ve.INK:{let v=this.mkInk(a++);v.visible=!0,v.position.set(c.x,.012+.001*a,c.z),v.scale.set(1.45,1,1.05),v.material.uniforms.uK.value=Es(f/16)*(1+.02*ei(i*2)),v.material.uniforms.uEnd.value=Tn((f-430)/50),Kt()<.08*t&&f<430&&o.add({c:de.WISP,x:c.x+(Kt()-.5)*1.8,y:.06,z:c.z+(Kt()-.5)*1.2,vy:.008,s:.12,gs:.003,col:[.05,.06,.11],a:.5,l:50});break}case ve.HOOK:{if(!h.hook)break;r("hook").put(c.x,c.y??1,c.z+.06,1.15,u.side,c.on===1?i*14:0,0,c.on===2?ur*.9:.05);break}case ve.WAVE:{if(l++)break;let v=this.mkWave();v.visible=!0,v.position.set(c.x,0,c.z),v.scale.set(p,1,1);let m=v.material.uniforms;m.uK.value=Es(f/12)*(c.on===1,1),c.on===1?(m.uEnd.value=0,this.waveK=1):m.uEnd.value=Tn(f/34);let g=c.on===1?1:1-Tn(f/20);for(let y=0;y<o.n(5*g*t);y++)o.add({c:de.SMOKE+(y&3),x:c.x+(Kt()-.3)*.7*p,y:Kt()*.25+(Kt()<.35?1.9:0),z:c.z+(Kt()-.5)*2.2,vx:p*(.03+Kt()*.05),vy:.01+Kt()*.03,g:.0012,d:.03,s:.1+Kt()*.12,gs:.006,col:[1.5,1.75,1.9],a:.42,l:26}),o.add({c:de.DROP,x:c.x+p*(.2+Kt()*.3),y:.3+Kt()*1.7,z:c.z+(Kt()-.5)*2.2,vx:p*(.05+Kt()*.08),vy:.02+Kt()*.05,g:.004,s:.012+Kt()*.02,st:1,col:[1.6,1.9,2.1],a:.85,l:30});break}}}for(let c=0;c<2;c++){let u=e.p[c];if(u.net>0&&h.netd&&this.F.V[c].mesh.visible){let d=r("netd"),f=this.F.V[c],p=f.world("head",[0,0,0]),v=this.F.chars[c].size??1,m=ei(u.net*1.7)*(u.pinp!==u.inp?.05:.012),g=1.6+(f.data.head.meta.hat??0);d.u.uFade.value=hr(1,u.net/14),d.put(p[0]+m*.4,p[1]-1.335*v+(g-1.6),p[2]+.01,v*1.04,1,0,u.net*.004,m)}}for(let c=this.crows.length-1;c>=0;c--){let u=this.crows[c];u.t+=t;let d=u.t/u.l;if(d>=1){this.crows.splice(c,1);continue}if(d<0||!h.crow)continue;let f=u.path(d),p=u.path(hr(1,d+.02)),v=p[0]-f[0],m=p[1]-f[1],g=p[2]-f[2],y=Math.hypot(v,m,g)||1,_=r("crow"),E=u.t*u.sp+u.ph,w=ei(E)*(u.glide?.25:1);for(let[S,x]of[["R",1],["L",-1]])_.r("w1"+S,-x*w*.85,0,0),_.r("w2"+S,-x*(ei(E-.9)*.75),x*.15*Ts(E),0);_.r("tail",0,0,.1*w),_.u.uFade.value=hr(1,hr(d,1-d)*9),_.put(f[0],f[1]+w*-.02,f[2],u.s,1,0,Math.atan2(-g,v),Math.asin(m/y))}for(let c in this.pool)for(let u=n[c]??0;u<this.pool[c].length;u++)this.pool[c][u].mesh.visible=!1}crow(t,e,i=1,n={}){this.crows.push({path:t,l:e,s:i,t:-(n.wait??0),sp:.62+Kt()*.2,ph:Kt()*6,glide:0,...n})}burst(t,e,i,n,r=1){for(let o=0;o<n;o++){let a=Kt()*ur*2,l=.2+Kt()*.9,h=2.6+Kt()*2.4,c=Ts(a)*h*r,u=ei(a)*h*.55*r,d=1.2+l*2.2,f=(Kt()-.5)*1.6;this.crow(p=>[t+c*p+ei(p*5)*.2*f,e+d*p*(.4+.6*p),i+u*p+ei(p*4)*.3*f],52+Kt()*26,1+Kt()*.35,{wait:Kt()*4})}}gather(t,e,i,n,r=34){for(let o=0;o<n;o++){let a=Kt()*ur*2,l=2.2+Kt()*1.6,h=Ts(a)*l,c=-hl(ei(a))*l*.6,u=.8+Kt()*1.4;this.crow(d=>{let f=1-d*d;return[t+h*f,e+u*f+ei(d*6)*.1,i+c*f]},r+Kt()*10,1.1)}}event(t){let{fx:e}=this.F,i=(r,o)=>this.F.sound(r,o),n=this.F.stage.def;switch(t.k){case"decoy":e.smoke(t.x,.9,t.z,14,.3),e.smoke(t.bx,.9,t.z,16,.32),e.chips(t.x,.8,t.z+.1,this.F.sim.S.p[t.who].side,16,[.45,.33,.2],.03,.05);for(let r=0;r<9;r++)e.add({c:de.LEAF,x:t.x+(Kt()-.5)*.5,y:.6+Kt(),z:t.z+Kt()*.3,vx:(Kt()-.5)*.04,vy:.02,g:8e-4,d:.05,s:.05,m:1,l:90,col:[.6,.5,.25],rot:Kt()*6,vr:.05,fl:.02});i("smoke",{x:t.x}),i("wood",{x:t.x});break;case"vanish":e.feathers(t.x,.9,t.z,22),e.smoke(t.x,.9,t.z,9,.3,[.1,.11,.15]),this.burst(t.x,.7,t.z,e.n(11)),i("crows",{x:t.x});break;case"appear":if(t.ink){e.splash(t.x,t.z,1.2);for(let r=0;r<22;r++)e.add({c:de.DROP,x:t.x,y:.1+Kt()*.9,z:t.z+.1,vx:(Kt()-.5)*.09,vy:Kt()*.07,vz:(Kt()-.3)*.05,g:.004,s:.014+Kt()*.024,st:.8,col:[.02,.022,.04],a:.95,l:34});i("ink",{x:t.x})}else e.feathers(t.x,1,t.z,16),e.smoke(t.x,.9,t.z,7,.28,[.1,.11,.15]),i("crow",{x:t.x});break;case"spawn":{let r={2:"trapset",3:"net",4:"earth",5:"bark",6:"ink",7:"reel",8:"wave"}[t.ent];if(r&&i(r,{x:t.x}),t.ent===ve.WALL&&this.F.cam.kick(2.4),t.ent===ve.WAVE&&this.F.cam.kick(2.5),t.ent===ve.INK)for(let o=0;o<24;o++){let a=Kt()*6.28;e.add({c:de.DROP,x:t.x,y:.1,z:t.z,vx:Ts(a)*.06*Kt(),vy:.02+Kt()*.05,vz:ei(a)*.04,g:.004,s:.015+Kt()*.03,st:.8,col:[.02,.022,.04],a:.95,l:34})}break}case"trap":e.sparks(t.x,.12,t.z+.12,0,2,[1,.8,.5]),e.dust(t.x,t.z,0,.9,n.dust),this.F.cam.kick(2),i("trap",{x:t.x}),i("hurt",{x:t.x,id:this.F.chars[t.d].id,pow:3});break;case"net":i("netted",{x:t.x});break;case"bite":e.blow(t.x,t.y,t.z+.1,1,1),this.F.cam.kick(1.2),i("bite",{x:t.x}),i("hurt",{x:t.x,id:this.F.chars[t.d].id,pow:2});break;case"hook":e.sparks(t.x,t.y,t.z+.14,-1,1.5,[.8,.9,1]),this.F.cam.kick(1.6),i("hooked",{x:t.x});break;case"wave":e.splash(t.x,t.z,3),this.F.cam.kick(3.5),i("splash",{x:t.x}),i("hurt",{x:t.x,id:this.F.chars[t.d].id,pow:3});break}}each(t){for(let e in this.pool)for(let i of this.pool[e])i.mesh.visible&&t(i,e)}casters(){let t=[];return this.each((e,i)=>{i!=="crow"&&t.push({mesh:e.mesh,mat:e.dmat})}),t}reset(){this.crows.length=0}dispose(){this.scene.remove(this.group);for(let t in this.pool)for(let e of this.pool[t])e.dispose();for(let t of this.ink)t&&(t.geometry.dispose(),t.material.dispose());this.wave&&(this.wave.geometry.dispose(),this.wave.material.dispose())}};var Xi={url:"",v:""},Fg=[1,.8,.48],Ng=[1,.94,.84],M0=class{constructor(t,e){this.g=t,this.snd=e??(()=>{}),this.L=t.L,this.cam=new y0,this.fx=new lr(this.L),this.trails=[new ro,new ro],this.V=[],this.A=[],this.flash=[0,0],this.dim=0,this.bars=0,this.zoom=0,this.black=0,this.q=t.q,this.ev=[],this.t=0,this.shotSide=1,this.kills=0}sound(t,e){this.snd(t,e??{})}async load(t,e,i,n){this.dispose();let r=[0,0,0,0],o=p=>v=>{r[p]=v,n?.((r[0]+r[1]+r[2]*1.4+r[3]*.4)/3.8)},a=this.g.q.tex;Si.base=Xi.url,Si.v=Xi.v,oo.v=Xi.v,dr.v=Xi.v;let l=new oo(i,this.L,this.g),[h,c]=await Promise.all([Si(t[0].art??t[0].id,Math.min(2048,a),o(0)),Si(t[1].art??t[1].id,Math.min(2048,a),o(1)),l.load(Xi.url,o(2),a),this.fx.u.uAtlas.value?1:this.fx.load(Xi.url).then(()=>o(3)(1)),dr.load(Xi.url,a,t)]);this.chars=t,this.stage=l;let u=this.g.scene;u.add(l.root),this.V=[h,c].map((p,v)=>new or(p,this.L,{size:t[v].size??1,alt:e[v]??0})),this.A=this.V.map((p,v)=>new cr(t[v],p,v));for(let p of this.V)u.add(p.mesh);for(let p of this.trails)u.add(p.mesh);u.add(this.fx.mesh),this.ropes=this.V.map((p,v)=>{let m=t[v].rope??{},g=new _0(this.L,m.n??16,m.r??.013,m.kind??0,m.col);return u.add(g.mesh),g}),this.props=new dr(this,u);let d=l.def.grade??{},f=this.g.post.final.uniforms;f.bloom.value=d.bloom??.85,f.sat_.value=d.sat??1.06,f.con.value=d.con??.22,f.lift.value.set(...d.lift??[0,0,0]),f.gain.value.set(...d.gain??[1,1,1]),this.sat=f.sat_.value;for(let p of this.V)p.u.uWet.value=(l.def.wet??0)*.45;this.ready=!0,this.warm()}warm(){let t=this.g.scene;for(let e of this.trails)e.mesh.visible=!0;this.fx.g.instanceCount=1;try{this.g.r.compile(t,this.g.cam)}catch{}}dispose(){if(!this.stage)return;let t=this.g.scene;t.remove(this.stage.root,this.fx.mesh);for(let e of this.V)t.remove(e.mesh),e.dispose();for(let e of this.trails)t.remove(e.mesh),e.clear();for(let e of this.ropes)t.remove(e.mesh);this.props.dispose(),this.stage.dispose(),this.stage=null,this.fx.p.length=0,this.ready=!1}attach(t){this.sim=t,this.low=0;for(let e of this.A)e.reset();this.cam.reset(),this.fx.p.length=0;for(let e of this.trails)e.clear();this.dim=0,this.bars=0,this.shot=null,this.hits=0}seg(t,e,i){let n=this.V[t],r=n.rig,o=l=>n.toWorld(l);if(e==="tip"){let l=[i[W.x],i[W.x+1]+i[W.y],i[W.x+2]],h=r.P[r.ix[this.chars[t].rope?.from??"handL"]];return[o(h.map((c,u)=>c+(l[u]-c)*.62)),o(l)]}if(e.startsWith("wpn")){let l=e[3],h=n.data.head.meta.wpn?.[e.length>4?e.slice(3):l];if(!h)return null;let c=r.arm[l].T,u=r.arm[l].X,d=f=>o(r.point("wpn"+l,[c[0]*f+u[0]*h.x,c[1]*f+u[1]*h.x,c[2]*f+u[2]*h.x]));return[d(h.y0+(h.y1-h.y0)*(h.tr??.25)),d(h.y1)]}let a=e[e.length-1];if(e.startsWith("foot")||e.startsWith("shin")){let l=r.point("foot"+a,[.12,-.04,0]);return[o(r.point("shin"+a,[0,-.12,0])),o(l)]}return e.startsWith("hand")||e.startsWith("fore")?[o(r.point("fore"+a,[0,0,0])),o(r.point("wpn"+a,[.06,0,0]))]:[o(r.point("chest")),o(r.point("head",[.1,.25,0]))]}update(t,e=0){let{sim:i,V:n,stage:r,fx:o}=this,a=i.S;this.t+=t;let l=a.slowN>1?1/a.slowN:1,h=a.freeze>0?0:l,c=t*(a.freeze>0?.12:l);this.fx.scale=this.g.q.parts;let u=i.ev.splice(0);for(let p of u)this.event(p);let d=a.p[0].act===k.THROW||a.p[0].act===k.CINE?[1,0]:[0,1],f=[];for(let p of d){let v=a.p[p],m=a.p[1-p],g=this.A[p],y=n[p],_=g.update(v,m,i,h?e*h:0,h?t*h:0);f[p]=_;let E=v.act===k.CINE?this.chars[p].moves[v.mv].cine.hide:null,w=!(v.hid>0&&v.act===k.ATK)&&!(E&&E.some(I=>v.t>=I[0]&&v.t<I[1]));y.mesh.visible=w;let S={};if(v.act===k.THROW||v.act===k.CINE){let N=this.chars[p].moves[v.mv].hold??{},V=n[1-p];S.grabL=y.toLocal(V.world(...N.L??["chest",[.12,.06,.06]])),S.grabR=y.toLocal(V.world(...N.R??["armL",[0,-.08,0]]))}y.wind[0]=.5*r.shared.uWind.value*y.side,y.update(_,c,S,0),this.chars[p].live&&this.chars[p].live(this,p,v,_,c),this.flash[p]=Math.max(0,this.flash[p]-(a.freeze>0?.06:.09)*t);let x=y.u;x.uHit.value=this.flash[p],x.uFury.value=ci(x.uFury.value,v.fury&&v.hp>0&&a.ph===zt.FIGHT?1:0,.05*t),x.uInk.value=ci(x.uInk.value,v.ink>0?1:0,.06*t),v.fury&&v.hp>0&&a.ph===zt.FIGHT&&Math.random()<.35*t&&o.add({c:de.SPARK,x:v.x+(Math.random()-.5)*.6,y:v.y+.2+Math.random()*1.2,z:v.z+(Math.random()-.3)*.4,vy:.012+Math.random()*.012,d:.01,s:.014,st:.9,col:this.chars[p].glow??[1,.62,.2],glow:1,l:36});let b=this.trails[p],D=0,R=null;if(v.act===k.ATK||v.act===k.GETUP){let I=v.act===k.ATK?this.chars[p].moves[v.mv]:v.gk===3||v.gk===4?this.chars[p].get[v.gk]:null;if(I?.hits)for(let N of I.hits){let V=N.wpn||N.at[0]==="tip"?6:4;v.t>=N.i-V&&v.t<=N.i+N.a+2&&(D=(N.wpn?1:N.at[0]==="tip"?.8:.42)*Math.min(1,(v.t-N.i+V+1)/V),R=this.seg(p,N.at[0],_))}}else v.act===k.CINE&&(R=this.seg(p,this.chars[p].moves[v.mv].hits[0].at[0],_),D=.7);if(R&&w){b.u.k.value=1;let I=this.chars[p].glow??[.7,.85,1];b.u.col.value.setRGB(I[0],I[1],I[2]),b.push(R[0],R[1],D,h?t*h:0)}else b.h.length&&b.push(null,null,0,t);let A=this.ropes[p],F=_[W.x+3],C=this.chars[p].rope;if(F>.02&&w){let I=y.toWorld([_[W.x],_[W.x+1]+_[W.y],_[W.x+2]]),N=y.world(C?.from??"handL",C?.off??[0,0,0]);A.mesh.visible||(A.first=!0);let V=N.map((O,H)=>O+(I[H]-O)*Math.min(1,F));A.set(N,V,C?.slack??1.04,t*(h||.1)),A.mesh.visible=!0}else A.mesh.visible=!1;if(g.stepped&&v.y<.02&&w&&a.ph!==zt.MATCH){let I=g.stepAt??[v.x,v.z,0];this.step(I[0],I[1],I[2]>.045?1:.5,p)}for(let I=0;I<2;I++){let N=y.world(I?"footL":"footR",[.04,-.06,0]);r.shared.uFoot.value[p*2+I].set(N[0],N[2],.13+ne(N[1],0,1)*.3,w?ne(1-N[1]*1.6,0,1)*.9:0)}}this.props.update(t*(a.freeze>0?.1:l),a),o.step(t*(a.freeze>0?.35:l),.01*r.shared.uWind.value),r.update(t,i,this),this.camera(t,a)}step(t,e,i,n){let r=this.stage.def;this.sound("step",{x:t,v:i*.5*(this.chars[n].style.weight??1),k:r.step}),r.wet?this.fx.splash(t,e+.05,.25*i):i>.8&&this.fx.dust(t,e,0,.4,r.dust)}camera(t,e){let[i,n]=e.p,r=null,o=this.g.post.final.uniforms,a=0,l=0,h=e.ph===zt.READY?1.08:1,c=this.g.aspect||2,u=(d,f,p,v,m,g,y=26)=>{let _=e.p[d],E=_.side;return{id:f,eye:[_.x+E*Math.cos(g)*p,v,_.z+Math.sin(g)*p],at:[_.x+E*.05,m,_.z],fov:y}};if(e.ph===zt.INTRO){let d=kg(this.sim)/2,f=e.pt<d?0:1,p=(e.pt-f*d)/d,v=1-(1-p)*(1-p);a=.09;let m=this.chars[f].hgt??1;r=p<.42?{...u(f,"i"+f,3.5-v*.45,.42+v*.35,.8*m+v*.06,.95-v*.25,30)}:{...u(f,"j"+f,3.35-v*.45,1*m+.1,1.06*m,.55+v*.35,27)}}else if(e.p.some(d=>d.act===k.CINE)){let d=i.act===k.CINE?0:1,f=e.p[d],p=this.chars[d].moves[f.mv];a=.1,l=.62,p.cine.cam&&(r={id:"c"+d,...this.cam.keyed(p.cine.cam,f.t,[f.e0,f.e1],f.side)})}else if(e.p.some(d=>d.act===k.THROW))h=.8;else if(e.ph===zt.KO||e.ph===zt.OVER||e.ph===zt.MATCH){let d=e.p.findIndex(f=>f.act===k.WIN);if(d>=0){let f=e.p[d],v=1-(1-ne(f.t/170,0,1))**3,m=this.chars[d].hgt??1;r=u(d,"w",3.5-v*1.15,.72+v*.35,.86*m+v*.14,1.15-v*.35,28),a=e.p[d].wins>=this.sim.env.rounds?.07:0}else e.slowN>1||e.pt<26?h=.72:h=.9}else i.act===k.IDLE&&i.fin&&i.t<5&&(h=1);this.bars+=(a-this.bars)*Math.min(1,.12*t),this.dim+=(l-this.dim)*Math.min(1,.1*t),this.stage.shared.uDim.value=1-this.dim,o.bars.value=this.bars>.002?this.bars:0,o.hit.value=Math.max(0,o.hit.value-.1*t),o.flash.value=Math.max(0,o.flash.value-.05*t)*(this.calm?.8:1),o.dark.value=this.black,o.time.value=this.t/60,this.tight=ci(this.tight??1,h*(this.low?1.1:1)*(this.thumbs?1.06:1),Math.min(1,.1*t)),this.cam.update(t,i,n,{aspect:c,shot:r,tight:this.tight,half:this.sim.half,lift:e.ph===zt.READY||e.ph===zt.FIGHT&&e.pt<30?.1:this.low?.2:0}),this.cam.apply(this.g.cam,c),this.L.uEye.value.copy(this.g.cam.position)}project(t,e,i){let n=new q(t,e,i).project(this.g.cam);return[n.x*.5+.5,n.y*.5+.5]}event(t){let{fx:e,cam:i,V:n,chars:r,stage:o}=this,a=this.g.post.final.uniforms,l=o.def,h=c=>r[c];switch(t.k){case"hit":{let c=t.who,u=t.d,d=this.sim.S,f=t.nx??d.p[c].side,p=t.pow;if(this.flash[u]=p>=3?.42:.26,this.A[u].kick((t.dir??1)*1,t.lv??1,p),t.wpn&&e.sparks(t.x-f*.06,t.y,t.z+.12,f,p,r[c].spark??Fg),(!t.wpn||p>=3)&&e.blow(t.x-f*.04,t.y,t.z+.14,f,p,Ng),i.kick(p,f),p>=3||t.ctr){a.hit.value=p>=4?1:.55;let v=this.project(t.x,t.y,t.z);a.hitP.value.set(v[0],v[1])}if((t.ko||t.cine&&p>=5)&&(a.flash.value=.55),t.ctr&&e.add({c:de.RING,x:t.x,y:t.y,z:t.z+.15,s:.15,gs:.09,col:[1,.45,.15],a:.9,l:14,glow:1,fi:0}),l.wet&&p>=2)for(let v=0;v<8*p;v++){let m=Math.random()*6.3;e.add({c:de.DROP,x:t.x,y:t.y,z:t.z+.1,vx:Math.cos(m)*.03+f*.02,vy:Math.sin(m)*.03+.02,vz:.01,g:.003,s:.008+Math.random()*.012,st:1,col:[1.3,1.5,1.8],a:.7,l:20})}h(u).shed&&h(u).shed(e,t,f),this.sound("hit",{x:t.x,pow:p,w:t.wpn,lv:t.lv,ctr:t.ctr,ko:t.ko,by:r[c].id,on:r[u].id,thr:t.thr}),t.ko||this.sound("hurt",{x:t.x,id:r[u].id,pow:p});break}case"block":{let c=this.sim.S.p[t.who].side;e.sparks(t.x-c*.18,t.y,t.z+.14,-c,t.wpn?1.4:.6,t.wpn?[.8,.9,1]:[.9,.85,.75]),this.A[t.d].shake=1,i.kick(t.pow*.45,c),this.sound("block",{x:t.x,pow:t.pow,w:t.wpn});break}case"armor":e.blow(t.x,t.y,t.z+.15,1,2,[1,.8,.45]),this.flash[t.who]=.4,i.kick(1.5),this.sound("block",{x:t.x,pow:3});break;case"land":{let c=t.hard;e.dust(t.x,t.z,0,.8+c*.7,l.dust??[.5,.52,.56]),l.wet&&e.splash(t.x,t.z,.9+c*.7),c>=1&&i.kick(1+c,1),c>=2&&(e.add({c:de.CRACK,x:t.x,y:.013,z:t.z,s:.75,col:[.03,.03,.035],a:.85,l:320,m:2,rot:Math.random()*6,fi:.004}),e.chips(t.x,.1,t.z,0,12,l.chip??[.45,.46,.5],.03,.08)),this.sound("land",{x:t.x,v:.6+c*.3,k:l.step});break}case"splat":i.kick(4,t.dir),e.dust(t.x-t.dir*.25,t.z,t.dir,1.2,l.dust,1),e.chips(t.x-t.dir*.2,t.y,t.z,-t.dir,14,l.chip??[.45,.46,.5],.03),this.flash[t.who]=.4,this.sound("wall",{x:t.x,k:l.wall});break;case"grab":this.sound("grab",{x:this.sim.S.p[t.who].x});break;case"break":e.blow(t.x,1.1,t.z+.1,1,2,[.8,.9,1]),i.kick(1.5),this.sound("break",{x:t.x});break;case"dash":case"step":{let c=this.sim.S.p[t.who];e.dust(c.x,c.z,t.b?-c.side:c.side,.6,l.dust),l.wet&&e.splash(c.x,c.z,.5),this.sound("dash",{x:c.x,k:l.step});break}case"start":{let c=r[t.who].moves[t.m],u=c.hits?.[0];u&&this.sound("swing",{x:this.sim.S.p[t.who].x,id:r[t.who].id,w:u.wpn,pow:u.pow,at:Math.max(0,u.i-5)/60,tip:u.at[0]==="tip"}),(u&&u.pow>=2||c.sk||c.thr)&&this.sound("shout",{x:this.sim.S.p[t.who].x,id:r[t.who].id,pow:u?.pow??2,at:Math.max(0,(u?.i??10)-7)/60,sk:c.sk});break}case"fury":{let c=this.sim.S.p[t.who],u=r[t.who].glow??[1,.6,.2];e.add({c:de.RING,x:c.x,y:.9,z:c.z,s:.3,gs:.1,col:u,a:.8,l:26,glow:1}),e.add({c:de.GLOW,x:c.x,y:.9,z:c.z,s:1.1,col:u,a:.6,l:30,glow:1}),this.sound("fury",{x:c.x,id:r[t.who].id});break}case"ko":a.flash.value=.5,i.kick(5),this.sound("ko",t);break;case"cine":a.flash.value=.7,this.sound("finish",t);break;case"finstart":{let c=this.sim.S.p[t.who];e.add({c:de.FLARE,x:c.x+c.side*.1,y:1.45,z:c.z+.3,s:.6,gs:.03,col:r[t.who].glow??[1,.8,.4],a:1,l:20,glow:1}),this.sound("finready",{x:c.x});break}case"round":for(let c of this.A)c.reset();this.cam.reset(),e.p.length=0;for(let c of this.trails)c.clear();this.props.reset();break}this.props.event(t),o.event(t,this),this.on?.(t)}render(){let{g:t,stage:e,V:i}=this,n=t.r,r=this.L;n.info.reset();let o=this.sim.S,a=i.filter(d=>d.mesh.visible),l=(o.p[0].x+o.p[1].x)/2,h=(o.p[0].z+o.p[1].z)/2,c=ne(1.5+Math.abs(o.p[0].x-o.p[1].x)*.5,1.9,5);t.shadow.render(n,[...a.map(d=>({mesh:d.mesh,mat:d.dmat})),...this.props.casters()],l,.8,h,c);let u=e.def.wet>0&&t.q.refl>0;if(e.shared.uReflOn.value=u?1:0,u){let d=t.reflRT;n.setRenderTarget(d),n.clear(!0,!0,!1),r.uCov.value=1,r.uRefY.value=-1;let f=r.uEye.value.y;r.uEye.value.y=-f,e.shared.uReflOn.value=0;let p=e.shared.uRefl.value;if(e.shared.uRefl.value=r.uEnv.value,t.q.reflSet)for(let v of e.root.children)v.userData.part&&v.name!=="floor"&&v.visible&&n.render(v,t.cam);for(let v of a)v.mesh.material=v.rmat,n.render(v.mesh,t.cam),v.mesh.material=v.mat;r.uCov.value=0,r.uRefY.value=1,r.uEye.value.y=f,e.shared.uReflOn.value=1,e.shared.uRefl.value=p}n.setRenderTarget(t.post.main),n.clear(!0,!0,!1),n.render(t.scene,t.cam),t.post.run(null),this.calls=n.info.render.calls,this.tris=n.info.render.triangles}},kg=s=>s.env.introLen||230;var Ug="precision highp float;in vec3 position;uniform mat4 viewMatrix,projectionMatrix;out vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",Og=Vi+Wi+"in vec3 vP;out vec4 o;uniform sampler2D uRefl;uniform vec2 uRes;uniform vec4 uSpot;void main(){vec2 p=vP.xz;float r=length(p-uSpot.xy);float n=vnoise(p*3.)*.5+vnoise(p*11.)*.3+vnoise(p*31.)*.2;vec3 V=normalize(uEye-vP);float nv=sat(V.y);float ring=smoothstep(.012,.006,abs(r-uSpot.z))+smoothstep(.006,.003,abs(r-uSpot.z*1.06))*.7;float an=atan(p.y-uSpot.y,p.x-uSpot.x);float tick=smoothstep(.5,.42,abs(fract(an*24./PI)-.5)*2.)*smoothstep(uSpot.z*1.08,uSpot.z*1.085,r)*smoothstep(uSpot.z*1.125,uSpot.z*1.12,r);vec3 alb=vec3(.020,.019,.022)*(.6+.8*n);float sh=shadowAt(vP,vec3(0.,1.,0.));float pool=exp(-r*r*.42);vec3 c=alb*(uSky*1.4+uKeyCol*pool*(.25+.75*sh)*3.4);vec3 g=vec3(.75,.50,.18);c+=g*max(ring,tick*.55)*(.10+pool*.55*(.4+.6*sh))*uKeyCol*.5;vec2 s=gl_FragCoord.xy/uRes+vec2((n-.5)*.012,0.);vec4 m=texture(uRefl,s)*.4+texture(uRefl,s+vec2(0.,.010))*.2+texture(uRefl,s-vec2(0.,.010))*.2+texture(uRefl,s+vec2(0.,.022))*.1+texture(uRefl,s-vec2(0.,.022))*.1;m.rgb/=max(m.a,.02);float fr=.06+.94*pow(1.-nv,4.);c=mix(c,pow(m.rgb,vec3(2.2))*.8,m.a*sat(fr*1.4+.10)*(.65+.35*n));c+=uRimCol*fr*.012;o=finish(c,0.);float e=smoothstep(1.6,5.2,r);o.rgb=o.rgb*(1.-e)+vec3(.050,.040,.032)*e*(.55+.5*n);o.a*=uCov>.5?0.:1.;}",Bg="precision highp float;in vec2 v;out vec4 o;uniform float t,asp;uniform vec3 tint;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.;a*=.5;}return s;}void main(){vec2 p=vec2((v.x-.5)*asp,v.y);float s=fb(p*1.7+vec2(t*.03,-t*.015)+fb(p*2.3-t*.02)*.8);float s2=fb(p*4.+vec2(-t*.05,t*.01));vec3 c=vec3(.010,.009,.011)+tint*.055*smoothstep(.25,.9,s)*(.4+.9*v.y)+vec3(.05,.045,.05)*smoothstep(.45,.95,s2)*.35;float sh=0.;for(int i=0;i<3;i++){float a=float(i);float x=p.x-(.15*a-.2)-(1.-v.y)*(.35-.28*a);sh+=smoothstep(.16+.05*a,0.,abs(x))*(.5-.1*a);}c+=tint*sh*v.y*v.y*.10*(.6+.6*s);c*=1.-.45*smoothstep(.4,1.1,length(p-vec2(0.,.5)));vec3 fl=vec3(.0030,.0021,.0015)*(.7+.6*s);c=mix(fl,c,smoothstep(.40,.66,v.y));o=vec4(pow(c,vec3(1./2.2)),0.);}",zg=()=>{let e=new Uint8Array(8192);for(let n=0;n<32;n++)for(let r=0;r<64;r++){let o=(r/64-.5)*2*Math.PI,a=(.5-(n+.5)/32)*Math.PI,l=Math.cos(a)*Math.cos(o),h=Math.sin(a),c=Math.cos(a)*Math.sin(o),u=(p,v,m,g,y)=>{let _=Math.max(0,l*p+h*v+c*m)**g;return y.map(E=>E*_)},d=[.05+.05*h,.05+.05*h,.06+.06*h];for(let p of[u(-.4,.6,.69,14,[1,.9,.72]),u(.8,.3,-.52,10,[.7,.42,.16]),u(-.75,.25,-.6,12,[.35,.48,.7]),u(.1,-1,0,3,[.06,.05,.04])])d=d.map((v,m)=>v+p[m]);let f=(n*64+r)*4;for(let p=0;p<3;p++)e[f+p]=Math.min(255,Math.max(0,d[p])**(1/2.2)*255);e[f+3]=255}let i=new Hi(e,64,32,ai);return i.colorSpace=ri,i.wrapS=Gn,i.minFilter=rn,i.magFilter=ke,i.generateMipmaps=!0,i.needsUpdate=!0,i},Xu={uKeyDir:[.3,.58,.76],uKeyCol:[3.5,3.2,2.75],uSky:[.34,.34,.38],uGround:[.1,.085,.07],uSide:[.03,.02,.02],uRimDir:[-.6,.4,-.7],uRimCol:[1.1,1.5,2.2],uRim2Dir:[.7,.4,-.6],uRim2Col:[3,1.75,.62],uFogCol:[.01,.01,.012],uFog:[30,0,1,.1],uExpo:1.12,uEnvK:1.15,uFlashCol:[1,1,1],uFlashDir:[0,1,0]},T0=class{constructor(t){this.g=t,this.L=t.L,this.scene=new nn,this.s=[null,null],this.t=0,this.fx=new lr(this.L,200),this.want=[0,0];let e=new Le;e.setAttribute("position",new jt(new Float32Array([-14,0,-10,14,0,-10,14,0,8,-14,0,8]),3)),e.setIndex([0,2,1,0,3,2]),this.spot=new he(0,0,.92,0),this.floor=new ge(e,new we({glslVersion:Ae,vertexShader:Ug,fragmentShader:Og,uniforms:{...this.L,uRefl:{value:t.refl},uRes:{value:t.res},uSpot:{value:this.spot}},side:Se})),this.floor.frustumCulled=!1,this.scene.add(this.floor);let i=new Le;i.setAttribute("position",new jt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.wall=new ge(i,new we({glslVersion:Ae,vertexShader:"precision highp float;in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,.9999,1.);}",fragmentShader:Bg,uniforms:{t:{value:0},asp:{value:2},tint:{value:new Wt(.9,.62,.3)}},depthWrite:!1})),this.wall.frustumCulled=!1,this.wall.renderOrder=-9,this.scene.add(this.wall),this.env=zg(),this.cam={eye:[0,1.05,4.3],at:[0,.86,0],fov:30},this.now=null,this.sim={S:{freeze:0,ph:2},env:{ch:[null,null],introLen:0}}}light(){let t=this.L;for(let i in Xu){let n=Xu[i];if(Array.isArray(n)){let r=t[i].value;r.isVector4?r.set(...n):r.isColor?r.setRGB(...n):r.set(...n),/Dir$/.test(i)&&t[i].value.normalize()}else t[i].value=n}t.uEnv.value=this.env,t.uFlash.value=0;for(let i=0;i<3;i++)t.uPL.value[i].w=0;let e=this.g.post.final.uniforms;e.bloom.value=.9,e.sat_.value=1.06,e.con.value=.26,e.lift.value.set(.004,.004,.008),e.gain.value.set(1.02,1,.98),e.bars.value=e.hit.value=e.flash.value=e.dark.value=e.grey.value=0}async set(t,e,i=0,n={}){let r=++this.want[t];if(!e){this.drop(t);return}Si.base=Xi.url,Si.v=Xi.v;let o=await Si(e.art??e.id,Math.min(2048,this.g.q.tex));if(r!==this.want[t])return;this.drop(t);let a=new or(o,this.L,{size:e.size??1,alt:i});this.scene.add(a.mesh);let l=new cr(e,a,0),h=al().p[0];h.side=n.side??1;{let u=n.yaw??.42;h.fx=h.side*Math.cos(u),h.fz=Math.sin(u)}h.act=n.act??k.INTRO,h.x=n.x??0,h.z=n.z??0,h.hp=100,h.mv=-1;let c=this.s[t]={F:e,v:a,a:l,f:h,o:n,in:0,len:e.A.intro?.len??100};n.at&&(h.t=n.at)}drop(t){let e=this.s[t];e&&(this.scene.remove(e.v.mesh),e.v.dispose(),this.s[t]=null)}play(t,e){let i=this.s[t];i&&(i.f.act=e,i.f.t=0)}update(t){this.t+=t,this.L.uTime.value=this.t/60,this.wall.material.uniforms.t.value=this.t/60;for(let r of this.s){if(!r)continue;let{f:o}=r;o.t+=t,r.in=Math.min(1,r.in+t/14),o.act===k.INTRO&&o.t>r.len&&(o.act=k.IDLE,o.t=0),this.sim.env.ch[0]=r.F;let a=o.t;o.t=a|0;let l=r.a.update(o,null,this.sim,a-(a|0),t);o.t=a,r.v.wind[0]=.25,r.v.update(l,t,{},0),r.v.u.uFade.value=r.in,r.F.show&&r.F.show(this,r,l,t)}let e=this.cam,i=this.now??={eye:[...e.eye],at:[...e.at],fov:e.fov},n=1-Math.pow(.9,t);for(let r=0;r<3;r++)i.eye[r]+=(e.eye[r]-i.eye[r])*n,i.at[r]+=(e.at[r]-i.at[r])*n;i.fov+=(e.fov-i.fov)*n,this.fx.step(t,0)}camera(t){let e=this.g,i=this.now??this.cam,n=this.t/60;t.fov=i.fov*(e.aspect<1.5?1.5/e.aspect:1),t.aspect=e.aspect,t.position.set(i.eye[0]+Math.sin(n*.4)*.05,i.eye[1]+Math.sin(n*.55)*.02,i.eye[2]),t.up.set(0,1,0),t.lookAt(...i.at),this.shift?t.setViewOffset(1e3,1e3/e.aspect,-this.shift*1e3,0,1e3,1e3/e.aspect):t.clearViewOffset(),t.updateProjectionMatrix(),t.updateMatrixWorld(),this.L.uEye.value.copy(t.position)}render(t={}){let{g:e}=this,i=e.r,n=this.L;i.info.reset(),this.camera(e.cam),this.wall.material.uniforms.asp.value=e.aspect;let r=this.s.filter(Boolean),o=r.length?r.reduce((a,l)=>a+l.f.x,0)/r.length:0;if(e.shadow.render(i,r.map(a=>({mesh:a.v.mesh,mat:a.v.dmat})),o,.8,0,r.length>1?2.8:1.7),this.spot.x=o,e.q.refl>0&&!t.alpha){i.setRenderTarget(e.reflRT),i.clear(!0,!0,!1),n.uCov.value=1,n.uRefY.value=-1;let a=n.uEye.value.y;n.uEye.value.y=-a;for(let l of r)l.v.mesh.material=l.v.rmat,i.render(l.v.mesh,e.cam),l.v.mesh.material=l.v.mat;n.uCov.value=0,n.uRefY.value=1,n.uEye.value.y=a}else t.alpha||(i.setRenderTarget(e.reflRT),i.clear(!0,!0,!1));if(t.alpha){i.setRenderTarget(t.alpha),i.clear(!0,!0,!1),n.uCov.value=1;for(let a of r)i.render(a.v.mesh,e.cam);n.uCov.value=0,i.setRenderTarget(null);return}i.setRenderTarget(e.post.main),i.clear(!0,!0,!1),i.render(this.scene,e.cam),e.post.run(null),e.cam.clearViewOffset()}};var Li=0,se=1,qe=2,Ku={F:0,H:1,L:2,G:3,S:4};function Tt(s,t){let e=Float64Array.from(s);for(let i in t){let n=t[i];if(i==="f"){to(e,{f:n});continue}if(i==="air"||i==="hl"||i==="g"||i==="two"||i==="x"){to(e,{[i]:n});continue}let r=W[i];if(typeof n=="number")e[r]+=n;else for(let o=0;o<n.length;o++)e[r+o]+=n[o]||0}return e}var ft=(s,t,e)=>({t:s,e:t,o:{},p:e});function Ge(s,t,e){let i=s.map(n=>Array.isArray(n)?Zt(...n):n).map(n=>n.p?{t:n.t,e:n.e,o:Hg(n.p)}:n);return eo(i,t,e)}function Hg(s){let t={};for(let[i,n]of[["p",3],["b",3],["c",3],["h",3],["rh",3],["re",3],["rw",3],["lh",3],["le",3],["lw",3],["rf",5],["lf",5],["r",2],["g",2]])t[i]=Array.from(s.slice(W[i],W[i]+n));for(let i of["hl","rr","rk","lr","lk","turn","air","sl","vr","vl","gr","gl","kr","kl"])t[i]=s[W[i]];t.f=[s[W.eye],s[W.brow],s[W.mouth]],t.two=[s[W.two],s[W.two+1]],t.two2=[s[W.two2],s[W.two2+1]];let e={};for(let i=0;i<6;i++)e[i]=s[W.x+i];return t.x=e,t.y=s[W.y],t}var Gg=[.3,.34,.46,.7,.95];function E0(s){let t=s.st,e={weight:1,loose:1,arms:1,...s.style},i={...s,hp:s.hp??180,walkF:s.walkF??.03,walkB:s.walkB??.024,run:s.run??.062,dash:{len:16,dist:.95,...s.dash},bdash:{len:20,dist:.92,...s.bdash},step:{len:22,dist:.92,...s.step},cdMax:Math.round((s.cd??12)*60),style:e},n=Object.keys(s.moves),r=Object.fromEntries(n.map((c,u)=>[c,u])),o=n.map(c=>({id:c,...s.moves[c]}));i.cmd=r;let a={};for(let c of o)c.next&&(c.next=Object.entries(c.next).map(([u,d])=>{let[f,p]=d.split("@");if(r[f]===void 0)throw new Error(`${s.id}: no move ${f}`);let v=u.length>1?{f:1,b:2,d:3}[u[0]]:0;return a[f]??=[c,+p],{b:Ku[u[u.length-1]],d:v,i:r[f],at:+p,id:f}}),c.next.sort((u,d)=>d.d-u.d));for(let c of o){let d=!c.hits&&c.lv!==void 0?[c]:c.hits??[];c.hits=d.map((m,g)=>{let y=m.pow??c.pow??(m.d>=24?4:m.d>=17?3:m.d>=10?2:1),_=String([].concat(m.at??"")[0]).startsWith("wpn")?1:0;return{i:m.i,a:m.a??2,lv:m.lv??se,d:m.d,ob:m.ob??c.ob??-6,oh:m.oh??c.oh??4,ch:m.ch??c.ch??(m.oh??c.oh??4)+4,k:m.k??(m.lv===qe?tt.L1:m.lv===Li?y>=3?tt.H2:tt.H1:y>=3?tt.G2:tt.G1),chk:m.chk??c.chk,pow:y,push:m.push??Gg[y],vx:m.vx,vy:m.vy,jx:m.jx,jy:m.jy,slam:m.slam?1:0,gnd:m.gnd?1:0,wide:m.wide??0,dir:m.dir??(g%2?-1:1),pun:m.pun??0,chip:m.chip??c.chip??0,unb:m.unb?1:0,cine:m.cine?1:0,wpn:m.sharp??_,at:[].concat(m.at??c.at??"handR"),r:m.r_??(_?.06:.12)}});let f=c.hits[0];c.i0=f?f.i:c.i??10,c.a0=f?f.a:c.a??2,c.i=c.i??c.i0;let p=c.hits[c.hits.length-1];c.tot=c.tot??(p?p.i+p.a-1+(c.r??18):c.i+(c.a??2)+(c.r??20));for(let m of c.hits)m.rem=c.tot-m.i;let v=c.hits.find(m=>m.k===tt.LA||m.chk===tt.LA);v&&!c.cine&&(c.quick=Math.min(c.tot,v.i+v.a+(c.qr??19))),c.btn=Ku[(c.id.match(/[FHLGS](?=\d*$)/)??["F"])[0]]??0,delete c.lv,delete c.at}i.moves=o,i.names=n,i.ix=r;let l={},h=c=>{if(l[c.id])return l[c.id];let u=c.crouch?i.crouchP:t;if(a[c.id]){let[p,v]=a[c.id],m=g0(h(p),v),g=m[W.r],y=m[W.r+1];m[W.rf]-=g,m[W.lf]-=g,m[W.rf+1]-=y,m[W.lf+1]-=y,m[W.r]=m[W.r+1]=0,m[W.turn]=(m[W.turn]+540)%360-180,Math.abs(m[W.turn])<1&&(m[W.turn]=0),u=m}let d=c.endLow?i.crouchP:t,f=Ge(c.keys,d,u);return f.len<c.tot&&(c.tot=Math.max(c.tot,f.len)),l[c.id]=f,f};i.crouchP=Mi(t,s.crouch??{}),s.crouch||(i.crouchP=Tt(t,{p:[0,-.27,0],b:[0,16,0],c:[0,14,0],rh:[-.04,-.02,0],lh:[-.06,.02,0]}));for(let c of o)h(c);i.T=l,i.A=Vg(i,s,t,e),i.get=[[34],[36],[36],null,null,[32]].map(c=>c?{len:c[0]}:null),i.get[3]=Yu(o[r.KM]),i.get[4]=Yu(o[r.KL]);for(let c in s.get??{})i.get[c].len=s.get[c];return i}function Yu(s){return{len:s.tot,hits:s.hits,tot:s.tot,i:s.i,i0:s.i0,a0:s.a0,id:s.id}}function Vg(s,t,e,i){let n={},r=t.anim??{},o=i.weight,a=s.crouchP,l=(A,F,C=e,I)=>(n[A]=r[A]?Ge(r[A],C,I):Ge(F,C,I),n[A]),h=(A,F,C=e)=>{let I=Ge(r[A]??F,C,C);I.loop=!0,n[A]=I},c=(A,F,...C)=>[ft(0,"io",A),...C,ft(F,"io",A)],u=Math.round(96*(.8+.2*o));h("idle",c(e,u,ft(u*.28,"io",Tt(e,{p:[.004,-.018,0],c:[2,2.5,0],h:[0,1,0],rh:[.004,-.014,.004],lh:[-.004,-.018,0]})),ft(u*.62,"io",Tt(e,{p:[-.006,.006,0],c:[-2,-2.5,0],h:[0,-1,0],rh:[0,.012,0],lh:[.004,.012,0]}))));let d=i.walk??1;h("walkF",c(Tt(e,{b:[6*d,3,0],c:[-8*d,2,2]}),60,ft(15,"io",Tt(e,{p:[.01,.018*d,0],c:[0,3,0]})),ft(30,"io",Tt(e,{b:[-6*d,3,0],c:[8*d,2,-2]})),ft(45,"io",Tt(e,{p:[.01,.018*d,0],c:[0,3,0]})))),h("walkB",c(Tt(e,{b:[-5*d,-2,0],c:[6*d,-3,-1]}),60,ft(15,"io",Tt(e,{p:[-.02,.012,0],c:[0,-3,0]})),ft(30,"io",Tt(e,{b:[5*d,-2,0],c:[-6*d,-3,1]})),ft(45,"io",Tt(e,{p:[-.02,.012,0],c:[0,-3,0]}))));let f=Tt(e,{p:[.05,-.03,0],b:[20,20,0],c:[6,12,0]});h("run",c(Tt(f,{b:[12,0,0],c:[-26,0,3],rh:[-.12,-.06,.04],lh:[.08,.02,0]}),60,ft(15,"io",Tt(f,{p:[0,.035,0]})),ft(30,"io",Tt(f,{b:[-12,0,0],c:[22,0,-3],rh:[.08,.02,0],lh:[-.16,-.06,0]})),ft(45,"io",Tt(f,{p:[0,.035,0]})))),h("crouch",c(a,80,ft(36,"io",Tt(a,{p:[0,-.012,0],c:[2,2,0]})))),n.crouchIn=Ge([ft(0,"io",e),ft(8,"out2",a)],a,e),n.rise=Ge([ft(0,"io",a),ft(10,"out2",e)],e,a),l("dashF",[ft(4,"out3",Tt(e,{p:[.03,-.09,0],b:[8,16,0],c:[4,10,0],rh:[-.06,-.05,.02],lh:[.05,-.02,0]})),ft(11,"io",Tt(e,{p:[.03,-.05,0],b:[4,12,0],c:[2,6,0]})),ft(18,"io",e)]),l("dashB",[ft(3,"out3",Tt(e,{p:[-.05,-.1,0],b:[0,-8,0],c:[0,-10,0],h:[0,4,0]})),ft(11,"io",Tt(e,{p:[-.03,.01,0],b:[0,-10,0],c:[0,-2,0],rh:[.03,.04,0],lh:[.03,.04,0]})),ft(16,"io",Tt(e,{p:[0,-.07,0],c:[0,5,0]})),ft(22,"io",e)]),l("stepU",[ft(4,"out2",Tt(e,{p:[0,-.07,-.05],b:[10,4,-12],c:[16,4,-8]})),ft(13,"io",Tt(e,{p:[0,-.04,-.03],b:[-6,5,-4],c:[-14,5,5]})),ft(22,"io",e)]),l("stepD",[ft(4,"out2",Tt(e,{p:[0,-.07,.05],b:[-10,4,12],c:[-16,4,8]})),ft(13,"io",Tt(e,{p:[0,-.04,.03],b:[6,5,4],c:[12,5,-5]})),ft(22,"io",e)]),n.guardP=Mi(e,{...t.guard??{}});let p=t.guard?n.guardP:Tt(e,{p:[-.03,-.05,0],c:[-4,-4,0],rh:[-.02,.1,-.06],lh:[-.02,.1,.04],h:[0,6,0]});n.guardP=p,n.guardLP=t.guardL?Mi(a,t.guardL):Tt(a,{rh:[.05,-.12,-.05],lh:[.04,-.12,.03],h:[0,6,0]});let v=A=>Ge([ft(2,"out3",Tt(A,{p:[-.05,-.035,0],b:[0,-5,0],c:[-7,-9,0],h:[0,8,0],rh:[-.09,0,0],lh:[-.09,0,0],f:"strain"})),ft(7,"io",Tt(A,{p:[-.02,-.02,0],c:[-3,-3,0],rh:[-.02,0,0],lh:[-.02,0,0]})),ft(16,"io",A)],A,A);n.block=v(p),n.blockL=v(n.guardLP);let m=i.loose,g=i.arms,y=(A,F,C,I=9)=>{for(let N of[1,-1]){let V=F,O=Ge([...C(N),ft(100,"io",V)],V,V);O.ks[O.ks.length-2].e2=1,O.hold=Ge(C(N),V,V).len,O.out=I,n[A+(N>0?"a":"b")]=O}},_=t.hurt??{};y("H1",e,_.H1??(A=>[ft(2,"out3",Tt(e,{hl:.35,p:[-.03,-.01,0],c:[A*16,-10*m,A*4],h:[A*26,-14,A*10],rh:[.02,-.08*g,.05],lh:[-.03,-.05*g,-.05],f:"pain"})),ft(8,"io",Tt(e,{hl:.5,p:[-.04,-.03,0],c:[A*9,-3,A*2],h:[A*14,4,A*5],rh:[0,-.07*g,.02],lh:[-.02,-.05*g,-.02],f:"hurt"}))])),y("H2",e,_.H2??(A=>[ft(3,"out3",Tt(e,{hl:0,p:[-.09,-.02,0],b:[A*14,-8,0],c:[A*34,-22*m,A*10],h:[A*30,-18,A*12],rh:[-.04,-.12*g,.1],lh:[-.12,.02,-.1],f:"pain"})),ft(11,"io",Tt(e,{hl:.2,p:[-.08,-.08,0],b:[A*10,2,0],c:[A*24,12,A*6],h:[A*10,16,0],rh:[-.05,-.16*g,.06],lh:[-.08,-.12*g,-.05],f:"hurt"}))]),13),y("G1",e,_.G1??(A=>[ft(2,"out3",Tt(e,{p:[-.08,-.03,0],b:[0,8,0],c:[A*6,20*m,0],h:[0,8,0],rh:[.06,-.1*g,-.02],lh:[.06,-.1*g,.02],f:"pain"})),ft(8,"io",Tt(e,{p:[-.05,-.06,0],b:[0,6,0],c:[A*4,13,0],h:[0,4,0],rh:[.02,-.12*g,-.03],lh:[0,-.12*g,.03],f:"hurt"}))])),y("G2",e,_.G2??(A=>[ft(3,"out3",Tt(e,{hl:.4,p:[-.16,-.07,0],b:[A*4,18,0],c:[A*8,40*m,0],h:[0,16,0],rh:[.1,-.2*g,-.1],lh:[.12,-.2*g,.1],f:"pain"})),ft(12,"io",Tt(e,{hl:.5,p:[-.12,-.15,0],b:[0,16,0],c:[A*6,34,0],h:[0,10,0],rh:[-.06,-.28*g,-.12],lh:[-.02,-.26*g,.12],f:"hurt"}))]),14),y("L1",e,_.L1??(A=>[ft(2,"out3",Tt(e,{p:[-.02,-.09,A*.03],b:[0,8,A*9],c:[0,12,-A*8],h:[0,10,0],rh:[0,-.06,.05],lh:[0,-.05,-.05],f:"pain"})),ft(8,"io",Tt(e,{p:[-.02,-.06,0],b:[0,6,A*4],c:[0,8,-A*3],f:"hurt"}))])),y("ST",e,_.ST??(A=>[ft(3,"out3",Tt(e,{hl:.2,p:[-.14,0,0],b:[0,-14,0],c:[A*12,-20,A*6],h:[0,-14,0],rh:[-.1,.12,.2],lh:[-.12,.14,-.2],f:"wide"})),ft(14,"io",Tt(e,{hl:.4,p:[-.12,-.06,0],b:[0,-6,A*4],c:[-A*10,-8,-A*6],h:[0,4,0],rh:[-.08,0,.16],lh:[-.08,.04,-.14],f:"hurt"})),ft(24,"io",Tt(e,{hl:.6,p:[-.06,-.07,0],c:[A*6,6,A*3],rh:[-.02,-.08,.05],lh:[-.03,-.06,-.05],f:"hurt"}))]),14),y("H1c",a,A=>[ft(2,"out3",Tt(a,{hl:.4,c:[A*12,-10,A*4],h:[A*18,-10,A*8],f:"pain"})),ft(8,"io",Tt(a,{hl:.6,c:[A*6,2,0],f:"hurt"}))]),n.CRa=n.CRb=Ge(_.CR??[ft(4,"out3",Tt(e,{hl:.1,p:[-.05,-.06,0],b:[0,10,0],c:[8,36,0],h:[0,24,0],rh:[-.02,-.26,-.08],lh:[0,-.24,.08],f:"pain"})),ft(20,"io",Tt(e,{hl:0,p:[-.02,-.34,0],b:[0,12,6],c:[10,40,0],h:[0,26,0],rh:[.02,-.34,0],lh:[.04,-.34,.04],rf:[0,0,0,0,40],f:"hurt"})),ft(36,"io",Tt(e,{hl:0,p:[.05,-.44,0],b:[0,26,8],c:[6,44,0],h:[0,24,0],rh:[.1,-.38,0],lh:[.12,-.36,0],rf:[-.06,0,0,0,62],lf:[-.1,0,0,0,30],f:"shut"})),Zt(58,"in2",{p:[.1,-(s.hipOff??.62),0],b:[0,88,0],c:[0,4,0],h:[20,-4,0],hl:0,air:1,rh:[.3,.1,.24],lh:[.24,.16,-.26],rf:[-.1,.12,0,.12,40],lf:[-.04,-.12,0,.14,40]})],e,e);let E=t.lie??{},w=Mi(e,{hl:0,air:1,turn:0,two:[0],two2:[0],b:[0,-90,0],c:[0,-4,0],h:[12,-6,4],p:[0,-(s.hipOff??.66),0],rh:[-.06,.2,.42],re:[-.2,-1,.5],lh:[-.02,.12,-.42],le:[-.2,-1,-.5],rw:[.02,-.55,.85],lw:[.02,-.5,-.86],rf:[.02,.15,0,.03,20],lf:[.1,-.12,0,.12,10],g:[.55,.45],f:"shut",...E});n.lieP=w;let S=-(s.hipOff??.66)+.34;n.airUp=Tt(w,{p:[0,S+(s.hipOff??.66)-0,0],b:[10,34,0],c:[0,-22,0],h:[0,-20,0],rh:[.1,.1,0],lh:[.12,.12,0],rf:[-.18,0,0,.16,20],lf:[.05,0,0,.2,10],f:"pain"}),n.airTop=Tt(w,{p:[0,S+(s.hipOff??.66),0],b:[6,6,0],c:[0,-18,0],h:[0,-16,0],rh:[-.02,.1,.02],lh:[0,.14,0],rf:[-.08,.02,0,.18,26],lf:[.12,0,0,.26,10],f:"pain"}),n.airDn=Tt(w,{p:[0,S+(s.hipOff??.66)-.05,0],b:[0,-14,4],c:[0,-6,0],h:[0,4,0],rh:[.04,.16,0],lh:[.06,.2,0],rf:[.02,.02,0,.24,20],lf:[.12,0,0,.34,10]}),n.airHit=Tt(n.airTop,{b:[0,26,0],c:[0,34,0],h:[0,20,0],rh:[.22,-.02,-.06],lh:[.24,0,.06],rf:[.16,0,0,.12,0],lf:[.18,0,0,.12,0]}),n.airKB=Tt(n.airTop,{b:[0,40,0],c:[0,24,0],h:[0,14,0],rh:[.36,.02,-.12],lh:[.38,.02,.14],rf:[.26,0,0,0,20],lf:[.2,0,0,0,20],f:"pain"}),n.airSP=Tt(n.airTop,{b:[0,22,0],c:[20,4,14],h:[10,0,0],rh:[.04,-.06,.02],lh:[.02,-.08,0]});let x=Mi(w,{b:[0,88,0],c:[0,-6,0],h:[55,-8,0],p:[0,-(s.hipOff??.66)+.02,0],rh:[.14,.1,.44],rw:[.02,-.55,.85],lh:[.1,.3,-.3],rf:[-.02,.13,0,.02,55],lf:[.02,-.12,0,.05,55],...t.lieF??{}});n.lieF=x,n.down=Ge([ft(0,"io",Tt(w,{p:[0,.03,0],c:[0,8,0],h:[0,-14,0],lf:[.05,0,0,.16,0],f:"pain"})),ft(4,"out2",Tt(w,{p:[0,.035,0],c:[0,-14,0],rh:[.02,.05,.02],lh:[.02,.05,-.02],rf:[0,0,0,.16,0],lf:[0,0,0,.12,0],f:"pain"})),ft(11,"in2",w),ft(60,"io",Tt(w,{h:[-4,2,0]}))],w,w),n.downF=Ge([ft(0,"io",Tt(x,{p:[0,.04,0]})),ft(9,"out2",x),ft(60,"io",Tt(x,{h:[2,0,0]}))],x,x);let b=t.sit??Mi(e,{hl:.6,air:0,p:[-.1,-.5,0],b:[-10,-20,0],c:[-6,24,0],h:[0,4,0],rh:[-.2,-.42,.26],re:[-1,-.2,.4],lh:[.18,-.25,-.18],rf:[.24,.16,-20,0,0],lf:[.4,-.14,5,0,0],f:"strain"}),D=t.kneel??Mi(e,{p:[0,-.36,0],b:[-20,22,0],c:[-6,22,0],h:[0,-8,0],rh:[.1,-.36,.14],lh:[.24,-.2,-.06],rf:[-.26,.14,-20,0,56],lf:[.18,-.11,5,0,0],f:"fierce"}),R=A=>A?x:w;for(let A of[0,1]){n["get0"+A]=Ge(t.rise&&!A?t.rise(w,b,D):A?[ft(7,"io",Tt(x,{p:[-.04,.1,0],b:[0,-14,0],c:[0,-14,0],rh:[.02,-.12,0],lh:[.06,-.14,0]})),ft(20,"io",D),ft(34,"io",e)]:[ft(9,"io",b),ft(20,"io",D),ft(34,"io",e)],e,R(A));for(let[F,C]of[["get1",-1],["get2",1]])n[F+A]=Ge([ft(5,"io",Tt(R(A),{p:[0,.06,0],b:[0,0,C*60],rf:[.1,0,0,.16,0],lf:[.1,0,0,.16,0],c:[0,24,0],rh:[.1,-.06,-.16],lh:[.1,-.06,.16]})),ft(12,"lin",Tt(R(A),{p:[0,.1,0],b:[0,6,C*210],rf:[.2,0,0,.26,0],lf:[.2,0,0,.26,0],c:[0,40,0],rh:[.16,-.06,-.18],lh:[.16,-.06,.18]})),ft(18,"lin",Tt(R(A),{p:[0,.1,0],b:[0,14,C*345],c:[0,30,0],rf:[.2,0,0,.26,0],lf:[.2,0,0,.26,0]})),ft(24,"io",Tt(D,{b:[0,0,C*360]})),ft(36,"io",Tt(e,{b:[0,0,C*360]}))],e,R(A));n["get5"+A]=Ge(t.tech??[ft(6,"out2",Mi(R(A),{p:[-.1,-.3,0],b:[0,A?-150:-170,0],c:[0,40,0],h:[0,30,0],rf:[.24,.12,0,.36,0],lf:[.24,-.12,0,.36,0],rh:[.2,.2,.2],lh:[.2,.2,-.2]})),ft(13,"lin",Mi(R(A),{p:[-.1,-.32,0],b:[0,-275,0],c:[0,46,0],h:[0,34,0],rf:[.22,.12,0,.4,0],lf:[.22,-.12,0,.4,0],rh:[.2,-.1,.14],lh:[.2,-.1,-.14]})),ft(20,"out2",Tt(D,{b:[0,-360,0]})),ft(32,"io",Tt(e,{b:[0,-360,0]}))],e,R(A))}return n.splat=Ge(t.splat??[Zt(2,"out3",{hl:0,p:[-.02,-.02,0],b:[0,-8,0],c:[0,-18,0],h:[0,-24,0],rh:[-.18,.1,.44],lh:[-.18,.06,-.44],rf:[-.02,.18,-30,0,0],lf:[.12,-.16,10,0,0],g:[.4,.4],f:"pain"}),Zt(14,"io",{p:[.02,-.16,0],b:[0,2,0],c:[0,10,0],h:[0,26,0],rh:[-.05,-.3,.34],lh:[-.05,-.32,-.32],f:"shut"}),Zt(46,"io",{p:[.06,-.34,0],b:[0,14,0],c:[0,20,0],h:[0,22,0],rh:[.05,-.4,.24],lh:[.05,-.42,-.22]})],e,e),n.breakA=Ge(t.breakA??[ft(4,"out3",Tt(e,{p:[-.1,-.03,0],b:[0,-10,0],c:[-10,-14,0],rh:[-.08,.14,.18],lh:[-.08,.14,-.18],f:"strain"})),ft(14,"io",Tt(e,{p:[-.05,-.06,0],c:[0,4,0]})),ft(28,"io",e)],e,e),n.net=Ge([ft(5,"out3",Tt(e,{p:[0,-.1,0],c:[10,18,0],h:[0,8,0],rh:[-.14,-.1,-.06],lh:[-.16,-.1,.08],f:"strain"})),ft(12,"io",Tt(e,{p:[0,-.08,.02],c:[-14,14,4],rh:[-.1,-.02,-.04],lh:[-.1,-.06,.06],f:"strain"})),ft(19,"io",Tt(e,{p:[0,-.11,-.02],c:[12,18,-4],rh:[-.16,-.08,-.08],lh:[-.12,0,.08],f:"strain"}))],e,e),n.net.loop=!0,n.caught=Ge([ft(3,"out3",Tt(e,{p:[.02,-.12,0],b:[0,14,0],c:[0,26,0],h:[0,18,0],rh:[.04,-.26,-.04],lh:[0,-.22,0],f:"pain"})),ft(16,"io",Tt(e,{p:[-.02,-.08,0],b:[0,8,6],c:[10,14,0],rh:[.02,-.18,0],lh:[-.04,.02,-.12],f:"hurt"})),ft(32,"io",Tt(e,{p:[0,-.12,0],b:[0,14,-4],c:[-8,22,0],rh:[.04,-.26,-.04],lh:[0,-.22,0],f:"strain"})),ft(48,"io",e)],e,e),n.fury=null,n.intro=Ge(t.intro??[Zt(0,"io",{}),Zt(60,"io",{})],e,t.introFrom?Mi(e,t.introFrom):e),n.win=Ge(t.win??[Zt(60,"io",{})],e,e),n.lose=Ge(t.lose??[ft(30,"io",D),ft(200,"io",Tt(D,{c:[0,6,0],h:[0,14,0]}))],e,e),n}function $u(s,t){for(let e of s.moves){let i=t.m[e.id];if(!i)throw new Error(`not baked: ${s.id} ${e.id}`);e.root=i.root,i.ry&&(e.ry=i.ry),e.lean=i.lean,e.hits.forEach((n,r)=>{n.caps=i.caps[r],n.far=i.far[r]/1e3}),i.thr&&(e.thr.vic=i.thr,e.thr.len=e.thr.len),i.path&&(e.cine.path=i.path,e.cine.room=i.room)}return s}var fl={kalpe:{m:{F:{root:[0,0,0,0,0,0,0,0,0,0,4,0,14,0,33,0,58,0,90,0,130,0,130,0,130,0,130,0,130,0,130,0,130,0,130,0,130,0,130,0,130,0,130,0,130,0,130,0,130,0,130,0,130,0],lean:[14,8,4,2,1,3,10,22,39,61,87,87,87,87,85,81,75,68,59,50,41,33,25,19,15,14,14],caps:[[[632,1176,106,632,1176,106,120,687,1185,121,687,1185,121,120,745,1193,137,745,1193,137,120],[739,1188,142,739,1188,142,120,736,1185,146,736,1185,146,120,733,1182,150,733,1182,150,120]]],far:[855]},F2:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,30,0,60,0,90,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0],lean:[81,81,80,80,80,80,80,80,81,82,86,89,92,93,95,96,96,96,97,95,92,88,82,74,66,58,49,40,32,25,19,15],caps:[[[586,1226,264,1258,1535,567,60,611,1218,198,1325,1528,380,60,630,1202,130,1367,1507,187,60],[646,1173,45,1385,1459,-68,60,651,1151,-15,1369,1413,-252,60,649,1132,-76,1328,1363,-431,60],[634,1106,-165,1233,1288,-662,60,611,1082,-235,1133,1222,-825,60,576,1053,-305,1008,1147,-972,60]]],far:[1435]},F3:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,49,0,97,0,146,0,194,0,243,0,291,0,340,0,340,0,340,0,340,0,340,0,340,0,340,0,340,0,340,0,340,0,340,0,340,0,340,0,340,0,340,0,340,0,340,0,340,0,340,0,340,0,340,0,340,0,340,0,340,0,340,0],lean:[92,87,69,41,13,-6,-12,-32,-47,-51,-45,-30,-13,7,27,44,56,61,56,59,61,62,63,63,63,63,62,60,57,55,51,48,44,40,35,31,27,24,21,18,16,15,14],caps:[[[521,1037,-391,1112,1296,-863,60,539,1030,-363,1140,1276,-831,60,555,1024,-332,1166,1255,-795,60],[578,1023,-280,1203,1230,-736,60,612,1017,-216,1248,1203,-665,60,633,905,-205,1281,1069,-645,60],[642,892,-154,1306,1024,-581,60,642,880,-123,1317,987,-539,60,638,865,-96,1324,946,-500,60]]],far:[1374]},FL:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],lean:[95,95,94,94,93,92,92,91,93,98,107,118,133,149,146,143,141,140,140,139,137,133,129,123,117,110,102,94,86,77,68,60,52,44,37,30,25,20,17,15,14],caps:[[[647,184,287,1380,40,574,60,634,191,340,1313,44,738,60,619,198,388,1235,47,875,60],[598,207,441,1128,50,1019,60,581,214,474,1051,52,1101,60,566,220,502,980,53,1166,60],[548,228,532,898,55,1230,60,536,233,549,847,55,1264,60,527,237,562,806,56,1289,60]]],far:[1430]},FH:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,8,0,18,0,33,0,51,0,73,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,101,0,103,0,107,0,112,0,117,0,124,0,130,0,136,0,143,0,148,0,153,0,157,0,159,0,160,0],lean:[75,67,57,48,41,36,34,35,37,40,45,50,56,62,62,62,62,62,62,62,62,61,59,57,55,52,51,51,50,48,45,42,38,34,30,26,22,19,16,15,14],caps:[[[694,978,9,694,978,9,130,692,976,9,692,976,9,130,690,974,9,690,974,9,130],[688,971,9,688,971,9,130,686,969,9,686,969,9,130,685,968,9,685,968,9,130],[684,966,9,684,966,9,130,683,965,10,683,965,10,130,682,964,10,682,964,10,130]]],far:[824]},H:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,43,0,87,0,130,0,173,0,217,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0],lean:[14,-8,-24,-36,-43,-47,-49,-48,-48,-47,-44,-40,-13,16,47,78,110,142,147,149,150,150,149,146,141,135,127,118,109,98,88,77,66,56,46,37,29,23,18,15,14],caps:[[[631,1198,-23,1392,1415,-140,60,662,1146,-23,1441,1279,-148,60,691,1089,-22,1478,1138,-155,60],[725,1009,-22,1510,944,-162,60,747,946,-21,1520,797,-164,60,765,880,-20,1517,649,-166,60],[782,792,-18,1492,455,-164,60,789,725,-16,1459,313,-160,60,791,658,-13,1414,175,-153,60]]],far:[1570]},H2:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,40,0,80,0,120,0,160,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0],lean:[141,125,112,102,94,90,89,89,89,90,92,93,95,97,99,81,63,48,35,26,26,26,26,26,26,25,25,24,23,22,21,20,19,18,17,16,16,15,15,15,14,14,14,14],caps:[[[690,869,2,1475,795,-133,60,690,930,10,1485,942,-82,60,686,994,23,1478,1094,-25,60],[672,1081,42,1443,1294,55,60,656,1144,57,1398,1438,115,60,636,1204,72,1338,1575,174,60],[603,1282,93,1235,1747,251,60,574,1338,109,1141,1866,307,60,539,1392,125,1035,1974,359,60]]],far:[1535]},HF:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,4,0,16,0,37,0,65,0,102,0,147,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0],lean:[146,136,104,50,-6,-41,-52,-54,-54,-53,-46,-30,-15,-25,-52,-48,-43,-38,-31,-24,-22,-15,-6,3,11,16,20,21,21,21,20,20,19,18,17,17,16,15,15,14,14,14],caps:[[[643,1065,-74,643,1065,-74,130,648,1066,-61,648,1066,-61,130,652,1066,-47,652,1066,-47,130],[658,1067,-29,658,1067,-29,130,662,1067,-15,662,1067,-15,130,666,1068,0,666,1068,0,130],[671,1068,19,671,1068,19,130,674,1068,34,674,1068,34,130,676,1068,49,676,1068,49,130]]],far:[806]},L:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,24,0,48,0,72,0,96,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0],lean:[14,21,26,30,32,33,34,35,35,35,37,39,42,46,51,66,81,96,110,125,125,125,125,125,125,124,121,116,110,103,94,85,76,66,56,47,38,30,24,18,15,14],caps:[[[561,145,239,1356,60,258,60,567,142,203,1360,58,140,60,572,140,167,1354,55,23,60],[576,139,121,1331,52,-128,60,578,140,87,1303,49,-237,60,578,141,55,1267,47,-341,60],[578,145,14,1207,44,-470,60,578,149,-15,1154,41,-559,60,577,154,-43,1096,40,-641,60]]],far:[1410]},LH:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,44,0,88,0,132,0,176,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0],lean:[116,115,111,106,100,94,89,85,84,84,85,87,89,91,94,98,103,109,93,76,60,45,30,30,30,30,30,30,29,28,27,26,25,24,22,21,20,19,18,17,16,16,15,15,15,14,14,14,14],caps:[[[683,807,66,1470,833,-75,60,687,883,66,1471,996,-43,60,685,959,66,1456,1158,-8,60],[675,1059,68,1412,1369,40,60,661,1134,70,1361,1521,79,60,642,1206,74,1295,1666,118,60],[609,1298,81,1186,1845,171,60,578,1364,87,1089,1967,211,60,543,1426,94,980,2077,251,60]]],far:[1521]},fF:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,7,0,22,0,52,0,102,0,176,0,280,0,280,0,280,0,280,0,280,0,280,0,280,0,280,0,280,0,280,0,280,0,280,0,280,0,280,0,280,0,280,0,280,0,280,0,280,0,280,0,280,0,280,0,280,0],lean:[14,0,-12,-20,-26,-30,-31,-31,-27,-18,0,30,76,140,140,140,140,140,140,140,140,140,140,140,137,130,120,107,93,77,62,47,34,23,17,14],caps:[[[690,1082,348,1490,1104,348,60,798,1026,220,1598,1045,220,60,853,975,42,1653,991,42,60],[855,975,42,1654,991,42,60,855,975,41,1655,991,41,60,856,974,40,1656,990,40,60],[857,974,39,1657,990,39,60,858,974,39,1658,990,39,60,859,974,38,1658,990,38,60]]],far:[1708]},fF2:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,20,0,40,0,60,0,80,0,80,0,80,0,80,0,80,0,80,0,80,0,80,0,80,0,80,0,80,0,80,0,80,0,80,0,80,0,80,0,80,0,80,0,80,0,80,0,80,0,80,0,80,0,80,0,80,0,80,0],lean:[140,136,133,130,129,128,127,127,127,127,127,127,128,129,130,130,130,130,130,130,130,130,130,130,130,130,130,130,128,122,114,104,91,78,65,52,40,30,21,16,14],caps:[[[1095,1265,-81,1408,1396,-147,90,1141,1248,-41,1479,1378,-99,90,1186,1231,-1,1550,1360,-50,90],[1168,1219,39,1523,1345,10,90,1154,1210,69,1503,1334,55,90,1140,1201,100,1483,1323,100,90],[1122,1188,140,1457,1309,160,90,1108,1179,170,1437,1298,205,90,1095,1170,200,1417,1287,250,90]]],far:[1640]},fH:{root:[0,0,3,0,13,0,26,0,42,0,58,0,74,0,87,0,97,0,100,0,106,0,126,0,158,0,202,0,260,0,300,0,340,0,380,0,420,0,460,0,500,0,500,0,500,0,500,0,500,0,500,0,500,0,500,0,502,0,504,0,506,0,509,0,513,0,517,0,521,0,526,0,530,0,534,0,539,0,543,0,547,0,551,0,554,0,556,0,558,0,560,0,560,0],lean:[14,11,1,-12,-26,-40,-52,-61,-67,-69,-69,-69,-68,-67,-63,-29,9,49,90,130,167,169,170,171,171,171,171,170,168,163,157,150,142,132,121,109,97,85,73,61,50,40,31,24,19,15,14],caps:[[[652,1094,-68,1403,1278,-274,60,668,1045,-105,1414,1165,-370,60,680,994,-144,1411,1049,-464,60],[690,920,-189,1389,889,-578,60,703,858,-206,1367,761,-641,60,737,828,-201,1360,668,-677,60],[746,785,-251,1302,542,-773,60,740,731,-290,1238,430,-838,60,729,673,-325,1164,317,-895,60]]],far:[1464]},fL:{root:[0,0,5,0,19,0,38,0,60,0,82,0,101,0,115,0,120,0,136,0,179,0,244,0,324,0,414,0,506,0,596,0,676,0,741,0,784,0,800,0,861,0,911,0,950,0,978,0,994,0,1e3,0,1001,0,1004,0,1009,0,1015,0,1022,0,1028,0,1035,0,1041,0,1046,0,1049,0,1050,0,1050,0,1050,0,1050,0,1050,0,1050,0,1050,0,1050,0,1050,0,1050,0,1050,0],lean:[14,12,5,-6,-18,-31,-43,-51,-54,-59,-73,-93,-117,-143,-168,-192,-212,-227,-238,-241,-241,-241,-241,-241,-241,-241,-235,-217,-190,-155,-116,-75,-35,2,31,51,58,57,54,49,43,36,30,24,19,15,14],caps:[[[523,161,-20,523,161,-20,130,523,161,-20,523,161,-20,130,523,161,-20,523,161,-20,130],[523,161,-20,523,161,-20,130,523,161,-20,523,161,-20,130,523,161,-20,523,161,-20,130],[523,161,-20,523,161,-20,130,523,161,-20,523,161,-20,130,523,161,-20,523,161,-20,130],[523,161,-20,523,161,-20,130,523,161,-20,523,161,-20,130,523,161,-20,523,161,-20,130],[523,161,-20,523,161,-20,130,523,161,-20,523,161,-20,130,523,161,-20,523,161,-20,130]]],far:[653]},bF:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],lean:[14,1,-11,-21,-29,-35,-38,-40,-39,-38,-38,-37,-37,-9,19,45,70,70,70,70,70,70,70,70,70,70,70,70,70,69,66,61,56,49,42,35,29,23,18,15,14],caps:[[[1254,1327,-4,1778,1456,-60,90,1312,1285,24,1864,1408,-30,90,1369,1241,51,1950,1360,0,90],[1353,1212,72,1923,1319,33,90,1342,1191,88,1903,1288,58,90,1330,1169,103,1883,1257,83,90],[1314,1140,124,1857,1215,117,90,1302,1119,139,1837,1184,142,90,1290,1097,155,1817,1153,167,90]]],far:[2040]},bH:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,23,0,46,0,69,0,91,0,114,0,137,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0],lean:[14,12,6,-3,-13,-23,-31,-37,-39,-39,-37,-35,-31,-27,-22,-17,-11,4,18,32,45,58,70,81,81,81,81,81,81,80,79,78,76,74,71,67,63,59,54,49,44,38,33,28,23,20,17,15,14],caps:[[[671,975,190,1468,1024,243,60,684,976,130,1482,1025,98,60,692,976,69,1482,1025,-49,60],[693,978,-14,1458,1025,-243,60,688,980,-75,1424,1025,-385,60,678,983,-134,1377,1025,-521,60],[667,988,-198,1304,1026,-680,60,673,960,-230,1255,995,-778,60,650,927,-292,1170,958,-899,60],[598,912,-377,1027,938,-1052,60,552,908,-436,907,929,-1153,60,498,901,-491,775,917,-1241,60]]],far:[1532]},bL:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],lean:[14,14,13,13,12,11,10,10,9,9,9,9,10,10,11,11,11,11,19,27,34,41,48,55,62,62,63,64,64,64,64,64,64,64,64,64,64,64,64,64,64,62,58,51,43,35,27,20,16,14],caps:[[[1012,293,-94,1409,193,-203,90,1031,284,-61,1436,182,-162,90,1050,274,-29,1464,171,-121,90],[1075,262,15,1501,157,-67,90,1093,253,47,1529,146,-26,90,1111,245,81,1557,136,14,90],[1134,234,125,1594,121,69,90,1151,226,159,1622,111,109,90,1168,218,192,1650,100,150,90],[1162,219,193,1642,100,151,90,1150,221,195,1626,101,154,90,1132,223,197,1603,103,158,90]]],far:[1740]},dF:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,0,11,0,26,0,51,0,88,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0],lean:[37,35,33,32,31,30,30,30,32,37,48,65,90,125,125,125,125,124,122,118,113,107,100,93,85,77,70,62,55,49,44,40,38,37],caps:[[[698,448,270,1493,533,270,60,770,538,209,1566,620,209,60,820,657,146,1617,737,146,60],[820,657,146,1617,737,146,60,820,657,146,1617,737,146,60,820,657,146,1617,737,146,60]]],far:[1667]},dH:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48,0,96,0,144,0,192,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0],lean:[37,37,38,39,39,39,39,39,40,43,48,55,64,73,83,79,67,49,29,7,7,7,7,7,7,9,12,15,18,22,24,25,26,26,26,26,25,25,24,23,21,20,19,18,17,16,15,14,14],caps:[[[642,644,184,1433,542,248,60,664,718,148,1462,701,196,60,679,796,113,1476,863,143,60],[689,901,69,1468,1080,75,60,688,980,38,1444,1241,27,60,681,1059,10,1404,1398,-19,60],[662,1162,-23,1330,1600,-76,60,642,1237,-45,1258,1743,-113,60,616,1312,-62,1173,1880,-147,60]]],far:[1526]},dL:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,4,0,8,0,15,0,23,0,34,0,46,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0],lean:[37,42,56,76,98,120,139,152,157,157,158,159,158,154,145,129,105,96,87,76,79,85,94,104,110,113,111,105,97,90,88,87,84,80,75,69,63,56,50,45,41,38,37],caps:[[[729,104,126,729,104,126,130,785,106,103,785,106,103,130,809,118,79,809,118,79,130],[807,115,23,807,115,23,130,803,114,-19,803,114,-19,130,798,112,-62,798,112,-62,130],[787,112,-118,787,112,-118,130,777,112,-160,777,112,-160,130,765,112,-201,765,112,-201,130]]],far:[939]},rF:{root:[0,0,20,0,71,0,142,0,218,0,289,0,340,0,360,0,370,0,399,0,447,0,515,0,602,0,709,0,835,0,980,0,1e3,0,1020,0,1040,0,1060,0,1060,0,1061,0,1062,0,1064,0,1066,0,1068,0,1070,0,1073,0,1076,0,1079,0,1081,0,1084,0,1087,0,1090,0,1092,0,1094,0,1096,0,1098,0,1099,0,1100,0],lean:[14,16,21,27,34,41,46,48,50,56,67,82,102,126,154,186,186,186,186,186,185,182,177,170,162,152,142,131,119,107,94,82,70,59,48,39,30,24,18,15],caps:[[[863,1036,199,1663,1050,199,60,916,1e3,126,1715,1015,126,60,951,936,54,1751,952,54,60],[951,936,54,1751,952,54,60,951,936,54,1751,952,54,60,951,936,54,1751,952,54,60],[951,936,54,1751,952,54,60,951,936,54,1751,952,54,60,951,936,54,1751,952,54,60],[951,936,54,1751,952,54,60,951,936,54,1751,952,54,60,951,936,54,1751,952,54,60]]],far:[1801]},rH:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,115,0,217,0,306,0,380,0,441,0,489,0,523,0,543,0,550,0,558,0,583,0,625,0,683,0,758,0,850,0,884,0,918,0,952,0,986,0,1020,0,1020,0,1020,0,1020,0,1020,0,1020,0,1020,0,1020,0,1021,0,1022,0,1023,0,1025,0,1027,0,1029,0,1031,0,1034,0,1036,0,1039,0,1041,0,1043,0,1045,0,1047,0,1048,0,1049,0,1050,0,1050,0],lean:[14,21,26,30,33,35,36,20,6,-5,-14,-21,-27,-30,-32,-33,-33,-32,-31,-29,-25,-19,14,53,94,134,171,171,171,171,171,171,171,170,166,161,154,146,136,125,113,100,88,75,63,51,41,32,24,19,15,14],ry:[0,15,28,38,44,49,50,170,275,367,444,507,557,592,613,620,612,589,550,496,426,340,272,204,136,68,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],caps:[[[696,1228,-33,1422,1558,-96,60,730,1117,-36,1486,1370,-104,60,758,1003,-38,1536,1174,-111,60],[786,848,-40,1580,908,-118,60,800,734,-42,1595,711,-123,60,808,624,-45,1596,517,-128,60],[810,478,-44,1576,262,-128,60,805,366,-40,1544,70,-124,60,795,267,-37,1560,50,-127,60],[795,267,-37,1560,50,-127,60,795,267,-37,1560,50,-127,60,795,267,-37,1560,50,-127,60]]],far:[1646]},rL:{root:[0,0,14,0,50,0,104,0,167,0,233,0,296,0,350,0,386,0,400,0,411,0,444,0,500,0,578,0,678,0,800,0,833,0,867,0,900,0,933,0,967,0,1e3,0,1e3,0,1e3,0,1e3,0,1e3,0,1e3,0,1e3,0,1e3,0,1e3,0,1002,0,1003,0,1006,0,1009,0,1012,0,1015,0,1019,0,1023,0,1027,0,1031,0,1035,0,1038,0,1041,0,1044,0,1047,0,1048,0,1050,0,1050,0],lean:[14,16,21,27,33,37,41,43,43,44,44,44,44,44,44,44,63,81,97,109,116,118,118,118,118,118,118,118,118,117,116,113,110,105,100,93,85,77,68,59,50,41,34,27,21,17,15,14],caps:[[[544,153,214,1339,69,224,60,558,145,169,1351,62,101,60,570,138,123,1352,56,-22,60],[582,131,60,1339,47,-186,60,588,127,11,1317,40,-307,60,591,124,-38,1285,34,-426,60],[591,123,-102,1228,27,-576,60,588,123,-150,1176,22,-683,60,583,125,-197,1116,16,-784,60],[575,128,-259,1028,8,-908,60,569,135,-306,958,26,-996,60,561,144,-352,883,48,-1078,60]]],far:[1402]},sF:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,28,0,56,0,84,0,112,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0],lean:[14,16,15,13,12,11,11,11,11,11,10,7,4,1,-3,-3,-3,-3,-3,-3,-3,-2,-1,0,1,2,4,6,7,9,11,12,13,14,14],caps:[[[592,1154,80,1353,1396,120,60,588,1153,133,1340,1392,263,60,580,1153,182,1313,1385,402,60],[562,1155,242,1255,1373,577,60,545,1162,282,1197,1366,698,60,522,1174,323,1125,1362,815,60],[483,1182,379,1008,1343,962,60,452,1180,418,909,1319,1060,60,419,1173,453,804,1289,1145,60]]],far:[1403]},sH:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,0,13,0,28,0,50,0,78,0,113,0,153,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0],lean:[14,13,11,9,6,3,1,0,-2,-6,-13,-22,-34,-45,-56,-63,-66,-68,-69,-69,-70,-70,-69,-67,-61,-51,-37,-22,-7,4,8,8,8,9,9,9,10,10,11,11,12,13,13,13,14,14,14],caps:[[[547,1343,39,547,1343,39,130,525,1363,42,525,1363,42,130,504,1380,45,504,1380,45,130],[479,1400,48,479,1400,48,130,463,1412,50,463,1412,50,130,448,1422,52,448,1422,52,130],[432,1433,54,432,1433,54,130,422,1439,55,422,1439,55,130,414,1444,56,414,1444,56,130]]],far:[677]},sL:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,24,0,48,0,72,0,96,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0],lean:[14,19,31,44,50,44,29,14,7,3,-9,-29,-53,-71,-65,-23,3,31,60,87,109,109,109,109,109,109,108,105,100,94,87,79,70,61,52,43,35,28,22,18,15,14],caps:[[[314,311,469,755,78,1094,60,360,303,433,885,74,992,60,401,294,394,1e3,69,874,60],[449,282,336,1128,61,698,60,479,274,290,1203,56,554,60,505,265,242,1259,51,403,60],[532,255,176,1304,45,195,60,547,248,125,1315,41,36,60,557,241,73,1307,38,-121,60]]],far:[1365]},wF:{root:[0,0,0,0,0,0,0,0,0,0,0,0,4,0,16,0,35,0,62,0,97,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0],lean:[37,44,50,54,57,58,59,62,66,68,66,59,59,59,59,58,57,55,53,50,46,42,38,34,29,24,20,17,15,14],caps:[[[592,902,100,592,902,100,140,590,1016,17,590,1016,17,140,579,1139,-31,579,1139,-31,140],[574,1149,-36,574,1149,-36,140,571,1156,-39,571,1156,-39,140,569,1161,-41,569,1161,-41,140]]],far:[702]},wH:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,36,0,72,0,108,0,144,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0],lean:[37,39,46,56,66,75,82,84,85,85,86,88,90,93,97,80,65,52,40,32,32,32,32,32,32,32,31,30,28,26,24,22,20,18,17,16,15,14,14,14,14,14,14,14,14],caps:[[[676,767,107,1464,684,213,60,682,847,118,1468,833,269,60,682,927,130,1456,982,324,60],[672,1031,148,1418,1178,397,60,656,1106,162,1372,1319,450,60,635,1178,176,1312,1455,499,60],[599,1267,195,1215,1626,559,60,567,1329,208,1129,1744,599,60,532,1388,221,1033,1855,634,60]]],far:[1518]},KM:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],lean:[37,31,13,-16,-56,-100,-140,-167,-178,-177,-174,-168,-161,-151,-139,-124,-107,-86,-86,-86,-86,-86,-84,-78,-68,-54,-36,-17,1,17,28,35,38,37,35,32,28,24,21,17,15,14],caps:[[[694,934,36,694,934,36,130,705,960,34,705,960,34,130,715,986,32,715,986,32,130],[715,986,32,715,986,32,130,715,986,32,715,986,32,130,715,986,32,715,986,32,130],[715,986,32,715,986,32,130,715,986,32,715,986,32,130,715,986,32,715,986,32,130]]],far:[845]},KL:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],lean:[37,35,30,23,15,5,-4,-12,-17,-19,-19,-19,-19,-19,-18,-19,-19,-20,-21,-23,-23,-23,-23,-21,-14,-4,8,20,30,39,46,50,52,53,52,49,46,41,36,31,26,21,17,15,14],caps:[[[781,115,41,781,115,41,130,785,122,59,785,122,59,130,787,130,77,787,130,77,130],[780,128,114,780,128,114,130,774,127,142,774,127,142,130,767,126,171,767,126,171,130],[755,125,209,755,125,209,130,745,125,237,745,125,237,130,734,124,264,734,124,264,130]]],far:[917]},T:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,6,0,22,0,50,0,89,0,139,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0],lean:[14,14,15,15,15,15,15,17,23,34,48,65,86,86,86,86,86,85,84,82,80,76,73,69,65,60,55,50,45,41,36,32,27,24,20,18,16,15,14,14],caps:[],thr:[860,0,0,851,0,0,843,0,0,836,0,0,830,0,0,826,0,0,823,0,0,821,0,0,820,0,0,818,0,0,814,0,0,808,0,0,799,0,0,790,0,0,780,0,0,770,0,0,761,0,0,753,0,0,746,0,0,742,0,0,740,0,0,740,0,0,741,0,0,742,0,0,743,0,0,745,0,0,747,0,0,750,0,0,753,0,0,757,0,0,760,0,0,765,0,0,769,0,0,774,0,0,780,0,0,780,0,0,780,0,0,780,0,0,782,0,0,788,0,0,796,0,0,807,0,0,820,0,0,833,0,0,847,0,0,860,0,0,873,0,0,884,0,0,892,0,0,898,0,0,900,0,0,900,0,0,900,0,0,900,0,0,900,0,0,900,0,0,900,0,0,900,0,0,900,0,0,900,0,0,900,0,0,900,0,0,900,0,0,900,0,0,900,0,0,900,0,0,900,0,0,900,0,0,900,0,0,900,0,0,900,0,0,903,0,0,913,0,0,930,0,0,953,0,0,983,0,0,1020,0,0]},TF:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,7,0,27,0,60,0,107,0,167,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0],lean:[14,13,12,11,10,9,9,9,10,11,13,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,14,14,14,14,14,14,14,14,14,14,14,14],caps:[],thr:[860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,854,0,0,838,0,0,813,0,0,781,0,0,743,0,0,703,0,0,660,0,0,617,0,0,577,0,0,539,0,0,507,0,0,482,0,0,466,0,0,460,0,0,459,0,1,457,0,5,452,0,11,446,0,20,439,0,31,429,0,45,418,0,61,405,0,80,390,0,101,374,0,125,356,0,151,336,0,180,315,0,211,292,0,245,267,0,281,240,0,320,240,0,320,240,0,321,240,0,322,240,0,323,240,0,325,240,0,326,240,0,328,240,0,330,240,0,332,240,0,334,240,0,335,240,0,337,240,0,338,240,0,339,240,0,340,240,0,340,195,0,387,150,0,433,105,0,480,60,0,527,15,0,573,-30,0,620,-75,0,667,-120,0,713,-165,0,760,-210,0,807,-255,0,853,-300,0,900,-305,0,894,-318,0,875,-341,0,844,-372,0,800,-413,0,744,-462,0,675,-521,0,594,-589,0,500,-666,0,394,-751,0,275,-846,0,144,-950,0,0,-966,0,0,-981,0,0,-994,0,0,-1006,0,0,-1016,0,0,-1025,0,0,-1033,0,0,-1039,0,0,-1044,0,0,-1047,0,0,-1049,0,0,-1050,0,0]},TB:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,6,0,22,0,50,0,89,0,139,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0],lean:[14,14,15,15,15,15,15,17,22,32,45,62,82,82,82,82,82,81,80,78,76,73,69,66,61,57,53,48,43,39,35,30,27,23,20,18,16,14,14,14],caps:[],thr:[860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,835,0,0,818,0,0,808,0,0,802,0,0,800,0,0,800,0,0,798,0,0,792,0,0,783,0,0,769,0,0,752,0,0,730,0,0,705,0,0,676,0,0,643,0,0,606,0,0,565,0,0,521,0,0,472,0,0,420,0,0,420,0,0,420,0,0,420,0,0,420,0,0,420,0,0,420,0,0]},S:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],lean:[14,13,8,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,5,7,8,10,12,13,14,15,15,15,15,14,14,14],caps:[]},S2:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,0,13,0,28,0,50,0,78,0,113,0,153,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0],lean:[14,27,27,26,26,25,25,24,24,24,25,26,29,34,39,46,54,61,61,61,61,61,61,61,60,59,57,55,52,48,44,40,35,31,26,22,19,16,15,14],caps:[[[-23,1322,-109,-367,1755,-688,60,28,1307,-155,-249,1715,-785,60,85,1284,-200,-117,1663,-875,60],[171,1241,-254,79,1568,-979,60,241,1198,-288,239,1478,-1038,60,315,1144,-315,407,1369,-1077,60],[416,1055,-334,636,1197,-1090,60,492,976,-331,806,1050,-1063,60,566,893,-311,971,893,-1001,60]]],far:[1021]},FIN:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,9,0,30,0,70,0,137,0,236,0,375,0,560,0,560,0,560,0,560,0,560,0,560,0,560,0,561,0,561,0,562,0,563,0,565,0,566,0,568,0,570,0,572,0,574,0,576,0,578,0,580,0,582,0,584,0,586,0,588,0,590,0,592,0,594,0,595,0,597,0,598,0,599,0,599,0,600,0,600,0],lean:[14,11,4,-7,-19,-32,-44,-54,-61,-64,-63,-60,-53,-38,-12,27,82,154,154,154,154,154,154,153,152,150,146,142,138,133,127,120,114,107,99,92,84,77,69,62,55,48,42,36,31,26,22,19,16,15,14],caps:[[[711,855,181,1511,863,181,60,811,907,58,1611,911,58,60,905,915,30,1705,915,30,60],[905,915,30,1705,915,30,60,905,915,30,1705,915,30,60,905,915,30,1705,915,30,60],[905,915,30,1705,915,30,60,905,915,30,1705,915,30,60,905,915,30,1705,915,30,60],[905,915,30,1705,915,30,60,905,915,30,1705,915,30,60,905,915,30,1705,915,30,60]]],far:[1755],path:[0,0,0,1050,0,0,0,0,0,1050,0,0,0,0,0,1050,0,0,0,0,0,1050,0,0,0,0,0,1050,0,0,0,0,0,1050,0,0,0,0,0,1050,0,0,0,0,0,1050,0,0,0,0,0,1050,0,0,0,0,0,1050,0,0,0,0,0,1050,0,0,0,0,0,1050,0,0,0,0,0,1050,0,0,0,0,0,1050,0,0,0,0,0,1050,0,0,26,4,0,1050,0,0,104,16,0,1050,0,0,233,36,0,1050,0,0,415,63,0,1050,0,0,648,99,0,1074,-24,0,933,142,0,1089,-39,0,1270,194,0,1097,-47,0,1659,253,0,1100,-50,0,2100,320,0,1100,-50,0,2100,320,0,1100,-50,0,2100,320,0,1100,-50,0,2100,320,0,1100,-50,0,2100,320,0,1100,-50,0,2100,320,0,1100,-50,0,2100,320,0,1100,-50,0,2100,320,0,1100,-50,0,2100,320,0,1100,-50,0,2100,320,0,1100,-50,0,2100,320,0,1100,-50,0,2100,320,0,1100,-50,0,2100,320,0,1100,-50,0,2100,320,0,1100,-50,0,2078,315,0,1100,-50,0,2012,300,0,1100,-50,0,1903,274,0,1100,-50,0,1750,238,0,1100,-50,0,1552,192,0,1100,-50,0,1312,136,0,1100,-50,0,1027,69,0,1100,-50,0,698,-8,0,1100,-50,0,326,-95,0,1054,8,0,-90,-192,0,1030,38,0,-550,-300,0,1021,48,0,-550,-300,0,1020,50,0,-550,-300,0,1020,50,0,-550,-300,0,1020,50,0,-550,-300,0,1020,50,0,-550,-300,0,1020,50,0,-550,-300,0,1020,50,0,-550,-300,0,1020,50,0,-550,-300,0,1020,50,0,-550,-300,0,1020,50,0,-550,-300,0,1020,50,0,-550,-300,0,1020,50,0,-550,-300,0,1020,50,0,-550,-300,0,1020,50,0,-537,-293,0,1020,50,0,-497,-272,0,1020,50,0,-431,-237,0,1020,50,0,-338,-188,0,1020,50,0,-219,-124,0,1020,50,0,-74,-47,0,1020,50,0,98,44,0,1020,50,0,296,150,0,1020,50,0,521,269,0,1037,10,0,772,402,0,1046,-11,0,1050,550,0,1050,-19,0,1048,545,0,1050,-20,0,1044,531,0,1050,-20,0,1037,511,0,1050,-20,0,1029,487,0,1050,-20,0,1021,463,0,1050,-20,0,1013,439,0,1050,-20,0,1006,419,0,1050,-20,0,1002,405,0,1050,-20,0,1e3,400,0,1050,-20,0,935,368,184,1050,-20,0,874,337,357,1050,-20,0,817,308,519,1050,-20,0,763,281,672,1050,-20,0,713,256,813,1050,-20,0,667,233,944,1050,-20,0,624,212,1065,1050,-20,0,585,193,1175,1050,-20,0,550,175,1275,1050,-20,0,519,159,1364,1050,-20,0,491,145,1443,1050,-20,0,467,133,1511,1050,-20,0,446,123,1569,1050,-20,0,430,115,1616,1050,-20,0,417,108,1653,1050,-20,0,407,104,1679,1050,-20,0,402,101,1695,1050,-20,0,400,100,1700,1050,-20,0,399,99,1695,1050,-20,0,394,97,1681,1050,-20,0,388,94,1656,1057,-17,0,378,89,1622,1064,-15,0,365,83,1578,1069,-12,0,350,75,1525,1074,-10,0,332,66,1462,1079,-8,0,311,56,1389,1083,-7,0,288,44,1306,1086,-5,0,261,31,1214,1089,-4,0,232,16,1112,1092,-3,0,200,0,1e3,1094,-2,0,188,0,875,1095,-2,0,175,0,750,1097,-1,0,163,0,625,1098,-1,0,150,0,500,1099,-1,0,138,0,375,1099,0,0,125,0,250,1100,0,0,113,0,125,1100,0,0,100,0,0,1100,0,0,100,0,0,1100,0,0,100,0,0,1100,0,0,100,0,0,1100,0,0,100,0,0,1100,0,0,100,0,0,1100,0,0,100,0,0,1100,0,0,100,0,0,1100,0,0,100,0,0,1100,0,0,100,0,0,1100,0,0,100,0,0,1100,0,0,100,0,0,1100,0,0,100,0,0,1100,0,0,100,0,0,1100,0,0,100,0,0,1100,0,0,100,0,0,1100,0,0,100,0,0,1100,0,0,100,0,0,1100,0,0,100,0,0,1100,0,0,99,0,0,1100,0,0,97,0,0,1100,0,0,94,0,0,1100,0,0,89,0,0,1100,0,0,83,0,0,1100,0,0,77,0,0,1100,0,0,69,0,0,1100,0,0,61,0,0,1100,0,0,53,0,0,1100,0,0,44,0,0,1100,0,0,34,0,0,1100,0,0,25,0,0,1100,0,0,16,0,0,1100,0,0,6,0,0,1100,0,0,-3,0,0,1100,0,0,-11,0,0,1100,0,0,-19,0,0,1100,0,0,-27,0,0,1100,0,0,-33,0,0,1100,0,0,-39,0,0,1100,0,0,-44,0,0,1100,0,0,-47,0,0,1100,0,0,-49,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0,-50,0,0,1100,0,0],room:[-.65,2.2]}}},shade:{m:{F:{root:[0,0,0,0,0,0,0,0,0,0,4,0,16,0,35,0,62,0,97,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0],lean:[29,27,25,24,24,26,33,43,58,77,101,101,101,101,99,95,90,82,74,65,56,48,40,34,30,29,29],caps:[[[670,1110,134,670,1110,134,120,725,1120,160,725,1120,160,120,782,1129,187,782,1129,187,120],[771,1117,193,771,1117,193,120,763,1110,198,763,1110,198,120,756,1103,202,756,1103,202,120]]],far:[892]},F2:{root:[0,0,0,0,0,0,0,0,0,0,0,0,3,0,11,0,26,0,46,0,71,0,103,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0],lean:[99,98,97,97,96,96,97,99,101,105,109,113,116,114,113,113,113,112,109,105,99,92,85,76,68,60,52,44,38,33,30],caps:[[[359,1100,317,163,771,199,60,396,1122,288,220,801,126,60,437,1143,254,285,835,49,60],[495,1166,202,383,886,-61,60,540,1180,156,462,929,-146,60,584,1188,104,544,974,-231,60],[638,1189,26,652,1036,-343,60,672,1179,-37,730,1079,-420,60,708,1150,-100,809,1109,-485,60]]],far:[859]},F3:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,4,0,15,0,34,0,60,0,94,0,135,0,184,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0],lean:[105,99,76,30,-24,-59,-70,-70,-69,-63,-53,-36,-15,3,4,-24,-30,-35,-40,-44,-48,-48,-49,-50,-51,-52,-52,-53,-53,-52,-51,-47,-42,-36,-28,-19,-9,0,9,16,21,25,27,28],caps:[[[607,999,-3,607,999,-3,130,605,996,-16,605,996,-16,130,602,993,-30,602,993,-30,130],[599,989,-48,599,989,-48,130,597,986,-61,597,986,-61,130,594,983,-75,594,983,-75,130],[591,979,-92,591,979,-92,130,588,976,-106,588,976,-106,130,586,973,-119,586,973,-119,130]]],far:[737]},FL:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,8,0,18,0,32,0,49,0,71,0,97,0,126,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0],lean:[105,110,113,116,117,118,118,119,119,119,119,119,120,120,120,119,117,114,110,108,107,107,106,105,103,100,97,93,89,84,79,73,68,62,56,51,46,41,37,33,31,29,29],caps:[[[557,111,182,632,-5,558,60,573,115,212,697,3,575,60,583,120,243,739,11,595,60],[587,133,287,772,26,625,60,587,145,321,788,37,650,60,584,159,355,797,48,674,60],[541,161,415,684,27,764,60,512,166,451,604,15,810,60,485,173,480,533,9,842,60]]],far:[847]},FH:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,0,11,0,25,0,45,0,70,0,101,0,138,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0],lean:[90,72,57,45,35,29,25,24,26,33,44,61,83,110,140,172,172,172,172,172,171,169,165,159,153,145,136,127,118,107,97,87,77,67,58,50,43,37,32,30,29],caps:[[[789,857,57,1145,677,36,60,813,762,18,1179,601,7,60,827,661,-19,1201,519,-19,60],[825,656,-19,1199,514,-19,60,823,653,-19,1197,511,-19,60,822,649,-18,1195,507,-18,60],[819,645,-18,1193,503,-18,60,818,642,-18,1192,499,-18,60,816,638,-17,1190,496,-17,60]]],far:[1251]},H:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,40,0,80,0,120,0,160,0,200,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0],lean:[29,3,-17,-33,-44,-52,-56,-57,-57,-57,-57,-57,-22,16,57,99,139,178,178,178,178,178,177,174,169,163,155,147,137,127,116,105,93,82,72,62,52,44,38,33,30,29],caps:[[[666,1046,19,920,736,19,60,688,997,15,936,683,15,60,707,946,12,949,628,12,60],[729,878,7,963,554,7,60,743,827,4,971,498,4,60,754,775,1,976,442,1,60],[765,706,-3,979,368,-3,60,771,655,-6,979,313,-6,60,775,604,-8,976,258,-8,60]]],far:[1029]},H2:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,30,0,60,0,90,0,120,0,150,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0],lean:[174,154,138,126,117,111,109,109,108,105,101,96,90,78,66,55,45,38,34,34,34,34,34,34,34,33,33,32,30,29,28,27,26,26,26,26,26,27,27,28,28,28,29,29],caps:[[[670,1031,48,903,1069,-275,60,654,1087,59,899,1135,-255,60,636,1141,69,892,1199,-234,60],[609,1212,81,878,1282,-206,60,586,1262,90,865,1342,-185,60,561,1311,99,849,1401,-164,60],[525,1373,110,824,1475,-136,60,497,1417,117,804,1528,-115,60,467,1459,123,781,1578,-94,60]]],far:[953]},HL:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,7,0,16,0,28,0,43,0,62,0,85,0,111,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0,140,0],lean:[169,164,150,129,102,74,49,30,23,22,21,18,15,11,6,0,-7,-14,-14,-14,-14,-13,-12,-10,-7,-4,0,3,7,11,14,17,20,22,24,25,26,27,28,28,28,29,29],caps:[[[707,102,57,707,102,57,130,739,105,66,739,105,66,130,753,113,75,753,113,75,130],[747,112,99,747,112,99,130,741,111,117,741,111,117,130,736,110,136,736,110,136,130],[727,110,160,727,110,160,130,721,109,178,721,109,178,130,714,109,196,714,109,196,130]]],far:[883]},L:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,3,0,7,0,12,0,19,0,27,0,36,0,47,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0,60,0],lean:[29,10,-6,-18,-28,-35,-39,-40,-39,-38,-36,-33,-29,-24,-17,-10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,2,5,10,15,20,24,27,29],caps:[[[675,251,-14,675,251,-14,130,709,254,-11,709,254,-11,130,735,262,-9,735,262,-9,130],[733,262,-8,733,262,-8,130,731,262,-8,731,262,-8,130,730,263,-8,730,263,-8,130]]],far:[865]},LL:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,6,0,14,0,25,0,39,0,56,0,77,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0],lean:[-1,4,8,-6,-39,-74,-88,-92,-102,-114,-117,-99,-49,29,100,108,113,116,118,118,118,118,117,116,115,114,113,112,112,110,107,102,96,88,79,71,62,53,45,39,33,30,29],caps:[[[685,102,48,685,102,48,130,748,104,48,748,104,48,130,774,118,50,774,118,50,130],[769,117,21,769,117,21,130,765,116,0,765,116,0,130,759,116,-22,759,116,-22,130],[751,116,-50,751,116,-50,130,744,116,-72,744,116,-72,130,736,116,-93,736,116,-93,130]]],far:[904]},LH:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,40,0,80,0,120,0,160,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0],lean:[-1,1,7,15,26,37,47,54,56,56,56,55,53,52,50,49,48,42,35,29,24,19,19,19,19,19,19,19,19,18,17,15,14,13,13,13,13,14,16,17,19,21,23,25,27,28,28,29],caps:[[[559,984,-43,740,1084,-385,60,560,1037,-41,752,1150,-373,60,558,1091,-38,761,1215,-360,60],[551,1163,-32,767,1302,-339,60,542,1216,-27,767,1367,-321,60,530,1269,-20,764,1431,-301,60],[509,1339,-9,754,1515,-272,60,490,1390,1,742,1576,-248,60,466,1440,11,725,1636,-223,60]]],far:[817]},fF:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,6,0,20,0,49,0,95,0,164,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0,260,0],lean:[29,26,22,19,16,14,14,14,17,25,40,64,95,130,130,130,130,130,129,126,123,118,112,105,98,90,81,73,65,57,49,42,37,32,30,29],caps:[[[759,944,-198,759,944,-198,110,828,914,-13,828,914,-13,110,838,874,219,838,874,219,110],[836,873,221,836,873,221,110,834,872,222,834,872,222,110,833,871,223,833,871,223,110]]],far:[948]},fF2:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,9,0,20,0,36,0,56,0,80,0,109,0,142,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0],lean:[123,121,119,118,117,117,116,117,118,121,124,127,130,132,133,132,132,132,132,132,131,129,125,120,114,107,99,91,82,74,65,57,49,43,37,32,30,29],caps:[[[419,1220,262,174,1071,-17,60,463,1228,233,252,1089,-77,60,509,1233,201,336,1107,-136,60],[572,1233,155,456,1129,-214,60,618,1229,116,550,1143,-269,60,663,1218,75,646,1154,-319,60],[719,1194,17,773,1162,-378,60,757,1166,-28,865,1160,-413,60,799,1112,-69,961,1132,-434,60]]],far:[1011]},fFH:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,6,0,23,0,51,0,90,0,141,0,202,0,276,0,360,0,360,0,360,0,360,0,360,0,360,0,360,0,360,0,360,0,360,0,360,0,360,0,360,0,360,0,360,0,360,0,360,0,360,0,360,0,360,0,360,0,360,0,360,0,360,0,360,0,360,0,360,0,360,0,360,0],lean:[118,104,92,82,74,69,66,64,66,71,77,85,93,99,105,111,111,111,111,111,111,111,111,111,111,111,111,111,111,110,107,103,98,92,86,79,72,64,56,48,41,34,30,29],caps:[[[492,584,92,145,564,60,120,491,583,92,144,564,60,120,490,581,91,143,564,60,120],[488,578,91,141,564,60,120,487,576,91,140,564,60,120,486,574,90,139,564,60,120],[484,572,90,137,564,60,120,483,570,90,136,564,60,120,482,568,89,135,564,60,120]]],far:[612]},fH:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,98,0,184,0,256,0,315,0,361,0,394,0,413,0,420,0,425,0,440,0,464,0,499,0,543,0,598,0,662,0,736,0,820,0,820,0,820,0,820,0,820,0,820,0,820,0,820,0,820,0,820,0,820,0,820,0,820,0,820,0,820,0,820,0,820,0,820,0,820,0,820,0,820,0,820,0,820,0,820,0,820,0,820,0,820,0],lean:[29,34,47,64,81,94,98,66,35,10,-9,-22,-30,-35,-37,-35,-29,-18,0,25,59,100,146,190,190,190,190,190,190,189,186,182,176,169,161,151,141,130,119,107,95,84,73,63,53,45,38,33,30,29],ry:[0,0,0,0,0,0,0,108,201,280,345,395,431,453,460,454,437,409,369,318,256,182,97,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],caps:[[[621,1363,24,811,1012,24,60,662,1279,19,851,926,19,60,702,1186,13,888,832,13,60],[748,1051,6,931,696,6,60,777,942,0,958,585,0,60,800,826,-6,978,468,-6,60],[819,662,-14,994,303,-14,60,824,535,-19,996,173,-19,60,820,404,-24,993,43,-24,60],[819,396,-24,1008,43,-24,60,818,390,-24,1017,44,-24,60,816,384,-25,1026,44,-25,60]]],far:[1076]},fL:{root:[0,0,6,0,22,0,44,0,70,0,96,0,118,0,134,0,140,0,143,0,150,0,163,0,182,0,205,0,234,0,267,0,306,0,351,0,400,0,410,0,420,0,430,0,440,0,450,0,460,0,460,0,460,0,460,0,460,0,460,0,460,0,460,0,460,0,460,0,460,0,460,0,460,0,460,0,460,0,460,0,460,0,460,0,460,0,460,0,460,0,460,0,460,0,460,0],lean:[29,36,54,72,74,53,18,-14,-27,-31,-43,-61,-83,-106,-123,-123,-99,-46,27,45,62,78,91,103,112,112,111,109,106,103,100,96,91,87,82,76,71,65,60,54,49,44,40,36,33,31,29,29],caps:[[[185,82,684,77,5,1062,60,203,84,678,100,6,1056,60,221,86,671,123,7,1051,60],[245,89,662,152,8,1042,60,263,91,654,175,9,1035,60,280,94,646,196,10,1028,60],[303,99,634,225,12,1017,60,321,102,625,247,14,1008,60,338,106,616,268,16,999,60],[360,112,602,296,19,986,60,377,116,591,317,22,975,60,394,121,580,338,24,964,60]]],far:[444]},bF:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,10,0,22,0,40,0,62,0,89,0,121,0,158,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0],lean:[29,32,39,46,50,49,46,44,43,37,24,5,-20,-40,-44,-21,16,16,16,16,16,16,16,16,17,17,18,19,20,21,22,23,24,25,26,27,28,28,28,29],caps:[[[143,1123,408,-96,1184,447,120,262,1102,356,58,1190,471,120,362,1079,265,224,1195,438,120],[443,1049,100,423,1200,297,120,457,1026,-40,523,1203,123,120,429,1004,-176,552,1204,-90,120],[416,987,-189,526,1205,-137,120,411,976,-195,507,1205,-168,120,408,967,-198,488,1204,-196,120]]],far:[652]},bH:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,8,0,18,0,32,0,50,0,72,0,98,0,128,0,162,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0],lean:[29,26,19,8,-5,-17,-29,-38,-43,-45,-44,-39,-30,-18,-2,18,42,71,102,136,136,136,136,92,56,28,8,-4,-8,-8,-7,-6,-4,-1,1,4,7,10,13,16,19,22,24,26,27,28,29],caps:[[[659,1017,440,830,946,794,60,700,994,401,888,929,747,60,739,968,357,944,908,695,60],[787,930,291,1014,877,616,60,818,897,236,1062,850,549,60,844,861,176,1105,821,477,60],[840,858,147,1125,817,424,60,836,856,124,1139,814,382,60,832,854,102,1151,811,340,60],[826,851,72,1164,808,281,60,821,849,50,1172,806,237,60,815,847,28,1178,804,191,60]]],far:[1228]},bL:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,4,0,9,0,17,0,30,0,47,0,70,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0],lean:[29,30,30,28,27,25,23,22,21,20,20,20,22,25,32,44,62,86,118,159,159,159,159,159,159,158,155,150,144,137,129,120,110,99,88,77,67,57,48,40,34,30],caps:[[[531,152,49,531,152,49,130,571,125,45,571,125,45,130,614,96,40,614,96,40,130],[614,96,40,614,96,40,130,614,96,40,614,96,40,130,614,96,40,614,96,40,130],[614,96,40,614,96,40,130,614,96,40,614,96,40,130,614,96,40,614,96,40,130]]],far:[744]},dF:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,4,0,13,0,30,0,58,0,101,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0],lean:[50,48,46,45,44,43,43,43,45,52,64,84,114,154,154,154,154,154,151,147,141,135,127,119,111,102,94,85,77,70,63,58,54,51,50],caps:[[[749,537,258,1128,410,233,60,809,589,174,1197,493,160,60,853,665,74,1248,602,74,60],[853,665,74,1248,602,74,60,853,665,74,1248,602,74,60,853,665,74,1248,602,74,60]]],far:[1298]},dH:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,0,13,0,30,0,53,0,83,0,120,0,113,0,107,0,100,0,93,0,87,0,80,0,60,0,40,0,20,0,0,0,-20,0,-40,0,-60,0,-80,0,-100,0,-120,0,-121,0,-125,0,-131,0,-140,0,-151,0,-165,0,-181,0,-200,0,-200,0,-200,0,-200,0,-200,0,-200,0,-200,0,-200,0,-200,0,-200,0,-200,0,-200,0,-200,0,-200,0],lean:[50,54,65,80,96,112,124,133,136,131,115,85,36,-32,-109,-139,-159,-169,-167,-153,-129,-111,-89,-65,-38,-11,16,43,68,92,112,116,125,138,152,162,162,146,110,108,105,99,92,84,75,65,56,48,40,34,30,29],ry:[0,0,0,0,0,0,0,0,0,5,20,45,80,125,180,233,287,340,393,447,500,502,504,506,508,510,512,514,516,518,520,512,488,447,390,317,228,122,0,0,0,0,0,0,0,0,0,0,0,0,0,0],caps:[[[681,1103,80,681,1103,80,130,671,1166,80,671,1166,80,130,658,1229,80,658,1229,80,130],[636,1311,80,636,1311,80,130,616,1372,80,616,1372,80,130,593,1431,80,593,1431,80,130],[557,1507,80,557,1507,80,130,527,1562,80,527,1562,80,130,494,1615,80,494,1615,80,130],[446,1682,80,446,1682,80,130,407,1729,80,407,1729,80,130,366,1774,80,366,1774,80,130]]],far:[811]},dL:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,8,0,17,0,30,0,47,0,68,0,92,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0,120,0],lean:[50,51,52,52,53,53,53,54,55,59,67,76,88,102,117,132,132,132,132,132,131,130,126,122,117,112,105,98,91,84,77,70,63,58,54,51,50],caps:[[[741,85,96,741,85,96,120,778,94,161,778,94,161,120,811,111,232,811,111,232,120],[784,108,281,784,108,281,120,763,109,315,763,109,315,120,742,110,346,742,110,346,120]]],far:[921]},rF:{root:[0,0,21,0,75,0,150,0,230,0,305,0,359,0,380,0,391,0,424,0,479,0,556,0,656,0,777,0,920,0,936,0,952,0,968,0,984,0,1e3,0,1e3,0,1e3,0,1e3,0,1e3,0,1e3,0,1e3,0,1e3,0,1e3,0,1e3,0,1e3,0,1e3,0,1e3,0,1e3,0,1e3,0,1e3,0,1e3,0,1e3,0,1e3,0,1e3,0,1e3,0],lean:[29,32,39,49,60,71,78,81,83,91,104,122,143,167,191,191,191,191,191,191,190,187,182,176,168,159,148,137,126,114,101,89,77,66,56,47,39,33,30,29],caps:[[[609,867,152,515,1039,-3,130,630,838,91,520,1005,-59,130,645,808,32,518,964,-117,130],[645,808,32,518,964,-117,130,645,808,32,518,964,-117,130,645,808,32,518,964,-117,130],[645,808,32,518,964,-117,130,645,808,32,518,964,-117,130,645,808,32,518,964,-117,130],[645,808,32,518,964,-117,130,645,808,32,518,964,-117,130,645,808,32,518,964,-117,130]]],far:[745]},rH:{root:[0,0,64,0,118,0,162,0,196,0,220,0,235,0,240,0,329,0,406,0,472,0,525,0,567,0,596,0,614,0,620,0,626,0,644,0,675,0,718,0,773,0,840,0,920,0,940,0,960,0,980,0,1e3,0,1e3,0,998,0,996,0,994,0,990,0,986,0,980,0,974,0,968,0,960,0,960,0,960,0,960,0,960,0,960,0,960,0,960,0,960,0,960,0,960,0,960,0,960,0,960,0,960,0,960,0],lean:[29,42,54,63,70,75,79,80,64,49,36,24,16,9,5,4,1,-9,-25,-48,-76,-106,-136,-136,-136,-136,-136,-134,-129,-120,-107,-87,-61,-28,11,52,92,91,89,86,81,76,70,64,58,51,45,40,35,32,29,29],ry:[0,21,39,54,65,73,78,80,202,308,397,470,527,568,592,600,598,590,578,561,539,512,480,450,420,390,360,356,346,328,302,270,230,184,130,68,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],caps:[[[153,543,-70,153,543,-70,130,147,543,78,147,543,78,130,191,546,-71,191,546,-71,130,188,546,77,188,546,77,130,230,551,-74,230,551,-74,130,230,551,74,230,551,74,130],[226,539,-74,226,539,-74,130,226,539,74,226,539,74,130,224,529,-74,224,529,-74,130,224,529,74,224,529,74,130,221,519,-74,221,519,-74,130,221,519,74,221,519,74,130],[218,506,-74,218,506,-74,130,218,506,74,218,506,74,130,216,497,-74,216,497,-74,130,216,497,74,216,497,74,130,213,487,-74,213,487,-74,130,213,487,74,213,487,74,130],[210,474,-74,210,474,-74,130,210,474,74,210,474,74,130,207,465,-74,207,465,-74,130,207,465,74,207,465,74,130,205,455,-75,205,455,-75,130,205,455,75,205,455,75,130]]],far:[360]},rL:{root:[0,0,15,0,56,0,114,0,183,0,257,0,326,0,384,0,425,0,440,0,446,0,465,0,496,0,539,0,594,0,662,0,742,0,835,0,940,0,969,0,991,0,1007,0,1017,0,1020,0,1020,0,1020,0,1020,0,1020,0,1020,0,1020,0,1020,0,1020,0,1020,0,1020,0,1020,0,1020,0,1020,0,1020,0,1020,0,1020,0,1020,0,1020,0,1020,0,1020,0,1020,0,1020,0],lean:[29,33,44,59,77,96,113,127,136,139,139,139,139,139,138,137,136,134,131,131,131,131,131,131,131,129,127,124,120,116,111,105,99,92,85,78,71,64,57,50,44,39,35,31,29,29],caps:[[[577,43,261,703,17,640,60,586,48,289,744,29,656,60,591,55,319,772,41,676,60],[595,67,360,797,57,705,60,595,78,393,811,69,730,60,594,90,425,821,81,754,60],[570,82,461,750,63,818,60,552,77,487,696,51,859,60,534,74,510,643,39,894,60],[510,71,538,575,26,931,60,493,69,557,527,18,953,60,477,69,574,482,11,970,60]]],far:[871]},sF:{root:[0,0,0,0,0,0,0,0,0,0,0,0,2,0,8,0,18,0,32,0,49,0,71,0,97,0,126,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0,160,0],lean:[29,13,2,-6,-10,-12,-11,-10,-8,-5,-1,4,10,15,21,21,21,21,21,21,21,22,23,24,24,25,26,27,27,28,28,28,28,29,29],caps:[[[404,1215,444,412,1132,835,60,438,1217,416,468,1139,807,60,473,1216,383,525,1144,774,60],[520,1211,334,602,1147,720,60,555,1202,291,660,1145,673,60,588,1190,244,717,1140,619,60],[628,1166,174,791,1127,538,60,655,1142,117,842,1112,469,60,677,1112,56,888,1091,395,60]]],far:[938]},sH:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,6,0,14,0,28,0,48,0,75,0,113,0,160,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0],lean:[29,34,44,49,39,16,-10,-29,-36,-36,-37,-39,-43,-50,-61,-79,-103,-135,-171,-171,-171,-171,-171,-168,-159,-141,-113,-78,-43,-12,11,25,29,30,32,35,38,41,42,42,40,38,35,33,31,29,29],caps:[[[517,785,-2,517,785,-2,130,578,849,8,578,849,8,130,625,908,17,625,908,17,130],[625,908,17,625,908,17,130,625,908,17,625,908,17,130,625,908,17,625,908,17,130],[625,908,17,625,908,17,130,625,908,17,625,908,17,130,625,908,17,625,908,17,130]]],far:[755]},sL:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,9,0,20,0,36,0,56,0,80,0,109,0,142,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0],lean:[29,28,28,27,26,25,24,24,24,26,30,37,46,56,66,73,76,74,74,74,74,74,76,80,86,91,96,98,99,99,99,98,93,87,78,69,59,50,42,35,30,29],caps:[[[410,587,63,405,239,62,120,415,587,20,449,241,47,120,416,579,-25,494,244,32,120],[413,584,-31,488,246,11,120,411,587,-35,483,248,-4,120,409,590,-39,479,249,-19,120],[406,593,-44,472,251,-40,120,404,595,-48,467,253,-55,120,402,597,-52,463,254,-71,120]]],far:[614]},wF:{root:[0,0,0,0,0,0,0,0,0,0,0,0,5,0,20,0,45,0,80,0,125,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0],lean:[50,67,80,89,94,96,95,93,88,82,75,71,71,71,71,70,68,65,61,57,53,48,44,41,37,35,32,30,29,29],caps:[[[524,1008,-29,348,988,148,130,525,1002,52,316,1090,159,130,485,1071,157,269,1197,155,130],[485,1071,157,269,1197,155,130,485,1071,157,269,1197,155,130,485,1071,157,269,1197,155,130]]],far:[625]},wH:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,40,0,80,0,120,0,160,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0,200,0],lean:[50,53,62,74,87,98,107,113,115,115,118,122,126,132,138,112,87,64,47,38,38,38,38,38,38,38,37,36,34,32,29,27,25,23,22,22,22,23,23,24,26,27,27,28,28,29],caps:[[[690,945,128,690,945,128,130,679,1004,137,679,1004,137,130,666,1063,144,666,1063,144,130],[644,1142,148,644,1142,148,130,625,1201,147,625,1201,147,130,604,1259,143,604,1259,143,130],[572,1336,131,572,1336,131,130,547,1392,119,547,1392,119,130,519,1446,103,519,1446,103,130]]],far:[800]},KM:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],lean:[50,42,19,-15,-54,-93,-126,-147,-155,-153,-146,-134,-117,-96,-69,-37,1,1,1,1,1,0,-1,-1,3,10,21,34,46,54,57,57,55,53,50,47,43,40,36,33,31,29],caps:[[[785,818,-8,785,818,-8,130,809,844,-4,809,844,-4,130,824,867,1,824,867,1,130],[824,867,1,824,867,1,130,824,867,1,824,867,1,130,824,867,1,824,867,1,130],[824,867,1,824,867,1,130,824,867,1,824,867,1,130,824,867,1,824,867,1,130]]],far:[954]},KL:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],lean:[50,50,50,50,50,49,48,47,47,47,48,53,62,73,88,106,126,147,170,192,192,192,192,192,191,189,184,179,171,163,154,143,132,121,109,97,85,74,63,54,45,38,33,30,29],caps:[[[646,-38,358,823,7,713,60,685,-36,318,884,9,662,60,724,-31,276,946,11,606,60],[776,-23,214,1027,13,523,60,814,-13,163,1087,14,455,60,851,-1,108,1144,15,380,60],[826,-8,31,1167,2,241,60,802,-9,-21,1168,-2,140,60,776,-7,-69,1159,-6,44,60]]],far:[1218]},T:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,6,0,24,0,55,0,98,0,153,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0],lean:[29,28,27,27,26,26,26,29,37,51,70,94,122,122,122,122,122,122,120,118,114,110,105,100,95,89,82,76,70,63,57,51,46,41,37,33,31,29,29,29],caps:[],thr:[860,0,0,846,0,0,834,0,0,823,0,0,815,0,0,808,0,0,804,0,0,801,0,0,800,0,0,800,0,0,799,0,0,798,0,0,797,0,0,795,0,0,794,0,0,792,0,0,790,0,0,788,0,0,786,0,0,785,0,0,783,0,0,782,0,0,781,0,0,780,0,0,780,0,0,780,0,0,780,0,0,780,0,0,780,0,0,782,0,0,784,0,0,786,0,0,790,0,0,793,0,0,798,0,0,802,0,0,807,0,0,812,0,0,817,0,0,823,0,0,828,0,0,833,0,0,838,0,0,842,0,0,847,0,0,850,0,0,854,0,0,856,0,0,858,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,862,0,0,867,0,0,875,0,0,887,0,0,902,0,0,921,0,0,943,0,0,969,0,0,997,0,0,1030,0,0,1065,0,0,1104,0,0,1147,0,0,1192,0,0,1241,0,0,1294,0,0,1350,0,0]},TF:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,7,0,27,0,60,0,107,0,167,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0,240,0],lean:[29,27,26,26,25,25,25,27,36,51,71,97,130,130,130,130,130,129,128,125,122,118,114,109,103,98,92,85,79,73,67,61,55,49,44,40,36,33,31,29,29,29],caps:[],thr:[860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,859,0,0,858,0,0,857,0,0,855,0,0,854,0,0,852,0,0,850,0,0,848,0,0,846,0,0,845,0,0,843,0,0,842,0,0,841,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,0,840,0,1,839,0,3,838,0,6,836,0,11,833,0,17,830,0,25,826,0,34,822,0,44,818,0,56,812,0,69,806,0,84,800,0,100,801,0,99,805,0,98,811,0,95,820,0,92,832,0,87,846,0,82,863,0,75,882,0,67,903,0,59,928,0,49,954,0,38,984,0,27,1016,0,14,1050,0,0,1050,0,0,1050,0,0,1050,0,0,1050,0,0,1050,0,0,1050,0,0,1050,0,0,1050,0,0,1050,0,0,1050,0,0,1050,0,0,1050,0,0,1050,0,0,1050,0,0,1050,0,0,1050,0,0,1050,0,0,1050,0,0,1050,0,0,1050,0,0]},TB:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,6,0,24,0,55,0,98,0,153,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0,220,0],lean:[29,34,38,42,44,46,46,48,55,66,82,101,123,123,123,123,123,123,121,119,115,111,106,101,96,89,83,77,70,64,58,52,46,41,37,34,31,29,29,29],caps:[],thr:[860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,860,0,0,859,0,0,858,0,0,855,0,0,851,0,0,846,0,0,840,0,0,833,0,0,825,0,0,815,0,0,805,0,0,793,0,0,780,0,0,766,0,0,751,0,0,735,0,0,718,0,0,700,0,0]},S:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,9,0,20,0,36,0,56,0,80,0,109,0,142,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0,180,0],lean:[29,36,52,69,74,61,35,11,0,6,12,18,24,30,35,41,47,52,58,63,68,73,78,82,86,91,95,98,102,105,108,111,113,115,117,119,120,121,122,122,122,109,93,74,56,39,40,44,52,62,75,92,112,133,154,154,154,154,154,154,153,151,146,141,134,126,118,108,99,89,79,69,60,51,44,37,33,30,29],caps:[[[541,1122,151,760,792,96,60,572,1109,116,800,789,39,60,602,1091,79,837,784,-21,60],[639,1061,27,884,773,-105,60,664,1032,-14,914,761,-169,60,686,999,-56,939,747,-235,60],[707,945,-112,964,723,-323,60,716,899,-154,974,702,-388,60,719,849,-194,974,678,-450,60]]],far:[1024]},FIN:{root:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,7,0,24,0,58,0,112,0,194,0,308,0,460,0,460,0,460,0,460,0,460,0,460,0,460,0,461,0,461,0,462,0,463,0,464,0,466,0,467,0,469,0,470,0,472,0,474,0,476,0,478,0,480,0,482,0,484,0,486,0,488,0,490,0,491,0,493,0,494,0,496,0,497,0,498,0,499,0,499,0,500,0],lean:[29,29,30,32,34,35,36,37,37,37,37,39,43,51,64,81,102,128,128,128,128,128,128,128,127,125,123,121,118,115,111,107,103,98,94,89,84,79,74,69,64,60,55,51,47,43,39,36,34,31,30,29],caps:[[[746,1146,-84,746,1146,-84,120,801,1111,37,801,1111,37,120,833,1055,180,833,1055,180,120],[833,1055,180,833,1055,180,120,833,1055,180,833,1055,180,120,833,1055,180,833,1055,180,120],[833,1055,180,833,1055,180,120,833,1055,180,833,1055,180,120,833,1055,180,833,1055,180,120]]],far:[943],path:[0,0,0,980,0,0,0,0,0,980,0,0,0,0,0,980,0,0,0,0,0,980,0,0,0,0,0,980,0,0,0,0,0,980,0,0,0,0,0,980,0,0,0,0,0,980,0,0,0,0,0,980,0,0,0,0,0,980,0,0,0,0,0,980,0,0,0,0,0,980,0,0,0,0,0,980,0,0,0,0,0,980,0,0,0,0,0,980,0,0,0,0,0,980,0,0,0,0,0,980,0,0,0,0,0,980,0,0,0,0,0,980,0,0,0,0,0,980,0,0,0,0,0,980,0,0,0,0,0,980,0,0,0,0,0,980,0,0,0,0,0,980,0,0,0,0,0,980,0,0,0,0,0,980,0,0,0,0,0,980,0,0,85,0,0,980,0,0,171,0,0,980,0,0,256,0,0,980,0,0,342,0,0,980,0,0,427,0,0,980,0,0,513,0,0,980,0,0,598,0,0,980,0,0,683,0,0,980,0,0,769,0,0,980,0,0,854,0,0,980,0,0,940,0,0,980,0,0,1025,0,0,980,0,0,1110,0,0,980,0,0,1196,0,0,980,0,0,1281,0,0,980,0,0,1367,0,0,980,0,0,1452,0,0,980,0,0,1537,0,0,980,0,0,1623,0,0,980,0,0,1708,0,0,980,0,0,1794,0,0,980,0,0,1879,0,0,980,0,0,1965,0,0,980,0,0,2050,0,0,980,0,0,2047,0,0,980,0,0,2038,0,0,980,0,0,2023,0,0,980,0,0,2002,0,0,980,0,0,1975,0,0,980,0,0,1943,0,0,980,0,0,1904,0,0,980,0,0,1859,0,0,980,0,0,1808,0,0,980,0,0,1751,0,0,980,0,0,1689,0,0,980,0,0,1620,0,0,980,0,0,1620,0,0,952,0,0,1620,0,0,941,0,0,1620,0,0,940,0,0,1620,0,0,940,0,0,1620,0,0,940,0,0,1620,0,0,940,0,0,1620,0,0,940,0,0,1620,0,0,940,0,0,1620,0,0,940,0,0,1620,0,0,940,0,0,1497,7,0,940,0,0,1374,14,0,940,0,0,1251,21,0,940,0,0,1129,29,0,940,0,0,1006,36,0,940,0,0,883,43,0,940,0,0,760,50,0,940,0,0,637,57,0,940,0,0,514,64,0,940,0,0,391,71,0,940,0,0,269,79,0,940,0,0,146,86,0,940,0,0,23,93,0,940,0,0,-100,100,0,940,0,0,-96,99,0,940,0,0,-82,96,0,940,0,0,-60,91,0,940,0,0,-30,84,0,940,0,0,10,75,0,940,0,0,58,64,0,940,0,0,116,51,0,940,0,0,182,36,0,940,0,0,256,19,0,940,0,0,340,0,0,940,0,0,340,0,0,996,0,0,340,0,0,1017,0,0,340,0,0,1020,0,0,340,0,0,1020,0,0,340,0,0,1020,0,0,340,0,0,1020,0,0,340,0,0,1020,0,0,340,0,0,1020,0,0,340,0,0,1020,0,0,340,0,0,1020,0,0,501,0,0,1020,0,0,662,0,0,1020,0,0,823,0,0,1020,0,0,984,0,0,1020,0,0,1145,0,0,1020,0,0,1306,0,0,1020,0,0,1467,0,0,1020,0,0,1628,0,0,1020,0,0,1789,0,0,1020,0,0,1950,0,0,1020,0,0,1947,0,0,1020,0,0,1938,0,0,1020,0,0,1924,0,0,1020,0,0,1904,0,0,1020,0,0,1878,0,0,1020,0,0,1846,0,0,1020,0,0,1808,0,0,1020,0,0,1764,0,0,1020,0,0,1715,0,0,1020,0,0,1660,0,0,1020,0,0,1660,0,0,962,0,0,1660,0,0,933,0,0,1660,0,0,922,0,0,1660,0,0,920,0,0,1660,0,0,920,0,0,1660,0,0,920,0,0,1660,0,0,920,0,0,1660,0,0,920,0,0,1632,1,123,920,0,0,1603,2,246,920,0,0,1575,2,369,920,0,0,1546,3,492,920,0,0,1518,4,615,920,0,0,1489,5,738,920,0,0,1461,5,862,920,0,0,1432,6,985,920,0,0,1404,7,1108,920,0,0,1375,8,1231,920,0,0,1347,8,1354,920,0,0,1318,9,1477,920,0,0,1290,10,1600,920,0,0,1262,11,1723,920,0,0,1233,12,1846,920,0,0,1205,12,1969,920,0,0,1176,13,2092,920,0,0,1148,14,2215,920,0,0,1119,15,2338,920,0,0,1091,15,2462,920,0,0,1062,16,2585,920,0,0,1034,17,2708,920,0,0,1005,18,2831,920,0,0,977,18,2954,920,0,0,948,19,3077,920,0,0,920,20,3200,920,0,0,920,20,3194,920,0,0,920,20,3178,920,0,0,920,20,3150,920,0,0,920,20,3111,920,0,0,920,20,3061,920,0,0,920,20,3e3,920,0,0,920,20,2928,920,0,0,920,20,2844,920,0,0,920,20,2750,920,0,0,920,20,2644,920,0,0,920,20,2528,920,0,0,920,20,2400,920,0,0,902,18,2208,920,0,0,883,17,2017,920,0,0,865,15,1825,920,0,0,847,13,1633,920,0,0,828,12,1442,920,0,0,810,10,1250,920,0,0,792,8,1058,920,0,0,773,7,867,920,0,0,755,5,675,920,0,0,737,3,483,920,0,0,718,2,292,920,0,0,700,0,100,920,0,0,700,0,56,966,0,0,700,0,25,990,0,0,700,0,6,999,0,0,700,0,0,1e3,0,0,700,0,0,1e3,0,0,700,0,0,1e3,0,0,700,0,0,1e3,0,0,700,0,0,1e3,0,0,700,0,0,1e3,0,0,700,0,0,1e3,0,0,700,0,0,1e3,0,0,700,0,0,1e3,0,0,700,0,0,1e3,0,0,700,0,0,1e3,0,0,700,0,0,1008,0,0,700,0,0,1017,0,0,700,0,0,1025,0,0,700,0,0,1033,0,0,700,0,0,1042,0,0,700,0,0,1050,0,0,700,0,0,1058,0,0,700,0,0,1067,0,0,700,0,0,1075,0,0,700,0,0,1083,0,0,700,0,0,1092,0,0,700,0,0,1100,0,0,700,0,0,1108,0,0,700,0,0,1117,0,0,700,0,0,1125,0,0,700,0,0,1133,0,0,700,0,0,1142,0,0,700,0,0,1150,0,0,700,0,0,1158,0,0,700,0,0,1167,0,0,700,0,0,1175,0,0,700,0,0,1183,0,0,700,0,0,1192,0,0,700,0,0,1200,0,0,700,0,0,1208,0,0,700,0,0,1217,0,0,700,0,0,1225,0,0,700,0,0,1233,0,0,696,0,0,1242,0,0,683,0,0,1250,0,0,665,0,0,1258,0,0,641,0,0,1267,0,0,613,0,0,1275,0,0,582,0,0,1283,0,0,550,0,0,1292,0,0,518,0,0,1300,0,0,487,0,0,1308,0,0,459,0,0,1317,0,0,435,0,0,1325,0,0,417,0,0,1333,0,0,404,0,0,1342,0,0,400,0,0,1350,0,0],room:[-.2,2.15]}}}};var qg=Mi(null,{p:[-.02,-.13,0],b:[-44,10,0],c:[-8,12,0],h:[6,-3,0],hl:1,rh:[-.06,-.2,.3],re:[-1,-.3,.5],rw:[-.8,.3,.3],lh:[.34,-.03,-.06],le:[-.3,-1,-.5],lw:[.3,1,.1],lk:0,rf:[-.27,.15,-42,0,0],lf:[.23,-.11,4,0,0],g:[1,.55],f:"focus"}),Zu=E0({id:"kalpe",name:"Kalpe",title:"The Ninja",hp:172,walkF:.034,walkB:.028,run:.07,dash:{len:14,dist:1.05},bdash:{len:18,dist:1.05},step:{len:20,dist:.95},cd:13,hipOff:.66,st:qg,style:{weight:.85,loose:1.05,walk:.8},crouch:{p:[-.03,-.38,0],b:[-46,24,0],c:[-6,22,0],h:[6,-14,0],rh:[-.12,-.18,.32],rw:[-.86,.42,.25],lh:[.3,-.16,-.1],rf:[-.3,.18,-46,0,30],lf:[.24,-.12,6,0,0]},guard:{p:[-.05,-.15,0],b:[-30,4,0],c:[-14,2,0],rh:[.3,-.06,.12],re:[-.2,-1,.7],rw:[.05,1,-.55],lh:[.3,.16,-.02],le:[0,-1,-.6],h:[0,6,0],f:"strain"},guardL:{rh:[.28,-.18,.14],rw:[.35,-.6,-.7],lh:[.28,-.14,-.1],f:"strain"},moves:{F:{nm:"Chain Fist",i:10,a:2,r:15,lv:Li,d:6,ob:1,oh:8,at:"handL",next:{F:"F2@15",H:"FH@16"},keys:[[4,"out2",{c:[2,8,0],lh:[.16,.02,-.12],p:[-.03,-.14,0]}],[10,"in2",{r:[.13,0],lf:[.4,-.1,2],c:[-34,8,0],b:[-50,12,0],lh:[.6,.13,.05],g:[1,1],p:[.06,-.14,0],f:"fierce"}],[13,"out2",{lh:[.58,.11,.07]}],[25,"io",{S:1}]]},F2:{nm:"Reed Cut",i:11,a:3,r:18,lv:Li,d:8,ob:-3,oh:6,at:"wpnR",next:{F:"F3@20",L:"FL@19"},keys:[[5,"out2",{c:[-34,6,0],rh:[-.14,.08,.36],rw:[-.8,.35,.5]}],[9,"in2",{c:[-10,6,0],rh:[.2,.14,.34],rw:[.35,.25,.9]}],[13,"lin",{r:[.12,0],lf:[.32,-.12,0],c:[30,8,0],b:[-24,10,0],rh:[.34,.08,-.24],rw:[.55,.12,-.85],lh:[.02,-.12,-.28],f:"fierce"}],[18,"out3",{c:[38,10,0],rh:[.16,.02,-.34],rw:[-.3,.2,-.95]}],[32,"io",{S:1}]]},F3:{nm:"Reed Harvest",i:16,a:3,r:24,lv:se,d:14,ob:-13,oh:4,k:tt.KB,chk:tt.KB,at:"wpnR",keys:[[6,"io",{turn:-90,c:[40,14,0],p:[0,-.18,0],rh:[.1,-.1,-.3],rw:[-.6,.1,-.8],lf:[.16,.1,-60],f:"fierce"}],[11,"lin",{turn:-210,c:[0,14,0],rh:[.12,.05,.36],rw:[-.2,.2,.95],rf:[.3,-.06,-180]}],[18,"lin",{turn:-360,r:[.34,0],c:[22,14,0],b:[-30,14,0],rh:[.4,-.04,-.1],rw:[.85,.1,-.5],rf:[-.02,.17,-400],lf:[.56,-.12,-356],lh:[-.05,0,-.35]}],[24,"out3",{c:[40,18,0],rh:[.18,-.14,-.34],rw:[-.2,-.1,-.95]}],[42,"io",{S:1,r:[.34,0]}]]},FL:{nm:"Reed Root",i:15,a:3,r:23,lv:qe,d:9,ob:-13,oh:1,at:"wpnR",keys:[[7,"out2",{p:[0,-.34,0],c:[36,26,0],b:[-20,20,0],rh:[.02,0,-.32],rw:[-.6,.6,-.6]}],[13,"in2",{p:[.05,-.42,0],c:[0,34,0],rh:[.34,-.42,0],rw:[.75,-.42,-.45],f:"fierce"}],[18,"out2",{c:[-26,32,0],rh:[.22,-.4,.4],rw:[.3,-.25,.95]}],[40,"io",{S:1}]]},FH:{nm:"Hilt and Heel",i:14,a:3,r:24,lv:se,d:13,ob:-9,oh:5,ch:14,k:tt.G2,at:"footR",push:.6,keys:[[6,"out2",{b:[-10,4,0],c:[-14,2,0],rf:[.1,.1,-10,.28,20],p:[.02,-.08,0],lh:[.2,.05,-.18]}],[13,"in2",{r:[.1,0],b:[10,-18,-8],c:[-10,10,0],p:[.1,-.03,0],rf:[.86,.02,-10,.86,-70],rh:[-.18,-.1,.36],f:"fierce"}],[17,"out2",{rf:[.84,.02,-10,.84,-68]}],[26,"io",{rf:[.2,.12,-30,.05,0],b:[-20,6,0],p:[.02,-.12,0]}],[40,"io",{S:1,r:[.16,0]}]]},H:{nm:"Falling Rain",i:15,a:3,r:23,lv:se,d:15,ob:-8,oh:5,ch:10,chk:tt.CR,at:"wpnR",next:{H:"H2@24",F:"HF@23"},keys:[[6,"out2",{p:[-.04,-.06,0],b:[-52,0,0],c:[-26,-12,0],rh:[-.1,.34,.2],re:[-.6,-.4,1],rw:[-.75,.75,.1],lh:[.3,.1,-.1],f:"fierce"}],[11,"in2",{c:[-6,0,0],rh:[.16,.42,.12],rw:[.1,1,.05]}],[17,"lin",{r:[.26,0],lf:[.48,-.11,0],p:[.06,-.2,0],b:[-26,18,0],c:[20,24,0],rh:[.44,-.2,-.04],rw:[.8,-.62,-.18],lh:[-.02,-.1,-.3]}],[21,"out3",{rh:[.32,-.4,-.12],rw:[.45,-.8,-.3],c:[24,30,0]}],[40,"io",{S:1}]]},H2:{nm:"Rising Rain",i:15,a:3,r:26,lv:se,d:16,ob:-14,oh:6,k:tt.ST,chk:tt.LA,at:"wpnR",keys:[[6,"out2",{p:[0,-.26,0],c:[30,30,0],rh:[.08,-.44,-.22],rw:[-.45,-.35,-.8]}],[14,"in2",{rh:[.4,-.18,0],rw:[.8,-.2,-.2],p:[.04,-.16,0],c:[6,10,0]}],[19,"lin",{r:[.2,0],lf:[.4,-.12,0],p:[.05,-.02,0],b:[-46,-6,0],c:[-26,-14,0],rh:[.22,.42,.26],rw:[-.15,.95,.5],f:"shout"}],[23,"out2",{rh:[.06,.42,.34],rw:[-.6,.6,.5]}],[43,"io",{S:1}]]},HF:{nm:"Rain Splits",i:16,a:3,r:23,lv:Li,d:12,ob:-7,oh:5,k:tt.H2,at:"footL",keys:[[7,"io",{turn:-120,p:[0,-.1,0],c:[-20,8,0],rf:[.24,.02,-100],rh:[0,-.1,.28],rw:[-.7,.3,.4]}],[14,"in2",{turn:-290,r:[.2,0],b:[-60,-26,0],c:[-10,4,0],rf:[.28,.04,-300],lf:[.98,-.05,-300,1.12,10],p:[.04,-.03,0],lh:[-.1,.05,-.3],f:"fierce"}],[19,"lin",{turn:-330,lf:[.9,.16,-340,1.06,10]}],[27,"io",{turn:-360,lf:[.44,-.1,-356,0,0],b:[-44,8,0],p:[0,-.16,0]}],[41,"io",{S:1}]]},L:{nm:"Ankle Cut",i:17,a:3,r:22,lv:qe,d:10,ob:-13,oh:2,ch:8,at:"wpnR",crH:[8,26],next:{H:"LH@27"},keys:[[8,"out2",{p:[-.02,-.38,0],b:[-50,24,0],c:[-28,24,0],rh:[-.1,-.24,.44],rw:[-.4,.05,.9],h:[10,-16,0]}],[14,"in2",{rh:[.26,-.5,.32],rw:[.65,-.16,.72],c:[0,32,0]}],[19,"lin",{r:[.12,0],lf:[.32,-.14,0],p:[.04,-.42,0],c:[26,36,0],rh:[.36,-.46,-.14],rw:[.65,-.16,-.75],f:"fierce"}],[24,"out3",{rh:[.18,-.38,-.34],rw:[-.2,.05,-.95]}],[41,"io",{S:1}]]},LH:{nm:"Crane Leaves the Reeds",i:18,a:3,r:28,lv:se,d:15,ob:-15,oh:0,k:tt.LA,vy:.15,at:"wpnR",keys:[[8,"io",{p:[0,-.4,0],c:[34,34,0],rh:[.06,-.42,-.3],rw:[-.6,-.1,-.8]}],[17,"in2",{rh:[.44,-.2,0],rw:[.85,-.1,-.2],p:[.06,-.16,0],c:[0,8,0]}],[22,"lin",{r:[.22,0],lf:[.42,-.12,0],p:[.06,.02,0],b:[-48,-8,0],c:[-26,-16,0],rh:[.2,.46,.22],rw:[-.2,.98,.4],f:"shout"}],[26,"out2",{rh:[.02,.4,.34],rw:[-.7,.5,.5]}],[48,"io",{S:1}]]},fF:{nm:"Needle",i:13,a:3,r:20,lv:se,d:11,ob:-5,oh:5,at:"wpnR",next:{F:"fF2@21"},keys:[[6,"out2",{c:[-28,6,0],b:[-50,8,0],rh:[-.1,.02,.26],re:[-1,.1,.5],rw:[.95,.05,0],p:[-.05,-.12,0]}],[13,"in3",{r:[.28,0],lf:[.54,-.1,0],p:[.08,-.17,0],b:[-26,16,0],c:[16,12,0],rh:[.54,.02,.04],rw:[1,.02,0],lh:[-.1,-.05,-.3],f:"fierce"}],[16,"lin",{rh:[.56,.02,.03]}],[23,"io",{rh:[.2,-.05,.22]}],[35,"io",{S:1}]]},fF2:{nm:"Needle and Thread",i:15,a:3,r:23,lv:Li,d:11,ob:-8,oh:7,k:tt.H2,at:"tip",r_:.12,keys:[[6,"out2",{c:[20,4,0],lh:[-.1,.12,-.36],x:{0:-.35,1:1.2,2:-.5,3:.6}}],[11,"lin",{c:[0,4,0],lh:[.3,.22,-.3],x:{0:.6,1:1.6,2:-.7,3:1}}],[15,"lin",{r:[.08,0],c:[-34,8,0],lh:[.56,.12,0],x:{0:1.55,1:1.36,2:-.05},f:"fierce"}],[18,"lin",{x:{0:1.35,1:1.25,2:.4},lh:[.5,.05,.12]}],[27,"io",{x:{0:.3,1:.8,2:-.1,3:.8}}],[40,"io",{S:1}]]},fH:{nm:"Severed Shadow",i:18,a:3,r:26,lv:se,d:21,ob:-9,oh:3,k:tt.KB,vx:.095,pow:4,at:"wpnR",keys:[[9,"io",{r:[.1,0],p:[-.06,-.1,0],b:[-60,-4,0],c:[-34,-8,0],rh:[-.18,.28,.26],rw:[-.8,.6,-.1],lh:[.36,.05,-.05],rf:[-.17,.15,-44],lf:[.3,-.11,4],f:"fierce"}],[14,"in2",{r:[.26,0],c:[0,4,0],rh:[.22,.3,.26],rw:[.35,.8,.6]}],[20,"lin",{r:[.5,0],rf:[.1,.16,-40],lf:[.8,-.12,0],p:[.08,-.22,0],b:[-10,20,0],c:[38,22,0],rh:[.36,-.16,-.26],rw:[.55,-.45,-.72],lh:[-.12,0,-.32],f:"shout"}],[26,"out3",{rh:[.14,-.28,-.4],rw:[-.35,-.3,-.9],c:[46,26,0]}],[46,"io",{S:1,r:[.56,0]}]]},fL:{nm:"Reed Slide",i:20,a:5,r:22,lv:qe,d:13,ob:-16,oh:0,k:tt.L2,at:"footL",crH:[8,32],keys:[[8,"io",{r:[.12,0],p:[-.05,-.36,0],b:[-30,-10,0],c:[0,14,0],lf:[.3,-.1,0,.02,-20]}],[19,"io",{r:[.8,0],p:[-.24,-.62,0],b:[-50,-38,-16],c:[10,24,0],h:[0,14,0],lf:[1.32,-.02,0,.05,-38],rf:[.72,.2,-60,.02,0],rh:[-.2,.05,.4],rw:[-.7,.6,.3],lh:[-.18,-.3,-.34],f:"fierce"}],[25,"out2",{r:[1,0],lf:[1.52,-.02,0,.05,-38],rf:[.92,.2,-60,.02,0]}],[36,"io",{r:[1.05,0],p:[0,-.34,0],b:[-44,16,0],c:[0,20,0],rf:[.8,.16,-44,0,20],lf:[1.28,-.12,4,0,0]}],[46,"io",{S:1}]]},bF:{nm:"Chain Lash",i:16,a:3,r:22,lv:Li,d:10,ob:-4,oh:6,at:"tip",keys:[[7,"out2",{p:[-.06,-.12,0],c:[26,0,0],lh:[-.14,.24,-.34],x:{0:-.6,1:1.7,2:-.6,3:.8}}],[12,"lin",{c:[4,2,0],lh:[.24,.38,-.24],x:{0:.8,1:2,2:-.4,3:1}}],[16,"lin",{c:[-34,10,0],b:[-52,14,0],p:[.04,-.15,0],lh:[.56,.12,.02],x:{0:1.95,1:1.36,2:0},f:"fierce"}],[19,"lin",{x:{0:1.75,1:1.05,2:.25},lh:[.54,.02,.06]}],[28,"io",{lh:[.3,0,-.1],x:{0:.4,1:.9,2:0,3:.8}}],[40,"io",{S:1}]]},bH:{nm:"Closing Circle",i:20,a:4,r:25,lv:se,d:18,ob:-12,oh:6,ch:20,k:tt.H2,chk:tt.SP,at:"wpnR",track:1,wide:.12,keys:[[8,"io",{p:[-.05,-.2,0],b:[-64,8,0],c:[-40,10,0],rh:[-.24,-.02,.3],rw:[-.9,.1,-.35],lh:[.26,.02,.1]}],[16,"in2",{b:[-30,10,0],c:[-6,10,0],rh:[.14,0,.46],rw:[.3,.02,1]}],[23,"lin",{r:[.16,0],lf:[.36,-.14,6],p:[.03,-.2,0],b:[4,12,0],c:[44,12,0],rh:[.28,0,-.36],rw:[.35,.02,-.95],lh:[-.2,0,-.26],f:"fierce"}],[28,"out3",{rh:[.04,.02,-.42],rw:[-.75,.1,-.7]}],[48,"io",{S:1}]]},bL:{nm:"Root Snare",i:22,a:4,r:24,lv:qe,d:9,ob:-14,oh:5,ch:14,at:"tip",keys:[[9,"io",{p:[-.04,-.3,0],c:[22,20,0],lh:[-.16,-.05,-.4],x:{0:-.4,1:.6,2:-.7,3:.8}}],[17,"in2",{c:[0,26,0],lh:[.3,-.24,-.3],x:{0:1,1:.35,2:-.8,3:1}}],[24,"lin",{p:[.02,-.38,0],c:[-34,32,0],lh:[.48,-.36,.12],x:{0:1.65,1:.1,2:.15},f:"fierce"}],[31,"io",{lh:[.1,-.2,.1],c:[-10,22,0],x:{0:.8,1:.15,2:.3}}],[40,"io",{x:{0:.3,1:.7,2:-.1,3:.6}}],[49,"io",{S:1}]]},dF:{nm:"Low Needle",crouch:1,i:13,a:2,r:19,lv:se,d:9,ob:-6,oh:4,at:"wpnR",endLow:1,keys:[[6,"out2",{c:[-28,22,0],rh:[-.1,-.14,.28],rw:[.95,.12,0]}],[13,"in3",{r:[.14,0],p:[.05,-.34,0],lf:[.42,-.12,4],c:[18,24,0],rh:[.54,-.06,.04],rw:[1,.1,0],f:"fierce"}],[16,"lin",{}],[33,"io",{S:1}]]},dH:{nm:"Heron Takes Wing",crouch:1,i:15,a:3,r:31,lv:se,d:16,ob:-16,oh:10,k:tt.LA,at:"wpnR",keys:[[7,"io",{p:[0,-.4,0],b:[-56,20,0],c:[-34,26,0],rh:[-.06,-.42,.36],rw:[-.5,-.35,.6]}],[14,"in2",{rh:[.4,-.28,.12],rw:[.9,-.25,.1],c:[0,14,0],p:[.04,-.22,0]}],[19,"lin",{r:[.24,0],lf:[.46,-.12,0],p:[.06,.02,0],b:[-20,-8,0],c:[26,-18,0],rh:[.26,.48,-.02],rw:[.05,1,-.2],lh:[-.06,-.16,-.3],f:"shout"}],[23,"out2",{rh:[.04,.46,-.1],rw:[-.65,.7,-.3]}],[34,"io",{rh:[0,.1,.3],rw:[-.8,.5,.2],p:[0,-.12,0],b:[-40,8,0],c:[-6,8,0]}],[48,"io",{S:1}]]},dL:{nm:"Under the Reeds",crouch:1,i:16,a:3,r:24,lv:qe,d:8,ob:-12,oh:1,at:"footR",endLow:1,keys:[[8,"io",{p:[.06,-.46,0],b:[-20,26,0],c:[-26,28,0],rh:[-.2,-.1,.36],lh:[.2,-.44,-.2],rf:[-.1,.34,-60,.04,0]}],[16,"in2",{r:[.06,0],b:[34,20,-8],c:[-10,24,0],p:[.04,-.46,0],lf:[.2,-.14,30],rf:[.86,.1,20,.05,0],f:"fierce"}],[19,"lin",{b:[56,20,-8],rf:[.78,-.3,60,.05,0]}],[30,"io",{b:[-30,26,0],c:[-6,22,0],p:[0,-.4,0],rf:[-.2,.18,-40,0,30],lf:[.26,-.12,6]}],[42,"io",{S:1}]]},rF:{nm:"Dragonfly",i:15,a:4,r:21,lv:se,d:16,ob:-9,oh:6,k:tt.KB,at:"wpnR",keys:[[7,"io",{r:[.36,0],lf:[.2,-.1,0,.12,10],c:[-34,10,0],rh:[-.08,.06,.28],rw:[.96,0,0],p:[.02,-.1,0]}],[15,"in2",{r:[.98,0],lf:[1.26,-.1,0,0,0],rf:[.4,.16,-50,0,50],p:[.1,-.24,0],b:[-22,24,0],c:[20,16,0],rh:[.56,.06,.04],rw:[1,.02,0],lh:[-.2,.06,-.34],f:"shout"}],[19,"lin",{r:[1.06,0]}],[40,"io",{S:1,r:[1.1,0]}]]},rH:{nm:"Moon Falls",i:24,a:4,r:24,lv:se,d:22,ob:-4,oh:6,k:tt.DN,chk:tt.CR,slam:1,at:"wpnR",crL:[6,23],keys:[[6,"out2",{y:.05,p:[0,-.24,0],c:[-20,16,0],rh:[-.1,.1,.3],rw:[-.8,.5,.2]}],[15,"out2",{y:.62,r:[.55,0],p:[0,-.08,0],b:[-50,-10,0],c:[-22,-18,0],rh:[-.06,.48,.14],rw:[-.6,.8,0],rf:[.34,.14,-30,.2,40],lf:[.8,-.1,0,.36,20],f:"fierce"}],[21,"in2",{y:.34,r:[.85,0],rh:[.26,.44,.1],rw:[.3,.95,0],c:[0,0,0]}],[26,"lin",{y:0,r:[1.02,0],p:[.05,-.34,0],b:[-20,30,0],c:[20,34,0],rh:[.4,-.4,-.04],rw:[.85,-.45,-.1],rf:[.78,.18,-40,0,30],lf:[1.28,-.12,0,0,0],f:"shout"}],[32,"out2",{}],[51,"io",{S:1,r:[1.05,0]}]]},rL:{nm:"Skimming Stone",i:18,a:4,r:26,lv:qe,d:14,ob:-18,oh:-2,k:tt.L2,at:"wpnR",crH:[8,30],keys:[[9,"io",{r:[.4,0],p:[0,-.4,0],b:[-60,26,0],c:[-30,26,0],rh:[-.1,-.26,.42],rw:[-.4,0,.95]}],[15,"in2",{r:[.8,0],rh:[.26,-.48,.3],rw:[.7,-.12,.7],rf:[.2,.2,-50,0,40],lf:[1.05,-.12,0]}],[21,"lin",{r:[1,0],turn:0,c:[40,38,0],b:[-10,26,0],rh:[.3,-.44,-.24],rw:[.4,-.12,-.9],f:"shout"}],[28,"out3",{rh:[.06,-.34,-.38],rw:[-.6,.05,-.8]}],[47,"io",{S:1,r:[1.05,0]}]]},sF:{nm:"Off the Path",i:12,a:3,r:20,lv:Li,d:11,ob:-2,oh:8,k:tt.H2,at:"wpnR",keys:[[5,"out2",{c:[30,6,0],b:[-20,8,0],rh:[.02,.1,-.3],rw:[-.6,.3,-.7]}],[9,"in2",{rh:[.36,.12,-.24],rw:[.6,.2,-.75],c:[8,6,0]}],[14,"lin",{r:[.14,0],lf:[.34,-.12,0],c:[-36,6,0],b:[-52,8,0],rh:[.36,.12,.34],rw:[.5,.15,.9],f:"fierce"}],[19,"out3",{rh:[.1,.08,.46],rw:[-.5,.2,.85]}],[34,"io",{S:1}]]},sH:{nm:"Heel of the Moon",i:17,a:3,r:27,lv:se,d:17,ob:-13,oh:4,k:tt.LA,vy:.145,at:"footL",keys:[[7,"io",{p:[-.02,-.26,0],b:[-60,10,0],c:[-20,10,0],lf:[.1,-.06,0,.05,20]}],[15,"in2",{r:[.2,0],p:[-.02,0,0],b:[-70,-46,0],c:[-10,-10,0],h:[0,20,0],lf:[.92,.02,0,1.1,-60],rf:[.05,.1,-60],rh:[-.2,-.2,.3],f:"fierce"}],[20,"out2",{lf:[.7,.06,0,1.36,-80],b:[-70,-56,0]}],[30,"io",{lf:[.44,-.1,0,0,0],b:[-46,8,0],p:[0,-.18,0]}],[46,"io",{S:1}]]},sL:{nm:"Hidden Current",i:17,a:3,r:22,lv:qe,d:12,ob:-12,oh:3,at:"wpnR",keys:[[8,"io",{turn:120,p:[0,-.34,0],c:[20,24,0],rh:[.1,-.2,.3],rw:[-.2,-.2,.9],rf:[.1,-.12,100]}],[15,"in2",{turn:300,c:[-10,30,0],rh:[.36,-.44,.1],rw:[.8,-.3,.5],lf:[.1,-.16,260],rf:[-.1,.2,300]}],[20,"lin",{turn:360,r:[.12,0],c:[30,34,0],p:[.04,-.4,0],rh:[.36,-.44,-.12],rw:[.7,-.24,-.6],lf:[.4,-.12,364],rf:[-.18,.16,318],f:"fierce"}],[25,"out3",{rh:[.12,-.36,-.36],rw:[-.3,0,-.9]}],[41,"io",{S:1}]]},wF:{nm:"Pommel Rise",crouch:1,i:11,a:2,r:17,lv:se,d:9,ob:-4,oh:6,at:"handR",r_:.14,keys:[[5,"out2",{p:[0,-.32,0],c:[-22,16,0],rh:[.02,-.28,.28],rw:[-.9,.3,.1]}],[11,"in2",{r:[.14,0],p:[.05,-.06,0],lf:[.38,-.11,2],b:[-20,4,0],c:[26,0,0],rh:[.48,.1,.02],rw:[-.75,-.7,.2],f:"fierce"}],[14,"out2",{rh:[.46,.14,0]}],[29,"io",{S:1}]]},wH:{nm:"Reeds Part",crouch:1,i:15,a:3,r:27,lv:se,d:15,ob:-13,oh:10,k:tt.LA,vy:.158,at:"wpnR",keys:[[7,"io",{p:[0,-.4,0],c:[30,30,0],rh:[0,-.4,-.26],rw:[-.7,-.2,-.6]}],[14,"in2",{rh:[.4,-.2,0],rw:[.9,-.2,.05],c:[0,10,0],p:[.04,-.18,0]}],[19,"lin",{r:[.18,0],lf:[.4,-.11,2],p:[.05,.02,0],b:[-56,-6,0],c:[-34,-14,0],rh:[.18,.44,.34],rw:[0,.9,.6],f:"shout"}],[24,"out2",{rh:[0,.4,.4],rw:[-.6,.6,.5]}],[44,"io",{S:1}]]},KM:{nm:"Bamboo Kick",crouch:1,i:17,a:3,r:22,lv:se,d:12,ob:-11,oh:6,k:tt.KB,vx:.06,at:"footR",keys:[[8,"io",{p:[-.1,-.52,0],b:[-10,-40,0],c:[0,20,0],lh:[-.2,-.4,-.2],rf:[.2,.1,0,.3,-20],lf:[.1,-.12,10]}],[17,"in2",{p:[.04,-.16,0],b:[0,-52,0],c:[0,6,0],rf:[.86,.02,0,.92,-60],f:"fierce"}],[21,"out2",{}],[32,"io",{p:[0,-.2,0],b:[-30,10,0],c:[0,10,0],rf:[-.1,.14,-40,0,0]}],[41,"io",{S:1}]]},KL:{nm:"Wake Sweep",crouch:1,i:19,a:3,r:23,lv:qe,d:9,ob:-14,oh:3,at:"footL",keys:[[9,"io",{p:[-.06,-.52,0],b:[-60,20,0],c:[-20,30,0],rh:[0,-.4,.3],lf:[.2,-.3,-20,.03,0]}],[19,"in2",{p:[0,-.48,0],b:[-100,26,0],c:[-14,26,0],lf:[.9,.02,-80,.05,0],f:"fierce"}],[22,"lin",{lf:[.8,.34,-110,.05,0]}],[33,"io",{b:[-46,16,0],c:[0,20,0],p:[0,-.3,0],lf:[.23,-.11,4,0,0]}],[44,"io",{S:1}]]},T:{nm:"Borrowed Balance",i:12,a:3,r:24,reach:1.06,thr:{brk:20,len:76,down:26,hits:[[34,12,2],[62,22,4]],keys:[[6,"out2",{lh:[.46,.02,0],rh:[.3,-.2,.2],g:[1,1],gl:1,r:[0,0]}],[20,"io",{b:[-20,18,0],c:[-20,20,0],lh:[.3,-.18,.06],p:[.02,-.2,0]}],[34,"in2",{gl:1,b:[-4,6,0],c:[30,-4,0],rf:[.4,.1,-10,.62,10],p:[.02,-.08,0],f:"fierce"}],[42,"io",{gl:0,rf:[-.2,.16,-42,0,0],b:[-50,0,0],c:[-30,-10,0],rh:[-.06,.4,.2],rw:[-.6,.8,.1],lh:[.3,.1,-.1]}],[52,"io",{rh:[.1,.44,.14],rw:[-.1,1,0]}],[62,"in3",{lf:[.4,-.12,0],b:[-16,24,0],c:[20,32,0],p:[.05,-.28,0],rh:[.42,-.34,0],rw:[.8,-.6,-.1],f:"shout"}],[66,"lin",{}],[76,"io",{S:1}]],vkeys:[[0,"io",{r:[.86,0]}],[8,"out2",{c:[0,14,0],p:[.05,-.05,0],r:[.82,0],f:"wide"}],[20,"io",{b:[0,24,0],c:[0,30,0],h:[0,10,0],p:[.05,-.14,0],r:[.74,0]}],[34,"in2",{r:[.78,0]}],[37,"out3",{hl:0,b:[0,-10,0],c:[0,-22,0],h:[0,-30,0],p:[-.08,0,0],rh:[.05,.1,.3],lh:[.05,.1,-.3],f:"pain"}],[50,"io",{r:[.9,0],c:[0,10,0],h:[0,16,0],p:[-.05,-.12,0]}],[62,"io",{c:[0,6,0]}],[70,"in2",{air:1,b:[0,-60,0],p:[-.05,-.36,0],c:[0,10,0],rh:[.1,.2,.4],lh:[.1,.2,-.4],rf:[.2,.14,0,.1,10],lf:[.2,-.14,0,.16,10]}],[76,"in2",{b:[0,-88,0],p:[-.05,-.64,0],r:[1.02,0],rf:[.05,.14,0,.04,20],lf:[.05,-.14,0,.1,10]}]]},keys:[[6,"out2",{c:[16,10,0],lh:[.16,.05,-.2],rh:[0,-.1,.3],g:[1,.1]}],[12,"in2",{r:[.2,0],lf:[.44,-.1,2],c:[-26,18,0],lh:[.56,.05,.02],p:[.05,-.16,0],f:"fierce"}],[16,"lin",{}],[38,"io",{S:1}]]},TF:{nm:"Leash",i:12,a:3,r:26,reach:1.12,thr:{brk:14,len:92,down:28,hits:[[40,10,2],[80,28,4]],keys:[[8,"io",{turn:0,lh:[.4,.18,-.1],rh:[.42,.18,.14],rw:[0,1,0],x:{0:.8,1:1.2,2:0,3:.9}}],[24,"io",{turn:180,r:[.1,0],rf:[.2,-.14,150],lf:[-.05,.12,190],c:[0,10,0],b:[0,14,0],lh:[-.02,.18,-.12],rh:[0,.16,.16],x:{0:.5,1:1.2,2:0}}],[40,"in2",{p:[.06,-.24,0],b:[0,40,0],c:[0,20,0],lh:[.24,-.1,-.12],rh:[.22,-.1,.14],f:"strain"}],[56,"io",{p:[.06,-.26,0],b:[0,44,0]}],[66,"in2",{p:[.1,-.3,0],b:[0,70,0],c:[0,34,0],lh:[.3,-.36,-.1],rh:[.3,-.34,.1],f:"shout",x:{3:0}}],[80,"io",{b:[0,40,0],c:[0,20,0]}],[92,"io",{turn:180,rf:[-.17,.15,138,0,0],lf:[.33,-.11,184,0,0],p:[-.02,-.13,0],b:[-44,10,0],c:[-8,12,0],rh:[-.06,-.2,.3],rw:[-.8,.3,.3],lh:[.34,-.03,-.06],f:"focus"}]],swap:1,vkeys:[[0,"io",{r:[.86,0]}],[10,"out2",{hl:0,h:[0,-10,0],lh:[.16,.12,.05],rh:[.16,.12,.05],f:"wide"}],[24,"io",{r:[.46,0],c:[0,-10,0],lh:[.12,.18,.08],rh:[.12,.18,-.08],f:"pain"}],[40,"in2",{air:1,r:[.24,0],b:[0,30,0],c:[0,-20,0],h:[0,-20,0],x:{5:1},y:.32,rf:[-.2,.12,0,.1,40],lf:[-.1,-.12,0,.1,40]}],[56,"io",{y:.34,b:[0,36,0],rf:[-.16,.12,0,.16,40],lf:[-.2,-.12,0,.05,40]}],[68,"lin",{r:[-.3,0],y:.9,b:[0,150,0],c:[0,30,0],rf:[.2,.12,0,.2,20],lf:[.2,-.12,0,.2,20],rh:[.2,.3,.2],lh:[.2,.3,-.2]}],[80,"in2",{r:[-.95,0],y:0,b:[0,268,0],c:[0,0,0],p:[0,-.62,0]}],[92,"out2",{r:[-1.05,0],b:[0,270,0],p:[0,-.64,0],rf:[.02,.15,0,.03,20],lf:[.1,-.12,0,.12,10],x:{5:0}}]]},keys:[[6,"out2",{c:[20,6,0],lh:[.1,.18,-.24],rh:[.1,.1,.3],x:{0:.2,1:1.2,2:0,3:.6}}],[12,"in2",{r:[.24,0],lf:[.48,-.1,2],c:[-14,14,0],lh:[.54,.16,-.06],rh:[.42,.12,.16],rw:[0,1,0],x:{0:.8,1:1.25,2:.05,3:1},f:"fierce"}],[16,"lin",{}],[40,"io",{S:1}]]},TB:{nm:"Two Shadows",i:12,a:3,r:24,reach:1.06,thr:{brk:14,len:84,down:24,face:1,hits:[[30,9,2],[60,25,4]],keys:[[8,"io",{gr:0,lh:[.44,.1,0],p:[.04,-.12,0]}],[18,"in2",{r:[.8,.42],rf:[.5,.6,-20],lf:[1,.36,0],c:[-30,10,0],lh:[.2,0,-.2]}],[30,"io",{r:[1.52,0],turn:180,rf:[1.7,-.12,150],lf:[1.28,.12,190],c:[-30,6,0],b:[-30,6,0],rh:[-.1,.1,.3],rw:[-.6,.4,.5]}],[44,"io",{c:[-44,0,0],rh:[-.18,.3,.24],rw:[-.8,.6,0]}],[60,"in3",{lf:[1.14,.12,186],c:[36,20,0],b:[-4,18,0],p:[.05,-.24,0],rh:[.34,-.2,-.26],rw:[.5,-.5,-.7],f:"shout"}],[66,"out2",{rh:[.1,-.28,-.4],rw:[-.4,-.3,-.85]}],[84,"io",{turn:180,r:[1.52,0],rf:[1.79,-.15,138,0,0],lf:[1.29,.11,184,0,0],p:[-.02,-.13,0],b:[-44,10,0],c:[-8,12,0],rh:[-.06,-.2,.3],rw:[-.8,.3,.3],lh:[.34,-.03,-.06],f:"focus"}]],swap:1,vkeys:[[0,"io",{r:[.86,0]}],[10,"out2",{c:[0,6,0],f:"wide",p:[-.03,0,0]}],[24,"io",{c:[30,4,0],h:[40,0,0]}],[30,"io",{c:[36,4,0],h:[60,0,0],hl:1}],[58,"io",{c:[50,0,0],h:[70,0,0],p:[0,-.06,0]}],[64,"out3",{hl:0,air:1,b:[0,30,0],c:[0,-24,0],h:[0,-20,0],p:[0,-.1,0],rh:[-.1,.2,.4],lh:[-.1,.2,-.4],rf:[-.1,.12,0,.1,40],lf:[0,-.12,0,.1,40],f:"pain",r:[.8,0]}],[78,"in2",{b:[0,88,0],p:[0,-.64,0],c:[0,-4,0],r:[.42,0],rh:[.22,.24,.3],lh:[.1,.3,-.3],rf:[-.02,.13,0,.02,55],lf:[.02,-.12,0,.05,55]}],[84,"lin",{}]]},keys:[[6,"out2",{c:[16,10,0],lh:[.1,.1,-.24],g:[1,.1]}],[12,"in2",{r:[.2,0],lf:[.44,-.1,2],c:[-30,14,0],lh:[.56,.12,.05],p:[.05,-.14,0],f:"fierce"}],[16,"lin",{}],[38,"io",{S:1}]]},S:{nm:"Smoke Step",sk:"smoke",i:99,tot:44,ctr:[3,26],keys:[[5,"out3",{p:[0,-.16,0],b:[-10,0,0],c:[0,0,0],rh:[.1,-.4,.2],rw:[.4,-1,.2],lh:[.22,.08,.05],le:[0,-1,-.5],h:[0,20,0],g:[1,0],f:"shut"}],[28,"io",{p:[0,-.18,0]}],[44,"io",{S:1}]]},S2:{nm:"Smoke Clears",i:15,a:3,r:22,lv:se,d:14,ob:-4,oh:6,k:tt.SP,at:"wpnR",keys:[[1,"lin",{p:[0,-.3,0],c:[-40,10,0],rh:[-.2,.1,.3],rw:[-.9,.3,0],f:"fierce"}],[9,"io",{c:[-44,6,0],rh:[-.22,.18,.28],rw:[-.85,.5,.1],p:[0,-.2,0]}],[17,"in2",{r:[.2,0],lf:[.42,-.12,0],c:[36,14,0],b:[-16,14,0],rh:[.34,0,-.24],rw:[.5,0,-.85],lh:[-.1,0,-.3],f:"shout"}],[23,"out3",{rh:[.08,-.05,-.4],rw:[-.5,0,-.85]}],[39,"io",{S:1}]]},FIN:{nm:"Nine Reeds",i:17,a:4,r:30,lv:se,d:6,ob:-18,oh:0,cine:1,at:"wpnR",keys:[[9,"io",{p:[-.08,-.22,0],b:[-60,10,0],c:[-34,6,0],rh:[-.16,-.02,.28],rw:[.95,.05,0],h:[20,-4,0],f:"focus"}],[17,"in3",{r:[.56,0],lf:[.84,-.1,0],rf:[.05,.15,-44],p:[.08,-.24,0],b:[-22,20,0],c:[20,14,0],rh:[.56,.02,.02],rw:[1,0,0],lh:[-.2,0,-.34],f:"shout"}],[22,"lin",{}],[50,"io",{S:1,r:[.6,0]}]],cine:{len:232,face:1,hits:[[22,6,2],[46,6,2],[70,6,2],[118,8,3],[186,28,5]],keys:[[0,"lin",{r:[0,0],lf:[.3,-.1,0],rf:[-.45,.15,-44],p:[.08,-.24,0],b:[-22,20,0],c:[20,14,0],rh:[.56,.02,.02],rw:[1,0,0],f:"fierce"}],[14,"io",{c:[-30,10,0],b:[-50,16,0],rh:[-.14,-.05,.36],rw:[-.9,.1,.3],p:[-.04,-.28,0]}],[23,"in2",{r:[2.1,.32],lf:[2.44,.22,0],rf:[1.7,.44,-44,0,40],c:[40,18,0],b:[-10,24,0],p:[.05,-.32,0],rh:[.2,-.05,-.36],rw:[-.3,0,-.95],f:"shout"}],[36,"io",{turn:180,lf:[1.86,.38,184],rf:[2.36,.12,138],c:[-34,10,0],b:[-50,12,0],rh:[-.16,.1,.32],rw:[-.9,.3,.2],f:"focus"}],[47,"in2",{r:[-.55,-.3],lf:[-.9,-.2,180],rf:[-.15,-.44,138,0,40],c:[40,18,0],b:[-10,24,0],rh:[.2,.1,-.36],rw:[-.3,.2,-.95],f:"shout"}],[60,"io",{turn:360,lf:[-.32,-.42,364],rf:[-.82,-.16,318],c:[-34,10,0],b:[-50,12,0],rh:[-.16,-.2,.36],rw:[-.9,-.05,.3],f:"focus"}],[71,"in2",{r:[1.05,.55],lf:[1.42,.4,364],rf:[.7,.7,318,0,40],c:[30,24,0],p:[.05,-.36,0],rh:[.36,.36,-.1],rw:[.2,.95,-.3],f:"shout"}],[80,"io",{r:[1,.4],y:0,p:[0,-.4,0],c:[0,30,0],b:[-30,24,0],rh:[.1,-.3,.3],rw:[-.7,-.2,.4],lf:[1.2,.3,364,0,0],rf:[.75,.55,318,0,0]}],[98,"out2",{r:[.4,.1],y:1.7,p:[0,-.05,0],b:[-40,-14,0],c:[-20,-20,0],rh:[-.04,.5,.12],rw:[-.5,.9,0],rf:[.2,.22,320,.22,40],lf:[.65,0,364,.38,20],f:"fierce"}],[110,"in2",{r:[.2,0],y:1,rh:[.2,.5,.1],rw:[.1,1,0]}],[118,"lin",{r:[.1,0],y:0,p:[.04,-.42,0],b:[-20,34,0],c:[16,40,0],rh:[.4,-.44,0],rw:[.9,-.4,0],rf:[-.15,.18,318,0,40],lf:[.36,-.12,364,0,0],f:"shout"}],[136,"io",{f:"shut"}],[160,"io",{turn:540,r:[-.05,0],lf:[-.28,.12,544],rf:[.2,-.16,500],p:[0,-.08,0],b:[-20,2,0],c:[-6,2,0],h:[0,14,0],rh:[.2,-.1,.1],rw:[.4,.6,-.8],lh:[.2,-.1,-.04],g:[1,1],f:"shut"}],[184,"io",{rh:[-.06,-.1,.24],rw:[-.8,.5,-.1],h:[0,18,0]}],[187,"out3",{rh:[-.1,-.08,.22],rw:[-.85,.5,-.1],p:[0,-.1,0]}],[214,"io",{h:[0,8,0]}],[232,"io",{turn:720,lf:[.18,-.11,724],rf:[-.32,.15,678],p:[-.02,-.13,0],b:[-44,10,0],c:[-8,12,0],h:[6,-3,0],rh:[-.06,-.2,.3],rw:[-.8,.3,.3],lh:[.34,-.03,-.06],f:"focus"}]],vkeys:[[0,"lin",{r:[1.05,0],hl:.3,c:[0,26,0],p:[-.1,-.06,0],b:[0,10,0],f:"pain"}],[18,"io",{c:[0,14,0],p:[-.05,-.1,0]}],[23,"out3",{r:[1.1,-.05],c:[40,-16,12],h:[20,-10,0],p:[-.02,-.02,-.04],rh:[0,.05,.3],lh:[0,0,-.3]}],[44,"io",{c:[10,6,0],h:[0,6,0],p:[0,-.1,0]}],[48,"out3",{r:[1.02,.05],c:[-40,-14,-12],h:[-20,-10,0],p:[.02,-.02,.05]}],[68,"io",{c:[-6,12,0],h:[0,10,0],p:[0,-.12,0]}],[72,"out3",{r:[1.05,-.02],c:[30,-20,10],h:[10,-30,0],p:[-.04,.02,0],rh:[0,.2,.3],lh:[0,.2,-.3]}],[100,"io",{c:[0,10,0],h:[0,-20,0],p:[-.04,-.12,0],rh:[0,-.3,.2],lh:[0,-.3,-.2]}],[120,"out3",{c:[0,-8,0],h:[0,-26,0],p:[-.1,-.05,0],r:[1.1,0]}],[150,"io",{c:[0,6,0],h:[0,10,0],p:[-.04,-.12,0],f:"hurt"}],[185,"io",{c:[4,8,0],h:[0,12,0]}],[190,"out3",{c:[0,-20,0],h:[0,-34,0],p:[-.04,.02,0],rh:[-.1,.1,.4],lh:[-.1,.1,-.4],f:"pain"}],[204,"io",{air:0,p:[.04,-.42,0],b:[0,24,0],c:[0,20,0],h:[0,24,0],rf:[-.1,.13,0,0,62],lf:[-.12,-.1,0,0,50],rh:[.05,-.4,.2],lh:[.05,-.4,-.2],f:"shut"}],[222,"in2",{air:1,b:[0,88,0],c:[0,-4,0],h:[40,-8,0],p:[.05,-.64,0],rh:[.22,.24,.3],lh:[.1,.3,-.3],rf:[-.02,.13,0,.02,55],lf:[.02,-.12,0,.05,55]}],[232,"lin",{}]],cam:[[0,{eye:[.3,1.2,3],at:[.6,1.05,0],fov:30}],[14,{eye:[.1,1.1,2.4],at:[.5,1.05,0],fov:30}],[16,{cut:1,eye:[3.6,.7,1.7],at:[1,1,0],fov:36}],[34,{eye:[3.9,.8,1.6],at:[1.2,1,0],fov:36}],[38,{cut:1,eye:[-1.9,1,1.9],at:[1,1,0],fov:36}],[58,{eye:[-2.2,1.1,1.9],at:[.9,1.05,0],fov:36}],[62,{cut:1,eye:[1,.45,3.2],at:[1,1.1,0],fov:34}],[78,{eye:[1,.5,3.4],at:[1,1.2,0],fov:34}],[82,{cut:1,eye:[2.6,.35,2.6],at:[.7,1.3,0],fov:42}],[98,{eye:[2.5,.4,2.6],at:[.6,2.2,0],fov:44}],[118,{eye:[2.3,.6,2.5],at:[.6,.9,0],fov:40}],[136,{eye:[2.2,.7,2.5],at:[.6,.95,0],fov:38}],[140,{cut:1,eye:[-1.7,1.25,1.7],at:[.1,1.2,0],fov:30}],[184,{eye:[-1.5,1.3,1.6],at:[.1,1.25,0],fov:27}],[188,{cut:1,eye:[.2,1.1,4],at:[.4,.95,0],fov:32}],[232,{eye:[.3,1.2,4.6],at:[.5,.95,0],fov:33}]]}}},introFrom:{p:[0,-.46,0],b:[-20,20,0],c:[0,24,0],h:[0,34,0],hl:1,rh:[.16,-.36,.22],rw:[.9,-.2,.2],lh:[.22,-.34,-.12],rf:[-.26,.14,-20,0,58],lf:[.2,-.11,5,0,0],g:[1,.2],f:"shut"},intro:[Zt(0,"io",{}),Zt(40,"io",{h:[0,30,0]}),Zt(58,"io",{p:[0,-.1,0],b:[-20,4,0],c:[-6,4,0],h:[0,10,0],rf:[-.24,.15,-30,0,0],rh:[.2,-.2,.26],rw:[.8,.5,.2]}),Zt(66,"out2",{rh:[.3,.1,.3],rw:[.3,1,.3],h:[0,0,0],f:"focus"}),Zt(74,"io",{rh:[.24,.02,.38],rw:[.5,-.2,1]}),Zt(82,"io",{rh:[.06,-.14,.36],rw:[-.6,-.6,.5],lh:[.2,.3,-.06],lk:0}),Zt(104,"io",{S:1}),Zt(150,"io",{})],win:[Zt(16,"io",{p:[0,-.06,0],b:[-24,2,0],c:[-8,0,0],h:[0,6,0],rh:[.36,0,.24],rw:[.8,.5,.2],rf:[-.2,.13,-36]}),Zt(24,"snap",{rh:[.26,-.26,.4],rw:[.5,-.75,.5]}),Zt(44,"io",{rh:[.16,.02,.18],rw:[-.1,.8,-.7],lh:[.18,-.06,-.02]}),Zt(66,"io",{rh:[-.1,.12,.24],rw:[-.75,.75,-.3],lh:[.24,.22,-.02],h:[10,12,0],f:"shut"}),Zt(84,"io",{rh:[-.06,-.06,.26],rw:[-.7,.8,-.2],lh:[.2,.42,.04],h:[8,16,0],c:[-14,2,0]}),Zt(200,"io",{h:[8,14,0],c:[-14,0,0]})],rise:(s,t,e)=>[Zt(6,"io",{p:[-.05,-.5,0],b:[0,-40,0],c:[0,40,0],h:[0,10,0],rf:[.24,.13,0,.3,0],lf:[.26,-.13,0,.3,0],rh:[.1,0,.3],lh:[.1,0,-.3]}),Zt(13,"out2",{y:0,air:0,p:[.02,-.4,0],b:[-10,14,0],c:[-4,24,0],rf:[.05,.16,-30,0,0],lf:[.26,-.12,0,0,0],rh:[.05,-.3,.3],rw:[-.8,.3,.3],lh:[.3,-.2,-.1],hl:1,f:"focus"}),Zt(26,"io",{S:1})]});var Xg=Mi(null,{p:[-.04,-.2,0],b:[-32,20,0],c:[12,16,0],h:[0,-10,0],hl:1,rh:[.3,-.02,.12],re:[-.3,-.5,1],rw:[.35,.9,.25],lh:[.12,-.2,-.26],le:[-1,-.2,-.6],lw:[.6,.4,.4],lk:0,rf:[-.3,.17,-50,0,14],lf:[.22,-.1,6,0,0],g:[1,.35],f:"focus"}),Ju=E0({id:"shade",name:"Shade",title:"The Iron Crow",hp:168,walkF:.033,walkB:.029,run:.066,dash:{len:15,dist:1.02},bdash:{len:19,dist:1.1},step:{len:19,dist:1.02},cd:14,hipOff:.66,st:Xg,glow:[.62,.78,1],spark:[1,.78,.5],hgt:1.02,style:{weight:.8,loose:1.2,walk:1.2,stride:1.1,look:-40},shed:(s,t,e)=>s.feathers(t.x,t.y,t.z,2+t.pow*2,[.09,.1,.14],.03+.01*t.pow),crouch:{p:[-.05,-.42,0],b:[-36,34,0],c:[12,26,0],h:[0,-24,0],rh:[.26,-.1,.18],rw:[.5,.75,.4],lh:[.16,-.36,-.24],rf:[-.32,.2,-54,0,34],lf:[.22,-.12,8,0,6]},guard:{p:[-.07,-.2,0],b:[-20,6,0],c:[-6,6,0],h:[0,8,0],rh:[.26,.1,.02],re:[.1,-1,.6],rw:[.05,.96,.25],lh:[.24,.02,-.06],le:[0,-1,-.5],f:"strain"},guardL:{rh:[.28,-.2,.02],rw:[.1,.9,.35],re:[.2,-.3,1],lh:[.24,-.26,-.08],f:"strain"},anim:{walkF:[[0,"io",{b:[-40,24,3],c:[20,18,-3],p:[0,-.24,0]}],[15,"io",{p:[.02,-.19,0],h:[0,-8,2]}],[30,"io",{b:[-20,24,-3],c:[2,18,3],p:[0,-.24,0],rh:[.34,-.06,.1],lh:[.04,-.16,-.28]}],[45,"io",{p:[.02,-.19,0],h:[0,-8,-2]}],[60,"io",{b:[-40,24,3],c:[20,18,-3],p:[0,-.24,0],rh:[.3,-.02,.12],lh:[.12,-.2,-.26],h:[0,-10,0]}]].map(s=>Zt(...s))},moves:{F:{nm:"Peck",i:10,a:2,r:15,lv:Li,d:5,ob:1,oh:8,at:"handL",next:{F:"F2@14",H:"FH@16"},keys:[[4,"out2",{lh:[.1,.06,-.2],c:[-4,14,0],g:[1,.6]}],[10,"in2",{r:[.14,0],lf:[.38,-.1,6],p:[.05,-.18,0],b:[-40,18,0],c:[-22,14,0],lh:[.6,.15,.04],lw:[.2,1,0],g:[1,.2],f:"fierce"}],[13,"out2",{lh:[.56,.11,.06]}],[25,"io",{S:1}]]},F2:{nm:"Talon",i:10,a:3,r:18,lv:Li,d:8,ob:-2,oh:6,at:"wpnR",next:{F:"F3@19",L:"FL@19"},keys:[[5,"out2",{c:[-28,12,0],rh:[.02,.1,.34],rw:[.6,.6,-.5]}],[12,"in2",{r:[.14,0],lf:[.36,-.1,4],c:[30,14,0],b:[-18,18,0],rh:[.46,.16,-.06],re:[-.2,.3,1],rw:[-.25,.1,.95],lh:[0,-.1,-.3],f:"fierce"}],[16,"out3",{rh:[.28,.12,-.32],rw:[-.9,.1,.4],c:[42,12,0]}],[31,"io",{S:1}]]},F3:{nm:"Wingbeat",i:17,a:3,r:24,lv:se,d:13,ob:-13,oh:5,k:tt.KB,vx:.07,at:"footR",keys:[[7,"io",{turn:-150,p:[0,-.18,0],c:[-20,14,0],lf:[.22,.02,-150],lh:[.2,.1,-.3],rh:[.1,0,.3]}],[15,"in2",{turn:-320,r:[.24,0],p:[.02,-.08,0],b:[20,-28,0],c:[-10,0,0],lf:[.26,-.02,-320],rf:[.86,.06,-340,.9,-40],f:"shout"}],[20,"lin",{turn:-350,rf:[.8,-.16,-350,.86,-30]}],[28,"io",{turn:-360,rf:[-.05,.16,-410,.05,14]}],[44,"io",{S:1}]]},FL:{nm:"Clip the Wing",i:16,a:3,r:24,lv:qe,d:9,ob:-14,oh:2,at:"wpnR",keys:[[8,"out2",{p:[0,-.4,0],b:[-20,34,0],c:[36,30,0],rh:[.1,-.3,-.24],rw:[.6,.2,.7],h:[0,-26,0]}],[17,"in2",{r:[.16,0],lf:[.38,-.12,6],c:[-24,36,0],rh:[.38,-.46,.22],rw:[-.5,.35,-.75],f:"fierce"}],[21,"out3",{rh:[.18,-.36,.42],rw:[.2,.6,-.75],c:[-36,30,0]}],[42,"io",{S:1}]]},FH:{nm:"Bill and Claw",i:15,a:3,r:23,lv:se,d:13,ob:-9,oh:5,k:tt.G2,at:"wpnR",keys:[[7,"out2",{c:[-34,6,0],rh:[-.06,.2,.3],rw:[-.4,.8,.3],p:[-.02,-.14,0]}],[15,"in2",{r:[.18,0],lf:[.4,-.1,6],p:[.07,-.26,0],b:[-10,26,0],c:[26,24,0],rh:[.5,-.1,.02],rw:[-.92,.35,0],re:[-.2,.6,1],lh:[-.02,-.05,-.3],f:"shout"}],[19,"lin",{rh:[.48,-.14,.02]}],[40,"io",{S:1}]]},H:{nm:"Carrion Arc",i:15,a:3,r:24,lv:se,d:14,ob:-8,oh:5,ch:10,chk:tt.CR,at:"wpnR",next:{H:"H2@23",L:"HL@24"},keys:[[7,"out2",{p:[-.05,-.1,0],b:[-44,2,0],c:[-20,-10,0],rh:[.06,.46,.18],re:[-.3,.2,1],rw:[-.45,.85,.1],lh:[.26,.1,-.14],f:"fierce"}],[11,"in2",{rh:[.26,.44,.1],rw:[-.75,.6,0]}],[17,"lin",{r:[.24,0],lf:[.46,-.1,6],rf:[-.08,.17,-50,0,30],p:[.07,-.26,0],b:[-16,26,0],c:[20,30,0],rh:[.46,-.14,.02],rw:[-.5,.86,0],lh:[0,0,-.32]}],[21,"out2",{rh:[.36,-.38,0],rw:[.1,.99,0]}],[41,"io",{S:1}]]},H2:{nm:"Rend",i:15,a:3,r:26,lv:se,d:15,ob:-13,oh:7,k:tt.ST,chk:tt.LA,at:"wpnR",keys:[[6,"out2",{p:[0,-.34,0],c:[34,32,0],rh:[.16,-.42,-.16],rw:[.8,.4,.3]}],[12,"in2",{rh:[.42,-.18,-.02],rw:[-.3,.1,.9],c:[10,16,0]}],[18,"lin",{r:[.18,0],lf:[.38,-.1,6],p:[.05,-.06,0],b:[-46,-2,0],c:[-22,-12,0],rh:[.3,.42,.18],re:[0,0,1],rw:[-.8,-.35,.4],f:"shout"}],[24,"out3",{rh:[.1,.5,.26]}],[43,"io",{S:1}]]},HL:{nm:"Sink Low",i:17,a:3,r:23,lv:qe,d:11,ob:-14,oh:2,at:"footL",keys:[[8,"io",{p:[-.04,-.46,0],b:[-50,26,0],c:[-14,28,0],rh:[.1,-.38,.32],lf:[.12,-.1,0,.03,0],h:[0,-26,0]}],[17,"in2",{r:[.14,0],b:[-86,22,-10],p:[-.04,-.46,0],lf:[.9,.02,-70,.05,0],lh:[.1,0,-.4],f:"fierce"}],[20,"lin",{lf:[.84,.2,-90,.05,0]}],[42,"io",{S:1}]]},L:{nm:"Shin Pick",i:16,a:2,r:20,lv:qe,d:8,ob:-11,oh:2,ch:8,at:"footL",next:{L:"LL@22",H:"LH@23"},keys:[[7,"out2",{p:[-.06,-.2,0],b:[-44,6,0],c:[-6,8,0],lf:[.1,-.08,0,.2,24]}],[16,"in2",{r:[.06,0],b:[-58,-4,0],p:[0,-.16,0],lf:[.78,-.02,-24,.16,-24],rh:[.16,-.1,.28],f:"fierce"}],[19,"lin",{lf:[.74,-.02,-24,.18,-20]}],[27,"io",{lf:[.26,-.1,6,.02,0]}],[37,"io",{S:1}]]},LL:{nm:"Pick Again",i:14,a:3,r:26,lv:qe,d:9,ob:-15,oh:0,k:tt.L2,at:"footR",keys:[[6,"io",{turn:-120,p:[.02,-.42,0],c:[-10,24,0],b:[-20,24,0],lf:[.2,0,-120],rf:[0,.2,-160,.03,0]}],[14,"in2",{turn:-310,r:[.1,0],lf:[.2,0,-300],rf:[.86,.08,-330,.05,0],lh:[0,-.44,-.3],f:"fierce"}],[18,"lin",{turn:-340,rf:[.76,-.24,-350,.05,0]}],[28,"io",{turn:-360,rf:[-.2,.17,-410,0,14]}],[42,"io",{S:1}]]},LH:{nm:"Rising Murder",i:17,a:3,r:28,lv:se,d:14,ob:-15,oh:0,k:tt.LA,vy:.148,at:"wpnR",keys:[[8,"io",{p:[.02,-.42,0],c:[36,32,0],rh:[.08,-.4,-.18],rw:[.8,.3,.4],lf:[.24,-.1,6,0,0]}],[16,"in2",{rh:[.42,-.1,0],rw:[-.4,-.2,.85],c:[4,6,0],p:[.05,-.18,0]}],[21,"lin",{r:[.2,0],lf:[.42,-.1,6],p:[.05,.02,0],b:[-50,-10,0],c:[-26,-16,0],rh:[.24,.52,.16],rw:[-.7,-.6,.3],f:"shout"}],[27,"out2",{rh:[.1,.52,.24]}],[47,"io",{S:1}]]},fF:{nm:"Thrown Quill",i:13,a:2,r:21,lv:se,d:10,ob:-5,oh:5,at:"handL",r_:.1,next:{F:"fF2@20",H:"fFH@21"},keys:[[6,"out2",{c:[18,10,0],lh:[-.1,.02,-.34],b:[-10,18,0],p:[-.05,-.2,0]}],[13,"in3",{r:[.26,0],lf:[.52,-.1,6],rf:[-.04,.17,-50,0,34],p:[.08,-.24,0],b:[-48,20,0],c:[-26,20,0],lh:[.62,-.02,.04],lw:[0,1,.2],g:[1,0],rh:[.06,.05,.34],f:"shout"}],[17,"lin",{lh:[.6,-.03,.05]}],[35,"io",{S:1}]]},fF2:{nm:"Second Quill",i:13,a:3,r:22,lv:Li,d:11,ob:-7,oh:7,k:tt.H2,at:"wpnR",keys:[[6,"out2",{c:[-34,14,0],rh:[-.02,.16,.36],rw:[.8,.3,-.4]}],[15,"in2",{r:[.18,0],lf:[.4,-.1,6],c:[34,12,0],b:[-14,16,0],rh:[.52,.18,-.04],re:[-.2,.5,1],rw:[-.4,-.05,.9],lh:[-.1,-.1,-.3],f:"shout"}],[19,"out3",{rh:[.24,.2,-.36],rw:[-.95,0,.2]}],[37,"io",{S:1}]]},fFH:{nm:"Knee in the Dark",i:16,a:3,r:25,lv:se,d:14,ob:-11,oh:6,k:tt.G2,chk:tt.CR,at:"shinR",r_:.1,keys:[[7,"out2",{p:[.02,-.22,0],lh:[.44,.12,.04],g:[1,1],c:[-20,8,0],rf:[-.06,.15,-30,0,30]}],[15,"in2",{r:[.36,0],lf:[.46,-.09,6],p:[.14,-.04,0],b:[10,-20,0],c:[-4,16,0],rf:[.4,.06,0,.42,50],lh:[.28,-.04,0],rh:[.1,.1,.36],f:"shout"}],[20,"lin",{rf:[.38,.06,0,.42,50]}],[28,"io",{rf:[.12,.15,-40,.02,20]}],[43,"io",{S:1}]]},fH:{nm:"Black Dive",i:21,a:4,r:25,lv:se,d:20,ob:-7,oh:4,k:tt.DN,chk:tt.CR,pow:4,slam:1,at:"wpnR",crL:[7,21],keys:[[6,"io",{p:[0,-.36,0],b:[-30,30,0],c:[6,24,0],rh:[.1,-.1,.34],lh:[-.06,-.2,-.32]}],[14,"out2",{y:.46,r:[.42,0],p:[0,-.1,0],b:[-44,-8,0],c:[-20,-20,0],rh:[.04,.52,.18],rw:[-.5,.8,0],lh:[.3,.2,-.2],rf:[.1,.17,-50,.26,50],lf:[.62,-.1,6,.24,10],f:"shout"}],[23,"in2",{y:0,r:[.82,0],p:[.06,-.34,0],b:[-10,34,0],c:[20,36,0],rh:[.46,-.22,.02],rw:[-.42,.9,0],lh:[-.05,.1,-.36],rf:[.4,.18,-50,0,34],lf:[1.06,-.12,6,0,0]}],[28,"lin",{rh:[.42,-.34,.02]}],[49,"io",{S:1}]]},fL:{nm:"Gutter Wind",i:20,a:4,r:24,lv:qe,d:13,ob:-16,oh:-1,k:tt.L2,at:"wpnR",crH:[8,30],keys:[[8,"io",{turn:120,r:[.14,0],p:[0,-.44,0],b:[-20,34,0],c:[10,30,0],rh:[.2,-.3,.28],rw:[.3,.4,-.8],lf:[.2,.1,126],rf:[-.05,-.14,70]}],[18,"in2",{turn:300,r:[.4,0],rh:[.4,-.48,.16],rw:[-.6,.3,-.7],lf:[.62,-.1,306],rf:[.1,.2,250],f:"fierce"}],[24,"lin",{turn:360,r:[.46,0],c:[-30,32,0],rh:[.26,-.44,.4],rw:[.1,.4,-.9],lf:[.7,-.12,366],rf:[.14,.2,306]}],[47,"io",{S:1}]]},bF:{nm:"Cloak Snap",i:15,a:3,r:22,lv:Li,d:10,ob:-3,oh:6,k:tt.H2,at:"foreL",r_:.12,keys:[[7,"io",{turn:70,p:[-.02,-.18,0],c:[30,10,0],lh:[.1,.12,.1],lf:[.12,.05,80],rf:[-.24,.05,40]}],[16,"in2",{turn:360,r:[.2,0],c:[-30,8,0],b:[-40,14,0],lh:[.5,.24,-.16],le:[0,0,-1],g:[1,1],lf:[.42,-.1,366],rf:[-.1,.17,310],rh:[0,0,.32],f:"fierce"}],[21,"out2",{lh:[.3,.22,-.42]}],[39,"io",{S:1}]]},bH:{nm:"Raven's Hook",i:18,a:4,r:25,lv:se,d:16,ob:-12,oh:9,ch:22,k:tt.ST,at:"wpnR",track:1,push:.02,keys:[[9,"io",{p:[-.06,-.16,0],b:[-60,10,0],c:[-36,6,0],rh:[-.02,.14,.44],rw:[.2,.3,-.95],lh:[.28,0,0]}],[19,"in2",{r:[.2,0],lf:[.42,-.1,6],p:[.06,-.24,0],b:[-18,20,0],c:[18,16,0],rh:[.54,.02,.12],rw:[-.65,.1,-.75],re:[-.2,.2,1]}],[22,"lin",{rh:[.5,0,-.04],rw:[-.95,.1,-.2]}],[28,"out2",{p:[-.06,-.24,0],rh:[.22,-.06,-.1],b:[-40,14,0],f:"shout"}],[46,"io",{S:1}]]},bL:{nm:"Hobble",i:19,a:3,r:20,lv:qe,d:10,ob:-10,oh:6,ch:16,at:"footR",keys:[[10,"out2",{p:[0,-.12,0],b:[0,4,0],c:[-10,6,0],rf:[.1,.08,-10,.36,10],lh:[.3,.05,-.2]}],[19,"in3",{r:[.1,0],p:[.1,-.24,0],b:[16,14,0],c:[-6,14,0],rf:[.66,.04,0,.03,-6],f:"fierce"}],[24,"lin",{}],[42,"io",{S:1}]]},dF:{nm:"Gizzard",crouch:1,i:13,a:2,r:20,lv:se,d:9,ob:-7,oh:4,at:"wpnR",endLow:1,keys:[[6,"out2",{c:[-16,26,0],rh:[0,-.12,.34],rw:[-.5,.6,.2]}],[13,"in3",{r:[.16,0],p:[.05,-.36,0],lf:[.4,-.12,8],c:[26,28,0],rh:[.52,-.02,.02],rw:[-.95,.15,0],f:"fierce"}],[16,"lin",{}],[34,"io",{S:1}]]},dH:{nm:"Updraft",crouch:1,i:16,a:4,r:32,lv:se,d:17,ob:-18,oh:10,k:tt.LA,vy:.172,at:"footR",crH:[2,12],keys:[[8,"io",{p:[.02,-.46,0],b:[-6,30,0],c:[0,30,0],rh:[0,-.3,.3],lh:[0,-.3,-.3],rf:[-.22,.14,-20,0,40]}],[14,"in2",{y:.18,r:[.12,0],p:[0,-.12,0],b:[0,-30,0],c:[0,-14,0],hl:0,air:1,rf:[.6,.08,0,.4,-40],lf:[.1,-.1,0,.2,30],rh:[.1,.1,.4],lh:[.1,.1,-.4],f:"shout"}],[20,"lin",{y:.5,r:[.08,0],b:[0,-120,0],rf:[.5,.08,0,.3,-30]}],[30,"lin",{y:.52,r:[-.12,0],b:[0,-240,0],rf:[.3,.1,0,.36,0],lf:[.24,-.1,0,.36,0],c:[0,30,0]}],[38,"in2",{y:0,r:[-.2,0],air:0,hl:1,b:[-20,-330,0],c:[0,30,0],p:[0,-.44,0],rf:[-.46,.18,-40,0,20],lf:[.02,-.12,0,0,0]}],[51,"io",{S:1}]]},dL:{nm:"Scratch",crouch:1,i:15,a:2,r:20,lv:qe,d:6,ob:-9,oh:2,at:"handL",endLow:1,keys:[[7,"out2",{c:[20,28,0],lh:[.04,-.22,-.4],g:[1,0]}],[15,"in2",{r:[.12,0],p:[.06,-.44,0],lf:[.36,-.12,8],b:[-50,36,0],c:[-26,34,0],lh:[.56,-.46,0],lw:[.1,.3,1],f:"fierce"}],[19,"out2",{lh:[.4,-.44,.22]}],[36,"io",{S:1}]]},rF:{nm:"Swoop",i:14,a:4,r:22,lv:se,d:15,ob:-8,oh:7,k:tt.KB,at:"foreR",r_:.13,keys:[[7,"io",{r:[.38,0],lf:[.16,-.1,0,.14,10],c:[-24,14,0],rh:[.06,.12,.32],rw:[-.9,.2,0],p:[.02,-.14,0]}],[14,"in2",{r:[.92,0],lf:[1.18,-.1,6,0,0],rf:[.5,.17,-50,0,50],p:[.1,-.24,0],b:[0,26,0],c:[36,16,0],rh:[.24,.1,-.1],re:[1,.1,.4],rw:[-.1,.4,.9],f:"shout"}],[19,"lin",{r:[1,0]}],[39,"io",{S:1}]]},rH:{nm:"Falling Flock",i:22,a:4,r:26,lv:se,d:21,ob:-5,oh:6,k:tt.KB,vx:.09,pow:4,at:["footL","footR"],crL:[6,24],keys:[[7,"out2",{r:[.24,0],y:.08,p:[0,-.26,0],b:[-20,20,0],c:[0,20,0],rh:[.1,.2,.36],lh:[.1,.2,-.36]}],[15,"out2",{y:.6,r:[.62,0],air:1,p:[0,-.12,0],b:[-10,-14,0],c:[0,26,0],rf:[.16,.08,0,.34,0],lf:[.2,-.08,0,.36,0]}],[22,"in2",{y:.48,r:[.92,0],b:[0,-62,0],c:[0,10,0],rf:[.1,.06,0,.04,-40],lf:[.1,-.06,0,.04,-40],f:"shout"}],[26,"lin",{y:.36,r:[1,0]}],[36,"in2",{y:0,r:[.96,0],air:0,b:[-20,20,0],c:[0,30,0],p:[0,-.46,0],rf:[.68,.18,-40,0,30],lf:[1.16,-.12,0,0,0]}],[51,"io",{S:1}]]},rL:{nm:"Skulk",i:17,a:4,r:25,lv:qe,d:12,ob:-17,oh:-1,k:tt.L2,at:"wpnR",crH:[6,28],keys:[[9,"io",{r:[.44,0],p:[.02,-.46,0],b:[-30,40,0],c:[20,30,0],rh:[.1,-.3,-.2],rw:[.6,.3,.7],h:[0,-30,0]}],[18,"in2",{r:[.94,0],lf:[1.18,-.12,6],rf:[.52,.2,-50,0,50],c:[-20,34,0],rh:[.4,-.5,.24],rw:[-.55,.25,-.8],f:"fierce"}],[23,"out2",{r:[1.02,0],rh:[.16,-.4,.44],rw:[.3,.4,-.85]}],[45,"io",{S:1}]]},sF:{nm:"Blind Eye",i:12,a:3,r:20,lv:Li,d:11,ob:-1,oh:9,k:tt.H2,at:"wpnR",keys:[[5,"out2",{c:[-30,8,0],b:[-46,12,0],rh:[.02,.18,.4],rw:[.5,.3,-.8]}],[14,"in2",{r:[.16,0],lf:[.36,-.1,6],c:[26,12,0],b:[-16,16,0],rh:[.5,.2,0],re:[-.2,.4,1],rw:[-.5,.05,-.8],lh:[0,-.1,-.34],f:"fierce"}],[18,"out3",{rh:[.3,.18,-.28],rw:[-.95,.1,.1]}],[34,"io",{S:1}]]},sH:{nm:"Turning Flock",i:18,a:3,r:26,lv:se,d:18,ob:-12,oh:5,k:tt.KB,vx:.085,at:"footR",keys:[[8,"io",{turn:130,p:[0,-.24,0],b:[-10,14,0],c:[20,16,0],lf:[.2,.06,150],rf:[-.05,.02,120,.05,10]}],[18,"in3",{turn:180,r:[.22,0],p:[.04,-.14,0],b:[-10,46,0],c:[-20,10,0],h:[0,0,0],lf:[.3,.02,170],rf:[1,.02,180,.84,60],rh:[-.1,0,.3],lh:[-.1,-.1,-.3],hl:.2,f:"shout"}],[21,"lin",{}],[32,"io",{turn:300,hl:1,b:[-20,20,0],rf:[.1,.16,260,.02,10],lf:[.4,-.1,320]}],[46,"io",{turn:360,S:1}]]},sL:{nm:"Behind the Knee",i:17,a:3,r:22,lv:qe,d:12,ob:-12,oh:4,at:"shinR",r_:.1,keys:[[8,"io",{p:[0,-.3,0],b:[-60,14,0],c:[-20,10,0],rf:[-.24,.26,-60,.08,20]}],[17,"in2",{r:[.18,0],p:[.04,-.28,0],b:[16,10,-10],c:[-20,10,0],rf:[.66,.04,30,.14,10],lf:[.32,-.12,30],rh:[-.1,.05,.36],f:"fierce"}],[21,"lin",{rf:[.6,-.16,50,.16,10]}],[30,"io",{rf:[0,.17,-30,.03,14],b:[-20,18,0]}],[41,"io",{S:1}]]},wF:{nm:"Elbow Hook",crouch:1,i:11,a:2,r:17,lv:se,d:9,ob:-4,oh:6,at:"foreL",r_:.13,keys:[[5,"out2",{p:[0,-.36,0],c:[26,20,0],lh:[.02,-.2,-.3]}],[11,"in2",{r:[.18,0],lf:[.4,-.1,6],p:[.06,-.14,0],b:[-50,8,0],c:[-34,0,0],lh:[.18,.18,.12],le:[1,.3,-.3],g:[1,1],f:"fierce"}],[14,"lin",{}],[29,"io",{S:1}]]},wH:{nm:"Bones Up",crouch:1,i:15,a:3,r:28,lv:se,d:14,ob:-14,oh:10,k:tt.LA,vy:.16,at:"handL",r_:.13,keys:[[8,"io",{p:[0,-.44,0],b:[-10,30,0],c:[30,30,0],lh:[.02,-.4,-.3],g:[1,.1]}],[14,"in2",{lh:[.44,-.08,.02],c:[-10,8,0],p:[.05,-.18,0]}],[19,"lin",{r:[.2,0],lf:[.42,-.1,6],p:[.06,.02,0],b:[-54,-6,0],c:[-30,-16,0],lh:[.3,.52,.04],le:[.2,-1,-.4],rh:[-.05,-.2,.36],f:"shout"}],[25,"out2",{lh:[.22,.54,.02]}],[45,"io",{S:1}]]},KM:{nm:"Kick Off the Perch",crouch:1,i:16,a:3,r:23,lv:se,d:12,ob:-12,oh:6,k:tt.KB,vx:.06,at:"footL",keys:[[8,"io",{p:[-.12,-.52,0],b:[-50,-30,0],c:[0,20,0],rh:[-.2,-.44,.24],lf:[.2,-.08,0,.3,-10]}],[16,"in2",{p:[.02,-.26,0],b:[-76,-34,0],lf:[.88,0,-30,.78,-40],f:"fierce"}],[20,"lin",{}],[30,"io",{lf:[.24,-.1,6,.03,0],b:[-32,14,0],p:[0,-.3,0]}],[42,"io",{S:1}]]},KL:{nm:"Low Wing",crouch:1,i:18,a:3,r:24,lv:qe,d:9,ob:-14,oh:3,at:"wpnR",keys:[[9,"io",{p:[-.04,-.52,0],b:[-40,36,0],c:[-26,26,0],rh:[0,-.36,.44],rw:[.4,.3,-.85]}],[19,"in2",{p:[.06,-.5,0],b:[-10,38,0],c:[26,34,0],rh:[.5,-.5,.04],rw:[-.7,.2,-.65],f:"fierce"}],[23,"out2",{rh:[.24,-.44,-.26],rw:[-.9,.3,.3]}],[44,"io",{S:1}]]},T:{nm:"Eye for an Eye",i:12,a:3,r:24,reach:1.06,hold:{L:["head",[.16,.06,.1]],R:["chest",[.12,.06,0]]},thr:{brk:20,len:78,down:26,hits:[[24,10,2],[58,24,4]],keys:[[8,"out2",{lh:[.46,.24,0],gl:1,g:[1,.6],p:[.04,-.18,0]}],[16,"out2",{c:[-30,8,0],rh:[-.1,-.05,.36],rw:[-.9,.2,.1]}],[24,"in3",{c:[22,18,0],rh:[.46,-.1,.04],rw:[-.95,.2,0],p:[.08,-.22,0],f:"fierce"}],[34,"io",{c:[-6,10,0],rh:[.1,-.05,.3]}],[44,"io",{gl:0,r:[.05,0],turn:-160,p:[0,-.14,0],lf:[.28,.06,-150],lh:[.2,.1,-.2]}],[58,"in2",{turn:-335,r:[.1,0],b:[16,-30,0],c:[-10,0,0],p:[.02,-.06,0],lf:[.2,0,-330],rf:[.8,.04,-345,1.08,-40],f:"shout"}],[63,"lin",{rf:[.76,-.14,-355,1,-30]}],[78,"io",{turn:-360,S:1,r:[0,0]}]],vkeys:[[0,"io",{r:[.86,0]}],[8,"out2",{h:[0,-16,0],hl:.4,c:[0,-8,0],r:[.8,0],f:"wide"}],[24,"io",{r:[.78,0]}],[27,"out3",{c:[0,30,0],b:[0,14,0],p:[-.1,-.08,0],h:[0,10,0],f:"pain"}],[50,"io",{r:[.86,0],c:[0,22,0],p:[-.04,-.16,0]}],[58,"io",{}],[61,"out3",{hl:0,c:[40,-20,0],h:[30,-10,0],air:1,b:[0,-30,20],p:[-.05,-.05,0],rh:[.1,.1,.4],lh:[.1,0,-.4],rf:[.05,.14,0,.1,30],lf:[.1,-.14,0,.14,30]}],[78,"in2",{r:[1.35,0],b:[0,-88,0],c:[0,0,0],h:[0,0,0],p:[-.05,-.64,0],rf:[.05,.14,0,.04,20],lf:[.05,-.14,0,.1,10]}]]},keys:[[6,"out2",{c:[16,14,0],lh:[.14,.12,-.24],g:[1,.1]}],[12,"in2",{r:[.22,0],lf:[.46,-.1,6],c:[-26,16,0],lh:[.54,.2,0],p:[.06,-.2,0],f:"fierce"}],[16,"lin",{}],[38,"io",{S:1}]]},TF:{nm:"Roost",i:12,a:3,r:26,reach:1.1,hold:{L:["armL",[0,.05,0]],R:["armR",[0,.05,0]]},thr:{brk:14,len:104,down:28,swap:1,hits:[[44,12,2],[84,26,4]],keys:[[8,"out2",{lh:[.4,.14,-.12],rh:[.4,.14,.14],gl:1,gr:.6,p:[.02,-.26,0]}],[20,"out2",{y:.74,r:[.44,0],air:1,p:[0,.02,0],b:[0,50,0],c:[0,20,0],rf:[-.1,.12,0,.3,40],lf:[-.1,-.12,0,.3,40],hl:.4}],[34,"io",{y:.86,r:[.8,0],turn:180,b:[0,20,0],c:[0,30,0],rf:[.24,.13,180,.3,0],lf:[.24,-.13,180,.3,0],gr:0,rh:[0,.5,.2],rw:[-.5,.8,0],gl:0,lh:[.2,-.05,-.1]}],[44,"in3",{rh:[.24,0,.05],rw:[-.1,1,0],c:[10,44,0],f:"shout"}],[56,"io",{c:[-10,0,0],b:[0,-10,0]}],[70,"io",{y:.98,r:[.6,0],b:[0,-110,0],c:[0,20,0],gl:1,lh:[.3,.1,-.1],rf:[.3,.1,180,.3,0],lf:[.3,-.1,180,.3,0]}],[84,"in2",{y:0,r:[1.7,0],turn:180,air:0,hl:1,b:[-20,40,0],c:[0,30,0],p:[0,-.4,0],rf:[1.98,-.15,140,0,20],lf:[1.44,.12,184,0,0],gl:0,lh:[.44,-.4,0],rh:[.2,0,.34]}],[104,"io",{turn:180,r:[1.7,0],rf:[2,-.17,130,0,14],lf:[1.48,.1,186,0,0],p:[-.04,-.2,0],b:[-32,20,0],c:[12,16,0],h:[0,-10,0],rh:[.3,-.02,.12],rw:[.35,.9,.25],lh:[.12,-.2,-.26],f:"focus"}]],vkeys:[[0,"io",{r:[.86,0]}],[14,"out2",{c:[0,6,0],p:[0,-.1,0],f:"wide"}],[30,"io",{r:[.84,0],c:[0,20,0],p:[0,-.16,0],h:[0,16,0],hl:.3}],[44,"io",{}],[47,"out3",{c:[0,34,0],p:[0,-.24,0],f:"pain",rh:[.2,.2,.2],lh:[.2,.2,-.2]}],[58,"io",{c:[0,10,0],p:[0,-.14,0],h:[0,-10,0]}],[70,"in2",{air:1,y:.1,r:[.8,0],b:[0,60,0],p:[0,-.1,0],c:[0,10,0],rf:[-.1,.12,0,.1,40],lf:[-.1,-.12,0,.1,40]}],[84,"in2",{y:0,r:[1.05,0],b:[0,92,0],p:[0,-.62,0],rf:[0,.14,0,.06,40],lf:[.02,-.12,0,.12,40],face:0}],[104,"out2",{r:[1.05,0],b:[0,90,0],p:[0,-.64,0],rf:[.02,.15,0,.03,40],lf:[.02,-.12,0,.05,40]}]].map(([s,t,e])=>(delete e.face,[s,t,e])),face:1},keys:[[6,"out2",{c:[0,14,0],lh:[.12,.1,-.28],rh:[.12,.1,.3],g:[1,.1]}],[12,"in2",{r:[.24,0],lf:[.48,-.1,6],p:[.06,-.24,0],c:[0,18,0],lh:[.5,.12,-.1],rh:[.46,.12,.12],f:"fierce"}],[16,"lin",{}],[40,"io",{S:1}]]},TB:{nm:"Cut Strings",i:12,a:3,r:24,reach:1.06,hold:{L:["chest",[.1,.1,.1]],R:["chest",[.1,0,0]]},thr:{brk:14,len:88,down:26,swap:1,hits:[[22,6,1],[36,6,1],[68,25,4]],keys:[[8,"out2",{lh:[.44,.12,0],gl:1}],[14,"io",{p:[0,-.4,0],c:[-20,30,0],rh:[.1,-.3,.4],rw:[.3,.3,-.9]}],[22,"in2",{c:[20,34,0],rh:[.44,-.44,0],rw:[-.8,.2,-.5],f:"fierce"}],[30,"io",{rh:[.36,-.3,-.3],rw:[.2,.3,.9]}],[36,"in2",{c:[-20,30,0],rh:[.4,-.4,.24],rw:[-.5,.2,.8]}],[48,"io",{gl:0,r:[.8,-.45],rf:[.6,-.62,-10],lf:[1.02,-.44,60],p:[0,-.2,0],c:[0,16,0]}],[58,"io",{r:[1.52,0],turn:180,rf:[1.82,-.17,130],lf:[1.3,.1,186],c:[-30,4,0],rh:[0,.46,.22],rw:[-.5,.85,0],lh:[.42,.14,-.04]}],[68,"in3",{c:[24,30,0],p:[.05,-.3,0],rh:[.42,-.04,0],rw:[-.6,.8,0],f:"shout"}],[88,"io",{turn:180,r:[1.52,0],rf:[1.82,-.17,130,0,14],lf:[1.3,.1,186,0,0],p:[-.04,-.2,0],b:[-32,20,0],c:[12,16,0],rh:[.3,-.02,.12],rw:[.35,.9,.25],lh:[.12,-.2,-.26],f:"focus"}]],vkeys:[[0,"io",{r:[.86,0]}],[20,"io",{c:[0,8,0],f:"wide"}],[24,"out3",{p:[0,-.14,.03],b:[0,10,14],c:[0,10,-10],f:"pain"}],[38,"out3",{p:[0,-.3,-.03],b:[0,14,-10],c:[0,20,8],rf:[-.24,.15,-20,0,50]}],[60,"io",{p:[0,-.4,0],b:[0,20,0],c:[0,24,0],h:[0,16,0],hl:.4}],[71,"out3",{c:[0,-10,0],h:[0,-24,0],hl:0,b:[0,24,0]}],[88,"in2",{air:1,r:[.7,0],b:[0,88,0],c:[0,-4,0],h:[30,-8,0],p:[0,-.64,0],rh:[.22,.24,.3],lh:[.1,.3,-.3],rf:[-.02,.13,0,.02,55],lf:[.02,-.12,0,.05,55]}]],face:1},keys:[[6,"out2",{c:[16,14,0],lh:[.1,.06,-.3],g:[1,.1],p:[-.02,-.26,0]}],[12,"in2",{r:[.22,0],lf:[.46,-.1,6],c:[-30,18,0],lh:[.56,.1,.04],p:[.06,-.24,0],f:"fierce"}],[16,"lin",{}],[38,"io",{S:1}]]},S:{nm:"Vanish",sk:"vanish",i:52,a:3,r:24,lv:se,d:17,ob:-12,oh:6,k:tt.SP,at:"wpnR",keys:[[8,"io",{turn:90,p:[0,-.34,0],b:[0,30,0],c:[0,30,0],h:[0,20,0],rh:[.2,.1,.1],lh:[.2,.06,-.1],f:"shut"}],[40,"lin",{turn:0}],[45,"lin",{p:[0,-.32,0],b:[-40,14,0],c:[-30,6,0],rh:[0,.32,.36],rw:[-.2,.8,-.4],lh:[.3,.1,-.1],f:"fierce"}],[54,"in2",{r:[.18,0],lf:[.4,-.1,6],p:[.06,-.26,0],b:[-10,22,0],c:[34,22,0],rh:[.46,0,-.1],rw:[-.6,.4,.6],lh:[-.05,0,-.34],f:"shout"}],[59,"out3",{rh:[.16,-.24,-.36],rw:[-.6,.7,.3]}],[78,"io",{S:1}]]},FIN:{nm:"A Thousand Wings",i:17,a:3,r:32,lv:se,d:6,ob:-18,oh:0,cine:1,at:"handL",wide:.08,keys:[[9,"io",{p:[-.06,-.3,0],b:[-10,26,0],c:[30,20,0],lh:[-.06,.1,-.4],g:[1,0],f:"focus"}],[17,"in3",{r:[.46,0],lf:[.72,-.1,6],rf:[.1,.17,-50,0,40],p:[.08,-.22,0],b:[-46,20,0],c:[-26,14,0],lh:[.62,.12,.02],lw:[0,1,0],rh:[0,0,.36],f:"shout"}],[22,"lin",{}],[52,"io",{S:1,r:[.5,0]}]],cine:{len:240,face:0,hide:[[26,58],[70,92],[104,122],[132,172]],hits:[[62,7,2],[96,7,2],[126,8,3],[184,30,5]],keys:[[0,"lin",{r:[0,0],lf:[.26,-.1,6],rf:[-.36,.17,-50,0,40],p:[.08,-.22,0],b:[-46,20,0],c:[-26,14,0],lh:[.62,.12,.02],g:[1,.2],f:"fierce"}],[14,"io",{lh:[.56,.2,.02],g:[1,1],h:[0,-4,0]}],[26,"io",{turn:120,p:[0,-.36,0],b:[0,30,0],c:[0,30,0],lh:[.2,.1,-.1],rh:[.2,.1,.1]}],[50,"lin",{r:[2.05,0],turn:180,lf:[1.8,.1,186],rf:[2.34,-.17,130],p:[0,-.3,0],b:[-40,14,0],c:[-34,6,0],rh:[0,.16,.42],rw:[.4,.4,-.8]}],[62,"in2",{r:[1.62,0],lf:[1.36,.1,186],rf:[2,-.17,130],c:[34,18,0],b:[-10,20,0],rh:[.46,.1,-.1],rw:[-.6,.1,.7],f:"shout"}],[72,"io",{c:[40,14,0],rh:[.2,.05,-.36]}],[86,"lin",{turn:360,r:[-.1,.1],lf:[.16,0,366],rf:[-.4,.27,310],p:[0,-.42,0],c:[30,30,0],b:[-20,30,0],rh:[.06,-.4,-.24],rw:[.7,.3,.6]}],[96,"in2",{r:[.34,0],lf:[.6,-.1,366],rf:[.02,.17,310],c:[-26,20,0],rh:[.44,-.1,.2],rw:[-.5,.1,-.8]}],[106,"io",{c:[-34,10,0],rh:[.1,.1,.42]}],[116,"lin",{turn:540,r:[1.95,0],lf:[1.7,.1,546],rf:[2.24,-.17,490],p:[0,-.2,0],b:[-20,0,0],c:[-10,0,0],rf:[2.1,-.1,520,.3,20],rh:[.1,.1,.3]}],[126,"in2",{r:[1.66,0],lf:[1.72,.06,546],rf:[.82,-.02,540,.95,-50],b:[10,-34,0],c:[0,6,0],p:[0,-.06,0],f:"shout"}],[134,"io",{}],[160,"lin",{turn:720,air:1,r:[.92,.02],y:3.2,p:[0,-.1,0],b:[0,40,0],c:[0,10,0],rf:[-.12,.1,720,.12,40],lf:[-.1,-.12,720,.14,40],rh:[.2,.46,.06],lh:[.2,.44,-.06],rw:[-.2,1,0],g:[1,1],h:[0,10,0]}],[172,"in2",{y:2.4,b:[0,60,0]}],[184,"lin",{y:.1,r:[.7,0],b:[0,40,0],c:[0,34,0],p:[0,-.36,0],rh:[.36,-.2,.04],lh:[.34,-.14,-.04],rf:[-.1,.16,720,.1,40],lf:[.05,-.16,720,.1,20],f:"shout"}],[188,"out2",{y:0,air:0,p:[0,-.46,0],rf:[.46,.18,690,0,40],lf:[.86,-.14,726,0,0]}],[206,"io",{}],[226,"io",{p:[0,-.16,0],b:[-20,6,0],c:[0,4,0],h:[30,0,0],rh:[.16,-.2,.2],rw:[.3,.95,.1],lh:[0,-.3,-.24],f:"focus"}],[240,"io",{r:[.4,0],turn:720,lf:[.62,-.1,726],rf:[.1,.17,670,0,14],p:[-.04,-.2,0],b:[-32,20,0],c:[12,16,0],h:[0,-10,0],rh:[.3,-.02,.12],rw:[.35,.9,.25],lh:[.12,-.2,-.26]}]],vkeys:[[0,"lin",{r:[.98,0],hl:.3,h:[0,-16,0],c:[0,-6,0],f:"wide"}],[24,"io",{p:[0,0,0]}],[34,"io",{c:[30,6,0],h:[50,0,0],hl:1,f:"wide"}],[50,"io",{c:[-30,6,0],h:[-60,0,0]}],[62,"io",{}],[65,"out3",{hl:0,r:[.94,0],c:[-20,26,0],b:[0,16,0],h:[0,10,0],rh:[.1,.1,.4],lh:[.1,0,-.4],f:"pain"}],[90,"io",{hl:.8,c:[0,14,0],p:[0,-.12,0]}],[96,"lin",{}],[99,"out3",{r:[1.02,0],hl:0,c:[40,-14,10],h:[30,-10,0],f:"pain"}],[120,"io",{c:[10,10,0],h:[0,0,0],p:[0,-.16,0]}],[126,"lin",{}],[130,"out3",{r:[.92,0],c:[-20,20,-10],h:[-20,24,0],b:[0,14,0]}],[150,"io",{c:[0,20,0],p:[0,-.24,0],h:[0,20,0],b:[0,10,0]}],[166,"io",{c:[0,-10,0],h:[0,-40,0],hl:1,f:"wide"}],[184,"lin",{}],[188,"out3",{air:1,hl:0,b:[0,-80,0],p:[0,-.6,0],c:[0,-10,0],h:[0,-10,0],rh:[0,.2,.46],lh:[0,.2,-.46],rf:[.1,.16,0,.3,0],lf:[.1,-.14,0,.36,0],f:"pain",r:[1,0]}],[198,"in2",{b:[0,-90,0],p:[0,-.66,0],rf:[.02,.15,0,.03,20],lf:[.1,-.12,0,.12,10],f:"shut"}],[240,"lin",{r:[1.35,0]}]],cam:[[0,{eye:[.4,1.35,2.6],at:[.5,1.15,0],fov:28}],[22,{eye:[.7,1.3,1.9],at:[.7,1.15,0],fov:28}],[28,{cut:1,eye:[.9,2.3,3],at:[.95,.8,0],fov:34}],[48,{eye:[1.3,2.2,2.7],at:[1.1,.8,0],fov:34}],[52,{cut:1,eye:[-.4,1,1.9],at:[1.3,1,0],fov:36}],[74,{eye:[-.6,1,1.8],at:[1.3,1,0],fov:36}],[82,{cut:1,eye:[2.3,.6,1.8],at:[.6,.9,0],fov:36}],[106,{eye:[2.5,.7,1.7],at:[.7,.95,0],fov:36}],[112,{cut:1,eye:[.9,1.3,2.7],at:[1.2,.95,0],fov:32}],[138,{eye:[.8,.5,2.5],at:[1.05,.9,0],fov:34}],[146,{cut:1,eye:[1.5,.3,1.3],at:[.95,1.7,0],fov:44}],[180,{eye:[1.6,.35,1.5],at:[.9,1.2,0],fov:46}],[183,{cut:1,eye:[-.9,.8,2.6],at:[.9,.55,0],fov:32}],[214,{eye:[-.6,1,2.9],at:[.9,.7,0],fov:32}],[240,{eye:[.5,1.15,3.8],at:[.9,.85,0],fov:30}]]}}},introFrom:{p:[0,-.4,0],b:[-30,40,0],c:[0,40,0],h:[0,40,0],hl:1,rh:[.14,-.1,.1],rw:[.3,.9,.2],lh:[.12,-.08,-.14],rf:[-.24,.16,-46,0,34],lf:[.2,-.1,6,0,0],g:[1,.3],f:"shut"},intro:[Zt(0,"io",{}),Zt(24,"io",{c:[0,44,0]}),Zt(46,"out2",{p:[0,-.04,0],b:[-26,-4,0],c:[-6,-14,0],h:[0,-6,0],rh:[.1,.24,.52],rw:[.2,.9,.3],lh:[.1,.24,-.5],g:[1,.1],f:"wide",rf:[-.24,.16,-46,0,6]}),Zt(60,"io",{h:[-20,-4,14]}),Zt(72,"io",{h:[16,0,-10],rh:[.16,.05,.36],lh:[.12,0,-.36],f:"focus"}),Zt(96,"io",{S:1}),Zt(150,"io",{})],win:[Zt(18,"io",{p:[0,-.06,0],b:[-16,2,0],c:[-4,0,0],h:[0,4,0],rf:[-.18,.13,-40,0,0],rh:[.06,-.24,.3],rw:[.1,1,.1],lh:[.02,-.26,-.24]}),Zt(48,"io",{lh:[.34,.22,-.1],le:[-.3,-1,-.4],g:[1,0],h:[6,-6,0],f:"wide"}),Zt(80,"io",{lh:[.28,.26,.02],h:[10,4,12],f:"shut"}),Zt(110,"io",{h:[-12,2,-10],f:"focus"}),Zt(200,"io",{h:[-10,6,-8]})]});var Be={kalpe:Zu,shade:Ju};for(let s in Be)fl[s]&&$u(Be[s],fl[s]);var si=Object.keys(Be);var ln=Math.random,Kg=s=>s[ln()*s.length|0],Yg=(s,t,e)=>s<t?t:s>e?e:s,pl=class{constructor(){this.base="",this.v="",this.ctx=null,this.bank={},this.vol={master:.9,sfx:.9,voice:.85,music:.7},this.cx=0,this.song=null,this.want=null,this.last=0,this.wait=[],this.songs=new Map,this.lastV={},this.lastN={}}wake(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{});return}let t=window.AudioContext??window.webkitAudioContext;if(!t)return;let e=this.ctx=new t({latencyHint:"interactive"});this.out=e.createGain();let i=e.createDynamicsCompressor();i.threshold.value=-10,i.ratio.value=6,i.attack.value=.002,i.release.value=.16,i.knee.value=8,this.out.connect(i),i.connect(e.destination),this.bus={};for(let o of["sfx","voice","music","amb"])this.bus[o]=e.createGain(),this.bus[o].connect(this.out);this.mf=e.createBiquadFilter(),this.mf.type="lowpass",this.mf.frequency.value=19e3,this.bus.music.disconnect(),this.bus.music.connect(this.mf),this.mf.connect(this.out);let n=e.sampleRate*1.3,r=e.createBuffer(2,n,e.sampleRate);for(let o=0;o<2;o++){let a=r.getChannelData(o),l=0;for(let h=0;h<n;h++){let c=Math.exp(-h/n*6.5);l+=(ln()*2-1-l)*(.55-.4*h/n),a[h]=l*c}}this.rv=e.createConvolver(),this.rv.buffer=r,this.rs=e.createGain(),this.rs.gain.value=.22,this.rs.connect(this.rv),this.rv.connect(this.out),this.setVol(),this.load("sfx").then(()=>{for(let o of this.wait.splice(0))o()}),this.want&&this.music(...this.want),this.wantAmb&&this.amb(this.wantAmb),e.state!=="running"&&e.resume().catch(()=>{})}setVol(t){if(t&&Object.assign(this.vol,t),!this.ctx)return;let e=this.ctx.currentTime,i=(n,r)=>n.gain.setTargetAtTime(r,e,.05);i(this.out,this.vol.master),i(this.bus.sfx,this.vol.sfx),i(this.bus.voice,this.vol.voice),i(this.bus.music,this.vol.music*.62),i(this.bus.amb,this.vol.sfx*.5)}hush(t){this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}async load(t){return this.bank[t]?this.bank[t]:this.bank[t]=(async()=>{let[e,i]=await Promise.all([fetch(`${this.base}assets/snd/${t}.mp3${this.v}`).then(c=>c.arrayBuffer()),fetch(`${this.base}assets/snd/${t}.json${this.v}`).then(c=>c.json())]),n=await new Promise((c,u)=>this.ctx.decodeAudioData(e,c,u)),r=n.getChannelData(0),o=0,a=0,l=Math.min(r.length,n.sampleRate*.2)|0;for(let c=0;c<l;c++){let u=Math.abs(r[c]);u>o&&(o=u,a=c)}let h=a/n.sampleRate-i.pulse-20/44100;return this.bank[t]={buf:n,at:i.at,off:Math.abs(h)<.09?h:0}})().catch(()=>(delete this.bank[t],null))}voice(t){if(this.ctx)return this.load("v_"+t);this.wait.push(()=>this.load("v_"+t))}raw(t,e,i={}){let n=this.ctx,r=this.bank[t];if(!n||n.state!=="running"||!r?.buf)return null;let o=r.at[e];if(!o)return null;let a=n.createBufferSource();a.buffer=r.buf;let l=(i.rate??1)*(1+(ln()-.5)*(i.j??.07));a.playbackRate.value=l;let h=n.createGain();h.gain.value=i.v??1,a.connect(h);let c=h;if(i.x!==void 0&&n.createStereoPanner){let d=n.createStereoPanner();d.pan.value=Yg((i.x-this.cx)*.22,-.7,.7),h.connect(d),c=d}if(c.connect(this.bus[i.bus??"sfx"]),i.wet!==0){let d=n.createGain();d.gain.value=i.wet??1,c.connect(d),d.connect(this.rs)}let u=n.currentTime+(i.at??0);return a.start(u,Math.max(0,o[0]+r.off),o[1]),a}p(t,e){return this.raw("sfx",t,e)}say(t,e,i={}){let n=performance.now(),r=this.lastV[t];if(!(r&&n-r.t<260&&!i.force)){if(r?.s&&(i.force||e[0]==="h"||e==="ko"))try{r.s.stop()}catch{}this.lastV[t]={t:n+(i.at??0)*1e3,s:this.raw("v_"+t,e,{bus:"voice",j:.05,wet:.7,...i})}}}vary(t,e){let i=Kg(e);return i===this.lastN[t]&&e.length>1&&(i=e[(e.indexOf(i)+1)%e.length]),this.lastN[t]=i,i}fight(t,e){if(!this.ctx)return;let{x:i}=e,n={stone:"stone",wood:"wood",mud:"mud",wet:"wet",soft:"soft"},r=ln()*3|0,o=ln()*2|0;switch(t){case"hit":{let a=e.pow>=3?2:e.pow>=2?1:0;this.p((e.w?"cut":"hit")+a+r,{x:i,v:.8+a*.12,rate:1.06-a*.05}),e.w&&this.p("hit"+Math.max(0,a-0)+o,{x:i,v:.35+a*.15}),e.pow>=3&&this.p("deep",{v:.42+(e.pow-3)*.3,rate:e.pow>=4?.85:1.05}),e.ctr&&this.p("counter",{x:i,v:.5});break}case"block":this.p((e.w?"blkm":"blk")+o,{x:i,v:.55+(e.pow??1)*.12}),e.pow>=3&&this.p("deep",{v:.2,rate:1.5});break;case"swing":{let a=e.tip?"swc":e.w?"swb"+r:(e.pow>=3?"sw1":"sw0")+r;this.p(a,{x:i,v:.5+(e.pow??1)*.1,at:e.at,rate:e.pow>=3?.88:1.05,j:.14}),e.pow<=2&&ln()<.45&&this.say(e.id,this.vary("a"+e.id,["a0","a1","a2","a3"]),{x:i,at:e.at,v:.6});break}case"shout":this.say(e.id,e.sk&&ln()<.4?"a1":this.vary("b"+e.id,["b0","b1","a2"]),{x:i,at:e.at,v:.85});break;case"hurt":this.say(e.id,e.pow>=3?"h2":this.vary("h"+e.id,["h0","h1"]),{x:i,v:.5+e.pow*.12,at:.04});break;case"step":this.p("st_"+(n[e.k]??"stone")+(ln()*4|0),{x:i,v:.5*(e.v??1)+.15,wet:.4,j:.2});break;case"land":this.p(e.v>1?"land2":"land",{x:i,v:e.v??1}),(e.k==="wet"||e.k==="mud")&&this.p("st_"+e.k+r,{x:i,v:1.6,rate:.7});break;case"wall":this.p("wall_"+(e.k==="wood"?"wood":e.k==="water"?"water":"stone"),{x:i,v:1}),this.p("deep",{v:.4});break;case"grab":this.p("grab",{x:i,v:.9});break;case"dash":this.p("dash",{x:i,v:.7}),this.p("st_"+(n[e.k]??"stone")+r,{x:i,v:.8});break;case"break":this.p("break",{x:i,v:1});break;case"ko":this.p("ko",{v:.95,wet:0}),this.dip(2.2);break;case"finish":this.p("finish",{v:.9}),this.dip(4.5,.5);break;case"finready":this.p("finready",{x:i,v:.8});break;case"fury":this.p("fury",{x:i,v:.75}),this.say(e.id,"b1",{x:i,v:.8,at:.12});break;case"thunder":this.p("thunder"+o,{v:.55*(e.v??1),at:e.d,rate:.85+ln()*.3,wet:.3});break;default:this.p(t,{x:i,v:e.v??.85,at:e.at})}}dip(t,e=.25){let i=this.ctx;if(!i)return;let n=this.bus.music.gain,r=i.currentTime;n.cancelScheduledValues(r),n.setTargetAtTime(this.vol.music*.62*e,r,.04),n.setTargetAtTime(this.vol.music*.62,r+t,.7),this.mf.frequency.cancelScheduledValues(r),this.mf.frequency.setTargetAtTime(700,r,.05),this.mf.frequency.setTargetAtTime(19e3,r+t,.6)}async song_(t){return this.songs.has(t)||this.songs.set(t,(async()=>{let e=await fetch(`${this.base}assets/snd/m_${t}.json${this.v}`).then(r=>r.json()),i=r=>fetch(`${this.base}assets/snd/m_${t}${r}.mp3${this.v}`).then(o=>o.arrayBuffer()).then(o=>new Promise((a,l)=>this.ctx.decodeAudioData(o,a,l))),n={len:e.len,pre:e.pre,a:await i(0),b:null,more:()=>n.bp??=i(1).then(r=>{n.b=r}).catch(()=>{})};return n})().catch(()=>(this.songs.delete(t),null))),this.songs.get(t)}async music(t,e=0){this.want=[t,e];let i=this.ctx;if(!i)return;if(this.song?.n===t){this.lastRound(e);return}if(this.stopSong(),!t)return;let n=await this.song_(t);if(!n||this.want[0]!==t||this.song?.n===t)return;for(let a of this.songs.keys())a!==t&&a!=="hall"&&this.songs.delete(a);let r=i.createGain();r.gain.value=0,r.gain.setTargetAtTime(1,i.currentTime,.5);let o=i.createGain();o.gain.value=0,r.connect(this.bus.music),o.connect(r),this.song={n:t,s:n,g:r,gb:o,t:i.currentTime+.12,k:0,src:[],on:!0},t!=="hall"&&n.more(),this.lastRound(this.want[1]),this.pump()}pump(){let t=this.song,e=this.ctx;if(!t?.on)return;let{s:i}=t;for(;t.t<e.currentTime+4;){let n=Math.max(t.t,e.currentTime+.02),r=n-t.t,o=(a,l)=>{let h=e.createBufferSource();h.buffer=a;let c=e.createGain(),u=.02;c.gain.setValueAtTime(t.k||r?0:1,n),(t.k||r)&&c.gain.linearRampToValueAtTime(1,n+u);let d=t.t+i.len;c.gain.setValueAtTime(1,d),c.gain.linearRampToValueAtTime(0,d+u),h.connect(c),c.connect(l),h.start(n,i.pre+r),h.stop(d+u+.01),t.src.push(h),h.onended=()=>{t.src=t.src.filter(f=>f!==h)}};if(o(i.a,t.g),i.b)o(i.b,t.gb);else if(!t.bk&&i.bp){t.bk=1;let a=t.t;i.bp.then(()=>{if(!t.on||!i.b||t.t!==a+i.len){t.bk=0;return}let l=e.currentTime+.05;if(l<a+i.len-.5){let h=e.createBufferSource();h.buffer=i.b;let c=Math.max(l,a);h.connect(t.gb),h.start(c,i.pre+c-a),h.stop(a+i.len),t.src.push(h)}})}t.k++,t.t+=i.len}clearTimeout(this.pt),this.pt=setTimeout(()=>this.pump(),1e3)}lastRound(t){this.last=t,this.want&&(this.want[1]=t);let e=this.song;e&&e.gb.gain.setTargetAtTime(t?.62:0,this.ctx.currentTime,t?.9:.4)}stopSong(t=.4){let e=this.song;if(!e)return;e.on=!1,this.song=null;let i=this.ctx.currentTime;e.g.gain.cancelScheduledValues(i),e.g.gain.setTargetAtTime(0,i,t/3),setTimeout(()=>{for(let n of e.src)try{n.stop()}catch{}e.g.disconnect()},t*1e3+300)}amb(t){this.wantAmb=t;let e=this.ctx;if(!e||this.am?.k===t)return;if(this.am){let o=this.am;o.g.gain.setTargetAtTime(0,e.currentTime,.3),setTimeout(()=>{o.stop.forEach(a=>{try{a.stop()}catch{}}),o.g.disconnect()},1500),this.am=null}if(!t)return;if(!this.nz){let o=e.sampleRate*3;this.nz=e.createBuffer(2,o,e.sampleRate);for(let a=0;a<2;a++){let l=this.nz.getChannelData(a),h=0;for(let c=0;c<o;c++){let u=ln()*2-1;h=h*.97+u*.03,l[c]=u*.5+h*2.2}for(let c=0;c<2e3;c++){let u=c/2e3;l[c]=l[c]*u+l[o-2e3+c]*(1-u)}}}let i=e.createGain();i.gain.value=0,i.gain.setTargetAtTime(1,e.currentTime,.8),i.connect(this.bus.amb);let n=[],r=(o,a,l,h,c,u)=>{let d=e.createBufferSource();d.buffer=this.nz,d.loop=!0,d.loopEnd=3-2e3/e.sampleRate;let f=e.createBiquadFilter();f.type=o,f.frequency.value=a,f.Q.value=l;let p=e.createGain();if(p.gain.value=h,d.connect(f),f.connect(p),p.connect(i),d.start(0,ln()*2),n.push(d),c){let v=e.createOscillator(),m=e.createGain();v.frequency.value=c,m.gain.value=h*u,v.connect(m),m.connect(p.gain);let g=e.createGain();g.gain.value=a*.35,v.connect(g),g.connect(f.frequency),v.start(),n.push(v)}};if(t==="rain"&&(r("highpass",2400,.4,.16),r("bandpass",700,.5,.18),r("bandpass",260,.7,.35,.09,.5)),t==="hush"&&(r("bandpass",320,.9,.22,.06,.7),r("bandpass",1800,3,.03,.11,.8)),t==="pond"){r("bandpass",420,.8,.13,.07,.6),r("highpass",5200,.7,.02,.31,.9);let o=e.createOscillator();o.type="triangle",o.frequency.value=4100;let a=e.createGain();a.gain.value=0;let l=e.createOscillator();l.type="square",l.frequency.value=13;let h=e.createGain();h.gain.value=.006,l.connect(h),h.connect(a.gain),o.connect(a),a.connect(i),o.start(),l.start(),n.push(o,l)}t==="swamp"&&(r("bandpass",240,.8,.26,.08,.5),r("bandpass",5200,6,.05,.4,.8),r("bandpass",900,8,.05,3.1,.9)),t==="wind"&&(r("bandpass",380,1.6,.42,.13,.75),r("bandpass",900,3.5,.11,.21,.9),r("lowpass",160,.7,.5)),t==="falls"&&(r("lowpass",420,.5,.55),r("bandpass",1300,.4,.2,.1,.2),r("highpass",4200,.4,.05)),this.am={k:t,g:i,stop:n}}ui(t){this.wake(),this.p("ui_"+t,{v:t==="move"?.7:.9,wet:.3,j:.03})}},es=new pl;var L0=["left","right","in","crouch","out","fast","heavy","low","grab","skill","finisher"],A0={left:$.L,right:$.R,in:$.U,crouch:$.D,out:$.V,fast:$.F,heavy:$.H,low:$.W,grab:$.G,skill:$.S,finisher:$.X},ml=[{left:"KeyA",right:"KeyD",in:"KeyW",crouch:"KeyS",out:"KeyE",fast:"KeyJ",heavy:"KeyK",low:"KeyL",grab:"KeyU",skill:"KeyI",finisher:"KeyO"},{left:"ArrowLeft",right:"ArrowRight",in:"ArrowUp",crouch:"ArrowDown",out:"ShiftRight",fast:"Numpad1",heavy:"Numpad2",low:"Numpad3",grab:"Numpad4",skill:"Numpad5",finisher:"Numpad6"}],$g=[{},{fast:"Comma",heavy:"Period",low:"Slash",grab:"Semicolon",skill:"Quote",finisher:"Enter"}],ju={fast:2,heavy:3,low:0,grab:1,skill:5,finisher:7,in:4,out:6},I0=s=>({ArrowLeft:"Left",ArrowRight:"Right",ArrowUp:"Up",ArrowDown:"Down",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",ShiftRight:"R Shift",ShiftLeft:"L Shift",Space:"Space",Enter:"Enter"})[s]??s.replace(/^Key|^Digit/,"").replace(/^Numpad/,"Num "),R0=class{constructor(){this.down=new Set,this.keys=ml.map(t=>({...t})),this.touch=0,this.two=!1,this.last="keys",this.on=!0,this.pads=[],this.nav=null,this.hit=new Set,this.padPrev=[],addEventListener("keydown",t=>{if(!t.target.closest?.("input,textarea")){if(t.repeat){this.block(t.code)&&t.preventDefault();return}if(this.last="keys",this.down.add(t.code),this.hit.add(t.code),this.capture){let e=this.capture;this.capture=null,t.preventDefault(),e(t.code);return}(this.nav?.(this.word(t.code),t.code,t)||this.block(t.code))&&t.preventDefault()}}),addEventListener("keyup",t=>this.down.delete(t.code)),addEventListener("blur",()=>{this.down.clear(),this.touch=0}),addEventListener("gamepadconnected",()=>{this.onpad?.(!0)}),addEventListener("gamepaddisconnected",()=>this.onpad?.(!1))}block(t){return/^Arrow|^Space|^Numpad|^Slash|^Quote/.test(t)}word(t){return{ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down",KeyA:"left",KeyD:"right",KeyW:"up",KeyS:"down",Enter:"ok",Space:"ok",KeyJ:"ok",NumpadEnter:"ok",Numpad1:"ok",Escape:"back",Backspace:"back",KeyP:"pause",Tab:"tab"}[t]}key(t){let e=this.keys[t],i=$g[t],n=0;for(let r of L0)(this.down.has(e[r])||i[r]&&this.down.has(i[r]))&&(n|=A0[r]);return n&$.X||!(n&$.V),n}pad(t){if(!t)return 0;let e=0,i=o=>t.buttons[o]?.pressed||t.buttons[o]?.value>.45,n=t.axes[0]??0,r=t.axes[1]??0;(i(14)||n<-.45)&&(e|=$.L),(i(15)||n>.45)&&(e|=$.R),(i(12)||r<-.65&&Math.abs(n)<.6)&&(e|=$.U),(i(13)||r>.5)&&(e|=$.D);for(let o in ju)i(ju[o])&&(e|=A0[o]);return e}poll(){let t=navigator.getGamepads?[...navigator.getGamepads()].filter(e=>e&&e.connected):[];this.pads=t.map(e=>this.pad(e)),t.forEach((e,i)=>{let n=this.pads[i],r=this.padPrev[i]??0,o=n&~r;o&&(this.last="pad");let a=e.buttons[9]?.pressed,l=this.padSt?.[i];this.nav&&(o&$.L&&this.nav("left","",i),o&$.R&&this.nav("right","",i),o&$.U&&this.nav("up","",i),o&$.D&&this.nav("down","",i),o&$.W&&this.nav("ok","",i),o&$.G&&this.nav("back","",i),a&&!l&&this.nav("pause","",i)),(this.padSt??=[])[i]=a,this.padPrev[i]=n})}get(t){if(!this.on)return 0;if(!this.two)return t?0:this.key(0)|this.key(1)|this.touch|(this.pads[0]??0)|(this.pads[1]??0);let e=this.pads;return this.key(t)|(t?e.length>1?e[1]:0:(e[0]??0)|this.touch)}},Qu={pad:{side:0,x:28,y:29,r:23.5},fast:{side:1,x:47,y:19,r:11.5},heavy:{side:1,x:22,y:27,r:11.5},low:{side:1,x:71,y:13.5,r:9},grab:{side:1,x:47,y:44,r:9},skill:{side:1,x:24,y:53,r:9.5},finisher:{side:1,x:70,y:38,r:9.5}},C0=class{constructor(t,e,i,n){this.input=t,this.root=e,this.L=JSON.parse(JSON.stringify(Qu)),this.scale=1,this.alpha=.85,n&&this.restore(n),this.f=new Map,this.el={},this.vib=!0;let r=(a,l,h)=>{let c=document.createElement("div");return c.className="tb "+l,c.innerHTML=h,e.append(c),this.el[a]=c,c};r("pad","tpad",`<i class="hub"></i>${["left","right","down","stepin","stepout"].map(a=>`<b class="z ${a}">${i(a)}</b>`).join("")}`);for(let a of["fast","heavy","low","grab","skill","finisher"])r(a,"t"+a,`<span>${i(a==="skill"?"kalpe":a)}</span><em>${a[0].toUpperCase()+a.slice(1)}</em>${a==="skill"?"<u></u>":""}`);let o=a=>{if(this.edit)return this.editing(a);if(!this.live)return;a.preventDefault(),this.input.last="touch";let l=innerWidth,h=innerHeight,c=new Set;for(let u of a.touches){c.add(u.identifier);let d=this.find(u.clientX,u.clientY,l,h,this.f.get(u.identifier));d?this.f.set(u.identifier,d):this.f.delete(u.identifier)}for(let u of[...this.f.keys()])c.has(u)||this.f.delete(u);this.sum()};for(let a of["touchstart","touchmove","touchend","touchcancel"])e.addEventListener(a,o,{passive:!1});this.place()}restore(t){for(let e in t.L??{})this.L[e]&&Object.assign(this.L[e],t.L[e]);this.scale=t.scale??1,this.alpha=t.alpha??.85}save(){return{L:Object.fromEntries(Object.entries(this.L).map(([t,e])=>[t,{x:+e.x.toFixed(1),y:+e.y.toFixed(1),r:+e.r.toFixed(1)}])),scale:this.scale,alpha:this.alpha}}reset(){this.L=JSON.parse(JSON.stringify(Qu)),this.scale=1,this.alpha=.85,this.place()}at(t,e=innerWidth,i=innerHeight){let n=this.L[t],r=Math.min(i,e*.56)/100,o=getComputedStyle(document.documentElement),a=parseFloat(o.getPropertyValue("--sl"))||0,l=parseFloat(o.getPropertyValue("--sr"))||0,h=n.r*r*this.scale;return[n.side?e-l-n.x*r:a+n.x*r,i-n.y*r,h]}place(){let t=innerWidth,e=innerHeight;for(let i in this.el){let[n,r,o]=this.at(i,t,e),a=this.el[i];a.style.cssText=`width:${o*2}px;height:${o*2}px;transform:translate(${n-o}px,${r-o}px);--r:${o}px`}this.root.style.setProperty("--ta",this.alpha)}find(t,e,i,n,r){let[o,a,l]=this.at("pad",i,n),h=t-o,c=e-a;if(Math.hypot(h,c)<l*(r?.pad?2.2:1.35)&&t<i*.55&&!(r&&!r.pad)){let p=h/l,v=c/l,m=0,g=.16;return v<-.42&&Math.abs(p)<-v*1.25?(m=p<0?$.U:$.V,r?.pad&&r.m&($.U|$.V)&&(m=r.m&($.U|$.V))):(p<-g?m|=$.L:p>g&&(m|=$.R),v>.34&&v>Math.abs(p)*.55&&(m|=$.D),v>.5&&Math.abs(p)<v*.5&&(m=$.D)),{pad:1,m}}let d=null,f=1e9;for(let p of["fast","heavy","low","grab","skill","finisher"]){if(p==="finisher"&&!this.fin)continue;let[v,m,g]=this.at(p,i,n),y=Math.hypot(t-v,e-m)-g;y<f&&(f=y,d=[p,g])}return d&&f<d[1]*.42&&!r?.pad?{k:d[0],m:A0[d[0]]}:null}sum(){let t=0;for(let n of this.f.values())t|=n.m;let e=t&~this.input.touch;this.input.touch=t,e&&this.vib&&navigator.vibrate?.(8);for(let n of["fast","heavy","low","grab","skill","finisher"])this.el[n].classList.toggle("on",!!(t&A0[n]));let i=this.el.pad.children;[[1,$.L],[2,$.R],[3,$.D],[4,$.U],[5,$.V]].forEach(([n,r])=>i[n].classList.toggle("on",!!(t&r)))}show(t){this.live=t,this.root.classList.toggle("show",t||!!this.edit),t||(this.f.clear(),this.input.touch=0,this.sum())}hero(t,e){this.el.skill.querySelector("span").innerHTML=e(t)}state(t,e){let i=this.el.skill;t!==this.cd&&(this.cd=t,i.style.setProperty("--cd",t.toFixed(3)),i.classList.toggle("wait",t>0)),e!==this.fin&&(this.fin=e,this.el.finisher.classList.toggle("ready",!!e))}editing(t){t.preventDefault();let e=innerWidth,i=innerHeight,n=Math.min(i,e*.56)/100,r=[...t.touches];if(t.type==="touchstart"&&r.length===1&&this.pickAt(r[0].clientX,r[0].clientY),!this.sel||t.type==="touchend"){this.pg=null;return}if(r.length===1&&this.grab&&this.moveTo(r[0].clientX,r[0].clientY),r.length===2){let o=Math.hypot(r[0].clientX-r[1].clientX,r[0].clientY-r[1].clientY),a=this.L[this.sel];this.pg?a.r=Math.min(38,Math.max(6,this.pr*o/this.pg)):(this.pg=o,this.pr=a.r),this.place(),this.onsel?.(this.sel)}}pickAt(t,e){let i=null,n=1e9;for(let a in this.el){let[l,h,c]=this.at(a),u=Math.hypot(t-l,e-h)/c;u<n&&(n=u,i=a)}if(n>1.3)return;let[r,o]=this.at(i);this.sel=i,this.grab=[t-r,e-o];for(let a in this.el)this.el[a].classList.toggle("sel",a===i);this.onsel?.(i)}moveTo(t,e){let i=innerWidth,n=innerHeight,r=Math.min(n,i*.56)/100,o=this.L[this.sel],a=Math.min(i-10,Math.max(10,t-this.grab[0])),l=Math.min(n-10,Math.max(10,e-this.grab[1])),h=getComputedStyle(document.documentElement),c=parseFloat(h.getPropertyValue("--sl"))||0,u=parseFloat(h.getPropertyValue("--sr"))||0;o.x=(o.side?i-u-a:a-c)/r,o.y=(n-l)/r,this.place()}};var fr={names:["fast","heavy","low","grab","finisher","left","right","down","stepin","stepout","kalpe","shade","mae","bourbon","emman","ken","harry","william","calli","sniper","henry","pad","keys","gear","lock","crown","swords","globe","scroll","pause","dummy"],col:8,rows:4};var Ki=(s,t=document)=>t.querySelector(s),Rt=(s,t="",e="",i={})=>{let n=document.createElement(s);t&&(n.className=t),e&&(n.innerHTML=e);for(let r in i)r.startsWith("on")?n.addEventListener(r.slice(2),i[r]):r==="data"?Object.assign(n.dataset,i[r]):n.setAttribute(r,i[r]);return n},td=Object.fromEntries(fr.names.map((s,t)=>[s,[t%fr.col,t/fr.col|0]])),Ze=s=>{let t=td[s]??td.swords;return`<i class="ic" style="background-position:${t[0]/(fr.col-1)*100}% ${t[1]/(fr.rows-1)*100}%"></i>`},Ei=(s,t,e="",i={})=>Rt("button","btn nav "+e,`<span>${s}</span>`,{type:"button",onclick:t,data:i}),li=(s,t="h")=>`${li.base}assets/f/${s}/${t}.webp${li.v}`;li.base="";li.v="";var P0=class{constructor(t){this.root=null,this.cur=null,this.snd=t}list(){return this.root?[...this.root.querySelectorAll(".nav")].filter(t=>!t.disabled&&t.offsetParent!==null&&!t.classList.contains("off")):[]}set(t,e){this.root=t,this.cur?.classList.remove("foc"),this.cur=null;let i=typeof e=="string"?t?.querySelector(e):e,n=this.list();this.to(i??n[0],!0)}to(t,e){!t||t===this.cur||(this.cur?.classList.remove("foc"),this.cur=t,t.classList.add("foc"),t.scrollIntoView?.({block:"nearest",inline:"nearest"}),t.dispatchEvent(new CustomEvent("foc",{bubbles:!0})),e||this.snd("move"))}go(t){let e=this.list();if(!e.length)return;if(!this.cur||!e.includes(this.cur)){this.to(e[0]);return}let i=this.cur.getBoundingClientRect(),n=i.left+i.width/2,r=i.top+i.height/2,o=null,a=1e9;for(let l of e){if(l===this.cur)continue;let h=l.getBoundingClientRect(),c=h.left+h.width/2-n,u=h.top+h.height/2-r,d=t==="left"?-c:t==="right"?c:t==="up"?-u:u,f=Math.abs(t==="left"||t==="right"?u:c);if(d<4)continue;let p=t==="left"||t==="right"?h.top<i.bottom-2&&h.bottom>i.top+2:h.left<i.right-2&&h.right>i.left+2,v=d+f*(p?.4:2.4);v<a&&(a=v,o=l)}o&&this.to(o)}ok(){return this.cur?(this.cur.click(),!0):!1}};var ed=(s,t,e)=>`<div class="side ${s}"><div class="bar"><div class="in"><b class="lag"></b><b class="hp"></b><b class="hit"></b></div></div><div class="port"><img alt="" src="${li(t.art??t.id)}"></div><div class="nm">${t.name}<small></small></div><div class="pips">${"<i></i>".repeat(e)}</div><div class="cd full">${Ze(t.id)}</div><div class="fr">${Ze("finisher")}</div></div><div class="combo ${s}"><b></b><span>hits</span><em></em></div><div class="word ${s}"></div>`,D0=class{constructor(t,e){this.root=t,this.o=e}build(t,e,i={}){this.ch=t;let n=this.root;n.className="",n.innerHTML=ed("l",t[0],e)+ed("r",t[1],e)+`<div class="clock"></div><div class="ann"></div><div class="sub"></div><div class="net"></div>${i.pause?`<div class="pz">${Ze("pause")}</div>`:""}`;let r=(o,a)=>n.querySelector(`.side.${o} ${a}`);this.s=["l","r"].map((o,a)=>({hp:r(o,".hp"),lag:r(o,".lag"),bar:r(o,".bar"),hit:r(o,".hit"),port:r(o,".port"),pips:[...n.querySelectorAll(`.side.${o} .pips i`)],cd:r(o,".cd"),fr:r(o,".fr"),tag:r(o,".nm small"),combo:n.querySelector(".combo."+o),word:n.querySelector(".word."+o),v:1,l:1,w:0,hold:0,cdv:-1,n:0,off:0,max:t[a].hp,fury:0,fin:0})),this.clock=n.querySelector(".clock"),this.ann_=n.querySelector(".ann"),this.sub_=n.querySelector(".sub"),this.net_=n.querySelector(".net"),this.pz=n.querySelector(".pz"),this.pz&&(this.pz.onclick=i.pause),this.t=-1,this.show(!0)}show(t){this.root.classList.toggle("on",t)}tag(t,e){this.s[t].tag.textContent=e}set(t,e){t.style.transform=`scaleX(${e.toFixed(4)})`}update(t,e,i){let n=t.ph===zt.INTRO||t.ph===zt.MATCH||t.p[0].act===k.CINE||t.p[1].act===k.CINE;n!==this.clean&&(this.clean=n,this.root.classList.toggle("clean",n));for(let o=0;o<2;o++){let a=this.s[o],l=t.p[o],h=t.p[1-o],c=Math.max(0,l.hp/a.max);Math.abs(c-a.v)>1e-4&&(c<a.v?(a.hold=26,a.fl=5,a.hit.style.transformOrigin="100% 50%"):c>a.l&&(a.l=c),a.v=c,this.set(a.hp,c)),a.fl>0&&(a.fl-=e,a.hit.style.opacity=a.fl>0?.75:0,this.set(a.hit,c)),l.cmb>0&&(l.act===k.HURT||l.act===k.AIR||l.act===k.SPLAT||l.act===k.THROWN||l.act===k.VICTIM||l.act===k.CAUGHT)||(a.hold-=e),a.l>a.v&&a.hold<=0?(a.l=Math.max(a.v,a.l-.011*e),this.set(a.lag,a.l)):a.l!==a.lp&&this.set(a.lag,a.l),a.lp=a.l,l.wins!==a.w&&(a.w=l.wins,a.pips.forEach((y,_)=>y.classList.toggle("on",_<l.wins)));let d=l.fury&&l.hp>0?1:0;d!==a.fury&&(a.fury=d,a.port.classList.toggle("fury",!!d),a.bar.classList.toggle("low",!!d));let f=d&&!l.fin?1:0;f!==a.fin&&(a.fin=f,a.fr.classList.toggle("on",!!f));let p=i.env.ch[o].cdMax||720,v=1-l.cd/p,m=Math.round(v*60);m!==a.cdv&&(m>=60&&a.cdv>=0&&a.cdv<60&&(a.cd.classList.remove("full"),a.cd.offsetWidth,a.cd.classList.add("full")),a.cdv=m,a.cd.style.setProperty("--v",(m/60).toFixed(3)));let g=h.cmb;g>=2&&Jg(h)?(g!==a.n&&(a.n=g,a.combo.children[0].textContent=g,a.combo.classList.remove("pop"),a.combo.offsetWidth,a.combo.classList.add("on","pop")),a.combo.children[2].textContent=`${h.cdmg} damage`,a.off=70):a.off>0?(a.off-=e,a.off<=0&&(a.combo.classList.remove("on"),a.n=0)):a.n=0}let r=i.env.train?-2:Math.ceil(t.time/60);r!==this.t&&(this.t=r,this.clock.textContent=r===-2?"\u221E":r,this.clock.classList.toggle("hot",r>=0&&r<=10))}word(t,e,i){let n=this.s[t].word;n.textContent=e,n.style.color=i??"",n.classList.remove("go"),n.offsetWidth,n.classList.add("go")}say(t,e="",i=1.3,n=!1){let r=this.ann_;r.innerHTML=`<span>${t}</span>${e?`<small>${e}</small>`:""}`,r.style.setProperty("--d",i+"s"),r.className="ann",r.offsetWidth,r.className="ann "+(n?"slam":"go")}quiet(){this.ann_.className="ann",this.sub_.classList.remove("on")}sub(t,e){if(!e){this.sub_.classList.remove("on");return}this.sub_.innerHTML=`<b>${t}</b>${e}`,this.sub_.classList.add("on")}net(t,e){this.net_.textContent=t,this.net_.classList.toggle("bad",!!e)}},Jg=s=>s.act===k.HURT||s.act===k.AIR||s.act===k.SPLAT||s.act===k.THROWN||s.act===k.VICTIM||s.act===k.CAUGHT||s.act===k.DOWN||s.hp<=0;var wl={};_d(wl,{home:()=>fv,keys:()=>Sv,layout:()=>wv,moves:()=>_v,pause:()=>vv,results:()=>yv,road:()=>Mv,select:()=>pv,settings:()=>bv,stage:()=>mv,trainopt:()=>xv,versus:()=>gv});var En={kalpe:{one:"Long reed blade, chain on the arm, gone before the smoke is.",how:"Fast and light. Poke, dash in, punish. Smoke Step turns their blow into yours.",stats:[5,3,4,3],says:["You already missed.","Watch the smoke, not me."],wins:["The log fought better.","Nine cuts. You felt one.","Go home while it is still dark."],end:["The King kept a list of names. Kalpe burned it on the terrace and never read it.","By morning the hat was floating down the river, and the guards were counting an empty road.","Some nights a lamp in the Keep goes out by itself. Nobody lights it again."]},shade:{one:"Iron mask, a cloak of crows, a short blade held low.",how:"Hard to pin down. Slip past highs, strike from the side they are not watching.",stats:[4,3,3,4],says:["They have been watching you.","Hold still. It is quicker."],wins:["One more feather for the cloak.","The crows liked you.","You looked the wrong way."],end:["They offered Shade a new mask, made of the King\u2019s own gold.","She gave it to the birds. They took it apart before noon and lined their nests with it.","The iron one stays. It has never lied to her."]},mae:{one:"Black wagasa, war fan, and a step like a dropped petal.",how:"Long reach and grace. Keep them at the edge of the umbrella; float over their lows.",stats:[3,3,5,3],says:["Mind the edge. It opens.","Shall we? You may lead."],wins:["You stood in the rain. I did not.","Again, but slower. For your sake.","The blossoms stayed where they were."],end:["Mae asked for no crown, only the garden behind the palace, walled up for forty years.","She opened the gate and then her umbrella. The first petals came down before evening.","Travellers say you may walk there freely. You may not run."]},bourbon:{one:"An old hermit with moss on his back and mountains in his fists.",how:"Slow, huge, patient. One read is worth three of theirs. Put a wall behind them.",stats:[1,5,3,5],says:["Hm. Still standing on my hill.","Sit down, child. Or be sat."],wins:["The moss did not even wake.","Hoh. You will grow. Slowly.","Stone was here first."],end:["Bourbon looked at the throne for a long time. Then he put it outside, facing the sun.","Snow came, and rain, and a wren that needed somewhere to live.","He visits in spring. He brings the wren a crumb, and sits on the ground."]},emman:{one:"Felling axe, hatchet, a bear that will not be needing its coat.",how:"Lay the traps, then drive them into the teeth. Watch your own feet.",stats:[2,5,3,4],says:["Mind where you step.","Big one. Good."],wins:["Skinned worse before breakfast.","You walked right over it.","The bear hit harder."],end:["The King\u2019s forest had a fence. Emman needed firewood.","It took him nine days to fell it, and one to carry it home.","The deer walk through now. He gives them until winter."]},ken:{one:"Rope, horn and a net that has held worse than you.",how:"Get close and throw. The net holds them long enough to walk in.",stats:[3,4,2,4],says:["Easy now. Easy.","I only throw once. Usually."],wins:["Tied, tagged, done.","You pull like a calf.","Rope is patient. So am I."],end:["They found the King\u2019s horses gone from the stable, and one length of rope on the door, neatly coiled.","Up on the high grass the herd runs with no saddle on it.","If you hear a horn at dusk, that is only Ken, counting them."]},harry:{one:"An old angler with a lantern and a very long memory.",how:"Best from far. Crack them with the line, hook them out of the air, reel, repeat.",stats:[2,3,5,3],says:["Something on the line.","Tide is turning, friend."],wins:["Threw you back. Too small.","You bit. They always bite.","Quiet water again."],end:["Under the palace falls lives a fish older than the kings.","Harry sat a whole summer. In the end it came up by itself, to see who was so patient.","He wrote down how long it was. Nobody believes it. He has stopped telling them."]},william:{one:"Wrench, goggles, and Greg, who bites once and means it.",how:"Good at everything close. Send the dog when they block, and the combo goes on.",stats:[4,3,3,3],says:["Greg, stay. Greg\u2026 all right, go.","I can fix that. Hold still."],wins:["Who is a good boy? Not you.","Loose screw. Found it.","Righty tighty, off you go."],end:["The palace fountain had not run right for years. William needed one wrench and an afternoon.","Greg needed the fountain for a bath.","There is a statue of the dog there now. The King\u2019s old one props the workshop door."]},calli:{one:"A brush taller than she is, and a book that writes back.",how:"Slip through as a shadow, leave ink where they must stand, finish the line.",stats:[4,3,4,2],says:["You are already written.","Shh. I am at a good part."],wins:["Full stop.","I have read better fights.","Chapter closed."],end:["The last page of the grimoire had been stuck for as long as she had owned it.","After the King fell, it came loose. It said: well done, now go outside.","Calli read it twice. Then she did, for a little while."]},sniper:{one:"No gun. One long, thin blade, and no hurry at all.",how:"Wait. Step back. When they miss, end it from across the room.",stats:[3,5,4,2],says:["Wind from the left.","\u2026"],wins:["One.","You blinked.","Did not need the second breath."],end:["There was one name left in the notebook. It was the King\u2019s, and it was crossed out neatly.","The blade went back on the wall, between two nails that had been waiting for it.","It hangs there still. The dust on it is even."]},henry:{one:"The King under the falls, and the trident that opened them.",how:"Royal reach and royal weight. Carry them to the edge on a wall of water.",stats:[2,5,5,5],says:["You may kneel now, or shortly.","Eleven came up my stairs. Look around."],wins:["The river does not bow either.","Send up the next one.","Kneeling is easier. You see."],end:["Nobody came up the stairs any more. The King waited for a week, then a winter.","In spring he went down them himself, for the first time, with the trident over his shoulder.","The people by the river did not know him. They gave him bread. It was the best day of his reign."]}},id=["Speed","Power","Reach","Grit"],nd=["shade","mae","emman","harry","ken","calli","william","bourbon","sniper","kalpe"],ao=["Easy","Normal","Hard","Master"],F0=["For the first evenings.","Blocks, punishes, sometimes forgets.","Reads your habits and uses them.","Makes you earn every inch."];var sd={f:["right"],b:["left"],d:["down"],r:["right","right"],s:["stepin"],w:["down","\xB7"]},jg={F:"fast",H:"heavy",L:"low",G:"grab",S:"skill"},rd=s=>s.par_??=(()=>{let t={};for(let e of s.moves)for(let i of e.next??[])t[i.id]??=[e.id,i];return t})(),Qg=(s,t)=>{let e=rd(s),i=[t],n=0;for(;e[i[0]]&&n++<6;)i.unshift(e[i[0]][0]);return i};function gl(s,t,e){let i=rd(s);if(e&&i[t]){let o=i[t][1],a=["fast","heavy","low","grab","skill"][o.b];return o.d?[o.d===1?"right":o.d===2?"left":"down",a]:[a]}if(t==="FIN")return["finisher"];if(t==="T")return["grab"];if(t==="TF")return["right","grab"];if(t==="TB")return["left","grab"];if(t==="S"||t==="S2")return["skill"];if(t==="KM")return["heavy"];if(t==="KL")return["low"];let n=sd[t[0]]&&t.length>1?t[0]:"",r=t[n?1:0];return[...sd[n]??[],jg[r]]}var od=(s,t)=>Qg(s,t).flatMap((e,i)=>gl(s,e,i>0)),ad={KM:"lying down",KL:"lying down",S2:"as it happens"},cd=["High","Mid","Low"],N0=s=>{let t=s.hits.at(-1),e=[];return s.thr?"Throw":t?(s.hits.some(i=>i.k===tt.LA)?e.push("Launches"):s.hits.some(i=>i.chk===tt.LA)&&e.push("Launches on counter"),t.k===tt.KB&&e.push("Knocks away"),(t.k===tt.L2||t.k===tt.SP||t.k===tt.DN)&&e.push("Knocks down"),t.k===tt.ST&&e.push("Staggers"),(t.k===tt.CR||t.chk===tt.CR)&&e.push(t.k===tt.CR?"Crumples":"Crumples on counter"),s.track&&e.push("Catches sidesteps"),s.crH&&e.push("Goes under highs"),s.crL&&e.push("Goes over lows"),s.arm&&e.push("Shrugs off a blow"),e.join(" \xB7 ")):""},co=[["Strings",s=>/^(F|H|L)/.test(s)&&!/^FIN/.test(s)],["Forward \xB7 Back",s=>/^[fb]/.test(s)],["Crouch \xB7 Rise",s=>/^[dw]/.test(s)],["Dash \xB7 Step",s=>/^[rs]/.test(s)],["Throws",s=>/^T/.test(s)],["Skill \xB7 Finisher",s=>/^(S|FIN)/.test(s)],["Lying",s=>/^K/.test(s)]],lo=s=>s>0?"+"+s:String(s);var tv={F:$.F,H:$.H,L:$.W,G:$.G,S:$.S},ev=s=>s==="S"?$.S:s==="FIN"?$.X:s[0]==="T"&&s!=="T"?$.G:s==="T"?$.G:tv[s.replace(/[0-9]/g,"").slice(-1)],pr=class{constructor(t){this.F=t,this.q=[],this.t=0,this.fail=0}set(t){this.q=t.slice(),this.t=0,this.st=0,this.fail=0,this.stepped=0}get busy(){return this.q.length>0}step(t,e){if(!this.q.length)return 0;let i=t.p[e],n=this.F,r=this.q[0],o=i.side>0?$.R:$.L,a=i.side>0?$.L:$.R;this.t++;let l=r.endsWith("^");if(r=r.replace("^",""),r[0]==="~"){let y=+r.slice(2)||1,_={w:0,f:o,b:a,d:$.D,u:$.U,D:$.D|a}[r[1]];return this.t>y?(this.next(),this.step(t,e)):_}let h=n.ix[r],c=i.act===k.ATK||i.act===k.THROW||i.act===k.CINE?i.mv:-1;if(c===h&&this.st>0&&i.t<=2+(this.st===9?99:0))return this.next(),0;if(this.t>110)return this.fail=1,this.q=[],0;let u=c>=0?n.moves[c].next?.find(y=>y.i===h):null,d=ev(r);if(u)return i.t<3||this.wait?(this.wait=0,u.d===3?$.D:u.d===1?o:u.d===2?a:0):this.st!==5?(this.st=5,d|(u.d===3?$.D:u.d===1?o:u.d===2?a:0)):(i.t%9===0&&(this.st=1),u.d===3?$.D:u.d===1?o:u.d===2?a:0);let f=i.act<=k.RISE,p=i.act===k.ATK?n.moves[i.mv].tot-i.t:i.act===k.BLOCK||i.act===k.CBLOCK||i.act===k.HURT||i.act===k.CAUGHT?i.stun-i.t:i.act===k.GETUP?n.get[i.gk].len-i.t:f?0:99,v=r.length>1&&/^[fbdrsw]/.test(r)?r[0]:r==="TF"?"f":r==="TB"?"b":"",m=(y,_=y&-2033)=>this.st>=2&&this.st<9?(this.st++,this.st>7&&(this.st=1),_):(this.st=2,y);if(v==="w")return i.ris>0||i.act===k.RISE&&this.st===8?(this.st=2,d):f&&i.act===k.CROUCH&&i.cr>=7?(this.st=8,0):$.D;if(v==="r"){if(i.act===k.DASH||i.act===k.RUN)return i.t>=(l?9:4)?m(d|o,o):o;if(!f)return 0;this.w=(this.w??0)+1;let y=this.w%4;return y===1||y===3?o:0}if(v==="s")return i.act===k.STEPU||i.act===k.STEPD?i.t>=6?m(d,0):0:i.ssT<6&&f?m(d,0):f?(this.w=(this.w??0)+1,this.w%3===1?this.dn?$.V:$.U:0):0;let g=v==="f"?o:v==="b"?a:v==="d"?$.D:0;return p>6?0:m(d|g,g)}next(){this.q.shift(),this.t=0,this.st=0,this.w=0}};var iv=Math.abs,nv=(s,t,e)=>s.e.some(i=>i.k===t&&i.o===e&&i.on===1),vl={kalpe:{answer:1,use:(s,t,e,i,n)=>n<1.9&&s.chance(.25+.4*(s.mem.act/(s.mem.act+5)))},shade:{use:(s,t,e,i,n)=>n>1.1&&s.chance(.4)},mae:{answer:1,use:(s,t,e,i,n)=>n>.9&&n<2&&s.chance(.4)},bourbon:{use:(s,t,e,i,n)=>n<1.7&&!nv(t,4,e===t.p[0]?0:1)&&iv(i.x)<4.6&&s.chance(.5)},emman:{use:(s,t,e,i,n)=>n>1.8&&t.e.filter(r=>r.k===2&&r.on===1).length<3&&s.chance(.5)},ken:{use:(s,t,e,i,n)=>n>1.2&&n<3.4&&s.chance(.4)},harry:{use:(s,t,e,i,n)=>n>1.6&&n<3.6&&i.act!==k.CROUCH&&s.chance(.4)},william:{use:(s,t,e,i,n)=>n>1&&n<3.6&&s.chance(.4)},calli:{use:(s,t,e,i,n)=>n>.9&&n<3&&s.chance(.4)},sniper:{use:(s,t,e,i,n)=>n>2.2&&(i.act===k.ATK||s.chance(.06))},henry:{use:(s,t,e,i,n)=>n>1.4&&s.chance(.35)}};var{abs:sv,max:rv,min:ov}=Math,av=[{n:"Easy",delay:30,guard:.3,low:.04,pun:.1,brk:.1,combo:0,act:.03,idle:34,err:.3,adapt:0,tech:.1,whiff:.03,step:.05,fin:.1,dmg:1},{n:"Normal",delay:22,guard:.56,low:.16,pun:.36,brk:.28,combo:.35,act:.055,idle:20,err:.16,adapt:.4,tech:.4,whiff:.18,step:.12,fin:.35,dmg:1},{n:"Hard",delay:17,guard:.76,low:.34,pun:.7,brk:.5,combo:.75,act:.08,idle:12,err:.07,adapt:.8,tech:.7,whiff:.45,step:.18,fin:.7,dmg:1},{n:"Master",delay:13,guard:.9,low:.52,pun:.92,brk:.68,combo:1,act:.105,idle:7,err:.025,adapt:1,tech:.88,whiff:.72,step:.22,fin:.9,dmg:1}],cv=s=>()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},xl=new Map;function ld(s,t){if(xl.has(s.id))return xl.get(s.id);let e={},i={};for(let c of s.moves)if(c.next)for(let u of c.next)i[u.id]=c.id;for(let c of s.moves){let u=c.hits[0],d=c.root?c.root[Math.min(c.i0,c.root.length/2-1)*2]/1e3:0;e[c.id]={id:c.id,i:c.i0,lv:u?.lv??1,reach:c.thr?c.reach:u?u.far+d+.2:0,ob:u?.ob??0,oh:u?.oh??0,d:u?.d??0,k:u?.k,chk:u?.chk,tot:c.tot,thr:!!c.thr,sk:c.sk,par:i[c.id],track:c.track,crH:c.crH,crL:c.crL,next:(c.next??[]).map(f=>f.id)}}let n=Object.values(e).filter(c=>c.d&&!c.par&&!c.sk&&!["S2","FIN","KM","KL"].includes(c.id)),r=n.filter(c=>!/^[rws]/.test(c.id)),o=[...r].filter(c=>c.lv<2&&!/^d/.test(c.id)).sort((c,u)=>c.i-u.i),a=c=>t?.find(u=>u.from===c),l=["dH","wH","sH","LH",...r.filter(c=>c.k===tt.LA).map(c=>c.id)].filter((c,u,d)=>e[c]&&e[c].k===tt.LA&&d.indexOf(c)===u&&!e[c].par),h={M:e,strike:n,poke:r,byI:o,combos:t??[],best:a,launch:l,lows:r.filter(c=>c.lv===2),mids:r.filter(c=>c.lv===1),highs:r.filter(c=>c.lv===0),far:n.filter(c=>/^r/.test(c.id)||c.reach>1.9),safe:r.filter(c=>c.ob>=-8&&c.lv<2),strings:r.filter(c=>c.next.length)};return xl.set(s.id,h),h}var mr=40,As=class{constructor(t,e,i,n,r=1){this.F=t,this.G=e,this.lv=av[i],this.level=i,this.b=ld(t,n?.[t.id]),this.g=ld(e,n?.[e.id]),this.p=new pr(t),this.r=cv(r*7919+13),this.h=Array.from({length:mr},()=>({})),this.n=0,this.reset(),this.mem={hi:1,lo:1,thr:1,blk:1,crb:1,act:1,jump:1,brk:1,atkOnWake:1,len:0}}reset(){this.wait=20,this.plan="neutral",this.planT=0,this.hold=0,this.holdT=0,this.p.set([]),this.seen=-1,this.last="",this.react=-1,this.moveSeen="",this.dropped=0,this.tapN=0}chance(t){return this.r()<t}pick(t,e){if(!t.length)return null;let i=0,n=t.map(o=>{let a=rv(0,e?e(o):1);return i+=a,a}),r=this.r()*i;for(let o=0;o<t.length;o++)if(r-=n[o],r<=0)return t[o];return t[t.length-1]}dirs(t){return t.side>0?[$.R,$.L]:[$.L,$.R]}think(t,e){let i=t.p[e],n=t.p[1-e],r=this.lv,o=this.h[this.n%mr];if(o.act=n.act,o.t=n.t,o.mv=n.mv,o.x=n.x,o.z=n.z,o.y=n.y,o.cr=n.cr,o.conn=n.conn,o.gk=n.gk,this.n++,t.ph!==zt.FIGHT)return this.p.set([]),this.hold=0,this.wait=6+this.r()*r.idle,0;let a=ov(mr-1,r.delay+(this.n>>5)%3),l=this.h[((this.n-1-a)%mr+mr)%mr],h=l.act===void 0?o:l,[c,u]=this.dirs(i),d=Math.hypot(n.x-i.x,n.z-i.z),f=this.b.M,p=i.act;if(this.learn(i,n),i.net>0)return this.n%4<2?this.level>0?$.F|c:c:0;if(p===k.DOWN){if(i.t>=4&&i.t<9&&i.gk<2&&i.wsh===0&&i.t===5&&this.chance(r.tech*.7))return $.F;if(i.stun<=0){(this.wake===void 0||i.t<8)&&(this.wake=this.r());let m=this.wake;return i.t<24+m*30?0:m<.34?c:m<.5?$.U:m<.64?$.V:m<.82?$.H:$.W}return 0}if(p===k.THROWN)return i.t<2&&(this.brk=this.chance(r.brk)?5+this.r()*12:-1),this.brk>0&&i.t>=this.brk&&i.t<this.brk+3?$.G:0;if(p===k.AIR||p===k.SPLAT||p===k.CAUGHT||p===k.CINE||p===k.VICTIM)return this.p.set([]),0;if(this.p.busy)if(p===k.HURT||p===k.BLOCK)this.p.set([]);else{p===k.ATK&&i.conn===2&&this.p.q.length&&!this.kept&&(this.kept=1,this.chance(.35+.5*r.pun)&&(this.p.set([]),this.wait=4));let m=this.p.step(t,e);if(this.p.busy||m)return m}p!==k.ATK&&(this.kept=0);let v=null;if(h.act===k.ATK&&n.act===k.ATK&&h.mv>=0){let m=this.G.moves[h.mv],g=h.t+a;if(m&&m.hits.length&&n.mv===h.mv){let y=m.hits.find(_=>_.i+_.a>g);y&&d<(y.far??1)+.75&&(v={m,h:y,in:y.i-g})}else m?.thr&&(v={m,thr:1,in:m.i0-g})}if(v&&this.moveSeen!==h.mv+":"+(this.n-a-h.t)){this.moveSeen=h.mv+":"+(this.n-a-h.t);let m=v.h?.lv;this.ans=v.thr?this.chance(r.brk*.6)?"duck":"":m===2?this.chance(r.low)?"low":"stand":this.chance(r.guard)?"stand":this.chance(r.step)&&!v.m.track?"step":"",this.level>=2&&f.S&&vl[this.F.id]?.answer&&i.cd<=0&&this.chance(.14*this.level)&&(this.ans="skill")}if(v&&v.in>-4)switch(this.ans){case"low":return $.D|u;case"duck":return $.D;case"stand":return u;case"step":if(p<=k.RISE)return this.ans="",$.U;break;case"skill":return this.ans="",this.p.set(["S"]),this.p.step(t,e);default:}if(p===k.BLOCK||p===k.CBLOCK){this.blocked=1,this.lastO=n.mv;let m=i.stun-i.t;if(m===5){let g=n.act===k.ATK?this.G.moves[n.mv]:null,y=g?g.tot-n.t-m:0;if(this.punish=y,g&&y>=9&&!(g.next&&n.t<26&&this.chance(.5))&&this.chance(r.pun)){let _=this.answer(y,d,p===k.CBLOCK,i);if(_)return this.go(_),this.p.step(t,e)}}return p===k.CBLOCK?$.D|u:u}if(p===k.ATK?this.after=i.conn===2?2:i.conn===1?1:0:(p===k.HURT||p===k.GETUP)&&(this.after=3),p>k.RISE)return p===k.HURT&&i.t>i.stun-5&&this.chance(.3)?this.chance(r.guard)?u:0:(p===k.RUN||p===k.DASH)&&d>1.5?c:0;if(this.after>=2&&(this.after=0,this.chance(.25+.75*r.guard)&&(this.respect=10+this.r()*18,this.respLow=this.chance(.1+.12*r.adapt))),this.respect>0){if(this.respect--,d<2.3&&!(n.act===k.ATK&&n.t>26))return this.respLow&&this.respect<9?$.D|u:u;this.respect=0}if(h.act===k.ATK&&n.act===k.ATK&&h.mv===n.mv&&n.conn===0){let m=this.G.moves[n.mv],g=m.hits.at(-1),y=h.t+a,_=m.tot-y;if(g&&y>g.i+g.a&&_>11&&this.missed!==this.n-y&&(this.missed=this.n-y,this.chance(r.whiff))){let E=this.answer(_-2,d,!1,i,1);if(E)return this.go(E),this.p.step(t,e)}}if(n.act===k.DOWN||n.act===k.GETUP)return this.okizeme(t,i,n,d,c,u,e);if(n.act===k.AIR||n.act===k.CAUGHT||n.act===k.SPLAT){if(this.chance(.1+.5*r.combo)){let m=d<1.3;if(n.act!==k.AIR||n.jug<6&&n.vy<.03&&m){let g=n.act===k.AIR?this.pick([["F","F2"],["fF"],["F"]],y=>f[y[0]].next.includes(y[1])||y.length<2?1:0):this.pickStrike(d,i,n);if(g)return this.go(g),this.p.step(t,e)}if(!m)return c}return d>1.2?c:0}return this.neutral(t,i,n,d,c,u,e)}go(t){this.p.set(Array.isArray(t)?t:[t]),this.last=this.p.q[0],this.hold=0}learn(t,e){let i=this.mem,n=.985;if(e.act===k.BLOCK&&e.t===1&&(i.hi+=1),e.act===k.CBLOCK&&e.t===1&&(i.lo+=1),e.act===k.THROWN&&e.t===1&&(i.thr+=.5),e.act===k.BREAK&&e.t===1&&(i.brk+=1),e.act===k.ATK&&e.t===1&&(i.act+=1,(t.act===k.BLOCK||t.act===k.CBLOCK)&&(i.act+=1)),e.act===k.CROUCH&&e.t===6&&(i.crb+=.6),this.n%60===0)for(let r in i)i[r]=1+(i[r]-1)*n}answer(t,e,i,n,r){let{b:o,lv:a}=this,l=o.M,h=i?"w":"";if(n.fury&&!n.fin&&l.FIN&&l.FIN.i<=t-1&&l.FIN.reach>e+.05&&this.chance(a.fin))return["FIN"];let c=o.launch.filter(f=>(i?/^w/.test(f):!/^[ws]/.test(f))&&l[f].i<=t&&l[f].reach>e);if(c.length&&this.chance(.35+.6*a.combo))return this.route(this.pick(c));let u=o.strike.filter(f=>(i?/^[wd]/.test(f.id):!/^[rsw]/.test(f.id))&&f.i<=t&&f.reach>e+.02&&(f.lv<2||f.i<16));if(!u.length)return r&&e<2.6&&t>15&&l.rF?["rF"]:null;let d=this.pick(u,f=>f.d*(f.next.length?1.6:1));return this.string(d.id)}route(t){let e=this.b.best(t);if(e&&this.chance(this.lv.combo)){let i=e.route.slice();return this.level<3&&i.length>3&&(i.length=3+(this.level===2?1:0)),i}return[t]}string(t){let e=[t],i=this.b.M[t],n=0;for(;i.next.length&&n++<3&&this.chance(.45+.13*this.level);){let r=this.pick(i.next,o=>this.b.M[o].lv===2?.5+.8*this.mem.hi/(this.mem.hi+this.mem.lo):1);e.push(r),i=this.b.M[r]}return e}pickStrike(t,e,i){let{b:n,mem:r,lv:o}=this,a=r.hi+1,l=r.lo+r.crb,h=o.adapt,c=.7+h*(a/(a+l)-.4),u=1+h*(l/(a+l)-.3)*1.4,d=n.strike.filter(p=>p.reach>t-.05&&p.reach<t+1.4&&(!/^[r]/.test(p.id)||t>1.5)&&!/^[ws]/.test(p.id));if(!d.length)return null;let f=this.pick(d,p=>(p.lv===2?c*.6:p.lv===1?u:.9)*(p.i<14?1.5:p.i<18?1:.55)*(p.ob<-11?.55-.1*this.level:1)*(p.id===this.last?.35:1)*(p.k===tt.LA?.5:1));return f.k===tt.LA?this.route(f.id):this.string(f.id)}neutral(t,e,i,n,r,o,a){let l=this.lv,h=this.b.M,c=this.mem;if(this.wait>0&&(this.wait--,this.holdT>0))return this.holdT--,this.hold;--this.planT<=0&&(this.plan=this.pick(["press","patient","range","bait"],p=>p==="press"?1+(e.hp<i.hp?.6:0):p==="patient"?.7+.5*l.adapt*(c.act/(c.act+6)):p==="range"?.8:.4*(this.level>0?1:0)),this.planT=120+this.r()*200);let u=e.cd<=0&&vl[this.F.id];if(u&&this.chance(.05+.02*this.level)&&u.use(this,t,e,i,n))return this.go(["S"]),this.p.step(t,a);if(e.fury&&!e.fin&&h.FIN&&n<h.FIN.reach-.1&&this.chance(.006*(1+this.level)))return this.go(["FIN"]),this.p.step(t,a);let d=this.F.near??1.25,f=(this.plan==="press"?1.5:this.plan==="patient"?.55:1)*l.act*1.5;if(this.holdT>0&&this.wait>0)return this.hold;if(n<d+.35){if(this.chance(f)){let p=.16+l.adapt*.14*(c.hi/(c.hi+4))-l.adapt*.1*(c.brk/(c.brk+2));if(n<1.12&&this.chance(p))return this.go([this.pick(["T","TF","TB"])]),this.wait=l.idle*.5,this.p.step(t,a);if(this.chance(l.step*.5)){let m=this.b.strike.filter(g=>/^s/.test(g.id));return this.p.dn=this.chance(.5),this.go([this.pick(m).id]),this.p.step(t,a)}if(this.chance(.1)){let m=this.b.strike.filter(g=>/^w/.test(g.id));return this.go([this.pick(m).id]),this.p.step(t,a)}let v=this.pickStrike(n,e,i);if(v)return this.go(v),this.wait=this.r()*l.idle,this.p.step(t,a)}if(this.holdT--<=0){let p=this.r();this.hold=p<.24+.44*l.guard?o:p<.72?0:p<.8?$.D|o:p<.9?r:0,this.holdT=8+this.r()*22,this.chance(.07)&&this.level>0&&(this.tapN=0,this.go([this.chance(.6)?"~b3":"~u1","~w3","~b10"]))}return this.hold}if(this.chance(f*.55)){let p=this.b.strike.filter(m=>(/^r/.test(m.id)?m.reach+.7:m.reach)>n&&m.reach>1.3&&!/^[ws]/.test(m.id)),v=this.pick(p,m=>(m.ob<-13?.4:1)*(m.id===this.last?.4:1));if(v)return this.go(this.string(v.id)),this.wait=this.r()*l.idle,this.p.step(t,a)}if(this.holdT--<=0){let p=this.r(),v=this.plan==="range"?.36:this.plan==="patient"?.5:.82;if(p<v){if(this.hold=r,this.level>0&&n>2.2&&this.chance(.4))return this.go(["~f2","~w2","~f12"]),this.p.step(t,a)}else if(p<v+.12)this.hold=0;else{if(p<v+.2&&this.level>0)return this.go([this.chance(.5)?"~u2":"~D8","~w6"]),this.p.step(t,a);this.hold=o}this.holdT=10+this.r()*26,sv(e.x)>4.6&&this.hold===o&&(this.hold=r)}return this.hold}okizeme(t,e,i,n,r,o,a){let l=this.lv;if(i.act===k.DOWN&&i.wsh<=0&&i.t>8&&n<1.3&&this.chance(.012+.03*this.level)){let c=this.b.lows.filter(d=>d.reach>n&&!/^r/.test(d.id)),u=this.pick(c);if(u)return this.go([u.id]),this.p.step(t,a)}let h=this.plan==="press"?1.15:1.7;if(this.holdT--<=0&&(this.hold=n>h+.2?r:n<h-.25||this.chance(.4)?o:0,this.holdT=6+this.r()*10),i.act===k.GETUP&&i.t>14&&n<1.5&&this.chance(l.act*.8)){let c=this.pickStrike(n,e,i);if(c)return this.go(c),this.p.step(t,a)}return i.act===k.GETUP&&(i.gk===Ie.KICKM||i.gk===Ie.KICKL)&&this.chance(l.guard)?i.gk===Ie.KICKL&&this.level>1?$.D|o:o:this.hold}};var gr={kalpe:[{from:"wall fH",route:["fH","fH","fL"],dmg:54},{from:"counter rH",route:["rH","fH","rL"],dmg:53},{from:"wall bH",route:["bH","fH","fL"],dmg:51},{from:"wall rF",route:["rF","fH","fL"],dmg:49},{from:"counter H",route:["H","rH","fL"],dmg:46},{from:"counter dH",route:["dH","F","FH","fL"],dmg:39},{from:"counter wH",route:["wH","F","FH","fL"],dmg:38},{from:"dH",route:["dH","F","FH","fL"],dmg:36},{from:"wH",route:["wH","F","FH","fL"],dmg:35},{from:"counter L",route:["L","LH","fL"],dmg:33},{from:"counter fH",route:["fH","rL"],dmg:33},{from:"counter bL",route:["bL","fF","fF2"],dmg:33},{from:"H",route:["H","H2"],dmg:31},{from:"counter bH",route:["bH","fL"],dmg:30},{from:"rH",route:["rH","fL"],dmg:30},{from:"fH",route:["fH","rL"],dmg:29},{from:"counter rF",route:["rF","rL"],dmg:27},{from:"counter rL",route:["rL","fL"],dmg:25},{from:"sH",route:["sH","fL"],dmg:25},{from:"counter fF",route:["fF","fF2"],dmg:24},{from:"rF",route:["rF","rL"],dmg:24},{from:"fF",route:["fF","fF2"],dmg:22},{from:"rL",route:["rL","fL"],dmg:22},{from:"fL",route:["fL","fL"],dmg:21},{from:"counter F",route:["F","FH"],dmg:20},{from:"F",route:["F","FH"],dmg:19}],shade:[{from:"counter bH",route:["bH","dH","fF","fFH","rL"],dmg:55},{from:"counter fH",route:["fH","fH","rL"],dmg:49},{from:"wall sH",route:["sH","fH","rL"],dmg:49},{from:"bH",route:["bH","F","F2","F3","rL"],dmg:46},{from:"wall rF",route:["rF","fH","rL"],dmg:46},{from:"wall F3",route:["F","F2","F3","bH","rL"],dmg:44},{from:"counter L",route:["L","LH","F","F2","F3","rL"],dmg:43},{from:"counter H",route:["H","fH","rL"],dmg:42},{from:"counter bL",route:["bL","H","H2"],dmg:41},{from:"counter wH",route:["wH","F","F2","F3","rL"],dmg:40},{from:"wH",route:["wH","F","F2","F3","rL"],dmg:37},{from:"counter dH",route:["dH","dF","rL"],dmg:34},{from:"counter F",route:["F","F2","F3","rL"],dmg:31},{from:"dH",route:["dH","dF","rL"],dmg:31},{from:"F",route:["F","F2","F3","rL"],dmg:30},{from:"F2",route:["F","F2","F3","rL"],dmg:30},{from:"F3",route:["F","F2","F3","rL"],dmg:30},{from:"H",route:["H","H2"],dmg:29},{from:"counter sH",route:["sH","rL"],dmg:29},{from:"fH",route:["fH","rL"],dmg:27},{from:"counter rF",route:["rF","rL"],dmg:25},{from:"sH",route:["sH","rL"],dmg:25},{from:"counter fF",route:["fF","fF2"],dmg:23},{from:"L",route:["L","LL","rL"],dmg:22},{from:"LL",route:["L","LL","rL"],dmg:22},{from:"rF",route:["rF","rL"],dmg:22},{from:"fF",route:["fF","fF2"],dmg:21}]};var yl=s=>s[Math.random()*s.length|0],k0=class{constructor(t,e){this.app=t,this.o={rounds:3,time:60,alts:[0,0],lv:1,...e},this.ch=e.ids.map(i=>Be[i]),this.view=t.view,this.hud=t.hud,this.acc=0,this.stats=[0,1].map(()=>({best:0,dmg:0,hits:0,pun:0,thr:0,ctr:0,brk:0,perfect:0})),this.paused=!1,this.over=!1,this.me=e.me??0}async load(t){let{o:e}=this;await this.view.load(this.ch,e.alts,e.stage,t);for(let i of e.ids)this.app.snd.voice(i)}env(){let{o:t}=this,e=qi[t.stage];return{ch:this.ch,stage:{half:e.half,depth:e.depth,half2:e.half2},rounds:t.rounds,time:t.time,intro:t.intro===!1||t.mode==="train"?0:1,introLen:230,train:t.train,net:t.mode==="online"}}begin(){let{o:t,app:e}=this;this.sim=new v0(this.env()),this.view.attach(this.sim),this.bots=[null,null],(t.mode==="bots"||t.mode==="arcade")&&(this.bots[1]=new As(this.ch[1],this.ch[0],t.lv,gr,Math.random()*1e6|0)),t.mode==="show"&&(this.bots=[0,1].map(i=>new As(this.ch[i],this.ch[1-i],t.lv,gr,Math.random()*1e6|0))),this.hud.build(this.ch,t.rounds,{pause:t.mode==="show"?null:()=>e.pause()}),this.hud.show(t.mode!=="show"),this.bots[1]&&t.mode!=="show"&&this.hud.tag(1,ao[t.lv]),t.mode==="two"&&(this.hud.tag(0,"1"),this.hud.tag(1,"2")),t.names&&t.names.forEach((i,n)=>this.hud.tag(n,i)),this.view.on=i=>this.event(i),this.acc=0,this.over=!1,this.paused=!1,this.stats=[0,1].map(()=>({best:0,dmg:0,hits:0,pun:0,thr:0,ctr:0,brk:0,perfect:0})),e.snd.music(qi[t.stage].music,0),e.snd.amb(qi[t.stage].amb??null),this.lines(),this.drill?.start?.(this)}lines(){let{o:t}=this;if(this.say_=null,t.mode==="train"||t.intro===!1)return;let e=yl(En[t.ids[0]].says),i=yl(En[t.ids[1]].says);e===i&&(i=En[t.ids[1]].says.find(n=>n!==e)??i),this.say_=[e,i]}inputs(){let{app:t,sim:e,o:i}=this,n=t.input,r=e.S,o=[0,0];for(let a=0;a<2;a++)o[a]=this.bots[a]?this.bots[a].think(r,a):i.mode==="two"?n.get(a):a===this.me?n.get(0):0;return this.drill&&this.drill.input?.(this,o),o}frame(t){if(!this.sim)return;let e=t*.06;Math.abs(e-1)<.16?e=1:Math.abs(e-.5)<.06?e=.5:Math.abs(e-2)<.15&&(e=2),e=Math.min(e,5);let{sim:i,app:n}=this;if(this.paused){this.view.camera(0,i.S);return}if(this.net)e=this.net.advance(e,this);else for(this.acc+=e;this.acc>=.999;){this.acc-=1;let a=this.inputs();i.step(a[0],a[1]),this.drill?.step?.(this)}let r=i.S;if(n.snd.cx=this.view.cam.mx,this.view.update(e,this.net?0:Math.max(0,this.acc)),this.o.mode!=="show"&&this.hud.update(r,e,i),r.ph===zt.INTRO&&this.say_){let a=(i.env.introLen||230)/2,l=r.pt<a?0:1,h=r.pt-l*a,u=h>24&&h<a-8?l:-1;u!==this.subK&&(this.subK=u,this.hud.sub(u<0?"":this.ch[u].name,u<0?"":this.say_[u]),u>=0&&n.snd.say(this.o.ids[u],u?"a2":"a0",{v:.6,force:1}))}else this.subK>=0&&(this.subK=-1,this.hud.sub());r.ph===zt.MATCH&&!this.over&&(this.over=!0,n.finished(this));let o=n.touch;if(o.live){let a=r.p[this.me];o.state(a.cd/(this.ch[this.me].cdMax||720),a.fury&&!a.fin&&a.hp>0?1:0)}}event(t){let{hud:e,app:i,sim:n,stats:r,o}=this,a=n.S;if(this.drill?.event?.(t,this),o.mode==="show")return;let l=h=>r[h];switch(t.k){case"round":e.quiet(),i.snd.lastRound(t.last?1:0),this.r0=0;break;case"ready":if(o.mode==="train")break;e.say(t.last?"Last Round":`Round ${["One","Two","Three","Four","Five","Six","Seven"][t.n-1]??t.n}`,"",1.25),i.snd.p("gong",{v:.75});break;case"fight":if(o.mode==="train")break;e.say("Fight","",.8,!0),i.snd.p("fightgo",{v:.85});break;case"tick":t.n<=10&&i.snd.p("tick",{v:.35+.04*(10-t.n),wet:0});break;case"hit":{let h=l(t.who);h.hits++,h.dmg+=t.dmg;let c=a.p[t.d].cdmg;c>h.best&&(h.best=c),t.ctr?(h.ctr++,e.word(t.who,"Counter","#ff9a4e")):t.pun&&(h.pun++,e.word(t.who,"Punish","#f1d49a")),t.ground&&e.word(t.who,"Ground hit");break}case"splat":e.word(1-t.who,"Wall","#d9d2c4");break;case"grab":l(t.who).thr++,t.ch&&e.word(t.who,"Caught","#ff9a4e");break;case"break":l(t.who).brk++,e.word(t.who,"Escape","#cfe0ea");break;case"getup":t.g===5&&e.word(t.who,"Quick rise","#cfe0ea");break;case"fury":e.word(t.who,"Fury","#ff7a3c");break;case"nocd":t.who===this.me&&i.snd.p("ui_no",{v:.4});break;case"ko":{let h=t.who;if(h===2)e.say("Double KO","",2,!0);else{let c=a.p[h].hp<=this.ch[h].hp*.08;t.perfect&&l(h).perfect++,e.say("KO",t.perfect?"Untouched":c?"By a breath":"",2.1,!0)}i.snd.say(o.ids[h===2?0:1-h],"ko",{v:1,force:1}),this.app.set.vib&&this.me===1-h&&navigator.vibrate?.(60);break}case"timeup":e.say("Time",t.who===2?"Even":"",2,!0),i.snd.p("gong",{v:.8});break;case"win":i.snd.say(o.ids[t.who],"win",{v:.9,force:1,at:.25}),t.match||e.sub(this.ch[t.who].name,yl(En[o.ids[t.who]].wins)),this.subW=1;break;case"finstart":i.snd.say(o.ids[t.who],"b0",{v:.9,force:1});break;case"cine":{i.snd.say(o.ids[t.who],"fin",{v:1,force:1,at:.15});let h=this.ch[t.who].moves[this.ch[t.who].ix.FIN];e.sub("",`<b>${h.nm}</b>`),this.fn=1;break}case"cineend":e.sub(),this.fn=0;break}t.k==="round"&&this.subW&&(this.subW=0,e.sub())}pause(t){this.paused=t}end(){this.view.on=null,this.hud.show(!1),this.hud.quiet(),this.app.snd.amb(null),this.net?.close?.()}};var hv=[[$.F,"fast"],[$.H,"heavy"],[$.W,"low"],[$.G,"grab"],[$.S,"skill"],[$.X,"finisher"]],hd=s=>s&$.U?"stepin":s&$.V?"stepout":s&$.D?"down":s&$.L?"left":s&$.R?"right":"",U0=[["stand","Stands"],["crouch","Crouches"],["guard","Guards all"],["first","Guards after the first hit"],["jab","Strikes back"],["step","Sidesteps"],["copy","Copies you"],["bot","Fights"]],_l=class{constructor(t,e){this.F=t,this.G=e,this.mode="stand",this.rec=[],this.play=-1,this.p=new pr(t),this.n=0,this.t=0}think(t,e){let i=t.p[1],n=t.p[0];this.n++;let r=i.side>0?$.L:$.R,o=i.act<=k.RISE;if(i.act===k.DOWN&&i.stun<=0&&i.t>24)return r;switch(this.mode){case"crouch":return $.D;case"guard":return n.act===k.ATK&&this.G.moves[n.mv].hits.some(l=>l.lv===2&&l.i+l.a>=n.t)?$.D|r:r;case"first":if((n.act===k.ATK||i.act===k.HURT)&&(this.g=34),i.act===k.HURT||i.act<=k.RISE&&this.hitOnce){this.hitOnce=1;let a=n.act===k.ATK&&this.G.moves[n.mv].hits.some(l=>l.lv===2&&l.i+l.a>=n.t);if(--this.g>0)return a?$.D|r:r;this.hitOnce=0}return 0;case"jab":return this.p.busy?this.p.step(t,1):o&&i.t>26&&Math.abs(n.x-i.x)<1.7?(this.p.set([["F","fF","H"][(this.n>>6)%3]]),this.p.step(t,1)):((i.act===k.BLOCK||i.act===k.CBLOCK)&&(this.jb=1),this.jb&&o?(this.jb=0,$.F):r);case"slow":return this.p.busy?this.p.step(t,1):o&&i.t>44&&Math.abs(n.x-i.x)<1.9&&n.act<=k.RISE?(this.p.set([this.slow??"H"]),this.p.step(t,1)):0;case"low":return this.p.busy?this.p.step(t,1):o&&i.t>50&&Math.abs(n.x-i.x)<2?(this.p.set(["L"]),this.p.step(t,1)):0;case"grab":return this.p.busy?this.p.step(t,1):o&&i.t>50&&Math.abs(n.x-i.x)<1.2?(this.p.set(["T"]),this.p.step(t,1)):o&&Math.abs(n.x-i.x)>1?i.side>0?$.R:$.L:0;case"step":return o&&i.t>40&&this.n%2?$.U:0;case"copy":{let a=(e&$.L?$.R:0)|(e&$.R?$.L:0)|e&~($.L|$.R);return this.rec.push(a),this.rec.length>90?this.rec.shift():0}case"bot":return(this.bot??=new As(this.F,this.G,this.lv??1,gr,5)).think(t,1);default:return 0}}},vr=class{constructor(t,e,i){this.app=t,this.m=e,this.F=e.ch[0],this.partner=new _l(e.ch[1],e.ch[0]),this.o=i,this.log=[],this.adv=null,this.show={keys:!0,frames:!0},this.k=0,this.last=0}start(t){t.view.low=this.o.lesson!==void 0||this.o.first?1:0;let e=t.hud.root;this.fd=Rt("div","fd"),this.kl=Rt("div","keysl"),this.box=Rt("div","lesson"),this.box.style.display="none",e.append(this.fd,this.kl,this.box),this.frames(),this.o.lesson!==void 0?this.lesson(this.o.lesson):this.o.first&&this.firstLesson()}input(t,e){let i=e[0],n=i;n!==this.last?(this.last=n,this.log.unshift([n,0]),this.log.length>9&&this.log.pop(),this.dirty=1):this.log[0]&&this.log[0][1]++,t.sim.S.ph===zt.FIGHT&&(e[1]=this.partner.think(t.sim.S,i))}step(t){this.measure(t),this.check(t)}measure(t){let e=t.sim.S;if(e.freeze>0)return;let i=e.p[0],n=e.p[1],r=i.act===k.ATK,o=n.act===k.BLOCK||n.act===k.CBLOCK||n.act===k.HURT;this.wait&&!r&&!o&&(this.fa!==void 0&&this.oa!==void 0&&(this.adv=this.oa-this.fa,this.dirty=2),this.wait=0),o&&r&&(this.wait=1,this.fa=this.oa=void 0),this.wait&&(!r&&this.fa===void 0&&(this.fa=e.f),!o&&this.oa===void 0&&(this.oa=e.f),(n.act===k.AIR||n.act===k.DOWN)&&(this.wait=0,this.adv="down",this.dirty=2))}frames(){let t=this.mv,e=["High","Mid","Low"],i=this.adv,n=t?.hits[0];this.fd.style.display=this.show.frames?"":"none",this.fd.innerHTML=t?`<span>${t.nm??""}</span><span>${t.thr?"Throw":n?e[n.lv]:""}</span><span>Starts<b>${t.i0}</b></span><span>Damage<b>${this.dmg??(n?n.d:"")}</b></span><span>You<b class="${i===null?"":i==="down"||i>=0?"pos":"neg"}">${i===null?"\u2026":i==="down"?"floor them":lo(i)}</b></span>`:"<span>Strike, and the numbers show here</span>"}keys(){this.kl.style.display=this.show.keys?"":"none",this.kl.innerHTML=this.log.filter(t=>t[0]).slice(0,8).map(([t,e])=>`<div><em>${Math.min(99,e+1)}</em>${hd(t)?Ze(hd(t)):""}${hv.filter(i=>t&i[0]).map(i=>Ze(i[1]==="skill"?this.F.id:i[1])).join("")}</div>`).join("")}paint(){this.dirty&&(this.dirty===2&&this.frames(),this.keys(),this.dirty=0)}event(t,e){t.k==="start"&&t.who===0&&(this.mv=this.F.moves[t.m],this.adv=null,this.dmg=null,this.dirty=2,this.task?.start&&this.task.start(t,e)),t.k==="hit"&&t.who===0&&(this.dmg=e.sim.S.p[1].cdmg,this.dirty=2,this.combo(t,e)),this.task?.on?.(t,e)&&this.done(),t.k==="round"&&(this.partner.rec.length=0)}check(t){this.paint(),this.task?.when?.(t)&&this.done(),this.next>0&&--this.next===0&&this.after(),this.back>0&&--this.back===0&&this.place()}static lessons(t){return ud(t)}lesson(t){this.m.view.low=1;let e=ud(this.F);this.li=t;let i=this.L=e[t];this.k=0,this.times=0,this.partner.mode=i.dummy,this.partner.slow=i.slow,this.place(),this.draw()}place(){let t=this.m.sim.S,e=this.L?.wall,[i,n]=t.p,r=e?this.m.sim.half-1.7:-1.1;if(i.act===k.ATK){this.back=20;return}i.x=r,n.x=e?this.m.sim.half-.5:1,i.z=n.z=0;for(let o of t.p)o.hp=this.m.sim.ch(o).hp,this.m.sim.set(o,k.IDLE),o.y=0,o.vx=o.vy=o.vz=o.pvx=o.pvz=0,o.cd=0,o.net=0,o.cmb=0,o.cdmg=0,o.inv=0;i.side=1,n.side=-1,i.fx=1,n.fx=-1,i.fz=n.fz=0}draw(){let t=this.L,{F:e}=this;this.box.style.display="",this.box.innerHTML=`<h3>${this.li+1}. ${t.nm}</h3><p>${t.tip}</p><div class="rr"><div class="route">${t.route.map((i,n)=>`<span class="cmd ${n<this.k?"ok":n===this.k?"now":""}">${uv(e,i,t.route[n-1])}</span>`).join("")}</div><div class="dots">${[0,1,2].map(i=>`<i class="${i<this.times?"on":""}"></i>`).join("")}</div></div>`}combo(t,e){let i=this.L;if(!i||this.next>0)return;let n=this.F.moves[t.m].id,r=t.n,o=this.k;if(r<=1||this.k===0?this.k=n===i.route[0]&&(!i.ctr||t.ctr)?1:0:n===i.route[this.k]?this.k++:n!==i.route[this.k-1]&&(this.k=n===i.route[0]?1:0),this.k>=i.route.length){this.times++,this.draw(),this.box.classList.add("good"),this.app.snd.p("ui_ok",{v:1}),this.next=70;return}o!==this.k&&this.draw()}after(){if(this.box.classList.remove("good"),this.task){this.ti++,this.stepTo();return}if(this.times>=3){this.app.save.lessons??={};let t=this.F.id;this.app.save.lessons[t]=[...new Set([...this.app.save.lessons[t]??[],this.li])],this.app.keep(),this.li<4?this.lesson(this.li+1):(this.box.innerHTML=`<h3>All five</h3><p>That is ${this.F.name}\u2019s hand. Now use it on somebody who moves.</p>`,this.L=null)}else this.k=0,this.place(),this.draw()}firstLesson(){let t=()=>{let a=this.app.input.last,l=this.app.input.keys[0];return a==="touch"?h=>"":a==="pad"?()=>"":h=>l[h]?` <small>${I0(l[h])}</small>`:""},e=a=>`<span class="cmd now">${Ze(a==="skill"?this.F.id:a)}${t()({right:"right",left:"left",down:"crouch",stepin:"in",stepout:"out"}[a]??a)}</span>`,i=this.F,n=this.partner,r=a=>l=>l.k==="hit"&&l.who===0&&a(l,i.moves[l.m]),o=0;this.tasks=[{h:"Walk",p:"Go to them, then come back.",keys:()=>e("right")+e("left"),mode:"stand",init:()=>{o=0},when:a=>{let l=a.sim.S.p[0];return l.act===k.WALKF&&(o|=1),l.act===k.WALKB&&(o|=2),o===3}},{h:"Fast",p:"Press Fast three times. It becomes a combo.",keys:()=>e("fast")+e("fast")+e("fast"),mode:"stand",on:r((a,l)=>/3$/.test(l.id)||a.n>=3)},{h:"Heavy, with a direction",p:"A direction changes the move. Try forward and Heavy.",keys:()=>e("right")+e("heavy"),mode:"stand",on:r((a,l)=>l.id==="fH")},{h:"Guard",p:"Hold back and let three blows die on your guard.",keys:()=>e("left"),mode:"jab",init:()=>{o=0},on:a=>a.k==="block"&&a.who===1&&++o>=3},{h:"Guard low",p:"Low blows go under. Crouch and hold back.",keys:()=>e("down")+e("left"),mode:"low",init:()=>{o=0},on:a=>a.k==="block"&&a.who===1&&a.lv===2&&++o>=2},{h:"Low",p:"They guard high now. Go underneath.",keys:()=>e("low"),mode:"high",on:r(a=>a.lv===2)},{h:"Sidestep",p:"Step around a slow blow, then hit them from the side.",keys:()=>e("stepin")+e("stepout"),mode:"slow",slow:"fH",init:()=>{o=0},when:a=>{let l=a.sim.S.p[0],h=a.sim.S.p[1];return(l.act===k.STEPU||l.act===k.STEPD)&&h.act===k.ATK&&(o=90),o>0&&o--,!1},on:a=>a.k==="hit"&&a.who===0&&o>0},{h:"Grab",p:"A guard cannot stop a throw. Get close.",keys:()=>e("grab"),mode:"guard",on:a=>a.k==="grab"&&a.who===0},{h:"Slip out",p:"When they grab you, press Grab at once.",keys:()=>e("grab"),mode:"grab",init:()=>{o=0},on:a=>a.k==="break"},{h:"Launch",p:"Crouch and Heavy sends them up. Hit them again before they land.",keys:()=>e("down")+e("heavy")+e("fast"),mode:"stand",on:r(a=>a.jug>=1)},{h:"Your skill",p:`Only ${i.name} has this one. It needs a moment to come back.`,keys:()=>e("skill"),mode:i.id==="kalpe"?"jab":"stand",when:a=>{let l=a.sim.S.p[0];return l.act===k.ATK&&i.moves[l.mv].sk&&l.t>24}},{h:"The finisher",p:"Close to defeat, Fury wakes. Once a fight it opens this.",keys:()=>e("finisher"),mode:"stand",fury:1,on:a=>a.k==="cineend"&&a.who===0}],this.ti=0,this.stepTo()}stepTo(){let t=this.task=this.tasks[this.ti],e=this.m.sim.env.train;if(!t){this.app.save.taught=1,this.app.keep(),this.box.innerHTML="<h3>That is everything</h3><p>The rest is timing. Come and fight.</p>",this.app.taught?.();return}e.fury=t.fury??0,t.fury||(this.m.sim.S.p[0].fury=0),this.partner.mode=t.mode==="high"?"highg":t.mode,this.partner.slow=t.slow,t.init?.(),this.place();let i=this.partner;if(t.mode==="high"){i.mode="x";let n=this.m.ch[1];i.think0??=i.think,i.think=r=>r.p[1].side>0?$.L:$.R}else i.think0&&(i.think=i.think0,i.think0=null);this.box.style.display="",this.box.innerHTML=`<h3>${t.h} <small>${this.ti+1} of ${this.tasks.length}</small></h3><p>${t.p}</p><div class="rr"><div class="route">${t.keys()}</div></div>`}done(){this.next>0||(this.box.classList.add("good"),this.app.snd.p("ui_ok",{v:1}),this.next=64)}},uv=(s,t,e)=>gl(s,t,e&&s.moves[s.ix[e]].next?.some(i=>i.id===t)).map(i=>i==="\xB7"?"<small>release</small>":Ze(i==="skill"?s.id:i)).join("");function ud(s){if(s.lessons_)return s.lessons_;let t=gr[s.id]??[],e=u=>s.ix[u]!==void 0,i=[],n=new Set,r=u=>{let d=u.route.join();n.has(d)||u.route.some(f=>!e(f))||(n.add(d),i.push(u))},o=u=>t.filter(u).sort((d,f)=>f.dmg-d.dmg);r({nm:"Three quick ones",tip:"The string everyone should know first. Press as each blow lands.",route:["F","F2","F3"],dummy:"stand"});let a=o(u=>!/ /.test(u.from)&&s.moves[s.ix[u.from]].hits[0]?.k===tt.LA&&u.route.length>=2);a[0]&&r({nm:"Up they go",tip:"Launch, then keep them off the floor.",route:a[0].route,dummy:"stand"});let l=o(u=>!/ /.test(u.from)&&s.moves[s.ix[u.from]].hits[0]?.k!==tt.LA&&u.route.length>=2&&!/^F/.test(u.from));for(let u of l.slice(0,1))r({nm:"Straight through",tip:"No launch needed. The first blow opens the second.",route:u.route,dummy:"stand"});let h=o(u=>/^counter/.test(u.from)&&u.route.length>=2);h[0]&&r({nm:"Beat them to it",tip:"Strike while they swing. A counter opens much more.",route:h[0].route,dummy:"slow",ctr:1});let c=o(u=>/^wall/.test(u.from)&&u.route.length>=2);c[0]&&r({nm:"Nowhere to go",tip:"Knock them into the wall, then stay on them.",route:c[0].route,dummy:"stand",wall:1});for(let u of[...a.slice(1),...l.slice(1),...h.slice(1)])i.length<5&&r({nm:"One more way in",tip:"Another door to the same room.",route:u.route,dummy:/^counter/.test(u.from)?"slow":"stand",ctr:/^counter/.test(u.from)?1:0});return s.lessons_=i.slice(0,5)}var bl=s=>s[Math.random()*s.length|0],Cs=(s,t,e,i="")=>{let n=Rt("div","top"),r=Rt("button","back nav",Ze("left"),{type:"button",onclick:()=>{s.snd.ui("back"),e()},"aria-label":"Back"});return n.append(r,Rt("h1","",t),Rt("div","sp")),i&&n.append(i),n},dv=s=>`${li.base}assets/s/${s}/card.webp${li.v}`;function fv(s){let t=Rt("div","scr shade home"),e=[["swords","Arcade","Eight fights. The King is last.",()=>s.pickFighter({mode:"arcade"})],["crown","Versus","You against a bot, four levels",()=>s.pickFighter({mode:"bots"})],["pad","Two Players","One screen, two of you",()=>s.pickFighter({mode:"two"})],["globe","Online","A friend, by room code",()=>s.go("online")],["dummy","Training","Moves, numbers, combo lessons",()=>s.pickFighter({mode:"train"})],["scroll","First Lesson","Five minutes from zero",()=>s.firstLesson()]];s.save.taught||e.unshift(e.pop()),t.append(Rt("img","logo","",{src:`${li.base}assets/ui/logo.webp${li.v}`,alt:"Parcombat"}));let i=Rt("nav");for(let[o,a,l,h]of e)i.append(Rt("button","mi nav",`${Ze(o)}<span>${a}</span><small>${l}</small>`,{type:"button",onclick:()=>{s.snd.ui("ok"),h()}}));t.append(i);let n=s.hallHero(),r=Rt("div","homef",`<div class="who"><b>${Be[n].name}</b><i>${Be[n].title}</i></div>`);return r.append(Ei(Ze("scroll")+"Moves",()=>s.go("moves",{id:n,back:"home"}),"sm"),Ei(Ze("gear")+"Settings",()=>s.go("settings",{back:"home"}),"sm")),t.append(r),s.hall([{id:n,x:0,act:k.IDLE}],{eye:[-.62,1.02,3.35],at:[-.62,.9,0],fov:30}),{root:t,first:".mi",music:"hall"}}function pv(s,t){let e=t.mode==="two",i=t.mode!=="arcade"&&t.mode!=="online",n=Rt("div","scr sel"),r=s.sel??={p:[s.save.hero??si[0],si[1]??si[0]]},o=0,a=[r.p[0],r.p[1]],l=[!1,!1];Be[a[0]]||(a[0]=si[0]);let h={arcade:"Choose your fighter",bots:"Choose your fighter",two:"Player one",train:"Choose your fighter",online:"Choose your fighter"}[t.mode];n.append(Cs(s,h,()=>E()));let c=n.querySelector("h1"),u=[Rt("div","who1 l"),Rt("div","who1 r")];n.append(...u,Rt("div","vsw",i?"vs":""));let d=Rt("div","grid"),f=si.map(w=>{let S=Rt("button","tile nav",`<img alt="" src="${li(w)}"><span>${Be[w].name}</span>`,{type:"button",data:{id:w}});return S.addEventListener("foc",()=>y(o,w)),S.addEventListener("click",()=>{if(s.ui.touchy&&a[o]!==w){s.focus.to(S),y(o,w);return}_(w)}),d.append(S),S}),p=Rt("button","tile nav",'<span style="top:0;display:grid;place-items:center;font-size:1.05rem;line-height:1.2">Any<br>one</span>',{type:"button",onclick:()=>_(bl(si))});d.append(p),n.append(d);let v=Ei("Choose",()=>_(a[o]),"sm");v.classList.remove("nav");let m=(w,S)=>{let x=Be[S],b=En[S];u[w].innerHTML=`<h2>${x.name}</h2><h3>${x.title}</h3><p>${b.one}</p><div class="st">${id.map((D,R)=>`<span>${D}</span><i style="--n:${b.stats[R]}"></i>`).join("")}</div>`,s.ui.touchy&&w===o&&u[w].append(v)},g=()=>f.forEach(w=>{w.classList.toggle("p1",(o>0||l[0])&&a[0]===w.dataset.id),w.classList.toggle("p2",l[1]&&a[1]===w.dataset.id)});function y(w,S){a[w]=S,m(w,S),s.show.set(w,Be[S],w&&S===a[0]?1:0,{x:i?w?.88:-.88:-.45,side:w?-1:1,act:k.INTRO,at:s.introAt(S)})}function _(w){if((a[o]!==w||!s.show.s[o])&&y(o,w),l[o]=!0,s.snd.ui("ok"),s.snd.voice(w)?.then?.(()=>s.snd.say(w,"b0",{v:.8,force:1})),s.show.play(o,k.WIN),o===0&&(s.save.hero=w,s.keep()),i&&o===0){o=1,c.textContent=e?"Player two":t.mode==="train"?"Choose a partner":"Choose your opponent",g(),u[1].style.display="";let S=a[1];S===w&&si.length>1&&(S=si.find(x=>x!==w)),s.focus.to(f[si.indexOf(S)]),y(1,S);return}g(),r.p=[...a],n.style.pointerEvents="none",setTimeout(()=>s.picked(t,[...a]),620)}function E(){if(o===1){o=0,l[0]=!1,s.show.set(1,null),u[1].style.display="none",c.textContent=h,g(),s.focus.to(f[si.indexOf(a[0])]);return}s.go(t.mode==="online"?"online":"home")}return s.show.shift=0,s.show.cam=i?{eye:[0,.98,5.2],at:[0,.72,0],fov:30}:{eye:[.35,1,4.1],at:[.35,.74,0],fov:30},s.show.set(1,null),u[1].style.display="none",i||(u[0].className="who1 r"),{root:n,first:f[Math.max(0,si.indexOf(a[0]))],back:E,music:"hall",after:()=>y(0,a[0])}}function mv(s,t){let e=Rt("div","scr dark stg"),i=l=>{s.snd.ui("ok"),s.save.stage=l,s.keep(),s.startFight({...t,stage:l==="any"?bl(Ms):l,lv:s.save.lv??1})},n=null;t.mode==="bots"&&(n=Rt("div","tabs"),ao.forEach((l,h)=>n.append(Rt("button","tab nav"+((s.save.lv??1)===h?" on":""),l,{type:"button",title:F0[h],onclick:()=>{s.snd.ui("move"),s.save.lv=h,s.keep(),[...n.children].forEach((c,u)=>c.classList.toggle("on",u===h)),o.textContent=F0[h]}})))),e.append(Cs(s,"Choose the place",()=>s.pickFighter(t),n??""));let r=Rt("div","cards");for(let l of Ms){let h=qi[l],c=Rt("button","card nav",`<img alt="" src="${dv(l)}"><div><b>${h.name}</b><small>${h.place}</small></div>`,{type:"button",data:{id:l}});c.onclick=()=>{if(s.ui.touchy&&s.focus.cur!==c){s.focus.to(c);return}i(l)},r.append(c)}e.append(r);let o=Rt("div","hint",t.mode==="bots"?F0[s.save.lv??1]:"");e.append(o);let a=Rt("div","row");return a.append(Ei("Fight here",()=>i(s.focus.cur?.dataset.id??s.lastCard??Ms[0])),Ei("Anywhere",()=>i("any"))),r.addEventListener("foc",l=>{s.lastCard=l.target.dataset.id,[...r.children].forEach(h=>h.classList.toggle("foc",h===l.target))}),e.append(a),{root:e,first:`.card[data-id="${qi[s.save.stage]?s.save.stage:Ms[0]}"]`,back:()=>s.pickFighter(t),music:"hall"}}function gv(s,t){let[e,i]=t.ids.map(o=>Be[o]),n=qi[t.stage],r=Rt("div","scr vs",`<div class="half l"><img alt="" src="${li(e.id,"b")}"><h2>${e.name}</h2><p>${e.title}</p></div><div class="half r"><img alt="" src="${li(i.id,"b")}"><h2>${i.name}</h2><p>${i.title}</p></div><div class="blade"></div><div class="place"><b>${n.name}</b>${n.place}</div><div class="prog"><i></i></div>`);return r.style.padding=0,{root:r,prog:o=>Ki(".prog",r).style.setProperty("--p",o.toFixed(3))}}function vv(s){let t=s.match,e=Rt("div","scr dark mid"),i=Rt("div","panel pm","<h2>Paused</h2>"),n=t.o.mode==="train",r=(o,a)=>i.append(Ei(o,()=>{s.snd.ui("ok"),a()},"sm"));return r("Go on",()=>s.resume()),n&&r("Training options",()=>s.go("trainopt")),r("Move list",()=>s.go("moves",{id:t.o.ids[t.me],back:"pause"})),t.o.mode==="two"&&r("Moves, player two",()=>s.go("moves",{id:t.o.ids[1],back:"pause"})),t.o.mode!=="online"&&r(n?"Start again":"Restart the fight",()=>s.restart()),r("Settings",()=>s.go("settings",{back:"pause"})),r(t.o.mode==="online"?"Leave the room":"Leave",()=>s.leave()),e.append(i),{root:e,back:()=>s.resume(),keep:!0}}function xv(s){let t=s.match,e=t.drill,i=Rt("div","scr dark set");i.append(Cs(s,"Training",()=>s.go("pause")));let n=Rt("div","body"),r=vr.lessons(e.F),o=s.save.lessons?.[e.F.id]??[];n.append(An("Your partner","",U0.map(l=>l[1]),Math.max(0,U0.findIndex(l=>l[0]===e.partner.mode)),l=>{e.partner.mode=U0[l][0],e.partner.rec.length=0}),An("How well they fight","When they fight back",ao,e.partner.lv??1,l=>{e.partner.lv=l,e.partner.bot=null}),An("Buttons you press","",["Hidden","Shown"],e.show.keys?1:0,l=>{e.show.keys=!!l,e.keys()}),An("Frame numbers","",["Hidden","Shown"],e.show.frames?1:0,l=>{e.show.frames=!!l,e.frames()}),An("Fury","Finisher ready at all times",["Off","On"],t.sim.env.train.fury?1:0,l=>{t.sim.env.train.fury=l}));let a=Rt("div","opt","<div>Combo lessons<small>Land each one three times</small></div><div></div>");return r.forEach((l,h)=>a.lastChild.append(Ei(`${h+1}${o.includes(h)?" \xB7":""}`,()=>{s.resume(),e.task=null,e.lesson(h)},"sm"))),n.append(a),i.append(n),{root:i,back:()=>s.go("pause"),keep:!0}}function yv(s,t){let e=t.sim.S.win,i=t.ch[e],n=t.o.ids[e],r=t.o.mode==="two"||e===t.me,o=Rt("div","scr shade res"),a=t.stats,l=bl(En[n].wins),h=t.sim.S,c=(f,p)=>`<tr><td>${f}</td><td><b>${a[0][p]}</b></td><td>${a[1][p]}</td></tr>`;o.append(Rt("div","q",`<h1>${t.o.mode==="two"||t.o.mode==="online"?i.name+" wins":r?"Victory":"Defeat"}</h1><blockquote>${l}</blockquote><table><tr><td></td><td>${t.ch[0].name}</td><td>${t.ch[1].name}</td></tr><tr><td>Rounds</td><td><b>${h.p[0].wins}</b></td><td>${h.p[1].wins}</td></tr>${c("Best combo","best")}${c("Damage","dmg")}${c("Punishes","pun")}${c("Counters","ctr")}${c("Throws","thr")}</table>`));let u=Rt("div","row");u.style.justifyContent="flex-start";let d=(f,p)=>u.append(Ei(f,()=>{s.snd.ui("ok"),p()}));return t.o.mode==="arcade"?r?d("On to the next",()=>s.arcadeWon()):(d("Try again",()=>s.arcadeRetry()),d("Give up",()=>s.leave())):t.o.mode==="online"?(d("Again",()=>t.net.again()),d("Leave",()=>s.leave())):(d("Again",()=>s.rematch()),d("Change fighters",()=>s.pickFighter({mode:t.o.mode})),d("Change place",()=>s.go("stage",{mode:t.o.mode,ids:t.o.ids})),d("Home",()=>s.leave())),o.append(u),{root:o,first:".btn",keep:!0,back:()=>{}}}function _v(s,t){let e=Rt("div","scr dark"),i=Rt("div","ml"),n=t.id,r=Rt("div","tabs"),o=Rt("div","body"),a=0,l=()=>s.go(t.back,t.args),h=co.map(([p],v)=>Rt("button","tab nav",p,{type:"button",onclick:()=>{s.snd.ui("page"),a=v,f()}}));r.append(...h);let c=Rt("div","tabs");if(t.back==="home"){let p=Rt("button","btn sm nav","<span>Next fighter</span>",{type:"button",onclick:()=>{s.snd.ui("page"),n=si[(si.indexOf(n)+1)%si.length],d(),f()}});c.append(p)}let u=Cs(s,"",l,c),d=()=>{u.querySelector("h1").innerHTML=`${Be[n].name} <small style="font:.5em 'Parcombat Text';color:var(--dim)">${Be[n].title}</small>`},f=()=>{let p=Be[n];h.forEach((v,m)=>v.classList.toggle("on",m===a)),o.innerHTML='<div class="mv hd"><span>Move</span><span>Press</span><span></span><span>Harm</span><span>Starts</span><span>Guarded</span><span>Lands</span></div>';for(let v of p.moves){if(!co[a][1](v.id))continue;let m=v.hits,g=v.thr?v.thr.hits.reduce((w,S)=>w+S[1],0):v.cine?v.cine.hits.reduce((w,S)=>w+S[1],0):m.reduce((w,S)=>w+S.d,0),y=m[0]?.lv,_=ad[v.id],E=N0(v);o.append(Rt("div","mv",`<span class="n">${v.nm}${E?`<small style="display:block;color:var(--dim);font-size:.78em">${E}</small>`:""}</span><span class="cmd">${od(p,v.id).map(w=>w==="\xB7"?"<small>release</small>":Ze(w==="skill"?n:w)).join("")}${_?`<small>${_}</small>`:""}</span><span class="lv${y}">${v.thr?"Throw":y===void 0?"":cd[y]}</span><span>${g||""}</span><span>${v.i0>90?"":v.i0}</span><span>${m.length&&!v.thr?lo(m.at(-1).ob):""}</span><span>${m.length&&!v.thr?N0(v).match(/^(Launches|Knocks|Crumples)( |$|s )/)&&!/counter/.test(N0(v).split(" \xB7 ")[0])?"floors":lo(m.at(-1).oh):""}</span>`))}a===5&&o.append(Rt("p","hint",En[n].how)),o.scrollTop=0};return d(),f(),i.append(u,r,o),e.append(i),{root:e,back:l,keep:!0,scroll:o,tabs:p=>{a=(a+p+co.length)%co.length,s.snd.ui("page"),f()}}}function An(s,t,e,i,n){let r=Rt("div","opt nav",`<div>${s}${t?`<small>${t}</small>`:""}</div><div class="cyc"><button type="button">${Ze("left")}</button><span></span><button type="button">${Ze("right")}</button></div>`),o=r.querySelector("span"),a=h=>{i=(i+h+e.length)%e.length,o.textContent=e[i],n(i)};o.textContent=e[i];let l=r.querySelectorAll("button");return l[0].onclick=h=>{h.stopPropagation(),a(-1)},l[1].onclick=h=>{h.stopPropagation(),a(1)},r.onclick=()=>a(1),r.step=a,r}function Rs(s,t,e){let i=Rt("div","opt nav",`<div>${s}</div><div class="sld"><i></i><b></b></div>`),n=i.lastChild,r=a=>{t=Math.max(0,Math.min(1,a)),n.style.setProperty("--v",t),e(t)};r(t);let o=a=>{let l=n.getBoundingClientRect();r((a.clientX-l.left)/l.width)};return n.onpointerdown=a=>{n.setPointerCapture(a.pointerId),o(a),n.onpointermove=o},n.onpointerup=()=>{n.onpointermove=null},i.step=a=>r(t+a*.1),i}function bv(s,t){let e=Rt("div","scr dark set"),i=s.set,n=()=>s.go(t.back);e.append(Cs(s,"Settings",n));let r=Rt("div","body"),o=s.snd.vol,a=h=>c=>{o[h]=c,i.vol={...o},s.snd.setVol(),s.keepSet()};r.append(Rs("Everything",o.master,a("master")),Rs("Music",o.music,a("music")),Rs("Blows and steps",o.sfx,a("sfx")),Rs("Voices",o.voice,a("voice")),An("Picture","Auto lowers itself to stay smooth",["Auto","Light","Middle","High","Best"],(i.tier??-1)+1,h=>{i.tier=h-1,s.keepSet(),s.setTier(h-1)}),An("Shake and flashes","",["Full","Calm"],i.calm?1:0,h=>{i.calm=h,s.keepSet(),s.applySet()}),An("Buzz on touch","On phones that can",["Off","On"],i.vib?1:0,h=>{i.vib=h,s.keepSet(),s.applySet()}),An("Frame rate","",["Hidden","Shown"],i.fps?1:0,h=>{i.fps=h,s.keepSet(),s.applySet()}));let l=Rt("div","opt",'<div>Buttons<small>Size and place on glass, keys on a keyboard</small></div><div class="row"></div>');return l.lastChild.append(Ei("Touch",()=>s.go("layout",t),"sm"),Ei("Keyboard",()=>s.go("keys",t),"sm")),r.append(l),document.documentElement.requestFullscreen&&r.append(An("Full screen","",["Off","On"],document.fullscreenElement?1:0,h=>h?document.documentElement.requestFullscreen().catch(()=>{}):document.exitFullscreen?.())),e.append(r),{root:e,back:n,keep:!0,first:".opt",side:h=>s.focus.cur?.step?.(h)}}function wv(s,t){let e=s.touch,i=Rt("div","scr");i.style.pointerEvents="none";let n=Rt("div","panel");n.style.cssText="position:absolute;left:50%;top:1rem;transform:translateX(-50%);width:26rem;pointer-events:auto";let r=()=>{e.edit=!1,e.root.classList.remove("edit"),e.onsel=null,e.show(!1),s.set.touch=e.save(),s.keepSet(),s.go("settings",t)};n.append(Rt("p","hint","Drag a button where your thumb falls. Two fingers change its size."));let o=e.L,a=Rs("This button",.5,h=>{if(e.sel&&o[e.sel]){let c=e.sel==="pad"?[18,38]:[6,18];e.L[e.sel].r=c[0]+(c[1]-c[0])*h,e.place()}});n.append(a,Rs("All sizes",(e.scale-.6)/.9,h=>{e.scale=.6+h*.9,e.place()}),Rs("How solid",(e.alpha-.25)/.75,h=>{e.alpha=.25+h*.75,e.place()}));let l=Rt("div","row");return l.append(Ei("As it was",()=>{e.reset()},"sm"),Ei("Done",r,"sm")),n.append(l),i.append(n),e.edit=!0,e.root.classList.add("edit","show"),e.fin=1,e.el.finisher.classList.add("ready"),e.place(),e.pickAt(...e.at("fast")),e.root.onpointerdown=h=>{h.pointerType!=="touch"&&e.edit&&(e.pickAt(h.clientX,h.clientY),e.root.onpointermove=c=>e.moveTo(c.clientX,c.clientY))},e.root.onpointerup=()=>{e.root.onpointermove=null},{root:i,back:r,keep:!0,side:h=>s.focus.cur?.step?.(h)}}function Sv(s,t){let e=Rt("div","scr dark set"),i=()=>{s.input.capture=null,s.go("settings",t)};e.append(Cs(s,"Keyboard",i));let n=Rt("div","body");n.style.width="min(52rem,100%)";let r={left:"Left",right:"Right",in:"Step in",crouch:"Crouch",out:"Step out",fast:"Fast",heavy:"Heavy",low:"Low",grab:"Grab",skill:"Skill",finisher:"Finisher"};for(let o of[0,1]){n.append(Rt("h3","",o?"Player two":"Player one, or you alone"));let a=Rt("div","keyt");for(let l of L0){let h=Rt("button","keyb nav",`<span>${r[l]}</span><b>${I0(s.input.keys[o][l])}</b>`,{type:"button"});h.onclick=()=>{h.classList.add("wait"),h.lastChild.textContent="press a key",s.input.capture=c=>{if(c!=="Escape"){for(let u of L0)s.input.keys[o][u]===c&&(s.input.keys[o][u]=s.input.keys[o][l]);s.input.keys[o][l]=c,s.set.keys=s.input.keys,s.keepSet()}s.go("keys",t)}},a.append(h)}n.append(a)}return n.append(Rt("p","hint","Tap Step in to go into the picture. Crouch twice also steps out. Player two can use , . / ; and ' on keyboards without numbers. Pads work as they are."),Ei("As it was",()=>{s.input.keys=ml.map(o=>({...o})),s.set.keys=null,s.keepSet(),s.go("keys",t)},"sm")),e.append(n),{root:e,back:i,keep:!0}}function Mv(s,t){let e=Rt("div","scr dark road");e.append(Cs(s,`Fight ${Math.min(8,t.at+1)} of 8`,()=>s.go("home")));let i=Rt("div","path"),n=t.foes.length,r=t.foes.map((a,l)=>{let h=l/(n-1);return[6+h*84,76-52*h+Math.sin(l*2.1)*9*(1-h)]});i.innerHTML=`<svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${r.map(a=>a.join(",")).join(" ")}" fill="none" stroke="#6d5429" stroke-width=".5" vector-effect="non-scaling-stroke" style="stroke-width:3px" stroke-dasharray="2 7"/><polyline points="${r.slice(0,t.at+1).map(a=>a.join(",")).join(" ")}" fill="none" stroke="#f1d49a" vector-effect="non-scaling-stroke" style="stroke-width:3px"/></svg>`,t.foes.forEach((a,l)=>i.append(Rt("div","stop"+(l<t.at?" won":l===t.at?" now":"")+(l===n-1?" king":""),`<img alt="" src="${li(a)}"><span>${l<=t.at||l===n-1?Be[a].name:""}</span>`,{style:`left:${r[l][0]}%;top:${r[l][1]}%`}))),e.append(i);let o=Rt("div","row");return o.append(Ei("Fight",()=>{s.snd.ui("ok"),s.arcadeFight()})),e.append(o),{root:e,first:".btn",back:()=>s.go("home"),music:"hall"}}var dd=(s,t)=>{try{return JSON.parse(localStorage.getItem("parcombat."+s))??t}catch{return t}},fd=(s,t)=>{try{localStorage.setItem("parcombat."+s,JSON.stringify(t))}catch{}},Sl=s=>new Promise(t=>setTimeout(t,s)),Ml=class{constructor(t){this.v=t,Xi.v=t,Si.v=t,li.v=t,es.v=t,this.snd=es,this.save=dd("save",{}),this.set=dd("set",{vib:1}),this.set.vol&&Object.assign(es.vol,this.set.vol);let e=Ki("#gl");this.canvas=e;let i=new URLSearchParams(location.search);this.q=i;let n=i.has("tier")?+i.get("tier"):this.set.tier??-1;this.g=new h0(e,{tier:n<0?void 0:n,auto:n<0,keep:i.has("keep")}),this.view=new M0(this.g,(o,a)=>es.fight(o,a)),this.show=new T0(this.g),this.show.light(),this.input=new R0,this.set.keys&&(this.input.keys=this.set.keys),this.touch=new C0(this.input,Ki("#touch"),Ze,this.set.touch),this.hud=new D0(Ki("#hud")),this.ui={root:Ki("#ui"),touchy:matchMedia("(pointer: coarse)").matches},this.focus=new P0(o=>es.ui(o)),this.input.nav=(o,a,l)=>this.word(o,a,l),this.applySet(),this.where="",this.mode="hall",this.t0=0,addEventListener("resize",()=>this.resize()),addEventListener("orientationchange",()=>setTimeout(()=>this.resize(),200)),this.resize();let r=()=>{es.wake()};for(let o of["pointerdown","touchend","keydown"])addEventListener(o,r,{passive:!0});addEventListener("pointerover",o=>{if(o.pointerType==="mouse"){let a=o.target.closest?.(".nav");a&&this.ui.root.contains(a)&&this.focus.to(a,!0)}}),this.ui.root.addEventListener("click",o=>{o.target.closest(".btn,.tile,.card,.back")}),document.addEventListener("visibilitychange",()=>{es.hush(document.hidden),document.hidden&&this.match&&!this.match.paused&&!this.match.over&&this.match.o.mode!=="online"&&this.match.o.mode!=="show"&&this.pause()}),addEventListener("contextmenu",o=>o.preventDefault()),e.addEventListener("webglcontextlost",o=>{o.preventDefault(),this.lost=!0}),e.addEventListener("webglcontextrestored",()=>location.reload()),requestAnimationFrame(o=>this.loop(o))}resize(){let t=innerWidth,e=innerHeight;this.g.size(t,e,Math.min(devicePixelRatio||1,3)),this.touch.place();let i=document.documentElement.style,n=getComputedStyle(document.documentElement),r=Ki("#safe");if(r){let o=getComputedStyle(r);i.setProperty("--sl",o.paddingLeft),i.setProperty("--sr",o.paddingRight)}}setTier(t){this.g.auto=t<0,this.g.setTier(t<0?this.g.guess():t),this.resize()}applySet(){this.g.q.calm=!!this.set.calm,this.view.cam.calm=this.set.calm?.25:1,this.view.calm=!!this.set.calm,this.touch.vib=!!this.set.vib,Ki("#fps").style.display=this.set.fps?"":"none"}keep(){fd("save",this.save)}keepSet(){fd("set",this.set)}loop(t){if(requestAnimationFrame(r=>this.loop(r)),this.lost||this.hold)return;let e=t-this.t0;if(this.t0=t,e<=0)return;e>250&&(e=16.7),this.input.poll(),(this.g.w===0||this.g.w===void 0)&&this.resize();let i=this.match,n=performance.now();this.mode==="fight"&&i?.sim?(i.frame(e),this.view.render()):this.mode==="hall"?(this.show.update(Math.min(4,e*.06)),this.show.render()):this.mode==="scene"&&this.scene(e*.06),this.mode!=="wait"&&this.g.watch(e)&&this.resize(),this.g.w===0&&this.resize(),this.fr=(this.fr??0)+1,this.ft=(this.ft??0)+e,this.cpu=(this.cpu??0)*.95+(performance.now()-n)*.05,this.ft>500&&(this.set.fps&&(Ki("#fps").textContent=`${Math.round(this.fr*1e3/this.ft)} \xB7 ${nl[this.g.ti].n} ${Math.round(this.g.w)}\xD7${this.g.h}`),this.fr=this.ft=0)}adv(t,e){this.hold=!0;let i=this.match;for(let n=0;n<t;n++)e?.(i,n),this.mode==="fight"?i.frame(1e3/60):this.show.update(1);return this.mode==="fight"?this.view.render():this.show.render(),i?.sim?.S.ph}word(t,e,i){if(!t)return!1;let n=this.scr;return this.mode==="fight"&&this.match&&!n?t==="pause"||t==="back"&&e==="Escape"?(this.pause(),!0):!1:n?t==="pause"?(this.where==="pause"&&this.resume(),!0):t==="back"?(this.snd.ui("back"),n.back&&n.back(),!0):t==="ok"?this.focus.ok():t==="tab"?(n.tabs?.(i?.shiftKey?-1:1),!0):(t==="left"||t==="right")&&n.side&&this.focus.cur?.step?(n.side(t==="left"?-1:1),!0):n.scroll&&(t==="up"||t==="down")?(n.scroll.scrollBy({top:t==="up"?-90:90}),!0):n.tabs&&(t==="left"||t==="right")?(n.tabs(t==="left"?-1:1),!0):(this.focus.go(t),!0):!1}go(t,e={}){let i=wl[t](this,e);return this.where=t,this.ui.root.replaceChildren(i.root),this.scr=i,this.touch.show(!1),this.focus.set(i.root,i.first),i.after?.(),i.music&&(this.snd.music(i.music),this.snd.amb(null)),!i.keep&&this.match&&t!=="versus"&&this.drop(),this.canvas.focus?.(),i}close(){this.ui.root.replaceChildren(),this.scr=null,this.where=""}drop(){this.match&&(this.match.end(),this.match=null),this.view.dispose(),this.mode!=="hall"&&(this.mode="hall"),this.show.light()}async fade(t){let e=Ki("#fade");e.classList.add("on"),await Sl(290),await t(),e.classList.remove("on")}toast(t){let e=Rt("div","panel toast",t);document.body.append(e),setTimeout(()=>e.remove(),2600)}hallHero(){return Be[this.save.hero]?this.save.hero:si[0]}introAt(t){let e=Be[t];return Math.round((e.A.intro?.len??100)*.42)}hall(t,e){this.mode=this.match?this.mode:"hall",this.show.cam=e;for(let i=0;i<2;i++)this.show.set(i,t[i]?Be[t[i].id]:null,0,{x:t[i]?.x??0,side:t[i]?.side??1,act:t[i]?.act??k.IDLE})}pickFighter(t){this.go("select",t)}picked(t,e){if(t.mode==="arcade")return this.arcadeNew(e[0]);if(t.mode==="online")return t.done(e[0]);this.go("stage",{...t,ids:e})}async startFight(t){if(this.busy)return;this.busy=!0;let e=[0,t.ids[0]===t.ids[1]?1:0],i=this.go("versus",t);this.snd.music("hall"),this.snd.p("counter",{v:.4,at:.35});for(let a=0;a<2;a++)this.show.set(a,null);this.match&&(this.match.end(),this.match=null),this.view.dispose(),await Sl(60),this.mode="wait";for(let a of Ru()){let l=a.replace(/\d+$/,"");t.ids.includes(l)||Au(l)}let n=new k0(this,{alts:e,...t,train:t.mode==="train"?{hp:1,cd:1,fury:0}:null});t.mode==="train"&&(n.drill=new vr(this,n,t));let r=performance.now();try{await n.load(a=>i.prog(a))}catch(a){console.error(a),this.busy=!1,this.toast("That did not load. Check the connection and try again."),this.go("home");return}i.prog(1),t.net&&await t.net.ready(n);let o=(this.q.has("fast")?0:2100)-(performance.now()-r);return o>0&&await Sl(o),await this.fade(async()=>{this.match=n,this.close(),this.mode="fight",this.input.two=t.mode==="two",n.begin(),this.touchOn(),this.focus.set(null)}),this.busy=!1,n}touchOn(){let t=this.match;this.view.thumbs=this.ui.touchy,this.touch.hero(t.o.ids[t.me],Ze),this.touch.show(this.ui.touchy&&t.o.mode!=="show"&&!t.paused),this.touch.place()}pause(){let t=this.match;!t||t.over||t.o.mode==="show"||this.scr||(t.o.mode!=="online"&&t.pause(!0),this.snd.ui("page"),this.go("pause"))}resume(){this.close(),this.match.pause(!1),this.touchOn(),this.match.acc=0}restart(){this.close(),this.match.begin(),this.touchOn()}rematch(){this.fade(async()=>{this.close(),this.match.begin(),this.touchOn()})}leave(){this.fade(async()=>{this.input.two=!1,this.go("home")})}finished(t){this.touch.show(!1),this.hud.show(!1),this.save.wins??={};let e=t.sim.S.win;(t.o.mode==="bots"||t.o.mode==="online")&&e===t.me&&(this.save.wins[t.o.ids[t.me]]=(this.save.wins[t.o.ids[t.me]]??0)+1),this.keep(),this.go("results",t)}arcadeNew(t){let e=nd.filter(r=>r!==t&&Be[r]),i=e.sort(()=>Math.random()-.5).slice(0,7);for(i.push(Be.henry?"henry":i[0]??si[1]);i.length<8;)i.unshift(e[Math.random()*e.length|0]);let n=[...Ms].sort(()=>Math.random()-.5);this.run={id:t,foes:i,at:0,st:i.map((r,o)=>r==="henry"&&qi.falls?"falls":n[o%n.length])},this.go("road",this.run)}arcadeFight(){let t=this.run,e=Math.min(3,[0,0,1,1,1,2,2,2][t.at]+(this.save.hard??0));this.startFight({mode:"arcade",ids:[t.id,t.foes[t.at]],stage:t.st[t.at],lv:e})}arcadeWon(){let t=this.run;t.at++,t.at>=t.foes.length?(this.save.done={...this.save.done??{},[t.id]:1},this.keep(),this.ending(t.id)):this.fade(async()=>this.go("road",t))}arcadeRetry(){this.rematch()}ending(t){this.go("ending",{id:t})}firstLesson(){let t=this.hallHero(),e=t==="shade"?"kalpe":"shade";this.startFight({mode:"train",first:1,ids:[t,e],stage:"keep"})}taught(){setTimeout(()=>{this.match?.o.first&&this.leave()},3200)}};async function Tv(){let s=document.documentElement.dataset.v??"",t=Ki("#boot");try{await Promise.all([document.fonts.load("20px Parcombat"),document.fonts.load('16px "Parcombat Text"')])}catch{}(window.app=new Ml(s?"?"+s:"")).go("home"),t.classList.add("off"),setTimeout(()=>t.remove(),700),window.ready=1}Tv();export{Ml as App};
