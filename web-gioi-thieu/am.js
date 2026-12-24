// Nhạc: bản phonk 138 BPM tự tổng hợp, hoặc tệp người xem chọn trên máy họ
const Am = (() => {
let ac, loc, an, mst, on_, meo, chay = false, buoc = 0, ke = 0, hen, nguon = null, tep = null; const td = new Uint8Array(64), R = Math.random;
const mo = () => { ac = new (window.AudioContext || window.webkitAudioContext)(); mst = ac.createGain(); loc = ac.createBiquadFilter(); loc.type = 'lowpass'; loc.Q.value = 1.4; loc.frequency.value = 18000; const cp = ac.createDynamicsCompressor(); an = ac.createAnalyser(); an.fftSize = 128; an.smoothingTimeConstant = .5; mst.gain.value = .55; mst.connect(loc).connect(cp).connect(an).connect(ac.destination);
  const n = ac.sampleRate / 2, d = (on_ = ac.createBuffer(1, n, ac.sampleRate)).getChannelData(0); for (let i = 0; i < n; i++) d[i] = R() * 2 - 1; meo = ac.createWaveShaper(); const c = new Float32Array(257); for (let i = 0; i < 257; i++) c[i] = Math.tanh((i / 128 - 1) * 3.5); meo.curve = c; meo.connect(mst); };
const env = (g, t, v, d) => { g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); };
const tieng = (k, f, t, v, d, ra, f2) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = k; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + .09); env(g, t, v, d); o.connect(g).connect(ra); o.start(t); o.stop(t + d); };
const on = (t, v, d, hp) => { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = on_; f.type = 'highpass'; f.frequency.value = hp; env(g, t, v, d); s.connect(f).connect(g).connect(mst); s.start(t, R() * .2, d); };
const _ = null, CB = [12, _, 12, _, 15, 12, _, 10, _, 12, _, 7, 10, _, 7, _, 12, _, 12, _, 17, 15, _, 12, _, 15, _, 10, 12, _, 10, 7], BS = [0, 0, -4, -2];
const nhip = () => { while (ke < ac.currentTime + .14) { const i = buoc % 64, s = i % 16, n = CB[buoc % 32]; if ([0, 6, 10].includes(s)) tieng('sine', 165, ke, 1, .3, meo, 48); if ([0, 3, 6, 10, 13].includes(s)) tieng('sine', 55 * 2 ** (BS[i >> 4] / 12), ke, .7, .24, meo); if (s == 4 || s == 12) on(ke, .55, .16, 1400); if (s % 2 == 0) on(ke, s % 4 == 2 ? .24 : .12, .05, 7500); if (n != null) { const f = 220 * 2 ** (n / 12); tieng('square', f, ke, .13, .22, mst); tieng('square', f * 1.48, ke, .09, .16, mst); } ke += 60 / 138 / 4; buoc++; } };
const dung = () => { clearInterval(hen); if (nguon) { nguon.stop(); nguon = null; } };
const phat = () => { dung(); if (tep) { nguon = ac.createBufferSource(); nguon.buffer = tep.b; nguon.loop = true; nguon.loopEnd = tep.e; nguon.connect(mst); nguon.start(); } else { ke = ac.currentTime + .06; buoc = 0; hen = setInterval(nhip, 40); } };
document.addEventListener('visibilitychange', () => { if (ac && chay) document.hidden ? ac.suspend() : ac.resume(); });
return { bat() { if (!ac) mo(); chay = !chay; if (chay) { ac.resume(); phat(); } else dung(); return chay; },
  async mo(f) { if (!ac) mo(); const b = await ac.decodeAudioData(await f.arrayBuffer()), d = b.getChannelData(0); let i = d.length - 1; while (i > 0 && Math.abs(d[i]) < .01) i--; tep = { b, e: i / b.sampleRate }; if (chay) phat(); },
  nhip() { if (!ac || !chay) return 0; an.getByteFrequencyData(td); return Math.min(1, Math.max(0, ((td[0] + td[1] + td[2]) / 765 - .45) * 1.9)); },
  loc(f) { if (ac) loc.frequency.setTargetAtTime(f, ac.currentTime, .06); } };
})();
