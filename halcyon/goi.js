

window.GOI = (() => {
const C = CHOI, S = DAU, T = C.T, H = C.H, PI = Math.PI;

const MAT = { riina: { xa: 6.4, nua: .5, quet: .85, nhip: .55, mau: '#ff5f66' }, noah: { xa: 6.6, nua: .46, quet: .8, nhip: .5, mau: '#ff5f66' }, faye: { xa: 6, nua: .55, quet: .9, nhip: .7, mau: '#ffb061' }, bgO: { xa: 4.8, nua: .5, quet: .7, nhip: .35, mau: '#d9d2cb' }, bgS: { xa: 4.8, nua: .5, quet: .7, nhip: .35, mau: '#d9d2cb' } };
const thay = {}, quat = {}, api = { mu: false, MAT }; let gio = 0, nghi = 0;
function dungQuat(k, m = MAT[k]) {
  const n = 22, v = [0, 0, 0], r = [0], g = new T.BufferGeometry(), ix = []; for (let i = 0; i <= n; i++) { const a = -m.nua + 2 * m.nua * i / n; v.push(Math.sin(a) * m.xa, 0, Math.cos(a) * m.xa); r.push(1); if (i) ix.push(0, i, i + 1); }
  g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('r', new T.Float32BufferAttribute(r, 1)); g.setIndex(ix);
  const o = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { c: { value: new T.Color(m.mau) }, k: { value: 0 }, t: { value: 0 } }, vertexShader: 'attribute float r; varying float vR; void main(){ vR = r; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform vec3 c; uniform float k, t; varying float vR; void main(){ float vong = smoothstep(.06, 0., abs(fract(vR * 3. - t * .35) - .5) - .42); float a = .2 * (1. - vR * .55) + .22 * smoothstep(.95, 1., vR) + .07 * vong; gl_FragColor = vec4(mix(c, vec3(1., .2, .2), k), a * (1. + k * 1.6)); }' }));
  o.position.y = .12; o.renderOrder = 3; o.visible = false; C.sc.add(o); return o;
}
const dau = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.beginPath(); x.arc(64, 64, 54, 0, 7); x.fillStyle = '#fff5ea'; x.fill(); x.lineWidth = 8; x.strokeStyle = '#7a1526'; x.stroke(); x.fillStyle = '#b3152c'; x.beginPath(); x.moveTo(53, 26); x.lineTo(75, 26); x.lineTo(70, 76); x.lineTo(58, 76); x.fill(); x.beginPath(); x.arc(64, 94, 9, 0, 7); x.fill(); const o = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(c), depthTest: false, transparent: true, fog: false })); o.renderOrder = 20; o.visible = false; C.sc.add(o); return o; })();
const conNhin = k => !!MAT[k] && !DEM.roi(k) && DEM.so(k).goi !== DEM.dem(); // đêm nay chưa gọi, chưa đấu
function thongThoang(a, b) { const d = Math.hypot(b.x - a.x, b.z - a.z); for (let l = .7; l < d - .4; l += .25) { const x = a.x + (b.x - a.x) * l / d, z = a.z + (b.z - a.z) * l / d; if (C.K.chan.some(([p, q, r, s]) => x > p && x < r && z > q && z < s)) return false; } return true; }
function trongTam(k, p, q) { const m = MAT[k], dx = C.P.x - p.x, dz = C.P.z - p.z, d = Math.hypot(dx, dz); if (C.P.y > 2 || d > (H.trongCo(C.P.x, C.P.z) ? 2 : m.xa)) return false; let a = Math.atan2(dx, dz) - q; a = Math.atan2(Math.sin(a), Math.cos(a)); return Math.abs(a) < m.nua && thongThoang(p, C.P); }
api.con = conNhin; api.dungQuat = dungQuat; api.thongThoang = thongThoang; api.trongTam = trongTam; api.huong = (k, goc) => goc + Math.sin(gio * MAT[k].nhip + k.length) * MAT[k].quet;
api.tat = () => { for (const k in quat) quat[k].visible = false; };
api.nhip = dt => {
  gio += dt; const X = DEM.X; if (C.khoa || C.noi) { nghi = Math.max(nghi, .8); return; } nghi -= dt;
  for (const k in MAT) { const v = S.vai.get(DEM.o[k]), q = quat[k] || (quat[k] = dungQuat(k)); if (!v || !DEM.o[k].g.visible || v.den || api.mu || !conNhin(k)) { q.visible = false; thay[k] = 0; continue; }
    q.visible = true; q.position.x = v.p.x; q.position.z = v.p.z; q.rotation.y = v.q; q.material.uniforms.t.value = gio; const d = Math.hypot(v.p.x - C.P.x, v.p.z - C.P.z);
    if (!X.s.dayNhin && d < 11 && C.P.y < 2 && thongThoang(v.p, C.P)) { X.s.dayNhin = 1; X.luu(); X.canh(async () => { C.dung(); await X.noi(X.loc([['luke', 'Người kia đang ngó quanh. Lọt vào tầm mắt là bị gọi lại đó.'], ['leon', 'Không muốn đấu thì vòng ra sau lưng.'], ['clevia', 'Nấp trong cỏ cao cũng được ạ.']])); }); return; }
    thay[k] = nghi < 0 && trongTam(k, v.p, v.q) ? (thay[k] || 0) + dt / .4 : Math.max(0, (thay[k] || 0) - dt * 2); q.material.uniforms.k.value = Math.min(1, thay[k]); if (thay[k] >= 1) { thay[k] = 0; goi(k); return; } }
};

const choDung = (x, z) => { const P = C.P, a0 = Math.atan2(x - P.x, z - P.z), ban = C.hang.slice(1).map(k => C.ba[k].g.position); for (const g of [0, .5, -.5, 1, -1, 1.5, -1.5, 2, -2]) { const u = P.x + Math.sin(a0 + g) * 1.35, v = P.z + Math.cos(a0 + g) * 1.35; if (C.trong0(u, v) && ban.every(q => Math.hypot(q.x - u, q.z - v) > .85)) return [u, v]; } return [x, z]; };
const goi = k => DEM.X.canh(async () => {
  const X = DEM.X, n = DEM.o[k], [x0, z0] = DEM.CHO[k], P = C.P; api.tat(); C.dung(); n.ngoi = 0; if (k === 'riina') S.len(n, x0, z0 + .25, n.dich); S.quayMat(n, P); DEM.so(k).goi = DEM.dem(); api.vua = k;
  const p = n.g.position; dau.visible = true; dau.position.set(p.x, 1.75, p.z); C.not(880, .09, .22, 1320); C.not(1320, .07, .2, 1320, .1); for (let i = 0; i < 9; i++) { const f = Math.min(1, i / 4); dau.scale.setScalar(.62 * (f < 1 ? f * 1.25 : 1)); await new Promise(r => setTimeout(r, 55)); } dau.visible = false;
  const d = Math.hypot(P.x - p.x, P.z - p.z), f = Math.max(0, d - 1.35) / (d || 1), [x, z] = choDung(p.x + (P.x - p.x) * f, p.z + (P.z - p.z) * f); if (k === 'noah') S.di(DEM.o.noel, x + (x0 > P.x ? .8 : -.8), z - .5, 3.1); await S.di(n, x, z, 3.1); S.quayMat(n, P); if (k === 'noah') S.quayMat(DEM.o.noel, P); C.ba[C.hang[0]].dich = Math.atan2(x - P.x, z - P.z);
  await DEM.goiToi(k); X.luu();

  if (!DEM.roi(k) && n.g.visible && S.vai.has(n)) { const ve = [S.di(n, x0, z0 + (k === 'riina' ? .25 : 0), 1.6)]; if (k === 'noah') ve.push(S.di(DEM.o.noel, ...DEM.CHO.noel, 1.6)); Promise.all(ve).then(() => { if (k === 'riina' && !DEM.roi(k) && S.vai.has(n) && !S.dang && !VAN.dang && !C.ngay) { n.ngoi = 1; S.len(n, x0, z0, 0, .42); } }); }
});
return api;
})();
