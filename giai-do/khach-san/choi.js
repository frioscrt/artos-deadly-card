{
const $ = s => document.querySelector(s), canh = $('#canh'), pin = $('#pin'), ds = $('#ds'), ghim = $('#ghim'), man = $('#man');
const KHOA = 'artos-deadly-card-giaido-v1', DEM = [4, 5, 6], CHU = ['Đêm thứ nhất', 'Đêm thứ hai', 'Đêm thứ ba'];
const doi = matchMedia('(orientation:landscape)');
let luu = {}, de, dem = 0, matTrung = 0, saiCaVan = 0, thay, chet = true, chon = false, dang = 0, t0 = 0;

// ---------- lưu: chỉ đụng phần của phòng này ----------
const doc = () => { try { return JSON.parse(localStorage.getItem(KHOA)) || {}; } catch { return {}; } };
const ghi = x => { try { const d = doc(); d.v = 1; d.phong = { ...d.phong, 'khach-san': { ...d.phong?.['khach-san'], ...x } }; localStorage.setItem(KHOA, JSON.stringify(d)); } catch {} };
luu = doc().phong?.['khach-san'] || {}; dem = luu.dem > 0 && luu.dem < 3 ? luu.dem : 0; saiCaVan = dem ? luu.sai || 0 : 0;

// ---------- tiếng ----------
const AM = window.DUONG_AM || '../../am/', TIENG = { nhat: 'foley-card-slide', cham: 'foley-card-touch', sai: 'impact-deep-hard', dung: 'mechanical-lock-heavy', lung: 'shimmer-short-soft', tat: 'bass-rumble-short', bat: 'mechanical-lock-heavy' };
let ac; const kho = {};
function moTieng() {
  if (ac) return; const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); ac.resume();
  for (const k in TIENG) fetch(AM + TIENG[k] + '.mp3').then(r => r.arrayBuffer()).then(b => ac.decodeAudioData(b, x => kho[k] = x, () => {})).catch(() => {});
}
function keu(k, to = .5, toc = 1) { if (!ac || !kho[k]) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = kho[k]; s.playbackRate.value = toc; g.gain.value = to; s.connect(g).connect(ac.destination); s.start(); }

// ---------- cảnh ----------
const kho2 = () => doi.matches ? 'ngang' : 'doc';
function veCanh() {
  const k = kho2(), d = { toi: 'toi', mo: 'pin', pin: 'pin', sang: 'sang' };
  for (const i in d) $(`#${i} .nen`).src = `canh/${k}-${d[i]}.webp`;
  canh.querySelectorAll('.to').forEach(e => e.remove());
  if (!de) return;
  for (const l of ['mo', 'pin']) for (const c of de.cho) {
    const e = new Image(), [x, y, w, h] = CHO[k][c]; e.src = `canh/${k}-giay-${c}.webp`; e.alt = ''; e.className = 'to hien' + (thay.has(c) ? ' thay' : ''); e.dataset.c = c;
    e.style.cssText = `left:${x}%;top:${y}%;width:${w}%;height:${h}%`; $('#' + l).append(e);
  }
  veGhim();
}
const tam = c => { const [x, y, w, h] = CHO[kho2()][c]; return [x + w / 2, y + h / 2]; };

// ---------- đèn: cục pin sắp hết, chùm sáng run và trễ theo tay ----------
let X = 50, Y = 40, dX = 50, dY = 40, giat = 0, truoc = 0, giu = {};
function rongDen() { return Math.min(canh.clientWidth, canh.clientHeight) * (doi.matches ? .27 : .23) * (1 - matTrung * .13); }
function khung(t) {
  requestAnimationFrame(khung); const dt = Math.min(60, t - truoc); truoc = t; if (chet) return;
  const k = 1 - Math.pow(.0009, dt / 1000 * 1.6); X += (dX - X) * k; Y += (dY - Y) * k;
  if (Math.random() < .0035 + matTrung * .005) giat = t + 70 + Math.random() * 130;
  const r = rongDen() * (t < giat ? .55 : 1 + Math.sin(t / 310) * .012 + Math.sin(t / 97) * .008);
  const s = pin.style; s.setProperty('--x', X + '%'); s.setProperty('--y', Y + '%'); s.setProperty('--r', r + 'px');
  if (chon) return;
  const W = canh.clientWidth, H = canh.clientHeight;
  for (const c of de.cho) if (!thay.has(c)) { const [x, y] = tam(c); giu[c] = Math.hypot((x - X) * W, (y - Y) * H) / 100 < rongDen() * .55 ? (giu[c] || 0) + dt : 0; if (giu[c] > 260) nhat(c); }
}
function ro(e) {
  if (chet) return; const b = canh.getBoundingClientRect(), nang = e.pointerType === 'touch' && !chon ? 34 : 0;
  const x = (e.clientX - b.left) / b.width * 100, y = (e.clientY - nang - b.top) / b.height * 100;
  if (x > -12 && x < 112 && y > -12 && y < 112) { dX = Math.max(0, Math.min(100, x)); dY = Math.max(0, Math.min(100, y)); }
}
addEventListener('pointermove', ro); canh.addEventListener('pointerdown', ro);
document.addEventListener('touchmove', e => e.preventDefault(), { passive: false });

// ---------- giấy ----------
const DAU = { '': '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="6"/></svg>', that: '<svg viewBox="0 0 20 20"><path d="M3 11l5 5 9-12"/></svg>', sai: '<svg viewBox="0 0 20 20"><path d="M4 4l12 12M16 4 4 16"/></svg>' };
function oGiay() { ds.replaceChildren(...de.to.map(() => document.createElement('div'))); }
function danh(b, d) { b.dataset.d = d; b.className = d; b.innerHTML = b.dataset.chu + DAU[d]; b.setAttribute('aria-label', b.dataset.chu + (d === 'that' ? ' Đánh dấu thật.' : d ? ' Đánh dấu giả.' : '')); }
function nhat(c) {
  thay.add(c); keu('nhat', .6, .95 + Math.random() * .15); canh.querySelectorAll(`.to[data-c=${c}]`).forEach(e => e.classList.add('thay'));
  const to = de.to.find(t => t.tai === c), b = document.createElement('button'); b.dataset.chu = LUAT.chu(to); b.dataset.c = c; danh(b, '');
  b.onclick = () => { if (chet) return; keu('cham', .4); danh(b, { '': 'sai', sai: 'that', that: '' }[b.dataset.d]); };
  ds.querySelector('div').replaceWith(b);
  if (thay.size === de.cho.length) { const m = ++dang; setTimeout(() => { if (m !== dang) return; chon = true; canh.classList.add('chon'); veGhim(); }, 500); }
}

// ---------- chọn chỗ ----------
const mo = new Set();
function veGhim() {
  if (!chon) return ghim.replaceChildren(); const W = canh.clientWidth;
  ghim.replaceChildren(...de.cho.map((c, i) => {
    const b = document.createElement('button'), [x, y] = tam(c); b.dataset.c = c; b.style.cssText = `left:${Math.max(40 / W * 100, Math.min(100 - 40 / W * 100, x))}%;top:${Math.min(y, 100 - 34 / canh.clientHeight * 100)}%;animation-delay:${i * 60}ms`;
    b.innerHTML = `<svg viewBox="0 0 34 38"><path d="M17 2 31 10v17L17 36 3 27V10z"/><circle cx="17" cy="18.500" r="3"/></svg>${LUAT.NHAN[c]}`; if (mo.has(c)) { b.className = 'rong'; b.disabled = true; }
    b.onclick = () => luc(c); return b;
  }));
}
function luc(c) {
  if (chet || !chon || mo.has(c)) return;
  if (c === de.the) return thang(c);
  mo.add(c); matTrung++; saiCaVan++; keu('sai', .7); giat = performance.now() + 380; canh.classList.remove('lac'); void canh.offsetWidth; canh.classList.add('lac'); vePin(); veGhim();
  if (matTrung >= 3) { chet = true; const m = ++dang; ghim.replaceChildren(); setTimeout(() => { if (m !== dang) return; keu('tat', .7); $('#den').textContent = 'Đèn tắt.'; $('#den').classList.add('co'); }, 450); setTimeout(() => m === dang && vaoDem(), 2300); }
}
function vePin() { [...$('#cuc').children].forEach((e, i) => e.classList.toggle('het', i >= 3 - matTrung)); $('#cuc').setAttribute('aria-label', `Pin còn ${3 - matTrung} trên 3`); }
function thang(c) {
  chet = true; const m = ++dang, [x, y] = tam(c), W = canh.clientWidth, H = canh.clientHeight, s = canh.style;
  s.setProperty('--tx', Math.max(64 / W * 100, Math.min(100 - 64 / W * 100, x)) + '%'); s.setProperty('--ty', Math.max(84 / H * 100, Math.min(100 - 84 / H * 100, y)) + '%');
  $('#the span').textContent = 301 + dem; ghim.replaceChildren(); canh.classList.add('xong'); keu('dung', .7); setTimeout(() => keu('lung', .6), 350);
  ds.querySelectorAll('button').forEach(b => danh(b, b.dataset.c === de.to[de.that].tai ? 'that' : 'sai'));
  dem++; const giay = Math.round((performance.now() - t0) / 1000), ca = (luu.giay || 0) * (dem > 1) + giay; luu.giay = ca;
  ghi(dem < 3 ? { dem, sai: saiCaVan, giay: ca } : { dem: 0, sai: 0, giay: 0, xong: true, itSaiNhat: Math.min(saiCaVan, luu.itSaiNhat ?? 99) });
  setTimeout(() => m === dang && (dem < 3 ? vaoDem() : het(ca)), 4200);
}

// ---------- các đêm ----------
function vaoDem() {
  dang++; de = LUAT.ra(DEM[dem]); thay = new Set(); mo.clear(); giu = {}; matTrung = 0; chon = false; chet = false; t0 = performance.now();
  canh.classList.remove('xong', 'chon', 'lac'); $('#den').classList.remove('co'); $('#dau b').textContent = CHU[dem]; X = dX = 50; Y = dY = doi.matches ? 78 : 66; vePin(); oGiay(); veCanh();
}
function moMan(h, p, n, f, hang) { $('#man h1').textContent = h; $('#man p').textContent = p; $('#man button').textContent = n; $('#man .hang').hidden = !hang; man.classList.remove('an'); $('#man button').onclick = () => { man.classList.add('an'); moTieng(); setTimeout(() => keu('bat', .35, 1.6), 250); f(); }; }
function het(giay) { const p = Math.floor(giay / 60), s = giay % 60; moMan('Cửa mở', `Ba đêm, ${p ? p + ' phút ' : ''}${s} giây. ${saiCaVan ? `Lục nhầm ${saiCaVan} lần.` : 'Không lục nhầm lần nào.'}`, 'Chơi lại', () => { dem = 0; saiCaVan = 0; luu.giay = 0; vaoDem(); }, true); }
doi.addEventListener('change', veCanh); addEventListener('resize', () => de && veGhim());
veCanh(); $('#dau b').textContent = CHU[dem]; vePin();
moMan('Chỉ một tờ nói thật', 'Thẻ phòng giấu trong căn phòng này. Rọi đèn tìm mấy tờ giấy khách trước để lại. Đúng một tờ nói thật. Đọc xong thì bấm vào chỗ giấu thẻ.', dem ? `Vào ${CHU[dem].toLowerCase()}` : 'Bật đèn', vaoDem);
requestAnimationFrame(khung);
if (new URLSearchParams(location.search).has('game')) document.querySelectorAll('.ve').forEach(a => a.hidden = false); // mở từ sảnh Deadly Card
if (/^(localhost|127\.)/.test(location.hostname)) window.THU = { de: () => de, luc, trang: () => ({ chon, chet, dem, matTrung }), cho: () => CHO[kho2()] };
}
