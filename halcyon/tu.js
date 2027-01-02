

window.TU = (() => {
const C = CHOI, S = DAU, { T, V, K } = C, $ = q => document.querySelector(q), B = c => ['bien', c], { el } = BAI, X = () => DEM.X, sv = () => window.TRUYEN?.s || {}, luu = () => X().luu(), ten = k => DC.CHARS[k].ten;
const BA3 = ['luke', 'leon', 'clevia'], GIA = 6, TEN = { kd: 'Đồ kiếm đạo', ngu: 'Đồ ngủ Lantern Inn', artos: 'Form Artos' };
const CACH = { kd: `Đổi ${GIA} vụn Core ở tiệm Sylvie`, ngu: 'Có sẵn trong tủ', artos: 'Hạ chính mình ở tầng 7 tháp đen khi người này dẫn đầu' };
const o1 = () => sv().skin || (sv().skin = { co: {}, mac: {} }), co = (k, b) => !!sv().skin?.co[`${k}-${b}`], tenDay = (k, b) => `${TEN[b]} của ${ten(k)}`;
let mo = null; // đang mở tủ: {k, thu, hang, r}

const bo = k => !window.TRUYEN?.dang || !BA3.includes(k) ? null : mo && mo.k === k ? mo.thu : sv().skin?.mac[k] || null;
function nhan(k, b, loi = 'Nhận được ') { if (!SKIN.co(k, b) || co(k, b)) return []; o1().co[`${k}-${b}`] = 1; luu(); [523, 659, 784, 1046].forEach((f, i) => C.not(f, .06, .3, f, i * .09)); return [B(`${loi}bộ ${b === 'artos' ? 'form Artos' : tenDay(k, b).replace('Đồ', 'đồ')}${b === 'artos' ? ` của ${ten(k)}` : ''}. Thay ở tủ quần áo trong Lantern Inn.`)]; }


const ANH = {}; function anh(k, b) {
  const id = k + '-' + (b || 'goc'); if (ANH[id]) return ANH[id]; const w = 168, h = 208, r = C.re, N = C.N3, sc = new T.Scene(), cam = new T.PerspectiveCamera(20, w / h, .1, 20), o = b ? SKIN.dung(k, b) : N.tao(k), rt = new T.WebGLRenderTarget(w, h), mau = new T.Color(), a0 = r.getClearAlpha(); r.getClearColor(mau);
  cam.position.set(0, .95, 3.25); cam.lookAt(0, .5, 0); o.dich = o.quay = .32; o.nhip(16, false); o.nhip(16, false); sc.add(o.g); const d = N.DEN.value.clone(), s = N.SANG.value, cu = r.getRenderTarget(); N.DEN.value.set(.5, 2.4, 4); N.SANG.value = 1;
  r.setClearColor('#000', 0); r.setRenderTarget(rt); r.clear(); r.render(sc, cam); const px = new Uint8Array(w * h * 4); r.readRenderTargetPixels(rt, 0, 0, w, h, px); r.setRenderTarget(cu); r.setClearColor(mau, a0); N.DEN.value.copy(d); N.SANG.value = s; rt.dispose(); o.g.traverse(m => { m.geometry?.dispose(); if (m.material) { m.material.uniforms?.map?.value?.dispose(); m.material.dispose(); } });
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), im = x.createImageData(w, h); for (let y = 0; y < h; y++) im.data.set(px.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4); x.putImageData(im, 0, 0); return ANH[id] = c.toDataURL();
}


let tuM = null, cho = null, canhT = 0, canhP = 0; function dungTu() {
  const go = '#8a5f48', go2 = '#a5765a', g = new T.Group(), H = K.hop, canh = t => { const m = new T.Mesh(K.gop([H(t > 0 ? -.56 : 0, 0, 0, .56, 1.5, .05, go2), H(t > 0 ? -.49 : .07, .12, .05, .42, .56, .015, go), H(t > 0 ? -.49 : .07, .8, .05, .42, .58, .015, go), H(t > 0 ? -.52 : .48, .72, .05, .04, .12, .03, '#e0b25a')]), K.lam()); m.position.set(t * .56, .16, .42); return m; };
  const ao = ['#34457c', '#9dbbe6', '#8c2c40', '#3a3742', '#f2bcc6', '#6d6a7e', '#f3eee6'].map((m, i) => H(-.46 + i * .135, .62, .08, .09, .72, .26, m)); g.add(new T.Mesh(K.gop([H(-.62, 0, 0, 1.24, .16, .46, go), H(-.62, .16, 0, .06, 1.5, .44, go), H(.56, .16, 0, .06, 1.5, .44, go), H(-.62, .16, 0, 1.24, 1.5, .04, '#4a3028'), H(-.66, 1.66, -.02, 1.32, .1, .52, go2), H(-.56, 1.42, .2, 1.12, .03, .03, '#c9c2cc'), ...ao]), K.lam())); const a = canh(-1), b = canh(1); g.add(a, b); return { g, a, b };
}
function vaoPhong(c, r) { cho = null; if (c !== TRUYEN.TRO || sv().buoc !== 'tudo') return raPhong(); if (!tuM) { tuM = dungTu(); C.sc.add(tuM.g); } const x = r.X + 4.72, z = .12; tuM.g.position.set(x, 0, z); tuM.g.visible = true; cho = [x, z + 1.1]; const h = [x - .64, z - .1, x + .64, z + .5]; r.chan.push(h); K.chan.push(h); }
const raPhong = () => { if (tuM) tuM.g.visible = false; cho = null; };
const gan = (thu, r) => { if (r && cho) thu(cho[0], cho[1], 1.15, 1.95, 'Mở tủ quần áo', moTu, .2); };


const hop = el($('#san'), 'div'); hop.id = 'tuDo'; hop.hidden = true; hop.setAttribute('role', 'dialog'); hop.setAttribute('aria-label', 'Tủ quần áo');
const dat = k => { mo.k = k; mo.thu = sv().skin?.mac[k] || null; mo.q = .15; C.doiHang([k]); S.xuong(...BA3.map(a => C.ba[a])); S.len(C.ba[k], mo.x, mo.z, mo.q); DOI.nhip(); };
const moTu = () => X().canh(async () => {
  C.dung(); const s = sv(), moi = !s.skin?.co['luke-ngu']; if (!s.skin?.co['luke-ngu']) await X().noi(X().loc([B('Trong tủ treo sẵn ba bộ đồ ngủ, áo nào cũng thêu một cái đèn lồng.'), ['clevia', 'Có bộ vừa cỡ từng người luôn nè.'], ['leon', 'Ai may vậy.']]));
  if (moi) { for (const k of BA3) o1().co[k + '-ngu'] = 1; if (s.leo?.xong?.[7] && !BA3.some(k => co(k, 'artos'))) { const l = nhan(s.nv, 'artos'); if (l.length) await X().noi(l); } luu(); }
  const P0 = C.P.clone(), hang = C.hang.slice(), doc = C.cam.aspect < .8; mo = { hang, x: cho[0], z: cho[1] + .25, k: BA3.includes(hang[0]) ? hang[0] : s.nv }; dat(mo.k);
  C.quay(doc ? V(mo.x + .15, 1.35, mo.z + 6.4) : V(mo.x + 1.05, 1.35, mo.z + 4.7), doc ? V(mo.x, .02, mo.z) : V(mo.x + .95, .62, mo.z), doc ? 34 : 30, .7); DOI.anKhung(true); canhT = 1; C.xi(300, .3, .1, .7); hop.hidden = false; ve(); hop.querySelector('[aria-pressed=true]')?.focus({ preventScroll: true });
  await new Promise(r => mo.xong = r); hop.hidden = true; hop.textContent = ''; DOI.anKhung(false); canhT = 0; C.xi(260, .25, .1, .7); S.xuong(...BA3.map(a => C.ba[a])); mo = null; C.doiHang(hang); C.den(P0.x, P0.z); DOI.nhip(); C.tha1(.7);
});
function chon(b) { mo.thu = b; if (!b || co(mo.k, b)) { o1().mac[mo.k] = b || undefined; if (b && sv().dang && mo.hang[0] === mo.k) sv().dang = null; luu(); } C.not(520, .06, .2, 780); DOI.nhip(); C.ba[mo.k].giat = .5; C.tungBui(mo.x, .5, mo.z, 8, .3); const u = hop.querySelector('.boDo').scrollLeft; ve(); hop.querySelector('.boDo').scrollLeft = u; hop.querySelector(`[data-bo="${b || ''}"]`)?.focus({ preventScroll: true }); }
function ve() {
  hop.textContent = ''; const d = el(hop, 'header'); el(d, 'h2', '', 'Tủ quần áo'); const x = el(d, 'button', '', 'Đóng tủ'); x.id = 'dongTu'; x.onclick = () => mo?.xong(); const n = el(hop, 'nav');
  for (const k of BA3) { const b = el(n, 'button'); b.dataset.nv = k; b.style.setProperty('--c', BAI.mau(k)); BAI.hinh(b, `mat/${k}.webp`); el(b, 'b', '', ten(k)); b.setAttribute('aria-pressed', k === mo.k); b.onclick = () => { if (k === mo.k) return; C.not(480, .04, .06, 560); dat(k); ve(); hop.querySelector(`[data-nv=${k}]`)?.focus({ preventScroll: true }); }; }
  const u = el(hop, 'div', 'boDo'); for (const b of [null, 'ngu', 'kd', 'artos']) { const c = !b || co(mo.k, b), t = el(u, 'button', c ? '' : 'khoa'); t.dataset.bo = b || ''; const i = el(t, 'img'); i.src = anh(mo.k, b); i.alt = ''; el(t, 'b', '', b ? TEN[b] : 'Đồ hằng ngày'); t.setAttribute('aria-pressed', (mo.thu || null) === b); t.onclick = () => chon(b); }
  const c = el(hop, 'footer'), b = mo.thu; el(c, 'p', '', !b || co(mo.k, b) ? 'Đang mặc bộ này.' : `Mới ướm thử thôi. Cách có: ${CACH[b][0].toLowerCase() + CACH[b].slice(1)}.`); const q = el(c, 'button', '', 'Xoay người'); q.id = 'xoayTu'; q.onclick = () => { mo.q += PI2 / 4; const v = S.vai.get(C.ba[mo.k]); if (v) v.q = mo.q; C.not(460, .03, .08, 520); };
}
const PI2 = Math.PI * 2; addEventListener('keydown', e => { if (!hop.hidden && e.code === 'Escape') mo?.xong(); });
function nhip(dt) { if (!tuM?.g.visible) return; if (Math.abs(canhP - canhT) > .002) { canhP += (canhT - canhP) * (1 - Math.exp(-dt * 7)); tuM.a.rotation.y = -1.9 * canhP; tuM.b.rotation.y = 1.9 * canhP; } }


const hangTiem = () => sv().buoc !== 'tudo' ? [] : BA3.filter(k => !co(k, 'kd')).map(k => ({ id: `skin:${k}-kd`, k, b: 'kd', vun: GIA, ten: tenDay(k, 'kd'), mo: 'Chỉ đổi ngoại hình. Thay ở tủ quần áo trong Lantern Inn.' }));
const mua = m => { if ((sv().vun || 0) < GIA || co(m.k, m.b)) return []; sv().vun -= GIA; return nhan(m.k, m.b, 'Đổi được '); };
return { BA3, TEN, GIA, bo, co, nhan, anh, vaoPhong, raPhong, gan, moTu, hangTiem, mua, nhip, get mo() { return mo; }, get cho() { return cho; } };
})();
