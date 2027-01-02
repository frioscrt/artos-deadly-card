


window.DOI = (() => {
const C = CHOI, D = DC, S = DAU, T = C.T, V = C.V, K = C.K, { el } = BAI, $ = s => document.querySelector(s), B = c => ['bien', c];
const CAN = 5, BA3 = ['luke', 'clevia', 'leon'], X = () => DEM.X, sv = () => window.TRUYEN?.s || {}, luu = () => X().luu(), ten = k => D.CHARS[k].ten;


const KY = {
  luke: ['Một căn phòng kín gió. Có người đổi chỗ cho cậu.', 'Người đó bảo tay trái cậu cao quá, ra đấy chỉ tổ mất mặt.', 'Từ hôm đó, trong câu lạc bộ chỉ còn mình cậu nhớ tên người ấy.'],
  leon: ['Một cậu bé đứng giữa hai căn nhà, ba lô đeo sẵn trên vai.', 'Có lần cậu bỏ đi ba ngày. Không ai tìm.', 'Nhiều năm sau, lần đầu tiên có người chạy đi tìm cậu.'],
  riina: ['Một cô bé mười một tuổi nhận tấm thẻ từ tay thầy.', 'Chiếc ô đen bung ra, rộng hơn cả người cô.', 'Cô bật cười, hỏi bao giờ được chơi tiếp.'],
  gerald: ['Giảng đường kín chỗ. Thầy giáo viết hết một bảng rồi đặt phấn xuống.', 'Tan học, không ai nhớ nổi mặt thầy.', 'Cái cặp da cũ đã ra khỏi cửa. Cái bóng thì còn ở lại.'],
  vesper: ['Một cô bé hát giữa phố đông. Người ta dừng lại nghe, không để ý túi áo mình nhẹ đi.', 'Nhiều năm sau, cô hát và cả nước dừng lại.', 'Đèn sân khấu tắt. Cô vẫn đứng đó, tay chưa buông micro.'],
  noah: ['Khuya rồi. Anh ngồi khắc từng nét lên thân một mũi tên.', 'Những mũi tên bên cạnh đã kín chữ.', 'Có tiếng gõ cửa. Anh lật úp mũi tên xuống rồi mới trả lời.'],
  noel: ['Ngực lại đau, mà soi gương mãi không thấy vết thương nào.', 'Noid bắt đầu đếm những lần như thế.', 'Phòng bên vẫn sáng đèn. Noid đứng ngoài cửa một lúc, rồi về.'],
  sora: ['Bộ đàm gọi lần lượt từng cái tên trong nhóm.', 'Chỉ có tiếng rè trả lời.', 'Cô đứng ngoài hàng rào, gọi lại từ cái tên đầu tiên.'],
  selina: ['Chiếc áo khoác dài quá gối, tay áo phải xắn mấy vòng.', 'Người lớn cúi xuống, bảo em giống mẹ quá.', 'Em gật đầu. Em nghĩ cứ giống thì sẽ được ở lại.'],
  joel: ['Ông gõ lên bức tường, nghe, rồi gõ lại chỗ vừa nãy.', 'Trên bàn có con búp bê đang khâu dở, đường chỉ vụng lắm.', 'Con gái ngủ rồi. Ông khâu nốt tới sáng.'],
  mary: ['Ngoài trời có sấm. Con bé trùm chăn kín đầu.', 'Con búp bê trong lòng cựa một cái, rồi lớn dần lên.', 'Nó ôm lại con bé cho tới khi trời tạnh.'],
  dante: ['Tấm bê tông đè xuống. Dưới lưng anh có một đứa nhỏ.', 'Một tiếng, rồi hai tiếng. Không ai tới.', 'Tới tiếng thứ năm, vai anh không còn biết đau nữa.'],
  edgar: ['Căn phòng sáng đèn, khách ngồi kín hai hàng ghế.', 'Ông rót trà cho từng người, không sánh một giọt.', 'Không ai hỏi ông nghĩ gì. Ông cũng không nói.'],
  viktor: ['Một bàn tay trái đưa dao lên, không run chút nào.', 'Có tiếng nứt chạy dọc trần nhà.', 'Tới giờ ông vẫn nghĩ hôm đó mình chỉ xui.'],
  lysandra: ['Người lớn ngồi quanh bàn, đẩy qua đẩy lại một tờ giấy nợ.', 'Cô bé đứng chờ ở cửa, không ai bảo ngồi.', 'Cô đọc được con số cuối trang. Ra là mình đáng giá chừng ấy.'],
  kaiden: ['Trong phòng, lũ trẻ quây quanh ti vi nghe một ca sĩ hát.', 'Anh tới để đón một người, mà lại đứng chờ ngoài cửa.', '“Thôi, để nó xem hết bài đi.”'],
  sylvie: ['Một con bé bày đồ cũ ra vỉa hè, món nào cũng có giá.', 'Có người hỏi nó để dành nhiều vậy làm gì.', 'Nó cười, bảo cái đó hông bán.'],
  nipharie: ['Năm nào cũng có người tới viện, chọn một đứa trẻ.', 'Cô bé chải tóc thật kỹ, đứng thẳng lưng nhất hàng.', 'Chiếc xe đi khuất. Năm nay vẫn chưa phải cô.'],
  silas: ['Một cậu con trai trèo lên mái nhà hóng gió.', 'Ở dưới kia, cái gì cũng như có người sắp sẵn. Chỉ có gió là không.', 'Cậu xoè cái quạt ra, ngồi cười một mình.'],
  sol: ['Một đứa bé chín tuổi được cha dắt vào xem.', '“Đó mới là hoàn hảo. Con thì không.”', 'Từ hôm đó, nó muốn chính mình là người được chọn ai hoàn hảo.'],
};

const RIENG = {
  silas: [s => s.vet?.bv?.xong && s.leo?.xong?.[7], 'Trong túi áo có một gói giấy gấp tư, không nhớ ai bỏ vào. Bên trong là đủ năm mảnh chân dung của Silas.', [['luke', '…Ừ. Đúng là kiểu của cậu ấy.']]],
  sol: [s => s.dao?.cao >= 20, 'Một phong bì nằm ngay giữa lối, mép dán ngay ngắn. Bên trong là đủ năm mảnh chân dung của Sol.', [['leon', 'Sạch sẽ quá. Nhìn là không ưa.']]] };
const choRieng = () => Object.keys(RIENG).filter(k => so(k) < CAN && !mo(k) && RIENG[k][0](sv()));
function rieng() { const l = []; for (const k of choRieng()) { (sv().manh || (sv().manh = {}))[k] = CAN; l.push(B(RIENG[k][1]), ...X().loc(RIENG[k][2])); } if (l.length) { luu(); l.push(B('Mang tới cái khung trong Lantern Inn thì ghép lại được.')); } return l; }
const coKy = k => !!KY[k], so = k => sv().manh?.[k] || 0, mo = k => !!sv().mo?.[k], du = k => so(k) >= CAN && !mo(k) && coKy(k);
const choGhep = () => Object.keys(sv().manh || {}).filter(du), daMo = () => Object.keys(sv().mo || {}).filter(k => k !== 'leon' && D.CHARS[k]), co = () => [...BA3, ...daMo()];


function them(k) {
  if (so(k) >= CAN || RIENG[k]) return X().tangThe(X().theLa(), `Chân dung ${ten(k)} đủ mảnh rồi. Thay vào đó là `);
  const m = sv().manh || (sv().manh = {}); m[k] = so(k) + 1; luu(); C.not(880, .05, .3, 1320); const l = [B(`Nhận được một mảnh chân dung ${ten(k)}. Đang có ${m[k]} trên ${CAN} mảnh.`)];
  if (m[k] === CAN) l.push(B(sv().thayKhung ? 'Đủ năm mảnh rồi. Mang tới cái khung trong Lantern Inn thôi.' : 'Đủ năm mảnh rồi. Hình như trong Lantern Inn có một cái khung trống vừa cỡ.')); return l;
}

async function chonManh(ds) {
  const c = ds.filter(k => so(k) < CAN); if (!c.length) return them(ds[0]); if (c.length === 1) return them(c[0]);
  return them(c[await VAN.chon('Lấy mảnh chân dung của ai?', `Gom đủ ${CAN} mảnh của một người thì ghép lại được.`, c.map(k => ({ ten: ten(k), k, them: `${so(k)}/${CAN}` })))]);
}



const QUAN = {}; function hinh(k) { if (C.ba[k]) return C.ba[k]; if (!QUAN[k]) { const n = QUAN[k] = C.tao(k); n.ten = 'ta:' + k; n.g.visible = false; n.goc = 0; n.g.position.set(0, -40, 0); C.DIEN.push(n); } return QUAN[k]; }
const cat = o => { if (!Object.values(QUAN).includes(o)) return; S.xuong(o); o.g.visible = false; };

const DANG = {}, KHOP = ['chanT', 'chanP', 'nguc', 'dau', 'tayT', 'tayP'], MAC = new Map(), PHU = new Map(); let lan = 0;
function coi(o) { const m = MAC.get(o); if (!m) return; if (m.x.parent === o.g) o.g.remove(m.x); m.goc.visible = true; if (m.den) o.b.tayP.add(o.b.den); MAC.delete(o); }
const nen = () => { const k = sv().dang; return k && mo(k) && sv().buoc === 'tudo' && !window.VAN?.dang ? k : null; };
const nao = o => { const d = o === C.ba[C.hang[0]] && !window.TU?.mo ? nen() : null; if (d) return d; const i = BA3.find(a => C.ba[a] === o) || PHU.get(o), b = i && window.TU?.bo(i); return b ? i + '-' + b : null; };
const than = k => DANG[k] || (DANG[k] = k.includes('-') ? SKIN.dung(...k.split('-')) : C.N3.tao(k));
function dong(o) {
  const k = nao(o); if (MAC.has(o) && MAC.get(o).k !== k) coi(o); if (!k) return;
  if (!MAC.has(o)) { const n = than(k), x = n.x0 || (n.x0 = n.g.children[0]); for (const [p, m] of MAC) if (m.n === n) coi(p); const m = { o, k, n, x, goc: o.g.children[0], om: !!C.N3.KIEU[k].om, den: k.includes('-') && !!o.b.den }; MAC.set(o, m); o.g.add(x); m.goc.visible = false; if (m.den) n.b.tayP.add(o.b.den); }
  const { n, x, goc, om, den } = MAC.get(o); x.rotation.copy(goc.rotation); x.children[0].position.copy(goc.children[0].position); for (const b of KHOP) { n.b[b].rotation.copy(o.b[b].rotation); if (b === 'nguc' || b[0] === 'c') n.b[b].position.y = o.b[b].position.y; }
  if (o.b.den && !den) n.b.tayP.rotation.set(-o.b.tayT.rotation.x, 0, -.14); if (om && !o.the && !S.dang) { n.b.tayP.rotation.set(-1.02, 0, .5); n.b.tayT.rotation.set(-1.02, 0, -.5); } if (n.b.duoi) n.b.duoi.rotation.set(.12 + Math.abs(o.b.chanT.rotation.x) * .3, 0, o.b.chanT.rotation.x * .12); lan++;
}
const boc = o => { const cu = o.nhip; o.nhip = (dt, nh) => { const r = cu(dt, nh); dong(o); return r; }; }; Object.values(C.ba).forEach(boc);

const theoBo = ds => { for (const k in ds) { PHU.set(ds[k], k); boc(ds[k]); } };

const nhip = () => { for (const [o, m] of MAC) if (m.k !== nao(o)) coi(o); };
const doiDang = k => { sv().dang = k && mo(k) ? k : null; luu(); nhip(); C.not(520, .06, .2, 780); };


const NET = [[[0, 0], [58, 0], [48, 18], [46, 38], [24, 28], [0, 30]], [[58, 0], [100, 0], [100, 44], [74, 46], [46, 38], [48, 18]], [[0, 30], [24, 28], [46, 38], [56, 52], [56, 66], [28, 66], [0, 74]], [[46, 38], [74, 46], [100, 44], [100, 100], [70, 100], [58, 84], [56, 66], [56, 52]], [[0, 74], [28, 66], [56, 66], [58, 84], [70, 100], [0, 100]]];
const TAM = [[24, 18], [76, 23], [30, 50], [78, 68], [30, 84]], catHinh = i => `polygon(${NET[i].map(([x, y]) => `${x}% ${y}%`).join(',')})`;
const canh = document.createElement('canvas'); canh.width = 300; canh.height = 420; const vai = new T.CanvasTexture(canh), ANH = {}; let gia = null, choGia = null, veLan = 0;
const anh = k => ANH[k] || (ANH[k] = new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = BAI.anhNguoi(k); }));
const dangXem = () => { const m = Object.keys(sv().manh || {}).filter(coKy).sort((a, b) => so(b) - so(a)); return choGhep()[0] || sv().khung || m[0] || null; };
async function veVai() {
  const k = dangXem(), lan = ++veLan, i = k && await anh(k); if (lan !== veLan) return; const c = canh.getContext('2d'); c.fillStyle = '#2a2024'; c.fillRect(0, 0, 300, 420); c.strokeStyle = 'rgba(240,214,190,.28)'; c.lineWidth = 2;
  NET.forEach((n, j) => { c.save(); c.beginPath(); n.forEach(([x, y], a) => c[a ? 'lineTo' : 'moveTo'](x * 3, y * 4.2)); c.closePath(); if (i && (mo(k) || j < so(k))) { c.clip(); c.drawImage(i, 0, 0, 300, 420); } c.restore(); if (!mo(k)) { c.beginPath(); n.forEach(([x, y], a) => c[a ? 'lineTo' : 'moveTo'](x * 3, y * 4.2)); c.closePath(); c.stroke(); } }); vai.needsUpdate = true;
}
function dungGia() {
  const go = '#7a5540', g = new T.Group(), chan = (x0, x1, z0, z1, h) => { const d = Math.hypot(x1 - x0, h, z1 - z0), b = new T.BoxGeometry(.045, d, .045); b.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), V(x1 - x0, h, z1 - z0).normalize()))); return [b.translate((x0 + x1) / 2, h / 2, (z0 + z1) / 2), go]; };
  g.add(new T.Mesh(K.gop([chan(-.34, -.05, .16, -.06, 1.62), chan(.34, .05, .16, -.06, 1.62), chan(0, 0, -.42, -.08, 1.55), K.hop(-.4, .5, .07, .8, .05, .12, '#8d6549'), K.hop(-.4, .55, .03, .07, .98, .05, '#b08a52'), K.hop(.33, .55, .03, .07, .98, .05, '#b08a52'), K.hop(-.4, .55, .03, .8, .07, .05, '#c39a5e'), K.hop(-.4, 1.46, .03, .8, .07, .05, '#c39a5e')]), K.lam()));
  const t = new T.Mesh(new T.PlaneGeometry(.68, .86), new T.MeshBasicMaterial({ map: vai })); t.position.set(0, 1.04, .062); g.add(t); g.rotation.y = -.12; return g;
}
function vaoPhong(c, r) { choGia = null; if (c !== TRUYEN.TRO || sv().buoc !== 'tudo') { if (gia) gia.visible = false; return; } if (!gia) { gia = dungGia(); C.sc.add(gia); } const x = r.X + 5.1, z = 3.55; gia.position.set(x, 0, z); gia.visible = true; choGia = [x, z + .55]; const ch = [x - .36, z - .3, x + .36, z + .16]; r.chan.push(ch); K.chan.push(ch); veVai(); }
const raPhong = () => { if (gia) gia.visible = false; choGia = null; };
const gan = (thu, r) => { if (r && choGia) thu(choGia[0], choGia[1], 1.25, 1.75, choGhep().length ? 'Ghép chân dung' : doiDuoc() ? 'Đổi vụn Core' : 'Xem khung', () => toiKhung(), .25); };
const toiKhung = async () => { const r = rieng(); if (r.length) await X().noi(r); const coVun = !choGhep().length && doiDuoc(); if (!sv().thayKhung) { sv().thayKhung = 1; luu(); if (!choGhep().length) await X().noi([B('Một cái khung trống đặt trên giá. Mặt vải có vết rạn, chia thành năm phần.'), ...X().loc([['clevia', 'Mấy mảnh mình nhặt được… hình như vừa với chỗ này đó anh.']])]); } moGhep(true); if (coVun && !hop.hidden) { chonVun = true; ve(); } };


const hop = el($('#san'), 'div', 'hopToi'); hop.id = 'hopGhep'; hop.hidden = true; hop.setAttribute('role', 'dialog'); hop.setAttribute('aria-modal', 'true'); hop.setAttribute('aria-label', 'Khung ghép chân dung');
let xem = null, ban = false, dangKeo = null, chonVun = false, lay = null; // ban: đang chạy đoạn khớp lại, không cho đóng
function moGhep(m, k) { if (ban || !C.moHop(hop, m)) return; if (m) { xem = k || dangXem(); chonVun = false; ve(); } else { hop.textContent = ''; veVai(); } }
function ve() {
  hop.textContent = ''; const h = el(hop, 'div', 'ghep'), hd = el(h, 'header'); el(hd, 'h2', '', 'Khung chân dung'); const x = el(hd, 'button', 'dongHop', 'Đóng'); x.id = 'dongGhep'; x.onclick = () => moGhep(false); if (vun()) { const v = el(hd, 'button', 'nutVun'); v.id = 'nutVun'; el(v, 'i'); v.append(`${vun()} vụn Core`); v.setAttribute('aria-pressed', chonVun); v.onclick = () => { if (ban) return; chonVun = !chonVun; lay = null; C.not(480, .04, .06, 560); ve(); }; } if (chonVun) return veVun(h);
  const ds = Object.keys(sv().manh || {}).filter(k => coKy(k) && D.CHARS[k]).sort((a, b) => du(b) - du(a) || mo(a) - mo(b) || so(b) - so(a)), sn = el(h, 'div', 'sanGhep');
  if (!ds.length) { khung(sn, null); el(h, 'p', 'loiGhep', vun() ? 'Chưa có mảnh nào. Chạm vào số vụn Core ở trên để đổi lấy một mảnh.' : 'Chưa có mảnh nào. Thắng ván với người gặp ban đêm thì có.'); x.focus({ preventScroll: true }); return; }
  const day = el(h, 'nav', 'dayGhep'); for (const k of ds) { const b = el(day, 'button', du(k) ? 'du' : ''); b.style.setProperty('--c', BAI.mau(k)); b.dataset.k = k; BAI.hinh(b, `mat/${k}.webp`); el(b, 'b', '', mo(k) ? 'Đã ghép' : `${so(k)}/${CAN}`); b.setAttribute('aria-label', `${ten(k)}, ${mo(k) ? 'đã ghép' : so(k) + ' trên 5 mảnh'}`); b.setAttribute('aria-pressed', k === xem); b.onclick = () => { if (ban) return; xem = k; C.not(480, .04, .06, 560); ve(); }; }
  const f = khung(sn, xem), duoi = el(h, 'div', 'duoiGhep'), loi = el(duoi, 'p', 'loiGhep'); h.style.setProperty('--c', BAI.mau(xem));
  if (mo(xem)) { loi.textContent = xem === 'leon' ? 'Leon vốn đã đi cùng từ đầu. Mẩu ký ức này thì giờ mới thấy.' : `${ten(xem)} vào đội đấu bài được rồi.`; const a = el(duoi, 'button', 'phu', 'Xem lại ký ức'); a.onclick = async () => { if (ban) return; ban = true; await X().kyUc(KY[xem]); ban = false; a.focus({ preventScroll: true }); }; nutDang(duoi, xem, ve); }
  else if (du(xem)) { loi.textContent = 'Kéo từng mảnh vào khung.'; rai(sn, f, xem, loi); }
  else loi.textContent = `${ten(xem)}: còn thiếu ${CAN - so(xem)} mảnh.`;
  (day.querySelector('[aria-pressed=true]') || x).focus({ preventScroll: true });
}
const nutDang = (cha, k, xong) => { if (k === 'leon') return; const dang = sv().dang === k, b = el(cha, 'button', dang ? 'phu' : 'chinh', dang ? 'Trả lại dáng cũ' : 'Cho người đi đầu mượn dáng'); b.dataset.dang = k; b.onclick = () => { if (ban) return; doiDang(dang ? null : k); xong(); }; };

const vun = () => sv().vun || 0, conThieu = () => Object.keys(KY).filter(k => D.CHARS[k] && !RIENG[k] && !mo(k) && so(k) < CAN), doiDuoc = () => vun() >= LOAN.GIA && conThieu().length > 0;
function veVun(h) {
  const G = LOAN.GIA, ds = conThieu().sort((a, b) => so(b) - so(a)); el(h, 'p', 'loiGhep loiVun', `${G} vụn Core đổi một mảnh chân dung. Chọn người cậu muốn.`); const u = el(h, 'div', 'chonVun');
  for (const k of ds) { const b = el(u, 'button'); b.style.setProperty('--c', BAI.mau(k)); b.dataset.k = k; BAI.hinh(b, `mat/${k}.webp`); el(b, 'b', '', ten(k)); el(b, 'small', '', `${so(k)}/${CAN}`); b.setAttribute('aria-pressed', lay === k); b.onclick = () => { lay = k; C.not(480, .04, .06, 560); const c = u.scrollTop; ve(); const n = hop.querySelector('.chonVun'); n.scrollTop = c; n.querySelector('[aria-pressed=true]')?.focus({ preventScroll: true }); }; }
  const d = el(h, 'div', 'duoiGhep'), b = el(d, 'button', 'chinh', vun() < G ? `Còn thiếu ${G - vun()} vụn` : lay ? `Đổi ${G} vụn lấy mảnh của ${ten(lay)}` : 'Chọn một người'); b.id = 'doiVun'; b.disabled = vun() < G || !lay;
  b.onclick = () => { if (ban || !lay || vun() < G || so(lay) >= CAN) return; const k = lay; sv().vun = vun() - G; them(k); xem = k; lay = null; chonVun = false; ve(); hop.querySelector('.khungGhep')?.classList.add('moiCo'); C.not(660, .05, .4, 1320, .12); veVai(); window.TUI?.cham(); X().viecTuDo(); };
  const v = el(d, 'button', 'phu', 'Xem khung'); v.onclick = () => { chonVun = false; ve(); };
}

function khung(cha, k) { const f = el(cha, 'div', 'khungGhep' + (k && mo(k) ? ' xong' : k && du(k) ? ' rai' : '')); f.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${NET.map(n => `<polygon points="${n.join(' ')}" vector-effect="non-scaling-stroke"/>`).join('')}</svg>`; if (k && mo(k)) BAI.hinh(f, BAI.anhNguoi(k), 'nguyen', ten(k)); else if (k && !du(k)) for (let i = 0; i < so(k); i++) manh(f, k, i); return f; }
function manh(cha, k, i) { const m = el(cha, 'div', 'manhGhep'), b = el(m, 'button'); b.style.clipPath = b.style.webkitClipPath = catHinh(i); b.style.backgroundImage = `url(${BAI.anhNguoi(k)})`; b.style.transformOrigin = m.style.transformOrigin = `${TAM[i][0]}% ${TAM[i][1]}%`; b.setAttribute('aria-label', `Mảnh ${i + 1} của ${ten(k)}`); m.dataset.i = i; if (!du(k)) b.disabled = true; return m; }
function rai(sn, f, k, loi) {
  const R = sn.getBoundingClientRect(), F = f.getBoundingClientRect(), w = F.width, hh = F.height, rong = R.width > w * 2.3; let con = CAN;

  const NGOAI = rong ? [[-.5, .16], [1.55, .22], [-.95, .5], [1.6, .8], [-.48, .86]] : [[-.06, 1.3], [.34, 1.24], [.74, 1.3], [1.06, 1.25], [.52, 1.5]], thu = [2, 0, 4, 1, 3], XO = [-14, 9, 12, -10, 16], CO = rong ? .82 : .58;
  for (let i = 0; i < CAN; i++) {
    const m = manh(f, k, i), b = m.firstChild, q = NGOAI[thu[i]]; let x = q[0] * w - TAM[i][0] / 100 * w, y = q[1] * hh - TAM[i][1] / 100 * hh, xo = XO[i], s = CO, da = false; const dat = () => { m.style.transform = `translate(${x}px,${y}px) rotate(${xo}deg) scale(${s})`; }; dat(); m.classList.add('roi');
    const vao = () => { if (da) return; da = true; x = y = xo = 0; s = 1; dat(); m.classList.remove('roi', 'cam'); m.classList.add('khop'); b.disabled = true; con--; C.not(520 + (CAN - con) * 110, .07, .25, 1040 + (CAN - con) * 220); C.xi(2600, .18, .06, 3); if (con) loi.textContent = `Còn ${con} mảnh.`; else khop(f, k, loi); };
    let g = null; b.onpointerdown = e => { if (da || ban) return; try { b.setPointerCapture(e.pointerId); } catch (_) {} e.preventDefault(); g = { px: e.clientX, py: e.clientY, x, y, xa: 0 }; m.classList.add('cam'); f.append(m); xo = 0; s = 1; dat(); dangKeo = i; };
    b.onpointermove = e => { if (!g) return; x = g.x + e.clientX - g.px; y = g.y + e.clientY - g.py; g.xa = Math.max(g.xa, Math.hypot(x - g.x, y - g.y)); dat(); };
    const tha = () => { if (!g) return; const xa = g.xa; g = null; dangKeo = null; m.classList.remove('cam'); if (Math.hypot(x, y) < w * .24) return vao(); if (xa < 8) { xo = XO[i]; s = CO; } else { // thả ngoài màn thì kéo lại vào trong
        const gx = R.left - F.left, gy = R.top - F.top, cx = TAM[i][0] / 100 * w, cy = TAM[i][1] / 100 * hh; x = Math.min(R.width + gx - 30 - cx, Math.max(gx + 30 - cx, x)); y = Math.min(R.height + gy - 30 - cy, Math.max(gy + 30 - cy, y)); xo = XO[i] / 2; s = CO; } C.not(240, .03, .06, 200); dat(); };
    b.onpointerup = b.onpointercancel = tha; b.onkeydown = e => { if (e.code === 'Enter' || e.code === 'Space') { e.preventDefault(); e.stopPropagation(); if (!ban) vao(); } };
  }
}
async function khop(f, k, loi) {
  ban = true; loi.textContent = ''; await S.cho(260); f.classList.add('sang'); [392, 523, 659, 784, 1046].forEach((t, i) => C.not(t, .06, .9, t, i * .11)); BAI.hinh(f, BAI.anhNguoi(k), 'nguyen hien', ten(k)); await S.cho(1500);
  (sv().mo = sv().mo || {})[k] = 1; sv().khung = k; luu(); await X().kyUc(KY[k]); ban = false; ve(); veVai(); window.TUI?.cham(); X().viecTuDo();
}
addEventListener('keydown', e => { if (!hop.hidden && e.code === 'Escape' && $('#doc')?.hidden !== false) moGhep(false); });

const viec = () => choRieng().length ? ['Xem lại cái khung trong Lantern Inn', TRUYEN.TRO.x, TRUYEN.TRO.z + .9] : choGhep().length ? ['Mang năm mảnh chân dung tới Lantern Inn', TRUYEN.TRO.x, TRUYEN.TRO.z + .9] : doiDuoc() ? ['Mang vụn Core tới cái khung trong Lantern Inn', TRUYEN.TRO.x, TRUYEN.TRO.z + .9] : null;
return { CAN, KY, NET, catHinh, so, mo, du, co, daMo, choGhep, RIENG, rieng, them, chonManh, hinh, cat, doiDang, nutDang, nhip, theoBo, vaoPhong, raPhong, gan, moGhep, viec, doiDuoc, get mac() { return MAC.get(C.ba[C.hang[0]]) || null; }, MAC, anKhung: a => { if (gia && choGia) gia.visible = !a; }, get lan() { return lan; }, get choGia() { return choGia; }, get ban() { return ban; } };
})();
