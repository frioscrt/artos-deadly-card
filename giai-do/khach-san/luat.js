// Luật câu đố, không đụng giao diện.
// n chỗ, mỗi chỗ một tờ giấy; thẻ nằm ở một chỗ; đúng một tờ nói thật; luôn có đúng một đáp án.
const LUAT = (() => {
  const TEN = { goi: 'dưới gối', ngan: 'trong ngăn kéo', tranh: 'sau tranh', tu: 'trong tủ', ghe: 'dưới đệm ghế', vali: 'trong vali' };
  const NHAN = { goi: 'Gối', ngan: 'Ngăn kéo', tranh: 'Bức tranh', tu: 'Tủ', ghe: 'Ghế', vali: 'Vali' };
  const rnd = n => Math.floor(Math.random() * n);
  const xao = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = rnd(i--); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const dung = (to, cho) => to.loai === 'khong' ? !to.o.includes(cho) : to.o.includes(cho);
  const chu = to => to.loai === 'khong' ? `Thẻ không ở ${TEN[to.o[0]]}.` : `Thẻ ở ${to.o.map(o => TEN[o]).join(' hoặc ')}.`;
  const dapAn = (to, cho) => cho.filter(c => to.filter(t => dung(t, c)).length === 1);
  function ra(n) {
    for (;;) {
      const cho = xao(Object.keys(TEN)).slice(0, n);
      const to = cho.map(tai => { const o = xao(cho), k = Math.random(); return { tai, loai: k < .38 ? 'co' : k < .8 ? 'khong' : 'hoac', o: o.slice(0, k < .8 ? 1 : 2) }; });
      to.forEach(t => t.o.sort()); if (new Set(to.map(chu)).size < n) continue;
      const d = dapAn(to, cho); if (d.length === 1) return { cho, to, the: d[0], that: to.findIndex(t => dung(t, d[0])) };
    }
  }
  return { TEN, NHAN, ra, dung, chu, dapAn };
})();
if (typeof module !== 'undefined') module.exports = LUAT;
