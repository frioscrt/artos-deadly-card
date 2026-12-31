// Phòng giải đố chơi thử: "Phòng không có giờ". Tách hẳn khỏi mã trận đấu.
// Trục: x ngang, y cao, z ra phía người chơi. Tường ở z = 0, đơn vị mét. Bóng trên tường là bóng thật của đèn.
{
const $ = s => document.querySelector(s), T = THREE, PI = Math.PI, V = (x, y, z) => new T.Vector3(x, y, z);
const GOC = document.currentScript.dataset.goc || '../../', LUU = 'artos-deadly-card-giaido-v1', TEN = 'khong-gio';
const NGUOI = { luke: ['Luke', 'Soi chỗ sai', '#8FB8FF'], leon: ['Leon', 'Nối xích', '#D8DEE8'], clevia: ['Clevia', 'Mở một ổ', '#FF5A72'] };
// Lời giải: đèn ở DEN, cụm đá xoay về góc 0, đồng hồ chỉ GIO.
const GIO = 500, BAN = .8, L = { y: 1.02, z: 1.9 }, DEN = .74, CHIP = V(0, 1.69, .6), KX = DEN + (0 - DEN) * 1.9 / 1.3;
const LOI = {
  soi: {
    gio: 'Kim chỉ một giờ, cái bóng của nó lại chỉ giờ khác.',
    cua: 'Chỗ này không có cửa. Chỉ có tường, với một cánh cửa giả dựng lên.',
    hop: 'Bên trong toàn chìa là chìa. Nhiều chìa thế này mà không có ổ nào cho chúng.',
    rem: 'Sau rèm không có cửa sổ. Có thứ đang nhìn lại.',
    tuong: 'Chỗ tường này mòn nhẵn, như cả trăm người từng áp tay vào. Mà có gì ở đây đâu.'
  },
  noi: { gio: 'Xích bám vào đồng hồ rồi. Kéo tròn vòng quay trên bàn đi, kim chạy theo.', den: 'Đèn chạy được trên thanh ray. Kéo tròn vòng quay đi, rồi nhìn bóng trên tường.', da: 'Kéo tròn vòng quay là cụm đá xoay theo. Bóng của nó trên tường cũng đổi hình.' },
  sai: {
    cua: 'Cửa mở ra đúng căn phòng này. Phía bên kia, cũng có một cánh cửa vừa mở.',
    hop: 'Một hộp đầy chìa khoá. Không chiếc nào vừa ổ nào.',
    rem: 'Con mắt nhìn cả ba một lượt, chớp một cái, rồi tự kéo rèm lại.'
  },
  hoi: {
    gio: {
      luke: ['Sòng bạc không bao giờ treo đồng hồ, để người ta quên giờ. Phòng này lại có một cái.', 'Soi cái đồng hồ đi. Kim với bóng của kim đang chỉ hai giờ khác nhau.'],
      leon: ['Có ba thứ nối được: đồng hồ, cái đèn, cụm đá. Mỗi lần một thứ thôi.', 'Nối vòng quay với đồng hồ rồi xoay. Xoay tới mấy giờ thì hỏi Luke.'],
      clevia: ['Mấy ổ khoá bày hết ra trước mắt thế này, em thấy hơi dễ quá.', 'Khoan mở gì đã. Anh Luke soi thử từng ổ xem bên trong có gì.']
    },
    bong: {
      luke: ['Có một chỗ trên tường bị sờ tới mòn, mà chẳng có gì ở đó. Soi khoảng tường giữa cửa với đồng hồ ấy.', 'Bóng của đồng chip với bóng của cụm đá đang lệch nhau. Đưa cả hai về đúng chỗ tường mòn.', 'Anh vẽ phấn lên tường rồi đấy. Kéo hai cái bóng cho lấp vừa cái hình đó.'],
      leon: ['Kéo đèn là bóng chạy. Thứ gần đèn thì bóng chạy nhanh hơn thứ ở xa.', 'Kéo đèn sang phải cho hai cái bóng thẳng hàng. Rồi xoay cụm đá tới khi bóng nó liền một khối.', 'Theo nét phấn trên tường. Đèn trước, cho bóng chạy vào giữa hình. Cụm đá sau, cho mảnh vụn khép lại.'],
      clevia: ['Dòng chữ trên bàn bảo đèn để sai chỗ. Thế để đúng chỗ thì thấy gì?', 'Một hình tròn, bên dưới là một hình loe ra. Cái hình đó em nhìn suốt ngày mà.', 'Hình phấn kia là ổ khoá. Lấp đầy nó bằng bóng là em mở được.']
    },
    khoa: { luke: ['Cái bóng trên tường kìa. Nó thành hình rồi.'], leon: ['Đứng yên đấy. Đừng ai đụng vào đèn nữa.'], clevia: ['Là ổ khoá. Bóng thì cũng là ổ khoá.'] }
  }
};

// ---------- trạng thái ----------
const S = { ai: 'luke', noi: null, gio: 0, x: -.62, goc: 2.3, gioXong: false, thay: new Set(), sai: new Set(), lanSai: 0, hoi: 0, muc: {}, bat: 0, ban: true, xong: false };
// một khoá chung cho mọi phòng: { v: 1, phong: { <tên>: {...} } }, mỗi phòng chỉ ghi phần của mình
const ca = () => { try { return JSON.parse(localStorage.getItem(LUU)) || {}; } catch (e) { return {}; } }, doc = () => (ca().phong || {})[TEN] || {};
const ghi = o => { try { const c = ca(); localStorage.setItem(LUU, JSON.stringify(Object.assign({ v: 1 }, c, { phong: Object.assign({}, c.phong, { [TEN]: o }) }))); } catch (e) {} };

// ---------- tiếng ----------
let AC, TI = {};
const AMTHANH = { tick: 'foley-card-touch', xich: 'mechanical-ratchet-heavy', khoa: 'mechanical-lock-heavy', gio: 'cinematic-metal-big', sai: 'bass-rumble-short', hop: 'shimmer-short-soft', mo: 'cinematic-slam-big', het: 'riser-1s-strong', bam: 'impact-light-hard' };
function moTieng() { if (AC) return; const A = window.AudioContext || window.webkitAudioContext; if (!A) return; AC = new A(); for (const k in AMTHANH) fetch(GOC + 'am/' + AMTHANH[k] + '.mp3').then(r => r.arrayBuffer()).then(b => new Promise((o, e) => AC.decodeAudioData(b, o, e))).then(b => TI[k] = b).catch(() => {}); }
function keu(k, to = .5, cao = 1) { if (!AC || !TI[k]) return; const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = TI[k]; s.playbackRate.value = cao; g.gain.value = to; s.connect(g); g.connect(AC.destination); s.start(); }

// ---------- dựng cảnh ----------
const san = $('#san'), re = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
re.outputEncoding = T.sRGBEncoding; re.toneMapping = T.ACESFilmicToneMapping; re.toneMappingExposure = 1.05; re.shadowMap.enabled = true; re.shadowMap.type = T.PCFSoftShadowMap; re.shadowMap.autoUpdate = false; re.autoClear = false;
san.prepend(re.domElement);
const cv = re.domElement, sc = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, .5, 30); sc.background = new T.Color('#07060B');
{ // ánh phản chiếu cho đồ kim loại
  const e = new T.Scene(), o = (c, s, p) => { const m = new T.Mesh(new T.BoxGeometry(...s), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(1.5) })); m.position.set(...p); e.add(m); };
  e.background = new T.Color('#030208'); o('#dfe8ff', [6, .3, 2], [0, 5, 2]); o('#ff5068', [.4, 4, 3], [-5, 1, 2]); o('#a9c4ff', [.4, 3, 2], [5, 1, 3]);
  const p = new T.PMREMGenerator(re); sc.environment = p.fromScene(e, .03).texture;
}
const veTranh = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 4; return t; };
const vl = (color, roughness = .6, metalness = 0, them) => new T.MeshStandardMaterial(Object.assign({ color, roughness, metalness, envMapIntensity: .5 }, them));
const M = { go: vl('#1b1118', .45, .1), goSang: vl('#33202a', .4, .15), bac: vl('#c9ced8', .28, .85), bacToi: vl('#6c7280', .35, .8), den: vl('#0d0b12', .3, .4), da: vl('#191722', .22, .5), nga: vl('#efe6d8', .55), do: vl('#8e1226', .5) };
const G = (cha = sc, x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); cha.add(g); return g; };
const them = (cha, geo, mat, x = 0, y = 0, z = 0, bong = true) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = bong; m.receiveShadow = bong; cha.add(m); return m; };
const hop = (cha, w, h, d, mat, x, y, z, bong) => them(cha, new T.BoxGeometry(w, h, d), mat, x, y, z, bong), tru = (cha, r1, r2, h, mat, x, y, z, bong, n = 32) => them(cha, new T.CylinderGeometry(r1, r2, h, n), mat, x, y, z, bong);
const co = (c, x, y, s, k) => { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); if (k) { c.moveTo(0, -1); c.lineTo(.68, 0); c.lineTo(0, 1); c.lineTo(-.68, 0); } else { c.moveTo(0, -1); c.bezierCurveTo(.2, -.5, .85, -.15, .8, .3); c.bezierCurveTo(.75, .7, .25, .65, .1, .35); c.lineTo(.3, .95); c.lineTo(-.3, .95); c.lineTo(-.1, .35); c.bezierCurveTo(-.25, .65, -.75, .7, -.8, .3); c.bezierCurveTo(-.85, -.15, -.2, -.5, 0, -1); } c.fill(); c.restore(); };
// tường
const giay = veTranh(512, 512, (c, w) => { c.fillStyle = '#5e0f1d'; c.fillRect(0, 0, w, w); for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${Math.random() < .5 ? '20,0,8' : '255,120,130'},${Math.random() * .05})`; c.fillRect(Math.random() * w, Math.random() * w, 1 + Math.random() * 3, 1); } c.strokeStyle = 'rgba(40,2,12,.55)'; c.lineWidth = 3; for (const [x, y] of [[0, 0], [256, 256], [512, 0], [0, 512], [512, 512]]) { c.beginPath(); c.moveTo(x, y - 236); c.lineTo(x + 236, y); c.lineTo(x, y + 236); c.lineTo(x - 236, y); c.closePath(); c.stroke(); } c.fillStyle = 'rgba(38,2,12,.6)'; for (const [x, y, k] of [[0, 0, 0], [512, 0, 0], [0, 512, 0], [512, 512, 0], [256, 256, 0], [256, 0, 1], [256, 512, 1], [0, 256, 1], [512, 256, 1]]) co(c, x, y, k ? 26 : 48, k); });
giay.wrapS = giay.wrapT = T.RepeatWrapping;
const mTuong = vl('#ffffff', .82, 0, { map: giay, envMapIntensity: .25 });
// uv theo toạ độ thật để mảnh cửa bí mật khớp hoa văn với tường
const manTuong = (x0, y0, w, h) => { const g = new T.PlaneGeometry(w, h), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, (x0 + p.getX(i)) / .62, (y0 + p.getY(i)) / .62); return g; };
them(sc, manTuong(0, 2.6, 12, 5.2), mTuong, 0, 2.6, 0).castShadow = false;
hop(sc, 12, .95, .05, M.go, 0, .47, .02); hop(sc, 12, .05, .09, M.goSang, 0, .97, .04); hop(sc, 12, .16, .14, M.goSang, 0, 4.35, .06); hop(sc, 12, 1.6, .1, M.go, 0, 5.2, .04);
them(sc, new T.PlaneGeometry(12, 12), vl('#120d14', .5, .2), 0, 0, 5).rotation.x = -PI / 2;
// bàn
hop(sc, 3.3, .1, 2.5, M.go, 0, BAN - .06, 1.9); hop(sc, 3.1, .012, 2.3, vl('#16203a', .95), 0, BAN - .005, 1.9); for (const x of [-1.62, 1.62]) hop(sc, .08, .13, 2.56, M.goSang, x, BAN - .05, 1.9);
hop(sc, 3.32, .13, .08, M.goSang, 0, BAN - .05, 3.16);
const chuBan = veTranh(1600, 340, (c, w, h) => { c.fillStyle = '#150d14'; c.fillRect(0, 0, w, h); c.fillStyle = '#efe4d6'; c.textAlign = 'center'; c.font = '600 88px "Cormorant SC",Georgia,serif'; c.fillText('Nhà cái không nói dối.', w / 2, 128); c.fillText('Nhà cái chỉ để đèn sai chỗ.', w / 2, 248); });
them(sc, new T.PlaneGeometry(3.3, .7), new T.MeshBasicMaterial({ map: chuBan, color: '#b9b0b4' }), 0, .34, 3.17, false); hop(sc, 3.3, .7, 2.2, M.go, 0, .34, 2.05);
// đèn trên ray
hop(sc, 2.5, .02, .03, M.bac, .04, BAN + .012, L.z);
const den = G(sc, S.x, 0, L.z); tru(den, .05, .06, .05, M.bacToi, 0, BAN + .035, 0, false); tru(den, .012, .012, .16, M.bac, 0, BAN + .12, 0, false);
const chup = them(den, new T.SphereGeometry(.085, 32, 16, 0, PI, 0, PI), vl('#23262f', .3, .8, { side: T.DoubleSide }), 0, L.y, .012, false);
const bongDen = them(den, new T.SphereGeometry(.032, 16, 12), new T.MeshBasicMaterial({ color: '#fff6e6' }), 0, L.y, 0, false);
{ const h = new T.Sprite(new T.SpriteMaterial({ blending: T.AdditiveBlending, depthWrite: false, opacity: .55, map: veTranh(128, 128, c => { const g = c.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, '#ffe3d2'); g.addColorStop(.3, 'rgba(255,170,150,.35)'); g.addColorStop(1, 'rgba(255,90,90,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }) })); h.scale.setScalar(.62); h.position.set(0, L.y, -.03); den.add(h); den.userData.quang = h; }
const sp = new T.SpotLight('#ffe6d6', 2.2, 7, 1.2, .55, 1.5); sp.position.set(0, L.y, 0); sp.castShadow = true; sp.shadow.mapSize.set(2048, 2048); sp.shadow.camera.near = .12; sp.shadow.camera.far = 6; sp.shadow.bias = -.0006; sp.shadow.radius = 2; sp.target.position.set(0, 1.62, -L.z); den.add(sp, sp.target);
sc.add(new T.HemisphereLight('#3b4a80', '#12040a', .2));
const tren = new T.PointLight('#b9ccff', .6, 4.2, 1.8); tren.position.set(0, 2.9, 3.7); sc.add(tren);
// đồ trang trí có bóng
for (const [x, z, n, m] of [[-1.25, 1.35, 7, M.do], [-1.1, 1.52, 4, M.nga], [1.28, 1.5, 5, M.do]]) for (let i = 0; i < n; i++) tru(sc, .055, .055, .015, i % 3 == 1 ? M.nga : m, x + Math.sin(i * 9) * .006, BAN + .01 + i * .0165, z);
{ const p = [[0, 0], [.05, 0], [.05, .008], [.008, .02], [.008, .16], [.055, .2], [.07, .28], [.055, .36]].map(a => new T.Vector2(...a)); them(sc, new T.LatheGeometry(p, 32), vl('#aebfd8', .08, .2, { side: T.DoubleSide, transparent: true, opacity: .45 }), -.92, BAN, 1.25); }
{ const n = G(sc, 1.12, BAN, 1.25); tru(n, .06, .08, .02, M.bac, 0, .01, 0); tru(n, .012, .016, .3, M.bac, 0, .16, 0); tru(n, .04, .02, .03, M.bac, 0, .31, 0); tru(n, .02, .02, .16, M.nga, 0, .4, 0); }
{ // đèn chùm tắt
  const c = G(sc, 0, 3.95, 1), p = new T.InstancedMesh(new T.OctahedronGeometry(.03).scale(.7, 1.6, .7), vl('#c9d6f2', .08, .5, { envMapIntensity: 1.6 }), 100), o = new T.Object3D(); let i = 0;
  for (const [r, y, n] of [[.78, 0, 48], [.5, .22, 32], [.24, .42, 20]]) { them(c, new T.TorusGeometry(r, .014, 8, 80), M.bac, 0, y, 0, false).rotation.x = PI / 2; for (let k = 0; k < n; k++) { o.position.set(Math.cos(k / n * 2 * PI) * r, y - .07 - (k % 2) * .035, Math.sin(k / n * 2 * PI) * r); o.updateMatrix(); p.setMatrixAt(i++, o.matrix); } }
  c.add(p); tru(c, .012, .012, 1.6, M.bacToi, 0, 1, 0, false);
}
// vòng quay
const RV = .47, vq = G(sc, 0, BAN + .02, 2.62), rv = G(vq); tru(vq, RV + .05, RV + .07, .06, M.goSang, 0, .01, 0, true, 64); them(vq, new T.TorusGeometry(RV + .03, .02, 12, 80), M.bac, 0, .045, 0).rotation.x = PI / 2;
const matVong = veTranh(1024, 1024, (c, w) => { const r = w / 2, n = 24; c.translate(r, r); for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, b = (i + 1) / n * 2 * PI; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, a, b); c.fillStyle = i ? i % 2 ? '#a01a30' : '#100e16' : '#e9e2d6'; c.fill(); c.strokeStyle = '#c4c8d2'; c.lineWidth = 4; c.stroke(); c.save(); c.rotate((a + b) / 2 + PI / 2); c.fillStyle = i ? '#f1ece4' : '#a01a30'; c.font = '700 54px Georgia,serif'; c.textAlign = 'center'; c.fillText((i * 7) % 24, 0, -r + 78); c.restore(); } c.beginPath(); c.arc(0, 0, r * .62, 0, 7); c.fillStyle = '#1d1620'; c.fill(); c.lineWidth = 10; c.strokeStyle = '#c4c8d2'; c.stroke(); for (let i = 0; i < 8; i++) { c.save(); c.rotate(i * PI / 4); c.fillStyle = i % 2 ? '#8e1226' : '#c4c8d2'; co(c, 0, -r * .42, 52, i % 2); c.restore(); } });
tru(rv, RV, RV, .03, [M.bacToi, vl('#fff', .35, .1, { map: matVong }), M.go], 0, .035, 0, true, 64); tru(rv, .05, .085, .08, M.bac, 0, .08, 0); for (let i = 0; i < 4; i++) { const a = i * PI / 2, k = tru(rv, .012, .012, .2, M.bac, Math.cos(a) * .1, .1, Math.sin(a) * .1); k.rotation.set(PI / 2, 0, PI / 2 - a, 'YXZ'); k.rotation.set(0, -a, PI / 2); them(rv, new T.SphereGeometry(.024, 16, 12), M.bac, Math.cos(a) * .2, .1, Math.sin(a) * .2); }
// đồng hồ
const dh = G(sc, 0, 2.83, 0); them(dh, new T.CylinderGeometry(.36, .38, .1, 48), M.goSang, 0, 0, .06).rotation.x = PI / 2; them(dh, new T.TorusGeometry(.345, .022, 12, 64), M.bac, 0, 0, .115);
const matGio = veTranh(512, 512, (c, w) => { c.fillStyle = '#efe6d8'; c.fillRect(0, 0, w, w); c.translate(w / 2, w / 2); for (let i = 0; i < 60; i++) { c.save(); c.rotate(i * PI / 30); c.fillStyle = '#1a1218'; c.fillRect(i % 5 ? -2 : -5, -238, i % 5 ? 4 : 10, i % 5 ? 14 : 30); c.restore(); } c.fillStyle = '#1a1218'; c.font = '700 54px Georgia,serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; [12, 3, 6, 9].forEach((s, i) => c.fillText(s, Math.sin(i * PI / 2) * 172, -Math.cos(i * PI / 2) * 172)); });
them(dh, new T.CircleGeometry(.335, 64), new T.MeshStandardMaterial({ map: matGio, roughness: .6, emissive: '#fff', emissiveMap: matGio, emissiveIntensity: .16 }), 0, 0, .115, false);
const kim = (cha, d, r, m, z) => { const g = G(cha, 0, 0, z), s = new T.Shape(); s.moveTo(-r, -.04); s.lineTo(r, -.04); s.lineTo(r * .8, d * .8); s.lineTo(0, d); s.lineTo(-r * .8, d * .8); g.add(new T.Mesh(new T.ShapeGeometry(s), m)); return g; };
const mKim = new T.MeshBasicMaterial({ color: '#1b1016' }), mKimBong = new T.MeshBasicMaterial({ color: '#0a1a4a' });
const kG = kim(dh, .17, .014, mKim, .13), kP = kim(dh, .27, .009, mKim, .134), bongKim = G(dh, .012, -.012), bG = kim(bongKim, .17, .02, mKimBong, .12), bP = kim(bongKim, .27, .014, mKimBong, .122);
const datKim = (g, p, t) => { g.rotation.z = -t / 720 * 2 * PI; p.rotation.z = -t / 60 * 2 * PI; }; datKim(bG, bP, GIO); them(dh, new T.CircleGeometry(.02, 16), M.do, 0, 0, .14, false);
const canh = G(dh, 0, -.36, .1), nap = hop(canh, .2, .1, .04, M.goSang, 0, 0, 0), tay = G(canh, 0, 0, -.5); hop(tay, .018, .018, .52, M.bacToi, 0, 0, .24, false); tay.visible = false;
const chip = G(tay, 0, 0, .5), dayChip = tru(chip, .003, .003, 1, M.bac, 0, -.5, 0, false, 6), xu = them(chip, new T.CylinderGeometry(.137, .137, .018, 64), [M.nga, vl('#fff', .5, 0, { map: veTranh(256, 256, (c, w) => { c.fillStyle = '#efe6d8'; c.fillRect(0, 0, w, w); c.translate(128, 128); for (let i = 0; i < 8; i++) { c.save(); c.rotate(i * PI / 4); c.fillStyle = '#a01a30'; c.fillRect(-20, -128, 40, 34); c.restore(); } c.beginPath(); c.arc(0, 0, 86, 0, 7); c.lineWidth = 6; c.strokeStyle = '#a01a30'; c.stroke(); c.fillStyle = '#1a1218'; co(c, 0, 0, 48, 0); }) }), M.do], 0, 0, 0); xu.rotation.set(PI / 2, PI / 2, 0, 'XYZ');
const datChip = k => { const d = (2.83 - .36 - CHIP.y) * k; tay.position.z = -.5 + .5 * Math.min(1, k * 2); dayChip.scale.y = Math.max(.001, d); dayChip.position.y = -d / 2; xu.position.y = -d; };
// cụm đá: cắt hình thang của ổ khoá thành mảnh, đặt mỗi mảnh ở một độ sâu dọc theo tia đèn. Đúng góc, đúng đèn thì bóng mới liền.
const TAM = V(DEN + (KX - DEN) * .5, 0, .95), cum = G(sc, TAM.x, 0, TAM.z), nhom = G(cum);
{
  let ds = [[[KX - .19, 1.4], [KX + .19, 1.4], [KX + .085, 1.93], [KX - .085, 1.93]]];
  const cat = (P, n, d) => { const a = [], b = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length], u = p[0] * n[0] + p[1] * n[1] - d, v = q[0] * n[0] + q[1] * n[1] - d; (u >= 0 ? a : b).push(p); if (u * v < 0) { const t = u / (u - v), m = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; a.push(m); b.push(m); } }); return [a, b].filter(x => x.length > 2); };
  for (const [g, x, y] of [[.5, 0, 1.52], [2.2, .02, 1.64], [1.45, -.01, 1.79], [2.75, 0, 1.58]]) ds = ds.flatMap(P => cat(P, [Math.cos(g), Math.sin(g)], (KX + x) * Math.cos(g) + y * Math.sin(g)));
  ds.forEach((P, i) => {
    const z = .95 + (((i * 5) % ds.length) / (ds.length - 1) - .5) * .36, cx = P.reduce((s, p) => s + p[0], 0) / P.length, cy = P.reduce((s, p) => s + p[1], 0) / P.length;
    const mat = k => P.map(p => { const zz = z + k, s = (L.z - zz) / L.z, X = cx + (p[0] - cx) * 1.05, Y = cy + (p[1] - cy) * 1.05; return [DEN + (X - DEN) * s - TAM.x, L.y + (Y - L.y) * s, zz - TAM.z]; });
    const f = mat(.014), b = mat(-.014), v = [], day = (...a) => a.forEach(q => v.push(...q));
    for (let j = 0; j < P.length; j++) { const k = (j + 1) % P.length; if (j > 0 && j < P.length - 1) { day(f[0], f[j], f[j + 1]); day(b[0], b[j + 1], b[j]); } day(f[j], b[j], b[k]); day(f[j], b[k], f[k]); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); const m = them(nhom, g, M.da); m.material = vl('#4a4660', .25, .35, { side: T.DoubleSide }); m.material.shadowSide = T.DoubleSide;
  });
  tru(cum, .15, .17, .04, M.bacToi, 0, BAN + .02, 0); tru(cum, .12, .12, .03, M.go, 0, BAN + .05, 0);
}
// các ổ khoá bày sẵn
const loKhoa = (cha, x, y, z, s = 1) => { const g = G(cha, x, y, z); g.scale.setScalar(s); hop(g, .1, .15, .012, M.bac, 0, 0, 0, false); const d = new T.MeshBasicMaterial({ color: '#050308' }); them(g, new T.CircleGeometry(.02, 20), d, 0, .018, .008, false); const h = new T.Shape(); h.moveTo(-.007, .01); h.lineTo(.007, .01); h.lineTo(.017, -.045); h.lineTo(-.017, -.045); them(g, new T.ShapeGeometry(h), d, 0, 0, .008, false); return g; };
const CX = -1.2, cua = G(sc, CX, 0, 0), RT = new T.WebGLRenderTarget(512, 512, { type: T.HalfFloatType });
for (const x of [-.42, .42]) hop(cua, .09, 2.2, .1, M.goSang, x, 1.1, .04); hop(cua, .93, .1, .12, M.goSang, 0, 2.23, .05);
const trongCua = them(cua, new T.PlaneGeometry(.76, 2.18), new T.MeshBasicMaterial({ map: RT.texture }), 0, 1.09, .03, false); trongCua.visible = false;
const canhCua = G(cua, -.375, 0, .045), mCua = vl('#1a2138', .45, .15); hop(canhCua, .75, 2.18, .035, mCua, .375, 1.09, 0); for (const y of [.62, 1.62]) hop(canhCua, .52, .72, .02, vl('#212b48', .4, .15), .375, y, .022); loKhoa(canhCua, .655, 1.2, .045);
const HX = 1.08, HZ = 2.42, hg = G(sc, HX, BAN, HZ), mHop = vl('#3a1420', .4, .2), kHop = [hop(hg, .42, .02, .28, mHop, 0, .01, 0), hop(hg, .42, .2, .02, mHop, 0, .1, .13), hop(hg, .42, .2, .02, mHop, 0, .1, -.13), hop(hg, .02, .2, .28, mHop, -.2, .1, 0), hop(hg, .02, .2, .28, mHop, .2, .1, 0)]; hg.rotation.y = -.16;
const napHop = G(hg, 0, .2, -.14); kHop.push(hop(napHop, .44, .035, .3, mHop, 0, .015, .14)); loKhoa(hg, 0, .12, .148, .8);
const chiaG = G(hg); for (let i = 0; i < 16; i++) { const k = G(chiaG, Math.sin(i * 7.3) * .13, .045 + i * .009, Math.cos(i * 4.1) * .07); k.rotation.set(Math.sin(i * 3) * .4, i * 2.1, Math.cos(i * 5) * .4); them(k, new T.TorusGeometry(.02, .006, 8, 16), M.bac, 0, 0, 0, false); hop(k, .07, .009, .009, M.bac, .05, 0, 0, false); hop(k, .009, .022, .009, M.bac, .08, -.012, 0, false); }
const RX = 1.2, RY = 1.78, rem = G(sc, RX, RY, 0), RW = .66, RH = .92; for (const x of [-1, 1]) hop(rem, .06, RH + .1, .08, M.goSang, x * RW / 2, 0, .03); for (const y of [-1, 1]) hop(rem, RW + .06, .06, .08, M.goSang, 0, y * RH / 2, .03);
const thanhRem = tru(rem, .016, .016, RW + .2, M.bac, 0, RH / 2 + .03, .13); thanhRem.rotation.z = PI / 2; hop(rem, RW, RH, .01, new T.MeshBasicMaterial({ color: '#060309' }), 0, 0, .012, false);
const mRem = vl('#27365f', .85, 0, { side: T.DoubleSide }), vaiG = [-1, 1].map(d => { const w = RW / 2 + .04, g = new T.PlaneGeometry(w, RH + .06, 60, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) / w + .5) * PI * 9) * .017); g.translate(-d * w / 2, 0, 0); g.computeVertexNormals(); const q = G(rem, d * w, 0, .115); them(q, g, mRem); return q; });
const oRem = G(rem, 0, -.02, .16); loKhoa(oRem, 0, 0, 0); them(oRem, new T.TorusGeometry(.036, .009, 8, 24, PI), M.bac, 0, .075, 0, false);
const mat = G(rem, 0, 0, .03), trong = new T.Shape(); trong.moveTo(-.27, 0); trong.quadraticCurveTo(0, .27, .27, 0); trong.quadraticCurveTo(0, -.27, -.27, 0); them(mat, new T.ShapeGeometry(trong, 24), new T.MeshBasicMaterial({ color: '#e8dcd6' }), 0, 0, 0, false);
const trongMat = G(mat, 0, 0, .004); them(trongMat, new T.CircleGeometry(.115, 40), new T.MeshBasicMaterial({ map: veTranh(256, 256, (c, w) => { const g = c.createRadialGradient(128, 128, 20, 128, 128, 128); g.addColorStop(0, '#ff8494'); g.addColorStop(.5, '#d01c38'); g.addColorStop(1, '#3a0410'); c.fillStyle = g; c.fillRect(0, 0, w, w); c.strokeStyle = 'rgba(60,0,12,.6)'; c.lineWidth = 2; for (let i = 0; i < 60; i++) { c.beginPath(); c.moveTo(128, 128); c.lineTo(128 + Math.cos(i * PI / 30) * 128, 128 + Math.sin(i * PI / 30) * 128); c.stroke(); } }) }), 0, 0, 0, false); const dongTu = them(trongMat, new T.CircleGeometry(.05, 32), new T.MeshBasicMaterial({ color: '#0a0206' }), 0, 0, .002, false); dongTu.scale.x = .34;
// chỗ tường mòn, chỉ vòng soi mới thấy
const mon = them(sc, new T.PlaneGeometry(.95, 1.15), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, map: veTranh(512, 620, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(240,214,205,.5)'); g.addColorStop(1, 'rgba(240,214,205,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) { const a = i * 2.4 + .4, r = 50 + i * 17; c.save(); c.translate(w / 2 + Math.cos(a) * r * .8, h / 2 + Math.sin(a) * r * 1.15); c.rotate(Math.sin(i * 5) * .7); c.scale(i % 2 ? -1.15 : 1.15, 1.15); c.globalAlpha = .34 + (i % 3) * .12; c.strokeStyle = c.fillStyle = '#ffe9e0'; c.lineCap = 'round'; c.beginPath(); c.ellipse(0, 18, 27, 31, 0, 0, 7); c.fill(); for (const [x, y, x2, y2, l] of [[-19, -4, -27, -48, 12], [-6, -10, -9, -66, 13], [8, -10, 10, -62, 13], [20, -3, 28, -44, 11], [22, 26, 50, 4, 13]]) { c.lineWidth = l; c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke(); } c.restore(); } }) }), KX, 1.7, .006, false);
const THAT = [bongKim, mon], GIA = [kG, kP, cua, ...vaiG, oRem, thanhRem]; // trong vòng soi: hiện THAT, giấu GIA
THAT.forEach(o => o.visible = false);
// cửa thật
const PW = .86, PY0 = .99, PY1 = 2.45, sangSau = them(sc, new T.PlaneGeometry(PW, PY1 - PY0), new T.MeshBasicMaterial({ color: new T.Color('#fff3e8').multiplyScalar(3) }), KX, (PY0 + PY1) / 2, .004, false), canhThat = G(sc, KX - PW / 2, (PY0 + PY1) / 2, .01), tamThat = them(canhThat, manTuong(KX, (PY0 + PY1) / 2, PW - .012, PY1 - PY0 - .012), mTuong, PW / 2, 0, 0); tamThat.castShadow = false;
const hinhO = new T.Shape(); hinhO.moveTo(-.19, -.6); hinhO.lineTo(.19, -.6); hinhO.lineTo(.085, -.17); hinhO.absarc(0, 0, .2, -1.15, PI + 1.15, false); hinhO.lineTo(-.085, -.17);
const oSang = them(canhThat, new T.ShapeGeometry(hinhO, 40), new T.MeshBasicMaterial({ color: new T.Color('#fff3e8').multiplyScalar(3), transparent: true, opacity: 0 }), PW / 2, 2 - (PY0 + PY1) / 2, .004, false);
canhThat.visible = sangSau.visible = false;
// nét phấn chỉ chỗ bóng phải khớp vào: hiện khi hỏi tới gợi ý cuối, hoặc xoay mãi chưa ra
const phan = new T.Line(new T.BufferGeometry().setFromPoints(hinhO.getPoints(40).concat(hinhO.getPoints(40)[0]).map(p => V(p.x * 1.06, p.y * 1.03 + .01, 0))), new T.LineBasicMaterial({ color: new T.Color('#ffe9e0').multiplyScalar(1.6), transparent: true, opacity: 0 })); phan.position.set(KX, 2, .012); phan.visible = false; sc.add(phan);
let quayBong = 0;
function hienPhan() { if (phan.visible) return; phan.visible = true; keu('hop', .5); chay(900, t => phan.material.opacity = t * .85); }
// xích
const NX = 90, xich = new T.InstancedMesh(new T.TorusGeometry(.021, .0062, 8, 18).scale(1.5, 1, 1), M.bac, NX); xich.count = 0; xich.frustumCulled = false; sc.add(xich);
const dichXich = () => S.noi === 'gio' ? V(.2, 2.56, .16) : S.noi === 'den' ? V(S.x, BAN + .07, L.z + .05) : V(TAM.x, BAN + .05, TAM.z + .15);
let dai = 0;
function veXich() {
  if (!S.noi) { xich.count = 0; return; }
  const a = V(0, BAN + .13, 2.62), b = dichXich(), m = a.clone().lerp(b, .5); m.x += S.noi === 'gio' ? .75 : .22; m.y += S.noi === 'gio' ? -.1 : .22;
  const c = new T.QuadraticBezierCurve3(a, m, b), n = Math.min(NX, Math.ceil(c.getLength() / .05)), o = new T.Object3D(); xich.count = Math.floor(n * dai);
  for (let i = 0; i < xich.count; i++) { const t = (i + .5) / n, d = c.getTangentAt(t); o.position.copy(c.getPointAt(t)); o.quaternion.setFromUnitVectors(V(1, 0, 0), d); o.rotateX(i % 2 * PI / 2 + .5); o.updateMatrix(); xich.setMatrixAt(i, o.matrix); }
  xich.instanceMatrix.needsUpdate = true;
}

// ---------- vòng soi ----------
const soi = { bat: false, x: 0, y: 0, r: 70, rt: new T.WebGLRenderTarget(320, 320, { type: T.HalfFloatType }), o: null, tu: 0 };
const camQ = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), scQ = new T.Scene(), quad = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({
  transparent: true, depthTest: false, uniforms: { t: { value: soi.rt.texture } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec2 v;uniform sampler2D t;void main(){vec2 p=v*2.-1.;float r=length(p);if(r>1.)discard;vec3 c=texture2D(t,v).rgb;c=mix(c,vec3(dot(c,vec3(.3,.59,.11)))*vec3(.75,.95,1.45),.5)*1.35+vec3(.004,.008,.02);
  float g=smoothstep(.9,.96,r)*(1.-smoothstep(.985,1.,r));c=mix(c,vec3(.8,1.05,1.9),g);gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <encodings_fragment>
  }` }));
scQ.add(quad);
let W = 1, H = 1, lechY = 0; // lechY: dời khung hình xuống cho bàn sát mép dưới
const VAT = { gio: [dh, 0, 0, .1, .42], cua: [cua, 0, 1.3, .05, .5], hop: [hg, 0, .12, 0, .26], rem: [rem, 0, 0, .1, .42], tuong: [sc, KX, 1.7, 0, .36] };
const chieu = v => { v.project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; };
const viTri = ([o, x, y, z]) => chieu(o.localToWorld(V(x, y, z)));
const met = () => { const a = chieu(V(0, 1.7, 0)), b = chieu(V(1, 1.7, 0)); return b[0] - a[0]; };
function doiSoi(e) { const t = e.pointerType !== 'mouse'; soi.x = Math.max(0, Math.min(W, e.x)); soi.y = Math.max(soi.r * .4, e.y - (t ? soi.r * .75 : 0)); soi.bat = true; S.ban = true; let tot = null, d0 = 1e9; const m = met(); for (const k in VAT) { const p = viTri(VAT[k]), d = Math.hypot(p[0] - soi.x, p[1] - soi.y); if (d < VAT[k][4] * m * .85 && d < d0) { d0 = d; tot = k; } } if (tot !== soi.o) { soi.o = tot; soi.tu = performance.now(); } }

// ---------- vẽ ----------
function veHinh() {
  re.setRenderTarget(null); re.setViewport(0, 0, W, H); re.setScissorTest(false); re.clear(); re.render(sc, cam);
  if (soi.bat && S.ai === 'luke') {
    const r = soi.r, an = GIA.map(o => o.visible); THAT.forEach(o => o.visible = true); GIA.forEach(o => o.visible = false); mHop.transparent = true; mHop.opacity = .16; mHop.depthWrite = false;
    trongMat.position.x = Math.max(-.09, Math.min(.09, (soi.x - viTri(VAT.rem)[0]) / 700)); cam.setViewOffset(W, H, soi.x - r, soi.y - r + lechY, 2 * r, 2 * r); re.setRenderTarget(soi.rt); re.clear(); re.render(sc, cam); cam.setViewOffset(W, H, 0, lechY, W, H); re.setRenderTarget(null);
    THAT.forEach(o => o.visible = false); GIA.forEach((o, i) => o.visible = an[i]); mHop.transparent = false; mHop.opacity = 1; mHop.depthWrite = true;
    re.setViewport(soi.x - r, H - soi.y - r, 2 * r, 2 * r); re.render(scQ, camQ); re.setViewport(0, 0, W, H);
  }
}
const TW = new Set(), chay = (ms, f, e = t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2) => new Promise(o => { const t0 = performance.now(), w = n => { const k = Math.min(1, (n - t0) / ms); f(e(Math.max(0, k))); S.ban = true; if (k >= 1) { TW.delete(w); o(); } }; TW.add(w); }), cho = ms => new Promise(o => setTimeout(o, ms));
function capNhat() { den.position.x = S.x; nhom.rotation.y = S.goc; datKim(kG, kP, S.gio); veXich(); re.shadowMap.needsUpdate = true; S.ban = true; }
let lan = 0;
function vong(n) {
  requestAnimationFrame(vong); TW.forEach(f => f(n));
  if (S.bat && !S.xong && soi.bat && soi.o && S.ai === 'luke' && n - soi.tu > 450) { const k = soi.o; soi.tu = Infinity; if (!(k === 'gio' && S.gioXong)) { S.thay.add(k); noi('luke', LOI.soi[k]); } }
  if (S.ban) { S.ban = false; veHinh(); datNeo(); lan++; }
  datChi(n);
}
function doCo() {
  W = san.clientWidth; H = san.clientHeight; re.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); re.setSize(W, H, false); cam.aspect = W / H; cam.clearViewOffset(); cam.updateProjectionMatrix();
  const h = V(0, .13, 1).normalize(), P = [V(-1.62, 3.3, 0), V(1.62, 3.3, 0), V(-1.6, .02, 3.17), V(1.6, .02, 3.17)]; let a = 4, b = 30;
  for (let i = 0; i < 24; i++) { const d = (a + b) / 2; cam.position.copy(h).multiplyScalar(d).add(V(0, 1.62, 1)); cam.lookAt(0, 1.62, 1); cam.updateMatrixWorld(); P.every(p => { const q = p.clone().project(cam); return Math.abs(q.x) < .98 && Math.abs(q.y) < .97; }) ? b = d : a = d; }
  { let y = 1; for (const p of P) y = Math.min(y, p.clone().project(cam).y); lechY = -(y + .97) / 2 * H; cam.setViewOffset(W, H, 0, lechY, W, H); }
  soi.r = Math.max(62, Math.min(120, Math.min(W, H) * .17)); const k = Math.min(devicePixelRatio || 1, 2) * soi.r * 2; soi.rt.setSize(k, k); S.ban = true;
}

// ---------- nút trên cảnh ----------
const NEO = {};
const taoNeo = (k, ten, khoa, cho) => { const b = document.createElement('button'); b.className = 'neo' + (khoa ? ' khoa' : ''); b.setAttribute('aria-label', ten); b.innerHTML = khoa ? '<svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="22"/></svg>' : ''; b.hidden = true; san.append(b); NEO[k] = { b, khoa, cho }; return b; };
for (const [k, t, f] of [['gio', 'Đồng hồ', () => V(0, 2.83, .13)], ['den', 'Đèn', () => V(S.x, L.y - .04, L.z)], ['da', 'Cụm đá', () => V(TAM.x, 1.26, TAM.z)]]) taoNeo('n-' + k, 'Nối xích với ' + t, 0, f).onclick = () => noiXich(k);
for (const [k, t, f] of [['cua', 'Ổ khoá trên cửa', () => V(CX + .28, 1.2, .1)], ['hop', 'Ổ khoá trên hộp', () => hg.localToWorld(V(0, .12, .15))], ['rem', 'Ổ khoá trên rèm', () => V(RX, RY - .02, .17)], ['bong', 'Ổ khoá bằng bóng', () => V(KX, 1.85, .01)]]) {
  const b = taoNeo('k-' + k, t, 1, f); let h = 0; const tha = () => { clearTimeout(h); if (b.classList.contains('giu')) { b.classList.remove('giu'); if (!S.khoa) noi('clevia', 'Giữ tay lâu hơn chút để mở.'); } };
  const giu = () => { if (S.khoa) return; if (S.sai.has(k)) return noi('clevia', 'Ổ này giả rồi, em không mở lại đâu.'); b.classList.add('giu'); keu('bam', .4); h = setTimeout(() => { S.khoa = 1; b.classList.remove('giu'); mo(k); }, 950); };
  b.onpointerdown = e => { e.preventDefault(); giu(); }; b.onpointerup = b.onpointerleave = b.onpointercancel = tha; b.oncontextmenu = e => e.preventDefault(); b.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) giu(); }; b.onkeyup = tha;
}
const khop = () => S.gioXong && Math.abs(S.x - DEN) < .004 && Math.abs(gan(S.goc)) < .01, gan = a => Math.atan2(Math.sin(a), Math.cos(a));
function datNeo() { for (const k in NEO) { const { b, khoa, cho } = NEO[k], hien = !!S.bat && !S.xong && !S.khoa && (khoa ? S.ai === 'clevia' && (k !== 'k-bong' || khop()) : S.ai === 'leon' && !(k === 'n-gio' && S.gioXong)); b.hidden = !hien; if (hien) { const p = chieu(cho()); b.style.transform = `translate(${p[0]}px,${p[1]}px)`; b.classList.toggle('noi', k === 'n-' + S.noi); } } }

// chỉ cách xoay vòng quay: chấm sáng chạy vòng tròn, tắt khi người chơi đã tự xoay được một đoạn
const chi = document.createElement('div'); chi.className = 'chi'; chi.hidden = true; chi.innerHTML = '<svg width="1" height="1"><path/></svg><i></i><p>Giữ và kéo tròn vòng quay</p>'; san.append(chi);
let daXoay = 0;
function datChi(n) {
  const hien = !!S.bat && !S.xong && !S.khoa && !!S.noi && daXoay < 1.6; chi.hidden = !hien; if (!hien) return;
  const c = chieu(V(0, BAN + .06, 2.62)), rx = (chieu(V(RV, BAN + .06, 2.62))[0] - c[0]) * 1.22, ry = (chieu(V(0, BAN + .06, 2.62 + RV))[1] - c[1]) * 1.3, d = a => [c[0] + Math.cos(a) * rx, c[1] + Math.sin(a) * ry];
  const p = []; for (let a = -.5; a <= 3.7; a += .1) p.push(d(a).map(x => x.toFixed(1)).join(' ')); const mui = (a, s) => { const q = d(a), t = Math.atan2(Math.cos(a) * ry, -Math.sin(a) * rx) + (s < 0 ? PI : 0); return [2.5, -2.5].map(k => `M${q[0]} ${q[1]}L${q[0] + Math.cos(t + k) * 13} ${q[1] + Math.sin(t + k) * 13}`).join(''); };
  chi.querySelector('path').setAttribute('d', 'M' + p.join('L') + mui(3.7, 1) + mui(-.5, -1)); const q = d(1.6 + 1.9 * Math.sin(n / 620)); chi.querySelector('i').style.cssText = `left:${q[0]}px;top:${q[1]}px`; chi.querySelector('p').style.cssText = `left:${c[0]}px;top:${c[1] + ry + 16}px`;
}
// ---------- lời, chọn người ----------
function noi(ai, chu) { const p = $('#loi p'); p.textContent = ''; if (ai) { const b = document.createElement('b'); b.textContent = NGUOI[ai][0] + ': '; b.style.color = NGUOI[ai][2]; p.append(b); } p.append(chu); }
const anh = a => `url(${GOC}anh/card-${a}.webp)`;
for (const a in NGUOI) { const b = document.createElement('button'), [t, v, c] = NGUOI[a]; b.dataset.a = a; b.style.cssText = `background-image:${anh(a)};--c:${c}`; b.innerHTML = `<span><b>${t}</b>${v}</span>`; b.onclick = () => chon(a); $('#nguoi').append(b); }
document.querySelectorAll('dt[data-a]').forEach(d => d.style.backgroundImage = anh(d.dataset.a));
function chon(a, im) { S.ai = a; soi.bat = false; soi.o = null; document.querySelectorAll('#nguoi button').forEach(b => b.setAttribute('aria-pressed', b.dataset.a === a)); $('#hoi').textContent = 'Hỏi ' + NGUOI[a][0]; if (!im && S.bat && !S.khoa) { keu('tick', .5); noi(a, { luke: 'Kéo ngón tay trên màn hình, anh soi cho.', leon: S.noi ? 'Đang nối rồi. Xoay vòng quay đi, hoặc chọn món khác.' : 'Chọn một món để nối với vòng quay.', clevia: S.sai.size === 3 ? khop() ? 'Còn đúng ổ này. Giữ tay lên cái bóng đi.' : 'Ba ổ kia giả hết rồi. Phải còn một ổ nữa, mà chưa thấy đâu.' : 'Em mở được đúng một ổ. Chắc rồi hẵng giữ tay.' }[a]); } S.ban = true; }
$('#hoi').onclick = () => { if (!S.bat || S.khoa) return; const g = khop() ? 'khoa' : S.gioXong ? 'bong' : 'gio', ds = LOI.hoi[g][S.ai], k = g + S.ai, i = Math.min(S.muc[k] || 0, ds.length - 1); S.muc[k] = i + 1; S.hoi++; if (g === 'bong' && i === 2) hienPhan(); noi(S.ai, ds[i]); };

// ---------- vòng quay ----------
function noiXich(k) { if (S.khoa) return; S.noi = k; dai = 0; if (daXoay < 1.6) daXoay = 0; keu('xich', .6); chay(420, t => { dai = t; veXich(); }); noi('leon', LOI.noi[k]); }
let nac = 0;
function xoay(d) { // d: góc xoay thêm, dương là theo chiều kim đồng hồ
  if (S.khoa) return; S.vong = (S.vong || 0) + d; if (S.noi) daXoay += Math.abs(d); if (!S.gioXong && (S.noi === 'den' || S.noi === 'da') && (quayBong += Math.abs(d)) > 14) { quayBong = -20; noi('luke', 'Khoan, còn thiếu một cái bóng nữa nên chưa ghép được đâu. Lo cái đồng hồ trước đã.'); }
  if (S.gioXong && !khop() && (quayBong += Math.abs(d)) > 16 && !phan.visible) { hienPhan(); noi('luke', 'Để anh vẽ phấn lên tường cho dễ nhìn. Kéo hai cái bóng lấp vừa cái hình đó.'); } rv.rotation.y = -S.vong; const n = Math.floor(S.vong / (PI / 15)); if (n !== nac) { nac = n; keu('tick', .22, .9 + Math.random() * .2); }
  if (S.noi === 'gio') { S.phut = (S.phut === undefined ? S.gio : S.phut) + d / (2 * PI) * 150; S.gio = ((Math.round(S.phut / 5) * 5) % 720 + 720) % 720; }
  if (S.noi === 'den') S.x = Math.max(-.95, Math.min(1.05, S.x + d / (2 * PI) * 1.3)); if (S.noi === 'da') S.goc -= d * .5;
  capNhat();
}
let vuaKhop = false;
async function thaVong() {
  if (S.khoa) return;
  if (S.noi === 'gio' && S.gio === GIO && !S.gioXong) return dungGio();
  if (S.noi === 'den' && Math.abs(S.x - DEN) < .07) { const a = S.x; await chay(160, t => { S.x = a + (DEN - a) * t; capNhat(); }); }
  if (S.noi === 'da' && Math.abs(gan(S.goc)) < .18) { const a = gan(S.goc); await chay(160, t => { S.goc = a * (1 - t); capNhat(); }); S.goc = 0; }
  const k = khop(); if (k && !vuaKhop) { keu('hop', .9); noi('luke', 'Khoan, đừng xoay nữa. Nhìn cái bóng trên tường kìa.'); } else if (!k && !vuaKhop && S.gioXong && (S.noi === 'den' || S.noi === 'da')) { if (S.noi === 'den' && S.x === DEN) { keu('khoa', .4); noi('leon', 'Hai cái bóng thẳng hàng rồi. Hình thì vẫn còn vỡ.'); } if (S.noi === 'da' && S.goc === 0) { keu('khoa', .4); noi('leon', 'Cụm đá khựng lại một nấc ở góc này.'); } } vuaKhop = k; S.ban = true;
}
async function dungGio() {
  S.khoa = 1; S.ban = true; keu('khoa', .8); await cho(350); keu('gio', .7); S.noi = null; veXich(); tay.visible = true; noi('', 'Tám giờ hai mươi. Đồng hồ thả xuống một đồng chip trên sợi dây.');
  await chay(1300, t => { datChip(t); re.shadowMap.needsUpdate = true; }); keu('bam', .6); S.gioXong = true; quayBong = 0; S.khoa = 0; capNhat();
}

// ---------- mở khoá ----------
async function mo(k) {
  keu('khoa', 1); S.ban = true; if (k === 'bong') return thoat(); S.sai.add(k); S.lanSai++; await cho(300);
  const bong = f => t => { f(t); re.shadowMap.needsUpdate = true; };
  if (k === 'cua') { trongCua.visible = true; const f = t => { canhCua.rotation.y = -1.9 * t; }; const chup = () => { cam.updateMatrixWorld(); const a = cam.aspect; cam.clearViewOffset(); cam.aspect = .35; cam.updateProjectionMatrix(); re.setRenderTarget(RT); re.clear(); trongCua.visible = false; re.render(sc, cam); trongCua.visible = true; re.setRenderTarget(null); cam.aspect = a; cam.setViewOffset(W, H, 0, lechY, W, H); }; keu('sai', .8); f(.6); chup(); f(0); await chay(1300, bong(f)); noi('', LOI.sai.cua); await cho(3400); keu('mo', .5); await chay(380, bong(t => f(1 - t))); trongCua.visible = false; }
  if (k === 'hop') { const f = t => { napHop.rotation.x = -1.7 * t; chiaG.position.y = .1 * t; }; keu('hop', .7); await chay(800, bong(f)); noi('', LOI.sai.hop); await cho(3200); keu('bam', .7); await chay(300, bong(t => f(1 - t))); }
  if (k === 'rem') { const f = t => { vaiG.forEach(v => v.scale.x = 1 - .82 * t); oRem.visible = t < .05; }; trongMat.position.x = 0; keu('sai', .9); await chay(900, bong(f)); for (const x of [-.09, .02, .09]) { const a = trongMat.position.x; await chay(260, t => trongMat.position.x = a + (x - a) * t); await cho(300); } noi('', LOI.sai.rem); await cho(1200); await chay(110, t => mat.scale.y = 1 - .97 * t); await chay(150, t => mat.scale.y = .03 + .97 * t); await cho(1200); await chay(500, bong(t => f(1 - t))); }
  await cho(500); noi('', S.sai.size === 3 ? 'Cả ba ổ đều là giả. Ổ thật chưa hiện ra. Nhờ Luke soi quanh phòng, rồi Leon kéo thử mấy món đồ xem.' : 'Ổ này là giả, đường ra không ở đây. Căn phòng trả lại cho Clevia một lần mở.'); NEO['k-' + k].b.classList.add('gia'); NEO['k-' + k].b.setAttribute('aria-label', NEO['k-' + k].b.getAttribute('aria-label') + ' (giả)'); keu('bam', .6); S.khoa = 0; S.ban = true;
}
async function thoat() {
  S.xong = true; phan.visible = false; const giay = Math.round((performance.now() - S.bat) / 1000), c = doc(); noi('clevia', 'Mở được rồi.');
  canhThat.visible = true; oSang.visible = true; const i0 = sp.intensity; await chay(900, t => oSang.material.opacity = t); keu('khoa', 1, .7);
  await chay(700, t => { sp.intensity = i0 * (1 - t * .93); bongDen.material.color.setScalar(1 - t * .8); den.userData.quang.material.opacity = .55 * (1 - t); }); keu('mo', .9); sangSau.visible = true; await cho(350); keu('het', .6);
  const p0 = cam.position.clone(), p1 = V(KX, 1.75, 1.1), n0 = V(0, 1.62, 1), n1 = V(KX, 1.72, 0); chay(1700, t => { canhThat.rotation.y = -1.75 * t; }); await cho(500);
  chay(1100, t => $('#ra').style.opacity = t * t).then(() => {}); await chay(1300, t => { cam.position.lerpVectors(p0, p1, t); cam.lookAt(n0.clone().lerp(n1, t)); }, t => t * t);
  ghi({ xong: true, lan: (c.lan || +c.xong || 0) + 1, giay: Math.min(c.giay || 1e9, giay), sai: [...new Set([...(c.sai || []), ...S.sai])] });
  const g = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  $('#het .so').innerHTML = [[g(giay), 'thời gian'], [S.lanSai, 'lần mở nhầm'], [S.thay.size + '/5', 'chỗ bất thường Luke thấy'], [S.hoi, 'lần hỏi gợi ý']].map(a => `<div><b>${a[0]}</b><span>${a[1]}</span></div>`).join(''); $('#het').hidden = false; $('#lai').focus();
}
$('#lai').onclick = () => {
  daXoay = quayBong = 0; phan.visible = false; phan.material.opacity = 0; Object.assign(S, { noi: null, gio: 0, phut: undefined, x: -.62, goc: 2.3, gioXong: false, lanSai: 0, hoi: 0, muc: {}, khoa: 0, xong: false, bat: performance.now() }); S.thay.clear(); S.sai.clear(); document.querySelectorAll('.gia').forEach(b => { b.classList.remove('gia'); b.setAttribute('aria-label', b.getAttribute('aria-label').replace(' (giả)', '')); }); vuaKhop = false; tay.visible = false; canhThat.visible = sangSau.visible = false; canhThat.rotation.y = 0; oSang.material.opacity = 0; sp.intensity = 2.2; bongDen.material.color.set('#fff6e6'); den.userData.quang.material.opacity = .55; $('#ra').style.opacity = 0; $('#het').hidden = true; doCo(); capNhat(); chon('luke');
};

// ---------- tay, chuột, phím ----------
let keo = null; const goc = e => { const c = chieu(V(0, BAN + .06, 2.62)), a = chieu(V(RV, BAN + .06, 2.62)), b = chieu(V(0, BAN + .06, 2.62 + RV)), rx = a[0] - c[0], ry = b[1] - c[1], x = (e.x - c[0]) / rx, y = (e.y - c[1]) / ry; return [Math.atan2(y, x), Math.hypot(x, y)]; };
const toaDo = e => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, pointerType: e.pointerType }; };
cv.addEventListener('pointerdown', e => { if (!S.bat || S.xong) return; const p = toaDo(e), [a, r] = goc(p); try { cv.setPointerCapture(e.pointerId); } catch (x) {} if (r < 1.3) { keo = { a }; soi.bat = false; if (!S.noi && !S.khoa) noi('', 'Vòng quay xoay trơn, chưa kéo theo thứ gì.'); } else { keo = { soi: 1 }; if (S.ai === 'luke') doiSoi(p); } });
cv.addEventListener('pointermove', e => { if (!S.bat || S.xong) return; const p = toaDo(e); if (keo && keo.a !== undefined) { const [a, r] = goc(p); if (r > .12) xoay(gan(a - keo.a)); keo.a = a; } else if (S.ai === 'luke' && (keo || e.pointerType === 'mouse')) { if (!keo && goc(p)[1] < 1.2) { if (soi.bat) { soi.bat = false; S.ban = true; } return; } doiSoi(p); } });
const tha = () => { if (keo && keo.a !== undefined) thaVong(); keo = null; }; cv.addEventListener('pointerup', tha); cv.addEventListener('pointercancel', tha);
cv.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && !keo && soi.bat) { soi.bat = false; soi.o = null; S.ban = true; } });
let hPhim = 0; cv.addEventListener('wheel', e => { if (!S.bat || S.xong) return; e.preventDefault(); xoay(Math.max(-.3, Math.min(.3, e.deltaY / 400))); clearTimeout(hPhim); hPhim = setTimeout(thaVong, 350); }, { passive: false }); addEventListener('keydown', e => { if (!S.bat || S.xong) return; const i = '123'.indexOf(e.key); if (i >= 0 && e.key) chon(Object.keys(NGUOI)[i]); if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); xoay((e.key === 'ArrowLeft' ? -1 : 1) * PI / 15); clearTimeout(hPhim); hPhim = setTimeout(thaVong, 350); } });
if (new URLSearchParams(location.search).has('game')) document.querySelectorAll('.ve').forEach(a => a.hidden = false); // mở từ sảnh game thì có đường về
document.addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('dblclick', e => e.preventDefault());
$('#vao').onclick = () => { moTieng(); if (AC) AC.resume(); S.bat = performance.now(); $('#mo').style.opacity = 0; setTimeout(() => $('#mo').hidden = true, 500); chon('luke', 1); noi('luke', 'Sòng bạc không bao giờ treo đồng hồ. Thế mà phòng này có một cái.'); S.ban = true; };
new ResizeObserver(() => { if (!S.xong) { doCo(); } }).observe(san);
chon('luke', 1); doCo(); capNhat(); requestAnimationFrame(vong);
(document.fonts ? Promise.race([document.fonts.load('600 88px "Cormorant SC"', 'Nhà cái để đèn sai chỗ'), cho(2500)]) : Promise.resolve()).catch(() => {}).then(() => { const c = chuBan.image.getContext('2d'); c.fillStyle = '#150d14'; c.fillRect(0, 0, 1600, 340); c.fillStyle = '#efe4d6'; c.fillText('Nhà cái không nói dối.', 800, 128); c.fillText('Nhà cái chỉ để đèn sai chỗ.', 800, 248); chuBan.needsUpdate = true; S.ban = true; $('#vao').disabled = false; $('#vao').textContent = 'Vào phòng'; });
window.PHONG = { S, NEO, goc, chieu, V, VAT, viTri, khop, lan: () => lan }; // cho máy thử
}
