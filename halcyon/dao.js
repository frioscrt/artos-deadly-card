


window.DAO = (() => {
const A0 = TANG, { B, LU, LE, CL, phong, khoi, san, cauThang, ruong, chan, mo, catLam, cho, keu, giuHang, moSong, bong, st, sv, luu, noi, X, raPho } = A0.KIT, C = CHOI, S = DAU, D = DC, { T, K, P } = C, PI = Math.PI, { hop } = K;
const I = 9, O = 2.5, COT = 5, ZT = 3.3, ZC = 2.2; // I: số phòng trong tháp; O: cạnh một ô; ZT: khoảng trống trước thang; ZC: chỗ đứng đầu tầng
const d = () => sv().dao || (sv().dao = { tang: 1, moc: 1, cao: 0, hat: 1 + Math.random() * 1e6 | 0, xong: 0, da: [], skin: 0 }), moDuoc = () => !!(sv().buoc === 'tudo' && (sv().chay || sv().cap));
const kieu = t => t % 5 === 0 ? 'ban' : t % 2 ? 'den' : 'core', ten = t => `Tầng lạ ${t}`;
const MAU = [ // nền, nền xen, vách, nẹp, ánh đèn, nền trời
  ['#2b2740', '#3a3554', '#4a5070', '#a98a55', '#c9d2ff', '#0a0812'], ['#4a3a34', '#564339', '#6d4f3e', '#3a2b28', '#ffdcae', '#0c0807'],
  ['#39464a', '#435256', '#7f9296', '#c8d6d4', '#d8fff4', '#071012'], ['#47202c', '#552836', '#6b3044', '#c99a62', '#ffc9b8', '#10060a']];
const SUC = { ...LOAN.SUC }, suc = (k, t) => +(SUC[k] * .95 * Math.min(1.5, 1 + .025 * (t - 1))).toFixed(3);
const ngau = hat => { let a = hat >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };



function meCung(t, hat) {
  const r = ngau(hat * 131 + t * 977), H = Math.min(7, 4 + (t / 4 | 0)), ng = Array.from({ length: H + 1 }, () => Array(COT).fill(1)), doc = Array.from({ length: H }, () => Array(COT - 1).fill(1)), da = Array.from({ length: H }, () => Array(COT).fill(0)), giua = COT >> 1;
  const di = [[giua, H - 1]]; da[H - 1][giua] = 1; while (di.length) { const [c, j] = di[di.length - 1], k = [[c + 1, j], [c - 1, j], [c, j + 1], [c, j - 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < COT && b < H && !da[b][a]); if (!k.length) { di.pop(); continue; } const [a, b] = k[r() * k.length | 0]; if (b === j) doc[j][Math.min(a, c)] = 0; else ng[Math.max(b, j)][c] = 0; da[b][a] = 1; di.push([a, b]); }
  for (let i = 0; i < 4; i++) { const j = r() * H | 0; if (r() < .5) doc[j][r() * (COT - 1) | 0] = 0; else if (j) ng[j][r() * COT | 0] = 0; } // vài lối vòng, gặp Core đi tuần còn né được
  ng[H][giua] = 0; const a = r() * COT | 0; ng[0][a] = ng[0][(a + 2 + (r() * 2 | 0)) % COT] = 0;
  const ke = (c, j) => [[c + 1, j, c < COT - 1 && !doc[j][c]], [c - 1, j, c > 0 && !doc[j][c - 1]], [c, j + 1, j < H - 1 && !ng[j + 1][c]], [c, j - 1, j > 0 && !ng[j][c]]].filter(e => e[2]);
  const xa = (c, j) => { const q = [[c, j]], tu = { [j * COT + c]: -1 }; for (const [x, y] of q) for (const [u, v] of ke(x, y)) if (tu[v * COT + u] === undefined) { tu[v * COT + u] = y * COT + x; q.push([u, v]); } return { q, tu }; };
  const duong = (a, b) => { const { tu } = xa(...a), l = []; let i = b[1] * COT + b[0]; while (i >= 0 && l.length < 60) { l.unshift([i % COT, i / COT | 0]); i = tu[i]; } return l; };
  const q = xa(giua, H - 1).q, cut = q.filter(([c, j]) => ke(c, j).length === 1 && !(c === giua && j === H - 1)), con = q.slice().reverse().filter(e => !cut.includes(e)), cho3 = [...cut.reverse(), ...con]; // ngõ cụt xa nhất đứng trước
  return { H, ng, doc, r, q, ke, duong, cho3 };
}
let nay = null; // tầng đang đứng: {o, m, den: bóng xanh, boss}
function dung({ X: GX }) {
  const t = d().tang, m = meCung(t, d().hat), W = COT * O, M = MAU[(d().hat + t) % MAU.length], o = phong(GX, { w: W, d: ZT + m.H * O + ZC, cx: W / 2, ten: ten(t), dem: true, den: M[4], denK: .7, sangK: .95, sang: [M[4], '#37304c', .95, M[4], .34, M[5]] }), { g } = o, A = [], h = 1.7, zj = j => ZT + j * O;
  san(o, K.tranh(256, 256, x => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = M[(i + j) % 2]; x.fillRect(i * 64, j * 64, 64, 64); x.strokeStyle = 'rgba(255,255,255,.07)'; x.strokeRect(i * 64 + 1, j * 64 + 1, 62, 62); } }), 2.5);
  const ngang = (c, z) => { A.push(hop(c * O, 0, z - .06, O, h, .12, M[2]), hop(c * O, h, z - .08, O, .07, .16, M[3]), hop(c * O, .55, z + .06, O, .05, .02, M[3])); chan(o, c * O, z - .08, (c + 1) * O, z + .08); };
  const dung1 = (x, z) => { A.push(hop(x - .06, 0, z, .12, h, O, M[2]), hop(x - .08, h, z, .16, .07, O, M[3])); chan(o, x - .08, z, x + .08, z + O); };
  m.ng.forEach((l, j) => l.forEach((v, c) => v && ngang(c, zj(j)))); m.doc.forEach((l, j) => l.forEach((v, c) => v && dung1((c + 1) * O, zj(j))));
  A.push(hop(0, 0, 0, W, 2.3, .08, M[2]), hop(0, 1.2, .08, W, .06, .03, M[3]), hop(-.1, 0, 0, .1, 1.7, o.d, M[2]), hop(W, 0, 0, .1, 1.7, o.d, M[2])); chan(o, 0, -.2, W, .12); g.add(khoi(A, catLam()));
  for (let j = 0; j <= m.H; j += 2) for (const c of [1, 3]) { const q = S.dom(M[4], 2.4); q.position.set(c * O, 1.9, zj(j)); q.material.opacity = .22; g.add(q); }
  o.thang = cauThang(o, W / 2, .12, !d().xong); chan(o, W / 2 - .8, 0, W / 2 + .8, .35); o.ra = o2 => hoiRa(o2);
  const O3 = ([c, j]) => [(c + .5) * O, zj(j) + O / 2], k = kieu(t); nay = { o, m, t, k, den: [], boss: null }; let dung3 = 0;
  if (k === 'den') m.cho3.slice(0, 3).forEach((e, i) => { const [x, z] = O3(e), q = S.dom('#6fc4ff', 1.5), nhan = new T.Mesh(new T.OctahedronGeometry(.16), new T.MeshBasicMaterial({ color: '#bfe6ff' })); q.position.set(x, .75, z); nhan.position.set(x, .75, z); g.add(q, nhan); nay.den.push({ i, x: GX + x, z, q, nhan, xong: d().da.includes(i) }); dung3++; });
  if (t > d().cao) { const [x, z] = O3(m.cho3[dung3] || m.q[m.q.length - 1]); ruong(o, x, z - .3, `la${d().hat}-${t}`); }
  if (k !== 'ban') { const so = Math.min(2, 1 + (t / 6 | 0)); o.tuan = []; for (let i = 0; i < so; i++) { const xaDau = m.q.filter(e => e[1] < m.H - 1), a = xaDau[m.r() * xaDau.length | 0], b = xaDau[m.r() * xaDau.length | 0], l = m.duong(a, b); if (l.length > 2) o.tuan.push(l.slice(0, 7).map(O3)); } }
  o.thu.push(thu => { if (d().xong) thu(GX + W / 2, .9, 1.5, 1.9, `Lên tầng lạ ${t + 1}`, len, .5); else if (nay?.boss) { const p = nay.boss.g.position; thu(p.x, p.z, 1.8, 1.7, k === 'ban' ? 'Ngồi vào ván' : 'Lại gần', k === 'ban' ? dauBan : danh, .6); } });
  return o;
}
const daiNay = t => { const r = ngau(d().hat * 7 + t * 31); return LOAN.AI[r() * LOAN.AI.length | 0]; }, trumNay = t => CAO.TAM[(d().hat + (t / 5 | 0)) % CAO.TAM.length];
function bayBoss() { if (!nay || nay.k === 'den' || d().xong) return; const k = nay.k === 'ban' ? CAO.AI[trumNay(nay.t)].doi[0] : daiNay(nay.t), o = nay.boss = bong(k); o.dangDao = k; o.g.scale.setScalar(nay.k === 'ban' ? 1 : 1.15); S.len(o, nay.o.X + nay.o.cx, 1.35, 0); if (!nay.chanB) { const x = nay.o.cx; nay.chanB = chan(nay.o, x - 1.1, .9, x + 1.1, 1.5); K.chan.push(nay.chanB); } }
function catBoss() { if (!nay?.boss) return; S.xuong(nay.boss); nay.boss.g.visible = false; nay.boss = null; if (nay.chanB) mo(nay.chanB); }


async function vao() { await C.vaoNha(Object.assign(A0.NHA[I], { ten: ten(d().tang), x: VET.THAP[0], y: 0, z: VET.THAP[1] })); }
const sach = () => { const h = st(); if (h.ha) h.ha.ds = h.ha.ds.filter(i => !i.startsWith(I + '-')); for (const k in h.ruong) if (k.startsWith('la')) delete h.ruong[k]; };
function len() { const s = d(); s.tang++; s.xong = 0; s.da = []; if (s.tang % 5 === 1) s.moc = s.tang; sach(); luu(); keu.cua(); vao(); }
async function thua() { const s = d(), cu = s.tang; s.tang = s.moc; s.hat = 1 + Math.random() * 1e6 | 0; s.xong = 0; s.da = []; sach(); luu(); S.xuong(...C.hang.map(k => C.ba[k])); catBoss(); C.tha1(0); A0.sau(async () => { await vao(); X().canh(() => noi([B(cu === s.moc ? `Sàn mở ra rồi khép lại. Vẫn là tầng lạ ${s.moc}, mà lối đi khác hẳn.` : `Sàn mở ra dưới chân. Rơi về tầng lạ ${s.moc}, lối đi đã xáo lại hết. Thẻ vẫn còn đủ.`)])); }); }
async function qua(loi) {
  const s = d(), t = s.tang, moi = t > s.cao, them = []; s.xong = 1; s.cao = Math.max(s.cao, t); if (t % 5 === 0) { const n = moi ? 3 : 1; sv().vun = (sv().vun || 0) + n; them.push(B(`Nhận được ${n} vụn Core. Đang có ${sv().vun}.`)); } luu(); await moSong(nay.o);
  await noi([...loi, ...them, ...(moi && nay.k !== 'den' ? X().tangThe(X().theLa()) : []), ...(t % 5 === 0 ? [B(`Kỷ lục: tầng ${s.cao}. Từ giờ có thua cũng chỉ rơi về tầng lạ ${t + 1}.`)] : []), ...DOI.rieng()]);
  if (t % 10 === 0 && t > (s.skin || 0)) { s.skin = t; luu(); await CAO.thuongSkin(); } X().viecTuDo(); window.TUI?.cham();
}
const danh = () => X().canh(async () => {
  const o = nay.boss, k = o.dangDao, h = giuHang(), x = P.x, z = P.z, t = nay.t; C.dung(); S.quayMat(C.ba[C.hang[0]], o); S.quayMat(o, P); o.lam?.([-2.4, .5], 600); C.not(95, .16, 1.2, 60); await cho(600);
  const kq = await S.danh({ dich: o, dang: k, trum: true, ten: 'Core dáng ' + BAI.ten(k), mau: BAI.mau(k), k: suc(k, t), the: D.LEO.thuPham(t > 9 ? 3 : 2, D.LEO.hopThe(D.LEO.THE_DICH, k)), canh: 'sankhau', san: 'sankhau', cho: ten(t), x, z, huongDan: false }); if (!kq) return thua();
  window.SUU?.core(k); S.xuong(...C.hang.map(a => C.ba[a])); catBoss(); C.den(x, z); C.vet = h; C.tha1(.6); await qua([B('Cái bóng tan đi. Song sắt phía sau kéo lên.')]);
});
const dauBan = () => X().canh(async () => {
  const q = trumNay(nay.t), a = CAO.AI[q]; C.dung(); S.quayMat(nay.boss, P); if (VAN.duBai() < VAN.TOI_THIEU) return noi([B(`Muốn đấu cần bộ bài ít nhất ${VAN.TOI_THIEU} lá. Cậu mới xếp được ${VAN.duBai()} lá.`)]);
  const c = await VAN.chon(`Bóng của ${a.ten}`, [`Chơi đúng bộ bài của ${a.ten}. Thắng thì lên tiếp, thua thì rơi về tầng lạ ${d().moc}.`], [{ ten: 'Đấu một ván' }, { ten: 'Để sau', lop: 'tin' }], 'dai', h => VAN.doiDau(h, a.doi)); if (c) return;
  const h = giuHang(), x0 = P.x, z0 = P.z, kq = await VAN.dau({ ten: `Bóng của ${a.ten}`, mau: a.mau, chu: nay.boss, doi: a.doi, bo: a.bo, hinh: bong, x: nay.o.X + nay.o.cx, z: 2.6 }); S.xuong(...C.hang.map(k => C.ba[k])); for (const k of a.doi) { S.xuong(bong(k)); bong(k).g.visible = false; } if (kq === 2) return thua();
  C.den(x0, z0); C.vet = h; C.tha1(.8); if (!kq) { bayBoss(); return noi([B('Hoà. Cái bóng xào lại bài, chờ ván nữa.')]); } nay.boss && catBoss(); await qua([B('Cái bóng úp bài xuống rồi tan vào vách.')]); await noi(await DOI.chonManh(a.doi));
});
async function hoiRa() { if (C.khoa || C.noi) return; const k = await VAN.chon(ten(d().tang), 'Ra rồi vào lại thì vẫn tới đúng tầng này.', [{ ten: 'Trở ra phố' }, { ten: 'Ở lại', lop: 'tin' }]); if (k === 0) raPho(); }


Object.defineProperty(A0.TEN, I, { enumerable: false, get: () => ten(d().tang) }); A0.DUNG[I] = dung; A0.NHA[I] = { ten: 'Tầng lạ', loai: 'thap', hat: 3, tuDung: a => dung(a), tang: I, x: 0, y: 0, z: 0 };
A0.LOIMO[I] = [B('Thang dừng ở một tầng không có số. Lối đi vừa xếp lại, vách còn rung nhẹ.'), LU('Chỗ này… hồi nãy đâu có.'), CL('Mỗi lần mình lên chắc nó lại xáo nữa đó anh.'), LE('Vậy thì leo.')];
let n0 = 0; A0.PHU[I] = { vao: () => {}, sauVao: bayBoss, ra: () => { catBoss(); nay = null; }, thua, viec: () => d().xong ? `Lên tầng lạ ${d().tang + 1}` : nay?.k === 'den' ? `Chạm đủ ba bóng xanh (${d().da.length}/3)` : nay?.k === 'ban' ? 'Một cái bóng đang chờ ván bài' : 'Tìm đường tới chỗ Core chặn lối',
  nhip: (dt, n) => { if (!nay || nay.k !== 'den') return; n0 = n; for (const e of nay.den) { if (e.xong) { e.nhan.visible = false; e.q.material.opacity = .12; continue; } e.nhan.rotation.y = n / 700; e.nhan.position.y = .75 + Math.sin(n / 420 + e.i) * .07; e.q.material.opacity = .6; if (!C.khoa && !C.noi && Math.hypot(P.x - e.x, P.z - e.z) < .75) { e.xong = 1; d().da.push(e.i); luu(); [660, 880, 1175].forEach((f, i) => C.not(f, .07, .22, f, i * .08)); X().viecTuDo(); if (nay.den.every(q => q.xong)) X().canh(() => { C.dung(); return qua([B('Ba bóng xanh tắt cùng lúc. Phía trên có tiếng song sắt kéo lên.')]); }); } } } };


let cua = null; const CHO = () => [VET.THAP[0] + 2.7, VET.THAP[1] + .1];
function nhip() {
  const mo1 = moDuoc() && !C.ngay && !C.trong; if (!cua) { if (!mo1) return; const [x, z] = CHO(); cua = new T.Group(); cua.add(khoi([hop(-.72, 0, -.12, .14, 2.15, .24, '#8a7c94'), hop(.58, 0, -.12, .14, 2.15, .24, '#8a7c94'), hop(-.78, 2.15, -.14, 1.56, .2, .28, '#a89ab0')]), new T.Mesh(new T.PlaneGeometry(1.16, 2.15).translate(0, 1.075, 0), new T.MeshBasicMaterial({ color: '#bfe6ff', fog: false })), new T.Mesh(K.gop([hop(-.012, 0, .01, .024, 2.15, .01, '#4f7f9a')]), K.lam())); const q = S.dom('#6fc4ff', 3.4); q.position.set(0, 1.2, .2); q.material.opacity = .5; cua.add(q); cua.position.set(x, 0, z); C.sc.add(cua); }
  cua.visible = mo1 && !S.dang && !window.VAN?.dang;
}
const gan = (thu, r) => { if (r || !moDuoc() || C.ngay) return; const [x, z] = CHO(); thu(x, z + .5, 1.3, 1.9, 'Vào thang máy lạ', async () => { if (C.khoa) return; const s = d(), k = await VAN.chon('Thang máy lạ', [s.cao ? `Kỷ lục: tầng ${s.cao}. Đang dở ở tầng lạ ${s.tang}.` : 'Trong thang không có nút số nào, chỉ có một mũi tên chỉ lên.', 'Mỗi tầng xáo một kiểu. Cứ năm tầng có một chỗ nghỉ, thua thì rơi về đó.'], [{ ten: `Lên tầng lạ ${s.tang}` }, { ten: 'Để sau', lop: 'tin' }]); if (k === 0) vao(); }, .6); };
const mangTheo = () => sv().dao ? { dao: { ...sv().dao } } : {};
return { d, kieu, suc, meCung, moDuoc, vao, gan, nhip, mangTheo, len, thua, CHO, trumNay, daiNay, get nay() { return nay; } };
})();
