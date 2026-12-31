// Luật so chìa, không đụng giao diện. Chìa có năm răng, mỗi răng sâu 0 tới 3; chỉ một chìa trùng với ổ.
const LUAT = (() => {
  const CUA = [
    { ten: 'Phòng trực', chia: 4, khac: 3, kim: 2, nhanh: 1.9, rong: .36, hien: true },
    { ten: 'Kho thuốc', chia: 6, khac: 2, kim: 3, nhanh: 2.3, rong: .29 },
    { ten: 'Cửa thoát', chia: 6, khac: 1, kim: 4, nhanh: 2.7, rong: .23 },
  ];
  const rnd = n => Math.floor(Math.random() * n), xao = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = rnd(i--); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /** răng đầu tiên lệch (đếm từ cán chìa); -1 là khớp hết */
  const ket = (o, c) => { for (let i = 0; i < 5; i++) if (o[i] !== c[i]) return i; return -1; };
  function ra({ chia, khac }) {
    let o; do o = Array.from({ length: 5 }, () => rnd(4)); while (new Set(o).size < 3);
    const ds = [o]; while (ds.length < chia) { const k = [...o]; xao([0, 1, 2, 3, 4]).slice(0, khac).forEach(i => { k[i] = (k[i] + 1 + rnd(3)) % 4; }); if (!ds.some(d => d.join() === k.join())) ds.push(k); }
    return { o, chia: xao(ds) };
  }
  return { CUA, ra, ket };
})();
if (typeof module !== 'undefined') module.exports = LUAT;
