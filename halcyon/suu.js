


window.BAC = (() => {
const C = CHOI, S = DAU, D = DC, { T, P } = C, X = () => DEM.X, sv = () => window.TRUYEN?.s || {}, luu = () => X().luu(), W = x => C.X0 + x, B = c => ['bien', c], BA3 = ['luke', 'leon', 'clevia'], VUN = 4;
const SUC = { luke: .95, leon: .72, clevia: 1 }, moDuoc = () => sv().buoc === 'tudo' && !sv().sang && !C.ngay, coDem = v => v > 0 && ((v * 2654435761 >>> 0) % 1000) < 340;

function xem() {
  const s = sv(), v = s.vong || 0; if (!moDuoc() || !coDem(v)) return null; if (s.bac?.vong !== v) { const thieu = BA3.filter(k => ['artos', 'kd'].some(b => !TU.co(k, b))), ds = thieu.length ? thieu : BA3; s.bac = { vong: v, k: ds[v % ds.length], c: (v + 5) % LOAN.CHO.length, xong: 0 }; luu(); } return s.bac;
}
const choBac = () => { const b = xem(); return X().trong1(W(LOAN.CHO[b.c][0]), LOAN.CHO[b.c][1], .9); };
const THAN = {}, toi = new T.Color('#2f3748'), sang = new T.Color('#cfd8ea');
function than(k) { // thân bạc: nhuộm lại màu theo độ sáng, bỏ mặt
  if (THAN[k]) return THAN[k]; const o = THAN[k] = X().thanhCore(k, '#eef4ff'), da = new Set(); o.ten = 'bac:' + k; o.b.mt.visible = false;
  o.g.traverse(m => { const g = m.geometry, a = g?.attributes.mau; if (a && !da.has(g)) { da.add(g); for (let i = 0; i < a.count; i++) { const l = Math.min(1, .16 + .9 * (.3 * a.getX(i) + .55 * a.getY(i) + .15 * a.getZ(i))); a.setXYZ(i, toi.r + (sang.r - toi.r) * l, toi.g + (sang.g - toi.g) * l, toi.b + (sang.b - toi.b) * l); } a.needsUpdate = true; } const u = m.material?.uniforms?.uVien; if (u) u.value.set('#ffffff'); }); return o;
}
let bay = null, quang = null, doi = 0;
function don() { if (!bay) return; S.xuong(bay.o); bay.o.g.visible = false; if (quang) quang.visible = false; bay = null; }
function rai() { don(); const b = xem(); if (!b || b.xong) return; const o = than(b.k), [x, z] = choBac(); S.len(o, x, z, 0); o.g.visible = false; bay = { o, x, z, k: b.k, khu: C.H.ten(x, z) }; }
function nhip(dt, n) {
  if (!bay) return; if (!moDuoc()) return don(); const { o } = bay, an = C.trong || S.dang || window.VAN?.dang || window.VET?.dang; if (an) { if (S.dang?.dich !== o && (C.trong || window.VAN?.dang || window.VET?.dang)) o.g.visible = false; if (quang) quang.visible = false; return; }
  const p = o.g.position, xa = Math.hypot(p.x - P.x, p.z - P.z); o.g.visible = xa < 45; if (!o.g.visible) { if (quang) quang.visible = false; return; } if (!S.vai.has(o)) S.len(o, bay.x, bay.z, 0);
  if (!quang) { quang = new T.Group(); const q = S.dom('#a8c4ff', 2.6); q.position.y = .8; q.material.opacity = .2; quang.add(q); for (let i = 0; i < 6; i++) { const h = S.dom('#ffffff', .22); quang.add(h); } C.sc.add(quang); } quang.visible = true; quang.position.copy(p); quang.children.forEach((h, i) => { if (!i) return; const a = i + n / 900; h.position.set(Math.cos(a) * .7, .3 + (n / 1600 + i * .17) % 1 * 1.4, Math.sin(a) * .7); });
  doi -= dt; if (xa < 4) { S.quayMat(o, P); } else if (doi < 0 && !C.khoa) { doi = 3 + Math.random() * 2; const [x, z] = X().trong1(bay.x + (Math.random() - .5) * 4, bay.z + (Math.random() - .5) * 4, .5); S.di(o, x, z, 1); }
}
const danh = () => X().canh(async () => {
  const b = bay, s = sv(), { o, k } = b; C.dung(); S.di(o, o.g.position.x, o.g.position.z); S.quayMat(o, P); [1320, 1760, 2093].forEach((f, i) => C.not(f, .05, .5, f, i * .12)); await X().noi([B(`Nó mang dáng ${D.CHARS[k].ten}, mà cả người ánh lên như bạc. Không gầm, cũng không lùi.`)]); const p = o.g.position, x = p.x, z = p.z;
  const t = await S.danh({ dich: o, dang: k, trum: true, ten: 'Core bạc dáng ' + D.CHARS[k].ten, mau: '#dfe8ff', k: SUC[k], the: D.LEO.thuPham(2, D.LEO.hopThe(D.LEO.THE_DICH, k)), canh: 'lang', cho: b.khu, x, z: z + .2, huongDan: false }); if (!t) { await X().thua(); return; }
  s.bac.xong = 1; s.bacThang = (s.bacThang || 0) + 1; SUU.core(k); S.xuong(...C.hang.map(a => C.ba[a])); don(); const [u, v] = X().trong1(x, z + 1, .5); C.den(u, v); C.tha1(.8); const con = ['kd', 'artos'].filter(q => !TU.co(k, q)); let l; if (con.length) l = TU.nhan(k, con[0]); else { s.vun = (s.vun || 0) + VUN; l = [B(`Nhận được ${VUN} vụn Core. Đang có ${s.vun}.`)]; } luu(); await X().noi([B('Lớp bạc rơi xuống như tro, để lại một thứ gấp gọn gàng.'), ...l]); X().viecTuDo(); window.TUI?.cham();
});
const gan = (thu, r) => { if (r || !bay || !moDuoc()) return; const p = bay.o.g.position; thu(p.x, p.z, 1.7, 1.7, 'Lại gần', danh, .7); };
const bao = () => { if (bay) { const k = bay.khu; setTimeout(() => { if (bay && !C.trong) C.hienTen('Có ánh bạc ở ' + k); }, 3600); } };
return { coDem, xem, rai, don, nhip, gan, bao, danh, VUN, get bay() { return bay; } };
})();

window.SUU = (() => {
const C = CHOI, D = DC, { el } = BAI, X = () => DEM.X, sv = () => window.TRUYEN?.s || {}, B = c => ['bien', c], $ = q => document.querySelector(q);
const suu = () => { const s = sv(), u = s.suu || (s.suu = {}); for (const k of ['the', 'core', 'mau']) u[k] = u[k] || {}; u.moc = u.moc || []; return u; };
const core = k => { suu().core[k] = 1; X().luu(); };
const VK = Object.keys(D.WEAPONS).filter(w => !D.WEAPONS[w].users), THE = [...new Set([...D.LEO.THE, ...CAO.TAM.map(k => CAO.AI[k].bo[0])])], NGUOI = [...new Set(['luke', 'leon', 'clevia', ...Object.keys(DOI.KY)])], CORE = [...new Set([...LOAN.AI, 'luke', 'leon', 'clevia', 'sylvie'])];

const MAU = {
  dau: ['Core đầu tiên', s => s.buoc === 'tudo', ['Một đứa trẻ ngồi xổm bên vệ đường.', 'Con vật nằm trong lòng nó vẫn còn thở.', 'Có ai đó vỗ tay.']],
  ham: ['Hầm mỏ', s => s.vet?.ham?.xong, ['Cả bọn rủ nó chơi trốn tìm.', 'Nó trốn giỏi lắm. Trốn tới lúc trời tối hẳn.', 'Không có ai đi tìm.']],
  ks: ['Khách sạn', s => s.vet?.ks?.xong, ['Con chó của nó chết.', 'Hôm sau có một con y hệt.', 'Ai cũng bảo vẫn là con cũ.']],
  bv: ['Bệnh viện', s => s.vet?.bv?.xong, ['Nó rẽ vào phố, cả phố ngừng nói một nhịp.', 'Nó hỏi.', 'Ai cũng bảo có gì đâu.']],
  ...Object.fromEntries([1, 3, 5, 7].map(i => ['t' + i, [`Tháp đen, tầng ${i}`, s => s.leo?.xong?.[i], () => { const t = TANG.TRUM[i]; return (typeof t === 'function' ? t() : t)[2]; }]])) };

function capNhat() { const s = sv(), u = suu(); for (const k in C.kho.the) if (C.kho.the[k] > 0) u.the[k] = 1; for (const k in MAU) if (MAU[k][1](s)) u.mau[k] = 1; for (const [i, k] of [[1, 'riina'], [3, 'sylvie'], [5, 'leon'], [7, s.nv]]) if (s.leo?.xong?.[i]) u.core[k] = 1; return u; }
function dem() { const u = capNhat(), co = DOI.co(); return [['nguoi', 'Người', NGUOI.filter(k => co.includes(k)), NGUOI], ['vk', 'Vũ khí', VK.filter(k => u.the[k]), VK], ['the', 'Thẻ chức năng', THE.filter(k => u.the[k]), THE], ['core', 'Core đã hạ', CORE.filter(k => u.core[k]), CORE], ['mau', 'Mẩu ký ức', [...Object.keys(MAU).filter(k => u.mau[k]), ...Object.keys(DOI.KY).filter(DOI.mo)], [...Object.keys(MAU), ...Object.keys(DOI.KY)]]]; }
const phan = () => { const l = dem(); return Math.floor(100 * l.reduce((a, q) => a + q[2].length, 0) / l.reduce((a, q) => a + q[3].length, 0)); };
const MOC = [[25, '4 vụn Core', 4], [50, '8 vụn Core', 8], [75, 'Một bộ skin tự chọn', 0], [100, 'Một bộ skin tự chọn và 20 vụn Core', 20]], choNhan = () => MOC.filter(m => phan() >= m[0] && !suu().moc.includes(m[0]));
const dongTui = () => { C.moHop($('#hopTui'), false); return !C.khoa && !C.noi; }; // túi đang mở thì game khoá, đóng lại rồi mới diễn được
const nhan = m => { if (suu().moc.includes(m[0]) || phan() < m[0] || !dongTui()) return; X().canh(async () => { const s = sv(); suu().moc.push(m[0]); if (m[2]) s.vun = (s.vun || 0) + m[2]; X().luu(); C.dung(); await X().noi([B(`Sổ sưu tập đầy tới ${m[0]} phần trăm.` + (m[2] ? ` Nhận được ${m[2]} vụn Core, đang có ${s.vun}.` : ''))]); if (m[0] >= 75) await CAO.thuongSkin(); window.TUI?.cham(); }); };
let mo = '';
function ve(ruot) {
  const g = el(ruot, 'div', 'luoi suuTap'), p = phan(), u = suu(), dau = el(g, 'section', 'mocSuu'); el(dau, 'h3', '', `Đã có ${p}%`); const t = el(dau, 'div', 'thanhSuu'); el(t, 'i').style.width = p + '%'; const ds = el(dau, 'div', 'dsMoc');
  for (const m of MOC) { const da = u.moc.includes(m[0]), du = p >= m[0], b = el(ds, 'button', da ? 'da' : du ? 'chinh' : ''); el(b, 'b', '', m[0] + '%'); el(b, 'span', '', da ? 'Đã nhận' : m[1]); b.disabled = da || !du; b.onclick = () => nhan(m); }
  for (const [id, chu, co, het] of dem()) {
    const s = el(g, 'section', 'nhomSuu'), h = el(s, 'button', 'dauSuu'); el(h, 'b', '', chu); el(h, 'span', '', `${co.length}/${het.length}`); h.setAttribute('aria-expanded', mo === id); h.onclick = () => { mo = mo === id ? '' : id; const c = g.scrollTop; ruot.textContent = ''; ve(ruot).scrollTop = c; }; if (mo !== id) continue; const l = el(s, 'div', 'oSuu ' + id);
    for (const k of het) { const c = co.includes(k); if (id === 'mau') { const b = el(l, 'button', c ? 'co' : ''), ten = MAU[k] ? MAU[k][0] : D.CHARS[k].ten; el(b, 'b', '', c ? ten : '?'); b.disabled = !c; b.onclick = () => { if (!dongTui()) return; X().canh(() => X().kyUc(MAU[k] ? typeof MAU[k][2] === 'function' ? MAU[k][2]() : MAU[k][2] : DOI.KY[k])); }; continue; }
      const b = el(l, 'div', c ? 'co' : ''); if (id === 'nguoi' || id === 'core') BAI.hinh(b, `mat/${k}.webp`); else BAI.hinh(b, BAI.anhThe(BAI.ma(k))); el(b, 'small', '', c ? id === 'nguoi' || id === 'core' ? D.CHARS[k].ten : C.tenMon(k) : '?'); } }
  return g;
}
const mangTheo = () => ({ ...(sv().suu && { suu: capNhat() }), ...(sv().bacThang && { bacThang: sv().bacThang }) });
return { core, dem, phan, MOC, choNhan, nhan, ve, suu, capNhat, mangTheo, MAU };
})();
