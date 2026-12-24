// Arrest (Sora): còng số 8 bằng thép, răng cóc, ổ khoá, ba mắt xích nối.
import * as T from 'three';
import { matXich } from './xich.js';
import { dungDrone } from './drone.js';
import { V, PI, TAU, kep, pha, doan, em, vao, ra, nay, gop, dat, hop, tron, tam, loTron, oc, cau, vl, THEP, DEN, luoi, Dan, theoHuong } from '../khuon.js';
const R = .42, _m = new T.Matrix4(), _a = V(), _b = V();
// cung phẳng rộng w, từ góc a tới b
const cung = (r, w, a, b, d, v, n = 40) => { const P = []; for (let i = 0; i <= n; i++) { const g = pha(a, b, i / n); P.push([Math.cos(g) * (r + w / 2), Math.sin(g) * (r + w / 2)]); } for (let i = n; i >= 0; i--) { const g = pha(a, b, i / n); P.push([Math.cos(g) * (r - w / 2), Math.sin(g) * (r - w / 2)]); } return tam(P, d, v); };
/** một vòng còng; tâm vòng ở gốc, hộp khoá ở dưới */
function vongCong(th, sam) {
  const g = new T.Group(), P = () => { const x = new T.Group(); g.add(x); return x; }, hopK = P(), coDinh = P(), xoay = P(), chot = P(); const gB = -PI / 2;
  // hộp khoá: hai má dày, có lỗ chìa
  const ma = () => { const N = 14, A = []; for (let i = 0; i <= N; i++) { const a = pha(-.72, -2.42, i / N); A.push([Math.cos(a) * (R - .055), Math.sin(a) * (R - .055)]); } A.push([-.36, -.40], [-.27, -.56], [-.13, -.63], [.13, -.63], [.27, -.56], [.36, -.40]); return tam(A, .034, .010, { lo: [loTron(.0, -.50, .021), [[-.009, -.50], [-.012, -.565], [.012, -.565], [.009, -.50]]] }); };
  luoi(gop(dat(ma(), [0, 0, .062]), dat(ma(), [0, 0, -.062]), ...[[.24, -.45], [-.24, -.45], [.12, -.585], [-.12, -.585]].map(([x, y]) => dat(tron([[0, -.085], [.019, -.083], [.021, -.078], [.021, .078], [.019, .083], [0, .085]], 16), [x, y, 0], [PI / 2, 0, 0]))), th, hopK); luoi(gop(dat(hop(.30, .10, .085, .01), [0, -.55, 0])), sam, hopK);
  luoi(gop(...[1, -1].map(s => dat(cung(R, .082, -.80, 1.36, .030, .010), [0, 0, s * .048]))), th, coDinh);
  // cung xoay có răng cóc, bản lề ở đỉnh phải
  const bl = V(Math.cos(1.28) * R, Math.sin(1.28) * R, 0), rg = []; for (let i = 0; i < 17; i++) { const a = PI + .30 + i * .046, r = R + .044; rg.push(dat(tam([[-.011, -.004], [.011, -.004], [.009, .018]], .040, .002), [Math.cos(a) * r, Math.sin(a) * r, 0], [0, 0, a - PI / 2])); } const cx = gop(cung(R, .078, 1.20, PI + 1.12, .050, .013), ...rg).translate(-bl.x, -bl.y, 0); luoi(cx, th, xoay); xoay.position.copy(bl); luoi(dat(gop(tron([[0, -.085], [.026, -.082], [.030, -.07], [.030, .07], [.026, .082], [0, .085]], 20)), [bl.x, bl.y, 0], [PI / 2, 0, 0]), sam, chot);
  const khoen = luoi(gop(dat(tron([[0, .05], [.03, .045], [.03, -.03], [.045, -.04], [.045, -.06], [0, -.065]], 20), [0, -.655, 0]), dat(new T.TorusGeometry(.045, .014, 10, 24), [0, -.735, 0])), th, hopK);
  return { g, hopK, coDinh, xoay, chot, mo(o) { xoay.rotation.z = -o * 1.25; } };
}
export default {
  id: 'arrest', ten: 'Arrest', vat: 'Còng số 8', chu: 'Sora', mau: '#5cc6c2', nen: '#0d6c6b', sang: false, bac: '',
  mo: 'Ném ra. Trúng thì khoá chặt tay chân hoặc khoá luôn vũ khí Manifest của đối thủ. Trượt thì tự bay về tay Sora.',
  han: 'Không khoá được năng lực hệ Inner. Còng là một cái khoá, nên Unlock của Clevia mở được.',
  dung(K) {
    const g = new T.Group(), th = vl('#b9c1c9', .3, .92, { van: 'xuoc', sau: .35 }), sam = vl('#3b4148', .4, .9), A = vongCong(th, sam), B = vongCong(th, sam), dayG = new T.Group(); g.add(A.g, B.g, dayG); const X = new Dan(matXich(12, 36), th, 10, dayG), C = V(.0, .735, 0);
    // chỗ treo: A trên, B dưới lộn ngược, nối ba mắt xích
    const xep = (pa, qa, pb, qb, k = 0, c = .125) => { A.g.position.copy(pa); A.g.rotation.set(0, 0, qa); B.g.position.copy(pb); B.g.rotation.set(0, 0, qb); X.bat(); const a = V(Math.sin(qa) * .735, -Math.cos(qa) * .735, 0).add(pa), b = V(Math.sin(qb) * .735, -Math.cos(qb) * .735, 0).add(pb), d = V().subVectors(b, a); const n = 3; for (let i = 0; i < n; i++) { _b.copy(a).addScaledVector(d, (i + .5) / n); _b.z += k * (i - 1) * .3; theoHuong(_m, _b, d, (i & 1) * PI / 2, c, Math.max(c, d.length() / n / .92 * 1.0)); X.them(_m); } X.xong(); };
    const drone = dungDrone(); drone.g.scale.setScalar(.95); K.the.add(drone.g); drone.g.visible = false; const cocM = luoi(gop(tron([[0, 0], [.35, 0], [.35, .05], [.09, .08], [.075, .12], [.075, 2.5], [0, 2.52]], 32)), vl('#565b63', .5, .8, { van: 'xuoc', sau: .5 }), K.the);
    const don = () => { drone.g.visible = false; cocM.visible = false; g.position.set(0, 0, 0); g.rotation.set(0, 0, 0); g.scale.setScalar(1); };
    const P1 = V(-.42, 2.02, 0), P2 = V(.36, .62, .0), Q1 = .42, Q2 = PI + .34;
    const phan = [
      { ten: 'Hộp khoá', mo: 'Hai má thép kẹp bộ khoá, có lỗ chìa. Bên trong là cóc hãm: vào được, không ra được.', g: A.hopK, xa: [0, -.18, .42], neo: [0, -.5, .08] },
      { ten: 'Cung cố định', mo: 'Hai dải thép song song, chừa khe ở giữa cho cung xoay chạy qua.', g: A.coDinh, xa: [.42, .05, 0], neo: [.41, .05, .06] },
      { ten: 'Cung xoay', mo: 'Vòng qua cổ tay rồi cắm vào hộp khoá. Mặt ngoài có răng cóc, càng giằng càng siết.', g: A.xoay, xa: [-.42, .12, 0], neo: [-.52, -.3, .03] },
      { ten: 'Bản lề', mo: 'Chốt tán xuyên cả hai dải. Cung xoay trọn vòng quanh đây khi ném.', g: A.chot, xa: [.1, .36, 0], neo: [.12, .42, .08] },
      { ten: 'Dây nối', mo: 'Ba mắt xích ngắn: giữ hai vòng đi cùng nhau mà vẫn xoay tự do.', g: dayG, xa: [0, 0, 0], neo: [.02, 1.3, .05] },
      { ten: 'Vòng thứ hai', mo: 'Giống hệt vòng đầu. Một vòng khoá người, vòng kia khoá vào chỗ khác.', g: B.g, xa: [0, 0, 0], neo: [.36, .62, .05] }];
    // khối thời gian ném: xoay tít
    const bay = (p, q, s) => { g.position.copy(p); g.scale.setScalar(s); g.rotation.set(1.15, 0, 0); g.rotateZ(q); xep(V(-.0, .92, 0), 0, V(0, -.92, 0), PI, 0); };
    const ngam = (doi, sB) => { };
    return {
      g, phan, chinh: { ten: 'Khoá', a: 'Mở', b: 'Khoá', v: 1 }, nhin: { p: [1.5, 1.6, 5.4], t: [-.02, 1.32, 0] }, nhinCat: { p: [1.8, 1.7, 6.2], t: [-.05, 1.35, 0] },
      nghi(t, k, v) { don(); const s = Math.sin(t * 1.1) * .03 * (1 - k); A.mo((1 - v) * .75); B.mo((1 - v) * .75); xep(P1, Q1 + s, V().copy(P2).add(V(s * 1.5, 0, 0)), Q2 - s, k); g.position.y = .02; g.rotation.y = Math.sin(t * .5) * .22 * (1 - k); },
      chieu: [
        { ten: 'Ném khoá', mo: 'Một vòng bập vào mục tiêu, vòng kia bập vào cột thép. Hết đường chạy.', T: 3.8, dung: [[.95, .06]], rung: [[.95, .6], [1.2, .5]], am: [[.4, 'vut_kiem', .7], [.6, 'xich_re', .5], [.95, 'khoa', 1], [.95, 'thep', .8], [1.2, 'khoa', 1], [1.2, 'thep', .9], [1.7, 'xich_siet', .8], [2.2, 'xich_va', .6]], cam: { p: [-1.2, 2.3, 7.2], t: [.3, 1.05, 0] },
          f(t) { don(); cocM.visible = true; cocM.position.set(1.9, 0, 0); const n = K.nom; const gi = t > 1.5 ? Math.sin((t - 1.5) * 9) * .05 * Math.exp(-(t - 1.5) * .8) - .07 * em(doan(t, 1.45, 1.7)) : 0; n.position.set(.55 + gi, 0, 0); n.rotation.z = -gi * 1.2; const s = .62; if (t < .95) { const k = doan(t, .3, .95); A.mo(.8); B.mo(.8); bay(V(pha(-2.6, .75, k), 1.0 + .5 * Math.sin(k * PI), .15), t * 22, s); } else { g.scale.setScalar(s); g.rotation.set(PI / 2, 0, 0); g.position.set(0, .58, 0); A.mo(.8 * (1 - doan(t, .95, 1.0))); B.mo(.8 * (1 - doan(t, 1.15, 1.2))); const e = em(doan(t, .98, 1.18)); xep(V((.55 + gi) / s, 0, 0), PI / 2, V(pha(1.3, 1.9, e) / s, pha(.9, 0, e), 0), -PI / 2); } K.fx.tia(t - .95, [.42, .6, .2], [-.3, .5, 1], { n: 50, v: 5 }); K.fx.tia(t - 1.2, [1.85, .6, .2], [.3, .5, 1], { n: 60, v: 6 }); K.fx.vong(t - 1.2, [1.9, .58, 0], { r: .8, song: .3 }); } },
        { ten: 'Trượt thì về', mo: 'Mục tiêu né được, còng vòng lại, tự gập và về tay chủ.', T: 3.2, rung: [], am: [[.3, 'vut_kiem', .8], [.75, 'lao_toi', .5], [1.3, 'xich_re', .5], [1.7, 'vut_kiem', .6], [2.35, 'khoa', .9]], cam: { p: [-1.0, 3.2, 8.0], t: [.2, 1.1, 0] },
          f(t) { don(); const n = K.nom, k = em(doan(t, .62, .85)); n.position.set(1.1, 0, -1.0 * k); n.rotation.z = .2 * Math.sin(k * PI); const u = em(doan(t, .25, 2.35)) * .5 + doan(t, .25, 2.35) * .5, a = u * TAU, x = -.4 - 1.9 * Math.cos(a) + 0, z = 1.5 * Math.sin(a) * (u < .5 ? .3 : 1) , o = .8 * (1 - doan(t, 2.1, 2.35)); A.mo(o); B.mo(o); const h = 1.25 + .35 * Math.sin(u * PI); if (t < 2.35) bay(V(x + .35 * Math.sin(a * .5) * 3, h, -z * -1), t * 20 * (1 - .0), .62); else { const w = 20 * 2.35, e = ra(doan(t, 2.35, 2.9)); bay(V(-2.3, 1.25, 0), pha(w, Math.round(w / TAU) * TAU, e), .62); g.rotation.x = pha(1.15, 0, e); } } },
        { ten: 'Khoá vũ khí', mo: 'Khoá luôn vũ khí Manifest. Drone của Sylvie bị còng là rớt.', T: 4.0, dung: [[.95, .07]], rung: [[.95, .7], [1.62, .9]], am: [[0, 'canhquat', .4], [.45, 'vut_kiem', .8], [.95, 'khoa', 1], [.95, 'chem', .7], [1.0, 'tat_dien', .7], [1.62, 'ton', 1], [1.62, 'nen_to', .7], [2.0, 'ton_nhe', .7]], cam: { p: [-1.0, 2.3, 7.8], t: [.35, 1.35, 0] },
          f(t) { don(); const D = drone; D.g.visible = true; const u = Math.max(0, t - .95), h = Math.min(u, .67), y = Math.max(.42, 2.25 - .5 * 8.2 * h * h + (u > .67 ? .10 * Math.abs(Math.sin(kep((u - .67) / .3) * PI)) : 0)), x = 1.1; D.g.position.set(x, t < .95 ? 2.25 + .05 * Math.sin(t * 5) : y, 0); D.g.rotation.set(0, -.5, 0); D.g.rotation.z = -.42 * em(kep(u / .5)) + (u > .67 ? .22 * em(kep((u - .67) / .2)) : 0); D.g.rotation.x = .3 * em(kep(u / .5)) * (u > .67 ? .4 : 1); D.dang(t < .95 ? t : .95 + .12 * ra(kep(u / 1.4)), { quay: 1, day: .12 }); const s = .62; if (t < .95) { const k = doan(t, .4, .95); A.mo(.8); B.mo(.8); bay(V(pha(-2.6, .62, k), pha(1.2, 2.3, k) + .2 * Math.sin(k * PI), .45), t * 22, s); } else { D.g.updateMatrixWorld(true); const p = D.g.localToWorld(V(-.62, .05, .42)), q = D.g.localToWorld(V(.62, .05, .42)); A.mo(.8 * (1 - doan(t, .95, 1.0))); B.mo(.8 * (1 - doan(t, 1.0, 1.06))); g.position.copy(p).add(q).multiplyScalar(.5); g.quaternion.copy(D.g.quaternion); g.scale.setScalar(s * .72); const w = p.distanceTo(q) / 2 / (s * .72); xep(V(-w, 0, 0), PI / 2, V(w, 0, 0), -PI / 2, 0, .125); } K.fx.tia(t - .95, [.7, 2.3, .4], [-.4, .4, 1], { n: 70, v: 6 }); K.fx.vong(t - .95, [1.1, 2.3, .3], { huong: [0, 0, 1], r: 1.0, song: .3 }); K.fx.bui(t - 1.62, [1.1, .1, 0], { n: 16, r: .45, v: 1.9 }); K.fx.tia(t - 1.62, [1.2, .1, .3], [0, 1, .3], { n: 40, v: 4.5 }); } }],
    };
  },
};
