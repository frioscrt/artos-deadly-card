// Chain (Leon): xích thép bạc, mắt nhỏ ở cổ tay lớn dần ra đầu.
import * as T from 'three';
import { V, PI, TAU, kep, pha, doan, em, vao, ra, gop, dat, hop, ong, cau, vanh, vl, THEP, luoi, Dan, Duong, theoHuong } from '../khuon.js';
import { khoiBT } from './phu.js';
const _p = V(), _d = V(), _m = new T.Matrix4(), _o = V();
export const BUOC = .92;
/** mắt xích hàn: hai cạnh thẳng, hai đầu tròn, có mối hàn nổi */
export function matXich(a = 12, n = 44) { const L = .3, R = .26, P = []; for (let i = 0; i <= 14; i++) { const g = i / 14 * PI; P.push([R * Math.cos(g), L + R * Math.sin(g), 0]); } for (let i = 0; i <= 14; i++) { const g = PI + i / 14 * PI; P.push([R * Math.cos(g), -L + R * Math.sin(g), 0]); } return gop(ong(P, .1, n, a, 1, true), dat(new T.TorusGeometry(.098, .02, 6, a + 4), [-.26, .02, 0], [PI / 2, 0, 0]), dat(new T.TorusGeometry(.098, .014, 6, a + 4), [-.26, -.03, 0], [PI / 2, 0, 0])); }
/** rải mắt xích: đầu xích ở độ dài S, các mắt nối đuôi về gốc; co(s) là cỡ mắt tại s */
export function rai(D, du, S, co, { hien = .25, lech = 0, dau = 0, xoay = 0 } = {}) { let s = Math.min(S, du.dai), i = dau; while (s > 0 && i < 900) { const c = co(s); du.tai(s, _p, _d); const h = kep(s / hien); if (lech) { theoHuong(_m, _p, _d, (i & 1) * PI / 2 + xoay, 1); _o.set(_m.elements[0], _m.elements[1], _m.elements[2]); _p.addScaledVector(_o, lech * c * (i % 4 < 2 ? 1 : -1)); } theoHuong(_m, _p, _d, (i & 1) * PI / 2 + xoay, c * h); D.them(_m); s -= c * BUOC; i++; } return i; }

export default {
  id: 'chain', ten: 'Chain', vat: 'Xích thép', chu: 'Leon', mau: '#b4c2d0', nen: '#33495e', sang: false, bac: 'SS',
  mo: 'Sợi xích ra từ cổ tay áo, tự tìm đường tới mục tiêu. Leon điều khiển bằng ý nghĩ, không cần vung tay.',
  han: '',
  dung(K) {
    const g = new T.Group(), th = THEP(), nho = new T.Group(), than = new T.Group(), dau = new T.Group(); g.add(nho, than, dau);
    const G = matXich(), a = new Dan(G, th, 160, nho), b = new Dan(G, th, 420, than), c = new Dan(G, th, 4, dau);
    const khoi = khoiBT(K);
    const quan = t => { const P = []; for (let i = 0; i <= 60; i++) { const u = i / 60, r = .36 - .02 * Math.cos(u * 20), q = u * TAU * 3.15 + 1.2; P.push(V(-1.25 + Math.cos(q) * r * .8 + (u - .5) * .22, 1.98 + Math.sin(q) * r + (u - .5) * .1, Math.sin(q + 1.2) * r)); } return P; };
    const chuS = t => { const s = Math.sin(t * .8) * .04, k = Math.cos(t * .6) * .04; return [V(-1.0, 1.7, .1), V(-1.32, 1.42 + s, .32), V(-1.5, 1.08, .3), V(-1.12, .86 + k, .25), V(-.5, 1.02 + s, .1), V(.3, 1.3 + k, -.15), V(1.0, 1.42 + s, 0), V(1.42, 1.1, .4), V(1.2, .74 + k, .85), V(.55, .56 + s, 1.15), V(-.25, .42, 1.4)]; };
    const co0 = s => .066 + .2 * kep(s / 6) ** 1.35;
    const phan = [
      { ten: 'Vòng quấn cổ tay', mo: 'Mắt nhỏ nhất, quấn ba vòng. Đây là chỗ xích bước ra từ hư không.', g: nho, xa: [-.45, .3, 0], neo: [-1.25, 2.3, .2] },
      { ten: 'Thân xích', mo: 'Mắt thẳng cạnh hai đầu tròn, xoay xen kẽ 90 độ nên gập được mọi hướng mà không xoắn.', g: than, xa: [0, 0, 0], neo: [.35, 1.36, -.1] },
      { ten: 'Mối hàn', mo: 'Gờ nổi trên một cạnh của mỗi mắt: chỗ khép vòng, chịu lực kéo lớn nhất.', g: than, xa: [0, 0, 0], neo: [1.36, 1.0, .55] },
      { ten: 'Mắt cuối', mo: 'Đầu xích để trơn, không móc, không lưỡi. Lực nằm ở cú quất và cú siết.', g: dau, xa: [-.35, -.05, .35], neo: [-.25, .5, 1.5] }];
    const don = () => { a.bat(); b.bat(); c.bat(); khoi.visible = false; }, xong = () => { a.xong(); b.xong(); c.xong(); };
    // đường xích quấn quanh một trụ
    const quanTru = (tu, x, z, r, y0, y1, vg, t) => { const P = [tu.clone(), V(pha(tu.x, x, .35), pha(tu.y, y0, .3) + .25 * Math.sin(t * 9), .35 + z), V(x - r - .2, y0 - .06, z + r * .9)], n = vg * 10; for (let i = 0; i <= n; i++) { const q = i / 10 * TAU + PI * .75; P.push(V(x + Math.cos(q) * r, pha(y0, y1, i / n), z + Math.sin(q) * r)); } return new Duong(P, 420); };
    return {
      g, phan, nhin: { p: [.7, 1.85, 5.9], t: [-.05, 1.2, .1] },
      nghi(t, k) { don(); const q = new Duong(quan(t), 160); rai(a, q, q.dai, () => .066, { hien: .01, lech: k * .9 }); const d = new Duong(chuS(t), 320), n = d.dai - co0(d.dai) * BUOC * 1.0; rai(b, d, n, co0, { hien: .01, lech: k * 1.0, dau: 1 }); rai(c, new Duong([d.tai(d.dai - .02, V()), d.tai(d.dai - .3, V())], 4), .01, () => co0(d.dai), { hien: .001 }); d.tai(d.dai, _p, _d); c.bat(); theoHuong(_m, _p, _d, 0, co0(d.dai)); c.them(_m); xong(); },
      chieu: [
        { ten: 'Xích Trói', mo: 'Xích lao tới, quấn quanh mục tiêu rồi siết. Siết hết lực thì bê tông cũng nát.', T: 4.6, dung: [[1.72, .09]], rung: [[.62, .25], [1.72, 1]], am: [[.25, 'xich_re', .9], [.62, 'xich_va', .9], [1.05, 'xich_siet', 1], [1.72, 'nen_to', 1], [1.72, 'xich_va', .8], [2.2, 'da_lon', .8]], cam: { p: [-.9, 1.7, 7.6], t: [.25, 1.3, 0] },
          f(t) { don(); const x = 1.35, si = em(doan(t, 1.35, 1.72)), r = pha(.68, .5, si) - .1 * em(doan(t, 1.72, 1.8)), o = V(-2.3, 2.0, .2), d = quanTru(o, x, 0, r, .75, 2.1, 5, t < 1.3 ? t : 1.3); const S = d.dai * (t < .62 ? .2 * vao(doan(t, .2, .62)) + .02 : pha(.22, 1, ra(doan(t, .62, 1.25)))) * (1 - vao(doan(t, 2.6, 3.4))); rai(b, d, S, s => .085 + .075 * kep(s / 3)); xong(); K.cot(0).dat(x); const T0 = t - 1.72; K.cot(0).vo(T0, [0, 1.42, 0], [.05, .1, .3], 3.3, .95); if (T0 > 0) { K.fx.bui(T0, [x, 1.4, 0], { n: 16, r: .6, v: 1.3 }); K.fx.vun(T0, [x, 1.4, 0], [0, .4, .2], { n: 80, v: 4.5, toa: 1.6 }); K.fx.tia(T0, [x, 1.4, .4], [0, .3, 1], { n: 70, v: 6, toa: 1.4 }); K.fx.vong(T0, [x, 1.4, 0], { r: 1.7, song: .4 }); K.fx.bui(T0 - .5, [x, .1, 0], { n: 18, r: .55, v: 2.2, song: 2.2 }); } K.fx.tia(t - .66, [x - .45, .9, .4], [-1, .5, .6], { n: 30 }); } },
        { ten: 'Tách nhánh', mo: 'Một sợi chẻ thành ba giữa đường bay. Leon dùng cách này để kéo cả drone lẫn người của Sylvie xuống.', T: 4.4, dung: [[.95, .06]], rung: [[.95, .8], [1.05, .5], [1.15, .5]], am: [[.2, 'xich_re', .9], [.55, 'xich_re', .8], [.95, 'xich_va', 1], [.95, 'nen_to', .8], [1.08, 'xich_va', .8], [1.9, 'da_lon', .9]], cam: { p: [-3.6, 3.1, 7.4], t: [.5, 1.2, 0] },
          f(t) { don(); const o = V(-2.7, 1.8, 0), M = V(-.9, 1.55, 0), C = [[1.5, -1.45], [2.0, 0], [1.5, 1.45]], re = 1 - vao(doan(t, 2.2, 3.0)); rai(b, new Duong([o, V(-1.9, 1.95 + .1 * Math.sin(t * 8), .1), M], 60), 1.9 * ra(doan(t, .15, .55)) * (t > 2.9 ? 0 : 1), () => .15, { dau: 0 }); C.forEach(([x, z], i) => { const h = .95 + i * .1, y = [1.7, 1.2, 1.9][i], d = new Duong([M, V(-.1, 1.6 + (i - 1) * .3, z * .4), V(x - .9, y + .35, z * .95), V(x - .36, y, z), V(x + .1, y - .1, z + .46), V(x + .47, y - .16, z), V(x, y - .22, z - .47), V(x - .5, y - .28, z)], 180); if (t > .5) rai(b, d, d.dai * (t < h ? .55 * vao(doan(t, .5, h)) : pha(.55, 1, ra(doan(t, h, h + .2)))) * re, s => .13); const c = K.cot(i).dat(x, z), u = t - h; c.vo(u, [-.36, y, 0], [1, .1, 0], 5.2, .62); K.fx.trung(u, [x - .36, y, z], [1, .05, 0], .7); K.fx.bui(u - .6, [x, .1, z], { n: 9, r: .5, v: 1.8, h: i }); }); xong(); } },
        { ten: 'Xích Nối', mo: 'Kéo đồng đội ra khỏi đòn, Leon đỡ thay. Chỉ mở được với người anh thật sự tin.', T: 3.9, dung: [[1.42, .08]], rung: [[1.42, 1]], am: [[.25, 'xich_re', .8], [.72, 'xich_siet', .9], [.9, 'lao_toi', .5], [1.42, 'nen_to', 1], [1.46, 'da_lon', 1]], cam: { p: [.2, 2.0, 8.2], t: [-.1, 1.15, 0] },
          f(t) { don(); const n = K.nom, k = em(doan(t, .85, 1.25)), x = pha(1.3, -1.25, k), y = .5 * Math.sin(k * PI); n.visible = true; n.position.set(x, y, 0); n.rotation.z = .55 * Math.sin(k * PI); const o = V(-2.6, 1.9, 0), P = [o, V(pha(-2.6, x, .5), 1.55 + y + .25 * Math.sin(t * 7) * (1 - k), .25), V(x - .3, .62 + y, .15)]; for (let i = 0; i <= 26; i++) { const q = PI + i / 10 * TAU; P.push(V(x + Math.cos(q) * .23, .52 + y + i * .008, Math.sin(q) * .23)); } const d = new Duong(P, 260); rai(b, d, d.dai * (t < .55 ? .55 * vao(doan(t, .15, .55)) : pha(.55, 1, ra(doan(t, .55, .8)))) * (1 - vao(doan(t, 2.5, 3.2))), s => .085); xong(); khoi.visible = true; const u = t - 1.42; khoi.position.set(1.3, t < 1.42 ? .4 + 5 * (1 - vao(doan(t, .75, 1.42))) : .4 - .06 * ra(kep(u * 12)), 0); khoi.rotation.set(.05, .3, t < 1.42 ? .12 : .04); if (u > 0) { K.fx.bui(u, [1.3, .1, 0], { n: 26, r: .7, v: 2.4, song: 2.2 }); K.fx.vun(u, [1.3, .15, 0], [0, 1, 0], { n: 90, v: 4.4, toa: 1.3 }); K.fx.vong(u, [1.3, .08, 0], { r: 2.4 }); } } }],
    };
  },
};
