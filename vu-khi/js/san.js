// Sân trưng bày: máy vẽ, ánh sáng, nền theo màu nhân vật, cột bê tông để thử đòn, tia lửa, bụi.
import * as T from 'three';
import { Canh } from './canh.js';
import { V, kep, pha, doan, em, vao, ra, ngau, bam, gop, tron, cau, dat, hop, vl, VAN, luoi, Dan, theoHuong, TAU, mergeVertices } from './khuon.js';

const G = 9.8, _p = V(), _d = V(), _m = new T.Matrix4(), _q = new T.Quaternion(), _s = V(), _a = V();

/** Phòng chụp ảo cho phản chiếu kim loại: vài tấm đèn trong phòng tối */
function phongDen(may) {
  const s = new T.Scene(), h = (x, y, z, w, c, d, k) => { const m = new T.Mesh(new T.BoxGeometry(w, c, d), new T.MeshBasicMaterial({ color: new T.Color(k, k, k * 1.03) })); m.position.set(x, y, z); s.add(m); };
  const v = new T.Mesh(new T.SphereGeometry(20, 24, 16), new T.ShaderMaterial({ side: T.BackSide, vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;void main(){gl_FragColor=vec4(mix(vec3(.07,.075,.085),vec3(.20,.21,.24),smoothstep(-.3,.9,p.y)),1.);}' })); s.add(v);
  h(0, 9, 0, 7, .2, 4, 9); h(-9, 3, 3, .2, 9, 2.2, 11); h(9, 2, -3, .2, 8, 1.2, 9); h(3, 3, 10, 6, 1.0, .2, 5); h(-4, 2, -10, 1.2, 8, .2, 8); h(5, 5, -9, .8, 6, .2, 6); h(-2, 2.5, 13, 9, 5, .2, .85); h(12, 1, 6, .2, 5, 7, .6);
  const p = new T.PMREMGenerator(may), t = p.fromScene(s, .025).texture; p.dispose(); return t;
}

/** Cột bê tông: nguyên, vỡ theo cú đấm, hoặc bị chém đứt */
class Cot {
  constructor(sc, i) {
    this.w = .72; this.h = 2.7; this.g = new T.Group(); sc.add(this.g); const { w, h } = this, r = ngau(i * 91 + 5);
    this.v = vl('#9a9ba0', .9, 0, { van: 'da', sau: 2.2, vertexColors: true }); const nx = 4, ny = 11, nz = 4, N = [];
    for (let y = 0; y <= ny; y++) for (let z = 0; z <= nz; z++) for (let x = 0; x <= nx; x++) { const j = (k, n) => k > 0 && k < n ? (r() - .5) * .62 : 0; N.push(V(((x + j(x, nx)) / nx - .5) * w, (y + j(y, ny)) / ny * h, ((z + j(z, nz)) / nz - .5) * w)); }
    const id = (x, y, z) => N[(y * (nz + 1) + z) * (nx + 1) + x], pos = [], mau = [], uv = []; this.M = [];
    const mat = (a, b, c, d, ngoai) => { for (const p of [a, b, c, a, c, d]) { pos.push(p.x, p.y, p.z); const k = ngoai ? 1 : .74; mau.push(k, k, k); uv.push((p.x + p.z) * .8, p.y * .8); } };
    for (let y = 0; y < ny; y++) for (let z = 0; z < nz; z++) for (let x = 0; x < nx; x++) { const o = pos.length / 3, a = id(x, y, z), b = id(x + 1, y, z), c = id(x + 1, y, z + 1), d = id(x, y, z + 1), e = id(x, y + 1, z), f = id(x + 1, y + 1, z), g = id(x + 1, y + 1, z + 1), k = id(x, y + 1, z + 1); mat(d, c, g, k, z == nz - 1); mat(b, a, e, f, z == 0); mat(c, b, f, g, x == nx - 1); mat(a, d, k, e, x == 0); mat(k, g, f, e, y == ny - 1); mat(a, b, c, d, y == 0); const t = V(); for (const p of [a, b, c, d, e, f, g, k]) t.addScaledVector(p, .125); this.M.push({ o, n: 36, c: t, r: [r(), r(), r(), r(), r()] }); }
    const B = new T.BufferGeometry(); B.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); B.setAttribute('color', new T.Float32BufferAttribute(mau, 3)); B.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); B.computeVertexNormals(); this.P0 = Float32Array.from(pos); this.N0 = Float32Array.from(B.attributes.normal.array); this.m = luoi(B, this.v, this.g); this.m.frustumCulled = false;
    // hai nửa để chém đứt
    const nua = () => { const b = new T.BoxGeometry(w, 1, w, 1, 1, 1).toNonIndexed(); b.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(b.attributes.position.count * 3).fill(1), 3)); return luoi(b, this.v, this.g); }; this.duoi = nua(); this.tren = nua(); this.tren.geometry.userData.g = this.duoi.geometry.userData.g = Float32Array.from(this.duoi.geometry.attributes.position.array);
    this.de = luoi(gop(hop(w * 1.35, .1, w * 1.35, .02), dat(hop(w * 1.18, .1, w * 1.18, .02), [0, .09, 0])), vl('#6d6f76', .85, 0, { van: 'da', sau: 2 }), this.g); this.de.position.y = .05; this.nhuom = { value: new T.Vector4(0, 0, 0, -1) }; this.moc = { value: V() };
    this.v.onBeforeCompile = s => { s.uniforms.nhuom = this.nhuom; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vL;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvL=position;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vL;uniform vec4 nhuom;').replace('#include <color_fragment>', '#include <color_fragment>\nfloat dn=length((vL-vec3(-.36,1.5,0.))*vec3(1.,.62,1.))+.10*sin(vL.y*13.+vL.z*9.)+.05*sin(vL.y*31.-vL.x*17.);float kn=smoothstep(nhuom.w,nhuom.w-.16,dn);diffuseColor.rgb=mix(diffuseColor.rgb,nhuom.rgb*(.55+.45*diffuseColor.r),kn*.93);diffuseColor.rgb+=nhuom.rgb*1.2*kn*smoothstep(nhuom.w-.10,nhuom.w-.02,dn);'); };
    this.an();
  }
  an() { this.g.visible = false; }
  dat(x, z = 0, ry = 0) { this.g.visible = this.de.visible = true; this.g.position.set(x, 0, z); this.g.rotation.set(0, ry, 0); this.m.visible = true; this.duoi.visible = this.tren.visible = false; this.nhuom.value.w = -1; if (this.ban) { this.m.geometry.attributes.position.array.set(this.P0); this.m.geometry.attributes.normal.array.set(this.N0); this.m.geometry.attributes.position.needsUpdate = this.m.geometry.attributes.normal.needsUpdate = true; this.ban = false; } return this; }
  /** vỡ: tuổi cú đấm, chỗ trúng và hướng (toạ độ của cột), lực, bán kính */
  vo(tuoi, p, d, luc = 5, bk = .8, sup = true) {
    if (tuoi <= 0) return this; this.ban = true; const A = this.m.geometry.attributes, P = A.position.array, N = A.normal.array, D = V(...d).normalize(), c0 = V(...p);
    for (const k of this.M) {
      const [r1, r2, r3, r4, r5] = k.r, l = k.c.distanceTo(c0), tr = l < bk; let t, vx = 0, vy = 0, vz = 0;
      if (tr) { const e = luc * (1.15 - l / bk) * (.55 + r1 * .75); _a.subVectors(k.c, c0).normalize(); vx = (D.x * .85 + _a.x * .5 + (r2 - .5) * .5) * e; vy = (D.y * .85 + _a.y * .4 + .28 + (r3 - .5) * .4) * e; vz = (D.z * .85 + _a.z * .6 + (r4 - .5) * .7) * e; t = tuoi - l * .035; }
      else if (sup && k.c.y > c0.y) { t = tuoi - .10 - (k.c.y - c0.y) * .10 - r1 * .05; vx = D.x * luc * .16 + (r2 - .5) * .8; vz = D.z * luc * .16 + (r4 - .5) * .8; vy = 0; } else t = 0;
      if (t <= 0) { P.set(this.P0.subarray(k.o * 3, (k.o + k.n) * 3), k.o * 3); N.set(this.N0.subarray(k.o * 3, (k.o + k.n) * 3), k.o * 3); continue; }
      const san = .07 + r5 * .05, tf = (vy + Math.sqrt(vy * vy + 2 * G * Math.max(0, k.c.y - san))) / G; let u = Math.min(t, tf), y = k.c.y + vy * u - .5 * G * u * u, tru = 0; if (t > tf) { const b = t - tf, v2 = Math.min(1.5, G * tf * .16), tb = 2 * v2 / G; if (b < tb) y = san + v2 * b - .5 * G * b * b; else y = san; tru = (1 - Math.exp(-b * 5)) * .16; }
      const x = k.c.x + vx * (u + tru), z = k.c.z + vz * (u + tru); _q.setFromAxisAngle(_a.set(r2 - .5, r3 - .5, r4 - .5).normalize(), (u + tru) * (4 + r1 * 9) * (tr ? 1.2 : .6)); _m.compose(_p.set(x, y, z), _q, _s.set(1, 1, 1)); const e = _m.elements;
      for (let i = k.o * 3, m = i + k.n * 3; i < m; i += 3) { const a = this.P0[i] - k.c.x, b = this.P0[i + 1] - k.c.y, c = this.P0[i + 2] - k.c.z; P[i] = e[0] * a + e[4] * b + e[8] * c + x; P[i + 1] = e[1] * a + e[5] * b + e[9] * c + y; P[i + 2] = e[2] * a + e[6] * b + e[10] * c + z; const n = this.N0[i], o = this.N0[i + 1], q = this.N0[i + 2]; N[i] = e[0] * n + e[4] * o + e[8] * q; N[i + 1] = e[1] * n + e[5] * o + e[9] * q; N[i + 2] = e[2] * n + e[6] * o + e[10] * q; }
    }
    A.position.needsUpdate = A.normal.needsUpdate = true; return this;
  }
  /** chém đứt ở độ cao y, dốc theo x và z; nửa trên trượt theo dốc rồi đổ */
  cat(tuoi, y = 1.5, dx = .35, dz = 0) {
    if (tuoi <= 0) return this; this.m.visible = false; this.duoi.visible = this.tren.visible = true; const H = this.h, f = (x, z) => y + x * dx + z * dz, kh = dx + ',' + dz + ',' + y;
    if (this.kh != kh) { this.kh = kh; const g0 = this.duoi.geometry.userData.g; for (const [m, tr] of [[this.duoi, 0], [this.tren, 1]]) { const A = m.geometry.attributes.position, U = m.geometry.attributes.uv; for (let i = 0; i < A.count; i++) { const x = g0[i * 3], b = g0[i * 3 + 1] > 0, z = g0[i * 3 + 2], yy = tr ? (b ? H : f(x, z)) : (b ? f(x, z) : 0); A.setXYZ(i, x, yy - (tr ? y : 0), z); U.setXY(i, (x + z) * .8, yy * .8); } A.needsUpdate = U.needsUpdate = true; m.geometry.computeVertexNormals(); m.geometry.computeBoundingSphere(); } }
    const s = Math.hypot(dx, dz) || 1e-4, ux = -dx / s, uz = -dz / s, t = tuoi, W = this.w, k = Math.min(t, .55), tr = 1.9 * k * k + .12 * k; const R = this.tren; let px = ux * tr, py = y - s * tr, pz = uz * tr, g = 0; if (t > .55) { const q = t - .55, F = kep(q / .42), e = F * F; g = e * 1.5708; const x1 = tr + 2.2 * Math.min(q, .55); px = ux * (x1 + .25 * e); pz = uz * (x1 + .25 * e); py = pha(py, W / 2, e); if (F >= 1) { const b = q - .42; py += Math.abs(Math.sin(kep(b / .22) * 3.14)) * .06; } }
    R.position.set(px, py, pz); R.quaternion.setFromAxisAngle(_a.set(uz, 0, -ux), g); return this;
  }
  /** nhuộm loang từ mặt trái: màu và bán kính */
  loang(m, r) { const c = new T.Color(m); this.nhuom.value.set(c.r, c.g, c.b, r); return this; }
}
/** hình nộm gỗ, thay cho người cần cứu */
const hinhNom = () => { const g = new T.Group(), m = vl('#e6d3b4', .55, 0, { van: 'go', sau: 1 }); luoi(gop(tron([[0, 0], [.2, 0], [.21, .05], [.16, .1], [.13, .3], [.17, .62], [.15, .78], [.07, .86], [.055, .92], [0, .92]], 32), dat(cau(.14, 28, 20), [0, 1.04, 0], [0, 0, 0], [1, 1.12, 1])), m, g); return g; };

export class San {
  constructor(cv, nhe) {
    this.nhe = nhe; const r = this.may = new T.WebGLRenderer({ canvas: cv, antialias: nhe, powerPreference: 'high-performance' }); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.toneMapping = T.NoToneMapping; this.sc = new T.Scene(); this.cam = new T.PerspectiveCamera(30, 1, .08, 260); this.sc.environment = phongDen(r); this.sc.environmentIntensity = .62;
    const k = this.den = new T.SpotLight('#fff4e6', 150, 24, .5, .7, 2); k.position.set(-3.6, 7.2, 5); k.target.position.set(.6, .8, 0); k.castShadow = true; k.shadow.mapSize.set(1536, 1536); k.shadow.camera.near = 3; k.shadow.camera.far = 16; k.shadow.bias = -.0004; k.shadow.normalBias = .02; k.shadow.radius = 3; this.sc.add(k, k.target);
    this.vien = new T.DirectionalLight('#fff', 2.6); this.vien.position.set(3, 4, -6); this.sc.add(this.vien); this.vien2 = new T.DirectionalLight('#fff', 1.1); this.vien2.position.set(-6, 2, -3); this.sc.add(this.vien2);
    // nền: màn cong màu nhân vật
    this.vach = new T.Mesh(new T.RingGeometry(3.05, 3.075, 96).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ transparent: true, opacity: .22 })); this.vach.position.y = .002; this.sc.add(this.vach);
    this.the = new T.Group(); this.sc.add(this.the); this.canh = new Canh(this); if (nhe) this.canh.nhe(); this.B = 0; this.mat = 0; this.nhieu = 0;
    this.C = [0, 1, 2].map(i => new Cot(this.sc, i)); this.nom = hinhNom(); this.sc.add(this.nom); this.fx = new Fx(this.sc); this.uRT(); this.donDao();
  }
  mau(m) { const c = new T.Color(m); this.cM = c; this.vach.material.color.copy(c); this.fx.mau(m); }
  /** đèn theo mặt phố: ánh trăng bạc lạnh hoặc trăng máu, luôn giữ một đèn trắng để màu món đồ không bị ngả */
  canhKhung(t, dt) { const B = this.B, x = new T.Color(); this.vien.color.setRGB(.62, .78, 1).lerp(x.setRGB(1, .20, .17), B); this.vien.intensity = 3.4 + 1.6 * B; this.vien2.color.setRGB(.55, .70, 1).lerp(x.setRGB(1, .30, .34), B); this.vien2.intensity = 1.5; this.den.intensity = 160 - 55 * B; this.canh.khung(t, dt, B, this.mat); const u = this.mRa.uniforms; u.uB.value = B; u.t.value = t % 100; u.nhieu.value = this.nhieu; }
  donDao() { for (const c of this.C) c.an(); this.nom.visible = false; this.nom.position.set(0, 0, 0); this.nom.rotation.set(0, 0, 0); this.nom.scale.setScalar(1); this.fx.bat(); }
  uRT() {
    const o = { type: T.HalfFloatType, depthBuffer: false }; this.rt = new T.WebGLRenderTarget(2, 2, { type: T.HalfFloatType, samples: 4 }); this.b1 = new T.WebGLRenderTarget(2, 2, o); this.b2 = new T.WebGLRenderTarget(2, 2, o); this.b3 = new T.WebGLRenderTarget(2, 2, o); this.b4 = new T.WebGLRenderTarget(2, 2, o); const q = this.q = new T.Mesh(new T.PlaneGeometry(2, 2)); q.frustumCulled = false; this.qs = new T.Scene(); this.qs.add(q); this.qc = new T.Camera(); const vs = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', M = (fs, uu) => new T.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms: uu, depthTest: false, depthWrite: false });
    this.mLoc = M('varying vec2 u;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i%2)-.5,float(i/2)-.5)*d;c+=min(texture2D(t,u+o).rgb,vec3(12.));}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.05,2.2,l),1.);}', { t: { value: null }, d: { value: new T.Vector2() } });
    this.mMo = M('varying vec2 u;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+d*1.385).rgb+texture2D(t,u-d*1.385).rgb)*.316;c+=(texture2D(t,u+d*3.231).rgb+texture2D(t,u-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}', { t: { value: null }, d: { value: new T.Vector2() } });
    this.mRa = M(`varying vec2 u;uniform sampler2D t_,g,g2;uniform float k,loe,trong,uB,t,nhieu;float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      void main(){vec2 p=u,c0=u-.5;if(nhieu>0.){float y=floor(p.y*70.),b=h1(vec2(y,floor(t*24.)));p.x+=(b-.5)*.12*nhieu*step(1.-nhieu*.6,b)+(h1(vec2(floor(p.y*9.),floor(t*11.)))-.5)*.06*nhieu*nhieu;}
      vec2 ca=c0*(.0011+.012*nhieu)*2.;vec3 c=vec3(texture2D(t_,p+ca).r,texture2D(t_,p).g,texture2D(t_,p-ca).b);c+=k*(texture2D(g,p).rgb*.45+texture2D(g2,p).rgb*.55);c*=1.02+loe;float r2=dot(c0,c0);c*=1.-(1.-trong)*r2*1.25;c=aces(c*.9);
      float l=dot(c,vec3(.3,.59,.11));c=mix(c*mix(vec3(.88,.97,1.14),vec3(1.09,.93,1.),uB),c,smoothstep(0.,.5,l));gl_FragColor=vec4(c,mix(1.,clamp(texture2D(t_,u).a,0.,1.),trong));\n#include <colorspace_fragment>\ngl_FragColor.rgb+=(1.-trong)*(h1(gl_FragCoord.xy+fract(t*7.)*113.)-.5)*(.022+.22*nhieu*step(.6,h1(vec2(floor(u.y*220.),floor(t*30.)))));}`, { t_: { value: null }, g: { value: null }, g2: { value: null }, k: { value: 1 }, loe: { value: 0 }, trong: { value: 0 }, uB: { value: 0 }, t: { value: 0 }, nhieu: { value: 0 } });
  }
  co(w, h, tl) { this.w = w; this.h = h; this.may.setPixelRatio(tl); this.may.setSize(w, h, false); this.vung(0, 0, w, h); const W = Math.max(2, w * tl | 0), H = Math.max(2, h * tl | 0); this.rt.samples = this.nhe ? 0 : 4; this.rt.setSize(W, H); this.canh.co(W, H); this.canh.uS.bat.value = this.nhe ? 0 : 1; for (const [r, k] of [[this.b1, 4], [this.b2, 4], [this.b3, 12], [this.b4, 12]]) r.setSize(Math.max(2, W / k | 0), Math.max(2, H / k | 0)); }
  /** vùng dành cho món đồ (px): máy quay lấy vùng này làm khung, phần còn lại của màn hình chỉ là nền tràn ra */
  vung(x, y, w, h) { this.cam.aspect = w / h; this.cam.setViewOffset(w, h, -x, -y, this.w, this.h); }
  buoc(m, vao_, ra_) { this.q.material = m; if (vao_) (m.uniforms.t_ || m.uniforms.t).value = vao_.texture; this.may.setRenderTarget(ra_); this.may.render(this.qs, this.qc); }
  ve() {
    this.fx.xong(); const r = this.may; r.shadowMap.autoUpdate = true; if (!this.nhe) { this.canh.soiGuong(r, this.sc, this.cam); r.shadowMap.autoUpdate = false; } r.setRenderTarget(this.rt); r.render(this.sc, this.cam); const d = this.mMo.uniforms.d.value;
    if (!this.nhe) { this.mLoc.uniforms.d.value.set(2 / this.rt.width, 2 / this.rt.height); this.buoc(this.mLoc, this.rt, this.b1); d.set(1 / this.b1.width, 0); this.buoc(this.mMo, this.b1, this.b2); d.set(0, 1 / this.b1.height); this.buoc(this.mMo, this.b2, this.b1); d.set(1 / this.b3.width, 0); this.buoc(this.mMo, this.b1, this.b3); d.set(0, 1 / this.b3.height); this.buoc(this.mMo, this.b3, this.b4); d.set(1.6 / this.b3.width, 0); this.buoc(this.mMo, this.b4, this.b3); d.set(0, 1.6 / this.b3.height); this.buoc(this.mMo, this.b3, this.b4); }
    else { this.mLoc.uniforms.d.value.set(2 / this.rt.width, 2 / this.rt.height); this.buoc(this.mLoc, this.rt, this.b3); d.set(1.3 / this.b3.width, 0); this.buoc(this.mMo, this.b3, this.b4); d.set(0, 1.3 / this.b3.height); this.buoc(this.mMo, this.b4, this.b3); } // mức nhẹ: quầng sáng một lớp nhỏ
    const u = this.mRa.uniforms; u.g.value = this.nhe ? this.b3.texture : this.b1.texture; u.g2.value = this.nhe ? this.b3.texture : this.b4.texture; u.k.value = this.nhe ? .55 : 1; this.buoc(this.mRa, this.rt, null);
  }
  haNhe() { this.nhe = true; this.canh.nhe(); this.rt.samples = 0; this.rt.dispose(); this.den.shadow.mapSize.set(768, 768); this.den.shadow.map?.dispose(); this.den.shadow.map = null; }
}
/** Hiệu ứng là khối thật, tính thẳng từ tuổi của cú va: tia lửa, bụi, mảnh vụn, vòng chấn động */
class Fx {
  constructor(sc) {
    this.tiaM = new Dan(new T.CylinderGeometry(.35, 1, 1, 5), new T.MeshBasicMaterial({ color: new T.Color(5, 2.6, .9) }), 400, sc); this.mauM = new Dan(new T.CylinderGeometry(.35, 1, 1, 5), new T.MeshBasicMaterial(), 400, sc); this.tiaM.castShadow = this.mauM.castShadow = false;
    const b = new T.MeshStandardMaterial({ color: '#b9b6b2', roughness: 1, transparent: true, depthWrite: false }); b.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vK;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvK=instanceColor.r;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vK;').replace('#include <color_fragment>', '').replace('#include <opaque_fragment>', 'float fz=abs(dot(normalize(vNormal),normalize(vViewPosition)));diffuseColor.a=vK*smoothstep(.12,.95,fz)*.8;\n#include <opaque_fragment>'); };
    const g0 = new T.IcosahedronGeometry(1, 6); g0.deleteAttribute('uv'); g0.deleteAttribute('normal'); const g = mergeVertices(g0, 1e-3), P = g.attributes.position; for (let i = 0; i < P.count; i++) { _p.fromBufferAttribute(P, i); const n = 1 + .13 * Math.sin(_p.x * 4 + 1) * Math.sin(_p.y * 5) + .10 * Math.sin(_p.z * 7 + _p.x * 3) + .05 * Math.sin(_p.y * 13 + _p.z * 9); P.setXYZ(i, _p.x * n, _p.y * n, _p.z * n); } g.computeVertexNormals(); this.buiM = new Dan(g, b, 90, sc); this.buiM.castShadow = this.buiM.receiveShadow = false; this.buiM.renderOrder = 5; this.buiM.setColorAt(0, new T.Color(0, 0, 0));
    this.vunM = new Dan(new T.DodecahedronGeometry(1, 0), vl('#8f9096', .95), 300, sc); this.vongM = new Dan(new T.TorusGeometry(1, .018, 6, 72).rotateX(Math.PI / 2), new T.MeshBasicMaterial({ color: '#fff' }), 12, sc); this.vongM.castShadow = false; this.D = [this.tiaM, this.mauM, this.buiM, this.vunM, this.vongM]; this.c = new T.Color();
  }
  mau(m) { this.mauM.material.color.set(m).multiplyScalar(3); this.vongM.material.color.set(m).multiplyScalar(1.1); }
  bat() { for (const d of this.D) d.bat(); }
  xong() { for (const d of this.D) d.xong(); if (this.buiM.instanceColor) this.buiM.instanceColor.needsUpdate = true; }
  /** tia lửa thép; rieng = true thì mang màu của món đồ */
  tia(t, p, d, { n = 40, v = 6, toa = .8, song = .5, h = 1, rieng = false } = {}) { if (t <= 0 || t > song * 1.4) return; const D = rieng ? this.mauM : this.tiaM, H = V(...d).normalize(), O = V(...p); for (let i = 0; i < n; i++) { const a = bam(i * 3.1 + h), b = bam(i * 7.7 + h), c = bam(i * 5.3 + h), e = bam(i * 9.1 + h), L = song * (.4 + .9 * e); if (t > L) continue; _d.set(a - .5, b - .5, c - .5).normalize().multiplyScalar(toa).add(H).normalize().multiplyScalar(v * (.35 + .9 * e)); const k = 1 - Math.exp(-t * 3), x = k / 3; _p.copy(O).addScaledVector(_d, x); _p.y -= 3.6 * t * t; if (_p.y < .02) _p.y = .02 + bam(i) * .02; _d.y -= 7.2 * t; const l = 1 - t / L; theoHuong(_m, _p, _d, 0, .009 * l + .002, .05 + .16 * l * e); D.them(_m); } }
  bui(t, p, { n = 12, r = .5, v = 1.2, song = 1.6, h = 1, len = .5, dam = 1 } = {}) { if (t <= 0 || t > song) return; const k = t / song, D = this.buiM; for (let i = 0; i < n; i++) { const g = i / n * TAU + bam(i + h) * 1.2, x = (1 - Math.exp(-t * 3.2)) * v * (.35 + .75 * bam(i * 2.7 + h)), s = r * (.35 + .65 * ra(k)) * (.6 + .7 * bam(i * 4.1 + h)); if (D.n >= D.instanceMatrix.count) return; _q.setFromEuler(new T.Euler(i, t * (bam(i) - .5) * 1.5, i * 2)); _m.compose(_p.set(p[0] + Math.cos(g) * x, Math.max(p[1] + (bam(i * 6 + h)) * len * (.3 + k), s * .45), p[2] + Math.sin(g) * x), _q, _s.set(s, s * .8, s)); D.setColorAt(D.n, this.c.setRGB(kep(t * 14) * (1 - k) ** 1.5 * dam, 0, 0)); D.them(_m); } }
  vun(t, p, d, { n = 40, v = 5, c = .035, h = 3, toa = .9 } = {}) { if (t <= 0) return; const H = V(...d).normalize(); for (let i = 0; i < n; i++) { _d.set(bam(i * 3.3 + h) - .5, bam(i * 1.7 + h) - .35, bam(i * 6.1 + h) - .5).multiplyScalar(2 * toa).add(H).multiplyScalar(v * (.3 + .8 * bam(i * 8.9 + h))); const s = c * (.4 + bam(i * 2.9 + h) * 1.3), tf = (_d.y + Math.sqrt(Math.max(0, _d.y * _d.y + 2 * G * (p[1] - s)))) / G, u = Math.min(t, tf); _p.set(p[0] + _d.x * u, Math.max(s * .7, p[1] + _d.y * u - .5 * G * u * u), p[2] + _d.z * u); _q.setFromAxisAngle(_a.set(bam(i), bam(i + 9), bam(i + 4)).normalize(), u * 12 + i); _m.compose(_p, _q, _s.set(s, s * .7, s)); this.vunM.them(_m); } }
  vong(t, p, { r = 2.4, song = .5, huong = null } = {}) { if (t <= 0 || t > song) return; const k = t / song, s = .15 + r * ra(k); if (huong) theoHuong(_m, V(...p), V(...huong), 0, s, s * (1 - k) * 1.2); else { _q.identity(); _m.compose(_p.set(...p), _q, _s.set(s, s * (1 - k) * 1.2, s)); } this.vongM.them(_m); }
  /** gói sẵn cho một cú trúng cột */
  trung(t, p, d, luc = 1) { this.tia(t, p, d.map(x => -x), { n: 46 * luc | 0, v: 7 }); this.vun(t, p, d, { n: 50 * luc | 0, v: 5.5 * luc }); this.bui(t, p, { n: 9, r: .42 * luc, v: 1.1 }); this.bui(t - .45, [p[0] + d[0] * .4, .1, p[2] + d[2] * .4], { n: 14, r: .5, v: 1.7, h: 5, song: 2 }); this.vong(t, p, { huong: d, r: .95 * luc, song: .3 }); }
}
