// Tiếng thu thật (CC0, nguồn ghi trong am/nguon.json). Mọi tiếng nằm nối nhau trong một tệp.
export class Am {
  constructor() { this.tat = false; this.B = {}; this.S = new Set(); this.cho = null; }
  nap() { return this.dn ??= Promise.all([fetch('am/nguon.json').then(r => r.json()), fetch('am/tat-ca.mp3').then(r => r.arrayBuffer())]).catch(() => null); }
  bat() { if (this.c) { this.c.resume(); return; } const c = this.c = new (window.AudioContext || window.webkitAudioContext)(); c.resume(); this.ra = c.createGain(); const n = c.createDynamicsCompressor(); n.threshold.value = -10; n.ratio.value = 6; this.ra.connect(n); n.connect(c.destination); this.dat(); this.nap().then(d => { if (!d) return; const [j, b] = d; for (const [t, L] of Object.entries(j.kho)) L.forEach(([o, l], i) => c.decodeAudioData(b.slice(o, o + l)).then(x => { (this.B[t] ??= [])[i] = x; }, () => { })); }); }
  dat() { if (this.ra) this.ra.gain.value = this.tat ? 0 : .85; }
  phat(ten, v = 1, r = 1) { const L = (this.B[ten] || []).filter(Boolean); if (!this.c || !L.length) return; const s = this.c.createBufferSource(), g = this.c.createGain(); s.buffer = L[Math.random() * L.length | 0]; s.playbackRate.value = r * (.96 + Math.random() * .08); g.gain.value = v; s.connect(g); g.connect(this.ra); s.start(); this.S.add(s); s.onended = () => this.S.delete(s); }
  /** tiếng nền chạy vòng (mưa); chưa giải mã xong thì chờ */
  nenBat(ten, v) { if (!this.c || this.nen) return; const b = this.B[ten]?.[0]; if (!b) { setTimeout(() => this.nenBat(ten, v), 400); return; } const s = this.nen = this.c.createBufferSource(), g = this.c.createGain(); s.buffer = b; s.loop = true; g.gain.setValueAtTime(0, this.c.currentTime); g.gain.linearRampToValueAtTime(v, this.c.currentTime + 2.5); s.connect(g); g.connect(this.ra); s.start(); }
  lang() { for (const s of this.S) try { s.stop(); } catch { } this.S.clear(); }
}
