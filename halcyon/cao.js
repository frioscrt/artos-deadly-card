


window.CAO = (() => {
const C = CHOI, S = DAU, D = DC, { T, K } = C, PI = Math.PI, W = x => C.X0 + x, X = () => DEM.X, sv = () => window.TRUYEN?.s || {}, luu = () => X().luu(), B = c => ['bien', c], dem = () => sv().vong || 0;

const AI = {
  wick: { ten: 'Wick', khu: 'Ashgrove', o: [112.5, 74], mau: '#d98a3a', huy: 'Ngọn Nến', doi: ['gerald', 'selina', 'sora'], bo: ['remedy', 'bandage', 'protect', 'guard', 'reinforce'],
    gap: 'Ngồi đi, đèn còn nhiều dầu lắm. Tôi đánh chậm, ai vội thì thường thua tôi.', thang: 'Dầu cạn trước rồi. Cầm lấy, lá này tôi giữ lâu nhất.', thua: 'Cậu nôn quá. Từ từ thôi, đêm còn dài.', lai: 'Lại là cậu. Để tôi châm thêm dầu.', hinh: ['leon', { cao: 1.12, ao: '#7a4a2c', ao2: '#5e3820', trong: '#e8d3ae', quan: '#4b3f3a', giay: '#3a2f2c', mauToc: ['#b9a58c', '#a8947c', '#93806a'] }] },
  tamsin: { ten: 'Tamsin', khu: 'Estuary Park', o: [143, 99], mau: '#4f8fa0', huy: 'Lưỡi Câu', doi: ['edgar', 'mary', 'joel'], bo: ['beartrap', 'caltrops', 'net', 'timebomb', 'decoy'],
    gap: 'Nói khẽ thôi. Cá với người giống nhau, cứ tưởng có mồi ngon là lao tới.', thang: 'Hôm nay tôi lại là con cá. Của cậu đây.', thua: 'Cắn câu rồi nhé.', lai: 'Mồi mới, chỗ cũ. Ngồi không?', hinh: ['clevia', { cao: 1.05, ao: '#3f6f7c', ao2: '#30565f', trong: '#d8d2c4', quan: '#4a4f58', giay: '#3a3f46', mauToc: ['#8a5a3c', '#7b4f34', '#6a432b'], haiBim: '#4f8fa0' }] },
  cass: { ten: 'Cass', khu: 'Backgate Street', o: [140.5, 56.4], mau: '#d9c23a', huy: 'Gió Lùa', doi: ['kaiden', 'sora', 'noel'], bo: ['quickstep', 'tailwind', 'teleport', 'feint', 'switch'],
    gap: 'Nhanh nhanh, tớ còn ba bàn nữa phải chạy qua. Mà cậu có theo kịp không đấy?', thang: 'Ơ, xong rồi á? Lần đầu có người nhanh hơn tớ.', thua: 'Cậu chớp mắt đúng lúc quan trọng.', lai: 'Cậu đây rồi! Tớ vừa tính chạy đi kiếm.', hinh: ['luke', { cao: 1.08, ao: '#e0c94a', ao2: '#b9a332', trong: '#f4f0e4', quan: '#3f4560', giay: '#d8d4cc', mauToc: ['#c9774a', '#b9683e', '#a35933'] }] },
  rowan: { ten: 'Rowan', khu: 'Scisft Campus', o: [170.5, 74], mau: '#5c8f5a', huy: 'Mắt Kính', doi: ['viktor', 'selina', 'noah'], bo: ['counter', 'vantage', 'weakpoint', 'steady', 'whetstone'],
    gap: 'Tôi ghi lại mọi ván từng xem. Ván của cậu thì chưa có, nên tôi hơi tò mò.', thang: 'Chỗ này tôi tính sai. Để tôi chép lại… Lá này cậu giữ đi.', thua: 'Đúng như tôi đoán, tới tận pha cuối.', lai: 'Lần trước tôi chép thiếu một trang. Đấu lại nhé.', hinh: ['luke', { cao: 1.13, ao: '#4a6f4c', ao2: '#3a583c', trong: '#efe9dc', quan: '#4a4440', giay: '#55443a', mauToc: ['#4a4550', '#403b46', '#35313b'] }] },
  brand: { ten: 'Brand', khu: 'Lowhaven', o: [61, 104], mau: '#c2452f', huy: 'Búa Tạ', doi: ['dante', 'joel', 'kaiden'], bo: ['breaker', 'adrenaline', 'whetstone', 'allin', 'taunt'],
    gap: 'Khỏi chào. Bàn này chơi bằng sức, ai trụ được thì người đó đúng.', thang: 'Hà! Lâu lắm mới có người đánh tôi lùi. Nhận đi.', thua: 'Mới vậy đã hết hơi à?', lai: 'Tay còn đau không? Hết rồi thì vào.', hinh: ['leon', { cao: 1.2, ao: '#8a3526', ao2: '#6a281d', trong: '#3a3036', quan: '#3c3a40', giay: '#2e2a2e', mauToc: ['#3a2a26', '#30221f', '#271b19'] }] },
  odette: { ten: 'Odette', khu: 'Millbrook', o: [56, 21], mau: '#8a5cb0', huy: 'Ấm Trà', doi: ['vesper', 'lysandra', 'mary'], bo: ['venom', 'rot', 'timebomb', 'protect', 'net'],
    gap: 'Uống trà trước đã. Không sao đâu, thuốc ngấm chậm lắm, mình có cả ván để nói chuyện.', thang: 'Ồ, cậu vẫn ngồi vững. Trà tôi pha nhạt tay rồi.', thua: 'Cậu uống hết rồi mà, phải không?', lai: 'Ấm vừa sôi. Tách của cậu vẫn để chỗ cũ.', hinh: ['clevia', { cao: 1.07, ao: '#6a4a8c', ao2: '#533a70', trong: '#e6dcec', quan: '#4a3f58', giay: '#3a3046', vay: '#6a4a8c', vay2: '#533a70', tocDai: 1, mauToc: ['#d8cfc8', '#c6bcb5', '#afa59f'] }] },
  sterling: { ten: 'Sterling', khu: 'Crestline', o: [70, 73], mau: '#b8a06a', huy: 'Đồng Bạc', doi: ['dante', 'viktor', 'lysandra'], bo: ['lastbreath', 'disarm', 'teleport', 'smoke', 'adrenaline'],
    gap: 'Bài của tôi lá nào cũng đắt hơn bộ đồ cậu đang mặc. Tôi nói cho cậu biết trước thôi.', thang: 'Hừm. Giá này tôi chưa từng trả cho ai.', thua: 'Thấy chưa. Hàng tốt thì nó khác.', lai: 'Cậu lại tới trả giá à. Mời.', hinh: ['leon', { cao: 1.17, ao: '#d8d2c6', ao2: '#b8b0a2', trong: '#3a3640', quan: '#c9c2b4', giay: '#3a3230', mauToc: ['#d9c48a', '#c9b378', '#b29d65'] }] },
  ione: { ten: 'Ione', khu: 'Moonfall Plaza', o: [41, 52.5], mau: '#c75a92', huy: 'Xúc Xắc', doi: ['nipharie', 'sora', 'vesper'], bo: ['gacha', 'wild', 'lucky', 'decoy', 'switch'],
    gap: 'Tôi không xem bài mình đâu, mất vui. Cậu cũng thử nhắm mắt bốc một lá xem?', thang: 'Ha ha, tới lượt cậu đỏ! Tặng cậu con xúc xắc này.', thua: 'Thấy chưa, nhắm mắt cũng trúng.', lai: 'Hôm nay con xúc xắc bảo là tôi thắng. Nó hay nói dối lắm.', hinh: ['clevia', { cao: 1.03, ao: '#b24a80', ao2: '#8e3a66', trong: '#f4e4ec', quan: '#3f3a52', giay: '#d9a8c0', mauToc: ['#6a4a8a', '#5c3f7a', '#4c3366'] }] },
};
const TRONGTAI = { ten: 'Marlow', o: [76.5, 74], mau: '#7a7f92', hinh: ['luke', { cao: 1.14, ao: '#3f4358', ao2: '#2f3346', trong: '#f0ebe2', quan: '#34384a', giay: '#26242c', mauToc: ['#9a9aa4', '#8a8a95', '#777782'] }] };
const TAM = Object.keys(AI), CHUNG = ['riina', 'noah'], SOVAN = 5;
for (const k of TAM) { const [goc, o] = AI[k].hinh; C.N3.them('ct_' + k, goc, { vien: AI[k].mau, ...o }); C.TEN[k] = [AI[k].ten, AI[k].mau]; }
C.N3.them('ct_marlow', TRONGTAI.hinh[0], { vien: TRONGTAI.mau, ...TRONGTAI.hinh[1] }); C.TEN.marlow = [TRONGTAI.ten, TRONGTAI.mau];

const so = k => { const t = sv().cao || (sv().cao = {}); return t[k] || (t[k] = { thang: 0, vong: -1 }); }, daThang = k => !!sv().cao?.[k]?.thang, huy = () => TAM.filter(daThang), roi = k => so(k).vong === dem();
const giai = () => sv().giai || (sv().giai = { cup: 0, vong: -1, dang: null }), moDuoc = () => sv().buoc === 'tudo' && !sv().sang && !C.ngay;


const O = {}, CHO = {}, tatCa = [...TAM, 'marlow'], tin = k => AI[k] || TRONGTAI; let bay = false;
const choCua = k => CHO[k] || (CHO[k] = X().trong1(W(tin(k).o[0]), tin(k).o[1], .9));
function dungBan(k) {
  const m = tin(k).mau, H = K.hop, g = new T.Group(), ds = k === 'marlow' ? [H(-.06, 0, -.06, .12, 1.9, .12, '#3a3440'), H(-.75, .75, -.02, 1.5, 1.05, .06, '#4a3a34'), H(-.68, .82, .04, 1.36, .91, .01, '#efe4cf'), H(-.5, 1.5, .052, 1, .12, .005, '#7d1626'), ...[0, 1, 2, 3].map(i => H(-.5, 1.32 - i * .12, .052, .7 - i % 2 * .18, .05, .005, '#8a7a70'))]
    : [[new T.CylinderGeometry(.5, .5, .05, 20).translate(0, .5, 0), '#6b4a3a'], [new T.CylinderGeometry(.44, .44, .012, 20).translate(0, .532, 0), m], [new T.CylinderGeometry(.05, .07, .5, 8).translate(0, .25, 0), '#4a342a'], [new T.CylinderGeometry(.24, .28, .04, 14).translate(0, .02, 0), '#4a342a'], H(-.2, .54, .05, .13, .05, .19, '#8f2f46'), H(.06, .54, .12, .12, .008, .17, '#efe4cf'), H(.12, .548, .06, .12, .008, .17, '#efe4cf'), H(.18, .54, -.24, .1, .03, .1, '#3a3440'), H(.18, .72, -.24, .1, .03, .1, '#3a3440')];
  g.add(new T.Mesh(K.gop(ds), K.lam())); if (k !== 'marlow') { g.add(new T.Mesh(new T.BoxGeometry(.075, .15, .075).translate(.23, .645, -.19), new T.MeshBasicMaterial({ color: '#ffd79a' }))); const q = S.dom(m, .75); q.position.set(.23, .66, -.19); g.add(q); } else { const q = S.dom('#ffd79a', 1); q.position.set(0, 2, .1); g.add(q); }
  const v = new T.Mesh(new T.CircleGeometry(1.5, 32).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: m, transparent: true, opacity: .2, depthWrite: false })); v.position.y = .11; g.add(v); g.visible = false; C.sc.add(g); return g;
}
function dung(k) {
  if (O[k]) return O[k]; const n = C.tao('ct_' + k); n.ten = k; n.g.visible = false; n.goc = 0; C.DIEN.push(n); Object.assign(C.mat, C.chup([n])); n.g.visible = false; const g = dungBan(k), [x, z] = choCua(k), r = k === 'marlow' ? [.8, .12] : [.45, .4], can = [0, 0, 0, 0]; g.position.set(x, 0, z); K.chan.push(can);
  return O[k] = { n, g, x, z, chan: m => can.splice(0, 4, ...(m ? [x - r[0], z - r[1], x + r[0], z + r[1]] : [-999, -999, -998, -998])) };
}
const choDung = k => { const [x, z] = choCua(k); return k === 'marlow' ? [x + 1.15, z + .25] : [x, z - .78]; };
function bayRa(k) { const o = dung(k), [x, z] = choDung(k); S.len(o.n, x, z, 0); o.g.visible = true; o.chan(true); o.bay = 1; }
function cat(k) { const o = O[k]; if (!o || !o.bay) return; S.xuong(o.n); o.n.g.visible = o.g.visible = false; o.chan(false); o.bay = 0; }
function don() { for (const k of tatCa) cat(k); bay = false; }
function rai() { don(); bay = moDuoc(); }
let ram = 0; function nhip(dt) {
  if (!bay) return; if (!moDuoc()) return don(); if (S.dang || window.VAN?.dang || window.VET?.dang || C.trong) { for (const k in O) if (C.trong && O[k].bay) O[k].n.g.visible = O[k].g.visible = false; return; }
  ram -= dt; if (ram > 0) return; ram = .25; let moi = 0;
  for (const k of tatCa) { const [x, z] = choCua(k), d = Math.hypot(x - C.P.x, z - C.P.z), o = O[k]; if (d > 46) { cat(k); continue; } if (!o && moi++) continue; if (!o?.bay) bayRa(k); else if (!S.vai.has(o.n)) S.len(o.n, ...choDung(k), 0); O[k].n.g.visible = O[k].g.visible = true; if (d < 4) S.quayMat(O[k].n, C.P); else { const v = S.vai.get(O[k].n); if (v) v.q = 0; }
    if (d < 4.6 && AI[k] && !sv().caoBiet && !C.khoa && !C.noi) { sv().caoBiet = 1; luu(); X().canh(async () => { C.dung(); await X().noi([B('Một cái bàn tròn kê giữa phố, đèn dầu còn sáng. Bài đã chia sẵn hai bên.'), ...X().loc([['luke', 'Người này đang đợi khách. Nhìn cách xếp bài là biết không phải dạng vừa.'], ['leon', 'Trùm khu này.'], ['clevia', 'Vậy khu nào cũng có một người ạ?']])]); window.TUI?.cham(); }); return; } }
}


async function van(ten, mau, chu, doi, bo, x, z) { const kq = await VAN.dau({ ten, mau, chu, doi, bo, hinh: DEM.hinh, x, z }); DEM.donVan(x, z); return kq; }
const choDau = k => { const [x, z] = choCua(k); return X().trong1(x + .2, z + 2, 2.3); };
const du = () => VAN.duBai() >= VAN.TOI_THIEU;
const hoi = k => X().canh(async () => {
  const a = AI[k], t = so(k), N = c => [k, c]; S.quayMat(O[k].n, C.P); C.dung(); await X().noi([N(roi(k) ? 'Đêm nay đủ rồi. Mai hẵng quay lại.' : t.gap ? a.lai : a.gap)]); t.gap = 1; sv().caoBiet = 1; luu(); if (roi(k)) return;
  const c = await VAN.chon(a.ten, [`Trùm bài ở ${a.khu}. ${daThang(k) ? 'Thắng nữa thì được thêm mảnh chân dung.' : `Thắng lần đầu được huy hiệu ${a.huy} và lá ${C.tenMon(a.bo[0])}.`} Thua không mất gì.`], [{ ten: 'Đấu một ván' }, { ten: 'Đi tiếp' }], 'dai', h => VAN.doiDau(h, a.doi)); if (c) return;
  if (!du()) return X().noi([B(`Muốn đấu cần bộ bài ít nhất ${VAN.TOI_THIEU} lá. Cậu mới xếp được ${VAN.duBai()} lá.`)]);
  const kq = await van(a.ten, a.mau, O[k].n, a.doi, a.bo, ...choDau(k)); if (!kq) return X().noi([B('Hoà. Chưa ai hơn ai, đấu lại được luôn.')]); t.vong = dem(); if (kq === 2) { luu(); return X().noi([N(a.thua)]); }
  t.thang++; luu(); const moi = t.thang === 1; await X().noi([N(a.thang), ...(moi ? [B(`Nhận được huy hiệu ${a.huy}. Đang có ${huy().length}/8.`), ...X().tangThe(a.bo[0], 'Kèm theo lá tủ: ')] : [])]); await X().noi(await DOI.chonManh(a.doi));
  if (moi && huy().length === TAM.length) await X().noi([B('Đủ tám huy hiệu. Trong túi áo không biết từ lúc nào có một tờ giấy gấp tư: “Giải đấu Halcyon. Ghi tên với Marlow ở Crestline.”')]); window.TUI?.cham();
});


const nguoi = k => AI[k] || { ten: C.TEN[k][0], mau: C.TEN[k][1], doi: DEM.NGUOI[k].doi, khu: 'khách mời' };
function bocGiai() { const l = TAM.slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [l[i], l[j]] = [l[j], l[i]]; } return [...l.slice(0, SOVAN - 1), CHUNG[giai().cup % CHUNG.length]]; }
const conSkin = () => TU.BA3.flatMap(k => ['artos', 'kd'].filter(b => !TU.co(k, b)).map(b => [k, b]));
async function thuongGiai() {
  const l = conSkin(); if (!l.length) { sv().vun = (sv().vun || 0) + 8; luu(); return X().noi([B(`Nhận được 8 vụn Core. Đang có ${sv().vun}.`)]); }
  const i = await VAN.chon('Chọn phần thưởng', 'Một bộ skin, lấy bộ nào cũng được.', l.map(([k, b]) => ({ ten: TU.TEN[b], them: D.CHARS[k].ten })), 'dai', h => { const r = BAI.el(h, 'div', 'skinGiai'); for (const [k, b] of l) { const a = BAI.el(r, 'img'); a.src = TU.anh(k, b); a.alt = `${TU.TEN[b]} của ${D.CHARS[k].ten}`; } }); await X().noi(TU.nhan(...l[i]));
}
const M = c => ['marlow', c];
const ghiTen = () => X().canh(async () => {
  const g = giai(); S.quayMat(O.marlow.n, C.P); C.dung(); if (huy().length < TAM.length) return X().noi([M('Giải đấu Halcyon, năm ván liền. Mang đủ tám huy hiệu tới đây rồi tôi ghi tên.'), B(`Đang có ${huy().length}/8 huy hiệu.`)]);
  if (!g.dang && g.vong === dem()) return X().noi([M('Đêm nay dọn bàn rồi. Mai lại có giải mới.')]); if (!du()) return X().noi([M(`Bộ bài phải đủ ${VAN.TOI_THIEU} lá mới được vào.`)]);
  await X().noi([M(g.dang ? 'Bàn vẫn để nguyên đó. Mời vào ván tiếp theo.' : g.cup ? 'Nhà vô địch quay lại. Danh sách đêm nay đổi rồi.' : 'Tám huy hiệu, đủ cả. Năm ván liền, thua một ván là dừng.')]); const moi = !g.dang; if (moi) g.dang = { ds: bocGiai(), i: 0 };
  const [x, z] = choDau('marlow'); while (g.dang) {
    const { ds, i } = g.dang, k = ds[i], a = nguoi(k); luu(); const c = await VAN.chon(`Ván ${i + 1} trên ${SOVAN}`, [`${a.ten}, ${a.khu}.`, 'Thắng mỗi ván được 1 vụn Core, thua là hết giải đêm nay. Nghỉ giữa chừng thì quay lại đánh tiếp từ đúng ván này.'], [{ ten: 'Vào ván' }, { ten: 'Nghỉ, lát đánh tiếp', lop: 'tin' }], 'dai', h => { const r = BAI.el(h, 'div', 'bangGiai'); ds.forEach((q, j) => BAI.el(r, 'span', j < i ? 'xong' : j === i ? 'nay' : '', j <= i ? nguoi(q).ten : '?')); VAN.doiDau(h, a.doi); }); if (c) return;
    const chu = AI[k] ? dung(k).n : DEM.o[k]; if (chu.ngoi) chu.ngoi = 0; const kq = await van(a.ten, a.mau, chu, a.doi, a.bo, x, z); if (!kq) { await X().noi([M('Hoà. Đấu lại ván này.')]); continue; }
    if (kq === 2) { g.dang = null; g.vong = dem(); luu(); await X().noi([M(`Dừng ở ván ${i + 1}. Mai quay lại nhé, tên vẫn còn trong sổ.`)]); return; }
    sv().vun = (sv().vun || 0) + 1; g.dang.i++; if (g.dang.i >= SOVAN) { g.dang = null; g.vong = dem(); g.cup++; luu(); await X().noi([M('Năm ván, năm lần thắng. Đêm nay Halcyon có nhà vô địch rồi.'), B(`Vô địch giải đấu Halcyon lần thứ ${g.cup}.`)]); await thuongGiai(); window.TUI?.cham(); return; }
    luu(); await X().noi([B(`Thắng ván ${i + 1}. Nhận được 1 vụn Core, đang có ${sv().vun}.`)]);
  }
});
const gan = (thu, r) => { if (r || !bay) return; for (const k of tatCa) { const o = O[k]; if (o?.bay) thu(o.x, o.z + .3, k === 'marlow' ? 2 : 1.9, k === 'marlow' ? 2.3 : 1.7, k === 'marlow' ? 'Xem bảng giải đấu' : 'Nói chuyện', () => k === 'marlow' ? ghiTen() : hoi(k), .7); } };

const mangTheo = () => ({ ...(sv().cao && { cao: Object.fromEntries(Object.entries(sv().cao).map(([k, t]) => [k, { ...t, vong: -1 }])) }), ...(sv().giai && { giai: { cup: sv().giai.cup, vong: -1, dang: null } }), ...(sv().caoBiet && { caoBiet: 1 }) });

const ghim = () => !moDuoc() || !sv().caoBiet ? [] : [...TAM.map(k => ({ k, ten: AI[k].ten, xong: daThang(k), x: choCua(k)[0], z: choCua(k)[1], mau: AI[k].mau })), ...(huy().length === TAM.length ? [{ k: 'marlow', ten: 'Giải đấu Halcyon', x: choCua('marlow')[0], z: choCua('marlow')[1], mau: '#ffd98f' }] : [])];
return { mangTheo, thuongSkin: thuongGiai, AI, TAM, SOVAN, so, huy, daThang, roi, giai, rai, don, nhip, gan, ghim, hoi, ghiTen, choCua, choDau, bocGiai, O };
})();
