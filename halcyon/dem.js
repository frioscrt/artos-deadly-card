

window.DEM = (() => {
const C = CHOI, S = DAU, D = DC, T = C.T, V = C.V, K = C.K, PI = Math.PI, N3 = C.N3, W = x => C.X0 + x, B = c => ['bien', c];
let X = null; const api = {}; // X: đồ nghề mượn của truyen.js


const TOC_DEN = ['#3a343c', '#312c34', '#29252c'];
N3.them('riina', 'clevia', { cao: 1.02, vien: '#d9d3e6', ao: '#e6dfde', ao2: '#cbc2c4', trong: '#e6dfde', quan: '#f0d8cf', giay: '#e4dedf', vay: '#e6dfde', vay2: '#c4babd', no: '#241f29', tocDai: 1, mauToc: TOC_DEN, mat: { mau: '#a39a9c', dam: '#5c5358', dam2: '#7a7075', sang: '#cfc6c8', may: '#2c262d', lid: [-8, -15, -16], cau: 1, mieng: x => { x.moveTo(243, 374); x.quadraticCurveTo(254, 381, 268, 372); } } });
const doi = (ten, o, mieng) => N3.them(ten, 'leon', { cao: 1.15, vien: '#ff9aa4', ao: '#3a3238', ao2: '#8e2a3a', trong: '#2a2328', quan: '#332c32', giay: '#9a3040', day: '#b03446', mauToc: o.toc, mat: { ...o.mat, may: '#2b2328', mieng } });
doi('noah', { toc: ['#4a3d43', '#40343a', '#352b31'], mat: { mau: '#6d8a5e', dam: '#34452f', dam2: '#4a5f42', sang: '#9db58c', lid: [-5, -10, -13], cau: -8 } }, x => { x.moveTo(244, 378); x.quadraticCurveTo(256, 373, 268, 378); x.moveTo(394, 352); x.lineTo(394.5, 352.5); }); // nốt ruồi dưới mắt
doi('noel', { toc: ['#54464c', '#493c42', '#3d3137'], mat: { mau: '#a5dcc4', dam: '#4d7f6c', dam2: '#6ba18c', sang: '#d8f5e9', lid: [-8, -17, -22], cau: -2 } }, x => { x.moveTo(240, 372); x.quadraticCurveTo(256, 384, 272, 371); });
N3.them('faye', 'clevia', { cao: 1.0, ao: '#7c8f86', ao2: '#61736b', trong: '#d8d2c8', quan: '#4a4650', giay: '#b9a58e', mauToc: ['#b98a62', '#a97c57', '#956c4a'], haiBim: '#6f8f86', mat: { mau: '#b58a4f', dam: '#5e4427', dam2: '#7d5c36', sang: '#e0bd84', may: '#7a5638', miDai: 0, lid: [-13, -27, -34], cau: 5, mieng: x => { x.moveTo(246, 374); x.quadraticCurveTo(256, 382, 266, 374); } } });

const PHAI = { hong: .04, tai: '#bdb6af', day: '#c9c3bc', da: '#d9d2cb', vien: '#cfcac4', giay: '#8b8781' }, matPhai = (a = [-8, -14, -15]) => ({ mau: '#9b958e', dam: '#625d58', dam2: '#7c7771', sang: '#c0bab3', may: '#6a645f', miDai: 0, lid: a, cau: 4 });
N3.them('bgO', 'luke', { ...PHAI, cao: 1.11, ao: '#a39d96', ao2: '#8a857f', trong: '#b9b3ac', quan: '#7d7873', mauToc: ['#8a847e', '#7e7872', '#716c66'], mat: matPhai() });
N3.them('bgP', 'clevia', { ...PHAI, cao: 1.03, ao: '#b0aaa2', ao2: '#948e88', trong: '#c2bcb5', quan: '#86817b', mauToc: ['#98928b', '#8b857f', '#7d7872'], mat: matPhai([-10, -18, -18]) });
N3.them('bgS', 'clevia', { ...PHAI, cao: .96, ao: '#9c9790', ao2: '#827d77', trong: '#bdb7b0', quan: '#78736e', haiBim: '#a8a29b', mauToc: ['#857f79', '#79736e', '#6c6762'], mat: matPhai([-12, -22, -22]) });
N3.them('bgX', 'leon', { ...PHAI, cao: 1.16, ao: '#958f89', ao2: '#7c7771', trong: '#b0aaa3', quan: '#716c67', mauToc: ['#a09a93', '#938d87', '#847f79'], mat: matPhai([-5, -9, -11]) });
Object.assign(C.TEN, { riina: ['Riina', '#6b6470'], noah: ['Noah', '#8e2a3a'], noel: ['Noid', '#4f8f7a'], faye: ['Người lạ', '#8a6a46'], bgO: ['Người che tay', '#77716b'], bgP: ['Người đợi phòng', '#77716b'], bgS: ['Người giữ số', '#77716b'], bgX: ['Người còn một xu', '#77716b'] });
for (const k of ['luke', 'leon', 'clevia', 'riina', 'gerald', 'vesper', 'noah', 'noel', 'sora', 'dante', 'joel', 'edgar', 'mary', 'selina', 'viktor', 'lysandra', 'kaiden', 'nipharie', 'silas', 'sol']) VAN.mat[k] = `mat/${k}.webp`;

const o = {}; let vali = null; function dung() { if (vali) return;
for (const k of ['riina', 'noah', 'noel', 'faye', 'bgO', 'bgP', 'bgS', 'bgX']) { const n = o[k] = C.tao(k); n.g.visible = false; n.goc = 0; n.g.position.set(0, -40, 0); C.DIEN.push(n); }
Object.assign(C.mat, C.chup(['riina', 'noah', 'noel', 'faye', 'bgO', 'bgP', 'bgS', 'bgX'].map(k => o[k])));
const gan = (n, khop, ds, p, r) => { const m = new T.Mesh(K.gop(ds), K.lam()); m.position.set(...p); m.rotation.set(...r); n.b[khop].add(m); return m; };
gan(o.riina, 'tayP', [[new T.CylinderGeometry(.011, .011, .7, 6).translate(0, -.1, 0), '#15121c'], [new T.ConeGeometry(.06, .5, 10).rotateX(PI).translate(0, -.2, 0), '#17131f'], [new T.TorusGeometry(.03, .008, 6, 12, PI).translate(.03, .25, 0), '#17131f'], [new T.CylinderGeometry(.014, .014, .03, 8).translate(0, .16, 0), '#c9a15a']], [0, -.18, .02], [1.1, 0, 0]);
gan(o.bgS, 'tayP', [K.hop(-.045, -.03, 0, .09, .13, .006, '#e9e3d6'), K.hop(-.028, .03, .006, .056, .03, .003, '#8a7f78')], [0, -.2, .05], [-1.2, 0, 0]);
gan(o.bgX, 'tayP', [[new T.CylinderGeometry(.03, .03, .008, 14).rotateX(PI / 2), '#d9b25a']], [0, -.2, .05], [-1.2, 0, 0]);
vali = new T.Mesh(K.gop([K.hop(-.2, .04, -.08, .4, .3, .16, '#8a5f3e'), K.hop(-.21, .1, -.09, .42, .03, .18, '#5f5953'), K.hop(-.21, .25, -.09, .42, .03, .18, '#5f5953'), K.hop(-.07, .34, -.015, .14, .05, .03, '#5f5953')]), K.lam()); vali.visible = false; C.sc.add(vali);

o.riina.sau = (dt, n) => { if (!o.riina.ngoi) return; o.riina.b.chanT.rotation.x = -1.35 + Math.sin(n / 300) * .25; o.riina.b.chanP.rotation.x = -1.35 - Math.sin(n / 300) * .25; };
const tayPhai = (n, a, b) => n.sau = () => { if (!n.dau2) n.b.tayP.rotation.set(a, 0, b); }; tayPhai(o.bgO, -2.75, .25); tayPhai(o.bgS, -1.25, .1); tayPhai(o.bgX, -1.1, -.1);
}


const LU = c => ['luke', c], LE = c => ['leon', c], CL = c => ['clevia', c];
const NGUOI = {
  bgO: { doi: ['edgar', 'joel', 'mary'], bong: 1, loi: 'Cậu có thấy cái ô của tôi không? Tôi vừa cầm đây mà.', thua: 'Có người hỏi mượn ô. Giọng ông ấy nhỏ lắm… Ở dưới chân cầu thang có tiếng cuốc, cậu nghe không?', nho: 'Tôi thích cháo nóng. Hôm nào mưa là ở nhà có người nấu sẵn cho tôi.', cham: 'Tay Clevia chạm vào tay người đó. Trong một thoáng, cô thấy một cầu thang đá ướt mưa, và một chiếc ô mở ở bậc trên cùng.' },
  bgP: { doi: ['selina', 'viktor', 'lysandra'], bong: 1, nha: 'tro', loi: 'Họ bảo phòng tôi sắp dọn xong rồi.', thua: 'Nhà trọ này có bao nhiêu cửa nhỉ? Tôi đếm lần nào cũng dư ra một.', nho: 'Tôi nhớ con phố nhà tôi có tiệm bánh ở góc. Sáng nào đi ngang cũng thơm.', cham: 'Clevia chạm vào quai va li. Trong một thoáng, cô thấy một hành lang dài, cửa hai bên giống hệt nhau.' },
  bgS: { doi: ['sora', 'joel', 'selina'], bong: 1, loi: 'Suỵt. Chưa tới lượt tôi.', thua: 'Hôm đó vốn không phải lượt của đội tôi. Ai đó đổi tên vào phút chót… Vào trong ấy thì đừng làm ồn.', nho: 'Tôi thích kem dâu. Lần nào làm xong việc cả đội cũng rủ nhau đi ăn.', cham: 'Clevia chạm vào mẩu giấy. Trong một thoáng, cô thấy một dãy ghế chờ kín người, không ai nói câu nào.' },
  bgX: { doi: ['kaiden', 'nipharie', 'joel'], bong: 1, nha: 'game', loi: 'Ván này nữa thôi là tôi về.', thua: 'Tôi về bằng cửa sau. Trong đó không có cái đồng hồ nào, nên tôi không biết mình đã về chưa.', nho: 'Hồi nhỏ tôi để dành xu trong lọ mứt. Để mãi mà lọ chẳng đầy.', cham: 'Clevia chạm vào đồng xu. Trong một thoáng, cô thấy một căn phòng kín đèn, tiếng reo ở khắp nơi, không có cửa sổ.' },
  riina: { doi: ['riina', 'gerald', 'vesper'], manh: 'riina' }, noah: { doi: ['noah', 'noel', 'sora'], manh: 'noah' }, faye: { doi: ['vesper', 'dante', 'joel'] },
};
const TRUYENFAYE = [
  [['faye', 'May quá, có người! Mình mới bị kéo vào lần đầu, sợ muốn chết. Bạn có nhiều thẻ không?'], ['faye', 'Mình thấy lối ra rồi, trong ngõ này này.']],
  [['faye', 'Ơ, lại gặp bạn rồi! Hôm trước mình hoảng quá nên chỉ nhầm đường thôi.'], ['faye', 'Mà mình mới nhặt được chìa khoá tháp nè. Mình giấu trong ngõ, vào lấy chung không?']],
  [['faye', 'Khoan, đừng đi! Bạn mình kẹt trong ngõ rồi, một mình mình kéo không nổi.'], ['faye', 'Nhanh lên, chút xíu thôi mà!']],
];
const so = k => { const t = X.s.dem || (X.s.dem = {}); return t[k] || (t[k] = { thang: 0, gap: 0, vong: -1, phe: 0 }); }, dem = () => X.s.vong || 0, roi = k => so(k).vong === dem();

const BAIRA = {}, hinh = k => { if (o[k]) return o[k]; if (!BAIRA[k]) { const n = BAIRA[k] = C.tao(k); n.g.visible = false; n.goc = 0; n.g.position.set(0, -40, 0); C.DIEN.push(n); } return BAIRA[k]; };
const CHO = {}; let trongNha = null, cho1 = 0, coreThap = null;
function cho2() { if (CHO.bgO) return; const H = C.H, game = H.CUA.find(c => c.loai === 'game'), hall = H.CUA.filter(c => c.ten === 'Scisft Hall').sort((a, b) => a.x - b.x)[0]; api.GAME = game; CHO.bgO = X.trong1(W(81.5), 112, .5); CHO.bgS = X.trong1(hall.x + 3.5, hall.z + 1, .4); CHO.noah = X.trong1(W(157.9), 82.6, .4); CHO.noel = X.trong1(CHO.noah[0] - 1, CHO.noah[1] + .25, .3); CHO.faye = X.trong1(W(128.5), 51, .5); CHO.riina = [W(89.2), 82.72]; }
const quayVe = { bgO: -.6, bgS: .5, noah: .2, noel: .5, faye: .3, riina: 0 };


function rai() { if (!X) return; dung(); cho2(); for (const k of ['bgO', 'bgS', 'riina', 'noah', 'noel', 'faye']) { const n = o[k]; n.ngoi = k === 'riina'; n.dau2 = 0; if (k === 'faye' && (roi('faye') || so('faye').phe === dem() + 1)) { S.xuong(n); n.g.visible = false; continue; } const [x, z] = CHO[k]; S.len(n, x, z, quayVe[k], n.ngoi ? .42 : 0); } }
api.dung = dung; api.noi = ctx => { X = ctx; }; api.rai = rai; api.o = o; api.CHO = CHO; api.NGUOI = NGUOI;
api.don = () => { window.GOI?.tat(); if (vali) vali.visible = false; cho1 = 0; };
api.gan = (thu, r) => { if (!X || !vali || C.ngay) return; if (r) { const k = trongNha; if (k && o[k].g.visible) { const p = o[k].g.position; thu(p.x, p.z, 1.5, 1.5, 'Nói chuyện', () => hoi(k), .3); } return; } for (const k of ['bgO', 'bgS', 'riina', 'noah', 'faye']) { const v = S.vai.get(o[k]); if (v && o[k].g.visible) thu(v.p.x, k === 'riina' ? 83.5 : v.p.z, 1.85, 1.5, 'Nói chuyện', () => hoi(k), .7); } };
api.vaoPhong = (c, r) => { if (!vali || C.ngay || X.s.buoc !== 'tudo') return; trongNha = c === X.TRO ? 'bgP' : c === api.GAME ? 'bgX' : null; if (!trongNha) return; const n = o[trongNha], [x, z] = trongNha === 'bgP' ? [r.X + 4.5, 2.3] : [r.X + 5.35, 1.4]; n.dau2 = 0; S.len(n, x, z, PI); if (trongNha === 'bgP') { vali.position.set(x - .46, 0, z + .2); vali.visible = true; } };
api.raPhong = () => { if (trongNha) { S.xuong(o[trongNha]); o[trongNha].g.visible = false; } if (vali) vali.visible = false; trongNha = null; };
api.nhip = dt => { if (!X || !vali || C.ngay || X.s.buoc !== 'tudo' || S.dang || VAN.dang) return window.GOI?.tat(); if (C.trong) { GOI.tat(); for (const k of ['bgO', 'bgS', 'riina', 'noah', 'noel', 'faye']) o[k].g.visible = false; return; } for (const k of ['bgO', 'bgS', 'riina', 'noah', 'noel', 'faye']) { const v = S.vai.get(o[k]); if (!v) continue; const d = Math.hypot(v.p.x - C.P.x, v.p.z - C.P.z); o[k].g.visible = d < 45; const nhin = window.GOI && !GOI.mu && GOI.con(k); if (nhin && !v.den) v.q = GOI.huong(k, quayVe[k]); else if (d < 3 && !v.den) S.quayMat(o[k], C.P); else if (!v.den) v.q = quayVe[k]; }
  GOI.nhip(dt);

  if (X.s.doiThap && !C.khoa && !C.noi) { const gan1 = Math.hypot(C.P.x - W(47.5), C.P.z - 50.5) < 5; cho1 = gan1 ? cho1 + dt : 0; if (cho1 > 14) { cho1 = 0; bayThap(); } } };


const themManh = k => DOI.them(k); // mảnh chân dung nằm ở doi.js
function theDat(k) { const s = so(k); if (s.datVong !== dem() || !s.dat) { const ds = D.FNS.filter(f => (D.FN_RANK[f] || 0) >= 5 && !['peek', 'encore'].includes(f)), moi = ds.filter(f => !C.kho.the[f]), l = moi.length ? moi : ds; s.dat = l[Math.random() * l.length | 0]; s.datVong = dem(); X.luu(); } return s.dat; }
const duThe = () => VAN.duBai() >= VAN.TOI_THIEU && C.tongKho() > 0;

async function dauVoi(k, ep) {
  const g = NGUOI[k], n = o[k], dat = theDat(k), ten = C.TEN[k][0];
  const co = Object.entries(C.kho.the).sort((a, b) => b[1] - a[1]), i = await VAN.chon('Cậu đặt lá nào?', `${ten} đặt ${C.tenMon(dat)}: ${C.moMon(dat)} Thắng thì lấy lá đó, thua thì mất lá cậu đặt.`, [...co.map(([c, m]) => ({ ten: C.tenMon(c), them: '×' + m, mo: C.moMon(c), c: BAI.ma(c) })), ...(ep ? [] : [{ ten: 'Thôi, không đấu', lop: 'tin' }])], 'dai', h => { const r = BAI.el(h, 'div', 'datCuoc'); BAI.the(r, BAI.ma(dat), '').onclick = () => BAI.docThe(BAI.ma(dat)); BAI.el(r, 'span', '', `${ten} đặt lá này`); }); if (i >= co.length) return null;
  const minh = co[i][0], r = C.trong, [x, z] = r ? [r.X + r.w / 2 - .2, 4.5] : X.trong1(...(k === 'riina' ? [W(91), 86] : [CHO[k][0], CHO[k][1] + 1.2]), 2.3); S.xuong(n); n.ngoi = 0; n.dau2 = 1;
  g.doi.forEach(hinh); const kq = await VAN.dau({ ten, mau: C.TEN[k][1], chu: n, doi: g.doi, hinh, x, z, kem: k === 'noah' ? dich => { if (dich === o.noah) S.len(o.noel, x + 1.95, z - 1.7, -.5); else if (dich === o.noel) S.len(o.noah, x + 1.95, z - 1.7, -.5); else S.len(o.noel, x + .8, z - 2.3, -.3); } : null });
  const s = so(k); s.vong = dem(); if (kq === 1) { s.thang++; C.themMon(dat); } else if (kq === 2) C.themMon(minh, -1); X.luu(); C.veTui(); S.xuong(...C.hang.map(h => C.ba[h])); for (const h of Object.values(BAIRA)) { S.xuong(h); h.g.visible = false; } C.den(x, z); C.tha1(.8);
  if (r) { S.len(n, x + 1.5, z - .6, -PI / 2); } else { rai(); if (k === 'riina') { n.ngoi = 0; S.len(n, x + 1.5, z - .4, -PI / 2); } else if (k === 'faye') S.len(n, x + 1.5, z - .4, -PI / 2); } n.dau2 = 0; C.P.set(x, 0, z);
  await X.noi([B(kq === 1 ? `Thắng ván. Nhận được thẻ ${C.tenMon(dat)}.` : kq === 2 ? `Thua ván. Mất ${C.VK(minh) ? '' : 'thẻ '}${C.tenMon(minh)}.` : 'Hoà. Hai bên giữ lại thẻ của mình.')]); return kq === 1 ? 1 : 0;
}

function donVan(x, z) { S.xuong(...C.hang.map(h => C.ba[h])); for (const h of Object.values(BAIRA)) { S.xuong(h); h.g.visible = false; } C.den(x, z); C.tha1(.8); for (const n of Object.values(o)) { n.dau2 = 0; n.g.visible = false; } rai(); X.raiCore(); LOAN.rai(); window.CAO?.rai(); window.BAC?.rai(); C.P.set(x, 0, z); }
const thieuBai = () => [B(`Muốn đấu cần bộ bài ít nhất ${VAN.TOI_THIEU} lá. Cậu mới xếp được ${VAN.duBai()} lá, tính cả vũ khí ba người mang sẵn.`)];
const hoi = k => X.canh(async () => { S.quayMat(o[k], C.P); const nv = X.s.nv; if (NGUOI[k].bong) await bong(k, nv); else await ({ riina, noah, faye })[k](nv); X.luu(); });

async function muon(k, ds = []) { if (roi(k)) { ds = ds.slice(); } else ds = [...ds, { ten: 'Đấu một ván', mo: `${C.TEN[k][0]} đặt ${C.tenMon(theDat(k))}`, v: 'dau' }]; if (!ds.length) return ''; ds.push({ ten: 'Đi tiếp', v: '' }); return ds[await VAN.chon(C.TEN[k][0], [], ds)].v; }

async function bong(k, nv) {
  const g = NGUOI[k], s = so(k); s.gap++; await X.noi([[k, s.thang && !roi(k) || s.thang < 2 ? g.loi : g.nho]]); if (!X.s.thayBong) { X.s.thayBong = 1; await X.noi(nv === 'luke' ? [LU('Người đó không có bóng dưới chân… Anh nghĩ mình cứ nói chuyện bình thường thôi.')] : nv === 'leon' ? [LE('Không có bóng. Đứng yên đó.')] : [CL('Người này mờ quá, như ảnh cũ ấy ạ.')]); }
  if (await muon(k) !== 'dau') return; if (!duThe()) return X.noi(thieuBai()); const kq = await dauVoi(k); if (kq === null) return; if (!kq) return X.noi([[k, 'Cậu còn nhớ đường về không? Vậy thì về đi.']]);
  await X.noi([[k, s.thang === 1 ? g.thua : g.nho], ...(nv === 'clevia' && s.thang === 1 ? [B(g.cham), CL('…Em vừa thấy chỗ người này từng đứng.')] : [])]); const ds = g.doi; await X.noi(await DOI.chonManh(ds));
}
async function riina(nv, goi) {
  const s = so('riina'), R = c => ['riina', c]; s.gap++; await X.noi(s.gap === 1 ? [R('Ủa, mấy anh chị cũng vô được đây hả? Ghê thật đó.')] : roi('riina') ? [R('Đêm mai đấu tiếp nha. Giờ em ngắm sông.')] : [R(goi ? 'Lại là mấy anh chị hả? Thấy rồi nha, trốn gì nữa.' : 'Lại là mấy anh chị hả? Ngồi chơi nè, lan can còn rộng lắm.')]);
  if (goi) await X.noi([R(duThe() ? 'Đi ngang cầu của em thì đấu một ván rồi hẵng đi nha!' : 'Ủa, có nhiêu đây lá thôi hả? Thôi đi đi, bữa sau đấu.')]); if (goi && !duThe()) return;
  const v = goi ? 'dau' : await muon('riina', X.s.riinaThat ? [] : [{ ten: 'Hỏi cách vào tháp', v: 'thap' }]);
  if (v === 'thap') { await X.noi([R('Dễ mà. Đứng dưới chân tháp đợi hết đêm là cửa tự mở à.'), ...(nv === 'luke' ? [LU('Anh thấy có gì đó lệch lệch… Mà anh không chắc là lệch ở chỗ nào.')] : [])]); X.s.doiThap = 1; return; }
  if (v !== 'dau') return; if (!duThe()) return X.noi(thieuBai()); const kq = await dauVoi('riina', goi); if (kq === null) return; if (!kq) return X.noi([R('Hên thôi, hên thôi à. Lá này em giữ nha.')]);
  const moi = !X.s.riinaThat; X.s.riinaThat = 1; X.s.doiThap = 0; await X.noi([R(moi ? 'Kì ghê… Thôi nói thiệt nè, cửa đó thiếu đồ. Thiếu tới bốn món lận.' : 'Kì ghê, thua nữa rồi. Hết trơn chuyện để kể luôn.'), ...themManh('riina')]);
}
async function noah(nv, goi) {
  const s = so('noah'), N = c => ['noah', c], I = c => ['noel', c]; S.quayMat(o.noel, C.P); s.gap++; await X.noi(s.gap === 1 ? [N('Ai xếp các người vào đây? Trong danh sách không có lần này.'), I('Anh tôi hỏi thật đấy. Chúng tôi cũng không biết.'), ...(nv === 'leon' ? [I('Anh Leon cũng ở đây à. Vậy thì đỡ lo hơn một chút.'), LE('Hai người đứng ngoài này làm gì.'), N('Đứng thì đứng. Trong trường có chỗ tôi không vào.')] : [])] : [N(roi('noah') ? 'Đêm nay đấu đủ rồi.' : 'Lại là các người.'), ...(nv === 'leon' && !roi('noah') ? [I('Anh Leon, sân bên trong vẫn vậy. Anh đi khẽ thôi nhé.')] : [])]);
  if (goi) { await X.noi([N(duThe() ? 'Đã tới đây thì đấu một ván rồi đi.' : 'Bài chưa đủ. Đi đi.')]); if (!duThe()) return; }
  const v = goi ? 'dau' : await muon('noah', [{ ten: 'Hỏi cách vào tháp', v: 'thap' }]); if (v === 'thap') return X.noi([N('Hỏi người khác đi.'), I('Chuyện đó chúng tôi không nói được. Xin lỗi nhé.')]);
  if (v !== 'dau') return; if (!duThe()) return X.noi(thieuBai()); const kq = await dauVoi('noah', goi); if (kq === null) return; if (!kq) return X.noi([I('Ván này sát thật. Lá này chúng tôi giữ nhé.')]);
  S.quayMat(o.noel, o.noah); await X.noi([...(s.thang === 1 ? [N('Trong phòng y tế có người đứng. Đừng hỏi tôi họ là ai.'), B('Noid nhìn anh mình, không nói gì.')] : [N('Được rồi. Cầm lấy.')]), ...themManh(DOI.so(s.thang % 2 ? 'noah' : 'noel') < DOI.CAN ? s.thang % 2 ? 'noah' : 'noel' : s.thang % 2 ? 'noel' : 'noah'), ...TAT.cho('ve')]);
}
async function faye(nv) {
  const s = so('faye'), F = c => ['faye', c]; if (roi('faye')) return X.noi([F('Thôi, đêm nay mình nghỉ. Bạn đi đi.')]); if (s.thang) { await X.noi([F('Lại bạn à. Khỏi diễn nữa nhỉ.')]); if (await muon('faye') !== 'dau') return; }
  else { const t = TRUYENFAYE[s.gap % TRUYENFAYE.length]; await X.noi([...t, ...(nv === 'luke' ? [LU('Có gì đó lệch lệch… Người này nói nhanh quá.')] : [])]); const tin = await VAN.chon('Đi theo vào ngõ không?', [], [{ ten: 'Tin, đi theo' }, { ten: 'Không tin' }]) === 0; s.gap++;
    if (!tin) { await X.noi([F('Ơ… vậy thôi.'), B('Người đó quay đi, bước chân chẳng vội chút nào.')]); s.phe = dem() + 1; S.xuong(o.faye); o.faye.g.visible = false; return; }
    await X.man(async () => { const [x, z] = X.trong1(CHO.faye[0] + 1.5, CHO.faye[1] - 1.2, .5); C.den(x, z + .6); S.len(o.faye, x + 1.1, z + .4, -PI / 2); }); await X.noi([B('Cuối ngõ là một bức tường. Phía sau lưng có tiếng cười.'), F('Bạn dễ thương ghê. Giờ thì đặt thẻ xuống đi.')]); C.TEN.faye[0] = 'Faye'; if (!duThe()) { await X.noi([F('Khoan, có nhiêu đây thẻ thôi hả? Thôi, bạn đi đi. Kiếm thêm rồi quay lại.')]); s.phe = dem() + 1; S.xuong(o.faye); o.faye.g.visible = false; return; } }
  if (!duThe()) return X.noi(thieuBai()); const kq = await dauVoi('faye', !s.thang); if (kq === null) return; if (!kq) { await X.noi([F('Cảm ơn nha, bạn tốt ghê.')]); } else { const ds = NGUOI.faye.doi; await X.noi([F('Chán thật. Mấy người trước dễ tin hơn nhiều.')]); await X.noi([...await DOI.chonManh(ds), ...TAT.cho('chia')]); }
  S.xuong(o.faye); o.faye.g.visible = false;
}
const bayThap = () => X.canh(async () => { const [x, z] = X.trong1(W(47.5), 51.6, .9), c = coreThap || (coreThap = X.thanhCore('coreB', '#ff4f5a')); C.dung(); C.P.set(x, 0, z); S.len(c, x + 3.4, z + .4, -PI / 2); c.b.nguc.visible = true; C.not(110, .14, 1.6, 70); await X.noi([B('Cửa tháp không mở. Có thứ gì đó đang đi tới từ phía quảng trường.')]); X.s.doiThap = 0; X.s.biLua = 1; const t = await S.danh({ dich: c, dang: 'leon', k: .92, the: ['protect'], canh: 'thanhpho', x, z }); X.luu(); S.xuong(c); c.g.visible = false; if (!t) return X.thua(); S.xuong(...C.hang.map(k => C.ba[k])); C.den(x, z); C.tha1(.8); await X.noi([...X.tangThe(X.theLa(), 'Chỗ nó vừa đứng có một lá bài úp. '), ...X.loc([LU('Vậy là đợi ở đây không phải cách rồi.'), LE('Con nhóc ngồi trên cầu.')])]); });
api.goiToi = k => NGUOI[k].bong ? bong(k, X.s.nv) : ({ riina, noah, faye })[k](X.s.nv, 1);
return Object.defineProperty(Object.assign(api, { hoi, roi, dem, so, hinh, donVan, dauVoi, theDat, themManh, bayThap, get trongNha() { return trongNha; } }), 'X', { get: () => X });
})();
