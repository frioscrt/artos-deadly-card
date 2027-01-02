

window.VE = (() => {
const T = THREE, o2 = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), s2 = new T.Scene(), tam = new T.Mesh(new T.PlaneGeometry(2, 2)); tam.frustumCulled = false; s2.add(tam);
const VS = 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }', mk = (u, f) => new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: u, vertexShader: VS, fragmentShader: 'varying vec2 u;' + f });
const loc = mk({ a: { value: null }, b: { value: new T.Vector2() }, ng: { value: .6 } }, 'uniform sampler2D a; uniform vec2 b; uniform float ng; void main(){ vec3 c = vec3(0.); for (int i = 0; i < 2; i++) for (int j = 0; j < 2; j++) c += texture2D(a, u + (vec2(float(i), float(j)) * 2. - 1.) * b).rgb; c *= .25; float m = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(ng, ng + .35, m), 1.); }');
const mo = mk({ a: { value: null }, b: { value: new T.Vector2() } }, 'uniform sampler2D a; uniform vec2 b; void main(){ vec3 c = texture2D(a, u).rgb * .227; c += (texture2D(a, u + b * 1.385).rgb + texture2D(a, u - b * 1.385).rgb) * .316 + (texture2D(a, u + b * 3.231).rgb + texture2D(a, u - b * 3.231).rgb) * .0703; gl_FragColor = vec4(c, 1.); }');
const ghep = mk({ a: { value: null }, q1: { value: null }, q2: { value: null }, m: { value: .6 }, toi: { value: 1 }, t: { value: 0 }, tl: { value: 1 } }, 'uniform sampler2D a, q1, q2; uniform float m, toi, t, tl; void main(){ vec3 c = texture2D(a, u).rgb; vec3 q = texture2D(q1, u).rgb * .6 + texture2D(q2, u).rgb * .9; c = c + q * m * (1. - c * .6); c = mix(c, c * c * (3. - 2. * c), .22 * toi); float l = dot(c, vec3(.3, .59, .11)); c = mix(c, mix(vec3(l), c, 1.08), toi); vec2 v = (u - .5) * vec2(min(tl, 1.2), 1.); c *= 1. - dot(v, v) * (.04 + .63 * toi); c += (fract(sin(dot(u * 913.7 + t, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .022 * toi; gl_FragColor = vec4(c, 1.); }');
let rt = null, q = [], muc = 3, W = 0, H = 0, tong = 0, dem = 0, cham = 0, cho = 1.5;
const tron = (re, m, d) => { tam.material = m; re.setRenderTarget(d); re.render(s2, o2); };
function co(re) { const s = re.getDrawingBufferSize(new T.Vector2()); if (rt && s.x === W && s.y === H) return; W = s.x; H = s.y; if (rt) { rt.dispose(); q.forEach(r => r.dispose()); } const o = { minFilter: T.LinearFilter, magFilter: T.LinearFilter, format: T.RGBAFormat }; if (re.capabilities.isWebGL2) { rt = new T.WebGLMultisampleRenderTarget(W, H, o); rt.samples = 4; } else rt = new T.WebGLRenderTarget(W, H, o); q = [4, 4, 10, 10].map(k => new T.WebGLRenderTarget(Math.max(2, W / k | 0), Math.max(2, H / k | 0), Object.assign({ depthBuffer: false }, o))); }
function ve(re, sc, cam, n, dem_) { // dem_: cảnh trăng máu
  re.info.autoReset = false; re.info.reset(); if (muc < 2) { re.setRenderTarget(null); re.render(sc, cam); return; }
  co(re); re.setRenderTarget(rt); re.render(sc, cam); loc.uniforms.ng.value = dem_ ? .6 : .86;
  const qua = (tu, i, k) => { loc.uniforms.a.value = tu.texture; loc.uniforms.b.value.set(k / tu.width, k / tu.height); tron(re, loc, q[i]); for (const s of [1, 1.9]) { mo.uniforms.a.value = q[i].texture; mo.uniforms.b.value.set(s / q[i].width, 0); tron(re, mo, q[i + 1]); mo.uniforms.a.value = q[i + 1].texture; mo.uniforms.b.value.set(0, s / q[i].height); tron(re, mo, q[i]); } };
  qua(rt, 0, 1); const ng = loc.uniforms.ng.value; loc.uniforms.ng.value = -.35; qua(q[0], 2, .6); loc.uniforms.ng.value = ng;
  const u = ghep.uniforms; u.a.value = rt.texture; u.q1.value = q[0].texture; u.q2.value = q[2].texture; u.m.value = dem_ ? .75 : .3; u.toi.value = dem_ ? 1 : .35; u.t.value = n % 97; u.tl.value = W / H; tron(re, ghep, null);
}

function do_(dt) { if (document.hidden) return false; if (cho > 0) { cho -= dt; return false; } tong += dt; dem++; if (dt > .029) cham++; if (tong < 2) return false; const nhieu = cham > dem * .55 && dem > 5; tong = dem = cham = 0; if (nhieu && muc > 1) { muc--; cho = 1; return true; } return false; }
return { ve, do: do_, get muc() { return muc; }, set muc(v) { muc = v; } };
})();
