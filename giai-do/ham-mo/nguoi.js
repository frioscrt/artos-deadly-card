// Ba người chibi đi trong hầm, dựng hết bằng code: khối + nét viền + mảng bóng kiểu anime, mặt vẽ bằng canvas.
// Mặt quay về +z, chân ở y = 0. Màu tự tính theo ngọn đèn (không dùng đèn của cảnh) nên không cháy sáng, không tối mặt.
window.NGUOI3D = (() => {
const T = THREE, PI = Math.PI, R = .2, NGA = -.42; // NGA: ngả ra sau một chút để máy quay từ trên cao thấy cả người, không chỉ thấy tóc
const rad = d => d * PI / 180, v3 = (x, y, z) => new T.Vector3(x, y, z), cung = (az, el, r) => { az = rad(az); el = rad(el); return v3(Math.sin(az) * Math.cos(el) * r, Math.sin(el) * r, Math.cos(az) * Math.cos(el) * r); };
function gop(ds) { // gộp nhiều khối thành một, màu nằm ở đỉnh; phần tử thứ ba = 1 là tóc (có vệt bóng)
  let n = 0; const g = ds.map(([geo, mau, toc]) => { const x = geo.index ? geo.toNonIndexed() : geo; n += x.attributes.position.count; return [x, new T.Color(mau), toc || 0]; }), P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 4); let i = 0;
  for (const [x, c, t] of g) { const k = x.attributes.position.count; P.set(x.attributes.position.array, i * 3); N.set(x.attributes.normal.array, i * 3); const sac = x.attributes.sac; for (let j = 0; j < k; j++) { const f = sac ? sac.getX(j) : 1; C.set([c.r * f, c.g * f, c.b * f, t], (i + j) * 4); } i += k; }
  const o = new T.BufferGeometry(); o.setAttribute('position', new T.BufferAttribute(P, 3)); o.setAttribute('normal', new T.BufferAttribute(N, 3)); o.setAttribute('mau', new T.BufferAttribute(C, 4)); return o;
}
const cau = (r, x, y, z, sx = 1, sy = 1, sz = 1) => new T.SphereGeometry(r, r > .1 ? 20 : 12, r > .1 ? 14 : 8).scale(sx, sy, sz).translate(x, y, z);
const tien = (ds, sz = 1, ho = 0, n = 18) => new T.LatheGeometry(ds.slice().reverse().map(a => new T.Vector2(a[0], a[1])), n, ho, 2 * PI - 2 * ho).scale(1, 1, sz); // tiện tròn; ho = khe hở phía trước
const dai = (ds, r, n = 9) => new T.TubeGeometry(new T.CatmullRomCurve3(ds.map(a => v3(...a))), n, r, 5);
const vanh = (r, t, y, sz = 1) => new T.TorusGeometry(r, t, 6, 18).rotateX(PI / 2).scale(1, 1, sz).translate(0, y, 0);
// một lọn tóc: bụng phình ở giữa, ngọn nhọn, mép tối dần để các lọn tách nhau
function mang(ds, w, t = .02, n = 12) {
  const c = new T.CatmullRomCurve3(ds, false, 'centripetal'), k = 8, P = [], I = [], S = [], ngoai = v3(0, 0, 0), ben = v3(0, 0, 0), q = v3(0, 0, 0);
  for (let i = 0; i <= n; i++) { const u = i / n, p = c.getPoint(u), tt = c.getTangent(u), m = Math.max(.015, u < .45 ? .5 + .5 * Math.sin(u / .45 * PI / 2) : Math.cos((u - .45) / .55 * PI / 2) ** 1.15); ngoai.set(p.x, p.y * .35, p.z).normalize(); ben.crossVectors(tt, ngoai).normalize(); ngoai.crossVectors(ben, tt).normalize(); for (let j = 0; j < k; j++) { const a = j / k * 2 * PI, e = Math.abs(Math.cos(a)); q.copy(p).addScaledVector(ben, Math.cos(a) * w * m).addScaledVector(ngoai, Math.sin(a) * t * (.3 + .7 * m)); P.push(q.x, q.y, q.z); S.push(1.05 - .2 * e ** 3 - .1 * (1 - u) ** 2 + .07 * u); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const a = i * k + j, b = i * k + (j + 1) % k; I.push(a, a + k, b, b, a + k, b + k); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('sac', new T.Float32BufferAttribute(S, 1)); g.setIndex(I); g.computeVertexNormals(); const N = g.attributes.normal, h = 4 * k + 2; q.set(P[h * 3], P[h * 3 + 1], P[h * 3 + 2]).sub(c.getPoint(4 / n)); if (q.dot(v3(N.getX(h), N.getY(h), N.getZ(h))) < 0) { for (let i = 0; i < I.length; i += 3) { const y = I[i]; I[i] = I[i + 1]; I[i + 1] = y; } g.setIndex(I); g.computeVertexNormals(); } { const tt = c.getTangent(1); for (let j = 0; j < k; j++) N2(g).setXYZ(n * k + j, tt.x, tt.y, tt.z); } return g; // pháp tuyến ở ngọn chỉ theo hướng lọn để nét viền chụm lại thành mũi nhọn
}
const N2 = g => g.attributes.normal;
const NO = [1.12, 1.03, 1.03], no = g => g.scale(...NO); // đầu bè ngang nên tóc cũng nở theo
// lọn rẽ từ đường ngôi: [góc gốc, góc ngọn, cao độ ngọn, nửa bề rộng, độ xoè, hất ngọn (độ), cao độ gốc]
const lon = ([a, b, el, w = .05, xoe = 1.16, hat = 0, goc = 66]) => { const g = k => a + (b - a) * k, p = [cung(a, goc, R * 1.0), cung(g(.5), goc - 16, R * 1.13), cung(g(.82), (goc - 16 + el) / 2 + 5, R * 1.215), cung(b - hat * .15, el + 13, R * (xoe + .02)), cung(b + hat, el, R * (xoe + (hat ? .08 : 0)))]; return no(mang(p, w, .023)); };
const xoa = (ds, ...mau) => ds.map((x, i) => [lon(x), mau[i % mau.length], 1]);
const bui = (ds, mau) => ds.map(([a, l, e, d, w = .024]) => [no(mang([cung(a, 68, R * 1.02), cung(a + l * .3, 50, R * 1.15), cung(a + l * .6, e, R * 1.24), cung(a + l * 1.1, e - 13, R * (1.25 + d * .6)), cung(a + l * 1.9, e - 17, R * (1.28 + d * 1.5))], w, .012)), mau, 1]); // lọn lẻ vểnh ra ngoài
const chom = mau => { const g = cau(R * 1.1, 0, .016, -.026, 1, .985, .97), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(x, z), k = 1 + .02 * Math.abs(Math.sin(a * 4.5 + .6)) * Math.max(0, 1 - Math.abs(y - .08) / .16); p.setXYZ(i, x * k, y, z * k * (z > 0 ? 1 - .3 * Math.min(1, Math.max(0, (.165 - y) / .06)) : 1)); } g.computeVertexNormals(); return [no(g), mau, .8]; };

// ---------- đầu và mặt ----------
function dauGeo() { // mặt bánh bao: bè ngang, má phình, cằm tròn
  const g = new T.SphereGeometry(R, 32, 24), p = g.attributes.position, d = v3(0, 0, 0); for (let i = 0; i < p.count; i++) { d.fromBufferAttribute(p, i).normalize(); const k = (Math.abs(d.x) ** 3 + Math.abs(d.y) ** 3 + Math.abs(d.z) ** 3) ** (-1 / 3) * R, u = d.y + .32; p.setXYZ(i, d.x * k * (1.02 + .08 * Math.exp(-u * u * 7)), d.y * k * .95, d.z * k * .93); } g.computeVertexNormals(); return g; }
const RONG = 1.28 * R; // tranh mặt phủ từ -RONG tới RONG
function matGeo() { const g = dauGeo().toNonIndexed(), p = g.attributes.position, N = g.attributes.normal, P = [], Q = [], U = []; for (let i = 0; i < p.count; i += 3) { if (Math.min(p.getZ(i), p.getZ(i + 1), p.getZ(i + 2)) < .02) continue; for (let j = i; j < i + 3; j++) { P.push(p.getX(j) * 1.004, p.getY(j) * 1.004, p.getZ(j) * 1.004 + .0012); Q.push(N.getX(j), N.getY(j), N.getZ(j)); U.push(p.getX(j) / (2 * RONG) + .5, p.getY(j) / (2 * RONG) + .5); } } const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(Q, 3)); o.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); return o; }
function veMat(K) { // tranh mặt 1024x1024 (vẽ theo lưới 512), tâm = giữa đầu
  const c = document.createElement('canvas'); c.width = c.height = 1024; const x = c.getContext('2d'), M = K.mat; x.scale(2, 2);
  // mắt theo tranh chibi Hội Đồng Phạm: tròng to gần vuông bị mí che ngang, trắng chỉ hở phía đuôi, không kẻ mí dưới
  for (const s of [-1, 1]) {
    x.save(); x.translate(256 + s * 109, 300); x.scale(s * 1.02, 1.02); x.lineCap = x.lineJoin = 'round'; // +x là đuôi mắt
    let g = x.createRadialGradient(34, 58, 3, 34, 58, 40); g.addColorStop(0, `rgba(250,128,118,${K.hong || .38})`); g.addColorStop(1, 'rgba(250,128,118,0)'); x.fillStyle = g; x.fillRect(-20, 10, 110, 95);
    x.strokeStyle = `rgba(226,104,96,${K.hong ? .3 : .6})`; x.lineWidth = 2.4; for (const a of [18, 31, 44]) { x.beginPath(); x.moveTo(a + 3, 54); x.lineTo(a - 1, 63); x.stroke(); }
    const [ti, tm, to] = M.lid, duoi = () => { x.moveTo(-54, ti); x.bezierCurveTo(-30, tm - 2, 22, tm - 6, 70, to); }; // mép dưới của mí trên
    const trong = () => { x.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * 2 * PI, c = Math.cos(a), n = Math.sin(a), k = (Math.abs(c) ** 2.5 + Math.abs(n) ** 2.5) ** -.4; x.lineTo(c * k * 38, 1 + n * k * 39); } x.closePath(); };
    x.save(); x.beginPath(); duoi(); x.bezierCurveTo(68, 4, 52, 32, 14, 44); x.lineTo(-24, 42); x.bezierCurveTo(-42, 30, -50, 10, -54, ti); x.clip();
    x.fillStyle = '#fffdfc'; x.fillRect(-70, -60, 160, 120);
    trong(); x.save(); x.clip(); x.fillStyle = M.mau; x.fillRect(-50, -50, 100, 100); g = x.createLinearGradient(0, -40, 0, 12); g.addColorStop(0, M.dam); g.addColorStop(1, M.dam2); x.fillStyle = g; x.beginPath(); x.moveTo(-50, -60); x.lineTo(50, -60); x.lineTo(50, 6); x.quadraticCurveTo(0, -10, -50, 6); x.fill(); x.fillStyle = M.sang; x.beginPath(); x.ellipse(0, 36, 21, 17, 0, 0, 7); x.fill(); x.restore();
    x.fillStyle = '#1c1319'; x.beginPath(); x.ellipse(0, 3, 8.5, 13, 0, 0, 7); x.fill(); trong(); x.lineWidth = 4.5; x.strokeStyle = '#2a1b24'; x.stroke();
    x.save(); x.translate(0, 11); x.beginPath(); duoi(); x.lineTo(80, -90); x.lineTo(-60, -90); x.fillStyle = 'rgba(96,62,92,.3)'; x.fill(); x.restore(); x.restore();
    x.fillStyle = '#fff'; x.beginPath(); x.ellipse(-s * 3, tm + 13, 12, 8.5, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(s > 0 ? -34 : 34, 21, 6, 3, .35 * s, 0, 7); x.fill();
    g = x.createLinearGradient(-50, 0, 92, 0); g.addColorStop(0, '#1d1218'); g.addColorStop(.7, '#1d1218'); g.addColorStop(1, '#5d2a2e'); x.fillStyle = g; // mí trên dày, đuôi nhọn
    x.beginPath(); x.moveTo(-60, ti + 5); x.bezierCurveTo(-46, tm - 10, -8, tm - 19, 34, tm - 17); x.quadraticCurveTo(66, tm - 15, 96, to - 9); x.quadraticCurveTo(80, to + 2, 73, to + 24); x.quadraticCurveTo(68, to + 6, 58, to + 1); x.bezierCurveTo(22, tm - 5, -28, tm - 1, -44, ti - 2); x.quadraticCurveTo(-52, ti, -60, ti + 5); x.fill();
    if (M.miDai) for (const [a, b] of [[20, -13], [50, -9]]) { x.beginPath(); x.moveTo(a, tm + b + 4); x.quadraticCurveTo(a + 12, tm + b - 1, a + 19, tm + b - 15); x.quadraticCurveTo(a + 17, tm + b, a + 14, tm + b + 6); x.fill(); }
    x.strokeStyle = 'rgba(150,62,58,.75)'; x.lineWidth = 2.6; x.beginPath(); x.moveTo(-38, tm - 19); x.quadraticCurveTo(-4, tm - 33, 40, tm - 30); x.stroke();
    x.fillStyle = M.may; x.beginPath(); x.moveTo(-38, tm - 47 + M.cau); x.quadraticCurveTo(4, tm - 72, 56, tm - 64); x.quadraticCurveTo(6, tm - 62, -36, tm - 41 + M.cau); x.closePath(); x.fill(); x.restore();
  }
  x.fillStyle = 'rgba(255,255,255,.9)'; x.beginPath(); x.ellipse(256, 346, 4.5, 3, 0, 0, 7); x.fill(); // chấm sáng chóp mũi
  x.lineCap = x.lineJoin = 'round'; x.strokeStyle = '#8a4440'; x.lineWidth = 4.5; x.translate(0, 10); x.beginPath(); M.mieng(x); x.stroke();
  const t = new T.CanvasTexture(c); t.anisotropy = 8; return t;
}
const TRANG = '#efe9ea';
const KIEU = {
  luke: { cao: 1.12, vien: '#8fb4ff', da: '#fee3d7', ao: '#41466f', ao2: '#30345a', trong: '#2a2830', quan: '#3f3a42', giay: '#a59ca0',
    mat: { mau: '#83a7dd', dam: '#3f4a7c', dam2: '#5a72ad', sang: '#b9d3f8', may: '#3a2622', lid: [-9, -22, -32], cau: 2, mieng: x => { x.moveTo(238, 374); x.quadraticCurveTo(252, 386, 268, 377); x.quadraticCurveTo(274, 374, 277, 368); } },
    toc: () => { const a = '#8d6252', b = '#835848', c = '#744b3e'; return [chom(b), ...xoa([[180, 168, -36, .066, 1.14, -12], [158, 136, -33, .062, 1.17, -14], [-158, -140, -33, .062, 1.17, 14], [134, 114, -28, .058, 1.19, -14], [-134, -116, -28, .058, 1.19, 14], [196, 192, -30, .05, 1.2, 12]], c), ...xoa([[170, 150, -12, .06, 1.24, -12], [-170, -152, -14, .06, 1.24, 12], [120, 104, -10, .056, 1.25, -12], [-120, -106, -12, .056, 1.25, 12], [180, 184, -6, .05, 1.25, 10]], b, a), ...xoa([[62, 80, -12, .05, 1.23, 11], [-54, -80, -14, .05, 1.23, -11], [34, 60, -8, .05, 1.21, 8], [-22, -60, -10, .052, 1.21, -8], [24, 41, 4, .05, 1.2, 7], [-6, -40, 1, .05, 1.2, -7], [18, 21, 7, .046, 1.21, 5], [4, -20, 5, .048, 1.22, -6], [12, 0, -4, .038, 1.24, -5]], a, b), ...bui([[72, 14, 22, .13], [-70, -14, 20, .14], [128, 16, 20, .13], [-126, -16, 18, .14], [160, 14, 22, .1, .02]], a), rau(26, a)]; } },
  leon: { hong: .16, cao: 1.2, vien: '#cfd9f2', da: '#fde2d6', ao: '#403b43', ao2: '#322e36', trong: '#26232a', quan: '#37333a', giay: '#4a454e',
    mat: { mau: '#9a93a6', dam: '#544c60', dam2: '#70677c', sang: '#c3bccb', may: '#3a2f3b', lid: [-6, -10, -14], cau: -7, mieng: x => { x.moveTo(245, 379); x.quadraticCurveTo(256, 370, 267, 379); } },
    toc: () => { const a = '#5d495c', b = '#524052', c = '#443543'; return [chom(b), ...xoa([[180, 166, -40, .062, 1.16, -16], [158, 136, -37, .06, 1.2, -16], [-158, -140, -37, .06, 1.2, 16], [134, 114, -32, .056, 1.22, -16], [-134, -116, -32, .056, 1.22, 16], [196, 194, -36, .05, 1.22, 14]], c), ...xoa([[170, 150, -14, .056, 1.27, -15], [-170, -152, -16, .056, 1.27, 15], [120, 104, -14, .052, 1.27, 15], [-120, -104, -16, .052, 1.27, -15], [180, 184, -8, .05, 1.27, 12]], b, a), ...xoa([[64, 82, -19, .048, 1.29, 14], [-50, -80, -23, .05, 1.29, -14], [38, 65, -9, .042, 1.23, 10], [28, 50, -4, .042, 1.22, 9], [25, 43, 3, .026, 1.25, 7], [-22, -61, -13, .046, 1.22, -8], [22, 35, 10, .038, 1.21, 8], [-8, -45, -3, .044, 1.22, -8], [4, -29, -9, .042, 1.225, -5], [12, -14, 3, .04, 1.235, -7], [16, 1, -10, .034, 1.25, -6], [19, 13, 17, .024, 1.26, -5], [21, 26, 19, .022, 1.24, 6]], a, b), ...bui([[74, 14, 26, .17], [-70, -14, 26, .18], [96, 12, 8, .15], [-96, -12, 8, .16], [128, 16, 22, .16], [-126, -16, 20, .17], [160, 14, 24, .12, .02], [-160, -14, 6, .14, .02], [46, 16, 38, .08, .016], [-40, -16, 40, .09, .016]], a), rau(-30, a), rau(21, a, .8)]; } },
  clevia: { cao: 1.03, vien: '#ff9aa8', da: '#fee5da', ao: '#8c2c40', ao2: '#6e2032', trong: '#2a252c', quan: '#3f3841', giay: '#4a434b',
    mat: { mau: '#7b6a68', dam: '#40363c', dam2: '#564a4e', sang: '#a59089', may: '#30262c', lid: [-14, -29, -32], cau: 4, miDai: 1, mieng: x => { x.moveTo(247, 377); x.quadraticCurveTo(256, 369, 265, 377); } },
    toc: () => { const a = '#4a3e4b', b = '#423743', c = '#392f3b', l = []; for (const t of [-1, 1]) l.push([no(mang([cung(t * 30, 66, R), cung(t * 54, 46, R * 1.15), v3(t * .222, .03, .088), v3(t * .226, -.09, .09), v3(t * .212, -.2, .092), v3(t * .24, -.29, .105)], .034, .018, 14)), a, 1], [no(mang([cung(t * 40, 62, R * 1.04), cung(t * 66, 40, R * 1.2), v3(t * .243, -.02, .05), v3(t * .235, -.14, .05), v3(t * .27, -.215, .07)], .013, .01, 14)), b, 1]); return [chom(b), ...xoa([[180, 160, -44, .074, 1.12], [150, 128, -40, .07, 1.13], [-150, -168, -46, .074, 1.13], [-126, -146, -46, .068, 1.14], [122, 106, -32, .06, 1.15], [-104, -124, -44, .062, 1.15], [94, 92, -20, .05, 1.17], [-84, -100, -38, .056, 1.17]], c, b), ...l, ...xoa([[-14, -57, -12, .042, 1.2, -6], [28, 52, -6, .042, 1.2, 6], [0, -41, 1, .046, 1.2, -6], [20, 34, 8, .046, 1.2, 6], [9, -23, 5, .046, 1.215, -6], [15, -6, -3, .036, 1.235, -5], [17, 12, 10, .032, 1.24, 5]], a, b)]; } }
};
const rau = (z, mau, d = 1) => [no(mang([cung(z * .4, 78, R * 1.04), cung(z * .6, 84, R * (1 + .2 * d)), cung(z * 2, 76, R * (1 + .42 * d)), cung(z * 2.5, 60, R * (1 + .55 * d)), cung(z * 2.7, 47, R * (1 + .5 * d))], .021 * d, .013 * d, 16)), mau, 1]; // cọng tóc dựng trên đỉnh

// ---------- màu ----------
const DEN = { value: v3(0, 1, 0) }, SANG = { value: 1 }; // chỗ ngọn đèn và độ sáng, dùng chung cho cả ba
const VS = 'attribute vec4 mau; varying vec4 vM; varying vec3 vN, vP, vL; varying vec2 vU; uniform float uDay;\nvoid main(){ vM = mau; vU = uv; vL = position; vec4 w = modelMatrix * vec4(position + normal * uDay, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }';
const TO = 'uniform vec3 uDen, uVien; uniform float uSang; varying vec4 vM; varying vec3 vN, vP, vL; varying vec2 vU;\nvec3 to(vec3 c, float da){ vec3 n = normalize(vN), e = normalize(cameraPosition - vP); if (dot(n, e) < 0.) n = -n; vec3 l = normalize(normalize(uDen + vec3(0., .5, .25) - vP) * .55 + vec3(-.25, .6, .62)); float d = dot(n, l), s = smoothstep(.04 - da * .62, .12 - da * .5, d); vec3 k = mix(c * mix(vec3(.6, .53, .7), vec3(.95, .78, .77), da), c, s); k = mix(k, c * vec3(1.1, 1.07, 1.02), smoothstep(.45, .95, d) * .5 * (1. - da)); float r = 1. - max(0., dot(n, e)); k += uVien * smoothstep(.66, .78, r) * (.07 + .16 * (1. - s)) * (1. - da); return k * uSang; }\n';
const chung = vien => ({ uDen: DEN, uSang: SANG, uVien: { value: new T.Color(vien) }, uDay: { value: 0 } });
function vatLieu(K) {
  const than = new T.ShaderMaterial({ side: T.DoubleSide, uniforms: chung(K.vien), vertexShader: VS, fragmentShader: TO + 'void main(){ vec3 c = vM.rgb; if (vM.a > .5) { vec3 q = normalize(vL); float a = atan(q.x, q.z), o = abs(fract(a * 2.55 + .2) - .5), h = (q.y - .55 - .05 * sin(a * 5.)) / (.05 + .025 * sin(a * 7.)); c = mix(c, c * 1.32 + vec3(.1, .075, .075), (1. - smoothstep(.8, 1., h * h + o * o * 13.)) * step(length(vL), .3) * step(-.35, sin(a * 3. + .9)) * .65); if (vM.a < .9) { float w = abs(fract(a * 1.6 + .08 * sin(q.y * 9.)) - .5); c *= 1. - .3 * (1. - smoothstep(.015, .05, w)) * (1. - smoothstep(.8, .97, q.y)); } } float da = step(.1, vM.a) * step(vM.a, .5); gl_FragColor = vec4(to(c, da), 1.); }' });
  const u = chung(K.vien); u.uDay = { value: .006 }; const vien = new T.ShaderMaterial({ side: T.BackSide, uniforms: u, vertexShader: VS, fragmentShader: 'uniform float uSang; varying vec4 vM; void main(){ gl_FragColor = vec4((vM.rgb * vec3(.2, .14, .17) + vec3(.045, .02, .035)) * uSang, 1.); }' });
  const m = chung(K.vien); m.map = { value: veMat(K) }; const mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: m, vertexShader: VS, fragmentShader: 'uniform sampler2D map;\n' + TO + 'void main(){ vec4 t = texture2D(map, vU); if (t.a < .02) discard; gl_FragColor = vec4(mix(to(t.rgb, 1.), t.rgb * uSang, .6), t.a); }' });
  return { than, vien, mat };
}

// ---------- dựng người ----------
function tao(ten) {
  const K = KIEU[ten], m = vatLieu(K), g = new T.Group(), xoay = new T.Group(), than = new T.Group(), b = {}, nu = ten === 'clevia'; g.add(xoay); xoay.add(than); g.rotation.x = NGA; than.scale.setScalar(K.cao);
  const them = (k, ds, x, y, z, cha = than) => { const geo = gop(ds), o = new T.Mesh(geo, m.than); o.position.set(x, y, z); o.castShadow = true; o.add(new T.Mesh(geo, m.vien)); cha.add(o); return b[k] = o; };
  // quần ống rộng, giày thể thao đế trắng
  for (const [k, x] of [['chanT', .055], ['chanP', -.055]]) them(k, [[tien([[0, .035], [.052, .025], [.06, -.05], [.063, -.13], [.066, -.19], [.058, -.208], [0, -.2]]), K.quan], [cau(.05, 0, -.215, .026, 1, .66, 1.42), K.giay], [cau(.03, 0, -.222, .078, 1.25, .7, .8), TRANG], [cau(.053, 0, -.24, .027, 1.04, .3, 1.46), TRANG], ...[.03, .048].map(z => [dai([[-.022, -.19 - (z - .03) * .5, z], [0, -.183 - (z - .03) * .5, z + .006], [.022, -.19 - (z - .03) * .5, z]], .0045, 4), TRANG])], x, .258, 0);
  const nguc = [[tien([[0, .25], [.045, .245], [.082, .2], [.09, .1], [.096, 0], [0, -.02]], .78), K.trong], [tien([[0, 0], [.1, .01], [.1, -.03], [0, -.05]], .8), K.quan]];
  const ho = ten === 'leon' ? 0 : .4, hem = nu ? -.055 : -.012, rong = nu ? .132 : .122, vai = [[.044, .25], [.078, .234], [.1, .195], [.108, .12], [.116, .045]];
  nguc.push([tien([...vai, [rong + .004, hem + .024], [rong - .008, hem], [rong - .02, hem - .003]], .8, ho), K.ao], [tien([[rong - .004, hem + .026], [rong + .002, hem + .012], [rong - .006, hem - .004]], .8, ho), K.ao2]); // áo khoác, bo gấu
  if (ten !== 'leon') for (const t of [-1, 1]) nguc.push([dai([...vai, [rong, hem]].map(([a, y]) => [Math.sin(ho) * a * t * 1.02, y, Math.cos(ho) * a * .8 + .004]), .0065), nu ? K.ao2 : '#d9d5de'], [cau(.024, t * .088, hem + .055, .07, 1, .85, .35), K.ao2]);
  if (ten === 'luke') { nguc.push([tien([[.05, .235], [.08, .262], [.074, .29]], .88, .6), K.ao2]); // cổ áo, kiếm tre sau lưng
    const q = (geo, c) => nguc.push([geo.rotateZ(.62).translate(.0, .08, -.13), c]); q(new T.CylinderGeometry(.013, .017, .44, 9), '#e6cd96'); q(new T.CylinderGeometry(.019, .019, .15, 9).translate(0, .29, 0), '#f6eedd'); q(new T.CylinderGeometry(.034, .034, .012, 14).translate(0, .215, 0), '#7a5535'); for (const y of [-.12, .06]) q(new T.CylinderGeometry(.018, .018, .02, 9).translate(0, y, 0), '#a2824e'); nguc.push([dai([[-.075, .222, .05], [-.03, .13, .098], [.075, .03, .084]], .008), '#7d6552']); }
  if (ten === 'leon') { nguc.push([new T.TorusGeometry(.074, .03, 8, 18).scale(1.05, .95, 1).rotateX(PI / 2 - .3).translate(0, .242, -.008), K.ao2], [cau(.086, 0, .18, -.095, 1.02, 1.05, .55), K.ao], ...[-1, 1].map(t => [dai([[t * .034, .07, .094], [t * .062, .02, .086]], .005, 4), K.ao2])); for (const t of [-1, 1]) nguc.push([dai([[t * .03, .228, .082], [t * .033, .18, .092], [t * .03, .13, .096]], .005), TRANG], [cau(.008, t * .03, .126, .096), '#c8cede']); }
  if (nu) nguc.push([tien([[.044, .225], [.05, .262], [.044, .282]], .95), K.trong], [cau(.009, .062, .05, .092), '#3b2027'], [cau(.009, .066, -.01, .094), '#3b2027']);
  else nguc.push([tien([[.045, .22], [.038, .3]], .95), K.da, .3]);
  them('nguc', nguc, 0, .275, 0);
  for (const [k, t] of [['tayT', 1], ['tayP', -1]]) { const ds = [[tien([[0, .03], [.028, .022], [.04, -.012], [.043, -.08], [.047, -.135], [.036, -.156], [0, -.15]]), K.ao], [vanh(.034, .01, -.156), K.ao2], [cau(.029, 0, -.182, .004, .95, 1.02, 1), K.da, .3], [cau(.011, -t * .022, -.176, .02, .9, 1.4, .9), K.da, .3]]; if (ten === 'leon' && t < 0) for (let i = 0; i < 5; i++) ds.push([new T.TorusGeometry(.044, .0065, 5, 14).scale(1, .96, 1).rotateX(PI / 2 + (i % 2 ? .34 : -.34)).translate(0, -.085 - i * .016, 0), i % 2 ? '#aab1c4' : '#d9deea']); them(k, ds, t * .1, .195, 0, b.nguc); }
  const ds = [[dauGeo(), K.da, .3], ...K.toc()]; for (const t of [-1, 1]) if (!nu || t > 0) ds.push([cau(.042, t * .236, -.05, .012, .62, 1, .6).rotateY(t * .12), K.da, .3], [cau(.024, t * .243, -.05, .024, .5, .95, .6), '#f3b3a6', .3]);
  if (ten === 'leon') ds.push([vanh(.009, .003, 0).rotateX(PI / 2).translate(.25, -.098, .02), '#c9cfdd'], [new T.BoxGeometry(.011, .044, .007).translate(.25, -.13, .02), '#dfe3ee']); if (nu) ds.push([cau(.03, .185, -.1, -.13, 1, .85, 1), '#ffffff'], [mang([v3(.19, -.095, -.14), v3(.25, -.065, -.15), v3(.28, -.095, -.15)], .02, .01), '#ffffff'], [mang([v3(.19, -.1, -.14), v3(.23, -.15, -.17), v3(.225, -.2, -.18)], .018, .009), '#eee6ee']);
  const dau = them('dau', ds, 0, .45, 0, b.nguc), mt = new T.Mesh(matGeo(), m.mat); dau.add(mt);
  if (nu) { const c = []; for (let i = 0; i < 7; i++) { const a = i / 7 * 2 * PI, x = Math.cos(a) * .024, z = Math.sin(a) * .024; c.push([mang([v3(x * .3, .01, z * .3), v3(.045 + x, -.04, z + .01), v3(.07 + x * 1.7, -.14, z * 1.7 + .03), v3(.045 + x * 1.5, -.25 - i % 3 * .02, z * 1.2 + .05), v3(.075 + x * 2.2, -.33 - i % 3 * .03, z + .06)], .031, .022, 14), ['#4a3e4b', '#423743', '#392f3b'][i % 3], 1]); } them('duoi', c, .19, -.11, -.135, b.dau); }
  if (nu) { // đèn cầm tay
    const d = new T.Group(); d.position.set(0, -.2, .01); const bau = new T.Mesh(new T.CylinderGeometry(.026, .032, .062, 12), new T.MeshBasicMaterial({ color: '#fff0d2', toneMapped: false })); bau.position.y = -.075; const s = '#6d6474', kh = [[vanh(.022, .0045, -.012).rotateX(0), s], [tien([[.004, -.016], [.018, -.026], [.044, -.043], [.04, -.048], [0, -.046]]), s], [tien([[0, -.106], [.044, -.108], [.047, -.12], [0, -.124]]), s]]; for (let i = 0; i < 4; i++) { const a = i * PI / 2 + .78; kh.push([new T.CylinderGeometry(.0035, .0035, .066, 5).translate(Math.cos(a) * .038, -.076, Math.sin(a) * .038), s]); } const geo = gop(kh), khung = new T.Mesh(geo, m.than); khung.add(new T.Mesh(geo, m.vien)); d.add(bau, khung); b.tayP.add(d); b.den = d; }
  const o = { g, b, ten, pha: 0, bien: 0, quay: 0, dich: 0, cu: null, the: null, theK: 0, giat: 0 };
  // gọi mỗi khung hình; trả về true khi còn đang cử động
  o.nhip = (dt, nhay) => {
    const p = g.position; if (!o.cu) o.cu = p.clone(); const dx = p.x - o.cu.x, dz = p.z - o.cu.z, l = Math.hypot(dx, dz); o.cu.copy(p);
    if (l > .001 && l < 1.2) { if (!o.the || !o.the.nhin) o.dich = Math.atan2(dx, dz); o.pha += l * 4.6; }
    const mem = 1 - Math.exp(-dt / 55); o.bien += ((l > .001 ? 1 : 0) - o.bien) * mem; if (o.the && o.the.nhin) o.dich = Math.atan2(o.the.nhin.x - p.x, o.the.nhin.z - p.z);
    const lech = Math.atan2(Math.sin(o.dich - o.quay), Math.cos(o.dich - o.quay)); o.quay += lech * (1 - Math.exp(-dt / 70)); xoay.rotation.y = o.quay;
    if (o.the && performance.now() > o.the.het) o.the = null; const tk = o.the ? 1 : 0; o.theK += (tk - o.theK) * mem; if (o.the) o.theCu = o.the.tay; o.giat *= Math.exp(-dt / 160);
    const s = Math.sin(o.pha), a = o.bien * (nhay ? .35 : 1), k = o.theK, tay = o.theCu || [0, 0];
    b.chanT.rotation.x = -s * .85 * a - (nhay ? .7 : 0); b.chanP.rotation.x = s * .85 * a + (nhay ? .5 : 0); than.position.y = Math.abs(Math.cos(o.pha)) * .035 * a;
    b.nguc.rotation.set(.1 * a - o.giat * .4, s * .1 * a, 0); b.dau.rotation.set(-.07 * a - .1 + o.giat * .3, -s * .08 * a, 0);
    const treoP = ten === 'clevia' ? -1.15 : s * -.7 * a - (nhay ? 2 : 0), treoT = s * .7 * a - (nhay ? 2 : 0);
    if (ten === 'clevia') { b.tayP.rotation.set(treoP + s * .08 * a, 0, -.12); b.tayT.rotation.set(treoT * (1 - k) + tay[0] * k, 0, .14 + tay[1] * k); b.den.rotation.x = 1.15 - s * .2 * a; b.duoi.rotation.set(-.35 * a + s * .1 * a, 0, .06 + s * .1 * a); }
    else { b.tayP.rotation.set(treoP * (1 - k) + tay[0] * k, 0, -.14 - tay[1] * k); b.tayT.rotation.set(treoT, 0, .14); }
    return l > .001 || o.bien > .02 || Math.abs(lech) > .01 || Math.abs(tk - k) > .02 || o.giat > .02;
  };
  o.lam = (tay, ms, nhin) => { o.the = { tay, het: performance.now() + ms, nhin }; };
  return o;
}
return { tao, DEN, SANG };
})();
