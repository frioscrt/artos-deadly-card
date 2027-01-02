/* ARTOS DEADLY CARD — bộ luật dùng chung cho bản chơi (index.html nhúng file này lúc dựng) và máy chơi thử (sim/van.js nạp file này).
   Luật theo docs/lore/ao-canh/song-ca-cuoc-game-bai.md bản 4 (cân bằng lại 11/12/2026): số to, DEF, tam giác ba thế,
   cảnh theo dấu + thuận/nghịch từng nhân vật, phe + liên kết, Noah/Noid.
   Mỗi bên có "người điều khiển" ('human' | 'ai' | 'remote'): luật không đổi theo người điều khiển. */
'use strict';
(function (root) {


let _s = (Date.now() ^ 0x5bd1e995) >>> 0;
function seed(n) { _s = n >>> 0; }
function getSeed() { return _s >>> 0; } // chế độ đấu bạn: hai máy giữ chung một dòng xúc xắc
function rnd() { _s |= 0; _s = (_s + 0x6D2B79F5) | 0; let t = Math.imul(_s ^ (_s >>> 15), 1 | _s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
function ri(n) { return Math.floor(rnd() * n); }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = ri(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function pick(p) { let x = rnd(), a = 0; for (let i = 0; i < p.length; i++) { a += p[i]; if (x < a) return i; } return p.length - 1; }


const R = {
  defHit: 0.5,    // đòn thường trừ DEF×0,5
  guardCut: 0.3,  // Guard chặn 30% đòn
  defGuard: 1.5,  // Guard trừ DEF×1,5 (thay cho ×0,5)
  stun: 0.7,      // Attack phá Guard: người Guard pha sau đòn ×0,7
  read: 1.5,      // Guard bắt Dodge: người Guard pha sau đòn ×1,5
  counter: 0.5,   // Dodge ăn Attack: né trọn rồi chém trả 50% ATK
  graze: 0.6,     // Dodge chậm hơn: né sượt, nhận 60%
  crit: 1.5,      // mặt 20
  floor: 0.1,     // đòn trúng ít nhất 10%
  spdUnit: 100,   // 1 nấc SPD (cảnh +100/−100). SPD thang 100 (Clair 11/12)
  chain: 100,     // Xích của Leon: đối thủ −100 SPD (bản 3: −2 trên thang cũ)
};



const TAGS = { den: 'Đèn sáng', toi: 'Tối đen', gio: 'Gió', chat: 'Chật', mua: 'Mưa', on: 'Ồn', im: 'Im lặng' };
const STAT_TEN = { atk: 'ATK', def: 'DEF', spd: 'SPD', hp: 'HP' };
const THUAN = 0.2, NGHICH = -0.15;


const PHE = {
  unframed: { ten: 'Unframed', stat: 'def' },
  hunters: { ten: 'The Hunters', stat: 'atk', half: true }, // Clair 14/12: +5% / +10%
  osd: { ten: 'OSD', stat: 'spd', half: true },
  awd: { ten: 'AWD', stat: 'hp', half: true }, // Clair 13/12: AWD +HP; 0.47 (Clair 14/12): tính nửa +5% / +10%
};
const LINKS = [
  { id: 'anhem', ten: 'Anh em', members: ['sylvie', 'silas'], mo: 'Quái trong đội né thành công thì chém trả 70% ATK thay vì 50%.' },
  { id: 'kiemdao', ten: 'Bộ ba kiếm đạo', members: ['luke', 'leon', 'silas'], mo: 'Thẻ Kiếm cộng ATK gấp rưỡi.' },
  { id: 'chinhdien', ten: 'Bộ ba chính diện', members: ['luke', 'leon', 'clevia'], mo: 'Mỗi ván một lần, một quái thua lượt không mất tim.' },
  { id: 'songsinh', ten: 'Song sinh', members: ['noah', 'noel'], mo: 'Một đứa chết trong trận thì trận kế đứa kia +10% ATK; đứa đó gục hẳn (hết tim) thì đứa kia +25% ATK tới hết ván.' },

  { id: 'bocon', ten: 'Bố con', members: ['joel', 'mary'], mo: 'Mary +10% ATK, DEF, SPD. Joel mất tim thì trận kế Mary +30% ATK.' },
  { id: 'baoho', ten: 'Bảo hộ', members: ['luke', 'mary'], mo: 'Luke +15% ATK, +10% DEF. Mary +10% DEF, SPD (Mary cầm Búp bê thì +20%).' },
  { id: 'victusp', ten: 'Nhà Victus', members: ['kaiden', 'nipharie'], mo: 'Kaiden mất tim thì trận kế Pharia +25% ATK.' }, // 0.77 (Clair duyệt 31/12)
  { id: 'victuss', ten: 'Nhà Victus', members: ['kaiden', 'sol'], mo: 'Kaiden mất tim thì trận kế Sol +25% ATK.' },
  { id: 'cochu', ten: 'Cô chủ', members: ['edgar', 'nipharie'], mo: 'Đao đang ở ngoài thì Pharia vẫn giữ nguyên DEF, suốt cả trận.' }, // Clair 27/12: cả trận, không còn một lần
];
const CHARS = {
  clevia: { ten: 'Clevia', he: 'Inner', phe: 'unframed', phe2: 'awd', hp: 2740, atk: 640, def: 360, spd: 300, cost: 10, // 0.48 (Clair 14/12): Cost 11 → 10 cho đỡ hụt sau nerf. 0.47: ATK 720 → 640, cặp Clevia + AWD 71% → 64%. 0.31: có Viktor, Lysandra thì Clevia ghép AWD dễ, 62% → Cost 10 sig: null,
    thuan: { tag: 'toi', stat: 'def' }, nghich: { tag: 'den', stat: 'def' },
    san: ['Unlock', 'Luôn bật. Đầu trận gỡ 1 lá chức năng đối thủ đang mang, lá đó vô hiệu trận này.'],
    ban: ['Gỡ', '2 lần mỗi ván. Lúc lật bài, huỷ 1 lá chức năng của đối thủ.'] },
  luke: { ten: 'Luke', he: 'Inner', phe: 'unframed', hp: 1900, atk: 620, def: 240, spd: 405, cost: 5, sig: null,
    thuan: { tag: 'toi', stat: 'atk' }, nghich: { tag: 'on', stat: 'atk' },
    san: ['Anomaly Sense', 'Luôn bật. Mỗi trận 2 lần, từ pha 1: xem thế đối thủ úp trước khi chọn thế của mình.'],
    ban: ['Linh cảm', '2 lần mỗi ván, lượt thủ: quái bị nhắm xem được thế pha 1 của bên công.'] },
  gerald: { ten: 'Gerald', he: 'Inner', phe: 'hunters', hp: 1710, atk: 740, def: 160, spd: 500, cost: 5, sig: null,
    thuan: { tag: 'den', stat: 'atk', them: 'pha 1 ra đòn trước' }, nghich: { tag: 'toi', stat: 'atk' },
    san: ['The Shadow', 'Luôn bật. Cảnh Đèn sáng: pha 1 ra đòn trước, đòn đầu từ bóng +40%. Cảnh Tối đen: mất bóng.'],
    ban: ['Tách bóng', '2 lần mỗi ván. Nhìn trộm tay bài đối thủ.'] },
  leon: { ten: 'Leon', he: 'Manifest', phe: 'unframed', hp: 2400, atk: 900, def: 240, spd: 310, cost: 12, sig: 'xich',
    thuan: { tag: 'chat', stat: 'atk' }, nghich: { tag: 'gio', stat: 'atk' },
    san: ['Chain', 'Cần Xích. Đối thủ −100 SPD, kéo được kẻ đang bay, Ô của Riina không đỡ được. Xích Nối: khi thủ, Leon còn từ 2 tim thì vào đỡ thay đồng đội.'],
    ban: ['Sòng phẳng', '1 lần mỗi ván. Lúc lật bài: quái bên mình không cầm vũ khí thì tước vũ khí của quái đối thủ (như thẻ Disarm); quái bên mình đang bị yếu đi gì (Trauma, cảnh nghịch, Xích) thì quái đối thủ cũng bị y hệt trong trận đó.'] },
  riina: { ten: 'Riina', he: 'Manifest', phe: 'hunters', hp: 2350, // 0.29 (Clair 13/12): 2940 → 2650; 0.76 (31/12): 2350, ATK 920 → 880 (Clair chốt)
    atk: 880, def: 240, spd: 290, cost: 12, sig: 'o',
    thuan: { tag: 'mua', stat: 'def' }, nghich: { tag: 'chat', stat: 'def' },
    san: ['Parasol', 'Cần Ô đen. Ô chặn trọn đòn đầu mỗi trận, sau đó chặn nửa đòn tầm xa. Mỗi lần trúng đòn, các pha sau +10% ATK (cộng dồn).'],
    ban: ['Tự ý', '1 lần mỗi ván. Đầu một trận, quái đối thủ mất 10% HP.'] },
  sylvie: { ten: 'Sylvie', he: 'Manifest', phe: 'unframed', hp: 1800, atk: 620, def: 200, spd: 510, cost: 5, sig: 'drone',
    thuan: { tag: 'gio', stat: 'atk' }, nghich: { tag: 'chat', stat: 'atk' },
    san: ['Tether', 'Cần Drone. Đòn tầm xa. Cảnh ngoài trời (không có trần) thì bay: kẻ không có tầm xa chỉ gây nửa sát thương (trừ Xích, Ô). Drone tự né đòn đầu.'],
    ban: ['Ra giá', '2 lần mỗi ván. Giữa trận, lúc chọn thế: đổi SPD của quái bên mình với quái đối thủ trong 4 pha.'] },
  silas: { ten: 'Silas', he: 'Manifest', phe: 'unframed', hp: 2120, atk: 680, def: 180, spd: 490, cost: 5, sig: 'quat',
    thuan: { tag: 'gio', stat: 'atk' }, nghich: { tag: 'chat', stat: 'atk' },
    san: ['Gale', 'Cần Quạt xếp. Cảnh có Gió: thuận thành +40% ATK thay vì +20%, thêm +15% DEF.'],
    ban: ['Nhắc nhở', '2 lần mỗi ván. Đầu một trận, quái bên mình +15% SPD trong trận đó.'] },
  vesper: { ten: 'Vesper', he: 'Manifest', phe: 'hunters', hp: 1880, atk: 900, def: 200, spd: 415, cost: 7, sig: 'micro',
    thuan: { tag: 'on', stat: 'atk' }, nghich: { tag: 'im', stat: 'atk' },
    san: ['Encore 1st', 'Cần Micro. +20% ATK. Ai bị Vesper giết nhận 2 Fear thay vì 1.'],
    ban: ['Encore 2nd', '2 lần mỗi ván. Giữa trận, lúc chọn thế: pha này được dùng lại thế vừa ra pha trước (như thẻ Feint).'] },

  noah: { ten: 'Noah', he: 'Manifest', phe: 'osd', hp: 2320, atk: 980, def: 140, spd: 370, cost: 7, sig: 'vongten',
    thuan: { tag: 'gio', stat: 'atk' }, nghich: { tag: 'chat', stat: 'atk' },
    san: ['Tích tên', 'Cần Vòng tên. Đòn tầm xa: Ô của Riina chặn nửa, kẻ bay không giảm. Pha nào không Attack thì tích 1 vòng (+15% đòn, tối đa 3). Attack trúng (đối thủ Attack hoặc Guard) thì bắn hết; Attack bị Dodge thì chỉ mất 1 vòng.'],
    ban: ['Mưa tên', '2 lần mỗi ván. Đầu một trận, quái đối thủ mất 10% HP.'] },
  noel: { ten: 'Noid', he: 'Inner', phe: 'osd', hp: 1860, atk: 640, def: 280, spd: 460, cost: 4, sig: null,
    thuan: { tag: 'chat', stat: 'def' }, nghich: { tag: 'gio', stat: 'def' },
    san: ['Ké tên', 'Có Noah trong đội (Striker hay Support) thì cầm được Vòng tên và tích tên như Noah, nhưng tối đa 2 vòng. Song sinh kết (1 lần mỗi ván): Noah đứng sân cùng đội mà Noid thua lượt lúc còn tim cuối thì Noah mất 1 tim thay.'],
    ban: ['Liên kết', '1 lần mỗi ván. Khi bị đánh, đưa quái còn lại ra chịu đòn thay.'] },

  sora: { ten: 'Sora', he: 'Manifest', phe: 'osd', hp: 2400, atk: 720, def: 300, spd: 395, cost: 7, sig: 'cong', // 0.31: 61% → Cost 10
    thuan: { tag: 'den', stat: 'atk' }, nghich: { tag: 'mua', stat: 'atk' },
    san: ['Arrest', 'Cần Còng. Đầu trận ném còng khoá 1 lá chức năng đối thủ đang mang: 2 pha đầu lá đó không bật được (kể cả Last Breath, Teleport), từ pha 3 dùng lại được. Còng là đòn tầm xa.'],
    ban: ['Lệnh bắt', '2 lần mỗi ván. Đầu một trận, quái đối thủ −100 SPD trong 3 pha.'] },
  selina: { ten: 'Selina', he: 'Inner', phe: 'osd', hp: 2300, atk: 520, def: 160, spd: 440, cost: 6, sig: null,
    thuan: { tag: 'im', stat: 'spd' }, nghich: { tag: 'on', stat: 'spd' },
    san: ['Understudy', 'Luôn bật. Hết pha 3, Selina chép một lần cả ATK, DEF, SPD của quái đối thủ lúc đó (cao hơn hay thấp hơn đều chép), giữ tới hết trận.'],
    ban: ['Học lỏm', '1 lần mỗi ván. Đầu một trận, quái bên mình mượn cảnh thuận của quái đối thủ trong trận đó.'] },
  sol: { ten: 'Sol', he: 'Inner', phe: 'awd', hp: 2200, atk: 700, def: 260, spd: 430, cost: 10, // Clair 13/12 chọn Dominion khi Dodge; máy hạ HP/ATK, Cost sig: null,
    thuan: { tag: 'gio', stat: 'spd' }, nghich: { tag: 'chat', stat: 'spd' },
    san: ['Dominion', 'Luôn bật. Mỗi trận 1 lần, Sol Dodge mà chậm hơn đối thủ thì dịch chuyển: vẫn né trọn và chém trả; đòn ngay sau đó của Sol +25%. Khách sạn lục giác (không ai Teleport được) tắt Dominion.'],
    ban: ['Joining Request', '1 lần mỗi ván. Lúc lật bài, kéo Support của đối thủ ra đánh thay quái của họ (cầm bài của quái bị thay); thắng thua vẫn tính vào quái bị thay.'] },

  viktor: { ten: 'Viktor', he: 'Manifest', phe: 'awd', hp: 2400, atk: 850, def: 180, spd: 380, cost: 8, sig: 'taymay', // máy đo 13/12: 2000/880 chỉ thắng 30%
    thuan: { tag: 'im', stat: 'atk' }, nghich: { tag: 'mua', stat: 'atk' },
    san: ['Phantom Limb', 'Cần Tay máy. Đòn tầm xa. Đối thủ Dodge mà chậm hơn thì tay máy kẹp lại: trúng đủ, không né sượt. Tay vừa bay đi thì bên trái trống: Attack mà không trúng thì pha sau Viktor không được Guard.'],
    ban: ['Lắp tay', '1 lần mỗi ván. Đầu một trận, quái bên mình +15% ATK và bỏ qua Fear trong trận đó.'] },
  lysandra: { ten: 'Lysandra', he: 'Manifest', phe: 'awd', hp: 2300, atk: 700, def: 320, spd: 400, cost: 8, sig: 'can',
    thuan: { tag: 'on', stat: 'def' }, nghich: { tag: 'gio', stat: 'def' },
    san: ['Counterweight', 'Cần Cây cân. Lysandra Guard mà bị đánh thì một đĩa hứng phần đòn Guard đã chặn; lần Attack trúng kế tiếp, đĩa kia trả lại đúng chừng ấy, cộng thêm vào đòn. Mỗi trận 2 lần.'],
    ban: ['Cán cân', '1 lần mỗi ván. Đầu một trận, đặt hai quái lên cân: quái nào đang còn ít HP hơn bị kéo sập, mất 10% HP (đội mình ít hơn thì mình dính).'] },

  edgar: { ten: 'Edgar', he: 'Manifest', phe: 'awd', hp: 2900, atk: 480, def: 380, spd: 260, cost: 5, sig: 'gaychong', // máy đo 13/12: Cost 8 thắng 34%, Cost 5 thắng 44% (ngang Luke)
    thuan: { tag: 'im', stat: 'def' }, nghich: { tag: 'on', stat: 'def' },
    san: ['Steeped', 'Cần Gậy chống. Đối thủ Attack trúng lúc Edgar đang Guard thì dính 1 tầng độc (cuối mỗi pha mất 80 HP mỗi tầng; tối đa 3 tầng, tính chung với Venom). Remedy không giải được độc của Edgar. Cuối mỗi pha Edgar hồi lại nửa số máu đối thủ vừa mất vì độc.'],
    ban: ['Châm thêm trà', '1 lần mỗi ván. Đầu một trận: trận đó kéo dài thêm 2 pha (thường là 12 thay vì 10).'] },

  joel: { ten: 'Joel', he: 'Inner', phe: 'osd', hp: 2000, atk: 760, def: 220, spd: 380, cost: 5, sig: null, // máy đo 13/12: Cost 7 thắng 42%, Cost 6 54%
    thuan: { tag: 'den', stat: 'atk' }, nghich: { tag: 'toi', stat: 'atk' },
    san: ['Blueprint', 'Luôn bật. Đòn của Joel bỏ qua một nửa DEF đối thủ; Guard của đối thủ chỉ chặn 15% thay vì 30%. Bỏ qua Titan của Dante.'],
    ban: ['Bản vẽ', '2 lần mỗi ván. Đầu một trận, quái đối thủ −20% DEF trong trận đó.'] },
  dante: { ten: 'Dante', he: 'Inner', phe: 'hunters', phe2: 'awd', hp: 2300, atk: 760, def: 340, spd: 300, cost: 9, sig: null, // máy đo 13/12: nháp 2600/860 Cost 9 thắng 66% (Cost 10 vẫn 61%); 2300/760 thì 50%
    thuan: { tag: 'chat', stat: 'atk' }, nghich: { tag: 'gio', stat: 'atk' },
    san: ['Titan', 'Luôn bật. Đòn đánh vào Dante (sau khi trừ DEF) dưới 250 thì chỉ trúng 10% (độc không bị chặn). Dante Attack trúng người đang Guard thì Guard chỉ chặn 15%.'],
    ban: ['Nhặt thẻ', '1 lần mỗi ván, tự bật. Lần đầu quái bên mình thắng lượt (đối thủ mất tim), lấy ngẫu nhiên 1 lá chức năng trên tay đối thủ về tay mình.'] },
  mary: { ten: 'Mary', he: 'Manifest', phe: 'unframed', phe2: 'osd', both: true, hp: 1900, atk: 600, def: 220, spd: 460, cost: 6, sig: 'bupbe', // máy đo 13/12: nháp 1300/450/150 Cost 2 ra sân ~30%, ghép Joel 34%; số này ghép Joel 65%
    thuan: { tag: 'toi', stat: 'def' }, nghich: { tag: 'on', stat: 'def' },
    san: ['Keepsake', 'Cần Búp bê. Buff Mary nhận từ liên kết Bảo hộ tính gấp đôi (+10% thành +20%). Mary ăn buff cả hai phe Unframed và OSD.'],
    ban: ['Mách bố', '2 lần mỗi ván. Đầu một trận, quái bên mình +10% ATK; quái đó là Joel thì +25%.'] },

  nipharie: { ten: 'Pharia', he: 'Manifest', phe: 'awd', hp: 2100, atk: 700, def: 200, spd: 505, cost: 8, sig: 'van',
    thuan: { tag: 'chat', stat: 'spd' }, nghich: { tag: 'mua', stat: 'spd' },
    san: ['Switchblade', 'Cần Ván trượt. Đòn tầm xa. Attack thì phóng đao, pha sau đao tự về chém thêm 70% ATK (40% nếu Pharia không nhanh hơn đối thủ). Nhát về không Dodge được, Guard thì đỡ bớt. Trong lúc chờ đao, DEF giảm nửa.'],
    ban: ['Chắn cửa', '1 lần mỗi ván. Đầu một trận: đòn đầu tiên trúng quái bên mình giảm một nửa, đối thủ bị chém trả 200 HP.'] },

  kaiden: { ten: 'Kaiden', he: 'Inner', phe: 'awd', hp: 2050, atk: 700, def: 200, spd: 430, cost: 8, sig: null,
    thuan: { tag: 'chat', stat: 'atk' }, nghich: { tag: 'gio', stat: 'atk' },
    san: ['Second Wind', 'Luôn bật. Attack trúng thì hút gió lấy lại hơi, pha sau được Attack thêm lần nữa. Nhiều nhất hai lần liền.'],
    ban: ['Xem Hết Bài', '1 lần mỗi ván. Đầu một trận: 3 pha đầu không bên nào bật được thẻ chức năng, trừ thẻ tự bật.'] },
};
let BUDGET = 24; // Clair 13/12: cả đội 3 người (2 ra trận + 1 ghế) chung một ngân sách; = 12 sao
function setBudget(b) { BUDGET = b; if (root.DC) root.DC.BUDGET = b; } // máy chơi thử đổi ngân sách
const WEAPONS = {
  kiem: { ten: 'Kiếm', atk: 160, spd: 0, users: ['luke', 'leon', 'silas'], mo: '+160 ATK. Luke, Leon, Silas.' },
  xich: { ten: 'Xích', atk: 100, spd: 0, users: ['leon'], mo: '+100 ATK, bật Chain. Chỉ Leon.' },
  o: { ten: 'Ô đen', atk: 100, spd: 0, users: ['riina'], mo: '+100 ATK, bật Parasol. Chỉ Riina.' },
  drone: { ten: 'Drone', atk: 120, spd: 0, users: ['sylvie'], mo: '+120 ATK tầm xa, bật Tether. Chỉ Sylvie.' },
  quat: { ten: 'Quạt xếp', atk: 100, spd: 0, users: ['silas'], mo: '+100 ATK, bật Gale. Chỉ Silas.' },
  micro: { ten: 'Micro', atk: 0, spd: 0, def: 50, users: ['vesper'], mo: '+50 DEF, bật Encore 1st (+20% ATK). Chỉ Vesper.' }, // Clair 12/12 (0.24): +50 DEF
  taymay: { ten: 'Tay máy', atk: 120, spd: 0, users: ['viktor'], mo: '+120 ATK tầm xa, bật Phantom Limb. Chỉ Viktor.' },
  bupbe: { ten: 'Búp bê', atk: 100, spd: 0, def: 60, users: ['mary'], mo: '+100 ATK, +60 DEF, bật Keepsake. Chỉ Mary.' },
  gaychong: { ten: 'Gậy chống', atk: 60, spd: 0, def: 80, users: ['edgar'], mo: '+60 ATK, +80 DEF, bật Steeped. Chỉ Edgar.' },
  can: { ten: 'Cây cân', atk: 80, spd: 0, def: 60, users: ['lysandra'], mo: '+80 ATK, +60 DEF, bật Counterweight. Chỉ Lysandra.' },
  cong: { ten: 'Còng', atk: 80, spd: 0, users: ['sora'], mo: '+80 ATK tầm xa, bật Arrest. Chỉ Sora.' },
  vongten: { ten: 'Vòng tên', atk: 120, spd: 0, users: ['noah', 'noel'], mo: '+120 ATK tầm xa, bật Tích tên. Noah; Noid khi có Noah trong đội.' },
  van: { ten: 'Ván trượt', atk: 100, spd: 0, users: ['nipharie'], mo: '+100 ATK tầm xa, bật Switchblade. Chỉ Pharia.' },
  kiemtre: { ten: 'Kiếm tre', atk: 60, spd: 60, users: null, mo: '+60 ATK, +60 SPD. Ai cũng dùng được.' },
  daobep: { ten: 'Dao bếp', atk: 160, spd: -100, users: null, mo: '+160 ATK, −100 SPD. Ai cũng dùng được.' },

  khienthep: { ten: 'Khiên thép', atk: 40, spd: 0, def: 120, users: null, mo: '+40 ATK, +120 DEF. Ai cũng dùng được.' },
  sungbac: { ten: 'Súng bạc', atk: 60, spd: 50, xa: 1, users: null, mo: '+60 ATK tầm xa, +50 SPD. Ai cũng dùng được.' },
  vuotsat: { ten: 'Vuốt sắt', atk: 60, spd: 50, phan: 1, users: null, mo: '+60 ATK, +50 SPD. Né trọn thì chém trả 100% ATK. Ai cũng dùng được.' },
};

const SCENES = [
  { id: 'thanhpho', troi: true, ten: 'Thành phố nhìn từ trên cao', tags: ['den', 'gio'], mo: 'Kẻ đang bay +100 SPD.' },
  { id: 'khachsan', ten: 'Khách sạn lục giác', tags: ['den', 'chat'], mo: 'Cửa phòng khoá: không ai Teleport được.' },
  { id: 'lang', troi: true, ten: 'Ngôi Làng ban đêm', tags: ['gio'], lateToi: true, mo: 'Từ pha 6 trời tối đen.' },
  { id: 'ham', ten: 'Hầm dưới làng', tags: ['toi', 'chat'], mo: 'Không chỗ lùi: Dodge chậm hơn thì trúng đủ, không né sượt.' },
  { id: 'ruong', troi: true, ten: 'Ruộng lúa lúc giông', tags: ['gio', 'mua', 'toi'], mo: 'Gió giông: ai thuận Gió được thêm +10%.' },
  { id: 'giangduong', ten: 'Giảng đường lớn', tags: ['den'], mo: 'Phòng vang: Guard chặn 40% thay vì 30%.' },
  { id: 'santap', ten: 'Sân tập kiếm đạo', tags: ['den', 'im'], mo: 'Kiếm, Kiếm tre +15% ATK.' },
  { id: 'sankhau', ten: 'Sân khấu concert', tags: ['den', 'on'], mo: 'Đèn rọi: pha 1, ai ra đòn trước +20%.' },
  { id: 'maimua', troi: true, ten: 'Mái nhà dưới mưa', tags: ['mua', 'toi'], mo: 'Mưa trơn: ai không bay −100 SPD.' },
  { id: 'benhvien', ten: 'Bệnh viện bỏ hoang', tags: ['toi', 'im'], mo: 'Mọi quái +15% HP đầu trận.' },
  { id: 'thuvien', ten: 'Thư viện về đêm', tags: ['toi', 'im', 'chat'], mo: 'Im phăng phắc: không ai xem trước thế được (Anomaly Sense, Linh cảm).' },
  { id: 'tiemkygui', ten: 'Tiệm ký gửi', tags: ['chat'], mo: 'Đồ cũ chất đống: Dao bếp, Kiếm tre +15% ATK.' },
  { id: 'gatau', ten: 'Ga tàu điện ngầm', tags: ['den', 'on'], mo: 'Tiếng tàu át hết: trận này bỏ qua Fear.' },
  { id: 'songbac', rieng: true, ten: 'Sòng cá cược', tags: ['den', 'on'], mo: 'Khán đài kín người, ai cũng chờ một bên thua.' }, // rieng: chỉ có trong Event, không nằm trong hộp cảnh
];
const CANH_THUONG = SCENES.filter(s => !s.rieng);

const EV = { tu: 2, rong: 3, can: 0.1, tuiPha: 3, tui: 0.25, tauPha: 4, tau: 2, la: 2 };
const EVENTS = {
  song: { ten: 'Sòng cá cược', canh: 'songbac', luat: 'Lật bài xong, mỗi bên úp cược 1 tim hoặc 2 lá. Cược tim: thắng hồi 1 tim, thua mất thêm 1 tim. Cược lá: thắng giật 2 lá trên tay đối thủ, thua đưa 2 lá. Hoà thì không ai mất gì.' },
  lang: { ten: 'Ngôi Làng', canh: 'lang', luat: 'Mỗi pha quỷ nhắm một người, hai bên thay phiên nhau. Bị nhắm mà không Guard thì mất 10% HP.' },
  khach: { ten: 'Khách sạn lục giác', canh: 'khachsan', luat: 'Mỗi pha một thế bị khoá, cả hai bên đều không dùng được. Bù lại được dùng một thế hai pha liền.' },
  vien: { ten: 'Bệnh viện bỏ hoang', canh: 'benhvien', luat: 'Cứ hết 3 pha có một túi máu. Ai gây nhiều sát thương hơn trong 3 pha đó thì hồi 25% HP.' },
  tau: { ten: 'Chuyến tàu cuối', canh: 'gatau', luat: 'Tàu sắp chạy: trận chỉ còn 4 pha, mọi đòn Attack mạnh gấp đôi.' },
};

function evLuot(G) {
  if (!G.ev && G.turn >= EV.tu) { const ks = Object.keys(EVENTS); G.ev = { turn: Math.max(G.turn, EV.tu + ri(EV.rong)), id: ks[ri(ks.length)] }; }
  return G.ev && G.ev.turn === G.turn ? G.ev.id : null;
}
function evVao(st, id) { // gọi ngay sau newBattle
  if (!id) return; st.ev = id;
  if (id === 'lang') st.nham0 = ri(2);
  if (id === 'khach') { st.khoaDs = [ri(3)]; while (st.khoaDs.length < TEA_PHASE) st.khoaDs.push((st.khoaDs[st.khoaDs.length - 1] + 1 + ri(2)) % 3); }
  if (id === 'vien') st.tui = [0, 0];
  if (id === 'tau') st.maxPh = EV.tauPha;
}
function evPha(st) { if (st.phase >= maxPh(st)) for (const X of [st.A, st.B]) if (X.lac === 1) X.lac = 3; /* pha cuối: hết dịp Thức Tỉnh, đòn hạ gục lại hạ gục */ if (st.ev === 'khach') st.A.khoa = st.B.khoa = st.khoaDs[st.phase - 1]; for (const X of [st.A, st.B]) study(X, st); } // đầu mỗi pha. study: Selina chép ngay lúc này; trước 0.70 chép ở lần đọc số đầu tiên, máy đọc trước máy đọc sau lá vừa bật nên hai máy online lệch nhau rồi kẹt
function evNham(st) { return st.ev !== 'lang' ? null : (st.phase + st.nham0) % 2 ? st.A : st.B; } // người bị quỷ nhắm pha này
function evHetPha(st, sA, sB, ev) { // cuối pha, sau độc và mìn
  const A = st.A, B = st.B, song = X => !X.dead && !X.escaped && X.hp > 0;
  if (st.ev === 'lang') { const X = evNham(st); if (song(X) && (X === A ? sB : sA) != null && (X === A ? sA : sB) !== 1) { const n = Math.round(X.maxHp * EV.can); X.hp -= n; ev && ev.push([X, 'bị quỷ cắn, mất ' + n]); checkDeath(X, ev); } }
  if (st.ev === 'vien' && st.phase % EV.tuiPha === 0) {
    const a = A.dealt - st.tui[0], b = B.dealt - st.tui[1], X = a > b ? A : b > a ? B : null; st.tui = [A.dealt, B.dealt];
    if (X && song(X) && song(X === A ? B : A)) { const h = X.rot ? 0 : Math.min(X.maxHp - X.hp, Math.round(X.maxHp * EV.tui)); X.hp += h; ev && ev.push([X, h ? 'giành túi máu, hồi ' + h : 'giành túi máu nhưng không hồi được']); }
    else if (!X) ev && ev.push([A, 'và đối thủ ngang nhau, không ai lấy được túi máu']);
  }
}

function evCuocDuoc(p, k) { return k === 'tim' || p.hand.length >= EV.la; }

function evGiuLa(p, plan) {
  let con = p.hand.length - Object.values(plan.equip).reduce((n, q) => n + planCards(q).length, 0);
  for (const k of Object.keys(plan.equip).sort((a, b) => (+a === plan.guess) - (+b === plan.guess))) while (con < EV.la && plan.equip[k].fns.length > 1) { plan.equip[k].fns.pop(); con++; }
}
function evAiCuoc(G, si, me, o, sid, meIsAtt) {
  const p = G.sides[si]; if (!evCuocDuoc(p, 'la')) return 'tim';
  if (!p.units.some(u => u.alive && u.lives < 3)) return 'la'; // tim đang đầy, thắng cũng không hồi được
  const [w, l] = meIsAtt ? pWin(me, o, sid, G.turn, true, false) : pWin(o, me, sid, G.turn, false, true).reverse();
  const con = p.units.reduce((n, u) => n + (u.alive ? u.lives : 0), 0);
  return w - l * (con <= 2 ? 1.8 : 1) + (rnd() - 0.5) * 0.4 > 0 ? 'tim' : 'la';
}
function evTraCuoc(G, cuoc, wi, uW, uL) { // wi: bên thắng lượt; hoà thì không gọi
  const W = G.sides[wi], L = G.sides[1 - wi], out = [];
  if (cuoc[wi] === 'tim') { const u = [uW, ...W.units].find(x => x.alive && x.lives < 3); if (u) u.lives++; out.push({ k: 'hoi', p: W, u: u || null }); }
  if (cuoc[1 - wi] === 'tim') { const u = [uL, ...L.units].find(x => x.alive); if (u) out.push({ k: 'mat', p: L, u, sv: loseLife(G, L, u, null, null, false) }); }
  if (cuoc[wi] === 'la' || cuoc[1 - wi] === 'la') { const la = []; for (let n = 0; n < EV.la && L.hand.length; n++) { const c = L.hand.splice(ri(L.hand.length), 1)[0]; la.push(c); if (W.hand.length < HAND_MAX) W.hand.push(c); else W.deck.unshift(c); } out.push({ k: 'la', p: W, la }); }
  return out;
}
const FNS = ['smoke', 'protect', 'guard', 'teleport', 'remedy', 'lastbreath', 'adrenaline', 'quickstep', 'counter', 'steady', 'switch', 'decoy', 'feint', 'bandage', 'whetstone', 'disarm', 'lucky', 'caltrops', 'beartrap', 'net', 'timebomb', 'venom', 'rot', 'taunt', 'retaliate', 'tailwind', 'weakpoint', 'vantage', 'reinforce', 'allin', 'tagout', 'peek', 'encore', 'gacha', 'wild', 'breaker'];
const FN = {
  smoke: ['Smoke Veil', '3 pha: mỗi đòn nhắm vào mình có 40% trượt.'], // 0.32 (Clair 13/12): 30% → 40% // Clair 12/12: trước là đỡ trọn đòn đầu, trùng Guard
  protect: ['Protect', 'Từ lúc bật, mỗi đòn nhận vào giảm 160.'],
  guard: ['Guard', 'Chặn trọn một đòn rồi vỡ.'],
  teleport: ['Teleport', 'Tự bật khi sắp chết: rút khỏi trận, thua lượt nhưng không chết, không thêm Fear.'],
  remedy: ['Remedy', 'Hồi 600 HP, giải độc Venom.'],
  lastbreath: ['Last Breath', 'Tự bật: đòn chí mạng không giết, còn 1 HP. Dùng xong rời ván.'],
  adrenaline: ['Adrenaline', '+25% ATK, −200 HP.'], // 0.32 (Clair 13/12): trước +20%, −400
  quickstep: ['Quickstep', '+200 SPD.'],
  counter: ['Counter', 'Lần đầu trúng đòn, trả lại 400.'],
  steady: ['Steady', 'Trận này bỏ qua Fear và Trauma.'], // 0.32: thêm Trauma
  switch: ['Switch', 'Lúc bật chọn: bật đèn (cảnh thành Đèn sáng, mất Tối đen) hoặc tắt đèn (cảnh thành Tối đen, mất Đèn sáng).'], // 0.32 (Clair 13/12): gộp Flare + Blackout
  'switch-den': ['Switch', 'Bật đèn: cảnh thành Đèn sáng (mất Tối đen).'], // nước đi khi bật Switch (không phải lá riêng)
  'switch-toi': ['Switch', 'Tắt đèn: cảnh thành Tối đen (mất Đèn sáng).'],
  decoy: ['Decoy', 'Chỉ bên thủ: đòn đầu của đối thủ đánh vào hình nhân.'],

  feint: ['Feint', 'Pha này chọn thế nào cũng được, kể cả thế đang bị cấm (thế vừa dùng, Taunt, Net, tay máy vừa bay).'], // 0.32 (Clair 13/12): đổi hẳn
  bandage: ['Bandage', 'Cuối mỗi pha hồi 120 HP.'],
  whetstone: ['Whetstone', 'ATK của vũ khí đang cầm ×2.'], // 0.32: +50% → +100%
  disarm: ['Disarm', 'Vũ khí của đối thủ mất tác dụng trận này.'],
  lucky: ['Lucky Coin', 'Tung xúc xắc: +15% một chỉ số bất kì (ATK, DEF, SPD hoặc HP) cả trận.'],
  caltrops: ['Caltrops', 'Tung xúc xắc 2–4: đối thủ −200 SPD trong ngần ấy pha.'], // 0.32: 1–3 → 2–4, hai bên cùng thấy xúc xắc

  beartrap: ['Bear Trap', 'Đặt bẫy: lần đầu đối thủ Dodge, bẫy sập: mất 200 HP và không né được (ăn đủ đòn).'],
  net: ['Net', 'Giăng lưới: lần đầu đối thủ đánh trúng mình (mình thế gì cũng được), đối thủ bị trói, pha sau không được Dodge.'], // 0.32
  timebomb: ['Time Bomb', 'Chỉ bật trong pha 1–4. Hết pha 4 mìn nổ: đối thủ mất 15% HP tối đa.'],
  venom: ['Venom', 'Đối thủ trúng độc ngay: cuối mỗi pha mất 80 HP. Mỗi lá Venom thêm 1 tầng (tối đa 3, tính chung với độc của Edgar). Remedy giải độc Venom.'],
  rot: ['Rot', 'Đối thủ không hồi máu được trận này, cuối mỗi pha mất 40 HP (Remedy vẫn giải được độc).'], // 0.32: thêm độc nhẹ
  taunt: ['Taunt', 'Khiêu khích: pha này và pha sau đối thủ không được Guard.'],
  breaker: ['Breaker', 'Cài úp: lần đầu đối thủ Guard đòn của mình, Guard vỡ: mất thêm 200 HP và ăn đủ đòn.'], // 0.76 (Clair 31/12)
  retaliate: ['Retaliate', 'Quái mình chết trong trận này thì quái đối thủ cũng mất 1 tim.'],

  tailwind: ['Tailwind', 'Gió lùa: trận này cảnh có thêm dấu Gió.'], // cho Silas (Gale)
  vantage: ['Vantage', '3 pha: pha nào mình không Attack (Guard hay Dodge) thì đòn trúng mình −30%.'], // cho Noah (tích tên)
  reinforce: ['Reinforce', 'Chỉ quái HP gốc từ 1800 trở xuống bật được. +500 HP tối đa tới hết trận (máu hiện tại cũng +500).'], // cho Sylvie; Clair 13/12: cộng thẳng thay +25%

  allin: ['All-in', '+20% ATK trận này. Ai thua trận này mất 2 tim thay vì 1 (cả hai bên).'],
  tagout: ['Tag Out', 'Lúc lật bài: đổi quái này với Support bên mình. Support ra sân với máu của mình, cầm đồ đang gắn (trừ vũ khí riêng không cầm được); thắng thua tính vào quái bị thay. Tối đa 2 lá một bộ.'],
  peek: ['Peek', 'Chọn 1 lá úp của đối thủ để xem. Bên kia biết lá đó đã bị nhìn.'],
  encore: ['Encore Card', 'Dùng lại tác dụng lá chức năng bạn bật cuối cùng ở trận trước.'],
  gacha: ['Gacha Dice', 'Tung xúc xắc 6 mặt (hai bên cùng thấy), 3 pha tính cả pha bật: ra 6 đòn mình chí mạng 50%; 4–5 chí mạng 25%; 2–3 đòn mình trượt 25%; 1 trượt 50%.'],
  wild: ['Wild Card', 'Bốc ngẫu nhiên 1 hiệu ứng rồi tung đồng xu: ngửa quái mình nhận, sấp quái đối thủ nhận, tới hết trận. Có lợi: +15% ATK, +10% SPD, +15% DEF, hồi 400 HP. Có hại: −15% ATK, −10% SPD, trúng độc 1 tầng, mất 300 HP.'],
  weakpoint: ['Weak Point', 'Chỉ quái ATK gốc từ 620 trở xuống bật được. 3 pha: đòn của mình bỏ qua DEF đối thủ.'], // cho Luke
};
const N = { hoiGia: 0.2, victus: 0.25, xemPh: 3, swFast: 0.7, swSlow: 0.4, swDef: 0.5, ward: 0.5, wardHit: 200, protect: 160, remedy: 600, adrenAtk: 0.25, adrenHp: 200, counterFn: 400, quickstep: 200, smokeMiss: 0.4, smokePh: 3, lenh: 100, lenhPh: 3, domBoost: 0.25, cwUses: 2, lapTay: 0.15, canCan: 0.1, domUses: 1, domDodge: 1, bandage: 120, whet: 1, lucky: 0.15, caltrops: 200, dodgeTired: 0.2, bear: 200, breaker: 200, bomb: 0.15, bombPh: 4, venom: 80, venomMax: 3, taunt: 2, rot: 40, weakPh: 3, weakAtk: 620, vantage: 0.3, vantagePh: 3, reinforce: 500, reinforceHp: 1800, steepDodge: 0, steepHeal: 0.5, bpDef: 0.5, bpGuard: 0.5, titanUnder: 250, titanHit: 0.1, banVe: 0.2, bocon: 0.1, boconKeep: 1, boconMary: 0.3, baohoAtk: 0.15, baohoDef: 0.1, baohoMary: 0.1, soraRanged: 1, soraArrest: 1, arrestPh: 2, baohoKeep: 2, machBo: 0.1, machBoJoel: 0.25, allIn: 0.2, allInLives: 2, wildHeal: 400, wildHit: 300 }; // thang số to (Clair 12/12): HP, ATK, DEF và số phẳng ×20
const PASSIVE = { teleport: 1, lastbreath: 1, tagout: 1 }; // Tag Out: tự hỏi lúc lật bài, không bật trong pha
const FN_RANK = { lastbreath: 10, teleport: 9, remedy: 8, adrenaline: 7, disarm: 7, smoke: 6, guard: 6, protect: 5, counter: 5, quickstep: 5, caltrops: 5, whetstone: 5, bandage: 5, lucky: 4, decoy: 4, feint: 3, steady: 3, switch: 3, tailwind: 3, weakpoint: 5, vantage: 5, reinforce: 6, beartrap: 6, breaker: 5, timebomb: 5, venom: 5, retaliate: 5, net: 4, taunt: 4, rot: 3, allin: 3, tagout: 2, peek: 1, encore: 3, gacha: 3, wild: 2 };

const COPY_LIM = { tagout: 2 };
function copyMax(c) { const k = c.slice(2); return c[0] === 'f' && COPY_LIM[k] ? COPY_LIM[k] : COPY_MAX; }

const GACHA = { 6: { crit: 0.5 }, 5: { crit: 0.25 }, 4: { crit: 0.25 }, 3: { miss: 0.25 }, 2: { miss: 0.25 }, 1: { miss: 0.5 } };
const GACHA_PH = 3;

const WILD = [['atk', 0.15, '+15% ATK'], ['spd', 0.1, '+10% SPD'], ['def', 0.15, '+15% DEF'], ['heal', 0, 'hồi 400 HP'], ['atk', -0.15, '−15% ATK'], ['spd', -0.1, '−10% SPD'], ['poison', 0, 'trúng độc 1 tầng'], ['hit', 0, 'mất 300 HP']];

const HIDDEN = Object.fromEntries(FNS.concat(['switch-den', 'switch-toi']).map(f => [f, 1]));
const STANCE = ['Attack', 'Guard', 'Dodge', 'đứng im'];
const HAND_MAX = 11, START_DRAW = 6, FN_SLOTS = 4; // Clair 14/12: bộ 48 lá, tay 9 → 11, rút đầu 5 → 6, mỗi quái 1 vũ khí + 4 chức năng
const DRAW_ATT = 3, DRAW_DEF = 3; // Clair 12/12: bên công, bên thủ mỗi bên rút 3 (trước 2 và 1)
const USES = { clevia: 2, gerald: 2, leon: 1, sylvie: 2, silas: 2, riina: 1, vesper: 2, luke: 2, noah: 2, noel: 1, sora: 2, selina: 1, sol: 1, viktor: 1, lysandra: 1, edgar: 1, joel: 2, dante: 1, mary: 2, nipharie: 1, kaiden: 1 }; // 0.24 (Clair 12/12): Noah 2, Silas 2, Vesper 2

function stars(cost) { return cost / 2; }

function canUse(char, w, team) {
  const W = WEAPONS[w]; if (!W.users) return true; if (!W.users.includes(char)) return false;
  if (w === 'vongten' && char === 'noel') return !!(team && team.includes('noah'));
  return true;
}
function cardName(c) { const k = c.slice(2); return c[0] === 'w' ? WEAPONS[k].ten : FN[k][0]; }
function pctTxt(p) { return (p > 0 ? '+' : '−') + Math.round(Math.abs(p) * 100) + '%'; }


function teamFx(team) {
  const t = (team || []).filter(Boolean), out = { phe: {}, links: [] };
  const cnt = {}; for (const c of t) for (const p of phesOf(c)) cnt[p] = (cnt[p] || 0) + 1; // Clevia đếm vào cả Unframed lẫn AWD
  for (const p in cnt) if (cnt[p] >= 2 && PHE[p].stat) out.phe[p] = { ten: PHE[p].ten, stat: PHE[p].stat, n: cnt[p], pct: (cnt[p] >= 3 ? 0.2 : 0.1) * (PHE[p].half ? 0.5 : 1) }; // OSD (SPD), The Hunters (ATK) chỉ nửa (Clair 11/12, 14/12)
  for (const L of LINKS) if (L.members.every(m => t.includes(m))) out.links.push(L.id);
  return out;
}
function phesOf(k) { const c = CHARS[k]; return c ? [c.phe, c.phe2].filter(Boolean) : []; }

function buffPhe(k, team) {
  const ps = phesOf(k); if (ps.length < 2) return ps[0] || null;
  const t = (team || []).filter(Boolean), n = p => t.filter(x => phesOf(x).includes(p)).length;
  return ps.slice().sort((a, b) => n(b) - n(a) || (b === 'awd') - (a === 'awd'))[0];
}
function hasLink(team, id) { return teamFx(team).links.includes(id); }


const MAX_PHASE = 10, DARK_FROM = 6, TEA_PHASE = 12; // Clair 10/12: tối đa 10 pha; không dùng cùng một thế hai pha liền (lastS)
function newBattle(A, B, scene) { const tags = scene.tags.slice(); if ((co(A, 'thapden') || co(B, 'thapden')) && !tags.includes('den')) tags.push('den'); if ((co(A, 'noigio') || co(B, 'noigio')) && !tags.includes('gio')) tags.push('gio'); if (co(A, 'moitra')) B.steep = Math.max(B.steep, NCN.moitra); if (co(B, 'moitra')) A.steep = Math.max(A.steep, NCN.moitra); return { A, B, phase: 1, scene, tags, maxPh: MAX_PHASE }; } // maxPh: Châm thêm trà (Edgar ghế) nới 12
function maxPh(st) { return (st && st.maxPh) || MAX_PHASE; }
function tagsAt(st) {
  const t = st.tags.slice();
  if (st.scene.lateToi && st.phase >= DARK_FROM && !st.flared && !t.includes('toi')) t.push('toi');
  return t;
}
function hasTag(st, g) { return tagsAt(st).includes(g); }

function sceneFit(char, tags, s) {
  const c = CHARS[char], out = [];
  for (const kind of ['thuan', 'nghich']) {
    const f = c[kind]; if (!f || !tags.includes(f.tag) || (kind === 'nghich' && s && co(s, 'thapden'))) continue;
    let pct = f.stat ? (kind === 'thuan' ? THUAN : NGHICH) : 0;
    if (kind === 'thuan' && f.stat && s) {
      if (char === 'silas' && s.w === 'quat' && s.sig && f.tag === 'gio') pct = 0.4; // Gale
    }
    if (kind === 'thuan' && f.stat && tags.includes('gio') && f.tag === 'gio' && s && s.sceneId === 'ruong') pct += 0.1;
    out.push({ kind, tag: f.tag, stat: f.stat || null, pct, skill: f.skill || f.them || null });
  }
  if (s && s.borrow && tags.includes(s.borrow.tag)) out.push({ kind: 'thuan', tag: s.borrow.tag, stat: s.borrow.stat, pct: THUAN, skill: null }); // Học lỏm (Selina ghế)
  if (char === 'silas' && s && s.w === 'quat' && s.sig && tags.includes('gio')) out.push({ kind: 'thuan', tag: 'gio', stat: 'def', pct: 0.15, skill: null }); // 0.24: Gale thêm +15% DEF ở cảnh có Gió
  return out;
}

function sceneLines(sid, chars) {
  const sc = SCENES.find(s => s.id === sid);
  const ks = chars || Object.keys(CHARS).filter(k => !CHARS[k].an);
  const tags = sc.tags.concat(sc.lateToi ? ['toi'] : []);
  const out = [];
  if (sc.troi && ks.includes('sylvie')) out.push({ char: 'sylvie', kind: 'thuan', txt: 'Sylvie bay (ngoài trời, cần Drone)' });
  for (const k of ks) {
    const c = CHARS[k];
    for (const kind of ['thuan', 'nghich']) {
      const f = c[kind]; if (!f || !tags.includes(f.tag)) continue;
      const late = sc.lateToi && f.tag === 'toi' && !sc.tags.includes('toi');
      let t = f.stat ? `${pctTxt(kind === 'thuan' ? THUAN + (sid === 'ruong' && f.tag === 'gio' ? 0.1 : 0) : NGHICH)} ${STAT_TEN[f.stat]}` : '';
      if (f.skill) t = f.skill === 'bay' ? 'bay (cần Drone)' : f.skill;
      if (f.them) t += ', ' + f.them;
      out.push({ char: k, kind, txt: c.ten + ' ' + t + (late ? ' từ pha ' + DARK_FROM : '') });
    }
  }
  return out;
}




const NCN = { hoiThem: 2, cangdanh: 0.35, rutcan: 0.06, kietMax: 5, nintho: 0.03, ninDon: 0.2, tamloc: 0.25, hoicuoi: 0.2, /* 0.78 Kaiden */ songdao: 0.35, luonlau: 0.2, khatmau: 0.5, batdao: 0.4, daochan: 0.3, chanlui: 1.5, vong5: 5, vongkhien: 0.08, muaten: 0.2, phanxa: 0.5, siet: 20, sietMax: 100, haidau: 0.6, xichdoi: 0.25, cong: 2, nang: 0.1, oArtos: 0.5,
  oMo: 0.2, oMoMax: 3, chiabay: 0.2, vannang: 0.6, vanNac: 3, nhinthem: 2, batthop: 0.3, phandon: 1, rutkiem: 0.5, diemyeu: 0.12, diemMax: 3, nhip: 3, nanvang: 0.18, chopo: 0.6, bungnan: 0.08, nanMax: 5, bongo: 0.25, ketlieu: 0.4, ketMau: 0.35,
  haidrone: 0.15, ngam: 0.35, khoi: 2, phongdien: 0.25, thabom: 0.4, locxoay: 0.15, locPha: 2, dongio: 0.5, luoigio: 0.5, cuoigio: 0.05, cuoiMax: 6, matbao: 0.4, matPha: 2, // 0.62: Clevia, Luke, Riina, Sylvie, Silas
  vongam: 0.25, caotrao: 0.15, caoMax: 3, choitai: 0.3, votay: 0.06, lastcall: 0.4, lastPha: 5, bongtheo: 0.25, ghim: 150, chiuthay: 0.6, saulung: 0.5, bongdai: 0.06, bongMax: 5,
  tenMuon: 2, apsat: 0.3, anhban: 0.35, chiadau: 0.18, lenglang: 0.8, demDu: 2, giuday: 0.1, khoaDu: 2, bangchung: 0.2, bcMax: 3, khienchan: 0.35, apvao: 0.35, apPha: 2, xieng: 40, xiengMax: 4,
  hocPha: 2, batchuoc: 0.4, nhailai: 0.35, aokhoac: 0.18, nhapvai: 0.25,
  domThem: 1, saugay: 0.7, ngaivang: 0.2, quyDef: 0.3, quySpd: 60, chethem: 0.12, cheMax: 3, bopnat: 0.4, quatai: 0.35, taiMat: 0.04, tugiu: 0.12, kepPha: 2, kepSpd: 60, giapthep: 0.3, phauthuat: 0.25,
  themdia: 2, nangtay: 1.6, canbang: 0.05, trubi: 80, lechMax: 0.4, tradac: 1.5, rotdoi: 2, moitra: 1, moiPha: 4, nhapngum: 0.05, ngamroi: 0.15, canly: 2.5,
  xaytuong: 0.45, chiuluc: 0.1, chiuMax: 4, cauthang: 0.4, cuangam: 0.33, vethem: 0.18, veMax: 3, vecon: 0.45, veMau: 0.4,
  dada: 340, namtieng: 0.1, tiengMax: 5, phicong: 0.35, nendat: 0.15, buongtay: 0.7, buocnang: 0.06, buocMax: 5, matcuc: 0.05, cucMax: 5, bupcan: 0.2, trontim: 0.5, khaulai: 0.02, goibo: 0.7 }; // 0.65: Sol, Viktor, Lysandra, Edgar, Joel, Dante, Mary. Dòng trên: 0.63: Vesper, Gerald, Noid, Sora, Selina
const NC = {
  nipharie: {
    songdao: ['Song Đao', 'Ném một lần ra hai lưỡi. Lưỡi thứ hai về trễ một pha, chém 35% ATK.'],
    luonlau: ['Lượn Lâu', 'Đao ở ngoài hai pha. Pha đầu cứa 20% ATK, pha sau bay về chém 100% ATK.'],
    khatmau: ['Khát Máu', 'Nhát đao quay về hồi cho bạn nửa sát thương vừa gây.'],
    batdao: ['Bắt Đao', 'Guard đúng pha đao bay về: lần ném tới +40%.'],
    daochan: ['Đao Chặn', 'Trúng đòn lúc đao còn ở ngoài: đao lao về đỡ, giảm 30% sát thương.'],
    chanlui: ['Chặn Đường Lui', 'Đối thủ Dodge đúng pha đao về: nhát về ×1,5.'],
  },
  noah: {
    vong5: ['Vòng Thứ Năm', 'Tích được tối đa 5 vòng tên thay vì 3.'],
    vongkhien: ['Vòng Khiên', 'Mỗi vòng đang giữ giảm 8% sát thương nhận vào.'],
    muaten: ['Mưa Tên', 'Bắn khi có từ 3 vòng: mỗi vòng tách thành một mũi, mỗi mũi 20% chí mạng riêng.'],
    giumot: ['Giữ Một', 'Bắn xong vẫn còn lại 1 vòng.'],
    phanxa: ['Phản Xạ', 'Né trọn thì một mũi tên tự bắn trả, 50% ATK. Tốn 1 vòng.'],
    dongdau: ['Đóng Dấu', 'Bắn trúng với từ 3 vòng: pha sau đối thủ không Guard được.'],
  },
  leon: {
    sietdan: ['Siết Dần', 'Mỗi pha đối thủ mất thêm 20 SPD, tối đa 100.'],
    haidau: ['Hai Đầu Xích', 'Attack quật hai nhát từ hai bên, mỗi nhát 60% ATK, DEF đối thủ chia đôi cho hai nhát.'],
    xichdoi: ['Xích Dội', 'Guard mà bị Attack thì xích quật lại 25% ATK.'],
    keonguoc: ['Kéo Ngược', 'Đối thủ Dodge mà chậm hơn: bị kéo lại, ăn trọn đòn.'],
    congtay: ['Còng Tay', 'Hai pha đầu đối thủ không bật được thẻ.'],
    matxich: ['Mắt Xích Nặng', 'Cứ mất 25% HP thì +10% ATK.'],
  },

  clevia: {
    motoang: ['Mở Toang', 'Attack trúng thì mở một ổ khoá trên người đối thủ: −20% DEF, tối đa 3 ổ.'],
    chiabay: ['Chìa Bay', 'Pha nào không Attack, một chiếc chìa tự phóng, 20% ATK.'],
    khoachan: ['Khoá Chân', 'Attack trúng thì pha sau đối thủ không Dodge được.'],
    cuasau: ['Cửa Sau', 'Đối thủ Guard thì chỉ chặn được một nửa so với bình thường.'],
    dongsap: ['Đóng Sập', 'Lần đầu trúng đòn mà còn dưới nửa HP: cửa sập xuống, chặn trọn đòn kế tiếp.'],
    vannang: ['Vặn Chìa', 'Mỗi pha chìa xoay một nấc. Đủ 3 nấc thì lần Attack tới +60%.'],
  },
  luke: {
    nhinthem: ['Nhìn Thêm', 'Anomaly Sense dùng được thêm 2 lần mỗi trận.'],
    batthop: ['Bắt Thóp', 'Attack đúng pha vừa dùng Anomaly Sense: +30%.'],
    phandon: ['Phản Đòn', 'Né trọn thì chém trả 100% ATK.'],
    rutkiem: ['Rút Kiếm', 'Lần Attack đầu tiên mỗi trận +50%.'],
    diemyeu: ['Điểm Yếu', 'Attack trúng thì đánh dấu một điểm yếu, tối đa 3. Mỗi dấu, đòn sau của bạn +12%.'],
    gatkiem: ['Gạt Kiếm', 'Guard mà bị Attack: lần Attack tới chắc chắn chí mạng.'],
  },
  riina: {
    oxoay: ['Ô Xoay Lại', 'Cứ 3 pha, ô đã dùng lại chặn trọn được một đòn.'],
    nanvang: ['Nan Vàng', 'Mỗi lần trúng đòn được +18% ATK thay vì +10%.'],
    chopo: ['Chóp Ô', 'Ô chặn đòn thì chóp ô đâm trả 60% ATK, mỗi pha một lần.'],
    bungnan: ['Bung Nan', 'Attack kèm nan ô phóng ra: mỗi lần từng trúng đòn là một nan 8% ATK, tối đa 5, không đỡ được.'],
    bongo: ['Bóng Ô', 'Còn dưới nửa HP thì ô che kín người, đòn nhận vào giảm 25%.'],
    ketlieu: ['Kết Liễu', 'Đối thủ còn dưới 35% HP: Attack +40%.'],
  },
  sylvie: {
    haidrone: ['Drone Thứ Hai', 'Pha nào cũng có một drone nữa tự bắn 15% ATK.'],
    ngam: ['Khoá Mục Tiêu', 'Pha nào không Attack thì drone ngắm: lần Attack tới +35%.'],
    nemkhoi: ['Thả Khói', 'Lần đầu trúng đòn mà còn dưới nửa HP: thả khói, 2 pha sau đòn vào bạn trượt 40%.'],
    phongdien: ['Phóng Điện', 'Attack trúng thì đối thủ bị tê, đòn pha sau của họ −25%.'],
    thabom: ['Thả Bom', 'Cứ 3 pha drone thả một quả bom 40% ATK, không đỡ được.'],
    lentroi: ['Cất Cánh', 'Cảnh nào cũng bay được, trong nhà cũng bay.'],
  },
  silas: {
    noigio: ['Nổi Gió', 'Cảnh nào cũng có Gió.'],
    locxoay: ['Lốc Xoáy', 'Attack trúng thì lốc bám theo đối thủ: 2 pha sau, mỗi pha cứa 15% ATK.'],
    dongio: ['Đón Gió', 'Né trọn thì lần Attack tới +50%.'],
    luoigio: ['Lưỡi Gió', 'Attack bị né trọn thì lưỡi gió vòng lại chém 50% ATK.'],
    cuoigio: ['Cưỡi Gió', 'Cứ nhanh hơn đối thủ 50 SPD thì Attack +5%, tối đa +30%.'],
    matbao: ['Mắt Bão', 'Hai pha đầu gió cuộn quanh người, đòn nhận vào giảm 40%.'],
  },

  vesper: {
    vongam: ['Vọng Âm', 'Attack trúng thì tiếng ngân ở lại: cuối pha sau vọng thêm 25% ATK, không đỡ được.'],
    caotrao: ['Cao Trào', 'Mỗi lần Attack trúng, lần Attack sau +15%, dồn tối đa 45%. Đánh hụt một lần là hạ màn, về 0.'],
    choitai: ['Chói Tai', 'Attack trúng thì đối thủ ù tai: pha sau đòn của họ 30% trượt.'],
    hatlai: ['Hát Lại', 'Attack trúng thì pha sau được Attack tiếp, không phải đổi thế.'],
    votay: ['Vỗ Tay', 'Guard hoặc né trọn một đòn Attack thì khán giả vỗ tay, hồi 6% HP.'],
    lastcall: ['LAST CALL', 'Từ pha 5 bài hát vào đoạn cuối: Attack +40%.'],
  },
  gerald: {
    bongtheo: ['Bóng Đánh Theo', 'Attack thì cái bóng đánh thêm một nhát 25% ATK.'],
    ghimbong: ['Ghim Bóng', 'Attack trúng thì bóng đối thủ bị ghim xuống sàn: pha sau −150 SPD.'],
    chiuthay: ['Bóng Chịu Thay', 'Đòn đầu tiên trúng bạn mỗi trận, cái bóng chịu thay 60%.'],
    thapden: ['Thắp Đèn', 'Cảnh nào cũng có Đèn sáng, trời tối bóng cũng không mất.'],
    saulung: ['Sau Lưng', 'Đang nhanh hơn đối thủ thì đòn của bạn bỏ qua một nửa DEF.'],
    bongdai: ['Bóng Dài Ra', 'Mỗi pha trôi qua bóng dài thêm: Attack +6%, tối đa +30%.'],
  },
  noel: {
    muonten: ['Mượn Vòng Tên', 'Noah cho mượn vòng tên: đòn thành tầm xa, tích được 2 vòng, mỗi vòng +15%.'],
    apsat: ['Áp Sát', 'Né trọn thì tốc biến tới sát người: lần Attack tới +30% và đối thủ không né được.'],
    anhban: ['Anh Bắn Thay', 'Pha nào Dodge, một mũi tên của Noah bay tới, 35% ATK.'],
    chiadau: ['Chia Đau', 'Noah chịu đau cùng: đòn nhận vào giảm 18%.'],
    lenglang: ['Lặng Lẽ Đếm', 'Cứ Attack trúng đủ hai lần thì lần Attack sau +80%.'],
    giuday: ['Sợi Dây Giữ Lại', 'Lần đầu gục mỗi trận, sợi dây kéo lại: còn 10% HP.'],
  },
  sora: {
    khoatay: ['Khoá Tay', 'Cứ Attack trúng đủ hai lần thì pha sau đối thủ không Attack được.'],
    bangchung: ['Bằng Chứng', 'Mỗi đòn trúng bạn là một bằng chứng, giữ tối đa 3. Lần Attack tới dùng hết, mỗi cái +20%.'],
    mocchan: ['Móc Chân', 'Đối thủ Dodge đòn của bạn thì còng móc vào chân: pha sau không Dodge được.'],
    khienchan: ['Khiên Chống Bạo Động', 'Đang Guard thì đòn nhận vào giảm thêm 35%.'],
    apvao: ['Ập Vào', 'Hai pha đầu Attack +35%.'],
    xiengchan: ['Xiềng Chân', 'Mỗi lần Attack trúng, đối thủ −40 SPD tới hết trận, tối đa −160.'],
  },
  selina: {
    hocsom: ['Thuộc Bài Sớm', 'Understudy chép xong ngay sau pha 1, không phải chờ hết pha 3.'],
    giucu: ['Giữ Cái Hơn', 'Understudy chỉ chép chỉ số nào của đối thủ cao hơn mình.'],
    batchuoc: ['Bắt Chước', 'Ra trùng thế với đối thủ thì lần Attack tới +40%.'],
    nhailai: ['Nhại Lại', 'Trúng đòn Attack thì cuối pha bản sao đánh trả 35% đúng đòn đó, không đỡ được.'],
    aokhoac: ['Áo Khoác Của Mẹ', 'Lần đầu trúng đòn mà còn dưới nửa HP: áo khoác trùm lại, hồi 18% HP.'],
    nhapvai: ['Nhập Vai', 'Understudy chép xong rồi thì Attack +25%.'],
  },

  sol: {
    themdom: ['Dịch Chuyển Lần Hai', 'Dominion dùng được thêm 1 lần mỗi trận.'],
    saugay: ['Hiện Ra Sau Gáy', 'Đòn ngay sau Dominion +70% thay vì +25%.'],
    ngaivang: ['Ngai Vàng', 'Đang còn nhiều phần trăm HP hơn đối thủ thì Attack +20%.'],
    quyxuong: ['Quỳ Xuống', 'Đối thủ còn dưới nửa HP thì phải quỳ: −30% DEF, −60 SPD.'],
    chethem: ['Con Thì Không', 'Mỗi lần đối thủ Attack mà không chạm được bạn: Attack của bạn +12% tới hết trận, tối đa 36%.'],
    doicho: ['Đổi Chỗ', 'Né trọn thì tráo chỗ hai bên: pha sau đối thủ không Guard được.'],
  },
  viktor: {
    haitay: ['Lắp Thêm Tay', 'Attack trượt pha sau vẫn Guard được.'],
    bopnat: ['Bóp Nát', 'Đối thủ Dodge mà bị tay máy kẹp lại: đòn +40%.'],
    quatai: ['Quá Tải', 'Attack +35%, nhưng mỗi lần Attack bạn mất 4% HP.'],
    tugiu: ['Tay Không Buông', 'Attack trúng thì bàn tay bám lại hai pha: mỗi pha bóp 12% ATK và −60 SPD.'],
    giapthep: ['Vỏ Thép', 'Pha nào không Attack thì tay máy che người, đòn nhận vào giảm 30%.'],
    phauthuat: ['Ca Phẫu Thuật', 'Attack trúng thì hồi 25% sát thương vừa gây.'],
  },
  lysandra: {
    themdia: ['Đĩa Dự Phòng', 'Counterweight dùng được thêm 2 lần mỗi trận.'],
    nangtay: ['Nặng Tay', 'Đĩa cân trả lại 160% phần đã hứng.'],
    canbang: ['Cân Bằng', 'Cuối pha, bạn còn ít phần trăm HP hơn đối thủ thì hồi 5% HP.'],
    trubi: ['Trừ Bì', 'Mỗi đòn trúng bạn bị trừ thẳng 80 sát thương.'],
    lechcan: ['Lệch Cân', 'Đối thủ hơn bạn bao nhiêu phần trăm HP thì Attack +bấy nhiêu, tối đa 40%.'],
    quacan: ['Quả Cân', 'Đối thủ đánh vào lúc bạn Guard thì bị quả cân đè chân: pha sau không Dodge được.'],
  },
  edgar: {
    tradac: ['Trà Đặc', 'Độc của Steeped nặng thêm một nửa.'],
    rotdoi: ['Rót Hai Tách', 'Guard trúng đòn thì đối thủ ngấm 2 tầng độc thay vì 1.'],
    moitra: ['Mời Trà', 'Vào trận đối thủ đã ngấm sẵn 1 tầng độc, 4 pha sau mới tan.'],
    nhapngum: ['Nhấp Một Ngụm', 'Guard mà đối thủ không Attack: ngồi uống trà, hồi 5% HP.'],
    ngamroi: ['Ngấm Rồi', 'Mỗi tầng độc trên người đối thủ, Attack +15%.'],
    canly: ['Cạn Ly', 'Attack trúng lúc đối thủ đủ 3 tầng độc: độc phát một lượt, bằng hai pha rưỡi, rồi tan hết.'],
  },
  joel: {
    xaytuong: ['Xây Tường', 'Guard thì dựng một bức tường: đòn trúng kế tiếp giảm 45% rồi tường đổ.'],
    chiuluc: ['Điểm Chịu Lực', 'Cứ 100 DEF của đối thủ thì Attack +10%, tối đa 40%.'],
    cauthang: ['Cầu Thang Sai', 'Đối thủ Dodge thì bước hụt một bậc: mất 40% ATK, không đỡ được.'],
    cuangam: ['Cửa Ngầm', 'Dodge mà chậm hơn thì lùi qua cửa ngầm, đòn sượt chỉ còn một phần ba.'],
    vethem: ['Vẽ Thêm Nét', 'Mỗi pha không Attack vẽ thêm một nét: lần Attack tới +18% mỗi nét, tối đa 3 nét.'],
    vecon: ['Phải Về Với Con', 'Còn dưới 40% HP: Attack +45%.'],
  },
  dante: {
    dada: ['Da Đá', 'Titan coi thường cả đòn dưới 340, không chỉ dưới 250.'],
    namtieng: ['Năm Tiếng', 'Mỗi pha gồng lưng thêm: DEF +10%, tối đa 50%.'],
    phicong: ['Phí Cả Buổi Sáng', 'Đòn của đối thủ bị Titan coi thường: lần Attack tới của bạn +35%.'],
    nendat: ['Nện Đất', 'Attack thì đất rung thêm 15% ATK, không né, không đỡ được.'],
    buongtay: ['Buông Tay', 'Lần đầu trúng đòn mà còn dưới nửa HP: buông tảng bê tông xuống, 70% ATK, không đỡ được.'],
    buocnang: ['Bước Nặng', 'Cứ chậm hơn đối thủ 50 SPD thì Attack +6%, tối đa 30%.'],
  },
  mary: {
    thechan: ['Búp Bê Nhận Hết', 'Đòn đầu tiên trúng bạn mỗi trận, búp bê nhận trọn.'],
    bupcan: ['Búp Bê Cắn', 'Trúng đòn Attack thì búp bê nhảy ra cắn trả 20% ATK, không đỡ được.'],
    matcuc: ['Mắt Cúc', 'Búp bê nhìn chằm chằm: mỗi pha đòn của đối thủ yếu đi 5%, tối đa 25%.'],
    trontim: ['Trốn Tìm', 'Né trọn thì trốn luôn: pha sau đòn của đối thủ 50% trượt.'],
    khaulai: ['Khâu Lại', 'Cuối mỗi pha hồi 2% HP.'],
    goibo: ['Gọi Bố', 'Lần đầu trúng đòn mà còn dưới nửa HP: Joel chạy tới đánh 70% ATK, rồi chặn trọn đòn kế tiếp.'],
  },
  kaiden: {
    hoithem: ['Hơi Thứ Ba', 'Second Wind dài thêm một nhịp: Attack trúng thì được đánh tới 3 pha liền.'],
    cangdanh: ['Càng Đánh Càng Sung', 'Đòn Attack có được nhờ Second Wind +35%.'],
    rutcan: ['Rút Cạn', 'Mỗi đòn Attack trúng hút bớt 6% ATK của đối thủ tới hết trận, tối đa 30%.'],
    nintho: ['Nín Thở', 'Pha nào không Attack thì hồi 3% HP, lần Attack tới +20%.'],
    tamloc: ['Tâm Lốc', 'Đối thủ Dodge thì bị gió hút ngược lại, ăn 25% ATK, không đỡ được.'],
    hoicuoi: ['Hơi Cuối', 'Lần đầu trúng đòn mà còn dưới nửa HP: hồi 20% HP, pha sau vẫn Attack tiếp được.'],
  },
};
const LEO = {
  TRAN: 7, MUC: 5, KHAC: 1.15, NC_TRAN: [1, 3, 5], TOI_DA_THE: 4, HOI: 0.3, NV: Object.keys(NC),

  THE: ['smoke', 'protect', 'guard', 'remedy', 'lastbreath', 'adrenaline', 'quickstep', 'counter', 'switch', 'feint', 'bandage', 'whetstone', 'disarm', 'lucky', 'caltrops', 'beartrap', 'net', 'timebomb', 'venom', 'rot', 'taunt', 'tailwind', 'vantage', 'gacha', 'wild'],
  THE_DICH: ['smoke', 'protect', 'guard', 'remedy', 'adrenaline', 'quickstep', 'counter', 'bandage', 'whetstone', 'caltrops', 'beartrap', 'net', 'timebomb', 'venom', 'vantage'],
  CHI_SO: { atk: 0.08, def: 0.2, spd: 0.08, hp: 0.12 }, HOI_THEM: 0.4,
  DICH: { nipharie: [0.44, 0.78], noah: [0.36, 0.6], leon: [0.5, 0.85], clevia: [0.39, 0.68], luke: [0.43, 0.71], riina: [0.5, 0.845], sylvie: [0.515, 0.875], silas: [0.41, 0.7], vesper: [0.43, 0.74], gerald: [0.37, 0.63], noel: [0.43, 0.76], sora: [0.4, 0.68], selina: [0.42, 0.74], sol: [0.445, 0.765], viktor: [0.41, 0.7], lysandra: [0.45, 0.77], edgar: [0.42, 0.72], joel: [0.38, 0.65], dante: [0.44, 0.76], mary: [0.42, 0.72], kaiden: [0.47, 0.79] }, MUC_THEM: 0.02, TRUM: { nipharie: 0.74, noah: 0.6, leon: 0.8, clevia: 0.63, luke: 0.71, riina: 0.79, sylvie: 0.835, silas: 0.68, vesper: 0.72, gerald: 0.61, noel: 0.74, sora: 0.65, selina: 0.71, sol: 0.735, viktor: 0.67, lysandra: 0.72, edgar: 0.69, joel: 0.62, dante: 0.73, mary: 0.69, kaiden: 0.765 },
  vk: k => defWeapon(k),
  thuPham(n, ds) { return shuffle(ds.slice()).slice(0, n); },

  manh(nv, tran, muc) { const [a, b] = LEO.DICH[nv]; return (tran >= LEO.TRAN ? LEO.TRUM[nv] : a + (b - a) * (tran - 1) / (LEO.TRAN - 2)) + LEO.MUC_THEM * muc; },
  soTheDich(tran, muc) { return Math.min(3, (tran >= 5 ? 2 : tran >= 3 ? 1 : 0) + (muc >= 3 ? 1 : 0)); },
  hopThe(ds, nv) { const w = WEAPONS[defWeapon(nv)]; return ds.filter(f => fnFor(f, nv) && (f !== 'whetstone' || (w && w.atk > 0))); },
  moi(nv, muc, trum) { // một lượt leo mới
    const r = { nv, muc, tran: 1, mau: 1, nc: [], pct: { atk: 0, def: 0, spd: 0, hp: 0 }, the: LEO.thuPham(3, LEO.hopThe(LEO.THE, nv)), gap: [], buoc: 'cua' };
    const tnv = trum && NC[trum.nv] ? trum.nv : nv, tnc = trum && NC[trum.nv] ? trum.nc.filter(k => NC[tnv][k]) : []; // chưa có lượt trước: bản sao của chính người vừa chọn
    r.trum = { nv: tnv, nc: tnc.concat(LEO.thuPham(3 - tnc.length, Object.keys(NC[tnv]).filter(k => !tnc.includes(k)))).slice(0, 3), that: !!(trum && NC[trum.nv]) };
    LEO.moCua(r); return r;
  },
  moCua(r) {
    r.buoc = 'cua'; const canh = shuffle(CANH_THUONG.map(s => s.id));
    if (r.tran >= LEO.TRAN) { // hai cửa trùm: chính mình của lượt trước, hoặc một người bất kỳ ở form Artos (Clair 29/12 17:37: cho đủ cả dàn làm trùm)
      const ds = Object.keys(CHARS).filter(k => NC[k] && !CHARS[k].an && k !== r.nv && k !== r.trum.nv); r.cua = [{ nv: r.trum.nv, canh: canh[0], trum: true }, { nv: ds[ri(ds.length)], canh: canh[1], trum: true, khac: true }]; }
    else { let ds = Object.keys(CHARS).filter(k => NC[k] && !CHARS[k].an && k !== r.nv && !r.gap.includes(k)); if (ds.length < 2) ds = Object.keys(NC).filter(k => k !== r.nv); shuffle(ds); r.cua = [0, 1].map(i => ({ nv: ds[i], canh: canh[i] })); }
    for (const c of r.cua) c.the = LEO.thuPham(LEO.soTheDich(r.tran, r.muc), LEO.hopThe(LEO.THE_DICH, c.nv));
  },
  cap(r, c) { // hai đơn vị cho mkSide: bạn và đối thủ
    const mk = (nv, o) => Object.assign({ char: nv, w: defWeapon(nv), fear: 0, lives: 1, team: [nv], killedTurn: -9, alive: true }, o);
    return [mk(r.nv, { fns: r.the.slice(), nc: r.nc.slice(), leo: { k: 1, pct: r.pct, hp: r.pct.hp, mau: r.mau } }), mk(c.nv, { fns: c.the.slice(), nc: c.trum && !c.khac ? r.trum.nc.slice() : [], artos: !!c.trum, leo: { k: LEO.manh(r.nv, r.tran, r.muc) * (c.khac ? LEO.KHAC : 1) } })];
  },

  xong(r, X, win, nvDich) {
    for (const f in X.on) for (let n = X.on[f]; n > 0; n--) { const i = r.the.indexOf(f); if (i >= 0) r.the.splice(i, 1); }
    if (X.usedLB) { const i = r.the.indexOf('lastbreath'); if (i >= 0) r.the.splice(i, 1); }
    if (X.dead || X.hp <= 0 || win === 2) { r.mau = 0; r.buoc = 'thua'; return 'thua'; }
    if (r.tran >= LEO.TRAN) { r.buoc = 'pha'; return 'pha'; }
    r.gap.push(nvDich); r.mau = Math.min(1, X.hp / X.maxHp + LEO.HOI);
    r.buoc = 'thuong'; r.chon = LEO.phanThuong(r); return 'thuong';
  },
  phanThuong(r) {
    if (LEO.NC_TRAN.includes(r.tran)) return LEO.thuPham(3, Object.keys(NC[r.nv]).filter(k => !r.nc.includes(k))).map(k => ({ loai: 'nc', k }));
    const cs = shuffle(['atk', 'def', 'spd', 'hp']), o = [{ loai: 'cs', k: cs[0] }];
    o.push(r.mau < 0.9 ? { loai: 'hoi' } : { loai: 'cs', k: cs[1] });
    o.push(r.the.length < LEO.TOI_DA_THE ? { loai: 'the', k: pick1(LEO.hopThe(LEO.THE, r.nv).filter(f => !r.the.includes(f))) } : { loai: 'cs', k: cs[2] });
    return shuffle(o);
  },
  nhan(r, o) { // lấy một phần thưởng rồi sang trận kế
    if (o.loai === 'nc') r.nc.push(o.k); else if (o.loai === 'the') r.the.push(o.k); else if (o.loai === 'hoi') r.mau = Math.min(1, r.mau + LEO.HOI_THEM);
    else r.pct[o.k] = +(r.pct[o.k] + LEO.CHI_SO[o.k]).toFixed(3);
    r.chon = null; r.tran++; LEO.moCua(r);
  },
};
function pick1(a) { return a[ri(a.length)]; }
function mkSide(u, opp, scene) {
  const c = CHARS[u.char], w = u.w, W = w ? WEAPONS[w] : null;
  const team = u.team || [u.char];
  const sig = (c.sig && w === c.sig) || (u.char === 'noel' && w === 'vongten' && canUse('noel', 'vongten', team));
  const fx = teamFx(team);
  let wAtk = W ? W.atk : 0;
  if (w === 'kiem' && fx.links.includes('kiemdao')) wAtk = Math.round(wAtk * 1.5);
  const s = {
    char: u.char, w, fns: u.fns.slice(), sceneId: scene.id, team,
    atk0: c.atk + wAtk, def0: c.def + (W && W.def || 0), spd0: c.spd + (W ? W.spd : 0), wDef: W && W.def || 0, lives: u.lives || 3,
    pct: { atk: 0, def: 0, spd: 0 }, spdAdd: 0,
    hp: c.hp, maxHp: c.hp,
    fear: u.fear, steady: false, absorb: 0, parasolBlock: 0, protect: 0,
    counter: false, counterUsed: false, mult: 1, multWhy: null, riinaStack: 0, arrows: 0, dealt: 0,
    lastbreath: u.fns.includes('lastbreath'), teleport: u.fns.includes('teleport'), usedLB: false, usedTP: false,
    drone: false, ranged: false, chain: false, parasol: false, riina: false, gerald: u.char === 'gerald', archer: false,
    counterRate: fx.links.includes('anhem') ? 0.7 : R.counter,
    dead: false, escaped: false, lastS: null, sense: u.char === 'luke' ? 2 : 0, notes: [], buffs: [],
    wAtk, wSpd: W ? W.spd : 0, sig, smoke: 0, slow: 0, bandage: 0, tired: false, tiredNext: false, disarmed: false,
    bear: false, trapped: false, net: false, netted: 0, netNext: false, bomb: false, poison: 0, steep: 0, rot: false, taunted: 0, retal: false, feintNow: false, weak: 0, vantage: 0, curS: null,
    on: {}, shown: {}, flips: [], absorbQ: [], flipNext: [], peeked: {}, gacha: 0, gachaCrit: 0, gachaMiss: 0, allIn: false, encoreFn: u.encore || null, lastAct: null, // lật bài (Clair 13/12): lá úp đã có tác dụng thì lật lên cho bên kia thấy
  };
  for (const pk of (c.both ? phesOf(u.char) : [buffPhe(u.char, team)])) { // Mary ăn buff cả hai phe (Clair 13/12)
    const P = fx.phe[pk];
    if (P) { if (P.stat === 'hp') s.hpPct = (s.hpPct || 0) + P.pct; else s.pct[P.stat] += P.pct; s.buffs.push(`${P.ten} ${pctTxt(P.pct)} ${STAT_TEN[P.stat]}`); }
  }
  if (u.char === 'joel') s.blueprint = true;
  if (u.char === 'dante') s.titan = true;
  if (u.char === 'mary' && fx.links.includes('bocon')) { const b = N.bocon * (sig ? N.boconKeep : 1); s.pct.atk += b; s.pct.def += b; s.pct.spd += b; s.buffs.push('Bố con ' + pctTxt(b) + ' ATK, DEF, SPD' + (sig ? ' (Keepsake)' : '')); }
  if (u.char === 'luke' && fx.links.includes('baoho')) { s.pct.atk += N.baohoAtk; s.pct.def += N.baohoDef; s.buffs.push('Bảo hộ ' + pctTxt(N.baohoAtk) + ' ATK, ' + pctTxt(N.baohoDef) + ' DEF'); }
  if (u.char === 'mary' && fx.links.includes('baoho')) { const b = N.baohoMary * (sig ? N.baohoKeep : 1); s.pct.def += b; s.pct.spd += b; s.buffs.push('Bảo hộ ' + pctTxt(b) + ' DEF, SPD' + (sig ? ' (Keepsake)' : '')); } // Clair 13/12: Bảo hộ hai chiều
  if (u.bocon && u.char === 'mary') { s.pct.atk += N.boconMary; s.buffs.push('Bố con ' + pctTxt(N.boconMary) + ' ATK'); } // Clair 13/12: Joel mất tim thì trận kế Mary +30%
  if (u.victus && (u.char === 'nipharie' || u.char === 'sol')) { s.pct.atk += N.victus; s.buffs.push('Nhà Victus ' + pctTxt(N.victus) + ' ATK'); } // 0.77
  if (u.char === 'vesper' && sig) { s.pct.atk += 0.2; }
  if (u.char === 'leon' && sig) s.chain = true;
  if (W && W.xa) s.wXa = s.ranged = true; if (W && W.phan && s.counterRate < W.phan) { s.rateCu = s.counterRate; s.counterRate = W.phan; } // Súng bạc, Vuốt sắt
  if (u.char === 'riina' && sig) { s.parasol = true; s.parasolBlock = 1; s.riina = true; }
  if (u.char === 'sylvie' && sig) { s.ranged = true; s.drone = true; s.absorb += 1; }
  if (u.char === 'sora' && sig) { s.ranged = !!N.soraRanged; s.arrest = !!N.soraArrest; } // Arrest: còng ném tầm xa
  if (u.char === 'selina') s.understudy = true;
  if (u.char === 'viktor' && sig) { s.ranged = true; s.limb = true; } // Phantom Limb
  if (u.char === 'lysandra' && sig) { s.cw = N.cwUses; s.cwStore = 0; } // Counterweight
  if (u.char === 'edgar' && sig) s.steeped = true; // Steeped
  if (u.char === 'nipharie' && sig) { s.ranged = true; s.blade = true; s.bladeOut = false; s.cochu = fx.links.includes('cochu') ? 1 : 0; } // Switchblade + liên kết Cô chủ
  if (u.char === 'sol' && scene.id !== 'khachsan') s.dominion = N.domUses; // Khách sạn: không ai Teleport được
  if ((u.char === 'noah' || u.char === 'noel') && sig) { s.ranged = true; s.archer = true; s.arrowMax = u.char === 'noel' ? 2 : 3; } // Clair 12/12: Ké tên của Noid tích tối đa 2
  if (scene.id === 'santap' && (w === 'kiem' || w === 'kiemtre')) { s.pct.atk += 0.15; s.wPct = 0.15; }
  if (scene.id === 'tiemkygui' && (w === 'daobep' || w === 'kiemtre')) { s.pct.atk += 0.15; s.wPct = 0.15; }
  if (scene.id === 'benhvien') { s.hp = s.maxHp = Math.round(c.hp * 1.15); }
  if (s.hpPct) { s.hp = s.maxHp = Math.round(s.maxHp * (1 + s.hpPct)); } // AWD +HP
  if (scene.id === 'gatau') s.steady = true;
  if (scene.id === 'khachsan') { s.teleport = false; }
  if (u.traumaVs && u.traumaVs === opp.char) { s.pct.atk -= 0.1; s.trauma = true; }
  if (u.artos) s.artos = true;
  if (u.lac === 1) s.lac = 1; // đã lắc, còn một lần thức tỉnh (0.68)
  if (u.tinh) { s.tinh = true; if (CHIEU[u.char]) s.chieuT = 1; } // đã Thức Tỉnh ở trận trước: giữ lá và chiêu, không giữ chỉ số
  if (u.form && CHIEU[u.char]) s.chieuA = 1;
  if (u.form) { s.artos = s.hoa = true; for (const x in FORM) if (x !== 'hp') s.pct[x] += FORM[x]; s.hp = s.maxHp = Math.round(s.maxHp * (1 + FORM.hp)); s.buffs.push(FORM_CHU); } // form Artos trong ván thường (0.64)
  if (u.nc && u.nc.length && (sig || !c.sig)) { s.nc = {}; for (const k of u.nc) s.nc[k] = 1; if (s.nc.vong5) s.arrowMax = NCN.vong5; if (s.nc.nhinthem) s.sense += NCN.nhinthem; if (s.nc.muonten && !s.archer) { s.ranged = true; s.archer = true; s.arrowMax = NCN.tenMuon; s.muon = 1; } if (s.nc.themdom && s.dominion) s.dominion += NCN.domThem; if (s.nc.themdia) s.cw += NCN.themdia; if (s.nc.thechan) s.do1 = 1; if (s.nc.goibo) s.bo0 = 1; } // leo ảo cảnh
  if (opp.nc && opp.nc.includes('congtay') && CHARS[opp.char] && opp.w === CHARS[opp.char].sig) s.cong = NCN.cong;
  if (u.leo) { const L = u.leo, k = L.k || 1; s.atk0 = Math.round(s.atk0 * k); s.def0 = Math.round(s.def0 * Math.min(1, k)); if (k !== 1) { s.donHe = k; s.defHe = Math.min(1, k); } s.goc0 = [Math.round(c.atk * k), Math.round(c.def * Math.min(1, k))]; for (const x of ['atk', 'def', 'spd']) s.pct[x] += (L.pct && L.pct[x]) || 0; s.maxHp = Math.round(s.maxHp * k * (1 + (L.hp || 0))); s.hp = Math.max(1, Math.round(s.maxHp * (L.mau == null ? 1 : L.mau))); }
  if (u.twin) { const tp = u.twin === 2 ? 0.25 : 0.1; s.pct.atk += tp; s.twin = true; s.buffs.push('Song sinh ' + pctTxt(tp) + ' ATK'); } // 0.47 (Clair 14/12): đứa kia chết thì trận kế +10% (0.28: +25%); gục hẳn +25% tới hết ván (0.28: +40%)
  return s;
}
function fitOf(s, st, stat) { let p = 0; for (const f of sceneFit(s.char, tagsAt(st), s)) if (f.stat === stat) p += f.pct; return p; }
function flying(s, st, o) { return !!(s.bay > 0 || s.drone && (st.scene.troi || co(s, 'lentroi')) && !(o && o.chain)); } // Clair 11/12: chỗ nào không có trần là bay được
function co(s, k) { return !!(s.nc && s.nc[k]); } // có nâng cấp k (leo ảo cảnh); ngoài chế độ đó nc luôn trống
function matNang(s) { return co(s, 'matxich') ? Math.min(3, Math.max(0, Math.floor((1 - s.hp / s.maxHp) / 0.25 + 1e-9))) : 0; } // Mắt Xích Nặng: mấy nấc 25% HP đã mất
function atkRaw(s, st) { return Math.max(1, Math.round(s.atk0 * (1 + s.pct.atk + fitOf(s, st, 'atk') + matNang(s) * NCN.nang + (s.khanDai > 0 ? CHN.hatAtk : 0) + (s.bay > 0 ? CHN.bayAtk : 0) + (s.gio3 > 0 ? CHN.gio3Atk : 0) - (s.im > 0 ? CHN.imAtk : 0) - NCN.rutcan * (s.kiet || 0))) + (s.cA || 0)); }
function defRaw(s, st) { return Math.max(0, Math.round(s.def0 * (1 + s.pct.def + fitOf(s, st, 'def') + (co(s, 'namtieng') ? NCN.namtieng * Math.min(NCN.tiengMax, s.nhip || 0) : 0)) * (1 - NCN.oMo * (s.oMo || 0)) * (s.quy ? 1 - NCN.quyDef : 1)) + (s.cD || 0)); }

function oppIn(s, st) { return st && st.A ? (st.A === s ? st.B : st.B === s ? st.A : null) : null; }


function study(s, st) {
  if (!s.understudy || !st || st.phase < (co(s, 'hocsom') ? NCN.hocPha : 4)) return null;
  if (!s.copy) { const o = oppIn(s, st); if (!o) return null; s.copy = { atk: Math.round(atkRaw(o, st) / (o.donHe || 1)) - atkRaw(s, st), def: Math.round(defRaw(o, st) / (o.defHe || 1)) - defRaw(s, st), spd: spdBase(o, s, st) - spdBase(s, o, st) }; /* donHe, defHe: đối thủ ở leo ảo cảnh, trùm hai người đánh bị nhân số lên xuống; Selina chép số gốc của người đó */ if (co(s, 'giucu')) for (const k in s.copy) s.copy[k] = Math.max(0, s.copy[k]); }
  return s.copy;
}
function effAtk(s, st) { const c = study(s, st), v = c ? Math.max(1, atkRaw(s, st) + c.atk) : atkRaw(s, st); return s.vai > 0 ? Math.max(v, s.vaiS[0]) : v; } // vai: Lead Role (Selina)
function effDef(s, st) { if (s.sap > 0) return 0; /* Demolition */ const v = defRaw(s, st), c = study(s, st); if (s.vai > 0) return Math.max(s.vaiS[1], v + (c ? c.def : 0)); return c ? Math.max(0, v + c.def) : s.bladeOut && !s.cochu ? Math.round(v * N.swDef) : v; } // Switchblade: đao ở ngoài thì DEF giảm nửa, có Cô chủ thì giữ nguyên cả trận (cochu 2 = đã báo, băng chữ chỉ hiện một lần)
function bladeRate(s, o, st) { return effSpd(s, o, st) > effSpd(o, s, st) ? N.swFast : N.swSlow; } // nhát về mạnh bao nhiêu phần ATK

function spdBase(s, o, st) { return st && st.spdSwap > 0 && o && o.char ? spdRaw(o, s, st) : spdRaw(s, o, st); }
function effSpd(s, o, st) { const v = spdBase(s, o, st), c = o && oppIn(s, st) === o ? study(s, st) : null, w = c ? v + c.spd : v; return s.vai > 0 ? Math.max(w, s.vaiS[2]) : w; }
function spdRaw(s, o, st) {
  let v = s.spd0 + s.spdAdd + s.spd0 * s.pct.spd;
  if (st) { if (st.scene.id === 'thanhpho' && flying(s, st, o)) v += R.spdUnit; if (st.scene.id === 'maimua' && !flying(s, st, o)) v -= R.spdUnit; }
  if (o && o.chain) v -= R.chain + (o.siet || 0);
  if (s.slow > 0) v -= N.caltrops; // Caltrops của đối thủ
  if (s.ghim) v -= NCN.ghim; if (s.xieng) v -= NCN.xieng * s.xieng; if (s.quy) v -= NCN.quySpd; if (s.kep > 0) v -= NCN.kepSpd; // Ghim Bóng, Xiềng Chân
  if (s.hutGio > 0) v -= CHN.gio; if (s.gioThem > 0) v += CHN.gio; // Slipstream
  if (s.lenh > 0) v -= N.lenh; // Lệnh bắt (Sora ghế)
  if (s.tired) v *= 1 - N.dodgeTired; // Clair 12/12: vừa né trọn thì pha sau −20% SPD
  return Math.round(v);
}
function shadowOn(s, st) { return s.gerald && (co(s, 'thapden') || (hasTag(st, 'den') && !hasTag(st, 'toi'))); }
function direct(from, to, n) { n = Math.max(0, Math.round(n)); to.hp -= n; from.dealt += n; return n; }

function strike(att, def, raw, st, ev, guard, graze) {
  if (raw <= 0) return 0;
  if (def.chanPha) { def.biDanh = 1; ev && ev.push([def, 'Last Link chặn trọn đòn']); return 0; }
  if (def.buoc) { def.fx.sap = 'UNTOUCHABLE'; ev && ev.push([def, 'Untouchable: đòn không chạm tới']); return 0; }
  if (def.boNe && def.curS === 0) { ev && ev.push([def, 'đòn chỉ trúng cái bóng']); return 0; }
  if (def.nguoc) { const n = direct(def, att, Math.max(raw * R.floor, raw - effDef(att, st) * R.defHit) * CHN.nguoc); def.cf.push({ k: 'nguoc', n }); ev && ev.push([def, 'Headwind thổi đòn ngược về, ' + n]); return 0; }
  if (def.nuot > 0) { def.nuot = 0; const n = direct(def, att, raw * CHN.nuot); def.cf.push({ k: 'nuot', n }); ev && ev.push([def, 'Downpour nhả lại ' + n]); return 0; }
  if (def.bongNuot > 0) { def.bongNuot = 0; ev && ev.push([def, 'Eclipse: đòn trượt hẳn']); return 0; }
  if (def.oNo > 0) { def.oNo--; ev && ev.push([def, 'Full Bloom chặn trọn đòn']); return 0; }
  if (att.choi) { if (st.eval) raw *= 1 - NCN.choitai; else if (rnd() < NCN.choitai) { ev && ev.push([def, 'đối thủ ù tai, đòn trượt']); return 0; } } // Chói Tai
  if (def.tron && att.curS === 0) { if (st.eval) raw *= 1 - NCN.trontim; else if (rnd() < NCN.trontim) { def.fx.sap = 'TRỐN RỒI'; ev && ev.push([def, 'Trốn Tìm: đánh vào chỗ trống']); return 0; } }
  if (co(def, 'matcuc') && def.nhip) raw *= 1 - NCN.matcuc * Math.min(NCN.cucMax, def.nhip);
  if (att.domBoost) { att.domBoost = false; raw *= 1 + (co(att, 'saugay') ? NCN.saugay : N.domBoost); } // Dominion: đòn ngay sau cú dịch chuyển +25%
  if (def.parasol && att.ranged) { raw *= NCN.oArtos; if (co(def, 'chopo')) def.fx.choc = 1; if (!(def.parasolBlock > 0)) ev && ev.push([def, 'Ô đỡ nửa đòn tầm xa']); } // 0.76 (Clair 31/12): form nào ô cũng chỉ chặn nửa đòn tầm xa (trước chặn hết)
  if (def.parasolBlock > 0 && !att.chain) { def.parasolBlock--; if (co(def, 'chopo')) def.fx.choc = 1; ev && ev.push([def, 'Ô xoay chặn trọn đòn']); return 0; }
  if (def.cua > 0) { def.cua = 0; ev && ev.push([def, 'Cửa đóng sập, chặn trọn đòn']); return 0; }
  if (def.do1 > 0) { def.do1 = 0; def.fx.sap = 'BÚP BÊ NHẬN HẾT'; ev && ev.push([def, 'Búp Bê Nhận Hết: chặn trọn đòn']); return 0; }
  if (def.bo > 0) { def.bo = 0; def.fx.sap = 'BỐ CHẶN'; ev && ev.push([def, 'Joel chặn trọn đòn']); return 0; }
  if (def.absorb > 0) { def.absorb--; const q = def.absorbQ && def.absorbQ.shift(); if (q) flipFn(def, q); ev && ev.push([def, q === 'decoy' ? 'đòn đánh vào hình nhân' : 'đòn bị chặn trọn']); return 0; }
  if (def.smoke > 0) { if (st.eval) raw *= 1 - N.smokeMiss; else if (rnd() < N.smokeMiss) { flipFn(def, 'smoke'); ev && ev.push([def, 'khói che, đòn trượt']); return 0; } }
  if (def.dominion > 0 && !N.domDodge) { def.dominion--; def.domBoost = true; ev && ev.push([def, 'Dominion: dịch chuyển, né trọn']); return 0; }
  const D = att.weak > 0 || att.xuyen ? 0 : effDef(def, st) * (att.blueprint ? N.bpDef : 1) * (att._hai ? 0.5 : 1) * (co(att, 'saulung') && effSpd(att, def, st) > effSpd(def, att, st) ? NCN.saulung : 1); // Weak Point: bỏ qua DEF; Blueprint (Joel): bỏ qua nửa DEF
  if (def.bladeOut && def.cochu === 1 && !(att.weak > 0)) { def.cochu = 2; ev && ev.push([def, 'Cô chủ: đao ở ngoài vẫn giữ nguyên DEF']); }
  const cut = (st.scene.id === 'giangduong' ? 0.4 : R.guardCut) * (att.blueprint || att.titan || co(att, 'cuasau') ? N.bpGuard : 1); // Blueprint, Titan, Cửa Sau: Guard chỉ chặn nửa
  let d = guard ? raw * (1 - cut) - D * R.defGuard : raw - D * R.defHit;
  d = Math.max(raw * R.floor, d);
  if (graze) d *= R.graze * (co(def, 'cuangam') ? NCN.cuangam : 1);
  if (def.vantage > 0 && def.curS !== 0) { d *= 1 - N.vantage; flipFn(def, 'vantage'); } // Vantage: không Attack thì đỡ 30%
  if (def.bay > 0) d *= CHN.bay; else if (flying(def, st, att) && !(att.ranged || att.chain || att.parasol)) d /= 2;
  if (def.nc) {
    if (co(def, 'daochan') && (def.bladeOut || def.b2 > 0)) { d *= 1 - NCN.daochan; def.fx.chan = 1; ev && ev.push([def, 'Đao Chặn: đao lao về đỡ, đòn giảm 30%']); }
    if (co(def, 'matbao') && st.phase <= NCN.matPha) { d *= 1 - NCN.matbao; def.fx.do = 'MẮT BÃO'; ev && ev.push([def, 'Mắt Bão cản, đòn giảm 40%']); }
    if (co(def, 'bongo') && def.hp < def.maxHp / 2) { d *= 1 - NCN.bongo; def.fx.do = 'BÓNG Ô'; ev && ev.push([def, 'Bóng Ô che, đòn giảm 25%']); }
    if (co(def, 'chiadau')) { d *= 1 - NCN.chiadau; def.fx.do = 'CHIA ĐAU'; ev && ev.push([def, 'Chia Đau: Noah chịu cùng, đòn giảm 18%']); }
    if (guard && co(def, 'khienchan')) { d *= 1 - NCN.khienchan; def.fx.do = 'KHIÊN'; ev && ev.push([def, 'Khiên Chống Bạo Động: đòn giảm thêm 35%']); }
    if (co(def, 'chiuthay') && !def.chiu && d > 0) { d *= 1 - NCN.chiuthay; def.chiu = 1; def.fx.do = 'BÓNG CHỊU THAY'; ev && ev.push([def, 'Bóng Chịu Thay: đòn giảm 60%']); }
    if (co(def, 'giapthep') && def.curS !== 0) { d *= 1 - NCN.giapthep; def.fx.do = 'VỎ THÉP'; ev && ev.push([def, 'Vỏ Thép: tay máy che, đòn giảm 30%']); }
    if (def.tuong && d > 0) { d *= 1 - NCN.xaytuong; def.tuong = 0; def.fx.do = 'TƯỜNG ĐỔ'; ev && ev.push([def, 'Xây Tường: đòn giảm 45%, tường đổ']); }
    if (co(def, 'trubi') && d > 1) { d = Math.max(1, d - NCN.trubi); def.fx.do = 'TRỪ BÌ'; ev && ev.push([def, 'Trừ Bì: đòn bớt ' + NCN.trubi]); }
    if (co(def, 'vongkhien') && def.arrows > 0) { d *= 1 - NCN.vongkhien * def.arrows; def.fx.khien = def.arrows; ev && ev.push([def, 'Vòng Khiên đỡ bớt ' + Math.round(NCN.vongkhien * def.arrows * 100) + '%']); }
  }
  if (def.dungLai > 0) { def.dungLai--; d *= CHN.dungLai; ev && ev.push([def, 'Scaffold: đòn giảm một nửa']); }
  if (def.nut > 0) { d *= 1 + CHN.nut; ev && ev.push([def, 'đang ngã, đòn trúng +' + Math.round(CHN.nut * 100) + '%']); }
  if (def.titan && (def.khongLui > 0 || !att.blueprint) && d < (def.khongLui > 0 ? CHN.khongLui : co(def, 'dada') ? NCN.dada : N.titanUnder)) { d *= N.titanHit; if (co(def, 'phicong') && att.curS === 0) def.phiNext = 1; ev && ev.push([def, 'Titan: da cứng, đòn chỉ trầy']); } // Titan (Dante); Joel bỏ qua
  if (def.protect && Math.round(d) > 0) flipFn(def, 'protect');
  d = Math.round(d) - def.protect;
  if (d <= 0) return 0;
  if (att.weak > 0) flipFn(att, 'weakpoint');
  if (att.cw > 0 && att.cwStore > 0) { const x = Math.round(att.cwStore * (co(att, 'nangtay') ? NCN.nangtay : 1)); d += x; if (co(att, 'nangtay')) att.fx.nhan = 'nangtay'; att.cwStore = 0; att.cw--; ev && ev.push([att, 'Counterweight trả lại ' + x]); }
  const warded = def.ward > 0; if (warded) { def.ward = 0; d = Math.max(1, Math.round(d * N.ward)); }
  if (def.om) { def.omDon = (def.omDon || 0) + d; ev && ev.push([def, 'Cradle: búp bê chịu hết đòn']); return 0; }
  def.hp -= d; att.dealt += d; def._dinh = (def._dinh || 0) + d; if (co(def, 'bangchung')) def.bcMoi = (def.bcMoi || 0) + 1;
  if (def.nc && def.hp > 0 && def.hp < def.maxHp / 2 && !def.nuaDa) {
    if (co(def, 'dongsap')) { def.nuaDa = 1; def.cua = 1; def.fx.sap = 'ĐÓNG SẬP'; ev && ev.push([def, 'Đóng Sập: cửa sập xuống, chờ chặn đòn kế']); }
    if (co(def, 'nemkhoi')) { def.nuaDa = 1; def.smoke = Math.max(def.smoke, NCN.khoi + 1); def.fx.sap = 'THẢ KHÓI'; ev && ev.push([def, 'Thả Khói: 2 pha sau đòn dễ trượt']); }
    if (co(def, 'buongtay')) { def.nuaDa = 1; def.buong = 1; }
    if (def.bo0) { def.nuaDa = 1; def.bo0 = 0; def.goi = 1; def.bo = 1; }
    if (co(def, 'hoicuoi')) { def.nuaDa = 1; def.hoiCuoi = 1; hoiNc(def, 'hoicuoi', NCN.hoicuoi, ev); }
    if (co(def, 'aokhoac') && !def.rot) { def.nuaDa = 1; const h = Math.round(def.maxHp * NCN.aokhoac); def.hp += h; def.fx.hoi = (def.fx.hoi || 0) + h; def.fx.sap = 'ÁO KHOÁC CỦA MẸ'; ev && ev.push([def, 'Áo Khoác Của Mẹ: hồi ' + h]); }
  }
  if (warded) { const n = direct(def, att, N.wardHit); ev && ev.push([def, 'Chắn cửa: đòn giảm nửa, chém trả ' + n]); } // Pharia ghế
  if (def.net) { def.net = false; att.netNext = true; flipFn(def, 'net'); ev && ev.push([att, 'dính Net, pha sau không được Dodge']); } // 0.32: trúng đòn là trói
  if (def.riina) def._hitNow = (def._hitNow || 0) + 1;
  if (def.counter && !def.counterUsed) { def.counterUsed = true; flipFn(def, 'counter'); direct(def, att, N.counterFn); ev && ev.push([def, 'Counter trả ' + N.counterFn]); }
  return d;
}

function don(att, def, raw, st, ev, guard, graze) {
  if (!att.nc || raw <= 0) { const h = strike(att, def, raw, st, ev, guard, graze); if (h > 0) att._an = 1; return h; }
  let hit; { const [k, nhan] = tangDon(att, def, st); if (k > 1) { raw *= k; att.fx.nhan = nhan; ev && ev.push([att, NC[att.char][nhan][0] + ': đòn +' + Math.round((nhan === 'saugay' ? NCN.saugay : k - 1) * 100) + '%']); } }
  if (co(att, 'muaten') && att.arrows >= 3) {
    if (st.eval) raw *= 1 + NCN.muaten * (R.crit - 1);
    else { const c = Array.from({ length: att.arrows }, () => rnd() < NCN.muaten ? 1 : 0), n = c.reduce((a, b) => a + b, 0); raw *= 1 + n / c.length * (R.crit - 1); att.fx.mua = c; ev && ev.push([att, 'Mưa Tên: ' + c.length + ' mũi' + (n ? ', ' + n + ' mũi chí mạng' : '')]); }
  }
  if (co(att, 'haidau')) {
    att._hai = true; const a = strike(att, def, raw * NCN.haidau, st, ev, guard, graze), b = def.hp > 0 ? strike(att, def, raw * NCN.haidau, st, ev, guard, graze) : null; att._hai = false;
    att.fx.hai = b == null ? [a] : [a, b]; hit = a + (b || 0);
  } else hit = strike(att, def, raw, st, ev, guard, graze);
  if (hit > 0 && co(att, 'dongdau') && att.arrows >= 3) { def.dauNext = 1; ev && ev.push([def, 'bị Đóng Dấu, pha sau không Guard được']); }
  if (hit > 0) {
    att._trung = 1;
    if (co(att, 'vongam')) def.voNext = 1;
    if (co(att, 'rutcan') && !(def.kiet >= NCN.kietMax)) { def.kiet = (def.kiet || 0) + 1; att.fx.kiet = def.kiet; ev && ev.push([def, 'bị hút cạn hơi, −' + Math.round(NCN.rutcan * def.kiet * 100) + '% ATK']); }
    if (co(att, 'tugiu')) { def.kepNext = NCN.kepPha; ev && ev.push([def, 'bị bàn tay máy bám lại']); }
    if (co(att, 'phauthuat') && !att.rot) { const h = Math.min(att.maxHp - att.hp, Math.round(hit * NCN.phauthuat)); if (h > 0) { att.hp += h; att.fx.hoi = (att.fx.hoi || 0) + h; att.fx.sap = 'CA PHẪU THUẬT'; ev && ev.push([att, 'Ca Phẫu Thuật hồi ' + h]); } }
    if (co(att, 'choitai')) { def.choiNext = 1; ev && ev.push([def, 'ù tai, pha sau dễ đánh trượt']); }
    if (co(att, 'ghimbong')) { def.ghimNext = 1; ev && ev.push([def, 'bị ghim bóng, pha sau −150 SPD']); }
    if (co(att, 'xiengchan') && !(def.xieng >= NCN.xiengMax)) { def.xieng = (def.xieng || 0) + 1; ev && ev.push([def, 'thêm một vòng xiềng, −' + NCN.xieng * def.xieng + ' SPD']); }
    if (co(att, 'khoatay')) { att.khoaDem = (att.khoaDem || 0) + 1; if (att.khoaDem >= NCN.khoaDu) { att.khoaDem = 0; def.tayNext = 1; ev && ev.push([def, 'bị khoá tay, pha sau không Attack được']); } }
    if (co(att, 'motoang') && !(def.oMo >= NCN.oMoMax)) { def.oMo = (def.oMo || 0) + 1; att.fx.mo = def.oMo; ev && ev.push([def, 'bị mở một ổ khoá, −' + Math.round(NCN.oMo * def.oMo * 100) + '% DEF']); }
    if (co(att, 'diemyeu') && !(def.diem >= NCN.diemMax)) { def.diem = (def.diem || 0) + 1; ev && ev.push([def, 'lộ ' + def.diem + ' điểm yếu']); }
    if (co(att, 'khoachan')) { def.khoaNext = 1; ev && ev.push([def, 'bị Khoá Chân, pha sau không Dodge được']); }
    if (co(att, 'phongdien')) { def.teNext = 1; att.fx.dien = 1; ev && ev.push([def, 'bị tê, đòn pha sau −25%']); }
    if (co(att, 'locxoay')) { def.locNext = NCN.locPha; ev && ev.push([def, 'bị lốc xoáy bám theo']); }
  }
  return hit;
}

function tangDon(X, O, st) {
  if (!X.nc) return [1, null]; let k = 1, ten = null, lon = 0; const g = (c, n, v) => { if (c && v > 0 && co(X, n)) { k *= 1 + v; if (v > lon) { lon = v; ten = n; } } };
  g(X.van >= NCN.vanNac, 'vannang', NCN.vannang); g(X.thay, 'batthop', NCN.batthop); g(!X.rut, 'rutkiem', NCN.rutkiem); g(O.diem, 'diemyeu', NCN.diemyeu * (O.diem || 0)); g(O.hp < O.maxHp * NCN.ketMau, 'ketlieu', NCN.ketlieu);
  g(X.ngam, 'ngam', NCN.ngam); g(X.gio, 'dongio', NCN.dongio); if (co(X, 'cuoigio')) g(1, 'cuoigio', NCN.cuoigio * Math.max(0, Math.min(NCN.cuoiMax, Math.floor((effSpd(X, O, st) - effSpd(O, X, st)) / 50))));
  g(X.cao, 'caotrao', NCN.caotrao * (X.cao || 0)); g(st.phase >= NCN.lastPha, 'lastcall', NCN.lastcall); g(X.nhip, 'bongdai', NCN.bongdai * Math.min(NCN.bongMax, X.nhip || 0)); g(X.ap, 'apsat', NCN.apsat); g(X.dem >= NCN.demDu, 'lenglang', NCN.lenglang);
  g(X.bc, 'bangchung', NCN.bangchung * (X.bc || 0)); g(st.phase <= NCN.apPha, 'apvao', NCN.apvao); g(X.batc, 'batchuoc', NCN.batchuoc); g(X.copy, 'nhapvai', NCN.nhapvai);
  g(X.domBoost, 'saugay', 1e-9); g(hpPct(X) > hpPct(O), 'ngaivang', NCN.ngaivang); g(X.che, 'chethem', NCN.chethem * (X.che || 0)); g(1, 'quatai', NCN.quatai); g(1, 'lechcan', Math.min(NCN.lechMax, hpPct(O) - hpPct(X))); g(O.steep + O.poison, 'ngamroi', NCN.ngamroi * (O.steep + O.poison));
  if (co(X, 'chiuluc')) g(1, 'chiuluc', NCN.chiuluc * Math.min(NCN.chiuMax, Math.floor(effDef(O, st) / 100))); g(X.ve, 'vethem', NCN.vethem * (X.ve || 0)); g(X.hp < X.maxHp * NCN.veMau, 'vecon', NCN.vecon); g(X.phi, 'phicong', NCN.phicong); if (co(X, 'buocnang')) g(1, 'buocnang', NCN.buocnang * Math.max(0, Math.min(NCN.buocMax, Math.floor((effSpd(O, X, st) - effSpd(X, O, st)) / 50))));
  g(X.hoi, 'cangdanh', NCN.cangdanh); g(X.nin, 'nintho', NCN.ninDon); // 0.78
  return [k, ten];
}

function tuDanh(X, O, sx, so, st, ev) {
  if (!X.nc) return; const them = (k, f, t) => { if (X.dead || O.dead || X.escaped || O.escaped || !(X.hp > 0) || !(O.hp > 0)) return; const n = f(effAtk(X, st)); (X.fx.them || (X.fx.them = [])).push({ k, n }); ev && ev.push([X, t + (n > 0 ? ', ' + n : ', không trúng')]); };
  const g = so === 1, danh = v => a => strike(X, O, a * v, st, ev, g), thang = v => a => direct(X, O, a * v);
  if (X.fx.choc) them('chopo', danh(NCN.chopo), 'Chóp Ô đâm trả');
  if (co(X, 'chiabay') && sx !== 0) them('chiabay', danh(NCN.chiabay), 'Chìa Bay tự phóng');
  if (co(X, 'bungnan') && sx === 0 && X.riinaStack > 0) { const n = Math.min(NCN.nanMax, X.riinaStack); them('bungnan', thang(NCN.bungnan * n), 'Bung Nan: ' + n + ' nan ô phóng ra'); }
  if (X.fx.lg) them('luoigio', danh(NCN.luoigio), 'Lưỡi Gió vòng lại');
  if (co(X, 'locxoay') && O.loc > 0) them('locxoay', thang(NCN.locxoay), 'Lốc Xoáy cứa');
  if (co(X, 'haidrone')) them('haidrone', danh(NCN.haidrone), 'Drone Thứ Hai bắn');
  if (co(X, 'thabom') && ((X.nhip || 0) + 1) % NCN.nhip === 0) them('thabom', thang(NCN.thabom), 'Drone thả bom');
  if (co(X, 'bongtheo') && sx === 0) them('bongtheo', danh(NCN.bongtheo), 'Bóng Đánh Theo');
  if (co(X, 'anhban') && sx === 2) them('anhban', danh(NCN.anhban), 'Noah bắn một mũi tên');
  if (co(X, 'vongam') && O.vo) them('vongam', thang(NCN.vongam), 'Vọng Âm ngân lại');
  if (co(X, 'nhailai') && so === 0 && X._dinh > 0) { const n = Math.round(X._dinh * NCN.nhailai); them('nhailai', () => direct(X, O, n), 'Nhại Lại đúng đòn vừa rồi'); }

  if (co(X, 'tugiu') && O.kep > 0) them('tugiu', thang(NCN.tugiu), 'Tay Không Buông bóp');
  if (co(X, 'cauthang') && so === 2) them('cauthang', thang(NCN.cauthang), 'Cầu Thang Sai: bước hụt');
  if (co(X, 'tamloc') && so === 2) them('tamloc', thang(NCN.tamloc), 'Tâm Lốc hút ngược lại');
  if (co(X, 'nendat') && sx === 0) them('nendat', thang(NCN.nendat), 'Nện Đất');
  if (co(X, 'canly') && sx === 0 && X._trung && O.steep + O.poison >= N.venomMax) { const n = docTru(X, O) * NCN.canly; O.steep = 0; O.poison = 0; them('canly', () => direct(X, O, n), 'Cạn Ly: độc phát một lượt'); }
  if (co(X, 'bupcan') && so === 0 && X._dinh > 0) them('bupcan', thang(NCN.bupcan), 'Búp Bê Cắn trả');
  if (X.buong) { X.buong = 0; them('buongtay', thang(NCN.buongtay), 'Buông Tay: tảng bê tông rơi xuống'); }
  if (X.goi) { X.goi = 0; them('goibo', thang(NCN.goibo), 'Gọi Bố: Joel chạy tới'); }
}

function docTru(O, X) { return N.venom * (X.poison + X.steep * (co(O, 'tradac') ? NCN.tradac : 1) + (X.traDen > 0 ? CHN.tra : 0)); }
function hoiNc(X, k, n, ev) { if (X.rot || !(X.hp > 0)) return; const h = Math.min(X.maxHp - X.hp, Math.round(X.maxHp * n)); if (h > 0) { X.hp += h; X.fx.hoi = (X.fx.hoi || 0) + h; X.fx.sap = NC[X.char][k][0].toUpperCase(); ev && ev.push([X, NC[X.char][k][0] + ' hồi ' + h]); } }

function nhipCuoi(X, sx, ev, so, O, hut) {
  X.kep = X.kepNext || Math.max(0, (X.kep || 0) - 1); X.kepNext = 0; X.tron = X.tronNext || 0; X.tronNext = 0; // 0.65
  X.vo = X.voNext || 0; X.voNext = 0; X.choi = X.choiNext || 0; X.choiNext = 0; X.ghim = X.ghimNext || 0; X.ghimNext = 0; X.tay = X.tayNext || 0; X.tayNext = 0; // 0.63
  X.dungim = X.khoaNext || 0; X.khoaNext = 0; X.te = X.teNext || 0; X.teNext = 0; X.loc = X.locNext || Math.max(0, (X.loc || 0) - 1); X.locNext = 0; X.thay = 0;
  if (sx === 0) X.chac = 0; else if (X.chacNext) X.chac = 1; X.chacNext = 0;
  if (!X.nc) return; X.nhip = (X.nhip || 0) + 1;
  if (sx === 0) { X.rut = 1; X.ngam = 0; X.gio = 0; X.van = co(X, 'vannang') && X.van >= NCN.vanNac ? 0 : X.van; } else if (co(X, 'ngam')) X.ngam = 1;
  if (sx === 0) { X.cao = co(X, 'caotrao') && X._trung ? Math.min(NCN.caoMax, (X.cao || 0) + 1) : 0; X.ap = 0; X.bc = 0; X.batc = 0; if (co(X, 'lenglang') && X._trung) X.dem = X.dem >= NCN.demDu ? 0 : (X.dem || 0) + 1; }
  X.hat = co(X, 'hatlai') && sx === 0 && X._trung ? 1 : 0; if (X.apNext) X.ap = 1; X.apNext = 0; if (co(X, 'batchuoc') && sx === so) X.batc = 1;
  if (X.bcMoi) X.bc = Math.min(NCN.bcMax, (X.bc || 0) + X.bcMoi); X.bcMoi = 0;
  if (X.votNow && X.hp > 0 && !X.rot) { const h = Math.min(X.maxHp - X.hp, Math.round(X.maxHp * NCN.votay)); if (h > 0) { X.hp += h; X.fx.hoi = (X.fx.hoi || 0) + h; X.fx.sap = 'VỖ TAY'; ev && ev.push([X, 'Vỗ Tay hồi ' + h]); } } X.votNow = 0;
  if (co(X, 'vethem')) X.ve = sx === 0 ? 0 : Math.min(NCN.veMax, (X.ve || 0) + 1); if (co(X, 'xaytuong') && sx === 1) X.tuong = 1; if (sx === 0) X.phi = 0; if (X.phiNext) X.phi = 1; X.phiNext = 0;
  if (co(X, 'chethem') && hut) X.che = Math.min(NCN.cheMax, (X.che || 0) + 1);
  if (co(X, 'quatai') && sx === 0) { X.hp = X.hp > 0 ? Math.max(1, X.hp - Math.round(X.maxHp * NCN.taiMat)) : X.hp; ev && ev.push([X, 'Quá Tải: tự mất 4% HP']); }
  if (co(X, 'nintho')) { X.nin = sx === 0 ? 0 : 1; if (sx !== 0) hoiNc(X, 'nintho', NCN.nintho, ev); }
  if (co(X, 'nhapngum') && sx === 1 && so !== 0) hoiNc(X, 'nhapngum', NCN.nhapngum, ev); if (co(X, 'khaulai')) hoiNc(X, 'khaulai', NCN.khaulai, ev); if (co(X, 'canbang') && hpPct(X) < hpPct(O)) hoiNc(X, 'canbang', NCN.canbang, ev);
  if (co(X, 'quyxuong') && !O.quy && O.hp > 0 && O.hp < O.maxHp / 2) { O.quy = 1; ev && ev.push([O, 'phải quỳ xuống, −30% DEF, −60 SPD']); }
  if (X.gioNext) X.gio = 1; X.gioNext = 0; if (co(X, 'vannang')) X.van = Math.min(NCN.vanNac, (X.van || 0) + 1);
  if (co(X, 'oxoay') && X.parasol && X.parasolBlock < 1 && X.nhip % NCN.nhip === 0) { X.parasolBlock = 1; ev && ev.push([X, 'Ô Xoay Lại: ô lại chặn được một đòn']); }
}

function steepHit(def, att, hit, ev) {
  if (!def.steeped || !(hit > 0) || att.poison + att.steep >= N.venomMax) return;
  att.steep++; if (co(def, 'rotdoi')) att.steep = Math.min(N.venomMax - att.poison, att.steep + NCN.rotdoi - 1); ev && ev.push([att, 'Steeped: ngấm độc trà (' + (att.poison + att.steep) + ' tầng)']);
}

function steepDodge(def, att, hit, ev) { if (N.steepDodge) steepHit(def, att, hit, ev); }
function checkDeath(s, ev) {
  if (s.hp > 0 || s.dead || s.escaped) return;
  if (s.lac === 1) { s.hp = 1; if (!s.dungDay) { s.dungDay = 1; ev && ev.push([s, 'đáng lẽ đã gục, nhưng chưa chịu ngã']); } return; } // 0.73: còn lượt Thức Tỉnh thì không chết, cuối pha tinhLen lo
  if (co(s, 'giuday') && !s.giuDa) { s.giuDa = 1; s.hp = Math.max(1, Math.round(s.maxHp * NCN.giuday)); s.fx.sap = 'SỢI DÂY GIỮ LẠI'; ev && ev.push([s, 'Sợi Dây Giữ Lại: còn ' + s.hp + ' HP']); return; }
  if (s.lastbreath) { s.lastbreath = false; s.usedLB = true; s.hp = 1; flipFn(s, 'lastbreath'); ev && ev.push([s, 'Last Breath: còn 1 HP']); return; }
  if (s.teleport) { s.teleport = false; s.usedTP = true; s.escaped = true; flipFn(s, 'teleport'); ev && ev.push([s, 'Teleport rút khỏi trận']); return; }
  s.dead = true;
}

function rawDmg(X, st, r, first) {
  if (r === 0) return 0;
  let m = 1 + X.riinaStack * (co(X, 'nanvang') ? NCN.nanvang : 0.1) + (X.archer ? X.arrows * 0.15 : 0) + (X.tenThem || 0) + (X.nong ? NCN.batdao : 0);
  let d = effAtk(X, st) * m * X.mult * (r === 2 ? R.crit : 1);
  if (X.te) d *= 1 - NCN.phongdien; // Phóng Điện
  if (X.sauLung) d *= 1 + CHN.sauLung; // Behind You
  if (X.buocCong) d *= 1 + CHN.buoc; // Untouchable
  if (st.ev === 'tau') d *= EV.tau;
  if (st.phase === 1 && shadowOn(X, st)) d *= 1.4;
  if (st.phase === 1 && first && st.scene.id === 'sankhau') d *= 1.2;
  return d;
}



function raChieu(X, O, st, ev) {
  X.ra = 0; if (X.chieuT !== 1) return; X.chieuT = 2; X.cf.push({ k: 't' }); ev && ev.push([X, CHIEU[X.char].tinh[0]]);
  if (X.char === 'leon') X.chanPha = 1;
  if (X.char === 'luke') X.neTron = 1;
  if (X.char === 'noah') { X.khongNe = 1; if (X.archer) X.arrows = Math.max(X.arrows, X.arrowMax || 3); else X.tenThem = 0.45; }
  if (X.char === 'clevia') { X.xuyen = 1; for (const k of ['slow', 'poison', 'steep', 'netted', 'taunted', 'lenh', 'dau', 'khoaDenN', 'dung', 'tired', 'trapped', ...CT_XAU]) X[k] = 0; X.cA = Math.max(0, X.cA || 0); X.cD = Math.max(0, X.cD || 0); X.traDen = O.tenDen = O.dauChung = 0; X.rot = false; X.steady = true; if (X.trauma) { X.trauma = false; X.pct.atk += 0.1; } if (X.mult < 1) { X.mult = 1; X.multWhy = null; } }
  if (X.char === 'riina') X.oNo = CHN.oNo;
  if (X.char === 'sylvie') X.bay = CHN.pha;
  if (X.char === 'silas') X.nguoc = 1;
  if (X.char === 'vesper') X.khanDai = CHN.pha;
  if (X.char === 'gerald') X.boNe = 1;
  if (X.char === 'noel') X.goiAnh = X.team && X.team.includes('noah') ? CHN.anhDoi : CHN.anh;
  if (X.char === 'sora') O.dungLaiDo = 1;
  if (X.char === 'selina') { X.vaiS = [effAtk(O, st), effDef(O, st), effSpd(O, X, st)]; X.vai = CHN.pha; }
  if (X.char === 'sol') X.buoc = 1;
  if (X.char === 'viktor') X.haiTay = 1;
  if (X.char === 'lysandra') X.canLai = 1;
  if (X.char === 'edgar') X.am = CHN.pha;
  if (X.char === 'joel') X.dungLai = CHN.dungSo;
  if (X.char === 'dante') X.khongLui = CHN.lui;
  if (X.char === 'mary') X.om = 1;
  if (X.char === 'nipharie') X.beLai = 1;
  if (X.char === 'kaiden') X.gio3 = CHN.gio3Pha;
}

function chieuGiua(X, O, sx, so, st, ev) {
  const song = () => X.hp > 0 && O.hp > 0 && !X.dead && !O.dead && !X.escaped && !O.escaped;
  const danh = (k, n, t) => { if (!song()) return; n = direct(X, O, n); X.cf.push({ k, n }); ev && ev.push([X, t + ', ' + n]); };
  const hoi = (k, h, t) => { if (X.dead || X.escaped || !(X.hp > 0) || X.rot) return; h = Math.min(X.maxHp - X.hp, Math.round(h)); if (h <= 0) return; X.hp += h; X.cf.push({ k, h }); ev && ev.push([X, t + ' hồi ' + h]); };
  if (X.goiAnh) danh('anh', effAtk(X, st) * X.goiAnh, 'Noah bắn từ xa');
  if (X.beLai && song()) { const n = strike(X, O, effAtk(X, st) * CHN.beLai, st, ev, so === 1); X.cf.push({ k: 'belai', n }); ev && ev.push([X, 'Kickflip, ' + n]); }
  if (O.bomD > 0 && --O.bomD === 0) danh('bom', effAtk(X, st) * CHN.bom * (so === 1 ? CHN.bomDo : 1), 'Payload nổ');
  if (O.canGian && so === 0) danh('cangian', O.maxHp * CHN.canGian, 'Toll đòi lại');
  if (X.dauChung > 0 && X._dinh > 0) danh('dauchung', X._dinh * CHN.dauChung, 'Shared Pain');
  if (X.canLai && song()) { const a = X.hp / X.maxHp, b = O.hp / O.maxHp, d = Math.min(CHN.canLai, (b - a) / 2); if (d > 0) { danh('canlai', O.maxHp * d, 'Rebalance'); hoi('canlai', X.maxHp * d, 'Rebalance'); } }
  if (X.khanDai > 0) hoi('hat', X.maxHp * CHN.hat, 'Singalong');
  if (X.am > 0) hoi('am', X.maxHp * CHN.am, 'Refill');
  if (X.omDon > 0) hoi('om', X.omDon * CHN.om, 'Cradle'); X.om = X.omDon = 0;
}
const CT_DEM = ['vai', 'traDen', 'bay', 'hutGio', 'gioThem', 'im', 'khanDai', 'quyT', 'siT', 'am', 'sap', 'nut', 'khongLui', 'dauChung', 'daoDoi', 'gio3']; // số pha còn lại
const CT_XAU = ['hutGio', 'im', 'quyT', 'siT', 'sap', 'nut', 'bomD', 'canGian'];
function chieuDem(X, sx) { for (const k of CT_DEM) if (X[k] > 0) X[k]--; if (sx === 0) { X.sauLung = 0; X.buocCong = 0; } if (X.buoc) X.buocCong = 1; X.buoc = X.boNe = X.nguoc = X.haiTay = X.goiAnh = X.beLai = X.canLai = X.dungLaiDo = 0; }
function chieuCuoi(X, O, sx, so, st, ev) {
  const song = () => X.hp > 0 && O.hp > 0 && !X.dead && !O.dead && !X.escaped && !O.escaped;
  if (X.chanPha && X.biDanh && song()) { const n = direct(X, O, effAtk(X, st) * CHN.quat); X.cf.push({ k: 'quat', n }); ev && ev.push([X, 'xích quật trả ' + n]); }
  if (X.tenDen > 0) { X.tenDen--; if (song()) { const n = direct(X, O, effAtk(X, st) * CHN.ten); X.cf.push({ k: 'ten', n }); ev && ev.push([X, 'Black Rain, ' + n]); } }
  if (X.nhin > 0) X.nhin--; if (X.khoaDenN > 0 && !X.khoaMoi) X.khoaDenN--; X.khoaMoi = 0;
  X.dung = X.dungNext ? 1 : 0; X.dungNext = 0;
  if (X.chieuA === 1 && X._an && song() && st.phase < maxPh(st)) { X.chieuA = 2; X.cf.push({ k: 'a' }); ev && ev.push([X, CHIEU[X.char].artos[0]]);
    if (X.char === 'leon') { if (X === st.A) O.dungNext = 1; else O.dung = 1; } // bên B xét sau bên A nên bên A đã qua lượt đếm
    if (X.char === 'noah') X.tenDen = CHN.pha;
    if (X.char === 'luke') X.nhin = CHN.pha;
    if (X.char === 'clevia') { O.khoaDen = so < 3 ? so : 0; O.khoaDenN = CHN.pha; if (X === st.A) O.khoaMoi = 1; }
    if (X.char === 'riina') X.nuot = 1;
    if (X.char === 'sylvie') O.bomD = CHN.bomPha;
    if (X.char === 'silas') O.hutGio = X.gioThem = CHN.gioPha;
    if (X.char === 'vesper') O.im = CHN.pha;
    if (X.char === 'gerald') X.bongNuot = 1;
    if (X.char === 'noel') X.sauLung = 1;
    if (X.char === 'sora') { const f = stripBest(O.fns), c = X.cf[X.cf.length - 1]; if (f) { O.fns = O.fns.slice(); stripFn(O, f); c.la = f; } else c.n = direct(X, O, effAtk(X, st) * CHN.tichThu); ev && ev.push([O, f ? 'bị tịch thu lá ' + FN[f][0] : 'hết lá để tịch thu, mất ' + c.n]); }
    if (X.char === 'selina') { const a = Math.round(effAtk(O, st) * CHN.vai), d = Math.round(effDef(O, st) * CHN.vai); X.cA = (X.cA || 0) + a; O.cA = (O.cA || 0) - a; X.cD = (X.cD || 0) + d; O.cD = (O.cD || 0) - d; }
    if (X.char === 'sol') O.quyT = CHN.quy;
    if (X.char === 'viktor') { O.siT = 1; X.cf[X.cf.length - 1].n = direct(X, O, effAtk(X, st) * CHN.siet); }
    if (X.char === 'lysandra') O.canGian = 1;
    if (X.char === 'edgar') O.traDen = CHN.pha;
    if (X.char === 'joel') O.sap = CHN.sap;
    if (X.char === 'dante') O.nut = CHN.nutPha;
    if (X.char === 'mary') X.dauChung = CHN.pha;
    if (X.char === 'nipharie') { O.siT = 1; X.daoDoi = 1; }
    if (X.char === 'kaiden') O.siT = CHN.hutPha; }
  X.chanPha = X.biDanh = X.neTron = X.khongNe = X.xuyen = X.tenThem = 0; if (sx === 3) X.lastS = null;
}

function giaTri(st, meIsA) { const M = matrixFor(st, meIsA), [p, q] = solve(M); let v = 0; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (p[i] * q[j] > 0 && Math.abs(M[i][j]) < 9e3) v += p[i] * q[j] * M[i][j]; return meIsA ? v : -v; }
function aiChieu(st, meIsA) {
  const me = meIsA ? st.A : st.B; if (me.chieuT !== 1 || me.dung && me.char !== 'clevia') return false;
  const v0 = giaTri(st, meIsA); me.ra = 1; const v = giaTri(st, meIsA) - v0; me.ra = 0;
  return v > (maxPh(st) - st.phase <= 1 ? 30 : hpPct(me) < 0.4 ? 150 : 350);
}
function phase(st, sA, sB, rA, rB, ev) {
  const A = st.A, B = st.B, ph = st.phase;
  A.cf = []; B.cf = []; A._an = 0; B._an = 0; A.giuTay = B.giuTay = 0;
  for (const X of [A, B]) if (X.ra) raChieu(X, X === A ? B : A, st, ev);
  if (A.dung) sA = 3; if (B.dung) sB = 3; // 3: đứng im (Deadlock), không ra thế nào
  if (A.dungLaiDo && sA === 0) { sA = 3; A.giuTay = 1; ev && ev.push([A, 'bị giữ tay, Attack không ra được']); } if (B.dungLaiDo && sB === 0) { sB = 3; B.giuTay = 1; ev && ev.push([B, 'bị giữ tay, Attack không ra được']); } // Freeze (Sora): Attack pha này không ra được
  const shA = ph === 1 && shadowOn(A, st), shB = ph === 1 && shadowOn(B, st);
  const spA = effSpd(A, B, st), spB = effSpd(B, A, st);
  let first = 0;
  const slA = A.sauLung && sA === 0, slB = B.sauLung && sB === 0;
  if (slA !== slB) first = slA ? 1 : 2; else if (shA && !shB) first = 1; else if (shB && !shA) first = 2; else if (spA > spB) first = 1; else if (spB > spA) first = 2;
  A._hitNow = 0; B._hitNow = 0; A.curS = sA; B.curS = sB; A.backHit = null; B.backHit = null; A.fx = {}; B.fx = {}; A._dinh = 0; B._dinh = 0; A._trung = 0; B._trung = 0;
  for (const [X, O, so] of [[A, B, sB], [B, A, sA]]) if (X.bear && so === 2) { X.bear = false; O.trapped = true; flipFn(X, 'beartrap'); const n = direct(X, O, N.bear); ev && ev.push([O, 'dính Bear Trap, mất ' + n + ' HP, không né được']); } // 0.28
  const dA = rawDmg(A, st, rA, first === 1 || (sB !== 0)), dB = rawDmg(B, st, rB, first === 2 || (sA !== 0));
  const mA = 1, mB = 1; let nmA = 1, nmB = 1, whyA = null, whyB = null;

  const one = (att, def, d, sDef, spAtt, spDef) => {
    if (d > 0 && co(def, 'votay') && sDef === 1) def.votNow = 1;
    if (sDef === 2 && co(att, 'mocchan')) { def.khoaNext = 1; ev && ev.push([def, 'bị còng móc chân, pha sau không Dodge được']); }
    if (sDef === 1 && att.breaker && d > 0) { att.breaker = false; flipFn(att, 'breaker'); const n = direct(att, def, N.breaker); ev && ev.push([def, 'Guard vỡ vì Breaker, mất ' + n + ' HP']); if (def.hp > 0) don(att, def, d, st, ev); return null; } // 0.76
    if (sDef === 1) { if (def.quyT > 0) ev && ev.push([def, 'đang quỳ, Guard không đỡ được gì']); const hp0 = def.hp, hit = don(att, def, d, st, ev, !(def.quyT > 0)); steepHit(def, att, hit, ev); if (co(def, 'xichdoi') && d > 0 && def.hp > 0) { const n = direct(def, att, effAtk(def, st) * NCN.xichdoi); def.fx.xd = n; ev && ev.push([def, 'Xích Dội quật lại ' + n]); } if (def.cw > 0 && d > 0) { const ung = Math.max(d * R.floor, d - effDef(def, st) * R.defHit), got = Math.max(0, hp0 - def.hp), x = Math.round(Math.max(0, ung - got)); if (x > 0) { def.cwStore += x; ev && ev.push([def, 'đĩa cân hứng ' + x]); } } ev && ev.push([def, 'bị phá thế, pha sau đòn ×' + R.stun]); if (d > 0 && co(def, 'gatkiem')) { def.chacNext = 1; def.fx.sap = 'GẠT KIẾM'; ev && ev.push([def, 'Gạt Kiếm: lần Attack tới chắc chắn chí mạng']); } if (d > 0 && co(def, 'quacan')) { att.khoaNext = 1; ev && ev.push([att, 'bị quả cân đè chân, pha sau không Dodge được']); } return 'stun'; }
    if (sDef === 3) { don(att, def, d, st, ev); return null; } // đứng im: ăn đủ đòn
    if (att.sauLung && !def.neTron) { ev && ev.push([def, 'Behind You: không kịp né']); steepDodge(def, att, don(att, def, d, st, ev), ev); return null; }
    if (att.khongNe) { ev && ev.push([def, 'Skyfall: không còn chỗ né']); steepDodge(def, att, don(att, def, d, st, ev), ev); return null; }
    if (def.trapped && !def.neTron) { steepDodge(def, att, don(att, def, d, st, ev), ev); return null; } // Bear Trap: kẹt chân, ăn đủ đòn
    if (att.ap && co(att, 'apsat')) { ev && ev.push([def, 'bị áp sát, không né kịp']); steepDodge(def, att, don(att, def, d, st, ev), ev); return null; }
    const tele = N.domDodge && def.dominion > 0 && spDef < spAtt; if (tele) { def.dominion--; def.domBoost = true; ev && ev.push([def, 'Dominion: dịch chuyển, né trọn']); }
    if (spDef >= spAtt || tele || def.neTron) { const n = direct(def, att, effAtk(def, st) * (def.neTron ? CHN.ne : co(def, 'phandon') ? NCN.phandon : def.counterRate)); if (co(def, 'phandon')) def.fx.nhan = 'phandon'; if (co(def, 'dongio')) def.gioNext = 1; if (co(def, 'apsat')) def.apNext = 1; if (co(def, 'trontim')) def.tronNext = 1; if (co(def, 'doicho')) { att.dauNext = 1; ev && ev.push([att, 'bị tráo chỗ, pha sau không Guard được']); } if (d > 0 && co(def, 'votay')) def.votNow = 1; if (co(att, 'luoigio') && d > 0) att.fx.lg = 1; def.tiredNext = true; ev && ev.push([def, 'né trọn, chém trả ' + n]);
      if (co(def, 'phanxa') && def.arrows > 0) { const p = strike(def, att, effAtk(def, st) * NCN.phanxa, st, ev); def.arrows--; def.fx.phan = p; ev && ev.push([def, 'Phản Xạ: một mũi tên tự bắn, ' + (p > 0 ? 'trúng ' + p : 'không trúng')]); }
      return null; }
    if (co(att, 'keonguoc')) { att.fx.keo = 1; ev && ev.push([def, 'chậm hơn, bị xích kéo ngược lại']); steepDodge(def, att, don(att, def, d, st, ev), ev); return null; }
    if (att.limb && co(att, 'bopnat') && d > 0) { d *= 1 + NCN.bopnat; att.fx.nhan = 'bopnat'; }
    if (st.scene.id === 'ham') { ev && ev.push([def, 'chậm hơn, không chỗ lùi']); steepDodge(def, att, don(att, def, d, st, ev), ev); return null; }
    if (att.limb) { ev && ev.push([def, 'chậm hơn, bị tay máy kẹp']); steepDodge(def, att, don(att, def, d, st, ev), ev); return null; } // Phantom Limb
    ev && ev.push([def, 'chậm hơn, né sượt']); steepDodge(def, att, don(att, def, d, st, ev, false, true), ev); return null;
  };
  if (sA === 0 && sB === 0) {
    if (first === 1) { don(A, B, dA, st, ev, B.haiTay); checkDeath(B, ev); if (!B.dead && !B.escaped) don(B, A, dB, st, ev, A.haiTay); }
    else if (first === 2) { don(B, A, dB, st, ev, A.haiTay); checkDeath(A, ev); if (!A.dead && !A.escaped) don(A, B, dA, st, ev, B.haiTay); }
    else { don(A, B, dA, st, ev, B.haiTay); don(B, A, dB, st, ev, A.haiTay); }
  } else if (sA === 0) { if (one(A, B, dA, sB, spA, spB) === 'stun') { nmB = R.stun; whyB = 'stun'; } }
  else if (sB === 0) { if (one(B, A, dB, sA, spB, spA) === 'stun') { nmA = R.stun; whyA = 'stun'; } }
  else if (sA === 1 && sB === 2) { nmA = R.read; whyA = 'read'; ev && ev.push([A, 'bắt bài, pha sau đòn ×' + R.read]); }
  else if (sB === 1 && sA === 2) { nmB = R.read; whyB = 'read'; ev && ev.push([B, 'bắt bài, pha sau đòn ×' + R.read]); }
  if (A.haiTay && sA === 0 && sB === 2) { nmA = R.read; whyA = 'read'; ev && ev.push([A, 'tay kia bắt bài, pha sau đòn ×' + R.read]); } if (B.haiTay && sB === 0 && sA === 2) { nmB = R.read; whyB = 'read'; ev && ev.push([B, 'tay kia bắt bài, pha sau đòn ×' + R.read]); } // Ambidextrous (Viktor)


  const back = [];
  const soB = st.trumDanhKia ? 0 : sB; // hai người đánh trùm: trùm đang Attack người kia, không Guard hay Dodge đòn phụ của người này
  for (const [X, O, so, sx] of [[A, B, soB, sA], [B, A, sA, sB]]) {
    if (X.dead || X.escaped || !(X.hp > 0) || O.dead || O.escaped || !(O.hp > 0)) continue;
    if (X.bladeOut) { const lau = co(X, 'luonlau'); back.push([X, O, so, sx, lau ? (X.lau === 2 ? NCN.luonlau : 1) : bladeRate(X, O, st), lau && X.lau === 2 ? 'luon' : 've']); }
    if (X.b2 === 1) back.push([X, O, so, sx, NCN.songdao, 've2']);
  }
  for (const [X, O, so, sx, k0, kieu] of back) {
    if (X.nc && O.hp <= 0) continue;
    const lui = kieu !== 'luon' && so === 2 && co(X, 'chanlui'), k = lui ? k0 * NCN.chanlui : k0;
    const n = strike(X, O, effAtk(X, st) * k * (X.daoDoi > 0 ? 2 : 1), st, ev, so === 1); X.backHit = (X.backHit || 0) + n; const b = { n, kieu, lui }; (X.fx.dao || (X.fx.dao = [])).push(b);
    ev && ev.push([X, (kieu === 'luon' ? 'đao đang lượn, ' : kieu === 've2' ? 'lưỡi thứ hai quay về, ' : lui ? 'đao bẻ cong đuổi theo, ' : 'đao quay về, ') + (n > 0 ? 'chém thêm ' + n : 'không trúng')]);
    if (n > 0 && co(X, 'khatmau') && !X.rot) { const h = Math.min(X.maxHp - X.hp, Math.round(n * NCN.khatmau)); if (h > 0) { X.hp += h; b.hut = h; ev && ev.push([X, 'Khát Máu hút lại ' + h + ' HP']); } }
    if (kieu === 've' && sx === 1 && co(X, 'batdao')) { X.nong = 1; X.fx.bat = 1; ev && ev.push([X, 'Bắt Đao: lần ném tới +40%']); }
  }
  if (A.nc || B.nc) { tuDanh(A, B, sA, soB, st, ev); tuDanh(B, A, sB, sA, st, ev); }
  for (const [X, s, so] of [[A, sA, soB], [B, sB, sA]]) {
    nhipCuoi(X, s, ev, so, X === A ? B : A, X === A ? sB === 0 && !A._dinh && !st.trumNhinKia : sA === 0 && !B._dinh);
    if (X.nong && s === 0) X.nong = 0;
    if (!X.blade) continue;
    if (co(X, 'luonlau')) { X.lau = s === 0 ? 2 : X.lau === 2 ? 1 : 0; X.bladeOut = X.lau > 0; } else X.bladeOut = s === 0;
    if (co(X, 'songdao')) X.b2 = s === 0 ? 2 : Math.max(0, (X.b2 || 0) - 1);
  }
  chieuGiua(A, B, sA, sB, st, ev); chieuGiua(B, A, sB, sA, st, ev); chieuDem(A, sA); chieuDem(B, sB);
  chieuCuoi(A, B, sA, sB, st, ev); chieuCuoi(B, A, sB, sA, st, ev);
  checkDeath(A, ev); checkDeath(B, ev);
  A.mult = nmA; A.multWhy = whyA; B.mult = nmB; B.multWhy = whyB;
  if (A.riina) A.riinaStack += A._hitNow; if (B.riina) B.riinaStack += B._hitNow;
  for (const X of [A, B]) X.trapped = false;
  for (const [X, s] of [[A, sA], [B, sB]]) if (X.char === 'kaiden') { const d = X.hoi ? X.hoiDem || 1 : 0; X.hoi = s === 0 && (X._an || X._trung) && d < (co(X, 'hoithem') ? NCN.hoiThem : 1) ? 1 : 0; X.hoiDem = X.hoi ? d + 1 : 0; if (X.hoiCuoi) { X.hoiCuoi = 0; X.hoi = X.hoiDem = 1; } if (X.hoi && X.hp > 0 && (X === A ? B : A).hp > 0 && st.phase < maxPh(st)) { X.cf.push({ k: 'hoi' }); ev && ev.push([X, 'Second Wind: pha sau Attack được nữa']); } } // 0.77
  for (const [X, s] of [[A, sA], [B, sB]]) X.armOut = X.limb && s === 0 && !co(X, 'haitay') && !X._an && !X._trung ? 1 : 0; // Phantom Limb: Attack không trúng thì pha sau không Guard được (0.76, Clair 31/12)
  for (const [X, s, so] of [[A, sA, sB], [B, sB, sA]]) if (X.archer && s !== 3) X.arrows = s !== 0 ? Math.min(X.arrowMax || 3, X.arrows + 1) : Math.max(so === 2 ? Math.max(0, X.arrows - 1) : 0, co(X, 'giumot') ? Math.min(1, X.arrows) : 0); // 0.28 (Clair 13/12): bị Dodge chỉ mất 1 vòng

  for (const X of [A, B]) {
    if (X.bandage && !X.rot && !X.dead && !X.escaped && X.hp > 0) { const h = Math.min(X.maxHp - X.hp, N.bandage * X.bandage); if (h > 0) { X.hp += h; flipFn(X, 'bandage', X.bandage); ev && ev.push([X, 'Bandage hồi ' + h]); } }
    if (X.smoke > 0) X.smoke--; if (X.slow > 0) X.slow--; if (X.lenh > 0) X.lenh--; if (X.taunted > 0) X.taunted--; if (X.weak > 0) X.weak--; if (X.vantage > 0) X.vantage--; if (X.gacha > 0) X.gacha--; X.feintNow = false;
    if (X.flipNext && X.flipNext.length) { for (const f of X.flipNext) flipFn(X, f); X.flipNext = []; }
    X.netted = X.netNext ? 1 : 0; X.netNext = false; X.dau = X.dauNext || 0; X.dauNext = 0; if (X.chain && co(X, 'sietdan')) X.siet = Math.min(NCN.sietMax, (X.siet || 0) + NCN.siet);
    if (X.locked && st.phase >= N.arrestPh) unlockFns(X, ev); // Arrest: hết 2 pha đầu, lá bị khoá dùng lại được
    X.tired = X.tiredNext; X.tiredNext = false;
  }
  if (st.spdSwap > 0) st.spdSwap--;

  for (const [X, O] of [[A, B], [B, A]]) {
    if (X.dead || X.escaped) continue;
    if (X.poison + X.steep > 0 || X.traDen > 0) { const n = direct(O, X, docTru(O, X)); ev && ev.push([X, 'trúng độc, mất ' + n]);
      if (O.steeped && !O.rot && !O.dead && !O.escaped && O.hp > 0) { const h = Math.min(O.maxHp - O.hp, Math.round(n * N.steepHeal)); if (h > 0) { O.hp += h; ev && ev.push([O, 'Steeped hồi ' + h]); } } }
    if (X.rot) { const n = direct(O, X, N.rot); ev && ev.push([X, 'Rot, mất ' + n]); } // 0.32
    if (O.bomb && ph === N.bombPh) { O.bomb = false; flipFn(O, 'timebomb'); const n = direct(O, X, (X.mauGoc || X.maxHp) * N.bomb); ev && ev.push([X, 'Time Bomb nổ, mất ' + n]); }
    if (co(O, 'moitra') && ph === NCN.moiPha && X.steep > 0) X.steep--; // Mời Trà: tách đầu tan
    checkDeath(X, ev);
  }
  if (st.ev) evHetPha(st, sA, sB, ev);
  void mA; void mB;
}
function cloneSide(s) { const o = Object.assign({}, s); o.pct = Object.assign({}, s.pct); o.absorbQ = (s.absorbQ || []).slice(); o.shown = null; o.flipNext = []; return o; } // bản nháp của máy: không lật bài thật
function cloneSt(st) { return { A: cloneSide(st.A), B: cloneSide(st.B), phase: st.phase, maxPh: st.maxPh, scene: st.scene, tags: st.tags.slice(), flared: st.flared, spdSwap: st.spdSwap, ev: st.ev, nham0: st.nham0, tui: st.tui, eval: true }; } // eval: máy ước lượng, Smoke tính theo kì vọng chứ không tung
function rollP(s, pm) { if (s.chac) return [0, 0, 1]; let p = [pm, 1 - pm - 0.05, 0.05]; if (s.gacha > 0) { const n = p[1]; p = [p[0] + n * s.gachaMiss, n * (1 - s.gachaMiss - s.gachaCrit), p[2] + n * s.gachaCrit]; } return p; } // Gacha Dice dời phần đòn thường sang chí mạng / trượt
function missP(s, seen) { const f = s.steady || !seen ? 0 : s.fear; return Math.min(19, 1 + f) / 20; }
const KILL = 2000, HP_W = 2000; // HP_W: 100% HP quy ra điểm, cỡ máu trung bình

function evalPhase(st, sA, sB, seenA, seenB) {
  const pmA = missP(st.A, seenA), pmB = missP(st.B, seenB);
  const pA = rollP(st.A, pmA), pB = rollP(st.B, pmB);
  let v = 0; const last = st.phase >= maxPh(st);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const p = (sA === 0 ? pA[i] : (i === 1 ? 1 : 0)) * (sB === 0 ? pB[j] : (j === 1 ? 1 : 0)); if (p <= 0) continue;
    const c = cloneSt(st); const a0 = hpPct(c.A), b0 = hpPct(c.B);
    phase(c, sA, sB, i, j, null);
    let x = HP_W * ((b0 - hpPct(c.B)) - (a0 - hpPct(c.A))); // 0.23: tính theo % HP mất, không theo sát thương gây ra
    if (c.B.dead || c.B.escaped) x += KILL; if (c.A.dead || c.A.escaped) x -= KILL;
    if (!last) x += 0.6 * ((c.A.mult - 1) * effAtk(c.A, c) - (c.B.mult - 1) * effAtk(c.B, c));
    if (c.ev === 'vien' && !last && ph3(st)) x += 90 * ph3(st) * Math.sign((c.A.dealt - c.tui[0]) - (c.B.dealt - c.tui[1])); // đang dẫn cuộc giành túi máu
    if (!last) for (const [q, o, g] of [[c.A, c.B, 1], [c.B, c.A, -1]]) if (q.chieuA || q.chieuT === 2) { x += g * giaChieu(q, o, c); if (o.dung) x += g * 0.5 * effAtk(q, c); if (q.tenDen > 0) x += g * 0.8 * CHN.ten * q.tenDen * effAtk(q, c); if (q.nhin > 0) x += g * 0.12 * q.nhin * effAtk(q, c); if (o.khoaDenN > 0) x += g * 0.1 * o.khoaDenN * effAtk(q, c); }
    if (!last && c.A.archer) x += 0.15 * c.A.arrows * effAtk(c.A, c) * 0.5; if (!last && c.B.archer) x -= 0.15 * c.B.arrows * effAtk(c.B, c) * 0.5;
    if (!last && (c.A.steep !== st.A.steep || c.B.steep !== st.B.steep)) { const left = maxPh(st) - st.phase; x += 0.7 * HP_W * N.venom * left * ((c.B.steep - st.B.steep) / c.B.maxHp - (c.A.steep - st.A.steep) / c.A.maxHp); } // Steeped: tầng độc mới còn ngấm các pha sau
    if (!last) for (const [q, o, g] of [[c.A, c.B, 1], [c.B, c.A, -1]]) { if (q.bladeOut) x += g * 0.6 * effAtk(q, c) * (co(q, 'luonlau') ? (q.lau === 2 ? 1 + NCN.luonlau : 1) : bladeRate(q, o, c)); if (q.b2 > 0) x += g * 0.5 * effAtk(q, c) * NCN.songdao; if (q.hoi) x += g * N.hoiGia * effAtk(q, c); if (q.nong) x += g * 0.5 * effAtk(q, c) * NCN.batdao; } // Switchblade: đao còn ở ngoài thì pha sau chém thêm
    if (!last && (c.A.nc || c.B.nc)) x += 0.5 * (tiem(c.A, c.B, c) - tiem(c.B, c.A, c)); // nâng cấp đang để dành cho pha sau
    if (last && !(c.A.dead || c.B.dead || c.A.escaped || c.B.escaped)) x += 1000 * Math.sign(hpPct(c.A) - hpPct(c.B));
    v += p * x;
  }
  return v;
}

function giaChieu(q, o, st) {
  const a = effAtk(q, st), b = effAtk(o, st), con = Math.min(4, maxPh(st) - st.phase), n = k => Math.min(con, k || 0); let v = 0;
  if (q.nuot) v += 0.45 * b + 0.25 * b; if (q.oNo > 0) v += 0.45 * b * q.oNo; if (o.bomD > 0) v += 0.85 * CHN.bom * a; v += 0.2 * b * n(q.bay); v += 0.12 * a * n(q.gioThem);
  if (q.char === 'vesper') v += 0.12 * a * Math.min(n(o.im), o.fns.length * 1.5); v += n(q.khanDai) * (CHN.hat * HP_W * 0.9 + 0.05 * a); if (q.bongNuot) v += 0.45 * b; if (q.sauLung) v += 0.3 * a;
  if (q.char === 'sora') v -= 0.35 * a * o.fns.length; if (q.char === 'selina') v += con * (0.4 * ((q.cA || 0) - (o.cA || 0)) + 0.25 * ((q.cD || 0) - (o.cD || 0))) + n(q.vai) * 0.35 * a;
  v += 0.6 * a * n(o.quyT); if (q.buocCong) v += CHN.buoc * 0.6 * a; if (o.siT) v += 0.2 * a * n(o.siT); v += 0.3 * a * n(q.gio3); if (o.canGian) v += CHN.canGian * HP_W * 0.45 * con; v += n(q.am) * CHN.am * HP_W * 0.9;
  if (o.sap > 0) v += n(o.sap) * 0.35 * R.defHit * defRaw(o, st); v += 0.25 * b * Math.min(3, q.dungLai || 0); v += n(o.nut) * CHN.nut * 0.5 * a; v += n(o.traDen) * 0.9 * CHN.tra * N.venom / o.maxHp * HP_W; v += 0.08 * a * n(q.bay) + 0.05 * b * n(o.im); v += 0.2 * b * n(q.khongLui); v += CHN.dauChung * 0.4 * b * n(q.dauChung); if (q.daoDoi && q.bladeOut) v += 0.6 * a * bladeRate(q, o, st);
  return v;
}
function ph3(st) { return st.phase % EV.tuiPha; }
function tiem(q, o, st) { // giá trị những thứ q đang để dành, quy ra sát thương
  if (!q.nc) return 0; return effAtk(q, st) * ((q.ngam ? NCN.ngam : 0) + (q.gio ? NCN.dongio : 0) + NCN.vannang * (q.van || 0) / NCN.vanNac + (q.chac ? R.crit - 1 : 0) + NCN.locxoay * (co(q, 'locxoay') ? o.loc || 0 : 0) + (co(q, 'diemyeu') ? NCN.diemyeu * (o.diem || 0) : 0) + (o.te ? 0.2 : 0) + (o.dungim ? 0.15 : 0) + NCN.caotrao * (q.cao || 0) + (q.ap ? NCN.apsat + 0.2 : 0) + (co(q, 'lenglang') ? NCN.lenglang * (q.dem || 0) / NCN.demDu * 0.7 : 0) + NCN.bangchung * (q.bc || 0) + (q.batc ? NCN.batchuoc : 0) + (co(q, 'vongam') && o.vo ? 2 * NCN.vongam : 0) + (o.choi ? NCN.choitai : 0) + (o.tay ? 0.5 : 0) + (o.ghim ? 0.15 : 0) + 0.08 * (o.xieng || 0) + (q.hat ? 0.25 : 0) + (co(q, 'khoatay') ? 0.2 * (q.khoaDem || 0) : 0) + NCN.vethem * 0.8 * (q.ve || 0) + (q.tuong ? 0.3 : 0) + (q.phi ? NCN.phicong * 0.8 : 0) + 3 * NCN.chethem * (q.che || 0) + (co(q, 'tugiu') ? NCN.tugiu * 1.6 * (o.kep || 0) : 0) + (q.tron ? 0.4 : 0) + (co(q, 'doicho') && o.dau ? 0.15 : 0) + (co(q, 'saugay') && q.domBoost ? NCN.saugay : 0) + (o.quy ? 0.3 : 0) + (q.bo ? 0.5 : 0) + (q.nin ? NCN.ninDon * 0.7 : 0) + (q.hoi && co(q, 'cangdanh') ? NCN.cangdanh * 0.7 : 0) + (q.hoi && q.hoiDem < 2 && co(q, 'hoithem') ? 0.2 : 0) + (co(q, 'rutcan') ? NCN.rutcan * 2 * (o.kiet || 0) : 0) + (q.do1 ? 0.5 : 0) + (co(q, 'canly') ? 0.2 * (o.steep || 0) : 0)) + 0.4 * NCN.oMo * (o.oMo || 0) * o.def0;
}
function solve(M) {
  const cr = [0, 0, 0], cc = [0, 0, 0]; let r = 0, c = 0; const NN = 300;
  for (let t = 0; t < NN; t++) {
    cr[r]++; cc[c]++;
    let br = 0, bv = -1e9; for (let i = 0; i < 3; i++) { let v = 0; for (let j = 0; j < 3; j++) v += M[i][j] * cc[j]; if (v > bv) { bv = v; br = i; } }
    let bc = 0, bw = 1e9; for (let j = 0; j < 3; j++) { let v = 0; for (let i = 0; i < 3; i++) v += M[i][j] * cr[i]; if (v < bw) { bw = v; bc = j; } }
    r = br; c = bc;
  }
  return [cr.map(x => x / NN), cc.map(x => x / NN)];
}

function banned(s, ignoreFeint) {
  if (s.feintNow && !ignoreFeint) return []; // 0.32: Feint chọn thế nào cũng được
  if (s.quyT > 0 && s.khoa !== 1 && !(s.ra && s.char === 'clevia')) return [0, 2]; // Bow Down: chỉ còn Guard
  if (s.khoa != null) { const b = [s.khoa], cam = k => { if (!b.includes(k) && b.length < 2) b.push(k); }; if (s.taunted > 0 || s.armOut > 0) cam(1); if (s.netted > 0 || s.siT > 0) cam(2); if (s.khoaDenN > 0) cam(s.khoaDen); return b; } // Event Khách sạn: một thế bị khoá, bù lại được lặp thế
  const mo = s.ra && s.char === 'clevia'; if (mo) return s.lastS != null && s.lastS < 3 ? [s.lastS] : []; // Skeleton Key: chỉ còn luật không lặp thế
  const b = []; if (s.khoaDenN > 0) b.push(s.khoaDen); if (s.taunted > 0 || s.armOut > 0 || s.dau > 0) if (!b.includes(1)) b.push(1); if (s.netted > 0 || s.dungim > 0 || s.siT > 0) if (!b.includes(2) && b.length < 2) b.push(2); if (s.tay > 0 && !b.includes(0) && b.length < 2) b.push(0); // Khoá Tay
  if (s.lastS != null && !((s.hat || s.hoi || s.gio3 > 0 || s.ra && s.char === 'kaiden') && s.lastS === 0) && !b.includes(s.lastS) && b.length < 2) b.push(s.lastS);
  return b;
}

function matrixFor(st, meIsA) {
  const M = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  const v = cloneSt(st), op = meIsA ? v.B : v.A; op.bear = false; op.net = false; op.breaker = false; op.ra = 0; v.eval = false; // bẫy của đối thủ là lá úp: mình không biết
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) M[i][j] = evalPhase(v, i, j, meIsA, !meIsA);
  for (const k of banned(st.A, !meIsA)) for (let j = 0; j < 3; j++) M[k][j] = -1e4; // Feint của đối thủ là lá úp: mình không biết
  for (const k of banned(st.B, meIsA)) for (let i = 0; i < 3; i++) M[i][k] = 1e4;
  return M;
}

function aiStance(st, meIsA, known) {
  const M = matrixFor(st, meIsA);
  const me = meIsA ? st.A : st.B;
  if (known != null) {
    let b = -1, bv = 0;
    const ban = banned(me);
    for (let k = 0; k < 3; k++) { if (ban.includes(k)) continue; const v = meIsA ? M[k][known] : -M[known][k]; if (b < 0 || v > bv) { b = k; bv = v; } }
    return b;
  }
  const [pa, pb] = solve(M);
  let p = (meIsA ? pa : pb).slice();
  const ban = banned(me); for (const k of ban) p[k] = 0;
  const s = p.reduce((a, b) => a + b, 0); p = s > 0 ? p.map(x => x / s) : [1, 1, 1].map((x, i) => ban.includes(i) ? 0 : 1 / (3 - ban.length));
  return pick(p);
}
function rollD20(s) {
  if (s.chac) return { face: 20, res: 2, gacha: null }; // Gạt Kiếm
  const r = 1 + ri(20); const mf = s.steady ? 1 : 1 + s.fear; let res = r <= mf ? 0 : r === 20 ? 2 : 1, gacha = null;
  if (res === 1 && s.gacha > 0) { const x = rnd(); if (x < s.gachaCrit) { res = 2; gacha = 'crit'; } else if (x < s.gachaCrit + s.gachaMiss) { res = 0; gacha = 'miss'; } } // Gacha Dice
  return { face: r, res, gacha };
}

function peekKind(st, me, P, isDef) {
  if (st.scene.id === 'thuvien') return null;
  if (me.nhin > 0) return 'het'; // Foresight (Luke form Artos)
  if (me.sense > 0) return 'sense';
  if (st.phase === 1 && isDef && P.table === 'luke' && P.uses.table > 0 && !P.joined) return 'linh';
  return null;
}


function canActivate(f, s, isDef, st) { if (PASSIVE[f] || s.im > 0) return false; /* Mute */ if (st && st.khoaBai && st.phase <= st.khoaBai) return false; /* Xem Hết Bài */ if (s.cong && st && st.phase <= s.cong) return false; /* Còng Tay */ if (f === 'encore') { const e = s.encoreFn; return !!e && e !== 'encore' && canActivate(fnBase(e), s, isDef, st); } if (f === 'decoy' && !isDef) return false; if (f === 'timebomb' && st && st.phase > N.bombPh) return false; if ((f === 'weakpoint' || f === 'reinforce') && !fnFor(f, s.char)) return false; return true; }

function fnFor(f, char) { const c = CHARS[char]; if (f === 'weakpoint') return !!c && c.atk <= N.weakAtk; if (f === 'reinforce') return !!c && c.hp <= N.reinforceHp; return true; } // Reinforce: HP gốc từ 1800 trở xuống
function fnBase(f) { return f && f.startsWith('switch') ? 'switch' : f; }
function applyFn(s, st, f) {
  const card = fnBase(f); // Switch: nước đi mang theo bật hay tắt đèn
  s.fns.splice(s.fns.indexOf(card), 1);
  s.on[card] = (s.on[card] || 0) + 1;
  const e = card === 'encore' ? s.encoreFn : f; // Encore Card: chạy lại lá bật cuối ở trận trước
  s.actEff = e; s.lastAct = e;
  fnEffect(s, st, e);
  if (card === 'encore') flipFn(s, 'encore'); else if (FLIP_NOW[card]) flipFn(s, card); else if (FLIP_END[card]) s.flipNext.push(card);
}
function fnEffect(s, st, f) {
  const o = st.A === s ? st.B : st.A;
  switch (f) {
    case 'feint': s.feintNow = true; break;
    case 'bandage': s.bandage++; break;
    case 'whetstone': if (s.wAtk > 0 && !s.disarmed) { const add = Math.round(s.wAtk * N.whet); s.atk0 += add; s.wAtk += add; } break;
    case 'disarm': disarm(o); break;
    case 'lucky': { const k = ['atk', 'def', 'spd', 'hp'][ri(4)]; s.luckyStat = k; if (k === 'hp') { const n = Math.round(s.maxHp * N.lucky); s.maxHp += n; s.hp += n; } else s.pct[k] += N.lucky; s.buffs.push('+15% ' + STAT_TEN[k]); /* không ghi tên thẻ: lá úp */ break; }
    case 'caltrops': { const n = 2 + ri(3); o.slow = Math.max(o.slow, n); s.caltropsN = n; break; }
    case 'remedy': s.poison = 0; // chỉ giải độc Venom, không giải độc Steeped của Edgar (Clair 13/12)
      if (!s.rot) s.hp = Math.min(s.maxHp, s.hp + N.remedy); break; // 0.28: Remedy giải độc, kể cả khi dính Rot
    case 'beartrap': s.bear = true; break;
    case 'net': s.net = true; break;
    case 'breaker': s.breaker = true; break;
    case 'timebomb': s.bomb = true; break;
    case 'venom': if (o.poison + o.steep < N.venomMax) o.poison++; break; // chung trần 3 tầng với độc của Edgar
    case 'rot': o.rot = true; break;
    case 'taunt': o.taunted = N.taunt; break;
    case 'retaliate': s.retal = true; break;
    case 'adrenaline': s.pct.atk += N.adrenAtk; s.hp -= N.adrenHp; s.maxHp -= N.adrenHp; if (s.hp <= 0) s.hp = 1; break;
    case 'smoke': s.smoke = N.smokePh; break;
    case 'guard': case 'decoy': s.absorb += 1; s.absorbQ.push(f); break;
    case 'protect': s.protect = N.protect; break;
    case 'counter': s.counter = true; break;
    case 'quickstep': s.spdAdd += N.quickstep; break;
    case 'steady': s.steady = true; if (s.trauma) { s.trauma = false; s.pct.atk += 0.1; } break;
    case 'tailwind': if (!st.tags.includes('gio')) st.tags.push('gio'); break;
    case 'weakpoint': s.weak = N.weakPh; break;
    case 'vantage': s.vantage = N.vantagePh; break;
    case 'reinforce': { const n = N.reinforce; s.maxHp += n; s.hp += n; break; }
    case 'switch-den': st.tags = st.tags.filter(t => t !== 'toi'); if (!st.tags.includes('den')) st.tags.push('den'); st.flared = true; break;
    case 'switch-toi': st.tags = st.tags.filter(t => t !== 'den'); if (!st.tags.includes('toi')) st.tags.push('toi'); break;
    case 'allin': s.pct.atk += N.allIn; s.allIn = true; s.buffs.push('All-in ' + pctTxt(N.allIn) + ' ATK'); break;
    case 'peek': break; // chỉ là xem bài: giao diện hỏi lá nào, máy không dùng tới
    case 'gacha': { const n = 1 + ri(6), g = GACHA[n]; s.gachaN = n; s.gacha = GACHA_PH; s.gachaCrit = g.crit || 0; s.gachaMiss = g.miss || 0; break; }
    case 'wild': { const k = ri(WILD.length), self = ri(2) === 0, X = self ? s : o, [st2, v] = WILD[k]; s.wildK = k; s.wildSelf = self; // ngửa: mình nhận, sấp: đối thủ nhận
      if (st2 === 'heal') { if (!X.rot) X.hp = Math.min(X.maxHp, X.hp + N.wildHeal); }
      else if (st2 === 'hit') X.hp = Math.max(1, X.hp - N.wildHit);
      else if (st2 === 'poison') { if (X.poison + X.steep < N.venomMax) X.poison++; }
      else X.pct[st2] += v;
      X.buffs.push('Wild Card: ' + WILD[k][2]); break; }
  }
}


const FLIP_NOW = { allin: 1, gacha: 1, wild: 1, peek: 1, remedy: 1, adrenaline: 1, quickstep: 1, switch: 1, whetstone: 1, disarm: 1, lucky: 1, caltrops: 1, venom: 1, rot: 1, taunt: 1, tailwind: 1, reinforce: 1 };
const FLIP_END = { feint: 1, steady: 1 };
function flipFn(s, f, n = 1) { if (!s || !s.shown || !f) return; f = fnBase(f); const lim = PASSIVE[f] ? 1 : (s.on[f] || 0); for (let k = 0; k < n && (s.shown[f] || 0) < lim; k++) { s.shown[f] = (s.shown[f] || 0) + 1; s.flips.push(f); } }

function disarm(o) {
  if (!o.w || o.disarmed) return; o.disarmed = true;
  o.atk0 -= o.wAtk; o.wAtk = 0; o.spd0 -= o.wSpd; o.wSpd = 0; o.def0 -= o.wDef || 0; o.wDef = 0;
  if (o.wPct) { o.pct.atk -= o.wPct; o.wPct = 0; } if (o.muon) { o.archer = false; o.ranged = false; o.arrows = 0; } if (o.wXa) o.wXa = o.ranged = false; if (o.rateCu) { o.counterRate = o.rateCu; o.rateCu = 0; } if (!o.sig) o.nc = null; // Clevia, Luke: mất vũ khí thì tắt nâng cấp
  if (o.sig) {
    if (o.char === 'vesper') o.pct.atk -= 0.2;
    if (o.drone && o.absorb > 0) o.absorb--;
    o.chain = false; o.parasol = false; o.parasolBlock = 0; o.riina = false; o.drone = false; o.ranged = false; o.archer = false; o.arrows = 0; o.sig = false; o.limb = false; o.armOut = 0; o.cw = 0; o.cwStore = 0; o.steeped = false; o.blade = false; o.bladeOut = false; o.nc = null; o.b2 = 0; o.lau = 0; o.nong = 0; o.siet = 0;
  }
}

function lightGain(s, o, st, f) {
  const before = fitScore(s, st) - fitScore(o, st);
  const t = { scene: st.scene, phase: st.phase, tags: st.tags.slice(), flared: st.flared };
  if (f === 'tailwind') { if (!t.tags.includes('gio')) t.tags.push('gio'); return fitScore(s, t) - fitScore(o, t) - before; } // 0.32: Gió lùa
  if (f === 'switch-den') { t.tags = t.tags.filter(x => x !== 'toi'); if (!t.tags.includes('den')) t.tags.push('den'); t.flared = true; }
  else { t.tags = t.tags.filter(x => x !== 'den'); if (!t.tags.includes('toi')) t.tags.push('toi'); }
  const after = fitScore(s, t) - fitScore(o, t) + (shadowOn(s, t) ? 0.3 : 0) - (shadowOn(o, t) ? 0.3 : 0) - (shadowOn(s, st) ? 0.3 : 0) + (shadowOn(o, st) ? 0.3 : 0);
  return after - before;
}
function fitScore(s, st) { let v = 0; for (const f of sceneFit(s.char, tagsAt(st), s)) v += f.stat ? f.pct : (f.skill === 'bay' ? 0.4 : f.skill === 'không bay' ? -0.2 : 0); return v; }
function fnScore(f, s, o, st, isDef) {
  let sc = 0;
  switch (f) {
    case 'remedy': sc = (s.maxHp - s.hp >= N.remedy && st.phase >= 2) ? 9 : 0; break;
    case 'adrenaline': sc = st.phase === 1 && s.hp > N.adrenHp * 3 ? 7 : 2; break;
    case 'smoke': case 'guard': sc = 6; break;
    case 'decoy': sc = 6; break;
    case 'protect': sc = st.phase === 1 ? 5 : 3; break;
    case 'counter': sc = 5; break;
    case 'quickstep': { const a = effSpd(s, o, st), b = effSpd(o, s, st); sc = (a <= b && a + N.quickstep >= b) ? 7 : 2; break; }
    case 'steady': sc = s.fear > 0 || s.trauma ? 3 + 2 * s.fear + (s.trauma ? 3 : 0) : 0; break;
    case 'switch-den': case 'switch-toi': sc = st.phase <= 2 && lightGain(s, o, st, f) > 0.05 ? 8 : 0; break; // Encore lại Switch
    case 'tailwind': sc = st.phase <= 2 && !st.tags.includes('gio') && lightGain(s, o, st, 'tailwind') > 0.05 ? 8 : 0; break;
    case 'reinforce': sc = st.phase === 1 ? 8 : 6; break;
    case 'vantage': sc = s.vantage > 0 ? 0 : s.archer ? 7 : st.phase <= 2 ? 4 : 2; break;
    case 'weakpoint': sc = effDef(o, st) >= 200 ? (st.phase <= 2 ? 7 : 5) : 3; break;
    case 'feint': sc = banned(s).length && st.phase >= 2 ? 4 : 0; break; // 0.32: gỡ thế đang bị cấm
    case 'bandage': sc = st.phase <= 2 ? 6 : st.phase <= 5 ? 3 : 0; break;
    case 'whetstone': sc = s.wAtk > 0 && !s.disarmed ? (st.phase === 1 ? 7 : 4) : 0; break;
    case 'disarm': sc = o.w && !o.disarmed ? (o.sig || o.wAtk >= 120 ? 9 : 6) : 0; break;
    case 'lucky': sc = st.phase === 1 ? 5 : 3; break;
    case 'caltrops': { const a = effSpd(s, o, st), b = effSpd(o, s, st); sc = o.slow > 0 ? 0 : (a < b && a >= b - N.caltrops) ? 8 : 3; break; }
    case 'beartrap': sc = s.bear ? 0 : effSpd(o, s, st) >= effSpd(s, o, st) ? 7 : 4; break; // đối thủ nhanh hơn hay né
    case 'net': sc = s.net ? 0 : 4; break;
    case 'breaker': sc = s.breaker ? 0 : st.phase <= 3 ? 6 : 4; break;
    case 'timebomb': sc = s.bomb ? 0 : st.phase <= 2 ? 6 : 4; break;
    case 'venom': sc = o.poison + o.steep >= N.venomMax ? 0 : st.phase <= 3 ? 7 : 3; break;
    case 'rot': sc = o.rot ? 0 : (o.bandage || o.fns.includes('remedy') || o.fns.includes('bandage')) ? 7 : st.phase <= 3 ? 5 : 2; break; // 0.32: có độc nhẹ
    case 'taunt': sc = o.taunted > 0 ? 0 : 4; break;
    case 'allin': { const d = hpPct(s) - hpPct(o); sc = st.phase >= 2 && d > 0.2 ? 7 : st.phase >= 2 && d > 0.1 ? 4 : 0; break; } // đang dẫn máu thì tố
    case 'peek': sc = 1; break;
    case 'gacha': sc = st.phase <= 3 ? 3 : 1; break;
    case 'wild': sc = 2; break;
    case 'retaliate': sc = s.retal ? 0 : s.hp < s.maxHp * 0.45 ? 8 : 1; break;
  }
  return sc;
}
function aiActivate(s, o, st, isDef) {
  let best = null, bs = 0;
  for (const f of s.fns) {
    if (!canActivate(f, s, isDef, st)) continue;
    let sc;
    if (f === 'switch') { const gd = lightGain(s, o, st, 'switch-den'), gt = lightGain(s, o, st, 'switch-toi'), g = Math.max(gd, gt); if (st.phase <= 2 && g > 0.05) { sc = 8; if (sc > bs) { bs = sc; best = gd >= gt ? 'switch-den' : 'switch-toi'; } } continue; } // 0.32: trả luôn bật hay tắt đèn
    if (f === 'encore') sc = fnScore(s.encoreFn, s, o, st, isDef) - 0.5; // Encore: đáng bằng lá được dùng lại
    else sc = fnScore(f, s, o, st, isDef);
    if (sc > bs) { bs = sc; best = f; }
  }
  return best;
}
function stripBest(fns) { if (!fns.length) return null; let b = fns[0]; for (const f of fns) if (FN_RANK[f] > FN_RANK[b]) b = f; return b; }
function stripFn(s, f) { const i = s.fns.indexOf(f); if (i < 0) return; s.fns.splice(i, 1); if (f === 'lastbreath') s.lastbreath = false; if (f === 'teleport') s.teleport = false; }

function arrestLock(o, f) {
  const i = o.fns.indexOf(f); if (i < 0) return;
  o.fns = o.fns.slice(); o.fns.splice(i, 1); o.locked = (o.locked || []).concat([f]);
  if (f === 'lastbreath') o.lastbreath = false; if (f === 'teleport') o.teleport = false;
}
function unlockFns(X, ev) {
  X.fns = X.fns.concat(X.locked);
  if (X.locked.includes('lastbreath') && !X.usedLB) X.lastbreath = true;
  if (X.locked.includes('teleport') && !X.usedTP && X.sceneId !== 'khachsan') X.teleport = true;
  X.locked = null; ev && ev.push([X, 'còng mở, lá bị khoá dùng lại được']);
}


function joinUnit(u, bench) {
  return Object.assign({}, u, { char: bench, w: u.w && canUse(bench, u.w, u.team) ? u.w : null, fear: 0, traumaVs: null, twin: 0, form: 0, tinh: 0, lac: 0, joined: u.char });
}


function tagOutCan(P, u) { return !!(u && u.fns.includes('tagout') && P.table && !P.joined && !u.joined); }
function tagOut(u, bench) { const x = joinUnit(u, bench); x.fns = u.fns.slice(); x.fns.splice(x.fns.indexOf('tagout'), 1); x.tagged = u.char; return x; }

function aiTagOut(G, si, meU, oppU, sid, meIsAtt) {
  const P = G.sides[si]; if (!P.table) return false;
  const bench = { char: P.table, fear: 0, lives: meU.lives, killedTurn: -9 };
  const [w1] = meIsAtt ? pWin(meU, oppU, sid, G.turn, true, false) : pWin(oppU, meU, sid, G.turn, false, true).slice().reverse();
  const [w2] = meIsAtt ? pWin(bench, oppU, sid, G.turn, true, false) : pWin(oppU, bench, sid, G.turn, false, true).slice().reverse();
  return w2 > w1 + 0.1;
}

function livesAtStake(A, B) { return A.allIn || B.allIn ? N.allInLives : 1; }

function aiJoin(G, si, meU, oppU, sid, meIsAtt) {
  const P = G.sides[si], O = G.sides[1 - si];
  if (P.table !== 'sol' || !(P.uses.table > 0) || !O.table) return false;
  const bench = { char: O.table, fear: 0, lives: oppU.lives, killedTurn: -9 };
  if (meIsAtt) { const [w1] = pWin(meU, oppU, sid, G.turn, true, false), [w2] = pWin(meU, bench, sid, G.turn, true, false); return w2 > w1 + 0.08; }
  const [w1] = pWin(oppU, meU, sid, G.turn, false, true), [w2] = pWin(bench, meU, sid, G.turn, false, true); return w2 + 0.08 < w1;
}

function arrowRain(o) { const n = Math.round(o.maxHp * 0.1); o.hp -= n; return n; }



const TB_WHEN = { noah: 'start', riina: 'start', leon: 'start', silas: 'start', vesper: 'mid', sylvie: 'mid', sora: 'start', selina: 'start', sol: 'join', viktor: 'start', lysandra: 'start', edgar: 'start', joel: 'start', mary: 'start', nipharie: 'start', kaiden: 'start' }; // Dante (Nhặt thẻ) tự bật cuối lượt: pickCard
function tableCan(P, me, o, st, when) {
  const k = P.table; if (!k || !(P.uses.table > 0) || TB_WHEN[k] !== when || P.joined) return false; // joined: quái ghế đang bị Joining Request kéo ra đánh
  if (k === 'selina') { const t = CHARS[o.char].thuan; return !!(t && t.stat && tagsAt(st).includes(t.tag)); } // Học lỏm: chỉ khi cảnh có dấu thuận của đối thủ
  if (k === 'leon') return (!me.w && !!o.w && !o.disarmed) || leonDebuffs(me, o, st).length > 0; // Sòng phẳng: mình tay không thì tước vũ khí; mình đang bị yếu đi gì thì bên kia y hệt
  if (k === 'vesper') return st.ev !== 'khach' && st.phase >= 2 && me.lastS != null; // Encore 2nd: như Feint. Event Khách sạn vốn cho lặp thế nên khỏi tốn lượt
  if (k === 'sylvie') return !(st.spdSwap > 0);
  return true;
}

function leonDebuffs(me, o, st) {
  const out = [];
  if (me.trauma && !o.trauma) out.push({ stat: 'atk', v: -0.1, trauma: true, ten: 'Trauma −10% ATK' });
  for (const f of sceneFit(me.char, tagsAt(st), me)) if (f.kind === 'nghich' && f.stat && f.pct < 0) out.push({ stat: f.stat, v: f.pct, ten: 'nghịch cảnh ' + pctTxt(f.pct) + ' ' + STAT_TEN[f.stat] });
  if (o.chain) out.push({ stat: 'spd_flat', v: R.chain, ten: '−' + R.chain + ' SPD' });
  return out;
}

function tableUse(P, me, o, st) {
  const k = P.table; P.uses.table--;
  if (k === 'noah' || k === 'riina') return arrowRain(o);
  if (k === 'leon') {
    if (!me.w && o.w) disarm(o);
    for (const d of leonDebuffs(me, o, st)) { // Clair 12/12: chỉ tính thứ đang có lúc lật bài, không tính Fear
      if (d.stat === 'spd_flat') o.spdAdd -= d.v; else o.pct[d.stat] += d.v;
      if (d.trauma) o.trauma = true;
      o.buffs.push('Sòng phẳng: ' + d.ten);
    }
  }
  if (k === 'silas') { me.pct.spd += 0.15; me.buffs.push('Nhắc nhở +15% SPD'); }
  if (k === 'sora') { o.lenh = N.lenhPh; o.buffs.push('Lệnh bắt −' + N.lenh + ' SPD'); }
  if (k === 'selina') { const t = CHARS[o.char].thuan; me.borrow = { tag: t.tag, stat: t.stat }; me.buffs.push('Học lỏm: thuận ' + TAGS[t.tag]); }
  if (k === 'nipharie') { me.ward = 1; me.buffs.push('Chắn cửa: đòn đầu giảm nửa, chém trả ' + N.wardHit); }
  if (k === 'kaiden') { st.khoaBai = N.xemPh; me.buffs.push('Xem Hết Bài: ' + N.xemPh + ' pha đầu không ai bật được thẻ'); }
  if (k === 'viktor') { me.pct.atk += N.lapTay; me.steady = true; me.buffs.push('Lắp tay +15% ATK, bỏ qua Fear'); }
  if (k === 'lysandra') { const x = canCanLoser(me, o); if (x) { const n = Math.round(x.maxHp * N.canCan); x.hp -= n; x.buffs.push('Cán cân −' + n + ' HP'); if (x === o) return n; } }
  if (k === 'edgar') { st.maxPh = (st.ev === 'tau' ? EV.tauPha : MAX_PHASE) + TEA_PHASE - MAX_PHASE; me.buffs.push('Châm thêm trà: trận ' + st.maxPh + ' pha'); }
  if (k === 'joel') { o.pct.def -= N.banVe; o.buffs.push('Bản vẽ ' + pctTxt(-N.banVe) + ' DEF'); }
  if (k === 'mary') { const b = me.char === 'joel' ? N.machBoJoel : N.machBo; me.pct.atk += b; me.buffs.push('Mách bố ' + pctTxt(b) + ' ATK'); }
  if (k === 'vesper') me.lastS = null;
  if (k === 'sylvie') st.spdSwap = 4;
  return 0;
}

function canCanLoser(me, o) { return me.hp < o.hp ? me : o.hp < me.hp ? o : null; }

function teaGood(me, o, st) { const tank = x => x.maxHp + 4 * effDef(x, st) + (x.steeped ? 800 : 0) + (x.fns.includes('venom') ? 400 : 0) + (x.fns.includes('bandage') ? 400 : 0); return tank(me) > tank(o) * 1.05; }

function aiTable(P, me, o, st, when) {
  if (!tableCan(P, me, o, st, when)) return false;
  const a = effSpd(me, o, st), b = effSpd(o, me, st);
  switch (P.table) {
    case 'silas': return a <= b || me.lives === 1;
    case 'lysandra': return canCanLoser(me, o) === o; // chậm hơn hay bằng đối thủ, hoặc quái đang ở tim cuối
    case 'sylvie': return b - a >= 60 && st.phase <= maxPh(st) - 2;
    case 'edgar': return teaGood(me, o, st);
    case 'kaiden': { const n = x => x.fns.filter(f => !PASSIVE[f]).length; return n(o) > n(me); } // bên kia mang nhiều thẻ phải bật hơn
    case 'vesper': { // dùng khi thế vừa ra đang là thế tốt
      const isA = st.A === me, keep = me.lastS; me.lastS = null;
      const [pa, pb] = solve(matrixFor(st, isA)); me.lastS = keep;
      return (isA ? pa : pb)[keep] >= 0.4;
    }
  }
  return true;
}


function quickBattle(uA, uB, scene) {
  const A = mkSide(uA, uB, scene), B = mkSide(uB, uA, scene);
  const st = newBattle(A, B, scene);
  for (let ph = 1; ph <= maxPh(st); ph++) {
    st.phase = ph;
    const M = matrixFor(st, true); const [pa, pb] = solve(M);
    const sa = pick(pa), sb = pick(pb);
    A.lastS = sa; B.lastS = sb;
    const rA = sa === 0 ? rollD20(A).res : 1, rB = sb === 0 ? rollD20(B).res : 1;
    phase(st, sa, sb, rA, rB, null);
    if (A.dead || B.dead || A.escaped || B.escaped) break;
  }
  return battleWinner(A, B);
}



function rememberFn(P, X) { P.lastFn = X.lastAct || null; }
function twinAfter(u) { if (u.twin === 1) u.twin = 0; u.bocon = 0; u.victus = 0; } // Bố con: +30% ATK cho Mary chỉ một trận

function twinGone(p, u) { if (u.char !== 'noah' && u.char !== 'noel') return; const tw = p.units.find(x => x !== u && x.alive && (x.char === 'noah' || x.char === 'noel')); if (tw && hasLink(fullTeam(p), 'songsinh')) tw.twin = 2; }
function hpPct(X) { return Math.max(0, X.hp) / X.maxHp; }
function battleWinner(A, B) {
  if (A.dead && B.dead) return 0;
  if (B.dead || B.escaped) return 1; if (A.dead || A.escaped) return 2;
  const a = hpPct(A), b = hpPct(B);
  return Math.abs(a - b) < 1e-9 ? 0 : a > b ? 1 : 2;
}
const WEAPON_PREF = { clevia: 'kiemtre', gerald: 'daobep', noel: 'kiemtre', selina: 'kiemtre', sol: 'kiemtre', kaiden: 'kiemtre' };
function defWeapon(char) { const c = CHARS[char]; if (c.sig) return c.sig; if (char === 'luke') return 'kiem'; return WEAPON_PREF[char] || 'daobep'; }
const TABLE = {};
function tableGet(a, b, sid) {
  const k = a + '|' + b + '|' + sid; if (TABLE[k]) return TABLE[k];
  const sc = SCENES.find(s => s.id === sid); let w = 0, l = 0; const n = 16;
  const save = _s; // không làm lệch chuỗi ngẫu nhiên của ván
  for (let i = 0; i < n; i++) { const r = quickBattle({ char: a, w: defWeapon(a), fns: [], fear: 0 }, { char: b, w: defWeapon(b), fns: [], fear: 0 }, sc); if (r === 1) w++; else if (r === 2) l++; }
  _s = save ^ 0x9e3779b9;
  return (TABLE[k] = [w / n, l / n]);
}
function clearTable() { for (const k in TABLE) delete TABLE[k]; }


function roster(all) { return Object.keys(CHARS).filter(k => all || !CHARS[k].an); }
function squadCost(team, table) { return team.concat(table ? [table] : []).reduce((a, k) => a + CHARS[k].cost, 0); }

function legalSquads(all) { const ks = roster(all), out = []; for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) for (const t of ks) if (t !== ks[i] && t !== ks[j] && CHARS[ks[i]].cost + CHARS[ks[j]].cost + CHARS[t].cost <= BUDGET) out.push({ team: [ks[i], ks[j]], table: t }); return out; }

function legalTeams(all) { const ks = roster(all), out = []; for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) { const c = CHARS[ks[i]].cost + CHARS[ks[j]].cost; if (ks.some(t => t !== ks[i] && t !== ks[j] && c + CHARS[t].cost <= BUDGET)) out.push([ks[i], ks[j]]); } return out; }

const DECK_SIZE = 48, COPY_MAX = 4; // Clair 12/12: bộ 30 → 40 lá; Clair 14/12: 40 → 48 lá, mỗi loại tối đa 3 → 4

function usableWeapons(team, table) { return Object.keys(WEAPONS).filter(w => !WEAPONS[w].users || WEAPONS[w].users.some(u => team.includes(u) && u !== table && canUse(u, w, team))); }
function deckCount(deck) { const o = {}; for (const c of deck) o[c] = (o[c] || 0) + 1; return o; }
function deckProblem(team, deck) {
  if (deck.length !== DECK_SIZE) return 'Bộ bài cần đúng ' + DECK_SIZE + ' lá (đang có ' + deck.length + ').';
  const n = deckCount(deck), uw = usableWeapons(team);
  for (const c in n) { if (n[c] > copyMax(c)) return cardName(c) + ' quá ' + copyMax(c) + ' lá.'; if (c[0] === 'w' && !uw.includes(c.slice(2))) return 'Không ai trong đội dùng được ' + cardName(c) + '.'; }
  return null;
}
function autoDeck(team, table) { // nút "Tự xếp" và bộ của máy: vũ khí riêng ×3, Kiếm ×3, Kiếm tre ×2, Dao bếp ×2, còn lại chức năng mạnh trước, mỗi loại 2 lá
  const d = [];
  const uw = usableWeapons(team, table);
  for (const w of uw) if (WEAPONS[w].users && w !== 'kiem') d.push('w:' + w, 'w:' + w, 'w:' + w);
  if (uw.includes('kiem')) d.push('w:kiem', 'w:kiem', 'w:kiem');
  d.push('w:kiemtre', 'w:kiemtre', 'w:daobep', 'w:daobep');
  const rank = Object.keys(FN_RANK).filter(f => FN_RANK[f] >= 0).sort((a, b) => FN_RANK[b] - FN_RANK[a]);

  const t = (team || []).filter(Boolean), tc = k => CHARS[k];
  const mine = [];
  if (t.some(k => tc(k).thuan.tag === 'gio')) mine.push('tailwind');
  if (t.some(k => fnFor('weakpoint', k))) mine.push('weakpoint');
  if (t.some(k => fnFor('reinforce', k))) mine.push('reinforce');
  if (t.some(k => k === 'noah' || k === 'noel')) mine.push('vantage');
  if (t.some(k => ['den', 'toi'].includes(tc(k).thuan.tag))) mine.push('switch');
  for (const f of mine) d.push('f:' + f, 'f:' + f);
  for (const cap of [2, 3, 4]) for (const f of rank) while ((deckCount(d)['f:' + f] || 0) < Math.min(cap, copyMax('f:' + f)) && d.length < DECK_SIZE) d.push('f:' + f);
  return d.slice(0, DECK_SIZE);
}

function padDeck(team, deck, table) {
  const d = deck.slice(), auto = autoDeck(team, table);
  for (const c of auto) { if (d.length >= DECK_SIZE) break; const n = deckCount(d)[c] || 0, m = deckCount(auto)[c] || 0; if (n < m) d.push(c); }
  for (const c of auto) { if (d.length >= DECK_SIZE) break; if ((deckCount(d)[c] || 0) < copyMax(c)) d.push(c); }
  return d;
}
function buildDeck(team, deck, table) { return shuffle((deck && !deckProblem(team, deck) ? deck : autoDeck(team, table)).slice()); }
function draw(p, n) { let k = 0; for (let i = 0; i < n && p.deck.length && p.hand.length < HAND_MAX; i++) { p.hand.push(p.deck.pop()); k++; } return k; }


const SWAPS = 3, SWAP_SEE = 3;
function swapTop(p) { return p.deck.slice(-SWAP_SEE).reverse(); } // lá trên cùng đứng đầu
function swapCan(p) { return (p.uses.swap || 0) > 0 && p.deck.length > 0 && p.hand.length > 0; }
function swapDo(p, out, pick) {
  const i = p.hand.indexOf(out); if (i < 0 || !swapCan(p)) return false;
  const top = swapTop(p); if (!(pick >= 0 && pick < top.length)) return false;
  p.hand.splice(i, 1); p.deck.splice(p.deck.length - top.length, top.length);
  p.hand.push(top[pick]); p.deck.unshift(...top.filter((_, k) => k !== pick));
  p.uses.swap--; return true;
}

function deadCard(p, c) {
  const us = p.units.filter(u => u.alive).map(u => u.char), k = c.slice(2);
  if (c[0] === 'w') return !us.some(ch => canUse(ch, k, fullTeam(p)));
  return !us.some(ch => fnFor(k, ch));
}

function aiSwap(p) {
  let n = 0;
  while (swapCan(p)) {
    const out = p.hand.find(c => deadCard(p, c)); if (!out) break;
    const top = swapTop(p), sc = c => deadCard(p, c) ? -1 : c[0] === 'w' ? 6 : (FN_RANK[c.slice(2)] || 3);
    let b = 0; top.forEach((c, k) => { if (sc(c) > sc(top[b])) b = k; });
    swapDo(p, out, b); n++;
  }
  return n;
}
function takeFromHand(p, cards) { for (const c of cards) { const i = p.hand.indexOf(c); if (i >= 0) p.hand.splice(i, 1); } }

function newGame(cfg) {

  const G = { turn: 0, sides: [], box: shuffle(CANH_THUONG.map(s => s.id)), used: [], log: [], over: null };
  cfg.sides.forEach((c, i) => {
    const full = c.team.concat(c.table ? [c.table] : []);
    const p = { i, ctrl: c.ctrl, name: c.name, table: c.table, team: c.team.slice(),
      units: c.team.map(ch => ({ char: ch, lives: 3, fear: 0, alive: true, killedBy: null, killedTurn: -9, twin: false })),
      deck: buildDeck(full, c.deck, c.table), hand: [], lastFn: null, uses: { table: USES[c.table] || 0, chinhdien: hasLink(full, 'chinhdien') ? 1 : 0, songket: c.team.includes('noel') && c.team.includes('noah') ? 1 : 0, swap: SWAPS } };
    draw(p, START_DRAW); G.sides.push(p);
  });
  const d = [1 + ri(20), 1 + ri(20)]; while (d[0] === d[1]) { d[1] = 1 + ri(20); }
  G.firstDice = d; G.first = d[0] > d[1] ? 0 : 1;
  return G;
}
function fullTeam(p) { return p.team.concat(p.table ? [p.table] : []); }

function unitFor(G, si, ui, eq) {
  const p = G.sides[si], u = p.units[ui]; eq = eq || { w: null, fns: [] };
  return { lives: u.lives, form: u.form ? 1 : 0, tinh: u.tinh ? 1 : 0, lac: u.lac || 0, char: u.char, w: eq.w, fns: eq.fns.slice(), fear: u.fear, team: fullTeam(p), encore: p.lastFn, twin: u.twin === 2 ? 2 : u.twin ? 1 : 0, bocon: u.bocon ? 1 : 0, victus: u.victus ? 1 : 0,
    traumaVs: u.killedTurn === G.turn - 1 ? u.killedBy : null };
}





const CHIEU = {
  leon: { artos: ['Deadlock', 'Xích quấn cứng đối thủ: pha sau họ đứng im.'], tinh: ['Last Link', 'Pha này chặn trọn mọi đòn. Bị đánh thì quật trả 30% ATK.'] },
  noah: { artos: ['Black Rain', '3 pha sau, mỗi pha một mũi 20% ATK, không đỡ được.'], tinh: ['Skyfall', 'Đầy ngay 3 vòng tên. Attack pha này không né được.'] },
  clevia: { artos: ['Lockdown', 'Khoá thế đối thủ vừa dùng trong 3 pha.'], tinh: ['Skeleton Key', 'Gỡ mọi thứ xấu trên người. Đòn pha này bỏ qua DEF.'] },
  luke: { artos: ['Foresight', '3 pha sau đều thấy trước thế của đối thủ.'], tinh: ['Déjà Vu', 'Dodge pha này chắc chắn né trọn, chém trả 100% ATK.'] },
  riina: { artos: ['Downpour', 'Đòn kế tiếp đánh vào Riina bị ô nuốt, nhả lại 60%.'], tinh: ['Full Bloom', 'Ô bung lại, chặn trọn 2 đòn kế tiếp.'] },
  sylvie: { artos: ['Payload', '2 pha sau bom nổ 60% ATK. Guard thì đỡ một nửa.'], tinh: ['Airborne', 'Bay 3 pha: đòn trúng mình còn một phần ba, ATK +20%.'] },
  silas: { artos: ['Slipstream', 'Cướp 150 SPD của đối thủ trong 2 pha.'], tinh: ['Headwind', 'Đòn đối thủ pha này bị thổi ngược về họ, còn một nửa.'] },
  vesper: { artos: ['Mute', '3 pha sau đối thủ không bật được thẻ, ATK −10%.'], tinh: ['Singalong', '3 pha, mỗi pha hồi 8% HP, ATK +10%.'] },
  gerald: { artos: ['Eclipse', 'Đòn kế tiếp đánh vào Gerald trượt hẳn.'], tinh: ['Doppelgänger', 'Pha này Attack mà vẫn né trọn.'] },
  noel: { artos: ['Behind You', 'Attack kế tiếp ra trước, không né được, +40%.'], tinh: ['Backup', 'Noah bắn 60% ATK không đỡ được. Noah trong đội thì 90%.'] },
  sora: { artos: ['Confiscate', 'Đối thủ mất một lá đang mang. Hết lá thì mất 25% ATK.'], tinh: ['Freeze', 'Đối thủ mà Attack pha này thì bị giữ tay, đứng im.'] },
  selina: { artos: ['Scene Stealer', 'Lấy 20% ATK và DEF của đối thủ tới hết trận.'], tinh: ['Lead Role', '3 pha, mỗi chỉ số lấy số cao hơn của hai người.'] },
  sol: { artos: ['Bow Down', '2 pha sau đối thủ phải Guard, mà Guard không đỡ được gì.'], tinh: ['Untouchable', 'Pha này không đòn nào chạm tới. Attack sau đó +50%.'] },
  viktor: { artos: ['Vice', 'Mất thêm 30% ATK, pha sau không Dodge được.'], tinh: ['Ambidextrous', 'Pha này Attack mà vẫn được tính là đang Guard.'] },
  lysandra: { artos: ['Toll', 'Tới hết trận, đối thủ cứ Attack là mất 8% HP.'], tinh: ['Rebalance', 'Đang ít máu hơn thì kéo % HP hai bên lại gần nhau.'] },
  edgar: { artos: ['Black Tea', 'Đối thủ ngấm thêm 2 tầng độc trong 3 pha.'], tinh: ['Refill', '3 pha, mỗi pha hồi 8% HP.'] },
  joel: { artos: ['Demolition', 'DEF đối thủ về 0 trong 3 pha.'], tinh: ['Scaffold', '2 đòn kế tiếp trúng mình giảm một nửa.'] },
  dante: { artos: ['Earthshaker', 'Đối thủ ngã, 2 pha sau đòn trúng họ +40%.'], tinh: ['Bulwark', '2 pha, đòn dưới 650 chỉ làm trầy da.'] },
  mary: { artos: ['Shared Pain', '3 pha, Mary mất bao nhiêu thì đối thủ mất một nửa số đó.'], tinh: ['Cradle', 'Đòn trúng pha này không mất máu, hồi lại một nửa.'] },
  nipharie: { artos: ['Pinned', 'Pha sau không Dodge được, đao về chém gấp đôi.'], tinh: ['Kickflip', 'Đao bẻ lái ngay pha này, chém thêm 70% ATK.'] },
  kaiden: { artos: ['Vacuum', '2 pha sau đối thủ bị hút lại, không Dodge được.'], tinh: ['Third Wind', '3 pha, Attack liên tục được, ATK +15%.'] },
};
const CHN = { hutPha: 2, gio3Pha: 3, gio3Atk: 0.15, quat: 0.3, ten: 0.2, pha: 3, ne: 1, nuot: 0.6, oNo: 2, bom: 0.6, bomPha: 2, bomDo: 0.5, bay: 0.35, gio: 150, gioPha: 2, hat: 0.08, hatAtk: 0.1, anh: 0.6, anhDoi: 0.9, tichThu: 0.25, vai: 0.2, buoc: 0.5, siet: 0.3, canGian: 0.08, canLai: 0.15, tra: 2, am: 0.08, sap: 3, dungLai: 0.5, nut: 0.4, nutPha: 2, lui: 2, khongLui: 650, nguoc: 0.5, quy: 2, dungSo: 2, bayAtk: 0.2, imAtk: 0.1, sauLung: 0.4, dauChung: 0.5, om: 0.5, beLai: 0.7 };
const FORM = { atk: 0.2, def: 0.2, spd: 0.1, hp: 0.2 }, FORM_CHU = 'Form Artos +20% ATK, DEF, HP, +10% SPD';
function formAsk(G) { return G.sides.map(p => p.hoiMat || p.units.some(u => u.form) ? -1 : p.units.findIndex(u => u.alive && u.lives === 2)); } // quái được hỏi của từng bên, -1 là không
function formTake(p, i, gat) { p.hoiMat = 1; const u = p.units[i]; if (u && u.alive && u.lives === 2) { if (gat) { u.lives = 1; u.form = 1; } else u.lac = 1; } return !!(u && u.form); }

const TINH = { moc: 1 / 3, hoi: 0.15, atk: 0.3, def: 0.2, spd: 0.1 }, TINH_CHU = 'Thức Tỉnh +30% ATK, +20% DEF, +10% SPD';
function tinhDuoc(s, st) { return s.lac === 1 && !s.dead && !s.escaped && s.hp > 0 && s.hp <= s.maxHp * TINH.moc && st.phase < maxPh(st); }
function tinhLen(s, u) { s.lac = 2; if (u) { u.lac = 2; u.tinh = 1; } s.tinh = s.tinhManh = true; if (CHIEU[s.char]) s.chieuT = 1; for (const x of ['atk', 'def', 'spd']) s.pct[x] += TINH[x]; const h = s.rot ? 0 : Math.min(s.maxHp - s.hp, Math.round(s.maxHp * TINH.hoi)); s.hp += h; s.buffs.push(TINH_CHU); return h; } // trả số máu hồi
function aiForm(G, si) { return rnd() < AI_FORM; }
let AI_FORM = 0.5;
function markDeath(G, p, u, killerSide, killerChar) {
  const f = killerChar === 'vesper' && killerSide && killerSide.w === 'micro' ? 2 : 1; u.fear += f; u.killedBy = killerChar; u.killedTurn = G.turn;
  if (u.char === 'noah' || u.char === 'noel') { const tw = p.units.find(x => x !== u && x.alive && (x.char === 'noah' || x.char === 'noel')); if (tw && hasLink(fullTeam(p), 'songsinh')) tw.twin = Math.max(tw.twin || 0, 1); }
}


function retaliate(G, px, ux, X, py, uy, Y) {
  const out = [];
  if (X.dead && X.retal && uy.alive) flipFn(X, 'retaliate');
  if (Y.dead && Y.retal && ux.alive) flipFn(Y, 'retaliate');
  if (X.dead && X.retal && uy.alive) out.push([py, uy, loseLife(G, py, uy, null, null, false)]);
  if (Y.dead && Y.retal && ux.alive) out.push([px, ux, loseLife(G, px, ux, null, null, false)]);
  return out;
}
function loseLife(G, p, u, killerSide, killerChar, dead) {
  if (dead) markDeath(G, p, u, killerSide, killerChar);
  if (p.uses.chinhdien > 0 && u.lives === 1) { p.uses.chinhdien--; return true; } // tự bật lúc quái sắp mất tim cuối
  if (p.uses.songket > 0 && u.char === 'noel' && u.lives === 1) { // 0.24 Song sinh kết: Noah đứng sân mất tim thay (Clair: Noah chết thay được)
    const nh = p.units.find(x => x.char === 'noah' && x.alive);
    if (nh) { p.uses.songket--; nh.lives--; if (nh.lives <= 0) { nh.alive = false; twinGone(p, nh); } return 'songket'; }
  }
  u.lives--;
  if (u.lives <= 0) { u.alive = false; twinGone(p, u); }
  if (u.char === 'kaiden') for (const [id, k] of [['victusp', 'nipharie'], ['victuss', 'sol']]) if (hasLink(fullTeam(p), id)) { const m = p.units.find(x => x.char === k && x.alive); if (m) m.victus = m.victusMoi = 1; } // Nhà Victus (0.77)
  if (u.char === 'joel' && hasLink(fullTeam(p), 'bocon')) { const m = p.units.find(x => x.char === 'mary' && x.alive); if (m) m.bocon = m.boconMoi = 1; } // Bố con (Clair 13/12): Joel mất tim thì trận kế Mary +30% ATK
  return false;
}

function pickCard(win, lose) {
  if (win.table !== 'dante' || !(win.uses.table > 0) || win.joined) return null;
  const fs = lose.hand.filter(c => c[0] === 'f'); if (!fs.length) return null;
  const c = fs[ri(fs.length)]; lose.hand.splice(lose.hand.indexOf(c), 1); win.uses.table--;
  if (win.hand.length < HAND_MAX) win.hand.push(c); else win.deck.push(c);
  return c;
}
function attackerOf(G) { return (G.first + G.turn) % 2; }
function flipScenes(G) {
  if (G.box.length < 3) { G.box = shuffle(G.box.concat(G.used)); G.used = []; }
  return G.box.splice(0, 3);
}
function returnScenes(G, flip, usedId) { G.used.push(usedId); G.box.push(...flip.filter(s => s !== usedId)); shuffle(G.box); }


const AI_SLACK = 4;
function aiTeam(all) {
  const ss = legalSquads(all).filter(s => squadCost(s.team, s.table) >= BUDGET - AI_SLACK); // máy dùng gần hết ngân sách
  const s = ss[ri(ss.length)];
  return { team: s.team.slice(), table: s.table };
}
const FORM_PWIN = 0.25;
function pWin(att, def, sid, turn, seeAttFear, seeDefFear) {
  let [w, l] = tableGet(att.char, def.char, sid);
  const fa = seeAttFear ? att.fear : 0, fd = seeDefFear ? def.fear : 0;
  const tr = (att.killedTurn === turn - 1 && att.killedBy === def.char ? 0.08 : 0) - (def.killedTurn === turn - 1 && def.killedBy === att.char ? 0.08 : 0);
  const adj = 0.05 * (fd - fa) - tr + FORM_PWIN * ((att.form ? 1 : 0) - (def.form ? 1 : 0));
  return [Math.min(0.98, Math.max(0.02, w + adj)), Math.min(0.98, Math.max(0.02, l - adj))];
}
function attackCands(G, ai, flip, temp, attIsMe) {
  const Pa = G.sides[ai], Pd = G.sides[1 - ai];
  const myU = Pa.units.filter(u => u.alive), opU = Pd.units.filter(u => u.alive);
  const cands = [];
  for (const a of myU) for (const t of opU) for (const sid of flip) {
    const [w, l] = pWin(a, t, sid, G.turn, attIsMe, !attIsMe);
    cands.push({ a, t, sid, v: w * (t.lives === 1 ? 2 : 1) - l * (a.lives === 1 ? 2 : 1) });
  }
  const mx = Math.max(...cands.map(c => c.v));
  const ws = cands.map(c => Math.exp((c.v - mx) / temp)); const tot = ws.reduce((x, y) => x + y, 0);
  cands.forEach((c, i) => c.p = ws[i] / tot);
  return cands;
}
function chooseWeapon(hand, char, team) {
  const ws = hand.filter(c => c[0] === 'w' && canUse(char, c.slice(2), team)).map(c => c.slice(2));
  if (!ws.length) return null;
  const c = CHARS[char]; if (c.sig && ws.includes(c.sig)) return c.sig;
  if (char === 'noel' && ws.includes('vongten')) return 'vongten';
  for (const w of ['kiem', WEAPON_PREF[char] || 'daobep', 'daobep', 'kiemtre', 'vuotsat', 'sungbac', 'khienthep']) if (ws.includes(w)) return w;
  return ws[0];
}
function chooseFns(hand, u, oppChar, isDef, k) {
  const val = (f) => {
    const me = CHARS[u.char], op = oppChar && CHARS[oppChar];
    if (f === 'switch') return me.thuan.tag === 'den' || me.thuan.tag === 'toi' || me.nghich.tag === 'toi' || me.nghich.tag === 'den' || oppChar === 'gerald' ? 6 : -1;
    if (f === 'tailwind') return me.thuan.tag === 'gio' ? (u.char === 'silas' ? 8 : 6) : op && op.nghich.tag === 'gio' ? 5 : -1;
    if (f === 'weakpoint' || f === 'reinforce') return fnFor(f, u.char) ? FN_RANK[f] : -1;
    if (f === 'steady') return u.fear > 0 || u.traumaVs ? 3 + 2 * u.fear + (u.traumaVs ? 3 : 0) : -1;
    if (f === 'decoy') return isDef ? 6 : -1;
    if (f === 'tagout') return -1; // Tag Out: máy cân riêng (aiTagOut)
    return FN_RANK[f];
  };
  return hand.filter(c => c[0] === 'f').map(c => c.slice(2)).filter(f => val(f) > 0).sort((a, b) => val(b) - val(a)).slice(0, k);
}

function aiAttackPlan(G, ai, flip) {
  const Pa = G.sides[ai], Pd = G.sides[1 - ai];
  const cands = attackCands(G, ai, flip, 0.15, true);
  const ch = cands[pick(cands.map(c => c.p))];
  const plan = { sid: ch.sid, att: Pa.units.indexOf(ch.a), tgt: Pd.units.indexOf(ch.t), equip: {}, riina: false };
  const hand = Pa.hand.slice();
  const w = chooseWeapon(hand, ch.a.char, fullTeam(Pa)); if (w) hand.splice(hand.indexOf('w:' + w), 1);
  const fs = chooseFns(hand, ch.a, ch.t.char, false, FN_SLOTS);
  if (hand.includes('f:tagout') && aiTagOut(G, ai, ch.a, ch.t, ch.sid, true)) { if (fs.length >= FN_SLOTS) fs.pop(); fs.push('tagout'); }
  plan.equip[plan.att] = { w, fns: fs };
  return plan;
}

function aiDefendPlan(G, di, flip, knowsTgt) {
  const Pd = G.sides[di], ai = 1 - di;
  const opU = Pd.units.filter(u => u.alive);
  const cands = attackCands(G, ai, flip, 0.15, false);
  const probT = new Map(); opU.forEach(u => probT.set(u, 0)); cands.forEach(c => probT.set(c.t, probT.get(c.t) + c.p));
  let guess = [...probT.entries()].sort((x, y) => y[1] - x[1]).map(e => e[0]);
  if (knowsTgt != null) { const t = Pd.units[knowsTgt]; guess = [t].concat(opU.filter(u => u !== t)); }
  const hand = Pd.hand.slice(); const equip = {};
  for (const u of guess) {
    const w = chooseWeapon(hand, u.char, fullTeam(Pd)); if (w) hand.splice(hand.indexOf('w:' + w), 1);
    const fs = chooseFns(hand, u, null, true, FN_SLOTS);
    const a0 = cands.filter(c => c.t === u).sort((x, y) => y.p - x.p)[0];
    if (hand.includes('f:tagout') && a0 && aiTagOut(G, di, u, a0.a, a0.sid, false)) { if (fs.length >= FN_SLOTS) fs.pop(); fs.push('tagout'); }
    for (const f of fs) hand.splice(hand.indexOf('f:' + f), 1);
    equip[Pd.units.indexOf(u)] = { w, fns: fs };
  }
  return { equip, guess: Pd.units.indexOf(guess[0]), probTop: probT.get(guess[0]) };
}
function planCards(eq) { const out = []; if (!eq) return out; if (eq.w) out.push('w:' + eq.w); for (const f of eq.fns) out.push('f:' + f); return out; }


function cleanup(G, ai, attPlan, defPlan, fought) {

  const sides = [[G.sides[ai], attPlan, fought[0], fought.lbA], [G.sides[1 - ai], defPlan, fought[1], fought.lbD]];
  for (const [p, plan, fu, lbUsed] of sides) {
    for (const k in plan.equip) {
      const cards = planCards(plan.equip[k]);
      if (+k === fu) { for (const c of cards) { if (c === 'f:lastbreath' && lbUsed) continue; p.deck.push(c); } }
      else p.hand.push(...cards);
    }
    shuffle(p.deck);
  }
}

root.DC = { CHIEU, CHN, aiChieu, EV, EVENTS, CANH_THUONG, evLuot, evVao, evPha, evNham, evCuocDuoc, evGiuLa, evAiCuoc, evTraCuoc, TINH, TINH_CHU, tinhDuoc, tinhLen, FORM, FORM_CHU, formAsk, formTake, aiForm, cloneSt, evalPhase, NC, NCN, LEO, co, matNang, tangDon, MAX_PHASE, TEA_PHASE, maxPh, DARK_FROM, R, N, seed, getSeed, rnd, ri, shuffle, pick, CHARS, USES, WEAPONS, SCENES, TAGS, STAT_TEN, PHE, LINKS, THUAN, NGHICH, FN, FNS, FN_RANK, fnFor, PASSIVE, HIDDEN, STANCE, BUDGET, HAND_MAX, stars, canUse, cardName, pctTxt, DRAW_ATT, DRAW_DEF,
  teamFx, hasLink, banned, COPY_LIM, copyMax, padDeck, GACHA, GACHA_PH, WILD, START_DRAW, FN_SLOTS, fnBase, fnScore, tagOutCan, tagOut, aiTagOut, livesAtStake, rememberFn, SWAPS, SWAP_SEE, swapTop, swapCan, swapDo, deadCard, aiSwap, flipFn, FLIP_NOW, FLIP_END, retaliate, phesOf, buffPhe, arrestLock, unlockFns, joinUnit, aiJoin, fullTeam, unitFor, loseLife, markDeath, newBattle, tagsAt, hasTag, sceneFit, sceneLines, flying, shadowOn, arrowRain, peekKind, battleWinner, leonDebuffs, TB_WHEN, tableCan, tableUse, aiTable, twinAfter, canCanLoser, pickCard, bladeRate,
  mkSide, phase, checkDeath, effAtk, effDef, effSpd, aiStance, matrixFor, solve, rollD20, canActivate, applyFn, aiActivate, stripBest, stripFn,
  roster, legalTeams, legalSquads, squadCost, setBudget, buildDeck, autoDeck, deckProblem, deckCount, usableWeapons, DECK_SIZE, COPY_MAX, draw, takeFromHand, newGame, attackerOf, flipScenes, returnScenes, aiTeam, aiAttackPlan, aiDefendPlan,
  attackCands, planCards, cleanup, pWin, chooseWeapon, chooseFns, TABLE, tableGet, clearTable, quickBattle, defWeapon };
})(typeof window !== 'undefined' ? window : globalThis);
