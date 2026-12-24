// Khởi động, ghép kho vũ khí với giao diện.
import * as T from 'three';
import { OrbitControls } from '../vendor/OrbitControls.js';
import { V, kep, pha, em, ra, bam } from './khuon.js';
import { San } from './san.js';
import { Am } from './am.js';
import { KHO } from './vk/muc-luc.js';

const $ = i => document.getElementById(i), THU = new URLSearchParams(location.search), giam = matchMedia('(prefers-reduced-motion: reduce)').matches, cv = $('cv');
const nho = { doc: k => { try { return localStorage.getItem('kvk-' + k); } catch { return null; } }, ghi: (k, v) => { try { localStorage.setItem('kvk-' + k, v); } catch { } } };
let nhe = nho.doc('nhe') == '1' || THU.has('nhe');
let san; try { san = new San(cv, nhe); } catch { $('tai').textContent = 'Trình duyệt này không bật được đồ hoạ 3D (WebGL). Cậu thử mở bằng Chrome hoặc Safari mới nhé.'; throw 0; }
const am = new Am(), dk = new OrbitControls(san.cam, cv); dk.enableDamping = true; dk.dampingFactor = .08; dk.enablePan = false; dk.minDistance = 1.2; dk.maxDistance = 16; dk.maxPolarAngle = 1.75;
const K = { san, fx: san.fx, the: null, cot: i => san.C[i], get nom() { san.nom.visible = true; return san.nom; } };
const st = { i: 0, vk: null, tab: 'ngam', k: 0, kD: 0, v: 1, vD: 1, chieu: -1, t: 0, truoc: -1, chay: false, nhip: 1, gio: 0, chon: -1, dich: null, mat: 0, lat: 0 }, B = document.body, hep = matchMedia('(max-width: 899px)');
const Vk = {};

function lay(i) { if (Vk[i]) return Vk[i]; const the = new T.Group(); san.sc.add(the); K.the = the; const o = KHO[i].dung(K); o.the = the; the.add(o.g); for (const p of o.phan) { p.g0 = p.g.position.clone(); p.r0 = p.g.rotation.clone(); p.s0 = p.g.scale.clone(); } return Vk[i] = o; }
const oK = $('khung'), xaMan = () => { const r = window.THU ? { width: san.w, height: san.h } : oK.getBoundingClientRect(), a = r.width / Math.max(1, r.height); return a < 1.35 ? Math.min(2.1, 1.35 / a) : 1; };
/** đưa máy quay tới chỗ nhìn; người xem chạm vào là dừng */
function dua(n, giay = .9) { const t = V(...n.t), p = V(...n.p).sub(t).multiplyScalar(xaMan()).add(t); if (giam || !giay) { san.cam.position.copy(p); dk.target.copy(t); st.dich = null; return; } st.dich = { p0: san.cam.position.clone(), t0: dk.target.clone(), p, t, k: 0, giay }; }
dk.addEventListener('start', () => { st.dich = null; });
const nhinVe = () => st.tab == 'cau' ? st.vk.nhinCat || { p: st.vk.nhin.p.map((x, i) => st.vk.nhin.t[i] + (x - st.vk.nhin.t[i]) * 1.15), t: st.vk.nhin.t } : st.vk.nhin;

function mo(i, ngay) {
  st.i = i; const d = KHO[i]; if (st.vk) st.vk.the.visible = false; const o = st.vk = lay(i); o.the.visible = true; document.documentElement.style.setProperty('--c', d.mau); st.chieu = -1; san.canh.datTrang(); B.classList.remove('dien'); st.v = st.vD = o.chinh?.v ?? 0; am.lang();
  $('ten').textContent = d.ten; $('ten').className = d.ten.length > 8 ? 'dai' : ''; $('vat').textContent = `${d.vat} của ${d.chu}`; $('mo').textContent = d.mo; $('han').textContent = d.han; $('han').hidden = $('han').previousElementSibling.hidden = !d.han; $('bac').textContent = d.bac; $('bac').hidden = $('bac').previousElementSibling.hidden = !d.bac;
  if (o.chinh) { $('chinhten').textContent = o.chinh.ten; $('chinha').textContent = o.chinh.a; $('chinhb').textContent = o.chinh.b; $('chinh').value = st.v * 100; day($('chinh')); }
  $('nhan').innerHTML = o.phan.map((p, j) => `<button id="p${j}" data-j="${j}"><i>${j + 1}</i><h3>${p.ten}</h3><p>${p.mo}</p></button>`).join(''); $('the').innerHTML = o.phan.map((p, j) => `<div><h3>${j + 1}. ${p.ten}</h3><p>${p.mo}</p></div>`).join(''); $('the').scrollLeft = 0; $('day').innerHTML = o.phan.map(() => '<g><path/><circle r="5"/></g>').join('');
  $('chieu').innerHTML = o.chieu.map((p, j) => `<li><button id="c${j}" data-j="${j}"><h3>${p.ten}</h3><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 1l19 11L4 23z"/></svg><p>${p.mo}</p></button></li>`).join('');
  document.querySelectorAll('#ds button').forEach((b, j) => { b.setAttribute('aria-pressed', j == i); if (j == i) { const w = $('ds'); w.scrollTo({ left: b.offsetLeft - w.clientWidth / 2 + b.offsetWidth / 2, behavior: ngay ? 'auto' : 'smooth' }); } });
  tab(st.tab, 0); san.mau(d.mau); if (!ngay) nhoe(.55); $('thong').scrollTop = 0; if (location.hash != '#' + d.id) history.replaceState(null, '', '#' + d.id);
  // món mới bay vào từ trạng thái rã, tự ráp lại trong lúc máy quay lượn tới
  if (!giam && !THU.has("thu")) { st.k = 1.0; const n = nhinVe(), c = san.cam.position.clone().sub(dk.target).applyAxisAngle(V(0, 1, 0), .75).multiplyScalar(1.25).add(dk.target); san.cam.position.copy(c); dua(n, 1.15); }
}
const nhoe = k => { if (!giam && !window.THU) san.nhieu = Math.max(san.nhieu, k); };
function tab(t, giay = .8) { st.tab = t; st.chon = -1; for (const x of ['ngam', 'cau', 'suc']) $('t-' + x).setAttribute('aria-selected', x == t); B.dataset.tab = t; B.classList.remove('xep'); st.kD = t == 'cau' ? 1 : 0; $('tach').value = 100; day($('tach')); $('tachw').hidden = t != 'cau'; $('chinhw').hidden = t != 'ngam' || !st.vk.chinh; dau(); dua(nhinVe(), giay); st.xep = t == 'cau' ? st.gio + .9 : 0; $('the').scrollLeft = 0; }
function dau() { [...$('nhan').children].forEach((b, j) => { b.classList.toggle('mo', st.chon >= 0 && j != st.chon); b.setAttribute('aria-pressed', j == st.chon); $('day').children[j]?.classList.toggle('mo', st.chon >= 0 && j != st.chon); $('day').children[j]?.classList.toggle('chon', j == st.chon); }); }
function chonPhan(j, cuon = true) { st.chon = st.chon == j && cuon ? -1 : j; dau(); if (st.chon < 0) return dua(nhinVe()); if (cuon && hep.matches) $('the').children[j].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' }); const p = noiPhan(st.vk.phan[j], V()), h = san.cam.position.clone().sub(dk.target).normalize(); st.dich = { p0: san.cam.position.clone(), t0: dk.target.clone(), t: p, p: p.clone().addScaledVector(h, (hep.matches ? 2.7 : 4.2) * xaMan()), k: 0, giay: .8 }; }
const noiPhan = (p, o) => p.g.localToWorld(o.set(...p.neo).sub(p.g0));
/** chia nhãn hai bên theo vị trí của bộ phận trên màn hình, xếp đều từ trên xuống */
function xepNhan() { B.classList.add('xep');
  const o = st.vk, n = o.phan.length, w = san.w, h = san.h, P = o.phan.map((p, j) => { noiPhan(p, _v).project(san.cam); return { j, x: _v.x, y: _v.y }; }).sort((a, b) => a.x - b.x), r = oK.getBoundingClientRect(), le = parseFloat(getComputedStyle($('hieu')).paddingLeft), rong = Math.min(290, r.left - le + 10); $('nhan').style.setProperty('--rong', rong + 'px'); if (hep.matches) return;
  [[P.slice(0, n >> 1), 1], [P.slice(n >> 1), 0]].forEach(([L, trai]) => { L.sort((a, b) => b.y - a.y); const tong = r.height + 40, C = L.map(q => $('nhan').children[q.j].offsetHeight), du = Math.max(8, Math.min(70, (tong - C.reduce((a, b) => a + b, 0)) / L.length)); let y = Math.max(r.top - 4, r.top + (tong - C.reduce((a, b) => a + b, 0) - du * (L.length - 1)) / 2); L.forEach((q, i) => { const b = $('nhan').children[q.j]; b.className = trai ? 'trai' : ''; b.style.left = (trai ? le : w - le - rong) + 'px'; b.style.top = y + 'px'; b.style.transform = ''; st.vk.phan[q.j].noi = [trai ? le + rong + 10 : w - le - rong - 10, y + 14, trai ? 1 : -1]; y += C[i] + du; }); }); dau();
}
/** chiêu: tắt đèn, thanh tua */
const day = e => e.style.setProperty('--p', (e.value - e.min) / (e.max - e.min) * 100 + '%'), dai = c => c.T + (c.dung || []).reduce((s, d) => s + d[1], 0), nutChoi = () => $('choih').setAttribute('d', st.chay ? 'M4 2h6v20H4zM14 2h6v20h-6z' : 'M4 1l19 11L4 23z');
function dien(j) { const moi = st.chieu < 0, c = st.vk.chieu[j]; am.lang(); st.chieu = j; st.t = 0; st.truoc = -1; st.k = st.kD = 0; st.vD = st.v; st.chay = true; B.classList.add('dien'); san.canh.datTrang(c.cam); if (st.mat) nhoe(.6); $('pten').textContent = c.ten; $('pmo').textContent = c.mo; const L = dai(c); let b = 0; $('moc').innerHTML = (c.rung || []).map(([m]) => `<b style="left:calc(5px + (100% - 10px)*${((m + b) / L).toFixed(4)})"></b>`).join(''); nutChoi(); dua(c.cam, moi ? .55 : .35); am.bat(); if (moi) $('choi').focus({ preventScroll: true }); }
function dong() { const j = st.chieu; if (j < 0) return; st.chieu = -1; st.chay = false; B.classList.remove('dien'); am.lang(); san.canh.datTrang(); nhoe(.6); st.kD = st.tab == 'cau' ? 1 : 0; dua(nhinVe()); $('c' + j)?.focus({ preventScroll: true }); }
/** giây thật ra giây của chiêu: khựng lại lúc va */
function giay(c, t) { let b = t; for (const [m, d] of c.dung || []) if (t > m) b = t < m + d ? m : b - d; return b; }

$('ds').innerHTML = KHO.map((d, i) => `<button id="v-${d.id}" data-i="${i}" style="--m:${d.mau}"><img src="anh/${d.id}.webp" alt="" width="96" height="72"><span>${d.ten}</span></button>`).join('');
$('ds').onclick = e => { const b = e.target.closest('button'); if (b) mo(+b.dataset.i); };
$('nhan').onclick = e => { const b = e.target.closest('button'); if (b) chonPhan(+b.dataset.j); };
$('chieu').onclick = e => { const b = e.target.closest('button'); if (b) dien(+b.dataset.j); };
for (const x of ['ngam', 'cau', 'suc']) $('t-' + x).onclick = () => tab(x);
$('tach').oninput = e => { st.kD = e.target.value / 100; day(e.target); }; $('chinh').oninput = e => { st.vD = e.target.value / 100; day(e.target); };
$('choi').onclick = () => { const c = st.vk.chieu[st.chieu]; if (!st.chay && st.t >= dai(c)) { st.t = 0; st.truoc = -1; } st.chay = !st.chay; if (!st.chay) am.lang(); nutChoi(); };
$('tua').oninput = e => { const c = st.vk.chieu[st.chieu]; st.t = e.target.value / 1000 * dai(c); st.truoc = giay(c, st.t); st.chay = false; am.lang(); nutChoi(); };
$('cham4').onclick = e => { st.nhip = st.nhip == 1 ? .25 : 1; e.target.setAttribute('aria-pressed', st.nhip != 1); }; $('ke').onclick = () => dien((st.chieu + 1) % st.vk.chieu.length); $('dong').onclick = dong;
let hCuon; $('the').addEventListener('scroll', () => { clearTimeout(hCuon); hCuon = setTimeout(() => { if (st.tab != 'cau') return; const w = $('the'), j = Math.round(w.scrollLeft / (w.children[0].offsetWidth + 18)), q = w.scrollLeft + w.clientWidth >= w.scrollWidth - 4 ? w.children.length - 1 : j; if (w.scrollLeft > 4 || st.chon >= 0) if (q != st.chon) chonPhan(q, false); }, 120); }, { passive: true }); dk.addEventListener('end', () => { if (st.tab == 'cau') st.xep = st.gio + .5; });
$('tieng').onclick = () => { am.tat = !am.tat; am.dat(); $('tieng').setAttribute('aria-pressed', !am.tat); $('tieng').textContent = am.tat ? 'Bật tiếng' : 'Tắt tiếng'; };
const nutNhe = () => { $('nhe').textContent = san.nhe ? 'Hình: nhẹ' : 'Hình: đẹp'; }; $('nhe').onclick = () => { nho.ghi('nhe', san.nhe ? '0' : '1'); location.reload(); }; nutNhe();
addEventListener('keydown', e => { if (B.classList.contains('cho')) { if (e.key == 'Enter' && $('cho').classList.contains('san')) { e.preventDefault(); vao(); } return; } if (st.chieu >= 0) { if (e.key == 'Escape') dong(); if (e.key == ' ' && !e.target.matches('button')) { e.preventDefault(); $('choi').click(); } return; } if (e.target.matches('input')) return; if (e.key == 'ArrowRight' || e.key == 'ArrowLeft') mo((st.i + (e.key == 'ArrowRight' ? 1 : KHO.length - 1)) % KHO.length); });
addEventListener('hashchange', () => { const i = KHO.findIndex(d => '#' + d.id == location.hash); if (i >= 0 && i != st.i) mo(i); });

let tl = Math.min(devicePixelRatio || 1, nhe ? .85 : 1.5), coCu = '', vg = null;
function co() { const w = innerWidth, h = innerHeight, k = w + 'x' + h + 'x' + tl; if (k == coCu || !w) return; const doi = !coCu.startsWith(w + 'x' + h + 'x'); coCu = k; san.co(w, h, tl); vg = null; if (doi && st.vk) { if (st.chieu < 0) dua(nhinVe(), 0); if (st.tab == 'cau') st.xep = st.gio + .1; } }
/** vùng món đồ trượt êm theo chỗ trống của bố cục */
function vung(dt) { const r = oK.getBoundingClientRect(), D = [r.left, r.top, r.width, Math.max(60, r.height)]; if (!vg) vg = D; else { const a = giam ? 1 : 1 - Math.exp(-dt * 7); vg = vg.map((x, i) => Math.abs(D[i] - x) < .3 ? D[i] : x + (D[i] - x) * a); } san.vung(...vg); }
/** một khung hình; t là giây thật */
const _v = V(); function khung(dt) {
  st.gio += giam ? dt * .25 : dt; const o = st.vk; st.k += (st.kD - st.k) * (1 - Math.exp(-dt * 6)); st.v += (st.vD - st.v) * (1 - Math.exp(-dt * 9)); if (Math.abs(st.v - st.vD) < .001) st.v = st.vD; san.donDao();
  const k = em(kep(st.k)); for (const p of o.phan) { p.g.position.copy(p.g0); p.g.rotation.copy(p.r0); p.g.scale.copy(p.s0); } for (const p of o.phan) { p.g.position.x = p.g0.x + p.xa[0] * k; p.g.position.y = p.g0.y + p.xa[1] * k; p.g.position.z = p.g0.z + p.xa[2] * k; if (p.xoay) p.g.rotation.set(p.r0.x + p.xoay[0] * k, p.r0.y + p.xoay[1] * k, p.r0.z + p.xoay[2] * k); }
  o.nghi(st.gio, k, st.v); let rung = 0; const muc = st.tab == 'suc' && !B.classList.contains('cho') ? 1 : 0; if (muc != st.mat) { st.mat = muc; if (giam || window.THU) san.B = muc; else { nhoe(1); st.lat = .16; am.phat('nhieu', .5); if (muc) am.phat('mo_mat', .55); } }
  if (st.lat > 0 && (st.lat -= dt) <= 0) san.B = muc; san.nhieu = Math.max(0, san.nhieu - dt * 2.1); const mm = st.chieu >= 0 ? 1 : st.tab == 'suc' ? .42 : 0; san.mat += (mm - san.mat) * (1 - Math.exp(-dt * 3.2)); san.canhKhung(st.gio, dt); san.vach.material.opacity = st.chieu >= 0 ? .5 : .12;
  if (st.chieu >= 0) { const c = o.chieu[st.chieu]; const L = dai(c); if (st.chay) { st.t = Math.min(L, st.t + dt * st.nhip); if (st.t >= L) { st.chay = false; nutChoi(); } } const t = giay(c, st.t); if (document.activeElement != $('tua') || st.chay) $('tua').value = st.t / L * 1000; day($('tua')); for (const [m, ten, v = 1, r = 1] of c.am) if (m > st.truoc && m <= t) am.phat(ten, v, r * (st.nhip < 1 ? .6 : 1)); st.truoc = t; c.f(Math.min(t, c.T)); if (!giam && st.chay) for (const [m, a] of c.rung || []) if (st.t > m) rung += a * Math.exp(-(st.t - m) * 7); }
  if (st.dich) { const d = st.dich; d.k = Math.min(1, d.k + dt / d.giay); const e = em(d.k); san.cam.position.lerpVectors(d.p0, d.p, e); dk.target.lerpVectors(d.t0, d.t, e); if (d.k >= 1) st.dich = null; } if (B.classList.contains('cho') && !giam) { const a = dt * .035, p = san.cam.position.sub(dk.target); p.applyAxisAngle(V(0, 1, 0), Math.sin(st.gio * .09) * a); san.cam.position.add(dk.target); } dk.update(); if (san.cam.position.y < .12) san.cam.position.y = .12;
  const P = san.cam.position, x = P.x, y = P.y, z = P.z; if (rung > .004) { const q = st.t * 60; P.x += (bam(q | 0) - .5) * rung * .12; P.y += (bam((q | 0) + 50) - .5) * rung * .12; } san.mRa.uniforms.loe.value = giam ? 0 : rung * .05; san.ve();
  if (st.tab == 'cau' && st.chieu < 0) { o.g.updateMatrixWorld(true); if (st.xep && st.gio >= st.xep) { st.xep = 0; xepNhan(); } const w = san.w, h = san.h, N = $('nhan').children, G = $('day').children, m = hep.matches; o.phan.forEach((p, j) => { noiPhan(p, _v).project(san.cam); const x = (_v.x * .5 + .5) * w, y = (-_v.y * .5 + .5) * h; if (m) { N[j].style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; return; } if (!p.noi) return; const [a, b, s] = p.noi; G[j].firstChild.setAttribute('d', `M${a} ${b}H${a + s * 26}L${x.toFixed(1)} ${y.toFixed(1)}`); G[j].lastChild.setAttribute('cx', x.toFixed(1)); G[j].lastChild.setAttribute('cy', y.toFixed(1)); }); } P.set(x, y, z);
}
let cu = 0, cham = 0, dem = 0; function vong(n) { requestAnimationFrame(vong); const dt = Math.min(window.__nhanh ? .25 : .05, (n - cu) / 1000 || .016), that = n - cu; cu = n; if (document.hidden) return; co(); vung(dt); khung(dt); if (that < 500) { cham += (that - cham) * .05; dem++; } if (dem > (cham > 80 ? 14 : 45) && cham > 34) { dem = 0; if (!san.nhe) { san.haNhe(); nho.ghi('nhe', '1'); tl = Math.min(tl, .85); nutNhe(); coCu = ''; } else { const it = innerWidth < 900 ? .85 : .55; if (tl > it + .01) tl = Math.max(it, tl * .8); } } }
// mở từ Bộ sưu tập của Deadly Card (?game): hiện nút quay về
if (THU.has('game')) { B.classList.add('game'); $('ve').hidden = false; }
co(); addEventListener('resize', co);
const i0 = Math.max(0, KHO.findIndex(d => '#' + d.id == location.hash)); mo(i0, true);
// màn chờ: máy lượn chậm quanh món đồ, bấm Mở kho thì vào
const vao = () => { if (!B.classList.contains('cho')) return; B.classList.remove('cho'); am.bat(); am.nenBat('mua', .30); nhoe(.9); am.phat('nhieu', .4); mo(st.i); };
$('vao').onclick = vao; if (THU.has('thu')) B.classList.remove('cho'); else { const xong = () => { $('cho').classList.add('san'); $('tai').textContent = 'Mười một món, xoay được, tháo ra được, đánh thử được.'; }; Promise.race([T.DefaultLoadingManager.itemStart ? new Promise(r => { T.DefaultLoadingManager.onLoad = r; }) : 0, new Promise(r => setTimeout(r, 6000))]).then(() => requestAnimationFrame(() => requestAnimationFrame(xong))); }
if (THU.has('thu')) { window.THU = { st, san, mo, tab, dien, khung, dk, dua, KHO, co, am, dat(t, k, v) { st.chieu = -1; san.canh.datTrang(); B.classList.remove('cho'); if (st.tab == 'suc') st.tab = 'ngam'; san.mat = 0; st.gio = t; st.k = st.kD = k; if (v != null) st.v = st.vD = v; khung(0); }, chieu(j, t) { st.tab = 'suc'; B.classList.remove('cho'); st.chieu = j; san.mat = 1; san.canh.datTrang(st.vk.chieu[j].cam); st.chay = false; st.k = st.kD = 0; st.t = t; st.truoc = 1e9; dua(st.vk.chieu[j].cam, 0); khung(0); } }; } else { requestAnimationFrame(vong); am.nap(); }
