
const DAU = (() => {
const C = CHOI, { T, V, sc } = C, D = DC, $ = s => document.querySelector(s), PI = Math.PI, VP = ['Đánh', 'Đỡ', 'Né', 'Đứng im'], ANH_THE = ['atk', 'gua', 'dod'], TEN_THE = ['Attack', 'Guard', 'Dodge'];
const api = { dang: null, nhanh: 1 }; const cho = ms => new Promise(r => setTimeout(r, ms * api.nhanh));


const vai = new Map();
function len(o, x, z, q = null, y = 0) { const v = { p: V(x, y, z), den: null, toc: 2.2, q, nay: 0, xong: null }; vai.set(o, v); o.g.visible = true; o.g.position.copy(v.p); o.cu = null; if (q !== null) o.dich = o.quay = q; o.giat = 0; return v; }
function di(o, x, z, toc = 2.2, q = null, y) { const v = vai.get(o) || len(o, o.g.position.x, o.g.position.z, null, o.g.position.y); v.xong?.(); v.den = V(x, y ?? v.p.y, z); v.toc = toc; v.q = q; o.chay = toc > 3.6 ? 1 : 0; return new Promise(r => v.xong = r); }
const quayMat = (o, a) => { const v = vai.get(o), p = v ? v.p : o.g.position, q = a.g ? a.g.position : a, g = Math.atan2(q.x - p.x, q.z - p.z); if (v) v.q = g; o.dich = g; };
function xuong(...ds) { for (const o of ds.length ? ds : [...vai.keys()]) { vai.get(o)?.xong?.(); vai.delete(o); o.chay = 0; } }
function nhipVai(dt) { for (const [o, v] of vai) { if (v.den) { if (v.vy !== undefined) v.den.y = v.p.y; const dx = v.den.x - v.p.x, dy = v.den.y - v.p.y, dz = v.den.z - v.p.z, l = Math.hypot(dx, dy, dz), b = v.toc * dt; if (l <= b) { v.p.copy(v.den); v.den = null; o.chay = 0; const f = v.xong; v.xong = null; f?.(); } else { v.p.x += dx / l * b; v.p.y += dy / l * b; v.p.z += dz / l * b; } } else if (v.q !== null) o.dich = v.q; if (v.vy !== undefined) { v.vy -= 11 * dt; v.p.y += v.vy * dt; if (v.p.y <= v.san) { v.p.y = v.san; delete v.vy; C.tungBui(v.p.x, v.san, v.p.z, 7, .2); } } o.g.position.copy(v.p); } }


const loe = C.K.tranh(64, 64, x => { const r = x.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, '#fff'); r.addColorStop(.3, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r; x.fillRect(0, 0, 64, 64); });
const dom = (mau, co) => { const s = new T.Sprite(new T.SpriteMaterial({ map: loe, color: mau, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false })); s.scale.setScalar(co); return s; };
const chem = (() => { const m = new T.Mesh(new T.RingGeometry(.34, .62, 28, 1, 0, 2.5), new T.MeshBasicMaterial({ color: '#fff3dc', transparent: true, opacity: 0, side: T.DoubleSide, depthWrite: false, fog: false })); m.visible = false; sc.add(m); return m; })(); let chemK = 1;
const khien = new T.Mesh(new T.CircleGeometry(.5, 6), new T.MeshBasicMaterial({ color: '#9ec9ff', transparent: true, opacity: 0, side: T.DoubleSide, depthWrite: false, fog: false })); khien.visible = false; sc.add(khien); let khienK = 1;

const XI = Array.from({ length: 34 }, (_, i) => { const m = new T.Mesh(new T.TorusGeometry(.055, .014, 5, 10), new T.MeshBasicMaterial({ color: i % 2 ? '#c9d0e2' : '#8d94a8' })); m.visible = false; sc.add(m); return m; }); let xichTu = null, xichToi = null, xichK = 0, xichV = 0;
function xich(a, b) { xichTu = a; xichToi = b; xichK = 0; xichV = a ? 1 : 0; if (!a) XI.forEach(m => m.visible = false); else for (let i = 0; i < 6; i++) C.xi(3200 + i * 300, .16, .07, 5), C.not(900 + i * 90, .02, .05, 1400, i * .04); }
const q1 = V(), q2 = V(); const nguc = (o, v) => o.b.nguc.getWorldPosition(v).add(V(0, .12, 0));

function nhip(dt, n) {
  nhipVai(dt);
  if (chemK < 1) { chemK = Math.min(1, chemK + dt * 4.2); chem.material.opacity = Math.sin(chemK * PI) * .95; chem.rotation.z = chem.userData.z - chemK * 2.3; chem.visible = chemK < 1; }
  if (khienK < 1) { khienK = Math.min(1, khienK + dt * 1.5); khien.material.opacity = Math.sin(khienK * PI) * .42; khien.scale.setScalar(.8 + khienK * .3); khien.visible = khienK < 1; }
  if (xichTu) { xichK = Math.min(1, xichK + dt * 5); nguc(xichTu, q1); nguc(xichToi, q2); const l = q1.distanceTo(q2) * xichK, so = Math.min(XI.length, Math.ceil(l / .105)); XI.forEach((m, i) => { m.visible = i < so; if (!m.visible) return; const k = i / Math.max(1, so - 1) * xichK; m.position.lerpVectors(q1, q2, k); m.position.y += Math.sin(k * PI) * .05 * Math.sin(n / 60); m.lookAt(q2); m.rotateY(PI / 2); m.rotateX(i % 2 * PI / 2); }); }
  if (api.dang) { const t = api.dang; for (const s of t.so) { s.t += dt; const e = s.e; q1.copy(s.p); q1.y += .25 + s.t * .55; q1.project(C.cam); const le = Math.min(C.Wd / 2, e.offsetWidth / 2 + 8); e.style.transform = `translate(${Math.min(C.Wd - le, Math.max(le, (q1.x + 1) / 2 * C.Wd))}px,${(1 - q1.y) / 2 * C.Hd}px) translate(-50%,-50%)`; e.style.opacity = Math.min(1, (1.25 - s.t) * 3); if (s.t > 1.25) e.remove(); } t.so = t.so.filter(s => s.t <= 1.25); }
}


const nut = (cha, lop, chu) => { const b = document.createElement('button'); b.type = 'button'; b.className = lop; if (chu) b.textContent = chu; cha.append(b); return b; }, the = (cha, t, lop, chu) => { const e = document.createElement(t); if (lop) e.className = lop; if (chu !== undefined) e.textContent = chu; cha.append(e); return e; };
function mayDau(cx, cz, lau = .8, lui = 1) { const doc = C.cam.aspect < .8, w = doc ? -.78 : -.12, xa = (doc ? 10.6 : 7.2) * lui, h = doc ? .31 : SAN.nay ? .09 : .17; C.quay(V(cx + Math.sin(w) * xa, .8 + h * xa, cz + Math.cos(w) * xa), V(cx + (doc ? -.12 : 0), doc ? .1 : .3, cz), doc ? 30 : 32, lau); }

async function raSan(x, z) { if (!SAN.nay) return; await SAN.ra(); mayDau(x, z, 0); await SAN.mo(); }




const GHE = { clevia: ['Gỡ', 'Gỡ lá mạnh nhất đối thủ đang mang'], leon: ['Sòng phẳng', 'Mình đang bị yếu đi gì thì đối thủ chịu y hệt'], luke: ['Linh cảm', 'Lúc thủ, thấy trước thế pha đầu'] };

const KHOA_DO = 'ashgrove-do-v1', MUC = { nhe: { ten: 'Nhẹ', core: .85, van: .88 }, vua: { ten: 'Vừa', core: 1, van: 1 }, gat: { ten: 'Gắt', core: 1.15, van: 1.04 } }; api.MUC = MUC; api.do = 'vua'; try { const x = localStorage.getItem(KHOA_DO); if (MUC[x]) api.do = x; } catch (e) {}
api.datDo = k => { api.do = k; try { localStorage.setItem(KHOA_DO, k); } catch (e) {} };
async function danh(o) {
  const van = o.van || null, cong = !van || van.cong, nv = van ? van.ua.char : o.nv || C.hang[0], me = C.ba[nv] || DOI.hinh(nv), dich = o.dich, san = $('#tran'), mang = o.theTa || C.mangTheo(), vk = mang.find(C.VK) || D.defWeapon(nv) || null, canh = D.SCENES.find(s => s.id === (o.canh || 'lang'));
  let cx = o.x, cz = o.z, uuArtos = 0; C.khoa = true; C.dung(); C.P.set(cx, 0, cz); $('#san').classList.add('danh');
  const u = (c, w, fns, k) => ({ char: c, w, fear: 0, lives: 1, team: [c], killedTurn: -9, alive: true, fns, nc: [], leo: k ? { k } : undefined });
  const ua = van ? van.ua : u(nv, vk, mang.filter(f => !C.VK(f)).slice(0, C.FN_MANG), 0), ub = van ? van.ub : u(o.dang, D.defWeapon(o.dang), (o.the || []).slice(), (o.k || .6) * MUC[api.do].core * (1 + .06 * Math.min(5, window.TRUYEN?.s?.cap || 0))); if (o.artos) uuArtos = 1; if (o.trum) ub.lac = 1; const A = D.mkSide(ua, ub, canh), B = D.mkSide(ub, ua, canh); if (o.mat) B.hp = Math.round(B.hp * (1 - o.mat)); const st = cong ? D.newBattle(A, B, canh) : D.newBattle(B, A, canh);
  const t = api.dang = { A, B, st, so: [], chon: null, nv, dich, ph: 0 };
  len(me, cx - 1.15, cz, PI / 2); len(dich, cx + 1.15, cz, -PI / 2); C.hang.filter(k => k !== nv && C.ba[k] !== dich).forEach((k, i) => len(C.ba[k], cx - [1.95, .75, 2.75][i], cz - [1.7, 2.3, 2.5][i], i ? .3 : .5)); if (C.trong && !van && !o.san) mayDau(cx, cz); else { [cx, cz] = await SAN.vao(o.san || (van ? canh.id : SAN.theoCho(cx, cz)), cx, cz); mayDau(cx, cz, 0, 1.35); await SAN.mo(); mayDau(cx, cz, 1); }


  san.textContent = ''; san.hidden = false; const tren = the(san, 'div', 'mau'), gocA = ua.fns.slice(), gocB = ub.fns.slice(); let uuA = van?.uu, uuB = van?.uq;
  const bang = (S, O, U, goc, kd, i) => { const c = D.CHARS[S.char], core = i && !van, ten = core ? o.ten || 'Core' : c.ten, h = the(tren, 'div', 'ben ' + (i ? 'dich' : 'minh')); if (core && o.trum) h.classList.add('trum'); h.style.setProperty('--c', core ? o.mau || '#b070ff' : BAI.mau(S.char)); const chan = nut(h, 'chan'), anh = BAI.hinh(chan, ''); chan.setAttribute('aria-label', 'Xem chỉ số và chiêu của ' + ten); const so = () => ({ hp: S.maxHp, atk: D.effAtk(S, st), def: D.effDef(S, st), spd: D.effSpd(S, O, st) }); chan.onclick = () => BAI.docNguoi(S.char, { u: core && o.trum ? { lives: 1, tinh: S.tinh } : kd, dich: i, so: so(), core, trum: core && o.trum && ten, doi: van ? D.fullTeam(i ? van.Q : van.P) : null });
    const t = the(h, 'div', 'tin'), d1 = the(t, 'div', 'd1'); the(d1, 'b', 'ten', ten); if (kd) BAI.tim(d1, kd.lives, i); const d2 = the(t, 'div', 'hp'), hp = the(d2, 'strong'), mx = the(d2, 'small'), v = the(t, 'i', 'thanh'), tr = the(v, 'em'), m = the(v, 's'), cs = the(t, 'div', 'cs'), o3 = ['atk', 'def', 'spd'].map(x => { const e = the(cs, 'span'); the(e, 'small', '', x.toUpperCase()); return [x, the(e, 'b'), the(e, 'em')]; }), nhanh = i ? null : the(t, 'div', 'nhanh');
    const ch = nut(h, 'tenChieu', c.san[0]); ch.onclick = chan.onclick; const gan = the(h, 'div', 'oGan'), tt = nut(h, 'tt'); tt.onclick = () => BAI.docTT(ten, BAI.trangThai(S, O, st, i)); let cu = '';
    return () => { const src = core && !o.trum ? 'the/lung.webp' : BAI.anhNguoi(S.char, S.tinh ? 'tinh' : S.form || U.form || i && uuArtos ? 'artos' : ''); if (!anh.src.endsWith(src)) anh.src = src; const k = Math.max(0, S.hp) / S.maxHp * 100, q = so(); hp.textContent = Math.max(0, Math.round(S.hp)); mx.textContent = '/ ' + S.maxHp; m.style.width = tr.style.width = k + '%'; for (const [x, b, e] of o3) { const g = q[x] - c[x]; if (b.textContent && +b.textContent !== q[x]) { b.classList.remove('nay'); void b.offsetWidth; b.classList.add('nay'); } b.textContent = q[x]; b.classList.toggle('len', g > 0); b.classList.toggle('xuong', g < 0); e.textContent = g ? (g > 0 ? '+' : '−') + Math.abs(g) : ''; e.className = g > 0 ? 'len' : 'xuong'; }
      if (nhanh) { const g = q.spd - D.effSpd(O, S, st); nhanh.textContent = g ? (g > 0 ? 'Nhanh hơn ' : 'Chậm hơn ') + Math.abs(g) + ' SPD' : 'Ngang tốc độ'; nhanh.className = 'nhanh ' + (g >= 0 ? 'len' : 'xuong'); }
      const con = S.fns.slice(), dong = (S.w || '') + S.disarmed + con.join() + '|' + goc.join(); if (dong !== cu) { cu = dong; gan.textContent = ''; if (U.w) { const e = BAI.the(gan, 'w:' + U.w, 'nho' + (S.disarmed ? ' dung' : '')); e.onclick = () => BAI.docThe('w:' + U.w); } for (const f of goc) { const j = con.indexOf(f), het = j < 0; if (!het) con.splice(j, 1); const up = i && !het, e = BAI.the(gan, up ? null : 'f:' + f, 'nho' + (het ? ' dung' : ''), up ? 'span' : 'button'); if (!up) e.onclick = () => BAI.docThe('f:' + f); } }
      const ds = BAI.trangThai(S, O, st, i); tt.textContent = ''; tt.hidden = !ds.length; for (const x of ds.slice(0, 4)) the(tt, 'span', x.tot ? 'len' : 'xuong', x.ten); if (ds.length > 4) the(tt, 'span', '', '+' + (ds.length - 4)); }; };
  const vA = bang(A, B, ua, gocA, uuA, 0), vB = bang(B, A, ub, gocB, uuB, 1), ve = () => { vA(); vB(); }; const pha = the(san, 'div', 'pha'), phaSo = the(pha, 'b'), phaCanh = the(pha, 'small', '', van?.ev ? D.EVENTS[van.ev].ten : o.cho || (van || C.trong ? canh.ten : C.H.ten(o.x, o.z))); ve(); let chonThe = null;
  const duoi = the(san, 'div', 'duoi'), bao = the(duoi, 'p', 'bao'), hang = the(duoi, 'div', 'the'), ba = the(duoi, 'div', 'the3');
  const so = (ai, chu, lop = '') => { const e = the(san, 'strong', 'so ' + lop, chu); t.so.push({ e, t: 0, p: nguc(ai, V()) }); };
  const keu = (ai, chu) => so(ai, chu, 'chieu'), noi1 = async (chu, lau = 1500) => { bao.textContent = chu; await cho(lau); }; await cho(700);

  const ten = S => S === A ? D.CHARS[nv].ten : o.ten || 'Core', HD = o.huongDan;

  if (van) { D.evVao(st, van.ev); for (const i of cong ? [0, 1] : [1, 0]) { const M = i ? B : A, O = i ? A : B, P = i ? van.Q : van.P, go = ai => { const f = D.stripBest(O.fns); D.stripFn(O, f); ve(); return noi1(`${ai} gỡ lá ${D.FN[f][0]} của ${ten(O)}.`); };
    if (M.char === 'clevia' && O.fns.length) await go(ten(M)); if (M.arrest && O.fns.length) { D.arrestLock(O, D.stripBest(O.fns)); await noi1(`${ten(M)} còng mất một lá của ${ten(O)} trong 2 pha đầu.`); }
    const gheGo = P.table === 'clevia' && P.uses.table > 0 && O.fns.length && !P.joined, ghe = i ? D.aiTable(P, M, O, st, 'start') : D.tableCan(P, M, O, st, 'start');
    if (gheGo || ghe) { const dung = i || await new Promise(xong => { const k = GHE[P.table] || D.CHARS[P.table].ban; bao.textContent = `${D.CHARS[P.table].ten} hỗ trợ được trận này. Còn ${P.uses.table} lần.`; const a = nut(hang, 'chu cam'), b = nut(hang, 'chu'); the(a, 'b', '', k[0]); the(a, 'span', '', k[1]); the(b, 'b', '', 'Để dành'); the(b, 'span', '', 'Vào trận luôn'); a.onclick = () => xong(1); b.onclick = () => xong(0); t.chon = () => xong(1); }); t.chon = null; hang.textContent = ''; if (dung) { if (gheGo) { P.uses.table--; await go(D.CHARS[P.table].ten); } else { D.tableUse(P, M, O, st); ve(); await noi1(`${D.CHARS[P.table].ten} ngồi ghế ra tay giúp ${ten(M)}.`); } } } } bao.textContent = ''; }

  const daChieu = new Set(), lon = async k => { for (const [X, ai] of [[A, me], [B, dich]]) if (X.cf?.some(c => c.k === k) && !daChieu.has(k + (X === A))) { daChieu.add(k + (X === A)); await SAN.chieu(ai, D.CHIEU[X.char][k === 't' ? 'tinh' : 'artos'][0], k === 't' ? 'Thức Tỉnh' : 'Form Artos', BAI.mau(X.char)); mayDau(cx, cz, 0); } };
  const TOI = () => D.maxPh(st);

  const DAN1 = HD ? [[2, 0, 'Nó sắp lao tới. Bấm Né thử xem.'], [0, 1, 'Nó đang co lại thủ. Cứ Đánh, đòn sẽ bị giảm bớt. Thế vừa dùng xong thì pha sau phải nghỉ.'], [1, 0, 'Nó lại sắp đánh. Đỡ thì mất ít máu hơn.'], [null, null, A.fns.length ? 'Giờ tự chọn nhé. Mỗi pha bật thêm được một thẻ ở hàng trên.' : 'Giờ tự chọn nhé. Đánh, đỡ hay né đều được, trừ thế vừa dùng.']] : [];
  for (let ph = 1; ph <= TOI() && !A.dead && !B.dead && !A.escaped && !B.escaped; ph++) {
    st.phase = t.ph = ph; D.evPha(st); phaSo.textContent = `Pha ${ph}/${TOI()}`; chonThe = null; ve(); const hd = DAN1[ph - 1];
    const fb = D.aiActivate(B, A, st, cong); if (fb) { D.applyFn(B, st, fb); keu(dich, D.FN[fb.startsWith('switch') ? 'switch' : fb][0]); ve(); await cho(650); }
    if (van) { if (D.aiTable(van.Q, B, A, st, 'mid')) { D.tableUse(van.Q, B, A, st); ve(); await noi1(`${D.CHARS[van.Q.table].ten} ngồi ghế ra tay giúp ${ten(B)}.`, 1100); } }  if ((van || o.trum) && D.aiChieu(st, !cong)) B.ra = 1;
    const nham = D.evNham(st), xem = van ? D.peekKind(st, A, van.P, !cong) : null;

    let daBat = false, thay = null; const cam = D.banned(A);
    let sB = hd && hd[1] !== null ? hd[1] : null; const nghi = () => sB ?? (sB = D.aiStance(st, !cong)); if (xem === 'het') thay = nghi();
    const sA = await new Promise(xong => {
      const veNut = () => { hang.textContent = ''; ba.textContent = ''; bao.textContent = hd ? hd[2] : thay !== null ? `Anh thấy rồi. ${ten(B)} sắp ${VP[thay].toLowerCase()}.` : A.dung ? `${ten(A)} bị giữ chặt, pha này đứng im.` : nham ? nham === A ? 'Quỷ đang nhắm cậu. Không Đỡ thì mất 10% máu.' : `Quỷ đang nhắm ${ten(B)}.` : D.banned(A).length > 1 ? 'Pha này chỉ còn một thế.' : ph === 1 ? `${ten(B)} đang nhìn cậu.` : 'Chọn một thế.';
        if (van && A.chieuT === 1 && !A.ra && (!A.dung || nv === 'clevia')) { const k = D.CHIEU[A.char].tinh, b = nut(hang, 'chu chieuT'); the(b, 'b', '', k[0]); the(b, 'span', '', k[1]); b.onclick = () => { A.ra = 1; C.not(520, .07, .4, 1560); keu(me, k[0]); veNut(); }; }

        if (van && !A.dung && D.tableCan(van.P, A, B, st, 'mid')) { const k = D.CHARS[van.P.table].ban, b = nut(hang, 'chu cam'); the(b, 'b', '', k[0]); the(b, 'span', '', `Dùng lại thế vừa ra. Còn ${van.P.uses.table} lần`); b.onclick = () => { D.tableUse(van.P, A, B, st); C.not(520, .05, .3, 1040); ve(); veNut(); }; }

        const bat = f => { daBat = true; chonThe = null; const g = f === 'switch' ? D.hasTag(st, 'den') ? 'switch-toi' : 'switch-den' : f; D.applyFn(A, st, g); if (f === 'peek' && B.fns.length) setTimeout(() => keu(dich, 'Có ' + D.FN[B.fns[Math.random() * B.fns.length | 0]][0]), 500 * api.nhanh); C.not(660, .06, .12, 990); keu(me, D.FN[f][0]); ve(); veNut(); };
        A.fns.forEach((f, j) => { const ok = !daBat && D.canActivate(f, A, !cong, st) && !(hd && hd[0] !== null), b = BAI.the(hang, 'f:' + f, 'la'), id = f + j; b.setAttribute('aria-pressed', chonThe === id); b.setAttribute('aria-label', D.FN[f][0] + '. ' + C.moMon(f)); if (!ok) b.classList.add('khoa'); b.onclick = () => { if (chonThe === id && ok) return bat(f); chonThe = id; C.not(480, .04, .06, 560); veNut(); }; if (chonThe !== id) return; bao.textContent = `${D.FN[f][0]}: ${C.moMon(f)}`;  const p = nut(bao, 'batThe', ok ? 'Bật thẻ' : daBat ? 'Pha này bật một lá rồi' : D.PASSIVE[f] ? 'Thẻ tự bật' : 'Chưa bật được'); p.disabled = !ok; p.onclick = () => bat(f); });
        if ((A.sense > 0 || xem === 'linh') && thay === null && !hd && canh.id !== 'thuvien') { const b = nut(hang, 'chu cam'); the(b, 'b', '', 'Linh cảm'); the(b, 'span', '', `Thấy trước thế của đối thủ. Còn ${A.sense || van.P.uses.table} lần`); b.onclick = () => { if (A.sense > 0) A.sense--; else van.P.uses.table--; thay = nghi(); C.not(520, .05, .3, 1040); veNut(); }; }
        if (A.dung) { const b = nut(ba, 'thenao t1'); b.dataset.the = 1; the(b, 'b', '', 'Đứng im'); the(b, 'span', '', 'Chờ hết pha này'); b.onclick = () => xong(0); return; } const c2 = D.banned(A); [0, 1, 2].forEach(i => { const b = nut(ba, 'thenao t' + i), ngh = c2.includes(i); b.dataset.the = i; BAI.hinh(b, `the/s-${ANH_THE[i]}-${ngh ? 'khoa' : 'sang'}.webp`); the(b, 'b', '', TEN_THE[i]); the(b, 'span', '', ngh ? (A.taunted && i === 1 ? 'bị khiêu khích' : A.netted && i === 2 ? 'bị lưới' : 'phải nghỉ') : i === 0 ? 'Đánh, phá Đỡ' : i === 1 ? 'Đỡ, bắt bài Né' : D.effSpd(A, B, st) >= D.effSpd(B, A, st) ? 'Né trọn, trả đòn' : 'Né, chậm hơn'); b.setAttribute('aria-label', VP[i]); b.disabled = ngh || hd && hd[0] !== null && hd[0] !== i; if (hd && hd[0] === i) b.classList.add('goi'); b.onclick = () => xong(i); }); };
      t.chon = xong; veNut();
    });
    t.chon = null; const soi = van && sB === null ? D.peekKind(st, B, van.Q, cong) : null; if (soi && !A.dung) { sB = D.aiStance(st, !cong, sA); if (soi === 'sense') B.sense--; else if (soi === 'linh') van.Q.uses.table--; } const xA = A.dung ? 3 : sA, xB = B.dung ? 3 : null; nghi(); hang.textContent = ba.textContent = ''; bao.textContent = '';
    A.lastS = sA; B.lastS = sB; const rA = sA === 0 ? hd ? 1 : D.rollD20(A).res : 1, rB = sB === 0 ? hd ? 1 : D.rollD20(B).res : 1, hA = A.hp, hB = B.hp, ev = []; if (cong) D.phase(st, sA, sB, rA, rB, ev); else D.phase(st, sB, sA, rB, rA, ev);
    await lon('t'); C.not(300, .06, .1, 420); keu(me, VP[xA]); keu(dich, VP[xB ?? sB]); await cho(420);
    await dien(t, me, dich, xA, xB ?? sB, hA - A.hp, hB - B.hp, rA, rB, so, ve, cx, cz); await lon('a');
    const dong = ev.filter(([, x]) => x && x.length < 90).slice(0, 2).map(([w, x]) => `${ten(w)} ${x}.`).join(' '); if (dong) { bao.textContent = dong; await cho(hd ? 1700 : 1150); } else await cho(250);
    if ((van || o.trum) && !A.dead && !B.dead && !A.escaped && !B.escaped) for (const [X, uu, oo] of van ? [[A, van.uu, me], [B, van.uq, dich]] : [[B, ub, dich]]) if (D.tinhDuoc(X, st)) { D.tinhLen(X, uu); ve(); C.not(330, .09, 1, 1320); const q = dom('#ffe2a0', 2.2); q.position.copy(nguc(oo, V())); sc.add(q); so(oo, 'Thức Tỉnh', 'to'); await noi1(`${ten(X)} thức tỉnh. ${D.CHIEU[X.char].tinh[0]}: ${D.CHIEU[X.char].tinh[1]}`, 1900); sc.remove(q); q.material.dispose(); }
  }
  const kq = D.battleWinner(A, B), thang = kq === 1;
  if (van) { if (B.dead) await guc(dich); if (A.dead) { me.giat = 1.4; C.not(300, .08, .6, 90); await cho(600); } san.hidden = true; san.textContent = ''; await raSan(o.x, o.z); DOI.cat(me); $('#san').classList.remove('danh'); api.dang = null; return { win: kq, A, B }; }
  if (thang) { await guc(dich); } else { me.giat = 1.4; C.not(300, .08, .6, 90); await cho(700); }
  bao.textContent = ''; const het = the(san, 'div', 'het'); the(het, 'h2', '', thang ? 'Thắng rồi' : 'Thua mất rồi'); const b = nut(het, 'chinh', 'Tiếp tục'); [523, 659, 784].forEach((f, i) => C.not(thang ? f : f * .6, .07, .3, thang ? f : f * .5, i * .12)); await new Promise(r => { b.onclick = r; t.chon = () => r(); });
  san.hidden = true; san.textContent = ''; await raSan(o.x, o.z); $('#san').classList.remove('danh'); api.dang = null; C.not(520, .05, .08, 760); return thang;
}
async function guc(o) { if (o.tan) { await o.tan(); return; } o.giat = 1.5; C.xi(300, .4, .3); await cho(600); }
async function dien(t, me, dich, sA, sB, dA, dB, rA, rB, so, ve, cx, cz) {
  const nha = (o, h) => di(o, cx + h * 1.15, cz, 3.2, -h * PI / 2);
  const ra = async (a, b, h, mat, r, sb) => { // a đánh b; h: a đứng bên nào
    a.lam([-2.4, .3], 260); if (t.nv === 'leon' && a === me) { xich(a, b); await cho(240); } else await di(a, cx - h * .32 + (h < 0 ? -.1 : .1), cz, 9); a.lam([-.3, -.2], 220); const p = nguc(b, V()); chem.position.copy(p).add(V(0, .05, .25)); chem.userData.z = h < 0 ? 1.3 : 3.6; chem.scale.x = h < 0 ? 1 : -1; chemK = 0; C.xi(1500, .3, .12);
    if (sb === 2 && mat === 0) { di(b, b.g.position.x, cz - .75, 7, b.dich); so(b, 'Né', 'ne'); C.xi(2400, .15, .15); } else if (mat > 0) { if (sb === 1) { khien.position.copy(p).add(V(h < 0 ? -.25 : .25, 0, .2)); khienK = 0; C.not(1300, .08, .12, 700); } b.giat = sb === 1 ? .4 : 1.1; so(b, '−' + Math.round(mat), r === 2 ? 'to' : ''); C.xi(r === 2 ? 180 : 260, .5, .14); C.tungBui(b.g.position.x, 0, b.g.position.z, 4, .2); } else if (r === 0) so(b, 'Trượt', 'ne');
    ve(); await cho(330); if (xichTu) xich(); nha(a, h); if (sb === 2) nha(b, -h); await cho(320); };
  const nhanhA = D.effSpd(t.A, t.B, t.st) >= D.effSpd(t.B, t.A, t.st);
  if (sA === 0 && sB === 0) { const l = [() => t.B.hp <= 0 && !nhanhA ? 0 : ra(me, dich, -1, dB, rA, 0), () => ra(dich, me, 1, dA, rB, 0)]; if (!nhanhA) l.reverse(); await l[0](); if (!(t.A.dead || t.B.dead) || dA > 0 && dB > 0) await l[1](); }
  else if (sA === 0) { await ra(me, dich, -1, dB, rA, sB); if (dA > 0) { me.giat = .9; so(me, '−' + Math.round(dA)); C.xi(260, .4, .12); ve(); await cho(350); } }
  else if (sB === 0) { await ra(dich, me, 1, dA, rB, sA); if (dB > 0) { chem.position.copy(nguc(dich, V())).add(V(0, .05, .25)); chemK = 0; dich.giat = .9; so(dich, '−' + Math.round(dB)); C.xi(260, .4, .12); ve(); await cho(350); } }
  else { if (sA === 1) me.lam([-1.5, .5], 500); if (sB === 1) dich.lam([-1.5, .5], 500); if (dA > 0) so(me, '−' + Math.round(dA)); if (dB > 0) so(dich, '−' + Math.round(dB)); ve(); await cho(500); }
}
return Object.assign(api, { danh, nhip, len, di, quayMat, xuong, vai, dom, xich, cho, nguc });
})();
window.DAU = DAU;
