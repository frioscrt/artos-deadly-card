
window.KHU = (() => {
const T = THREE, PI = Math.PI;
const may = (h => () => (h = h * 16807 % 2147483647) / 2147483647)(7), ngau = (a, b) => a + (b - a) * may();
const chan = [], tron = []; // vật cản: hộp [x0, z0, x1, z1] và hình tròn [x, z, r]
const can = (x0, z0, x1, z1) => chan.push([x0, z0, x1, z1]);


function gop(ds) {
  let n = 0; const g = ds.map(([o, c]) => { const x = o.index ? o.toNonIndexed() : o; n += x.attributes.position.count; return [x, new T.Color(c)]; }), P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3); let i = 0;
  for (const [x, c] of g) { const k = x.attributes.position.count; P.set(x.attributes.position.array, i * 3); N.set(x.attributes.normal.array, i * 3); for (let j = 0; j < k; j++) C.set([c.r, c.g, c.b], (i + j) * 3); i += k; }
  const o = new T.BufferGeometry(); o.setAttribute('position', new T.BufferAttribute(P, 3)); o.setAttribute('normal', new T.BufferAttribute(N, 3)); o.setAttribute('color', new T.BufferAttribute(C, 3)); return o;
}
const hop = (x, y, z, w, h, d, c) => [new T.BoxGeometry(w, h, d).translate(x + w / 2, y + h / 2, z + d / 2), c]; // góc trái, đáy, sau
const ong = (x, y, z, r, h, c, r2 = r, n = 10) => [new T.CylinderGeometry(r2, r, h, n).translate(x, y + h / 2, z), c];
const bong = (x, y, z, r, c, sy = 1) => { const g = new T.IcosahedronGeometry(r, 1); g.computeVertexNormals(); return [g.scale(1, sy, 1).translate(x, y, z), c]; };
const lam = (o = {}) => new T.MeshLambertMaterial(Object.assign({ vertexColors: true }, o));
const tranh = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.anisotropy = 4; return t; };



function taoCo(ds, cao, mau, le = []) {

  const ng = [], nn = []; for (let i = 0; i < 7; i++) { const a = i / 7 * 2 * PI, x = Math.cos(a) * .11, z = Math.sin(a) * .11, w = .045, h = .42 + i % 3 * .09, dx = Math.cos(a) * .1, dz = Math.sin(a) * .1; ng.push(x - w, 0, z, x + w, 0, z, x + dx, h, z + dz); nn.push(0, 0, 1); }
  const vt = new T.Float32BufferAttribute(ng, 3), nhom = new T.Group(), O = []; for (const [a, b, w, h] of ds) { const ot = [], os = []; for (let x = a + .1; x < a + w; x += .27) for (let z = b + .1; z < b + h; z += .27) { const u = x + ngau(-.1, .1), v = z + ngau(-.1, .1); ot.push(u, cao(u, v), v); os.push(ngau(.8, 1.2), may()); } O.push([ot, os, a + w / 2, b + h / 2, Math.hypot(w, h) / 2 + 1]); }
  const o2 = {}; le.forEach(([x, z, k], i) => { const s = (x / 20 | 0) + '|' + (z / 20 | 0), q = o2[s] = o2[s] || [[], [], (x / 20 | 0) * 20 + 10, (z / 20 | 0) * 20 + 10, 15.5]; q[0].push(x, cao(x, z), z); q[1].push(k, i * .618 % 1); }); O.push(...Object.values(o2));
  const coM = new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { t: { value: 0 }, toi: { value: 0 }, m0: { value: new T.Vector3(...mau[0]) }, m1: { value: new T.Vector3(...mau[1]) }, m2: { value: new T.Vector3(...mau[2]) }, ai: { value: [0, 1, 2].map(() => new T.Vector3()) } }, vertexShader: 'attribute vec3 cho; attribute vec2 rieng; uniform float t; uniform vec3 ai[3]; varying float h, m, de; void main(){ float r = rieng.y * 6.28, c = cos(r), s = sin(r); vec3 p = position * rieng.x; p.xz = mat2(c, s, -s, c) * p.xz; h = position.y / .6; m = rieng.y; vec3 w = cho + p; w.x += sin(t * 1.6 + cho.x * .7 + cho.z * .5) * .06 * h * h; de = 0.; for (int i = 0; i < 3; i++) { vec2 d = cho.xz - ai[i].xz; float l = length(d), k = (1. - smoothstep(.1, .62, l)) * (1. - step(1.2, abs(ai[i].y - cho.y) * 4.)); w.xz += d / max(l, .05) * k * .34 * h; w.y -= k * .26 * h; de = max(de, k); } gl_Position = projectionMatrix * modelViewMatrix * vec4(w, 1.); }', fragmentShader: 'uniform float toi; uniform vec3 m0, m1, m2; varying float h, m, de; void main(){ vec3 c = mix(m0, mix(m1, m2, m), h); c = mix(c, c * vec3(.42, .46, .72), toi); gl_FragColor = vec4(c, 1.); }' });
  for (const [ot, os, x, z, r] of O) { const cg = new T.InstancedBufferGeometry(); cg.setAttribute('position', vt); cg.setAttribute('cho', new T.InstancedBufferAttribute(new Float32Array(ot), 3)); cg.setAttribute('rieng', new T.InstancedBufferAttribute(new Float32Array(os), 2)); cg.instanceCount = ot.length / 3; cg.boundingSphere = new T.Sphere(new T.Vector3(x, 0, z), r); nhom.add(new T.Mesh(cg, coM)); }
  return { o: nhom, u: coM.uniforms, nhip(t, ai) { coM.uniforms.t.value = t; ai.forEach((o, i) => coM.uniforms.ai.value[i].copy(o)); } };
}

return { taoCo, chan, tron, gop, hop, ong, bong, lam, tranh };
})();
