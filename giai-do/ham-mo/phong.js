// Hầm mỏ dưới làng: phần hình và tay bấm. Luật ở luat.js. Một ô = 1 đơn vị, x ngang, z xuống dưới màn hình.
{
const $ = s => document.querySelector(s), T = THREE, PI = Math.PI, V = (x, y, z) => new T.Vector3(x, y, z), H = HAM;
const GOC = document.currentScript.dataset.goc || '../../', LUU = 'artos-deadly-card-giaido-v1', TEN = 'ham-mo';
const NGUOI = { luke: ['Luke', 'Soi bẫy', '#8FB8FF'], leon: ['Leon', 'Quăng xích', '#D8DEE8'], clevia: ['Clevia', 'Mở cửa sắt', '#FF5A72'] };
const LOI = {
  tang: ['Hầm này thông ra ngoài làng. Đi chậm thôi, chỗ nào đáng ngờ thì để anh soi.', 'Xuống thêm một tầng. Đường dài hơn rồi đấy.', 'Tầng cuối. Lần này có tới hai con.'],
  bay: ['Bẫy. Mất một vạch đèn rồi, tiếng động lớn thế này nó nghe thấy hết.', 'Lại bẫy. Dừng lại soi đi đã.'], quy: 'Nó chạm vào đèn rồi. Còn ít sáng lắm.',
  thayQuy: 'Có mắt đỏ kìa. Mình đứng yên thì nó cũng đứng yên.', ganHo: 'Hố sâu, không nhảy qua được đâu. Để tôi quăng xích.', ganHoHet: 'Hết xích rồi. Vòng đường khác thôi.', ganCua: 'Cửa này em mở được. Mỗi tầng một lần thôi nhé.', ganCuaHet: 'Em mở một cửa rồi, cửa này chịu.',
  soi0: 'Quanh đây sạch. Đi được.', soi: n => n === 1 ? 'Có một chỗ. Anh đánh dấu đỏ rồi, tránh nó ra.' : `Có ${n} chỗ. Anh đánh dấu đỏ rồi, tránh ra.`,
  xich0: 'Chưa có gì để quăng. Đứng sát hố, hoặc khi thấy quỷ ở thẳng phía trước.', xichHet: 'Hết xích cho tầng này rồi.', xichHo: 'Qua rồi. Đi tiếp.', xichQuy: 'Trói được rồi. Lách qua nó mau, xích không giữ lâu đâu.',
  chia0: 'Phải đứng sát cửa sắt em mới mở được.', chiaHet: 'Tầng này em mở một cửa rồi.', chia: 'Mở rồi. Đường tắt đấy.'
};
const doc = () => { try { return JSON.parse(localStorage.getItem(LUU)) || {}; } catch (e) { return {}; } }, cuaToi = () => (doc().phong || {})[TEN] || {};
const ghi = o => { try { const c = doc(); localStorage.setItem(LUU, JSON.stringify(Object.assign({ v: 1 }, c, { phong: Object.assign({}, c.phong, { [TEN]: o }) }))); } catch (e) {} };

// ---------- tiếng ----------
let AC, TI = {};
const AMTHANH = { buoc: 'foley-card-touch', xich: 'mechanical-ratchet-heavy', khoa: 'mechanical-lock-heavy', bay: 'cinematic-metal-big', quy: 'bass-rumble-short', soi: 'shimmer-short-soft', mo: 'impact-deep-hard', ra: 'riser-1s-strong', tat: 'boom-drop-medium' };
function moTieng() { if (AC) return; const A = window.AudioContext || window.webkitAudioContext; if (!A) return; AC = new A(); for (const k in AMTHANH) fetch(GOC + 'am/' + AMTHANH[k] + '.mp3').then(r => r.arrayBuffer()).then(b => new Promise((o, e) => AC.decodeAudioData(b, o, e))).then(b => TI[k] = b).catch(() => {}); }
function keu(k, to = .5, cao = 1) { if (!AC || !TI[k]) return; const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = TI[k]; s.playbackRate.value = cao; g.gain.value = to; s.connect(g); g.connect(AC.destination); s.start(); }

// ---------- cảnh ----------
const san = $('#san'), re = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); re.outputEncoding = T.sRGBEncoding; re.toneMapping = T.ACESFilmicToneMapping; re.toneMappingExposure = 1.1; re.shadowMap.enabled = true; re.shadowMap.type = T.PCFSoftShadowMap; re.shadowMap.autoUpdate = false; san.prepend(re.domElement);
const cv = re.domElement, sc = new T.Scene(), cam = new T.PerspectiveCamera(34, 1, .5, 60); sc.background = new T.Color('#050409');
const vl = (color, roughness = .9, metalness = 0, t) => new T.MeshStandardMaterial(Object.assign({ color, roughness, metalness }, t));
const tranh = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; return t; };
sc.add(new T.HemisphereLight('#4a5c9c', '#1a0a18', .045));
const den = new T.PointLight('#ffd9bf', 2.4, 7, 1.5); den.castShadow = true; den.shadow.mapSize.set(512, 512); den.shadow.camera.near = .08; den.shadow.camera.far = 9; den.shadow.bias = -.004; den.shadow.radius = 2; sc.add(den);
const quang = new T.Sprite(new T.SpriteMaterial({ blending: T.AdditiveBlending, depthWrite: false, map: tranh(128, 128, c => { const g = c.createRadialGradient(64, 64, 3, 64, 64, 64); g.addColorStop(0, '#fff4e6'); g.addColorStop(.16, 'rgba(255,190,160,.55)'); g.addColorStop(1, 'rgba(255,80,80,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }) })); quang.scale.setScalar(.5); sc.add(quang);
const denRa = new T.PointLight('#fff0e2', 1.6, 4.5, 1.4); sc.add(denRa);
const M = { an: new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), da: vl('#4b4356', .95, 0, { flatShading: true }), nen: vl('#6d5f66', 1), go: vl('#4a2f2a', .85), sat: vl('#8a90a0', .4, .75), toi: vl('#0b0810', 1), ngoc: new T.MeshStandardMaterial({ color: '#7fa6ff', roughness: .2, emissive: '#3d63d8', emissiveIntensity: .35, flatShading: true }) };
const mBay = new T.MeshBasicMaterial({ transparent: true, depthWrite: false, map: tranh(128, 128, c => { c.translate(64, 64); const g = c.createRadialGradient(0, 0, 4, 0, 0, 62); g.addColorStop(0, 'rgba(255,60,86,.75)'); g.addColorStop(1, 'rgba(224,30,60,0)'); c.fillStyle = g; c.fillRect(-64, -64, 128, 128); c.strokeStyle = '#ff9aa8'; c.lineWidth = 4; c.lineCap = 'round'; for (let i = 0; i < 7; i++) { const a = i * .9 + .3; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 22, Math.sin(a) * 22); c.lineTo(Math.cos(a + .3) * (36 + i % 3 * 7), Math.sin(a + .3) * (36 + i % 3 * 7)); c.stroke(); } }) });
const mNho = new T.MeshBasicMaterial({ color: '#2c3a6a', transparent: true, opacity: .42, depthWrite: false }), nap = new T.PlaneGeometry(1, 1).rotateX(-PI / 2);
// ba người đi nối nhau: Clevia cầm đèn, Luke, Leon (dựng ở nguoi.js)
const doan = ['clevia', 'luke', 'leon'].map(a => { const o = NGUOI3D.tao(a); sc.add(o.g); return o; }), [cl, lu, le] = doan, DOI = [[0, .16], [-.27, -.14], [.27, -.2]];
let nhay = false;
const xichM = new T.InstancedMesh(new T.TorusGeometry(.05, .016, 6, 12).scale(1.5, 1, 1), vl('#e3e8f2', .3, .6, { emissive: '#8fa0c8', emissiveIntensity: .35 }), 80); xichM.count = 0; xichM.frustumCulled = false; sc.add(xichM);
const vongSoi = new T.Mesh(new T.RingGeometry(.93, 1, 64).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: '#9cc4ff', transparent: true, opacity: 0, depthWrite: false })); vongSoi.position.y = .06; sc.add(vongSoi);
function taoQuy() {
  const g = new T.Group(), ao = new T.ConeGeometry(.36, 1, 11, 5, true), p = ao.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + Math.sin(i * 12.9) * .16; p.setXYZ(i, p.getX(i) * k, p.getY(i) + (p.getY(i) < -.4 ? Math.sin(i * 7) * .07 : 0), p.getZ(i) * k); } ao.computeVertexNormals(); const than = new T.Mesh(ao, vl('#15101c', .8, 0, { side: T.DoubleSide, flatShading: true })); than.position.y = .5; g.add(than);
  for (const x of [-1, 1]) { const m = new T.Mesh(new T.SphereGeometry(.055, 12, 8).scale(1.35, .7, .6), new T.MeshBasicMaterial({ color: new T.Color('#ff2440').multiplyScalar(2) })); m.position.set(x * .1, .68, .2); m.rotation.z = x * .35; g.add(m); }
  const s = new T.Sprite(new T.SpriteMaterial({ map: quang.material.map, color: '#ff2038', blending: T.AdditiveBlending, depthWrite: false, opacity: .75 })); s.scale.set(.85, .6, 1); s.position.set(0, .7, .28); g.add(s);
  const r = new T.Group(); for (let i = 0; i < 3; i++) for (let k = 0; k < 14; k++) { const a = k / 14 * 2 * PI, o = new T.Mesh(xichM.geometry, xichM.material); o.position.set(Math.cos(a) * (.36 - i * .07), .22 + i * .2 + Math.sin(a * 2 + i) * .04, Math.sin(a) * (.36 - i * .07)); o.rotation.set(k % 2 * PI / 2, -a + PI / 2, 0); r.add(o); } r.visible = false; g.add(r); g.userData.r = r; return g;
}

// ---------- dựng một tầng ----------
let s, W3, nho, nhoSo, thay, quyM = [], cuaM = {}, bayM = {}, vet = [], ban = true, chan = true, giu = null, boc = 0, nhac = {}, batDau = 0, tong = { buoc: 0, soi: 0, chet: 0 }, tang = 0;
const cho = (a, y = 0) => V(a % s.m.w, y, a / s.m.w | 0), P = V(0, 0, 0), C = V(0, 0, 0);
function tangMoi(t, seed) {
  if (W3) { sc.remove(W3); W3.traverse(o => { if (o.isInstancedMesh) o.dispose(); if (o.geometry && o.geometry !== nap && o.geometry !== xichM.geometry) o.geometry.dispose(); }); }
  tang = t; s = H.moi(t, seed); W3 = new T.Group(); sc.add(W3); cuaM = {}; bayM = {}; thay = new Set(); nhac = {}; const { w, h, o } = s.m, R = i => { const x = Math.sin(i * 127.1 + seed) * 43758.5453; return x - Math.floor(x); }, d = new T.Object3D(), them = (geo, mat, ds, bong = true) => { const m = new T.InstancedMesh(geo, mat, Math.max(1, ds.length)); m.count = ds.length; ds.forEach((f, i) => { d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1); f(d); d.updateMatrix(); m.setMatrixAt(i, d.matrix); }); m.castShadow = bong; m.receiveShadow = true; m.frustumCulled = false; W3.add(m); return m; };
  const chanSang = [], tuong = [], nen = [], da = [], ngoc = [], cot = [], ray = [], soi = [];
  for (let a = 0; a < o.length; a++) { const x = a % w, z = a / w | 0; if (o[a] === 1) { const thap = z > 0 && o[a - w] !== 1; tuong.push(d => { d.position.set(x, .42 + R(a) * .1, z); d.rotation.set((R(a * 4) - .5) * .16, 0, (R(a * 6) - .5) * .16); d.scale.set(1.04, .9 + R(a) * .3, 1.04); if (thap) { d.scale.y = .5; d.position.y = .16 + R(a) * .06; } }); if (thap) chanSang.push(d => { d.position.set(x, .45, z); d.scale.set(1, 1, 1); }); for (let i = 0; i < 4; i++) da.push(d => { const g = R(a * 3 + i) * 6.3; d.position.set(x + Math.cos(g) * .3, thap ? .18 + R(a + i * 9) * .2 : .35 + R(a + i * 9) * .55, z + Math.sin(g) * .3); d.scale.setScalar(.24 + R(a * 5 + i) * .22); d.rotation.set(g, g * 2, i); }); if (R(a * 11) < .13) for (let i = 0; i < 3; i++) ngoc.push(d => { d.position.set(x + (R(a + i) - .5) * .5, (thap ? .44 : .98) + R(a * 2 + i) * .1, z + (R(a * 7 + i) - .5) * .5); d.scale.set(.06, .16 + R(a + i * 3) * .1, .06); d.rotation.set((R(a + i) - .5), 0, (R(a * 4 + i) - .5)); }); } else if (o[a] !== 2) { nen.push(d => { d.position.set(x, -.1, z); }); if (R(a * 13) < .5) soi.push(d => { d.position.set(x + (R(a) - .5) * .7, .02, z + (R(a * 2) - .5) * .7); d.scale.setScalar(.05 + R(a * 9) * .05); d.rotation.set(a, a * 2, 0); });
      const dc = o[a - w] === 0 && o[a + w] === 0 && o[a - 1] === 1 && o[a + 1] === 1; if (dc && z % 4 < 3 && R(z >> 2 | x << 5) < .4) { for (const k of [-.2, .2]) ray.push(d => { d.position.set(x + k, .03, z); d.scale.set(.035, .05, 1); }); for (const k of [-.33, 0, .33]) cot.push(d => { d.position.set(x, .01, z + k); d.scale.set(.62, .035, .12); }); } if (dc && R(a * 17) < .16) for (const k of [-.42, .42]) cot.push(d => { d.position.set(x + k, .55, z); d.scale.set(.1, 1.15, .12); }); } }
  const hop = new T.BoxGeometry(1, 1, 1); them(hop, M.da, tuong); them(hop, M.an, chanSang); // tường phía trước hạ thấp cho thấy người, bóng vẫn đổ như tường cao
  them(new T.DodecahedronGeometry(1), M.da, da); them(new T.OctahedronGeometry(1), M.ngoc, ngoc, false); const nenM = them(new T.BoxGeometry(1, .2, 1), M.nen, nen, false); them(new T.DodecahedronGeometry(1), M.da, soi, false); them(hop.clone(), M.go, cot); them(hop.clone(), M.sat, ray, false);
  for (let i = 0; i < nen.length; i++) nenM.setColorAt(i, new T.Color().setScalar(.8 + R(i * 3) * .35));
  for (let a = 0; a < o.length; a++) { if (o[a] === 2) { const g = new T.Group(); g.position.copy(cho(a)); const v = new T.Mesh(new T.PlaneGeometry(1.4, 1.4).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: '#010103' })); v.position.y = -.7; g.add(v); for (const [x, z, r] of [[.5, 0, PI / 2], [-.5, 0, PI / 2], [0, .5, 0], [0, -.5, 0]]) { const m = new T.Mesh(new T.BoxGeometry(1, .7, .06), M.toi); m.position.set(x, -.36, z); m.rotation.y = r; g.add(m); const l = new T.Mesh(new T.BoxGeometry(1, .05, .09), M.go); l.position.set(x, .02, z); l.rotation.set(0, r + .06, 0); g.add(l); } W3.add(g); }
    if (o[a] === 3) { const g = new T.Group(); g.position.copy(cho(a)); const ngang = o[a - w] === 0 || o[a + w] === 0; if (!ngang) g.rotation.y = PI / 2; for (let i = 0; i < 6; i++) { const m = new T.Mesh(new T.CylinderGeometry(.03, .03, 1, 8), M.sat); m.position.set(-.42 + i * .168, .5, 0); m.castShadow = true; g.add(m); } for (const y of [.15, .9]) { const m = new T.Mesh(new T.BoxGeometry(1, .07, .07), M.sat); m.position.y = y; g.add(m); } const k = new T.Mesh(new T.BoxGeometry(.24, .26, .16), new T.MeshStandardMaterial({ color: '#c23048', emissive: '#e0304a', emissiveIntensity: .7, metalness: .3, roughness: .4 })); k.position.y = .55; g.add(k); W3.add(g); cuaM[a] = g; } }
  { const g = new T.Group(); g.position.copy(cho(s.m.ra)); const v = new T.Mesh(nap, new T.MeshBasicMaterial({ color: new T.Color('#fff0e2').multiplyScalar(1.5) })); v.position.y = .03; v.scale.set(.7, 1, .7); g.add(v); const c = new T.Mesh(new T.CylinderGeometry(.34, .42, 2.6, 24, 1, true), new T.MeshBasicMaterial({ transparent: true, opacity: .3, side: T.DoubleSide, depthWrite: false, blending: T.AdditiveBlending, map: tranh(4, 64, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#000'); g.addColorStop(1, '#ffe6d2'); c.fillStyle = g; c.fillRect(0, 0, w, h); }) })); c.position.y = 1.3; g.add(c); W3.add(g); denRa.position.copy(cho(s.m.ra, .9)); }
  nho = new T.InstancedMesh(nap, mNho, o.length); nho.count = 0; nho.frustumCulled = false; W3.add(nho);
  quyM.forEach(m => sc.remove(m)); quyM = s.m.quy.map(q => { const g = taoQuy(); g.position.copy(cho(q.a)); sc.add(g); return g; });
  P.copy(cho(s.a)); C.set(P.x, 0, s.m.h - 4.6); vet = [P.clone()]; giu = null; chan = false; datDoan(true); mat(); hud(); noi('luke', LOI.tang[t]); batDau = batDau || performance.now(); ban = bong = true;
}
let bong = true;
// ghi nhớ chỗ đã thấy: loang theo đường thẳng tầm đèn
function mat() { const { w, o } = s.m, d = H.kc(s.m, s.a, b => o[b] === 0 || o[b] === 2), O = new T.Object3D(); d.forEach((k, b) => { if (k >= 0 && k <= 5 && !thay.has(b)) { const x = b % w - s.a % w, z = (b / w | 0) - (s.a / w | 0); if (Math.hypot(x, z) > 3.6) return; thay.add(b); if (o[b] === 0) { O.position.set(b % w, .012, b / w | 0); O.updateMatrix(); nho.setMatrixAt(nho.count++, O.matrix); } } }); nho.instanceMatrix.needsUpdate = true; }
function veBay() { for (const a of s.lo) if (!bayM[a]) { const m = new T.Mesh(nap, mBay); m.position.copy(cho(a, .025)); m.rotation.y = a; W3.add(m); bayM[a] = m; m.scale.setScalar(.01); chay(350, t => m.scale.setScalar(.01 + .99 * t)); } for (const a in bayM) if (!s.lo.has(+a)) { W3.remove(bayM[a]); delete bayM[a]; } }
function datDoan(dau) { // đứng dọc theo vết vừa đi; đầu tầng chưa có vết thì đứng quây lại
  let con = 0, i = vet.length - 1, truoc = P; doan.forEach(({ g }, k) => { let can = k * .74 - con; while (can > 0 && i >= 0) { const l = truoc.distanceTo(vet[i]); if (l >= can) { truoc = truoc.clone().lerp(vet[i], can / l); con = k * .74; can = 0; } else { can -= l; truoc = vet[i]; con += l; i--; } } const q = k ? Math.max(0, Math.min(1, can / .74)) : vet.length < 2 ? 1 - Math.min(1, P.distanceTo(vet[0])) : 0; g.position.set(truoc.x + DOI[k][0] * q, 0, truoc.z + DOI[k][1] * q); });
  if (dau) doan.forEach(o => { o.cu = null; o.dich = o.quay = 0; });
  den.position.set(P.x + .12, 1.02, P.z); bong = true;
}
const vDen = V(0, 0, 0);

// ---------- vòng vẽ ----------
const TW = new Set(), chay = (ms, f, e = t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2) => new Promise(o => { const t0 = performance.now(), w = n => { const k = Math.max(0, Math.min(1, (n - t0) / ms)); f(e(k)); ban = true; if (k >= 1) { TW.delete(w); o(); } }; TW.add(w); }), nghi = ms => new Promise(o => setTimeout(o, ms));
let W = 1, Hh = 1, cuoi = 0, truocDo = 0, khoang = 11; const TAMDEN = [0, 3.4, 4.8, 6.4]; let tam = 6.4;
const chieu = v => { v.project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * Hh]; };
function doCo() { W = san.clientWidth; Hh = san.clientHeight; re.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); re.setSize(W, Hh, false); cam.aspect = W / Hh; cam.updateProjectionMatrix(); khoang = Math.max(6.6 / cam.aspect, 7.2) / 2 / Math.tan(17 * PI / 180); ban = true; }
function vong(n) {
  requestAnimationFrame(vong); TW.forEach(f => f(n)); if (!s) return;
  const dich = V(P.x, 0, Math.max(3.2, Math.min(s.m.h - 4.6, P.z))); if (C.distanceTo(dich) > .004) { C.lerp(dich, .12); ban = true; }
  const muc = TAMDEN[Math.max(0, s.den)]; if (Math.abs(tam - muc) > .01) { tam += (muc - tam) * .06; ban = true; }
  const dt = Math.min(60, n - truocDo); truocDo = n; let dong = false; for (const o of doan) if (o.nhip(dt, nhay)) dong = true; if (dong) ban = bong = true;
  if (n - cuoi > 90) ban = true; if (!ban) return; ban = false; cuoi = n;
  const nh = Math.sin(n / 130) * .05 + Math.sin(n / 47) * .03; den.distance = tam + 1.4; den.intensity = tam > .5 ? 2.2 * (1 + nh) : 0; quang.material.opacity = tam > .5 ? .8 + nh * 2 : 0; quyM.forEach((g, i) => { const q = s.m.quy[i]; g.userData.r.visible = q.troi > 0; g.children[3].material.opacity = (q.san ? 1 : .6) + nh; });
  cam.position.set(C.x, khoang * .9, C.z + khoang * .47); cam.lookAt(C.x, 0, C.z - .1); if (bong) { re.shadowMap.needsUpdate = true; bong = false; } cl.b.den.getWorldPosition(vDen); quang.position.copy(vDen); quang.position.y -= .06; NGUOI3D.DEN.value.copy(vDen); NGUOI3D.SANG.value = .62 + .3 * Math.min(1, tam / 6.4) * (1 + nh); re.render(sc, cam); datHud();
}
function datHud() {
  cam.updateMatrixWorld(); const p = chieu(cho(s.m.ra, .3)), le = 44, b = $('#ra2'), trong = p[0] > le && p[0] < W - le && p[1] > le + 20 && p[1] < Hh - le; b.hidden = chan && !s.xong || trong || s.xong; const g = Math.atan2(p[1] - Hh / 2, p[0] - W / 2), k = Math.min((W / 2 - le) / Math.max(1e-3, Math.abs(Math.cos(g))), (Hh / 2 - le - 18) / Math.max(1e-3, Math.abs(Math.sin(g)))); b.style.transform = `translate(${W / 2 + Math.cos(g) * k}px,${Hh / 2 + Math.sin(g) * k + 8}px)`; b.querySelector('svg').style.transform = `rotate(${g}rad)`;
  const t = $('#tay'); t.hidden = $('#mo').hidden === false || tong.buoc + s.buoc > 2 || s.thua; if (!t.hidden) { const q = chieu(V(P.x, .3, P.z)); t.style.transform = `translate(${q[0]}px,${q[1]}px)`; }
}
function hud() { $('#tang').textContent = 'Tầng ' + (tang + 1) + '/3'; $('#den').innerHTML = [0, 1, 2].map(i => `<i class="${i < s.den ? '' : 'tat'}"></i>`).join(''); $('#den').setAttribute('aria-label', 'Đèn còn ' + s.den + ' vạch'); const n = { luke: '∞', leon: s.xich, clevia: s.chia }, d = { luke: 0, leon: s.xich > 0 && H.dichXich(s).length, clevia: H.dichChia(s).length }; document.querySelectorAll('#nguoi button').forEach(b => { const a = b.dataset.a; b.querySelector('em').textContent = n[a]; b.classList.toggle('het', n[a] === 0); b.classList.toggle('dung', !!d[a]); }); }
function noi(ai, chu) { const p = $('#loi p'), b = document.createElement('b'); p.textContent = ''; b.textContent = NGUOI[ai][0] + ': '; b.style.color = NGUOI[ai][2]; p.append(b, chu); }
const motLan = (k, ai, chu) => { if (!nhac[k]) { nhac[k] = 1; noi(ai, chu); return true; } };

// ---------- diễn lại việc vừa xảy ra ----------
async function dien(ev, ms = 170, cao = 0) {
  const tu = P.clone(), toi = cho(s.a), dq = quyM.map(m => m.position.clone()), cu = s.m.quy.map(q => cho(q.a)); if (tu.distanceTo(toi) > .01) { vet.push(tu.clone()); if (vet.length > 8) vet.shift(); } const chamQuy = ev.includes('quy');
  await chay(ms, t => { P.lerpVectors(tu, toi, t); P.y = 0; datDoan(); nhay = cao > 0 && t < .95; if (cao) doan.forEach(o => o.g.position.y = Math.sin(t * PI) * cao); quyM.forEach((m, i) => { if (dq[i].distanceTo(cu[i]) < 1.6) m.position.lerpVectors(dq[i], cu[i], t); }); }, cao ? undefined : t => t);
  mat(); if (ev.includes('bay')) { keu('bay', .7); chopDo(); veBay(); noi('luke', LOI.bay[nhac.bay ? 1 : 0]); nhac.bay = 1; await nghi(260); }
  if (chamQuy) { keu('quy', 1); keu('tat', .5); chopDo(); if (!s.thua) noi('leon', LOI.quy); await nghi(320); } quyM.forEach((m, i) => m.position.copy(cho(s.m.quy[i].a))); bong = ban = true; hud();
  if (s.thua) return thua(); if (s.xong) return xuongTang();
  if (!chamQuy && !ev.includes('bay')) { const gan = s.m.quy.some(q => !q.troi && H.nhin(s, s.a, q.a) <= 5); if (gan && !nhac.gan) { nhac.gan = 1; giu = null; keu('quy', .5); motLan('quy', 'leon', LOI.thayQuy); } if (!gan) nhac.gan = 0; }
}
function chopDo() { doan.forEach(o => o.giat = 1); chay(650, t => $('#chop').style.opacity = .7 * (1 - t)); }
async function di(h) { if (chan || !s) return; const ev = H.buoc(s, h); if (!ev.length || ev[0] === 'tuong') return false; if (ev[0] === 'ho') { giu = null; noi('leon', s.xich ? LOI.ganHo : LOI.ganHoHet); return true; } if (ev[0] === 'cua') { giu = null; noi('clevia', s.chia ? LOI.ganCua : LOI.ganCuaHet); return true; } chan = true; keu('buoc', .28, .8 + Math.random() * .3); if (ev.length > 1) giu = null; await dien(ev); if (!s.thua && !s.xong) chan = false; return true; }
const VIEC = {
  async luke() { chan = true; const r = H.soi(s); lu.lam([-2.5, -.35], 900); keu('soi', .8); vongSoi.position.x = P.x; vongSoi.position.z = P.z; chay(700, t => { vongSoi.scale.setScalar(.3 + t * H.TAM); vongSoi.material.opacity = .85 * (1 - t); }); await nghi(180); veBay(); noi('luke', r.n ? LOI.soi(r.n) : LOI.soi0); await dien(r.quy ? ['quy'] : [], 200); },
  async leon() { const ds = H.dichXich(s); if (!s.xich) return noi('leon', LOI.xichHet); if (!ds.length) return noi('leon', LOI.xich0); chan = true; const g = d => H.nhin(s, s.a, d.a), d = ds.filter(x => x.loai === 'quy' && g(x) <= 2)[0] || ds.find(x => x.loai === 'ho') || ds.sort((a, b) => g(a) - g(b))[0], tu = V(le.g.position.x, .55, le.g.position.z), toi = cho(d.loai === 'ho' ? d.toi : d.a, .45); le.lam([-1.65, 0], 750, toi); keu('xich', .8);
    const ve = k => { const n = Math.ceil(tu.distanceTo(toi) / .12), o = new T.Object3D(), v = toi.clone().sub(tu).normalize(); xichM.count = Math.min(80, Math.floor(n * k)); for (let i = 0; i < xichM.count; i++) { o.position.lerpVectors(tu, toi, (i + .5) / n); o.position.y += Math.sin((i + .5) / n * PI) * .18; o.quaternion.setFromUnitVectors(V(1, 0, 0), v); o.rotateX(i % 2 * PI / 2 + .4); o.updateMatrix(); xichM.setMatrixAt(i, o.matrix); } xichM.instanceMatrix.needsUpdate = true; };
    await chay(260, ve); const ev = H.xich(s, d); noi('leon', d.loai === 'ho' ? LOI.xichHo : LOI.xichQuy); if (d.loai === 'quy') keu('khoa', .7); await dien(ev, d.loai === 'ho' ? 420 : 160, d.loai === 'ho' ? .7 : 0); xichM.count = 0; ban = true; },
  async clevia() { if (!s.chia) return noi('clevia', LOI.chiaHet); const ds = H.dichChia(s); if (!ds.length) return noi('clevia', LOI.chia0); chan = true; const g = cuaM[ds[0]]; cl.lam([-1.5, 0], 1000, g.position); keu('khoa', 1); await nghi(220); const ev = H.mo(s, ds[0]); keu('mo', .5); noi('clevia', LOI.chia); await chay(650, t => { g.position.y = -1.1 * t; bong = true; }); g.visible = false; await dien(ev, 60); }
};
async function lam(a) { if (chan || !s || s.thua || s.xong) return; giu = null; await VIEC[a](); if (!s.thua && !s.xong) { chan = false; hud(); } }
async function xuongTang() {
  chan = true; tong.buoc += s.buoc; tong.soi += s.soi; keu('ra', .7); await chay(900, t => { $('#ra').style.opacity = t; }); if (tang < 2) { tangMoi(tang + 1, hat()); chay(700, t => $('#ra').style.opacity = 1 - t); return; }
  const c = cuaToi(), g = Math.round((performance.now() - batDau) / 1000); ghi({ xong: true, lan: (c.lan || +c.xong || 0) + 1, giay: Math.min(c.giay || 1e9, g), buoc: Math.min(c.buoc || 1e9, tong.buoc) }); hien('Ra khỏi hầm rồi', 'Đường này chỉ có một lần. Lần sau xuống, hầm lại đổi lối.', [[Math.floor(g / 60) + ':' + String(g % 60).padStart(2, '0'), 'thời gian'], [tong.buoc, 'bước chân'], [tong.soi, 'lần Luke soi'], [tong.chet, 'lần tắt đèn']], 'Xuống hầm mới', () => { tong = { buoc: 0, soi: 0, chet: 0 }; batDau = 0; tangMoi(0, hat()); });
}
async function thua() { chan = true; tong.chet++; keu('tat', .9); await nghi(1500); hien('Đèn tắt rồi', 'Cậu vẫn ở tầng ' + (tang + 1) + ', nhưng lối đi sẽ đổi. Đi chậm lại, và để Luke soi trước chỗ hẹp.', [[s.buoc, 'bước đã đi'], [s.soi, 'lần Luke soi']], 'Thắp đèn đi lại', () => tangMoi(tang, hat())); }
function hien(t, p, so, nut, f) { $('#het h1').textContent = t; $('#het p').textContent = p; $('#het .so').innerHTML = so.map(a => `<div><b>${a[0]}</b><span>${a[1]}</span></div>`).join(''); $('#lai').textContent = nut; $('#lai').onclick = () => { $('#het').hidden = true; $('#ra').style.opacity = 0; f(); }; $('#het').hidden = false; $('#lai').focus(); }
let hatCo = +new URLSearchParams(location.search).get('seed') || 0; const hat = () => hatCo ? hatCo++ : 1 + Math.random() * 1e6 | 0;

// ---------- tay, chuột, phím ----------
const anh = a => `url(${GOC}anh/card-${a}.webp)`;
for (const a in NGUOI) { const b = document.createElement('button'), [t, v, c] = NGUOI[a]; b.dataset.a = a; b.style.cssText = `background-image:${anh(a)};--c:${c}`; b.innerHTML = `<em></em><span><b>${t}</b>${v}</span>`; b.onclick = () => lam(a); $('#nguoi').append(b); }
document.querySelectorAll('dt[data-a]').forEach(d => d.style.backgroundImage = anh(d.dataset.a));
const huong = (x, y) => { const p = chieu(V(P.x, .2, P.z)), dx = x - p[0], dy = y - p[1], n = dx > 0 ? 1 : 3, d = dy > 0 ? 2 : 0; if (Math.hypot(dx, dy) < 16) return []; return Math.abs(dx) > Math.abs(dy) ? [n].concat(Math.abs(dy) > Math.abs(dx) * .35 ? d : []) : [d].concat(Math.abs(dx) > Math.abs(dy) * .35 ? n : []); };
const mo1 = h => { const k = s.m.o[s.a + H.HUONG[h][0] + H.HUONG[h][1] * s.m.w]; return k === 0; };
async function nhip() { if (boc) return; boc = 1; while (giu) { if (chan) { await nghi(30); if (s.thua || s.xong) break; continue; } const ds = typeof giu === 'number' ? [giu] : huong(giu.x, giu.y); if (!ds.length) { await nghi(40); continue; } const h = ds.find(mo1); if (await di(h === undefined ? ds[0] : h) === false) await nghi(60); } boc = 0; }
const td = e => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
cv.addEventListener('pointerdown', e => { if (!s || !$('#mo').hidden) return; try { cv.setPointerCapture(e.pointerId); } catch (x) {} giu = td(e); nhip(); }); cv.addEventListener('pointermove', e => { if (giu && typeof giu === 'object') giu = td(e); }); for (const k of ['pointerup', 'pointercancel']) cv.addEventListener(k, () => giu = null);
const PHIM = { ArrowUp: 0, ArrowRight: 1, ArrowDown: 2, ArrowLeft: 3, w: 0, d: 1, s: 2, a: 3 };
addEventListener('keydown', e => { if (!s || !$('#mo').hidden || !$('#het').hidden) return; if (e.key in PHIM) { e.preventDefault(); if (e.repeat) return; giu = PHIM[e.key]; if (chan) return nhip(); nhip(); } const i = '123'.indexOf(e.key); if (i >= 0 && e.key.length === 1 && !e.repeat) lam(Object.keys(NGUOI)[i]); }); addEventListener('keyup', e => { if (giu === PHIM[e.key]) giu = null; }); addEventListener('blur', () => giu = null);
if (new URLSearchParams(location.search).has('game')) document.querySelectorAll('.ve').forEach(a => a.hidden = false); // mở từ sảnh game thì có đường về
document.addEventListener('gesturestart', e => e.preventDefault()); cv.addEventListener('contextmenu', e => e.preventDefault());
new ResizeObserver(doCo).observe(san); doCo(); tangMoi(0, hat()); batDau = 0; requestAnimationFrame(vong);
$('#vao').onclick = () => { moTieng(); if (AC) AC.resume(); batDau = performance.now(); $('#mo').hidden = true; ban = true; };
window.THU = { doan, get s() { return s; }, get chan() { return chan; }, di, lam, tangMoi, tam: () => tam, cho: () => chieu(V(P.x, .2, P.z)) }; // cho máy thử
}
