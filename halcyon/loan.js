


window.LOAN = (() => {
const C = CHOI, S = DAU, D = DC, { T, V, K } = C, PI = Math.PI, X = () => DEM.X, sv = () => window.TRUYEN?.s || {}, luu = () => X().luu(), B = c => ['bien', c], W = x => C.X0 + x;
const GIA = 3, VUN = 2; // ba vụn một mảnh, mỗi trận được hai vụn

const CHO = [[126.6, 98.7], [79.8, 59.1], [162.6, 57.4], [37, 38.5], [105, 59.1], [123.9, 14], [34.8, 113]];

const SUC = { riina: .74, noah: .62, selina: .82, dante: 1.01, gerald: .84, noel: .91, joel: .94, edgar: .94, vesper: .72, sora: .81, mary: .87, viktor: .76, lysandra: .66, kaiden: .86, nipharie: .72 };
const AI = ['mary', 'gerald', 'sora', 'riina', 'viktor', 'noel', 'selina', 'dante', 'vesper', 'joel', 'nipharie', 'noah', 'kaiden', 'lysandra', 'edgar'];
const api = { GIA, VUN, CHO, SUC, AI, theo: -1 };

const vong = () => sv().vong || 0, xem = () => { const s = sv(); if (!s.loan || s.loan.vong !== vong()) s.loan = { vong: vong(), ha: [] }; return s.loan; };
const moDuoc = () => !!(sv().buoc === 'tudo' && !sv().sang && !C.ngay);

function dem() { const v = vong(), n = CHO.length; return [v % n, (v + 3) % n].map((c, i) => { const [x, z] = X().trong1(W(CHO[c][0]), CHO[c][1], .8); return { i, c, k: AI[(v * 2 + i) % AI.length], x, z, khu: C.H.ten(x, z) }; }); }
const con = () => moDuoc() ? dem().filter(o => !xem().ha.includes(o.i)) : [];


const TO = 1.58, BONG = {}, tam = new T.Color('#1b1230'), sang = new T.Color('#6c5696');
function bong(k, khoa = k) { // khoa: thân riêng cho chỗ khác dùng (tháp), khỏi giành với Core đang đứng ngoài phố
  if (BONG[khoa]) return BONG[khoa]; const o = BONG[khoa] = X().thanhCore(k, '#ff4f66'), da = new Set(); o.ten = 'loan:' + khoa; o.b.mt.visible = false; o.g.scale.setScalar(TO);
  o.g.traverse(m => { const g = m.geometry, a = g?.attributes.mau; if (a && !da.has(g)) { da.add(g); for (let i = 0; i < a.count; i++) { const l = Math.pow(.3 * a.getX(i) + .55 * a.getY(i) + .15 * a.getZ(i), .9) * .78; a.setXYZ(i, tam.r + (sang.r - tam.r) * l, tam.g + (sang.g - tam.g) * l, tam.b + (sang.b - tam.b) * l); } a.needsUpdate = true; } const u = m.material?.uniforms?.uVien; if (u) u.value.set('#ff4a6a'); });
  return o;
}


const nen = f => K.tranh(256, 256, f);
const TAM = nen(x => { // vết nứt toả từ giữa
  let h = 11; const r = () => (h = h * 16807 % 2147483647) / 2147483647, g = x.createRadialGradient(128, 128, 8, 128, 128, 126); g.addColorStop(0, 'rgba(255,90,100,.85)'); g.addColorStop(.35, 'rgba(190,30,60,.4)'); g.addColorStop(1, 'rgba(120,10,40,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); x.lineCap = 'round';
  for (let i = 0; i < 13; i++) { let a = i / 13 * 2 * PI + r() * .3, u = 128, v = 128, w = 6; const n = 5 + r() * 3; for (let j = 0; j < n; j++) { const l = 11 + r() * 9; a += (r() - .5) * .9; const p = u + Math.cos(a) * l, q = v + Math.sin(a) * l; for (const [m, d] of [['rgba(255,70,90,.55)', w * 2.2], ['#ffd9c8', w * .55]]) { x.strokeStyle = m; x.lineWidth = d; x.beginPath(); x.moveTo(u, v); x.lineTo(p, q); x.stroke(); } u = p; v = q; w *= .78; } }
});
const COT = K.tranh(64, 256, x => { const d = x.createImageData(64, 256); for (let j = 0; j < 256; j++) for (let i = 0; i < 64; i++) { const u = Math.abs(i - 31.5) / 31.5, k = Math.pow(1 - u, 2.2) * Math.pow(j / 255, .8), o = (j * 64 + i) * 4; d.data[o] = 255; d.data[o + 1] = 60 + 150 * Math.pow(1 - u, 7); d.data[o + 2] = 80 + 110 * Math.pow(1 - u, 7); d.data[o + 3] = 235 * k; } x.putImageData(d, 0, 0); });
function dungCho() {
  const g = new T.Group(), dat = new T.Mesh(new T.PlaneGeometry(6.4, 6.4).rotateX(-PI / 2), new T.MeshBasicMaterial({ map: TAM, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })), vong1 = new T.Mesh(new T.RingGeometry(2.05, 2.14, 48).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: '#ff6a78', transparent: true, opacity: .7, depthWrite: false }));
  dat.position.y = .115; vong1.position.y = .12; const cot = new T.Mesh(new T.PlaneGeometry(2.6, 34).translate(0, 17, 0), new T.MeshBasicMaterial({ map: COT, transparent: true, opacity: .75, depthWrite: false, fog: false, side: T.DoubleSide, blending: T.AdditiveBlending }));
  const da = []; for (let i = 0; i < 9; i++) { const r = .07 + (i * 7 % 5) * .025, m = new T.Mesh(new T.DodecahedronGeometry(r, 0), new T.MeshBasicMaterial({ color: i % 3 ? '#2a1c30' : '#5a2338' })); da.push(m); g.add(m); } g.add(dat, vong1, cot); g.visible = false; C.sc.add(g); return Object.assign(g, { dat, vong1, cot, da });
}
let bay = []; const HINH = []; // bay: các chỗ đang bày đêm nay {…, o: thân, g: cột sáng, cho: lúc đổi điệu bộ}
function don() { for (const b of bay) { S.xuong(b.o); b.o.g.visible = false; b.g.visible = false; } bay = []; }
function rai() { don(); con().forEach((c, j) => { const o = bong(c.k), g = HINH[j] || (HINH[j] = dungCho()); g.position.set(c.x, 0, c.z); S.len(o, c.x, c.z, 0); o.g.visible = false; bay.push({ ...c, o, g, cho: 1 }); }); if (!con().some(c => c.c === api.theo)) api.theo = -1; }

const P = C.P, it = matchMedia('(prefers-reduced-motion:reduce)'); let ram = 0;
api.nhip = (dt, n) => {
  if (!bay.length) return; const an = !moDuoc() || C.trong || S.dang || window.VAN?.dang || window.VET?.dang; if (an) { for (const b of bay) { b.g.visible = false; if (!S.dang || S.dang.dich !== b.o) b.o.g.visible = false; } return; }
  ram -= dt; for (const b of bay) {
    const d = Math.hypot(b.x - P.x, b.z - P.z), { g, o } = b; g.visible = d < 88; o.g.visible = d < 45; if (!g.visible) continue; const c = C.cam.position; g.cot.rotation.y = Math.atan2(c.x - b.x, c.z - b.z); g.cot.material.opacity = it.matches ? .7 : .62 + .2 * Math.sin(n / 260) + .06 * Math.sin(n / 47); if (d > 45) continue;
    const k = it.matches ? 0 : n; g.vong1.scale.setScalar(1 + .07 * Math.sin(k / 320)); g.dat.material.opacity = .8 + .2 * Math.sin(k / 210); g.da.forEach((m, i) => { const a = i / 9 * 2 * PI + k / 2600 * (i % 2 ? 1 : .7), r = 1.45 + (i * 5 % 4) * .28; m.position.set(Math.cos(a) * r, .5 + (i * 3 % 5) * .34 + Math.sin(k / 500 + i * 2) * .14, Math.sin(a) * r); m.rotation.set(k / 900 + i, k / 1100, 0); });
    const v = S.vai.get(o); if (v) { if (d < 7) S.quayMat(o, P); else v.q = .3 * Math.sin(k / 1400); } b.cho -= dt; if (b.cho < 0 && !it.matches) { b.cho = 2.2 + Math.random() * 1.6; o.lam([-2.5, .55], 620); if (d < 16) { C.xi(190, .16 * (1 - d / 16), .5, .7); C.tungBui(b.x, 0, b.z, 6, .9); } }
    if (d < 20 && ram < 0) { ram = 1.15; C.not(62, .1 * (1 - d / 20), .7, 48); }
    if (d < 9 && !sv().loanBiet && !C.khoa && !C.noi) lanDau(b);
  }
};
const lanDau = b => X().canh(async () => { sv().loanBiet = 1; luu(); S.quayMat(C.ba[C.hang[0]], b.o); C.dung(); await X().noi([B('Mặt đường rung lên từng nhịp. Một cột sáng đỏ dựng thẳng lên trời.'), ...X().loc([['clevia', 'To quá… Mà dáng nó giống người ghê anh.'], ['luke', 'Mấy con Core bình thường đâu có như vậy.'], ['leon', 'Nổi loạn rồi, đánh lẹ lên.']])]); S.quayMat(C.ba[C.hang[0]], b.o); });


api.gan = (thu, r) => { if (r || !moDuoc()) return; for (const b of bay) thu(b.x, b.z, 2.5, 1.9, 'Vào đánh', () => danh(b), .8); };
const danh = b => X().canh(async () => {
  const s = sv(), k = b.k, the = D.LEO.thuPham(2, D.LEO.hopThe(D.LEO.THE_DICH, k)), suc = SUC[k] * (s.loanThang ? 1 : .88); s.loanBiet = 1; api.cuoi = { k, the, suc };
  C.dung(); S.quayMat(b.o, P); b.o.lam([-2.5, .6], 700); C.not(95, .16, 1.3, 60); C.xi(170, .4, .8, .6); await S.cho(650); b.o.g.scale.setScalar(C.cam.aspect < .8 ? 1.22 : 1.45); const t = await S.danh({ dich: b.o, dang: k, trum: true, ten: 'Core dáng ' + D.CHARS[k].ten, mau: '#ff5a6e', k: suc, the, canh: 'lang', cho: b.khu, x: b.x, z: b.z + .2, huongDan: false });
  b.o.g.scale.setScalar(TO); if (!t) { await X().thua(); return; }
  xem().ha.push(b.i); s.loanThang = (s.loanThang || 0) + 1; window.SUU?.core(k); s.vun = (s.vun || 0) + VUN; if (api.theo === b.c) api.theo = -1; luu(); S.xuong(...C.hang.map(a => C.ba[a])); const [x, z] = X().trong1(b.x, b.z + 1, .5); C.den(x, z); C.tha1(.8); b.o.g.visible = false; b.g.visible = false; bay = bay.filter(q => q !== b); X().viecTuDo();
  const nhieu = s.vun >= GIA; await X().noi([B(`Cột sáng tắt. Giữa vết nứt còn ${VUN} mẩu vụn ấm, nhận được ${VUN} vụn Core. Đang có ${s.vun}.`), ...(nhieu || s.loanThang === 1 ? [B(`Cứ ${GIA} vụn Core thì đổi được một mảnh chân dung của người mình chọn, ở cái khung trong Lantern Inn.`)] : []), ...X().tangThe(X().theLa(), 'Dưới lớp đá vỡ có một lá bài úp: ')]); window.TUI?.cham();
});


api.ghim = () => con().map(c => ({ c: c.c, x: c.x, z: c.z, ten: 'Core dáng ' + D.CHARS[c.k].ten, khu: c.khu, theo: api.theo === c.c }));
api.chi = c => { api.theo = api.theo === c ? -1 : c; X().viecTuDo(); return api.theo === c; };
api.viec = () => { const c = con().find(c => c.c === api.theo); return c ? [`Core nổi loạn ở ${c.khu}`, c.x, c.z + 1.6] : null; };
api.bao = () => { const l = con().map(c => c.khu); if (l.length) { C.hienTen('Core nổi loạn: ' + l.join(', ')); C.not(74, .14, 1.4, 55); } };
return Object.defineProperty(Object.assign(api, { rai, don, dem, con, xem, bong, danh }), 'bay', { get: () => bay });
})();
