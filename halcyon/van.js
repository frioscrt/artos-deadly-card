

window.VAN = (() => {
const C = CHOI, S = DAU, D = DC, $ = s => document.querySelector(s), cho = S.cho, BA = ['luke', 'leon', 'clevia'];
const TOI_THIEU = 20, RIENG = { luke: 'kiem', leon: 'xich', clevia: 'kiemtre' }, SO_RIENG = 3; // bộ bài ít nhất 20 lá; ai ra sân thì tự mang 3 lá vũ khí của mình
const GHE = { luke: 'Lúc thủ, hai lần thấy trước thế pha đầu', leon: 'Một lần: mình bị yếu đi gì thì đối thủ chịu y hệt', clevia: 'Hai lần: gỡ lá mạnh nhất đối thủ đang mang' };
const LOAI_EV = ['lang', 'khach', 'vien', 'tau']; // Sòng cá cược chưa làm phần cược tim
const api = { dang: null, TOI_THIEU, mat: {} };
const the = (cha, t, lop, chu) => { const e = document.createElement(t); if (t === 'button') e.type = 'button'; if (lop) e.className = lop; if (chu !== undefined) e.textContent = chu; cha.append(e); return e; };
const ten = k => D.CHARS[k].ten;
const o = the($('#san'), 'div'); o.id = 'van'; o.hidden = true; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true');


function boBai(team, ghe) {
  const ds = []; for (const k of team) for (let i = 0; i < SO_RIENG; i++) { const c = 'w:' + (RIENG[k] || D.defWeapon(k)); if (ds.filter(x => x === c).length < D.copyMax(c)) ds.push(c); }
  const dung = D.usableWeapons(team, null), co = []; for (const [k, n] of Object.entries(C.kho.the)) { const c = (C.VK(k) ? 'w:' : 'f:') + k; if (C.VK(k) ? !dung.includes(k) : !team.some(ch => D.fnFor(k, ch))) continue; const da = ds.filter(x => x === c).length; for (let i = 0; i < Math.min(n, D.copyMax(c) - da); i++) co.push(c); }
  const gia = c => c[0] === 'w' ? 6 : D.FN_RANK[c.slice(2)] || 1; co.sort((a, b) => gia(b) - gia(a)); return ds.concat(co).slice(0, D.DECK_SIZE);
}
const doiHinh = g => [BA.filter(k => k !== g), g], duBai = () => Math.max(...BA.map(g => boBai(...doiHinh(g)).length));


function boNpc(team, ghe, n, uu = []) { const all = D.shuffle(D.autoDeck(team.concat(ghe), ghe).slice()), rieng = all.filter(c => c[0] === 'w' && D.WEAPONS[c.slice(2)].users), con = all.filter(c => !rieng.includes(c)); for (const f of uu.slice().reverse()) { const c = 'f:' + f; if (!team.some(ch => D.fnFor(f, ch))) continue; for (let i = con.length - 1; i >= 0; i--) if (con[i] === c) con.splice(i, 1); for (let i = 0; i < Math.min(3, D.copyMax(c)); i++) con.unshift(c); } return rieng.concat(con).slice(0, Math.max(TOI_THIEU, Math.min(D.DECK_SIZE, n))); }



function chon(tieuDe, loi, ds, lop = '', them = null) {
  return new Promise(xong => { const cu = o.hidden; o.textContent = ''; o.hidden = false; o.setAttribute('aria-label', tieuDe); const h = the(o, 'div', 'khungVan hoi ' + lop); the(h, 'h2', '', tieuDe); for (const l of [].concat(loi || [])) the(h, 'p', '', l); them?.(h); const u = the(h, 'div', 'luaChon' + (ds.some(d => d.c) ? ' coThe' : ds.some(d => d.k) ? ' coNguoi' : ''));
    ds.forEach((d, i) => { const b = the(u, 'button', 'mon' + (d.lop ? ' ' + d.lop : '')); b.dataset.i = i; if (d.c) { b.classList.add('monThe'); BAI.hinh(b, BAI.anhThe(d.c)); } if (d.k) { b.classList.add('monNguoi'); b.style.setProperty('--c', BAI.mau(d.k)); BAI.hinh(b, BAI.anhNguoi(d.k)); } the(b, 'strong', '', d.ten); if (d.them) the(b, 'em', '', d.them); if (d.mo) the(b, 'span', '', d.mo); b.disabled = !!d.tat; b.onclick = () => { C.not(520, .05, .07, 700); api.cho = null; o.hidden = true; o.textContent = ''; xong(i); }; });
    api.cho = { kieu: 'hoi', tieuDe, ds, xong: i => u.children[i].click() }; u.querySelector('button:not(:disabled)')?.focus({ preventScroll: true }); });
}


const { el, anhNguoi, anhCanh } = BAI;
function xep(G, tt) {
  const P = G.sides[0], Q = G.sides[1], { cong, flip, ev, doi } = tt; let sid = flip.length === 1 ? flip[0] : null, tgt = null, dang = P.units.findIndex(u => u.alive); const eq = {}; P.units.forEach((u, i) => { if (u.alive) eq[i] = { w: null, fns: [] }; }); if (Q.units.filter(u => u.alive).length === 1) tgt = Q.units.findIndex(u => u.alive);
  let la = P.hand.map((c, i) => ({ c, i, o: null })), choDoi = false, xem = null; // o: đang gắn cho ai; xem: lá vừa chạm, để đọc ở dòng nhắc
  const gan = () => { for (const k in eq) { const m = la.filter(l => l.o === +k); eq[k] = { w: m.find(l => l.c[0] === 'w')?.c.slice(2) || null, fns: m.filter(l => l.c[0] === 'f').map(l => l.c.slice(2)) }; } };
  const hop = (l, k) => { const u = P.units[k], x = l.c.slice(2); return l.c[0] === 'w' ? D.canUse(u.char, x, D.fullTeam(P)) : D.fnFor(x, u.char) && !(x === 'decoy' && cong); };
  const canh = () => D.SCENES.find(s => s.id === sid) || null;
  return new Promise(xong => {
    const ve = () => { const cuon = o.querySelector('.tay')?.scrollLeft || 0; gan(); o.textContent = ''; o.hidden = false; o.setAttribute('aria-label', 'Úp bài'); const h = the(o, 'div', 'ban' + (choDoi ? ' doiLa' : ''));
      BAI.hinh(h, 'the/trang.webp', 'trangBan'); const hd = the(h, 'header'); the(hd, 'h2', '', cong ? 'Lượt cậu đánh' : `${doi} đánh`); the(hd, 'span', '', `Lượt ${G.turn + 1}, chồng bài còn ${P.deck.length} lá`); const bo = the(hd, 'button', '', 'Bỏ cuộc'); bo.onclick = () => { if (!bo.dataset.hoi) { bo.dataset.hoi = 1; bo.textContent = 'Bỏ thật?'; return; } het(null); };
      const ben = (p, i) => { const b = the(h, 'div', 'doi' + (i ? ' dich' : ' minh')); p.units.forEach((u, k) => { const v = the(b, 'div', 'cho'), n = the(v, 'button', 'quai'), c = D.CHARS[u.char], so = BAI.soQuai(G, i, k, i ? null : eq[k], canh()); v.style.setProperty('--c', BAI.mau(u.char)); n.dataset.q = (i ? 'd' : 't') + k; BAI.hinh(n, anhNguoi(u.char, u.form ? 'artos' : u.tinh ? 'tinh' : ''), 'chan'); the(n, 'b', 'ten', c.ten); if (u.alive) BAI.tim(n, u.lives, i); else the(n, 'span', 'guc', 'Đã gục'); const d = the(n, 'span', 'so'); const m = the(d, 'span', 'mauQ'); the(m, 'small', '', 'HP'); the(m, 'b', so.hp > c.hp ? 'len' : '', so.hp); BAI.dongSo(d, so, c);
          const phu = [u.form && 'Form Artos', u.lac === 1 && 'Chờ Thức Tỉnh', u.tinh && 'Thức Tỉnh', !i && u.fear && 'Sợ ' + u.fear].filter(Boolean).join(', '); if (phu) the(n, 'em', 'phuQ', phu);
          const chon = i ? cong && tgt === k : dang === k; n.setAttribute('aria-pressed', chon); n.setAttribute('aria-label', `${c.ten}, HP ${so.hp}, ATK ${so.atk}, DEF ${so.def}, SPD ${so.spd}`); const doc = () => BAI.docNguoi(u.char, { u, dich: i, so, doi: D.fullTeam(p) }); n.onclick = () => { if (!u.alive || i && !cong || chon) return doc(); if (i) tgt = k; else { if (cong && dang !== k) la.forEach(l => { if (l.o === dang) l.o = hop(l, k) ? k : null; }); dang = k; } C.not(480, .05, .06, 620); ve(); };
          const ct = the(v, 'button', 'xemChieu', c.san[0]); ct.setAttribute('aria-label', `Xem chỉ số và chiêu của ${c.ten}`); ct.onclick = doc;
          if (!i && u.alive) { const g = the(v, 'div', 'oGan'), m = la.filter(l => l.o === k).sort((a, b) => (b.c[0] === 'w') - (a.c[0] === 'w')); for (const l of m) { const x = BAI.the(g, l.c, 'nho'); x.onclick = () => { l.o = null; xem = l.c; C.not(420, .05, .06, 340); ve(); }; x.title = 'Chạm để tháo'; } if (!m.some(l => l.c[0] === 'w')) g.prepend(el(null, 'span', 'trong vk')); for (let j = m.filter(l => l.c[0] === 'f').length; j < D.FN_SLOTS; j++) the(g, 'span', 'trong'); } });
        const g = the(b, 'button', 'ghe'), c = D.CHARS[p.table], t = BAI.hinh(g, `mat/${p.table}.webp`); t.style.setProperty('--c', BAI.mau(p.table)); const r = the(g, 'span'); the(r, 'small', '', p.joined ? 'Đã ra sân' : 'Ngồi ghế'); the(r, 'b', '', c.ban[0]); if (D.USES[p.table]) the(r, 'small', '', p.uses.table ? `còn ${p.uses.table} lần` : 'hết lượt'); g.onclick = () => BAI.docNguoi(p.table, { doi: D.fullTeam(p) }); };
      ben(P, 0);
      const g = the(h, 'div', 'canhs' + (ev ? ' ev' : '')); for (const id of flip) { const s = D.SCENES.find(s => s.id === id), v = the(g, 'div', 'khungCanh'), b = the(v, 'button', 'canh'); b.dataset.canh = id; BAI.hinh(b, anhCanh(id)); const q = the(b, 'span', 'chuCanh'); the(q, 'b', '', ev ? D.EVENTS[ev].ten : s.ten); the(q, 'span', 'dau', s.tags.map(t => D.TAGS[t]).join(', ')); const chon = cong && sid === id; b.setAttribute('aria-pressed', chon); b.onclick = () => { if (ev) return BAI.mo(D.EVENTS[ev].ten, h => { the(h, 'h2', '', D.EVENTS[ev].ten); BAI.dam(h, D.EVENTS[ev].luat); }); if (!cong || chon) return BAI.docCanh(id, [...P.units, ...Q.units].filter(u => u.alive).map(u => u.char)); sid = id; C.not(440, .05, .06, 560); ve(); }; }
      ben(Q, 1);
      const thieu = cong ? sid === null ? 'Chọn một cảnh để đánh.' : tgt === null ? `Chạm vào ${Q.units.filter(u => u.alive).map(u => ten(u.char)).join(' hay ')} để chọn người bị đánh.` : null : null, me = P.units[dang].char, s = canh();
      const nh = the(h, 'div', 'nhac'), dong = the(nh, 'p', '', choDoi ? 'Chọn lá muốn bỏ. Lá đó rời ván luôn, đổi lấy một trong ba lá trên cùng.' : xem ? `${D.cardName(xem)}: ${C.moMon(xem.slice(2))}` : thieu || (cong ? `Gắn bài cho ${ten(me)}: một vũ khí, bốn thẻ.` : `Chưa biết ${doi} nhắm ai. Gắn bài cho cả hai người, chạm vào từng người để đổi.`)); if (xem && !choDoi) { const c = xem; if (thieu) the(nh, 'p', 'con', thieu); const b = the(nh, 'button', '', 'Đọc kỹ'); b.onclick = () => BAI.docThe(c); } else if (s && cong && tgt !== null && !choDoi) { const f = [[me, 0], [Q.units[tgt].char, 1]].flatMap(([k]) => BAI.hop(k, s.tags).map(x => [`${ten(k)}, ${x.chu}`, x.tot])); if (f.length) { const e = the(nh, 'p', 'con'); f.forEach(([c, t]) => the(e, 'span', t ? 'len' : 'xuong', c)); } }
      const t = the(h, 'div', 'tay'), tren = la.filter(l => l.o === null), n = tren.length; t.style.setProperty('--n', n); tren.forEach((l, j) => { const b = BAI.the(t, l.c, 'laTay'), x = l.c.slice(2), d = j - (n - 1) / 2, ok = choDoi || hop(l, dang); b.style.setProperty('--r', (d * Math.min(3.2, 26 / n)).toFixed(2) + 'deg'); b.style.setProperty('--y', (d * d * Math.min(1.1, 40 / (n * n))).toFixed(1) + 'px'); if (!ok) b.classList.add('khoa'); b.setAttribute('aria-label', `${D.cardName(l.c)}. ${C.moMon(x)}`); b.onpointerenter = e => { if (e.pointerType === 'mouse' && !choDoi) dong.textContent = `${D.cardName(l.c)}: ${C.moMon(x)}`; };
        b.onclick = () => { if (choDoi) return doiLa(l); xem = l.c; if (!ok) { C.not(200, .06, .1, 160); ve(); return; } const m = la.filter(k => k.o === dang); if (l.c[0] === 'w') m.filter(k => k.c[0] === 'w').forEach(k => k.o = null); else if (m.filter(k => k.c[0] === 'f').length >= D.FN_SLOTS) { C.not(200, .06, .1, 160); ve(); return; } l.o = dang; C.not(560, .05, .06, 720); ve(); }; }); if (!n) the(t, 'p', '', la.length ? 'Gắn hết bài rồi.' : 'Hết bài trên tay.');
      const f = the(h, 'div', 'nutBan'), m = the(f, 'button', 'phu', 'Xếp giúp'), dl = the(f, 'button', 'phu', choDoi ? 'Thôi đổi' : `Đổi lá (${P.uses.swap})`), ok = the(f, 'button', 'chinh', 'Lật bài'); m.onclick = xepGiup; dl.disabled = !D.swapCan(P); dl.onclick = () => { choDoi = !choDoi; ve(); }; if (P.table === 'gerald' && P.uses.table > 0 && Q.hand.length) { const nt = the(f, 'button', 'phu', `Nhìn trộm (${P.uses.table})`); f.insertBefore(nt, ok); nt.id = 'nhinTrom'; nt.onclick = () => { P.uses.table--; C.not(300, .06, .4, 150); ve(); BAI.mo('Tay bài của ' + doi, h => { the(h, 'h2', '', 'Tay bài của ' + doi); the(h, 'p', '', 'Cái bóng đi một vòng rồi quay về.'); const l = the(h, 'div', 'luoi tayTrom'); for (const c of Q.hand) BAI.the(l, c, 'oTui', 'span'); }); }; } ok.id = 'latBai'; ok.disabled = !!thieu; ok.onclick = () => { gan(); const e = cong ? { [dang]: eq[dang] } : eq; het(cong ? { sid, att: dang, tgt, equip: e } : { equip: e }); }; t.scrollLeft = cuon; };
    const doiLa = async l => { choDoi = false; const top = D.swapTop(P), i = await chon('Lấy một lá', `Bỏ ${D.cardName(l.c)}, lấy lá nào?`, top.map(c => ({ ten: D.cardName(c), mo: C.moMon(c.slice(2)), c })), 'dai'); D.swapDo(P, l.c, i); la = la.filter(x => x !== l); la.push({ c: top[i], o: null }); datChon(); ve(); };
    const xepGiup = () => { xem = null; la.forEach(l => l.o = null); const p = cong ? D.aiAttackPlan(G, 0, flip) : D.aiDefendPlan(G, 0, flip, null); if (cong) { sid = p.sid; dang = p.att; tgt = p.tgt; } for (const k in p.equip) for (const c of D.planCards(p.equip[k])) { const l = la.find(l => l.o === null && l.c === c); if (l) l.o = +k; } C.not(620, .05, .1, 880); ve(); };
    const het = kq => { api.cho = null; o.hidden = true; o.textContent = ''; xong(kq); };
    const datChon = () => { api.cho = { kieu: 'xep', cong, giup: xepGiup, xong: () => $('#latBai').click() }; }; datChon(); ve();
  });
}




function doiDau(h, doi) { const r = the(h, 'div', 'doiDau'); doi.forEach((k, i) => { const b = the(r, 'button', 'moc'); b.style.setProperty('--c', BAI.mau(k)); BAI.hinh(b, BAI.anhNguoi(k)); the(b, 'b', '', ten(k)); if (i < 2) BAI.dongSo(b, D.CHARS[k], D.CHARS[k]); else the(b, 'small', '', 'Ngồi ghế: ' + D.CHARS[k].ban[0]); b.onclick = () => BAI.docNguoi(k, { doi }); }); }

function chonDoi(o2) {
  const s = TRUYEN.s, co = DOI.co(), cu = s.doi, MUC = ['Ra sân', 'Ra sân', 'Ngồi ghế']; let d = Array.isArray(cu) && cu.length === 3 && new Set(cu).size === 3 && cu.every(k => co.includes(k)) ? cu.slice() : ['luke', 'clevia', 'leon'], cho = 0;
  return new Promise(xong => { const ve = () => { const cuon = o.querySelector('.hoi')?.scrollTop || 0; o.textContent = ''; o.hidden = false; o.setAttribute('aria-label', 'Chọn đội'); const h = the(o, 'div', 'khungVan hoi dai chonDoi'); the(h, 'h2', '', o2 ? 'Đội ra ván này' : 'Xếp sẵn đội'); the(h, 'p', '', !o2 ? 'Chạm một chỗ rồi chạm người muốn đổi vào.' : `${o2.ten} cho ra ${ten(o2.doi[0])} và ${ten(o2.doi[1])}, ${ten(o2.doi[2])} ngồi ghế. Chạm một chỗ rồi chạm người muốn đổi vào.`);
    const r = the(h, 'div', 'baCho'); d.forEach((k, i) => { const b = the(r, 'button', 'moc'); b.style.setProperty('--c', BAI.mau(k)); b.dataset.cho = i; b.setAttribute('aria-pressed', i === cho); the(b, 'small', '', MUC[i]); BAI.hinh(b, BAI.anhNguoi(k)); the(b, 'b', '', ten(k)); the(b, 'em', '', D.CHARS[k][i < 2 ? 'san' : 'ban'][0]); b.onclick = () => { if (i === cho) return BAI.docNguoi(k, { doi: d }); cho = i; C.not(440, .04, .06, 560); ve(); }; });
    const cost = D.squadCost(d), la = boBai(d.slice(0, 2), d[2]).length, loi = cost > 27 ? `Cost ${cost}, quá 27 rồi.` : la < TOI_THIEU ? `Đội này mới xếp được ${la} lá, cần ${TOI_THIEU}.` : ''; the(h, 'p', 'costDoi' + (loi ? ' xuong' : ''), loi || `Cost ${cost}/27, bộ bài ${la} lá.`);
    const l = the(h, 'div', 'nguoiDoi'); for (const k of co) { const b = the(l, 'button', 'moc'), j = d.indexOf(k); b.style.setProperty('--c', BAI.mau(k)); b.dataset.k = k; BAI.hinh(b, `mat/${k}.webp`); the(b, 'b', '', ten(k)); the(b, 'small', '', j < 0 ? 'Cost ' + D.CHARS[k].cost : MUC[j]); b.setAttribute('aria-pressed', j >= 0); b.onclick = () => { if (j === cho) return; if (j >= 0) d[j] = d[cho]; d[cho] = k; C.not(560, .05, .07, 760); ve(); }; }
    const g = the(h, 'div', 'nutBan'), b = the(g, 'button', 'chinh', o2 ? 'Vào ván' : 'Xếp vậy'); b.disabled = !!loi; b.onclick = () => { s.doi = d; DEM.X.luu(); api.cho = null; o.hidden = true; o.textContent = ''; C.not(520, .05, .07, 700); xong([d.slice(0, 2), d[2]]); }; h.scrollTop = cuon; if (!o.contains(document.activeElement)) r.children[cho].focus({ preventScroll: true }); };
    api.cho = { kieu: 'doi', tieuDe: 'Chọn đội', ds: [{ ten: 'Vào ván' }], get d() { return d; }, dat: x => { d = x.slice(); ve(); }, xong: () => o.querySelector('.chinh').click() }; ve(); });
}

async function dau(o2) {
  C.khoa = true; C.dung(); let team, ghe; if (DOI.co().length > BA.length) [team, ghe] = await chonDoi(o2); else { ghe = BA[await chon('Ai ngồi ghế hỗ trợ?', ['Hai người còn lại ra sân, mỗi người ba tim. Bên nào hết tim trước thì thua.', `${o2.ten} cho ra ${ten(o2.doi[0])} và ${ten(o2.doi[1])}, ${ten(o2.doi[2])} ngồi ghế.`], BA.map(k => { const n = boBai(...doiHinh(k)).length; return { ten: ten(k), k, them: n + ' lá', mo: `${D.CHARS[k].ban[0]}. ${GHE[k]}`, tat: n < TOI_THIEU }; }), 'dai', h => doiDau(h, o2.doi))]; [team] = doiHinh(ghe); }
  const bo = boBai(team, ghe); D.setBudget(27); D.seed((Math.random() * 2 ** 31 | 0) + 1);
  const G = api.G = D.newGame({ sides: [{ ctrl: 'nguoi', name: 'Cậu', team, table: ghe }, { ctrl: 'ai', name: o2.ten, team: o2.doi.slice(0, 2), table: o2.doi[2] }] }), [P, Q] = G.sides;
  [[P, bo], [Q, boNpc(o2.doi.slice(0, 2), o2.doi[2], o2.bo ? Math.max(28, bo.length) : bo.length, o2.bo)]].forEach(([p, b]) => { p.hand = []; p.deck = D.shuffle(b.slice()); D.draw(p, D.START_DRAW); }); G.ev = { turn: 2 + D.ri(3), id: LOAI_EV[D.ri(LOAI_EV.length)] };
  const hinh = k => o2.hinh(k); api.dang = { ket: [] };
  while (!G.over && G.turn < 40) await luot(G, o2, hinh);
  if (!G.over) G.over = { win: -1 }; S.xuong(); api.dang = null; C.khoa = true; return G.over.win === 0 ? 1 : G.over.win === 1 ? 2 : 0;
}
async function luot(G, o2, hinh) {
  const ai = D.attackerOf(G), di = 1 - ai, Pa = G.sides[ai], Pd = G.sides[di], [P, Q] = G.sides, cong = ai === 0; D.draw(Pa, D.DRAW_ATT); D.draw(Pd, D.DRAW_DEF); D.aiSwap(Q);
  const ev = D.evLuot(G), flip = ev ? [D.EVENTS[ev].canh] : D.flipScenes(G); let att, def;
  if (ev) await chon('Bàn bị kéo vào ảo cảnh', [D.EVENTS[ev].ten + '. ' + D.EVENTS[ev].luat], [{ ten: 'Tiếp tục' }]);
  const cua = cong ? D.aiDefendPlan(G, 1, flip, null) : D.aiAttackPlan(G, 1, flip), minh = await xep(G, { cong, flip, ev, doi: o2.ten }); if (!minh) { G.over = { win: 1 }; return; }
  [att, def] = cong ? [minh, cua] : [cua, minh]; for (const k in att.equip) D.takeFromHand(Pa, D.planCards(att.equip[k])); for (const k in def.equip) D.takeFromHand(Pd, D.planCards(def.equip[k]));
  let tgt = att.tgt; const a = Pa.units[att.att], canh = D.SCENES.find(s => s.id === att.sid), LAT = [];
  const hon = j => { const [w1] = D.pWin(a, Pd.units[tgt], att.sid, G.turn, false, true), [w2] = D.pWin(a, Pd.units[j], att.sid, G.turn, false, true); return w2 + .05 < w1; };
  const leon = Pd.units.findIndex(u => u.char === 'leon' && u.alive && u.lives >= 2);
  if (!cong && Pd.table === 'noel' && Pd.uses.table > 0 && Pd.units.some((u, k) => k !== tgt && u.alive)) { const j = 1 - tgt; if (await chon('Liên kết', `${ten(a.char)} nhắm ${ten(Pd.units[tgt].char)} ở ${canh.ten}. Cho ${ten(Pd.units[j].char)} ra đỡ thay không?`, [{ ten: `${ten(Pd.units[j].char)} ra thay`, mo: `Đang còn ${Pd.units[j].lives} tim` }, { ten: 'Cứ để ' + ten(Pd.units[tgt].char), mo: `Đang còn ${Pd.units[tgt].lives} tim` }]) === 0) { tgt = j; Pd.uses.table--; } }
  else if (!cong && leon >= 0 && leon !== tgt && def.equip[leon]?.w === 'xich') { if (await chon('Xích Nối', `${ten(a.char)} nhắm ${ten(Pd.units[tgt].char)} ở ${canh.ten}. Leon ra đỡ thay không?`, [{ ten: 'Leon ra thay', mo: `Đang còn ${Pd.units[leon].lives} tim` }, { ten: 'Cứ để ' + ten(Pd.units[tgt].char), mo: `Đang còn ${Pd.units[tgt].lives} tim` }]) === 0) tgt = leon; }
  else if (cong && Q.table === 'noel' && Q.uses.table > 0) { const j = Q.units.findIndex((u, k) => k !== tgt && u.alive); if (j >= 0 && hon(j)) { tgt = j; Q.uses.table--; LAT.push(`Noid nối hai người lại, ${ten(Q.units[j].char)} ra đỡ thay.`); } }
  const d = Pd.units[tgt]; let uA = D.unitFor(G, ai, att.att, att.equip[att.att]), uD = D.unitFor(G, di, tgt, def.equip[tgt]);
  const tag = async (p, u, m, k, laCong) => { if (!D.tagOutCan(p, u)) return u; const doi = p === P ? await chon('Tag Out', `Đổi ${ten(u.char)} với ${ten(p.table)} trận này không?`, [{ ten: ten(p.table) + ' ra sân' }, { ten: 'Không đổi' }]) === 0 : D.aiTagOut(G, 1, m, k, att.sid, laCong); if (!doi) return u; p.joined = true; LAT.push(`${ten(p.table)} ra sân thay ${ten(u.char)}.`); return D.tagOut(u, p.table); };
  uA = await tag(Pa, uA, a, d, true); uD = await tag(Pd, uD, d, a, false); D.twinAfter(a); D.twinAfter(d);
  const ta = cong ? uA : uD, doi = cong ? uD : uA, muc = S.MUC[S.do].van; if (muc !== 1) doi.leo = { k: muc }; // mức độ khó
  const uu = cong ? a : d, uq = cong ? d : a;
  await chon(cong ? `${ten(uA.char)} đánh ${ten(uD.char)}` : `${ten(uA.char)} nhắm ${ten(uD.char)}`, [...LAT, ev ? D.EVENTS[ev].ten + '.' : `${canh.ten}. ${canh.mo}`, `${ten(doi.char)} ${doi.w ? 'cầm ' + D.WEAPONS[doi.w].ten : 'đi tay không'}, úp ${doi.fns.length} thẻ.`], [{ ten: 'Vào trận' }], 'dai doiMat', h => { const r = the(h, 'div', 'vs'); [[ta, 0], [doi, 1]].forEach(([u, i]) => { const e = the(r, 'div', 'moc' + (i ? ' dich' : '')), p = i ? Q : P, uu2 = i ? uq : uu; e.style.setProperty('--c', BAI.mau(u.char)); BAI.hinh(e, BAI.anhNguoi(u.char, u.form ? 'artos' : u.tinh ? 'tinh' : '')); const g = the(e, 'div'); the(g, 'b', '', ten(u.char)); BAI.tim(g, uu2.lives, i); const q = D.mkSide(u, i ? ta : doi, canh); BAI.dongSo(g, { atk: q.atk0, def: q.def0, spd: q.spd0 }, D.CHARS[u.char]); const l = the(g, 'div', 'oGan'); if (u.w) BAI.the(l, 'w:' + u.w, 'nho').onclick = () => BAI.docThe('w:' + u.w); for (const f of u.fns) { const x = BAI.the(l, i ? null : 'f:' + f, 'nho', i ? 'span' : 'button'); if (!i) x.onclick = () => BAI.docThe('f:' + f); } }); });
  const dich = hinh(doi.char); S.xuong(); if (o2.chu && o2.chu !== dich) S.len(o2.chu, o2.x + 1.95, o2.z - 1.7, -.5); o2.kem?.(dich);
  const r = await S.danh({ dich, ten: ten(doi.char), mau: (C.TEN[doi.char] || [0, '#7a3ea8'])[1], canh: att.sid, x: o2.x, z: o2.z, van: { ua: ta, ub: doi, cong, P, Q, uu, uq, ev } }); if (dich !== o2.chu) dich.g.visible = false;

  const [A, B] = cong ? [r.A, r.B] : [r.B, r.A], win = r.win === 0 ? 0 : (r.win === 1) === cong ? 1 : 2, truoc = G.sides.map(p => p.units.map(u => u.lives)), dong = [];
  D.rememberFn(Pa, A); D.rememberFn(Pd, B); Pa.joined = Pd.joined = false;
  for (let n = 0, k = D.livesAtStake(A, B); n < k; n++) { const ch = n === 0; if (win !== 2 && d.alive) D.loseLife(G, Pd, d, A, A.char, ch && B.dead); if (win !== 1 && a.alive) D.loseLife(G, Pa, a, B, B.char, ch && A.dead); }
  if (win) { const c = win === 1 ? D.pickCard(Pa, Pd) : D.pickCard(Pd, Pa); if (c) dong.push(win === (cong ? 1 : 2) ? `Dante nhặt được lá ${D.cardName(c)}.` : `Dante nhặt mất lá ${D.cardName(c)}.`); } D.retaliate(G, Pa, a, A, Pd, d, B);
  G.sides.forEach((p, i) => p.units.forEach((u, k) => { const m = truoc[i][k] - u.lives; if (m) dong.push(`${ten(u.char)} mất ${m} tim, ${u.lives ? 'còn ' + u.lives : 'rời sân'}.`); }));
  api.dang.ket.push(r.win); await chon(r.win === 1 ? 'Thắng trận này' : r.win === 2 ? 'Thua trận này' : 'Hoà', dong, [{ ten: 'Tiếp tục' }]);
  const hoi = D.formAsk(G); if (hoi[0] >= 0) { const u = P.units[hoi[0]], f = D.CHIEU[u.char]; const k = await chon(`Con mắt nhìn ${ten(u.char)}`, 'Nó hỏi: đổi không? Mỗi ván chỉ hỏi một lần.', [{ ten: 'Gật đầu', mo: `Còn 1 tim. Form Artos tới hết ván: +20% ATK, DEF, HP, +10% SPD. ${f.artos[0]}: ${f.artos[1]}` }, { ten: 'Lắc đầu', mo: `Giữ 2 tim. Lúc gần gục sẽ thức tỉnh một lần. ${f.tinh[0]}: ${f.tinh[1]}` }], 'mat'); D.formTake(P, hoi[0], k === 0); } if (hoi[1] >= 0) { const c = Q.units[hoi[1]]; if (D.formTake(Q, hoi[1], D.aiForm(G, 1))) await chon(`Con mắt nhìn ${ten(c.char)}`, `${ten(c.char)} gật đầu. Còn 1 tim, đổi lấy Form Artos.`, [{ ten: 'Tiếp tục' }], 'mat'); }
  if (!ev) D.returnScenes(G, flip, att.sid); D.cleanup(G, ai, att, def, Object.assign([att.att, tgt], { lbA: A.usedLB, lbD: B.usedLB }));
  const thua = G.sides.map(p => p.units.every(u => !u.alive)); if (thua[0] && thua[1]) G.over = { win: -1 }; else if (thua[0]) G.over = { win: 1 }; else if (thua[1]) G.over = { win: 0 }; G.turn++;
}
return Object.assign(api, { chon, chonDoi, doiDau, dau, boBai, duBai, boNpc });
})();
