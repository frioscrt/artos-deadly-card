{
const $ = s => document.querySelector(s), cua = $('#cua'), hanh = $('#hanh'), ruot = $('#ruot'), chum = $('#chum'), vao = $('#vao'), man = $('#man');
const KHOA = 'artos-deadly-card-giaido-v1';
let so = 0, de, m, on = 0, onCa = 0, giayCa = 0, t0 = 0, pha = 'nghi', luot = 0, goc = 0, huong = 1, tam = 1.5, trung = 0, truoc = 0, xoay = 0, hen;
// luot tăng mỗi khi vào cửa mới, để các hẹn giờ cũ tự bỏ
const sau = (f, ms) => { const l = luot; setTimeout(() => l === luot && f(), ms); };

// ---------- lưu: chỉ đụng phần của phòng này ----------
const doc = () => { try { return JSON.parse(localStorage.getItem(KHOA)) || {}; } catch { return {}; } };
const ghi = x => { try { const d = doc(); d.v = 1; d.phong = { ...d.phong, 'benh-vien': { ...d.phong?.['benh-vien'], ...x } }; localStorage.setItem(KHOA, JSON.stringify(d)); } catch {} };
const cu = doc().phong?.['benh-vien'] || {}; if (cu.cua > 0 && cu.cua < 3) { so = cu.cua; onCa = cu.on || 0; giayCa = cu.giay || 0; }

// ---------- tiếng ----------
const AM = window.DUONG_AM || '../../am/', TIENG = { chon: 'foley-card-slide', cham: 'foley-card-touch', ket: 'impact-light-hard', khop: 'mechanical-ratchet-heavy', trung: 'impact-medium-hard', mo: 'mechanical-lock-heavy', lan: 'bass-rumble-short', bat: 'cinematic-metal-big' };
let ac; const kho = {};
function moTieng() {
  if (ac) return; const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); ac.resume();
  for (const k in TIENG) fetch(AM + TIENG[k] + '.mp3').then(r => r.arrayBuffer()).then(b => ac.decodeAudioData(b, x => kho[k] = x, () => {})).catch(() => {});
}
function keu(k, to = .5, toc = 1) { if (!ac || !kho[k]) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = kho[k]; s.playbackRate.value = toc; g.gain.value = to; s.connect(g).connect(ac.destination); s.start(); }

// ---------- ghép chìa và ruột khoá từ bốn ảnh cắt cột ----------
// Ảnh chia chín phần: răng i nằm ở cột từ 3,333 + i; trước đó là cán chìa, sau đó là vách ổ.
const cot = (ten, d, tu, den) => `<i style="left:${tu / 9 * 100}%;width:${(den - tu) / 9 * 100 + .05}%;background-image:url(canh/${ten}-${d}.webp);background-size:${900 / (den - tu)}% 100%;background-position:${tu / (9 - (den - tu)) * 100}% 0"></i>`;
const ghep = (ten, rang) => cot(ten, 0, 0, 10 / 3) + rang.map((d, i) => cot(ten, d, 10 / 3 + i, 13 / 3 + i)).join('') + cot(ten, 0, 25 / 3, 9);

// ---------- so chìa ----------
const nhac = t => { $('#nhac').textContent = t; };
function vaoCua() {
  luot++; clearTimeout(hen); m = LUAT.CUA[so]; de = LUAT.ra(m); on = 0; trung = 0; xoay = 0; pha = 'chon'; t0 = performance.now();
  $('#loi').style.rotate = '0deg'; $('#dau b').textContent = m.ten; $('#den').classList.remove('co'); hanh.classList.remove('sat', 'nhay'); veOn();
  $('.o').innerHTML = ghep('chot', de.o); vao.style.transition = 'none'; vao.style.transform = ''; vao.classList.remove('co'); ruot.className = m.hien ? 'co' : ''; cua.classList.remove('kim', 'to', 'lac');
  chum.replaceChildren(...de.chia.map((c, i) => { const b = document.createElement('button'); b.innerHTML = `<span class="ghep">${ghep('chia', c)}</span>`; b.setAttribute('aria-label', `Chìa ${i + 1}, răng ${c.map(d => d + 1).join(' ')}`); b.onclick = () => tra(c, b); return b; }));
  nhac(m.hien ? 'Chìa nào khớp với năm cái chốt?' : 'Chạm ổ khoá để thấy ruột bên trong');
}
function soi() {
  if (pha !== 'chon' || m.hien) return; keu('cham', .4); clearTimeout(hen); ruot.classList.add('co'); cua.classList.add('to');
  const l = luot; hen = setTimeout(() => { if (l === luot && pha === 'chon') { ruot.classList.remove('co'); cua.classList.remove('to'); } }, 2600);
}
function tra(c, b) {
  if (pha !== 'chon') return; pha = 'tra'; clearTimeout(hen); cua.classList.remove('to'); keu('chon', .6);
  vao.innerHTML = ghep('chia', c); vao.style.transition = 'none'; vao.style.transform = 'translateX(-112%)'; ruot.classList.add('co'); void vao.offsetWidth; vao.style.transition = ''; vao.classList.add('co');
  const k = LUAT.ket(de.o, c);
  vao.style.transform = k < 0 ? 'none' : `translateX(${-(5 - k) / 9 * 100 - 4}%)`;
  sau(() => {
    if (k < 0) { ruot.classList.add('khop'); keu('khop', .6); nhac(''); sau(batKim, 900); return; }
    keu('ket', .6); b.disabled = true; lac(ruot); nhac('Kẹt rồi.');
    sau(() => { vao.style.transform = 'translateX(-112%)'; vao.classList.remove('co'); if (on < 3) { if (!m.hien) sau(() => pha === 'chon' && ruot.classList.remove('co'), 350); pha = 'chon'; } }, 650); lamOn();
  }, 560);
}

// ---------- canh kim ----------
const cung = (a, b, r) => `M${r * Math.sin(a)} ${-r * Math.cos(a)}A${r} ${r} 0 0 1 ${r * Math.sin(b)} ${-r * Math.cos(b)}`;
const lech = () => Math.atan2(Math.sin(goc - tam), Math.cos(goc - tam));
function datKhuc() { tam = goc + huong * (1.2 + Math.random() * 2.2); $('#khuc').setAttribute('d', cung(tam - m.rong, tam + m.rong, .815)); $('#khuc').style.opacity = 1; }
function batKim() { ruot.className = ''; cua.classList.add('kim'); goc = 0; huong = 1; datKhuc(); nhac(`Kim tới khúc sáng thì chạm. Còn ${m.kim}`); sau(() => { pha = 'kim'; }, 350); }
function bamKim() {
  if (pha !== 'kim') return;
  if (Math.abs(lech()) > m.rong + .05) { keu('ket', .6); lac(cua); nhac('Trượt.'); huong *= -1; datKhuc(); return lamOn(); }
  trung++; keu('trung', .5, 1 + trung * .08); xoay += 90 / m.kim; $('#loi').style.rotate = xoay + 'deg';
  if (trung === m.kim) return mo(); huong *= -1; datKhuc(); nhac(`Còn ${m.kim - trung}`);
}
function khung(t) {
  requestAnimationFrame(khung); const dt = Math.min(50, t - truoc) / 1000; truoc = t; if (pha !== 'kim') return;
  goc += huong * m.nhanh * (1 + trung * .08) * dt; $('#kimchay').setAttribute('transform', `rotate(${goc * 180 / Math.PI})`);
}

// ---------- tiếng ồn, xe lăn ----------
function lac(e) { e.classList.remove('lac'); void e.offsetWidth; e.classList.add('lac'); }
function veOn() { [...$('#on').children].forEach((e, i) => e.classList.toggle('co', i < on)); $('#on').setAttribute('aria-label', `Ồn ${on} trên 3`); hanh.querySelectorAll('img').forEach((e, i) => e.classList.toggle('co', i === on)); }
function lamOn() {
  on++; onCa++; keu('lan', .7, .9 + on * .1); hanh.classList.remove('nhay'); void hanh.offsetWidth; hanh.classList.add('nhay'); veOn();
  if (on < 3) return; pha = 'bi'; nhac(''); sau(() => { hanh.classList.add('sat'); keu('bat', .7); }, 600); sau(() => { $('#den').textContent = 'Nó tới rồi.'; $('#den').classList.add('co'); }, 1500); sau(vaoCua, 3100);
}
function mo() {
  pha = 'mo'; nhac(''); const giay = Math.round((performance.now() - t0) / 1000); giayCa += giay; so++;
  ghi(so < 3 ? { cua: so, on: onCa, giay: giayCa } : { cua: 0, on: 0, giay: 0, xong: true, itOnNhat: Math.min(onCa, cu.itOnNhat ?? 99) });
  sau(() => { keu('mo', .7); cua.classList.add('mo'); }, 350);
  sau(() => { if (so === 3) return het(); cua.classList.remove('mo'); cua.classList.add('vao'); vaoCua(); void cua.offsetWidth; cua.classList.remove('vao'); }, 1500);
}
function moMan(h, p, n, f) { $('#man h1').textContent = h; $('#man p').textContent = p; $('#man button').textContent = n; man.classList.remove('an'); $('#man button').onclick = () => { man.classList.add('an'); moTieng(); f(); }; }
function het() { const p = Math.floor(giayCa / 60), s = giayCa % 60; moMan('Thoát rồi', `Ba cánh cửa, ${p ? p + ' phút ' : ''}${s} giây. ${onCa ? `Làm ồn ${onCa} lần.` : 'Không một tiếng động.'}`, 'Chơi lại', () => { so = onCa = giayCa = 0; cua.classList.remove('mo'); vaoCua(); }); }

$('#khoa').addEventListener('pointerdown', soi); cua.addEventListener('pointerdown', bamKim);
addEventListener('keydown', e => { if (e.key !== ' ' && e.key !== 'Enter') return; if (pha === 'kim') { e.preventDefault(); if (!e.repeat) bamKim(); } else if (e.key === ' ' && document.activeElement?.tagName !== 'BUTTON') soi(); });
document.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); document.addEventListener('contextmenu', e => e.preventDefault());
for (const t of ['chia', 'chot']) for (let d = 0; d < 4; d++) new Image().src = `canh/${t}-${d}.webp`;
vaoCua(); pha = 'nghi'; requestAnimationFrame(khung);
moMan('Đừng làm ồn', 'Ba cánh cửa khoá. Tìm chìa khớp với ruột ổ, rồi canh kim trúng khúc sáng để xoay. Mỗi lần sai là một tiếng động, và sau lưng có chiếc xe lăn đang nghe.', so ? `Tới ${LUAT.CUA[so].ten.toLowerCase()}` : 'Bắt đầu', vaoCua);
if (new URLSearchParams(location.search).has('game')) document.querySelectorAll('.ve').forEach(a => a.hidden = false); // mở từ sảnh Deadly Card
if (/^(localhost|127\.)/.test(location.hostname)) window.THU = { de: () => de, trang: () => ({ so, on, pha, trung }), trong: () => Math.abs(lech()) < m.rong * .5, ngoai: () => Math.abs(lech()) > m.rong + .4 };
}
