

window.CANH = (() => {
const T = THREE, K = KHU, PI = Math.PI;
const mc = (h => () => (h = h * 16807 % 2147483647) / 2147483647)(4242), n3 = (a, b) => a + (b - a) * mc(), chon3 = a => a[Math.floor(mc() * a.length)];

const LA = .22, VAI = .35, NGOI = .42;
const MAI = ['#4e241b', '#57301c', '#1b3d42', '#243a52', '#42253f', '#2d4231', '#4a3a24', '#5a2a2a'], HOA = ['#f2a7b5', '#ffe08a', '#ffffff', '#f08a6a', '#c9a4ee', '#ff7f8f'], XANH = ['#2a2c3a', '#26303a'], NHA = ['#8a7468', '#746a78', '#7d6a60'];

function mui(x, y, z, w, d, h) { // mái dốc hai bên, nóc chạy ngang
  const m = z + d / 2, P = [], N = [], l = Math.hypot(d / 2, h), ny = d / 2 / l, nz = h / l, tg = (a, b, c, n) => { P.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) N.push(...n); };
  const A = [x, y, z + d], B = [x + w, y, z + d], C = [x + w, y + h, m], D = [x, y + h, m], E = [x, y, z], F = [x + w, y, z]; tg(A, B, C, [0, ny, nz]); tg(A, C, D, [0, ny, nz]); tg(F, E, D, [0, ny, -nz]); tg(F, D, C, [0, ny, -nz]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3));
  const P2 = [...E, ...A, ...D, ...B, ...F, ...C], g2 = new T.BufferGeometry(); g2.setAttribute('position', new T.Float32BufferAttribute(P2, 3)); g2.setAttribute('normal', new T.Float32BufferAttribute([-1, 0, 0, -1, 0, 0, -1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0], 3)); return [g, g2];
}
const cum = (x, y, z, r, sy = 1, n = 1) => new T.IcosahedronGeometry(r, n).scale(1, sy, 1).translate(x, y, z);

const kieuMai = tang => mc() < (tang < 4 ? .6 : .3) ? 'ngoi' : 'san';
function bayMai(A, kieu, mau, x, y, z, w, d, zb) {
  const { phu, hop, ong } = A;
  if (kieu === 'ngoi') { const h = n3(1, 1.35), [a, b] = mui(x - .16, y, z - .18, w + .32, d + .36, h); phu(a, mau, zb, NGOI); phu(b, chon3(NHA), zb); phu(hop(x - .18, y + h - .05, z + d / 2 - .07, w + .36, .1, .14), mau, zb); const c = x + w * n3(.16, .34); phu(hop(c, y + .3, z + d * .22, .42, h + .25, .42), '#6a4438', zb); phu(hop(c - .05, y + h + .5, z + d * .22 - .05, .52, .09, .52), '#3a3038', zb);
    if (w > 3.8 && mc() < .7) { const e = x + w * n3(.5, .68), f = z + d * .62; phu(hop(e - .42, y + .1, f, .84, .78, .7), chon3(NHA), zb); phu(hop(e - .27, y + .32, f + .69, .54, .42, .03), '#ffe2ae', zb, 1); phu(hop(e - .3, y + .5, f + .705, .6, .04, .03), '#ece2d4', zb, VAI); phu(hop(e - .02, y + .3, f + .705, .04, .46, .03), '#ece2d4', zb, VAI); const [g, g2] = mui(0, 0, 0, .9, 1.06, .36); phu(g.rotateY(PI / 2).translate(e - .53, y + .86, f + .84), mau, zb); phu(g2.rotateY(PI / 2).translate(e - .53, y + .86, f + .84), chon3(NHA), zb); }
    return; }
  for (const s of [0, 1]) phu(hop(x + s * (w - .1), y, z, .1, .26, d), '#5a4a50', zb); phu(hop(x, y, z + d - .1, w, .26, .1), '#5a4a50', zb); phu(hop(x, y, z, w, .26, .1), '#5a4a50', zb);
  { const a = x + .25, n = Math.floor((w - .6) / .32); phu(hop(a, y, z + d - .55, n * .32, .24, .34), '#6b4630', zb); for (let i = 0; i < n; i++) { phu(cum(a + .16 + i * .32, y + .32, z + d - .38, n3(.13, .2), .9), chon3(XANH), zb, LA); if (mc() < .6) phu(cum(a + .12 + i * .32, y + .46, z + d - .3, .06, 1, 0), chon3(HOA), zb, VAI); } }
  const k = mc(); if (k < .36) { const c = x + w * n3(.45, .7), e = z + d * .42, m = chon3(['#d9604f', '#e7b04a', '#4f9a94', '#e9dccb']); phu(ong(c, y, e, .03, 1.15, .03, 6), '#8a7a70', zb); phu(new T.ConeGeometry(.72, .32, 8).translate(c, y + 1.2, e), m, zb, VAI); phu(ong(c, y + .44, e, .36, .05, .36, 12), '#9a6a48', zb); for (const q of [-.55, .5]) phu(hop(c + q - .12, y, e - .12, .26, .26, .26), '#7a5238', zb); }
  else if (k < .7) { const e = z + d * n3(.3, .5), a = x + .5, l = Math.min(w - 1, 2.6); for (const q of [0, l]) phu(hop(a + q, y, e, .05, 1.05, .05), '#5a4a46', zb); phu(hop(a, y + 1, e + .015, l, .02, .02), '#cfc4b8', zb); let u = a + .15; while (u < a + l - .5) { const b = n3(.28, .5), h = n3(.4, .68); phu(hop(u, y + 1 - h, e + .01, b, h, .025), chon3(['#f4ece0', '#7fa9c4', '#e29a8a', '#e8cf8a', '#a9c29a']), zb, VAI); u += b + n3(.06, .16); } }
  else { const a = x + w * .5, e = z + d * .25; for (const q of [-.8, .15]) { phu(hop(a + q, y, e, .68, .5, .5), '#8a8d98', zb); phu(ong(a + q + .34, y + .5, e + .25, .19, .03, .19, 12), '#4a4d58', zb); } }
  if (mc() < .5) { const c = x + .55, e = z + .7; phu(ong(c, y, e, .2, .34, .26, 10), '#8a4a34', zb); for (const [a, b, r] of [[0, .62, .34], [.2, .5, .22], [-.18, .52, .24]]) phu(cum(c + a, y + b, e, r), chon3(XANH), zb, LA); }
}

function chau(A, x, z, zb, k = 1) { // chậu hoa trước cửa
  const { phu, ong, tron } = A; phu(ong(x, 0, z, .1 * k, .24 * k, .14 * k, 10), chon3(['#8a4a34', '#6a5a68', '#a07a58']), zb); phu(cum(x, .34 * k, z, .17 * k, .9), chon3(XANH), zb, LA); const m = chon3(HOA); for (let i = 0; i < 6; i++) { const a = i * 1.05 + 1; phu(cum(x + Math.cos(a) * .12 * k, (.4 + i % 2 * .06) * k, z + Math.sin(a) * .12 * k, .045 * k, 1, 0), m, zb, VAI); } tron(x, z, .13 * k);
}
function matTien(A, x, z, w, d, tang, ten, zb) { // trước cửa và trên tường nhà phố
  const { phu, hop } = A, f = z + d, cua = x + w * (ten ? .3 : .5), N = Math.max(1, Math.floor(w / 1.35)), cw = w / N;
  for (let t = 1; t < Math.min(tang, 4); t++) for (let i = 0; i < N; i++) if (mc() < .34) { const a = x + (i + .5) * cw, b = Math.min(.74, cw * .6), y = t * 1.5 + .3; phu(hop(a - b / 2, y, f, b, .14, .18), chon3(['#6b4630', '#54424e', '#7a5a44']), zb); const m = chon3(HOA); for (let q = 0; q < 4; q++) { const u = a - b / 2 + (q + .5) * b / 4; phu(cum(u, y + .18, f + .1, .085, .85, 0), chon3(XANH), zb, LA); phu(cum(u + .03, y + .25, f + .13, .045, 1, 0), m, zb, VAI); } }
  const c0 = cua - .78, c1 = cua + .78; if (mc() < .62) chau(A, c1, f + .24, zb, n3(.95, 1.2)); if (c0 > x + .1 && mc() < .45) chau(A, c0, f + .24, zb, n3(.85, 1.1));
  if (!ten) { const m = chon3(['#b9543f', '#3f7f80', '#c98f3c', '#7a5f92']); phu(new T.BoxGeometry(1.3, .05, .62).rotateX(.3).translate(cua, 1.72, f + .28), m, zb, VAI); phu(hop(cua - .65, 1.56, f + .55, 1.3, .1, .03), '#f2e6d4', zb, VAI); }
  else if (w > 4.2 && mc() < .6) { const a = x + w * .66, e = f + .5; for (const s of [1, -1]) phu(new T.BoxGeometry(.46, .62, .03).rotateX(-s * .2).translate(a, .31, e + s * .07), '#6b4630', zb); phu(new T.BoxGeometry(.36, .48, .01).rotateX(-.2).translate(a, .31, e + .092), '#2c3a38', zb); for (let i = 0; i < 3; i++) phu(new T.BoxGeometry(i ? .24 : .28, .03, .01).rotateX(-.2).translate(a, .44 - i * .1, e + .072 + i * .02), i ? '#e9dccb' : '#ffd27a', zb, VAI); A.tron(a, e, .2); }
  if (mc() < .3) { const a = mc() < .5 ? x + .2 : x + w - .25, h = Math.min(tang * 1.5 - .3, n3(2, 4)); for (let y = .15, i = 0; y < h; y += .2, i++) phu(cum(a + Math.sin(i * 1.7) * .14, y, f + .05, n3(.13, .2) * (1 - y / h * .4), 1, 0), chon3(XANH), zb, LA); }
}


const COLE = [], HOADAI = [], TRANH = [[39.7, 21.7]]; // TRANH: chỗ có đồ nhặt, đừng trồng bụi cây
function vuon(A, { laCo, CO, W, D, dongVat }) {
  const { phu, tron } = A, trong = (x, z, r) => !dongVat.some(([a, b, c, d]) => x > a - r && x < c + r && z > b - r && z < d + r), coCao = (x, z, r = 0) => CO.some(c => x > c[0] - r && x < c[0] + c[2] + r && z > c[1] - r && z < c[1] + c[3] + r), mep = (x, z, r) => { for (let i = 0; i < 8; i++) { const a = i * PI / 4; if (!laCo(x + Math.cos(a) * r, z + Math.sin(a) * r)) return true; } return false; };
  const gan = (x, z, r) => TRANH.some(([a, b]) => Math.hypot(a - x, b - z) < r);
  let dem = 0; for (let i = 0; i < 2600 && dem < 78; i++) { const x = n3(1, W - 1), z = n3(1, D - 2); if (!laCo(x, z) || coCao(x, z, .9) || !trong(x, z, .75) || !(mep(x, z, 1.3) && !mep(x, z, .75)) || gan(x, z, 1.7)) continue; const k = n3(.8, 1.25), c = chon3(XANH), hoa = mc() < .45 ? chon3(HOA) : 0; for (const [a, b, e, r] of [[0, .3, 0, .42], [.34, .22, .08, .3], [-.32, .24, .05, .32], [.05, .24, .26, .28]]) { phu(cum(x + a * k, b * k, z + e * k, r * k, .85), c, z, LA); if (hoa) for (let q = 0; q < 3; q++) phu(cum(x + (a + n3(-.18, .18)) * k, (b + r * .78) * k, z + (e + n3(0, .2)) * k, .05, 1, 0), hoa, z, VAI); } tron(x, z, .42 * k); dongVat.push([x - .4, z - .4, x + .4, z + .4]); dem++; }
  for (let i = 0, n = 0; i < 9000 && n < 420; i++) { const x = n3(1, W - 1), z = n3(1, D - 1); if (laCo(x, z) ? !mep(x, z, .3) : ![.35].some(r => laCo(x + r, z) || laCo(x - r, z) || laCo(x, z + r) || laCo(x, z - r))) continue; if (!trong(x, z, .1)) continue; const r = n3(.04, .11); phu(cum(x, r * .25, z, r, .6, 0), chon3(['#5f5a60', '#6f665f', '#4f4c55']), z); n++; }
  for (let x = .5; x < W; x += .62) for (let z = .5; z < D; z += .62) { const u = x + n3(-.3, .3), v = z + n3(-.3, .3), p = mc(); if (!laCo(u, v) || coCao(u, v, .1)) continue; const g = mep(u, v, .55); if (p < (g ? .85 : .2) && trong(u, v, .08)) COLE.push([u, v, n3(.5, .85) * (g ? .8 : .7)]); }
  for (let i = 0, n = 0; i < 4000 && n < 230; i++) { const x = n3(1, W - 1), z = n3(1, D - 1); if (!laCo(x, z) || !trong(x, z, .3)) continue; n++; const m = chon3(HOA); for (let q = 0, s = 3 + mc() * 7; q < s; q++) { const a = n3(0, 7), r = n3(0, .85), u = x + Math.cos(a) * r, v = z + Math.sin(a) * r; if (laCo(u, v) && trong(u, v, .05)) HOADAI.push([u, v, coCao(u, v) ? 1.9 : 1, n3(.75, 1.2), mc() < .85 ? m : '#ffffff']); } }
}


function hoaDai(U) {
  const P = [], M = []; P.push(-.012, 0, 0, .012, 0, 0, 0, .3, 0); M.push(0, 0, 0); for (let i = 0; i < 5; i++) { const a = i / 5 * 2 * PI, b = a + .62, c = a - .62; P.push(0, .3, 0, Math.cos(c) * .075, .325, Math.sin(c) * .075, Math.cos(b) * .075, .325, Math.sin(b) * .075); M.push(1, 1, 1); } for (let i = 0; i < 4; i++) { const a = i * PI / 2, b = a + PI / 2; P.push(0, .35, 0, Math.cos(a) * .026, .335, Math.sin(a) * .026, Math.cos(b) * .026, .335, Math.sin(b) * .026); M.push(2, 2, 2); }
  const m = new T.ShaderMaterial({ side: T.DoubleSide, uniforms: U, vertexShader: 'attribute float mm; attribute vec4 cho; attribute vec3 mauH; uniform float t; varying vec3 vC; varying float vM; void main(){ vec3 p = position * cho.z * vec3(1., cho.w, 1.); p += vec3(cho.x, 0., cho.y); p.x += sin(t * 1.6 + cho.x * .7 + cho.y * .5) * .05 * position.y * 3.; vC = mauH; vM = mm; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }', fragmentShader: 'uniform float uN; varying vec3 vC; varying float vM; void main(){ vec3 c = vM < .5 ? vec3(.36, .55, .3) : vM < 1.5 ? vC : vec3(1., .78, .3); if (uN < .5) c *= vec3(.4, .22, .3); gl_FragColor = vec4(c, 1.); }' });
  const g = new T.Group(), O = {}, mau = new T.Color(); for (const h of HOADAI) { const k = (h[0] / 20 | 0) + '|' + (h[1] / 20 | 0); (O[k] = O[k] || []).push(h); }
  for (const k in O) { const ds = O[k], o = new T.InstancedBufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(P, 3)); o.setAttribute('mm', new T.Float32BufferAttribute(M, 1)); o.setAttribute('cho', new T.InstancedBufferAttribute(new Float32Array(ds.flatMap(h => [h[0], h[1], h[3], h[2]])), 4)); o.setAttribute('mauH', new T.InstancedBufferAttribute(new Float32Array(ds.flatMap(h => { mau.set(h[4]); return [mau.r, mau.g, mau.b]; })), 3)); o.instanceCount = ds.length; const [a, b] = k.split('|').map(Number); o.boundingSphere = new T.Sphere(new T.Vector3(a * 20 + 10, 0, b * 20 + 10), 15.5); g.add(new T.Mesh(o, m)); }
  return g;
}
return { MAI, chonMai: () => chon3(MAI), kieuMai, bayMai, matTien, vuon, hoaDai, COLE, HOADAI, TRANH, LA, NGOI };
})();
