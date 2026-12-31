// Luật mê cung hầm mỏ, không dính hình. Dùng chung cho game (window.HAM) và máy thử (node).
(function (g) {
  const HUONG = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  // c, r: số ô phòng; bay: bẫy ngầm; ho: hố; cua: cửa khoá; quy: số quỷ
  const TANG = [{ c: 5, r: 6, bay: 6, ho: 1, cua: 1, quy: 1 }, { c: 6, r: 8, bay: 11, ho: 2, cua: 2, quy: 1 }, { c: 7, r: 10, bay: 17, ho: 3, cua: 2, quy: 2 }];
  const ngau = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  // o: 1 tường, 0 đường, 2 hố, 3 cửa khoá. bay: tập ô có bẫy
  function kc(m, tu, qua) { const d = new Int16Array(m.w * m.h).fill(-1), q = [tu]; d[tu] = 0; for (let i = 0; i < q.length; i++) { const a = q[i], x = a % m.w, y = a / m.w | 0; for (const [u, v] of HUONG) { const X = x + u, Y = y + v, b = Y * m.w + X; if (X < 0 || Y < 0 || X >= m.w || Y >= m.h || d[b] >= 0 || !qua(b)) continue; d[b] = d[a] + 1; q.push(b); } } return d; }
  const sach = m => b => m.o[b] === 0 && !m.bay.has(b), di = m => b => m.o[b] === 0;
  function duong(m, tu, toi, qua) { const d = kc(m, toi, qua); if (d[tu] < 0) return null; const p = [tu]; let a = tu; while (a !== toi) { a = HUONG.map(([u, v]) => a + u + v * m.w).find(b => d[b] === d[a] - 1); p.push(a); } return p; }
  function sinh(tang, seed) {
    const T = TANG[tang], R = ngau(seed * 7919 + tang * 101 + 5), w = T.c * 2 + 1, h = T.r * 2 + 1, m = { tang, seed, w, h, o: new Uint8Array(w * h).fill(1), bay: new Set() }, xao = a => { for (let i = a.length - 1; i > 0; i--) { const j = R() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; }, id = (x, y) => y * w + x;
    const ng = [[1 + 2 * (R() * T.c | 0), h - 2]]; m.o[id(...ng[0])] = 0; m.vao = id(...ng[0]);
    while (ng.length) { const [x, y] = ng[ng.length - 1], k = xao(HUONG.slice()).find(([u, v]) => { const X = x + 2 * u, Y = y + 2 * v; return X > 0 && Y > 0 && X < w && Y < h && m.o[id(X, Y)] === 1; }); if (!k) { ng.pop(); continue; } m.o[id(x + k[0], y + k[1])] = 0; m.o[id(x + 2 * k[0], y + 2 * k[1])] = 0; ng.push([x + 2 * k[0], y + 2 * k[1]]); }
    // lối ra: ô hàng trên cùng xa nhất
    const d = kc(m, m.vao, di(m)); let xa = -1; for (let x = 1; x < w; x += 2) if (d[id(x, 1)] > xa) { xa = d[id(x, 1)]; m.ra = id(x, 1); }
    // phá bớt ngõ cụt cho có nhiều đường vòng
    for (let y = 1; y < h; y += 2) for (let x = 1; x < w; x += 2) { const a = id(x, y); if (a === m.ra || a === m.vao) continue; if (HUONG.filter(([u, v]) => m.o[a + u + v * w] === 0).length === 1 && R() < .85) { const k = xao(HUONG.slice()).find(([u, v]) => { const X = x + u, Y = y + v; return X > 0 && Y > 0 && X < w - 1 && Y < h - 1 && m.o[id(X, Y)] === 1; }); if (k) m.o[id(x + k[0], y + k[1])] = 0; } }
    const gan = kc(m, m.vao, di(m)), hop = a => a !== m.vao && a !== m.ra && gan[a] > 2, xaRa = b => { const e = kc(m, m.ra, sach(m)); return e[b]; };
    // hố và bẫy đặt lên đúng đường ngắn nhất, miễn là vẫn còn một đường sạch
    const dat = (n, len, go, loc) => { for (let i = 0, thu = 0; i < n && thu < 200; thu++) { const p = duong(m, m.vao, m.ra, sach(m)).filter(a => hop(a) && loc(a)); const a = R() < .8 && p.length ? p[R() * p.length | 0] : xao([...m.o.keys()].filter(b => m.o[b] === 0 && !m.bay.has(b) && hop(b) && loc(b)))[0]; if (a === undefined) break; len(a); const v = kc(m, m.vao, di(m)); /* hố không được cắt rời chỗ nào, kẻo nhảy qua rồi kẹt */ if (kc(m, m.vao, sach(m))[m.ra] < 0 || m.o.some((k, b) => k === 0 && v[b] < 0)) go(a); else i++; } };
    const thang = a => (m.o[a - 1] === 0 && m.o[a + 1] === 0 && m.o[a - w] && m.o[a + w]) || (m.o[a - w] === 0 && m.o[a + w] === 0 && m.o[a - 1] && m.o[a + 1]);
    dat(T.ho, a => m.o[a] = 2, a => m.o[a] = 0, thang);
    dat(T.bay, a => m.bay.add(a), a => m.bay.delete(a), a => !HUONG.some(([u, v]) => m.bay.has(a + u + v * w) || m.o[a + u + v * w] === 2));
    // cửa khoá: bức tường mà mở ra thì đường sạch ngắn đi nhiều nhất
    for (let i = 0; i < T.cua; i++) { const A = kc(m, m.vao, sach(m)), B = kc(m, m.ra, sach(m)), nay = A[m.ra], ds = []; for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const a = id(x, y); if (m.o[a] !== 1 || (x + y) % 2 === 0) continue; const [p, q] = x % 2 ? [a - w, a + w] : [a - 1, a + 1]; if (m.o[p] || m.o[q] || A[p] < 0 || A[q] < 0 || B[p] < 0 || B[q] < 0) continue; const loi = nay - Math.min(A[p] + B[q], A[q] + B[p]) - 2; if (loi >= 4) ds.push([loi, a]); } if (!ds.length) break; ds.sort((x, y) => y[0] - x[0]); m.o[ds[Math.min(ds.length - 1, R() * 3 | 0)][1]] = 3; }
    const xq = kc(m, m.vao, di(m)), cho = xao([...m.o.keys()].filter(a => m.o[a] === 0 && xq[a] >= Math.min(14, xa * .5) && a !== m.ra)); m.quy = cho.slice(0, T.quy).map(a => ({ a, tr: a, san: 0, troi: 0 }));
    m.sachDai = duong(m, m.vao, m.ra, sach(m)).length - 1; return m;
  }
  // một ván: s.a chỗ đứng, s.den số vạch đèn
  function moi(tang, seed, den) { const m = sinh(tang, seed); return { m, a: m.vao, den: den || 3, buoc: 0, soi: 0, xich: tang + 1, chia: 1, lo: new Set(), R: ngau(seed + 77), xong: false, thua: false }; }
  const nhin = (s, a, b) => { const { w, o } = s.m, x = a % w, y = a / w | 0, X = b % w, Y = b / w | 0; if (x !== X && y !== Y) return 99; const n = Math.abs(x - X) + Math.abs(y - Y), u = Math.sign(X - x) + Math.sign(Y - y) * w; for (let i = 1; i < n; i++) if (o[a + u * i] === 1 || o[a + u * i] === 3) return 99; return n; };
  const NGHE = { soi: 4, bay: 9 }; // quỷ nghe được tiếng động trong chừng này bước
  // quỷ đi một nhịp. on: có tiếng động ở chỗ đang đứng
  function quyDi(s, on) {
    const { m } = s, ev = [], tai = on && kc(m, s.a, di(m));
    for (const q of m.quy) {
      if (on && tai[q.a] >= 0 && tai[q.a] <= NGHE[on]) q.san = 5; if (q.troi > 0) { q.troi--; continue; }
      if (nhin(s, q.a, s.a) <= 4) q.san = Math.max(q.san, 3);
      const cu = q.a; if (q.san > 0) { q.san--; const d = kc(m, s.a, di(m)); const k = HUONG.map(([u, v]) => q.a + u + v * m.w).filter(b => m.o[b] === 0 && d[b] >= 0 && d[b] < d[q.a] && !m.quy.some(z => z !== q && z.a === b)); if (k.length) q.a = k[0]; }
      else if (s.buoc % 2) { let k = HUONG.map(([u, v]) => q.a + u + v * m.w).filter(b => m.o[b] === 0 && b !== m.ra && !m.quy.some(z => z !== q && z.a === b)); if (k.length > 1) k = k.filter(b => b !== q.tr); if (k.length) q.a = k[s.R() * k.length | 0]; }
      if (cu !== q.a) q.tr = cu; if (q.a === s.a) ev.push(q);
    }
    for (const q of ev) { q.a = q.tr = xaNhat(s); q.san = 0; matDen(s); } return ev.length;
  }
  const xaNhat = s => { const d = kc(s.m, s.a, di(s.m)); let b = s.m.vao, x = -1; d.forEach((k, i) => { if (k > x && i !== s.m.ra && !s.m.quy.some(q => q.a === i)) { x = k; b = i; } }); return b; };
  const matDen = s => { s.den--; if (s.den <= 0) s.thua = true; };
  // mọi hành động trả về danh sách việc vừa xảy ra để phần hình diễn lại
  function buoc(s, h) {
    const b = s.a + HUONG[h][0] + HUONG[h][1] * s.m.w, k = s.m.o[b]; if (s.xong || s.thua) return []; if (k) return [k === 2 ? 'ho' : k === 3 ? 'cua' : 'tuong'];
    const gap = s.m.quy.find(q => q.a === b), ev = ['di']; if (gap && !gap.troi) { s.a = b; s.buoc++; gap.a = gap.tr = xaNhat(s); gap.san = 0; matDen(s); return ['di', 'quy']; } // quỷ đang bị trói thì lách qua được
    s.a = b; s.buoc++; if (b === s.m.ra) { s.xong = true; return ['di', 'ra']; }
    let on = false; if (s.m.bay.has(b)) { s.m.bay.delete(b); s.lo.delete(b); matDen(s); on = 'bay'; ev.push('bay'); }
    if (!s.thua && quyDi(s, on)) ev.push('quy'); return ev;
  }
  const TAM = 6;
  function soi(s) { const d = kc(s.m, s.a, b => s.m.o[b] === 0 || s.m.o[b] === 2); let n = 0; for (const b of s.m.bay) if (d[b] >= 0 && d[b] <= TAM && !s.lo.has(b)) { s.lo.add(b); n++; } s.soi++; s.buoc++; const q = quyDi(s, 'soi'); return { n, quy: q }; }
  // Leon: nhảy qua hố ngay cạnh, hoặc trói quỷ trong tầm nhìn thẳng 4 ô
  function dichXich(s) { const r = []; HUONG.forEach(([u, v], h) => { const k = u + v * s.m.w; if (s.m.o[s.a + k] === 2 && s.m.o[s.a + 2 * k] === 0) r.push({ loai: 'ho', a: s.a + k, toi: s.a + 2 * k }); }); for (const q of s.m.quy) if (nhin(s, s.a, q.a) <= 4 && !q.troi) r.push({ loai: 'quy', a: q.a, q }); return r; }
  function xich(s, d) { if (s.xich < 1) return null; s.xich--; s.buoc++; if (d.loai === 'quy') { d.q.troi = 9; d.q.san = 0; } else { s.a = d.toi; if (s.m.bay.has(s.a)) { s.m.bay.delete(s.a); s.lo.delete(s.a); matDen(s); return ['bay']; } } return quyDi(s, false) ? ['quy'] : []; }
  const dichChia = s => s.chia < 1 ? [] : HUONG.map(([u, v]) => s.a + u + v * s.m.w).filter(b => s.m.o[b] === 3);
  function mo(s, a) { s.chia--; s.m.o[a] = 0; s.buoc++; return quyDi(s, false) ? ['quy'] : []; }
  const H = { TANG, HUONG, TAM, NGHE, sinh, moi, kc, duong, sach, di, buoc, soi, xich, dichXich, mo, dichChia, nhin };
  if (typeof module !== 'undefined' && module.exports) module.exports = H; else g.HAM = H;
})(this);
