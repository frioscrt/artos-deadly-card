// Cảnh quanh vũ khí: sân thượng ướt mưa giữa Halcyon ban đêm; B = 1 là mặt trăng máu. Trời, trăng (mở mắt được), hai lớp phố xa, sân, mưa.
// Mặt trăng, mống mắt và cách pha hai mặt lấy từ trang Thế giới Artos 3D.
import * as T from 'three';
import { V, PI, TAU, ngau, bam, gop, dat, hop, noi, vanh, vl, VAN, luoi } from './khuon.js';

const NHIEU = 'float fb(vec2 p){return texture2D(uN,p).r*.6+texture2D(uN,p*2.7+.3).g*.4;}';
/** một dải phố nối vòng: R cửa sổ, G đèn neon, B độ sáng thân nhà, A hình khối */
function vePho(hat, lop) {
  const W = 2048, H = 512, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), r = ngau(hat); x.clearRect(0, 0, W, H);
  const nha = (px, w, h, sau) => { for (const ox of [0, -W]) { const X = Math.round(px + ox), Y = Math.round(H - h); w = Math.round(w); if (X > W || X + w < 0) continue; const s = ngau(px * 7 + 3 | 0), b = 26 + sau * 50 + s() * 26; x.fillStyle = `rgb(0,0,${b | 0})`; x.fillRect(X, Y, w, h); const k = Math.round(w * (.22 + s() * .3)); x.fillStyle = `rgb(0,0,${b * .55 | 0})`; x.fillRect(X + w - k, Y, k, h);
      if (s() < .5) { x.fillStyle = `rgb(0,0,${b * .8 | 0})`; x.fillRect(X + w * .2 | 0, Y - 10 - s() * 22 | 0, w * .5 | 0, 34); } if (s() < .45) { x.fillStyle = 'rgb(0,0,40)'; x.fillRect(X + w * .4 | 0, Y - 48 - s() * 30 | 0, 2, 80); }
      const cw = 2 + (s() * 2 | 0), ch = 2 + (s() * 1.6 | 0), bx = cw + 2 + (s() * 2 | 0), by = ch + 3, day = .03 + s() ** 2 * .30; for (let j = Y + 8; j < H - 4; j += by) { const ca = s() < .06; for (let i = X + 4; i < X + w - cw - 2; i += bx) if (ca || s() < day) { x.fillStyle = `rgb(${90 + s() * 165 | 0},0,${b | 0})`; x.fillRect(i, j, cw, ch); } }
      if (s() < (lop ? .34 : .22)) { x.fillStyle = `rgb(0,255,60)`; const e = s(); if (e < .75) x.fillRect(X, Y, 2, h * (.4 + s() * .6)); if (e > .35) x.fillRect(X, Y, w, 2); if (e > .7) x.fillRect(X + w - 2, Y, 2, h * .7); } if (s() < .10) { x.fillStyle = 'rgb(0,190,60)'; x.fillRect(X + w * .3 | 0, Y + 26, Math.max(8, w * .22) | 0, 46 + s() * 50); } } };
  if (lop) { for (let i = 0; i < 26; i++) nha(r() * W, 46 + r() * 74, 90 + r() ** 2.2 * 330, .0); } else { for (let i = 0; i < 64; i++) nha(r() * W, 26 + r() * 46, 110 + r() ** 2 * 190, 1); for (let i = 0; i < 24; i++) nha(r() * W, 34 + r() * 50, 90 + r() * 170, .6); }
  const t = new T.CanvasTexture(c); t.wrapS = T.RepeatWrapping; t.anisotropy = 4; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.premultiplyAlpha = false; return t;
}

export class Canh {
  constructor(san) {
    this.san = san; const g = this.g = new T.Group(); san.sc.add(g); const nap = f => { const t = new T.TextureLoader().load(f); t.wrapS = t.wrapT = T.RepeatWrapping; return t; }, U = this.U = { uB: { value: 0 }, t: { value: 0 }, uN: { value: nap('tex/nhieu.webp') }, mo: { value: 0 }, nh: { value: new T.Vector2() }, huong: { value: V(.15, .115, -1).normalize() }, chop: { value: 0 } };
    /* trời */
    const ip = { value: new T.Matrix4() }, troi = new T.Mesh(new T.PlaneGeometry(2, 2), this.mTroi = new T.ShaderMaterial({ depthWrite: false, blending: T.NoBlending, uniforms: { ...U, ip }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}', fragmentShader: `varying vec2 u;uniform mat4 ip;uniform float uB,t,chop;uniform vec3 huong;uniform sampler2D uN;
      
      #ifdef NHE
      #define BAC 2
      #else
      #define BAC 4
      #endif
      float may(vec2 p){float a=0.,k=.5;vec2 g=vec2(t*.0016,t*.0007);for(int i=0;i<BAC;i++){a+=k*texture2D(uN,p+g*float(i+1)).r;p=p*2.07+vec2(.37,.11);k*=.5;}return a+k*(BAC==4?0.:.9);}
      void main(){vec4 q=ip*vec4(u*2.-1.,1.,1.);vec3 d=normalize(q.xyz/q.w);float y=max(d.y,0.),m=max(dot(d,huong),0.);
        vec3 c=mix(mix(vec3(.050,.074,.118),vec3(.010,.017,.034),pow(y,.45)),mix(vec3(.170,.020,.030),vec3(.034,.004,.012),pow(y,.5)),uB);
        vec2 p=d.xz/(y+.16)*.075;float a=may(p),e=.5*(may(p+huong.xz*.012)-a),day=smoothstep(.38,.64,a),g=pow(m,mix(22.,9.,uB));vec3 sm=mix(vec3(.30,.38,.50),vec3(.80,.085,.085),uB);
        vec3 mm=sm*(.10+.85*g+.5*pow(m,3.)*mix(.35,1.,uB))*clamp(.55-e*7.,.05,1.6)*(1.-.5*day)+c*.5;c+=sm*g*.42;c=mix(c,mm,day*smoothstep(-.02,.2,d.y));
        c+=mix(vec3(.050,.066,.092),vec3(.26,.030,.036),uB)*exp(-y*9.);c+=vec3(.5,.56,.7)*chop*(.2+a*.6);c*=mix(.60,.50,uB);gl_FragColor=vec4(c,1.);}` })); troi.frustumCulled = false; troi.renderOrder = 6; /* vẽ sau mọi khối đặc: chỗ bị che khỏi tính */ troi.onBeforeRender = (r, s, c) => { ip.value.multiplyMatrices(c.projectionMatrix, _m.copy(c.matrixWorldInverse).setPosition(0, 0, 0)).invert(); troi.material.uniformsNeedUpdate = true; }; const _m = new T.Matrix4(); g.add(troi);
    /* trăng: đá có hố, nứt mí, mở mắt */
    const tr = this.trang = new T.Mesh(new T.SphereGeometry(1, 72, 48), new T.ShaderMaterial({ uniforms: { ...U, B: { value: nap('tex/trang.webp') } }, vertexShader: `varying vec3 n,X,K,w;varying vec2 u;void main(){float a=uv.x*6.28318,l=(uv.y-.5)*3.14159;vec3 o=vec3(-cos(l)*cos(a),sin(l),cos(l)*sin(a));u=uv;n=normalize(normalMatrix*o);X=normalize(normalMatrix*vec3(sin(a),0.,cos(a)));K=normalize(normalMatrix*vec3(sin(l)*cos(a),cos(l),-sin(l)*sin(a)));vec4 q=modelViewMatrix*vec4(o,1.);w=normalize(-q.xyz);gl_Position=projectionMatrix*q;}`,
      fragmentShader: `varying vec3 n,X,K,w;varying vec2 u;uniform sampler2D B,uN;uniform float mo,t,uB;uniform vec2 nh;${NHIEU}
      void main(){vec3 d=texture2D(B,u).rgb;vec2 dd=(d.rg-.5)/.22;vec3 M=normalize(n-(X*dd.x+K*dd.y)*.85),L=normalize(mix(vec3(-.55,.42,.70),vec3(-.62,.5,.52),uB));float s=max(0.,dot(M,L)),g=max(0.,dot(n,L)+.18);s*=smoothstep(0.,.3,g);float al=d.b/.75*(.85+.3*fb(u*vec2(8.,4.)));
        vec3 A=mix(vec3(.05,.065,.10),vec3(.72,.82,.96),s)*al*(s*1.1+.10);A+=vec3(.03,.045,.075);
        vec3 c=mix(vec3(.20,.006,.022),vec3(1.,.20,.17),clamp(s*1.05,0.,1.))*al*(s*1.45+.05);c+=vec3(1.,.5,.36)*pow(s,5.)*.28*al;float f=pow(1.-max(0.,dot(n,w)),3.);c+=vec3(.95,.10,.13)*f*(.2+.9*g);
        vec2 e=n.xy-nh*.13;float rr=length(e),Q=.93,cong=1.-pow(min(abs(e.x)/Q,1.),2.1),mi=mo*.62*cong,yy=e.y+.04*(1.-e.x*e.x)*(1.-mo),y=abs(yy),tg0=step(abs(e.x),Q);
        float khe=smoothstep(.028,.0,y)*tg0*cong,nep=smoothstep(.05,.0,abs(y-mi-.075-.03*cong))*cong*tg0,hien=uB*max(.25,mo);c*=1.-.75*khe*hien*(1.-mo);c*=1.-.45*nep*hien;c+=vec3(1.,.13,.08)*smoothstep(.012,0.,y)*cong*tg0*hien*(1.-smoothstep(0.,.1,mo))*.9;
        if(mo>.001){float tt=smoothstep(mi+.006,mi-.006,y)*tg0,an=atan(e.y,e.x),R=.46,pu=.13+.02*sin(t*.9)+.012*sin(t*2.7)+.05*(1.-mo);float so=.42+.75*fb(vec2(an*1.1,rr*.22-.02*t*.2))+.30*sin(an*58.+9.*fb(vec2(an*.7,.2)))+.18*sin(an*131.);so*=.8+.5*smoothstep(.0,.12,abs(rr-R*.62));
          vec3 tg=mix(vec3(.17,.02,.025),vec3(.02,0.,.005),smoothstep(.4,.95,rr));float ma=smoothstep(.03,.0,abs(fb(e*.55+.2)-.5))*smoothstep(R,.95,rr);tg+=vec3(.55,.03,.02)*ma*.7;vec3 ir=mix(vec3(1.35,.62,.22),vec3(.62,.02,.05),smoothstep(pu,R*.88,rr))*so*1.25;ir+=vec3(1.6,.9,.4)*smoothstep(.05,0.,rr-pu)*.9;ir*=smoothstep(R,R-.09,rr);
          vec3 m=mix(tg,ir,smoothstep(R,R-.015,rr));m*=smoothstep(pu-.010,pu+.014,rr);m*=.25+.75*smoothstep(0.,.24,mi-y)*(yy>0.?smoothstep(.0,.34,mi-y)*.6+.4:1.);vec2 h=e-vec2(-.16,.17);m+=vec3(1.4,1.2,1.1)*smoothstep(.05,.02,length(h*vec2(1.,1.4)))*step(pu*.6,rr);c=mix(c,m,tt);c+=vec3(1.,.16,.11)*smoothstep(.045,0.,abs(y-mi))*tg0*mo*.8;}
        gl_FragColor=vec4(mix(A,c*1.15,uB),1.);}` })); tr.renderOrder = -9; g.add(tr);
    /* phố xa: hai vòng trụ, cửa sổ ấm ở mặt thường, viền neon ở mặt trăng máu */
    const pho = (hat, lop, R, cao, lap, day) => { const t = vePho(hat, lop); t.repeat.x = lap; const m = new T.Mesh(new T.CylinderGeometry(R, R, cao, 72, 1, true), new T.ShaderMaterial({ side: T.BackSide, transparent: true, depthWrite: false, uniforms: { ...U, m: { value: t }, lap: { value: lap }, lop: { value: lop } }, vertexShader: 'varying vec2 u;uniform float lap;void main(){u=vec2(uv.x*lap,uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 u;uniform sampler2D m;uniform float uB,t,lop;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
      void main(){vec4 q=texture2D(m,u);if(q.a<.02)discard;float o=h(floor(u*vec2(26.,1.))),v=u.y;vec3 T=mix(vec3(.030,.044,.072),vec3(.085,.014,.024),uB)*q.b*mix(1.7,1.1,lop);
        vec3 W=mix(vec3(1.,.60,.26),vec3(.55,.75,1.),step(.72,o))*q.r*mix(.95,.10,uB);vec3 N=mix(o<.4?vec3(.25,.55,1.3):o<.7?vec3(1.1,.30,.75):vec3(.9,.95,1.2),o<.4?vec3(.20,.95,1.1):o<.7?vec3(1.3,.22,.5):vec3(1.3,.55,.16),uB)*smoothstep(.35,.9,q.g)*mix(.75,1.35,uB)*(o>.93?step(.25,fract(sin(floor(t*9.))*91.)):1.);
        vec3 S=mix(vec3(.060,.084,.122),vec3(.290,.034,.044),uB);S*=.72;float f=clamp((1.-v)*mix(1.10,.86,lop)+mix(.12,-.10,lop),0.,.96);gl_FragColor=vec4(mix(T+W*.8+N,S,f*f*.95+.05*(1.-lop)),q.a);}` })); m.position.y = day + cao / 2; m.renderOrder = -8 + lop; g.add(m); return m; };
    pho(11, 0, 92, 40, 7, -13); pho(29, 1, 66, 40, 5, -16);
    /* sân thượng: bê tông ướt, vũng nước soi gương, vòng mưa rơi */
    this.pc = { value: null }; const uS = this.uS = { ...U, soi: this.pc, coM: { value: new T.Vector2(1, 1) }, bat: { value: 1 }, uMua: { value: 1 } }, sanM = this.sanM = vl('#262930', .62, .0, { van: 'da', sau: 1.5 });
    if (sanM.bumpMap) { sanM.bumpMap = sanM.bumpMap.clone(); sanM.bumpMap.repeat.set(9, 9); sanM.bumpMap.needsUpdate = true; } sanM.envMapIntensity = .25;
    sanM.onBeforeCompile = s => { Object.assign(s.uniforms, uS); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 wP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nwP=(modelMatrix*vec4(position,1.)).xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 wP;uniform sampler2D soi,uN;uniform vec2 coM;uniform float t,uB,bat,uMua;uniform vec3 huong;
vec2 gon(vec2 p){vec2 s=vec2(0.);for(int k=0;k<2;k++){vec2 q=p*(k==0?1.7:2.9)+float(k)*7.3,i=floor(q),f=fract(q)-.5;float h=fract(sin(dot(i,vec2(127.1,311.7)))*43758.5),x=fract(t*(.7+.5*h)+h*9.);vec2 o=(vec2(fract(h*57.),fract(h*131.))-.5)*.5;f-=o;float l=length(f),r=x*.42;s+=f/(l+1e-3)*sin((l-r)*46.)*smoothstep(.07,0.,abs(l-r))*(1.-x);}return s;}`)
        .replace('#include <color_fragment>', `#include <color_fragment>
float kh=smoothstep(.485,.50,abs(fract(wP.x/3.2+.5)-.5))+smoothstep(.485,.50,abs(fract(wP.z/3.2)-.5));float vet=texture2D(uN,wP.xz*.055).r*.65+texture2D(uN,wP.xz*.21+.3).g*.35;float vung=smoothstep(.40,.60,vet);diffuseColor.rgb*=(.30+.42*texture2D(uN,wP.xz*.13).b)*(1.-.5*min(kh,1.))*mix(1.,.42,vung);`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.78,.34,vung);')
        .replace('#include <emissivemap_fragment>', `vec3 vw=normalize(cameraPosition-wP);float F=.035+.965*pow(1.-max(vw.y,0.),5.);
#ifdef NHE
vec2 g=vec2(0.)+
#else
vec2 g=gon(wP.xz)*uMua*smoothstep(16.,3.,length(cameraPosition-wP))+
#endif
(texture2D(uN,wP.xz*.6).rg-.5)*.35;vec2 su=gl_FragCoord.xy/coM;su.y=1.-su.y;vec3 ph=vec3(0.);
if(bat>.5){float nh=mix(.030,.0035,vung);vec2 o=g*mix(.016,.010,vung);for(int i=0;i<5;i++){float k=float(i)-2.;ph+=min(texture2D(soi,clamp(su+o+vec2(k*nh*.22,k*nh),.002,.998)).rgb,vec3(5.));}ph*=.2;}else{float nx=texture2D(uN,vec2(wP.x,wP.z)*.35).r-.5,m=max(dot(normalize(-vw.xz+vec2(nx*.10,0.)),normalize(huong.xz)),0.);ph=mix(vec3(.035,.050,.078),vec3(.120,.012,.018),uB)+mix(vec3(.42,.52,.70),vec3(1.05,.26,.10),uB)*(pow(m,220.)*.9+pow(m,26.)*.16)*(.55+1.6*max(nx,-.3));}
totalEmissiveRadiance+=ph*mix(.08+F*.40,.40+F*.9,vung);`).replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.directSpecular*=.16;'); };
    const s = this.nen = new T.Mesh(new T.PlaneGeometry(30, 30).rotateX(-PI / 2), sanM); s.geometry.attributes.uv.needsUpdate = true; s.receiveShadow = true; s.renderOrder = 5; g.add(s);
    const bt = vl('#3c4049', .8, 0, { van: 'da', sau: 1.6 }), kl = vl('#2a2d34', .5, .7, { van: 'xuoc', sau: .4 }), neon = this.neon = new T.MeshBasicMaterial({ color: '#fff' });
    luoi(gop(...[0, 1, 2, 3].map(i => dat(gop(dat(hop(30.6, .95, .42, .03), [0, .475, -15]), dat(hop(30.8, .10, .62, .02), [0, .99, -15])), [0, 0, 0], [0, i * PI / 2, 0]))), bt, g); luoi(gop(...[0, 1, 2, 3].map(i => dat(hop(30, .035, .035, .005), [0, 0, 0], [0, 0, 0])).map((q, i) => dat(dat(q, [0, .90, -14.76]), [0, 0, 0], [0, i * PI / 2, 0]))), neon, g).castShadow = false;
    // đồ trên sân thượng: cục lạnh, bồn, ống, cột ăng-ten; để xa cho khỏi vướng món đồ
    luoi(gop(dat(hop(2.2, 1.5, 1.3, .06), [-8.6, .85, -11.6]), dat(hop(2.2, 1.5, 1.3, .06), [-11.2, .85, -11.6]), dat(hop(3.2, 2.7, 2.6, .05), [11.6, 1.35, -12]), dat(new T.CylinderGeometry(1.25, 1.25, 2.4, 28), [-12.4, 2.6, -7]), ...[[-13.3, -7.9], [-11.5, -7.9], [-13.3, -6.1], [-11.5, -6.1]].map(([x, z]) => noi(V(x, 0, z), V(x, 1.6, z), .06, .06, 8))), kl, g);
    luoi(gop(...[-8.6, -11.2].map(x => dat(vanh(.52, .03, 8, 32), [x, .9, -10.93])), ...[-8.6, -11.2].flatMap(x => [0, 1, 2].map(i => dat(hop(1.0, .03, .03, .004), [x, .9, -10.92], [0, 0, i * PI / 3]))), noi(V(8.2, 0, -13), V(8.2, 7.4, -13), .055, .03, 8), ...[4.4, 5.4, 6.3].map((y, i) => noi(V(8.2 - 1 + i * .22, y, -13), V(8.2 + 1 - i * .22, y, -13), .018, .018, 6)), noi(V(-7.4, .25, -13.6), V(6.8, .25, -13.6), .11, .11, 12), noi(V(8.2, 7, -13), V(14.8, 1, -14.6), .012, .012, 5), noi(V(8.2, 7, -13), V(1.5, 1, -14.7), .012, .012, 5)), kl, g); this.denDo = new T.Mesh(new T.SphereGeometry(.09, 12, 8), new T.MeshBasicMaterial({ color: '#f00' })); this.denDo.position.set(8.2, 7.5, -13); g.add(this.denDo);
    g.traverse(o => { o.castShadow = false; if (o != s) o.receiveShadow = false; }); // đồ xa khỏi đổ bóng, đỡ tốn
    /* mưa */
    const N = 620, q = new T.InstancedBufferGeometry(), hh = new Float32Array(N * 4), rr = ngau(77); for (let i = 0; i < N * 4; i++) hh[i] = rr(); q.setAttribute('position', new T.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); q.setIndex([0, 1, 2, 0, 2, 3]); q.setAttribute('h', new T.InstancedBufferAttribute(hh, 4)); q.instanceCount = N;
    this.muaU = { tm: { value: 0 } }; const mua = this.mua = new T.Mesh(q, new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { ...U, ...this.muaU }, vertexShader: `attribute vec4 h;uniform float tm;varying float a;varying vec2 q;void main(){float xa=h.w<.6?0.:1.,R=mix(6.,15.,xa);vec3 v=vec3(-.9,-(8.5+3.*h.x),.3),c0=cameraPosition,p=h.xyz*2.*R+v*tm;p=mod(p-c0+R,2.*R)-R+c0;vec3 d=normalize(v),s=normalize(cross(d,p-c0));float l=length(p-c0);p+=s*position.x*mix(.0055,.010,xa)*max(1.,l*.10)+d*(position.y-.5)*(.30+.25*h.y)*(1.+xa);a=smoothstep(R,R*.7,l)*smoothstep(1.2,3.,l)*step(0.,p.y);q=vec2(position.x,position.y*2.-1.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`, fragmentShader: 'varying float a;varying vec2 q;uniform float uB;void main(){gl_FragColor=vec4(mix(vec3(.34,.42,.54),vec3(.80,.30,.30),uB)*(1.-q.x*q.x)*(1.-q.y*q.y)*a*.55,1.);}' })); mua.frustumCulled = false; mua.renderOrder = 20; g.add(mua);
    this.rs = new T.WebGLRenderTarget(2, 2, { type: T.HalfFloatType }); this.pc.value = this.rs.texture; this.cg = new T.PerspectiveCamera(); this.cg.matrixAutoUpdate = this.cg.matrixWorldAutoUpdate = false; this.S = new T.Matrix4().makeScale(1, -1, 1); this.nhip = 0;
  }
  co(w, h) { this.rs.setSize(Math.max(2, w / 2 | 0), Math.max(2, h / 2 | 0)); this.uS.coM.value.set(w, h); }
  /** bản rút gọn cho máy yếu: mây ít lớp, sân không gợn và không soi gương */
  nhe() { this.uS.bat.value = 0; for (const m of [this.mTroi, this.sanM]) { m.defines = { ...m.defines, NHE: '' }; m.needsUpdate = true; } this.sanM.bumpMap = null; this.mua.geometry.instanceCount = 380; }
  /** đặt trăng sau lưng cảnh, theo hướng máy nhìn của chiêu; không có thì về chỗ cũ */
  datTrang(c) { const h = this.U.huong.value; if (!c) return h.set(.15, .115, -1).normalize(); const x = c.t[0] - c.p[0], z = c.t[2] - c.p[2], l = Math.hypot(x, z) || 1, a = .13, X = x / l, Z = z / l; return h.set(X * Math.cos(a) - Z * Math.sin(a), .175 + (c.t[1] - c.p[1]) / l * .42, X * Math.sin(a) + Z * Math.cos(a)).normalize(); }
  /** t giây, B mặt trăng máu 0..1, mo mắt mở 0..1 */
  khung(t, dt, B, mo) { const U = this.U; U.uB.value = B; U.t.value = t; U.mo.value = mo * B; U.nh.value.set(-.9 + .25 * Math.sin(t * .37), -.55 + .15 * Math.sin(t * .53)); this.muaU.tm.value = t; this.trang.position.copy(U.huong.value).multiplyScalar(120); this.trang.scale.setScalar(17 + 9 * B); this.trang.lookAt(0, 1.3, 0); this.neon.color.setRGB(.9 + 1.7 * B, 1.25 - .95 * B, 1.9 - 1.35 * B); this.denDo.material.color.setRGB(t % 2 < 1 ? 4 : .25, .05, .05); }
  /** vẽ cảnh lật qua mặt sân để làm bóng nước */
  soiGuong(r, sc, cam) { const c = this.cg; if (!this.uS.bat.value) return; cam.updateMatrixWorld(); c.matrixWorld.multiplyMatrices(this.S, cam.matrixWorld); c.matrixWorldInverse.multiplyMatrices(cam.matrixWorldInverse, this.S); c.projectionMatrix.multiplyMatrices(this.S, cam.projectionMatrix); c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); this.nen.visible = this.mua.visible = false; r.setRenderTarget(this.rs); r.render(sc, c); this.nen.visible = this.mua.visible = true; }
}
