// Khuôn dùng chung: toán nhỏ, khối dựng hình, vật liệu có vân.
import * as T from 'three';
import { mergeGeometries, mergeVertices } from '../vendor/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from '../vendor/RoundedBoxGeometry.js';

export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export const PI = Math.PI, TAU = PI * 2;
export const kep = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const pha = (a, b, k) => a + (b - a) * k;
/** tiến độ 0..1 của t trong khoảng a..b */
export const doan = (t, a, b) => kep((t - a) / (b - a));
export const em = k => k * k * (3 - 2 * k);
export const vao = k => k * k * k;
export const ra = k => 1 - (1 - k) ** 3;
/** vọt quá đích một chút rồi về */
export const nay = k => { const c = 1.9; return 1 + (c + 1) * (k - 1) ** 3 + c * (k - 1) ** 2; };
export const ngau = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const bam = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/* ---------- khối ---------- */
const chuan = g => { g = g.index ? g.toNonIndexed() : g; for (const k in g.attributes) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); g.clearGroups?.(); if (!g.attributes.uv) g.setAttribute('uv', new T.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); return g; };
export const gop = (...L) => mergeGeometries(L.flat(9).filter(Boolean).map(chuan));
const _q = new T.Quaternion(), _e = new T.Euler(), _m = new T.Matrix4();
/** đặt bản sao của một khối vào chỗ mới */
export const dat = (g, p = [0, 0, 0], r = [0, 0, 0], s = 1) => { const S = Array.isArray(s) ? s : [s, s, s]; _m.compose(V(...p), _q.setFromEuler(_e.set(...r)), V(...S)); const h = g.clone().applyMatrix4(_m); if (S[0] * S[1] * S[2] < 0) lat(h); return h; };
const lat = g => { if (g.index) { const a = g.index.array; for (let i = 0; i < a.length; i += 3) [a[i], a[i + 1]] = [a[i + 1], a[i]]; } else for (const k in g.attributes) { const A = g.attributes[k], n = A.itemSize, a = A.array; for (let i = 0; i < A.count; i += 3) for (let j = 0; j < n; j++) [a[i * n + j], a[(i + 1) * n + j]] = [a[(i + 1) * n + j], a[i * n + j]]; } };
/** khối tiện tròn quanh trục y, tự vát mọi góc để bắt sáng */
export function tron(P, seg = 48, b = .006, tu = 0, dai = TAU) {
  const R = []; P.forEach((p, i) => { const a = P[i - 1], c = P[i + 1]; if (!a || !c) return R.push(p); const u = [a[0] - p[0], a[1] - p[1]], v = [c[0] - p[0], c[1] - p[1]], lu = Math.hypot(...u), lv = Math.hypot(...v); if (lu < 1e-6 || lv < 1e-6) return; const goc = (u[0] * v[0] + u[1] * v[1]) / lu / lv; if (goc < -.94) return R.push(p); const e = Math.min(b, lu * .45, lv * .45); R.push([p[0] + u[0] / lu * e, p[1] + u[1] / lu * e], [p[0] + v[0] / lv * e, p[1] + v[1] / lv * e]); });
  return new T.LatheGeometry(R.map(p => new T.Vector2(Math.max(p[0], 0), p[1])), seg, tu, dai);
}
export const hop = (w, h, d, r = .02, n = 3) => new RoundedBoxGeometry(w, h, d, n, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
export const cau = (r, a = 24, b = 16) => new T.SphereGeometry(r, a, b);
export const vanh = (R, r, a = 12, b = 48, cung = TAU) => new T.TorusGeometry(R, r, a, b, cung);
/** trụ nối hai điểm */
export function noi(a, b, r, r2 = r, seg = 12) { const d = V().subVectors(b, a), l = d.length(), g = new T.CylinderGeometry(r2, r, l, seg); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize())); const c = V().addVectors(a, b).multiplyScalar(.5); return g.translate(c.x, c.y, c.z); }
/** ống theo đường cong; r là số hoặc hàm r(u); dep là độ dẹt của tiết diện */
export function ong(P, r, n = 40, c = 10, dep = 1, kin = false) {
  const cu = P.getPoint ? P : new T.CatmullRomCurve3(P.map(p => p.isVector3 ? p : V(...p)), kin), F = cu.computeFrenetFrames(n, kin), pos = [], uv = [], I = [], w = c + 1, f = typeof r == 'function' ? r : () => r;
  for (let i = 0; i <= n; i++) { const p = cu.getPointAt(i / n), R = f(i / n); for (let j = 0; j <= c; j++) { const a = j / c * TAU, x = Math.cos(a) * R, y = Math.sin(a) * R * dep, N = F.normals[i], B = F.binormals[i]; pos.push(p.x + N.x * x + B.x * y, p.y + N.y * x + B.y * y, p.z + N.z * x + B.z * y); uv.push(i / n * 4, j / c); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < c; j++) { const a = i * w + j; I.push(a, a + 1, a + w, a + 1, a + w + 1, a + w); }
  if (!kin) for (const [i, s] of [[0, 1], [n, -1]]) { const p = cu.getPointAt(i / n), k = pos.length / 3; pos.push(p.x, p.y, p.z); uv.push(0, 0); for (let j = 0; j < c; j++) s > 0 ? I.push(k, i * w + j + 1, i * w + j) : I.push(k, i * w + j, i * w + j + 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(I); g.computeVertexNormals(); return hanMep(g, n, w, kin);
}
// hàn pháp tuyến ở đường nối của ống
function hanMep(g, n, w, kin) { const N = g.attributes.normal; for (let i = 0; i <= n; i++) { const a = i * w, b = a + w - 1, v = V(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize(); N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z); } return g; }
/** tấm đùn từ hình phẳng xy, có vát cạnh, tâm dày ở z=0 */
export function tam(P, day, vat = .01, { lo = [], cong = 12, nac = 2 } = {}) { const s = P.getPoints ? P : new T.Shape(P.map(p => new T.Vector2(...p))); for (const h of lo) s.holes.push(h.getPoints ? h : new T.Path(h.map(p => new T.Vector2(...p)))); const g = new T.ExtrudeGeometry(s, { depth: Math.max(day - vat * 2, .0005), bevelEnabled: vat > 0, bevelThickness: vat, bevelSize: vat, bevelOffset: -vat, bevelSegments: nac, curveSegments: cong }); return g.translate(0, 0, -(day - vat * 2) / 2); }
/** lưỡi kiếm bốn mặt có sống giữa: H là danh sách [y, nửa bề rộng], d là nửa bề dày */
export function luoiKiem(H, d) { const pos = [], t = (a, b, c) => pos.push(...a, ...b, ...c); for (let i = 0; i < H.length - 1; i++) { const [y, w] = H[i], [Y, W] = H[i + 1], e = d * kep(w / .04), E = d * kep(W / .04); for (const s of [1, -1]) for (const z of [1, -1]) { const a = [s * w, y, 0], b = [s * W, Y, 0], c = [0, y, z * e], f = [0, Y, z * E]; if (s * z > 0) { t(a, b, c); t(b, f, c); } else { t(a, c, b); t(b, c, f); } } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g; }
/** mảnh giáp: một cung của khối tiện, mặt phẳng từng nấc, có nắp hai đầu */
export function manhGiap(P, seg, tu, dai, dep = 1) { const Q = [...P, P[0]].map(p => new T.Vector2(...p)), l = new T.LatheGeometry(Q, seg, tu, dai).toNonIndexed(); const s = new T.ShapeGeometry(new T.Shape(P.map(p => new T.Vector2(...p)))), a = dat(s, [0, 0, 0], [0, tu - PI / 2, 0]), b = dat(s, [0, 0, 0], [0, tu + dai - PI / 2, 0]); const g = gop(l, a, b); g.applyMatrix4(new T.Matrix4().makeScale(1, 1, dep)); g.computeVertexNormals(); return g; }
/** khối phẳng từng mặt */
export const phang = g => { g = g.index ? g.toNonIndexed() : g; g.computeVertexNormals(); return g; };
/** chiếc lá có gân, hơi khum */
export function la(dai, rong, khum = .25) { const n = 8, P = [], I = []; for (let i = 0; i <= n; i++) { const u = i / n, w = rong * Math.sin(u ** .75 * PI) * (1 - u * .25); for (const s of [-1, 0, 1]) P.push(s * w, u * dai, -khum * dai * (u - .4) ** 2 + (s ? -.25 * w : .02)); } for (let i = 0; i < n; i++) for (const k of [0, 1]) { const a = i * 3 + k; I.push(a, a + 1, a + 3, a + 1, a + 4, a + 3); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; }
export { mergeVertices };
/** đa giác cong mượt qua các điểm */
export const hinhCong = (P, kin = true) => { const c = new T.CatmullRomCurve3(P.map(p => V(p[0], p[1], 0)), kin, 'catmullrom', .5); return new T.Shape(c.getPoints(P.length * 7).map(p => new T.Vector2(p.x, p.y))); };
export const loTron = (x, y, r) => { const p = new T.Path(); p.absarc(x, y, r, 0, TAU, true); return p; };
/** đinh tán hoặc ốc lục giác */
export const oc = (r = .02, h = .012) => gop(new T.CylinderGeometry(r * .86, r, h, 6), new T.CylinderGeometry(r * .4, r * .4, h * 1.25, 12));
export const luoi = (g, m, cha) => { const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = true; cha?.add(o); return o; };
/** nhiều bản sao của một khối */
export class Dan extends T.InstancedMesh {
  constructor(g, m, n, cha) { super(g, m, n); this.n = 0; this.castShadow = true; this.receiveShadow = true; this.frustumCulled = false; this.count = 0; cha?.add(this); }
  bat() { this.n = 0; return this; }
  them(m) { if (this.n < this.instanceMatrix.count) this.setMatrixAt(this.n++, m); }
  xong() { this.count = this.n; this.visible = this.n > 0; this.instanceMatrix.needsUpdate = true; }
}
const _z = V(), _x = V(), _y = V();
/** ma trận: trục +y của khối chỉ theo hướng d, xoay thêm góc g quanh trục ấy */
export function theoHuong(m, p, d, g = 0, s = 1, sy = s) { _y.copy(d).normalize(); if (Math.abs(_y.y) < .95) _x.set(0, 1, 0); else _x.set(1, 0, 0); _z.crossVectors(_x, _y).normalize(); _x.crossVectors(_y, _z); const c = Math.cos(g), k = Math.sin(g), ax = _x.x * c + _z.x * k, ay = _x.y * c + _z.y * k, az = _x.z * c + _z.z * k, bx = _z.x * c - _x.x * k, by = _z.y * c - _x.y * k, bz = _z.z * c - _x.z * k; return m.set(ax * s, _y.x * sy, bx * s, p.x, ay * s, _y.y * sy, by * s, p.y, az * s, _y.z * sy, bz * s, p.z, 0, 0, 0, 1); }
export const quayHuong = (o, d) => o.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize());

/* ---------- vân ---------- */
const ve = (w, h, f, lap = [1, 1], mau = false) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(...lap); t.anisotropy = 4; if (mau) t.colorSpace = T.SRGBColorSpace; return t; };
export { ve as veVan };
const KHO = {}, nho = (k, f) => KHO[k] ??= f();
const hat = (x, w, h, n, r, a, b, al) => { for (let i = 0; i < n; i++) { const v = pha(a, b, r()) | 0; x.fillStyle = `rgba(${v},${v},${v},${al})`; const s = 1 + r() * 3; x.fillRect(r() * w, r() * h, s, s); } };
export const VAN = {
  xuoc: () => nho('xuoc', () => ve(512, 512, (x, w, h) => { const r = ngau(4); x.fillStyle = '#808080'; x.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { const v = pha(90, 175, r()) | 0; x.strokeStyle = `rgba(${v},${v},${v},.35)`; x.lineWidth = .5 + r(); const a = r() * w, b = r() * h, l = 12 + r() * 90, g = (r() - .5) * .5 + (r() < .15 ? 1.2 : 0); x.beginPath(); x.moveTo(a, b); x.lineTo(a + l * Math.cos(g), b + l * Math.sin(g)); x.stroke(); } hat(x, w, h, 2500, r, 100, 160, .3); })),
  vai: () => nho('vai', () => ve(256, 256, (x, w, h) => { x.fillStyle = '#777'; x.fillRect(0, 0, w, h); for (let i = 0; i < 64; i++) for (let j = 0; j < 64; j++) { x.fillStyle = (i + j) & 1 ? '#a4a4a4' : '#565656'; x.fillRect(i * 4, j * 4, 3, 3); } hat(x, w, h, 2500, ngau(8), 60, 200, .2); }, [10, 10])),
  go: () => nho('go', () => ve(512, 512, (x, w, h) => { const r = ngau(3); x.fillStyle = '#888'; x.fillRect(0, 0, w, h); for (let i = 0; i < 420; i++) { const v = pha(50, 190, r()) | 0, y = r() * h; x.strokeStyle = `rgba(${v},${v},${v},.28)`; x.lineWidth = .5 + r() * 2; x.beginPath(); for (let k = 0; k <= w; k += 32) x.lineTo(k, y + Math.sin(k * .012 + y * .02) * 7); x.stroke(); } })),
  da: () => nho('da', () => ve(512, 512, (x, w, h) => { const r = ngau(9); x.fillStyle = '#8a8a8a'; x.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { const v = pha(70, 175, r()) | 0, a = r() * w, b = r() * h, c = 12 + r() * 60, g = x.createRadialGradient(a, b, 0, a, b, c); g.addColorStop(0, `rgba(${v},${v},${v},.3)`); g.addColorStop(1, `rgba(${v},${v},${v},0)`); x.fillStyle = g; x.fillRect(a - c, b - c, c * 2, c * 2); } hat(x, w, h, 9000, r, 40, 220, .35); })),
};
/** vật liệu: mã màu, độ nhám, độ kim loại, vân */
export function vl(mau, nham = .5, kl = 0, o = {}) { const { van, sau = 1, sang, doSang = 1, haiMat, trong, ...them } = o; const m = new (o.clearcoat || o.sheen ? T.MeshPhysicalMaterial : T.MeshStandardMaterial)({ color: mau, roughness: nham, metalness: kl, ...them }); if (van) { m.bumpMap = VAN[van](); m.bumpScale = sau; if (van != 'vai') m.roughnessMap = null; } if (sang) { m.emissive = new T.Color(sang); m.emissiveIntensity = doSang; } if (haiMat) m.side = T.DoubleSide; if (trong) { m.transparent = true; m.opacity = trong; } return m; }
export const THEP = () => vl('#b4bbc4', .2, 1, { van: 'xuoc', sau: .35 });
export const BAC = () => vl('#b8afa0', .27, 1, { van: 'xuoc', sau: .5 });
export const VANG = () => vl('#c99a4e', .28, 1, { van: 'xuoc', sau: .4 });
export const DEN = () => vl('#23262b', .42, .75, { van: 'xuoc', sau: .5 });

/** xếp mắt xích hoặc hạt dọc một đường gấp khúc theo độ dài thật */
export class Duong {
  constructor(P, n = 200) { const c = P.getPoint ? P : new T.CatmullRomCurve3(P, false, 'centripetal'); this.P = c.getPoints(n); this.L = [0]; for (let i = 1; i <= n; i++) this.L.push(this.L[i - 1] + this.P[i].distanceTo(this.P[i - 1])); this.dai = this.L[n]; }
  tai(s, p, d) { const { L, P } = this; s = kep(s, 0, this.dai - 1e-5); let a = 0, b = L.length - 1; while (b - a > 1) { const m = (a + b) >> 1; L[m] <= s ? a = m : b = m; } const k = (s - L[a]) / (L[b] - L[a] || 1); p.lerpVectors(P[a], P[b], k); d?.subVectors(P[b], P[a]).normalize(); return p; }
}
