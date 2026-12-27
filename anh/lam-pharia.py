# Ảnh Pharia (mã nipharie) cho game, bản 0.53: python3 games/deadly-card/anh/lam-pharia.py
# Trước đó chạy: node tools/card-nhan-vat/lam-card.js nipharie, rồi node games/deadly-card/anh/lam-card-game.js nipharie
# Ra: thẻ vũ khí Ván trượt (vk-van, ui7/vkc-van), phi tiêu bốn cánh bay trong trận (tran/phi-tieu), nv-nipharie(-mat), dải mắt mat/nipharie(-trong).
import re, subprocess, json, tempfile, os
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
A = Path(__file__).resolve().parent; K = A.parents[2]
TK = K / 'docs/lore/anh-tham-khao'; TL = K / 'tools/card-nhan-vat'
art = Image.open(TK / 'nipharie/nipharie-phi-tieu.png').convert('RGB')

# ---- phi tiêu: cắt khỏi nền than ----
box = (50, 555, 365, 868); s = art.crop(box); q = np.asarray(s).astype(float)
nen = np.median(q[:12].reshape(-1, 3), 0); m = np.abs(q - nen).max(2) > 9
vai = Image.new('L', s.size); ImageDraw.Draw(vai).polygon([(x - box[0], y - box[1]) for x, y in ((340.0, 760.0), (311.2, 813.8), (313.1, 816.9), (320.6, 831.9), (329.8, 849.8), (320.0, 843.5), (306.5, 835.0), (295.0, 880.0), (380.0, 880.0), (380.0, 760.0))], fill=255); m &= np.asarray(vai) == 0 # bỏ vai áo
m = nd.binary_closing(m, iterations=2) & (np.asarray(vai) == 0); m = nd.binary_fill_holes(m); lab, n = nd.label(nd.binary_opening(m, iterations=1))
m = lab == 1 + np.argmax(nd.sum(m, lab, range(1, n + 1)))
al = Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.8))
pt = s.convert('RGBA'); pt.putalpha(al)
v = Image.new('RGBA', (320, 320)); v.paste(pt, (320 // 2 - (210 - box[0]), 320 // 2 - (715 - box[1])), pt) # tâm chốt lục giác nằm giữa ảnh
def quang(im, mau, r, a): # quầng sáng quanh hình
    g = Image.new('RGBA', im.size, mau + (0,)); g.putalpha(im.getchannel('A').filter(ImageFilter.GaussianBlur(r)).point(lambda x: int(min(255, x * a)))); g.alpha_composite(im); return g
quang(v, (79, 157, 255), 9, .9).resize((256, 256), Image.LANCZOS).save(A / 'tran/phi-tieu.webp', quality=88)

# ---- thẻ vũ khí: khung của Gậy chống, ruột vẽ lại ----
kh = Image.open(TK / 'edgar/vu-khi/the-gay-chong.png').convert('RGB'); W, H = kh.size
r = np.random.default_rng(7); y, x = np.mgrid[:H, :W]
khoi = sum(nd.zoom(r.random((int(H / c) + 3, int(W / c) + 3)), c, order=3)[:H, :W] * w for c, w in ((260, .5), (120, .3), (50, .2)))
sang = np.exp(-(((x - W / 2) / (W * .42)) ** 2 + ((y - H * .37) / (H * .3)) ** 2)) * (.35 + .9 * khoi)
nn = np.stack([2 + 8 * sang, 5 + 26 * sang, 14 + 62 * sang], 2)
lop = Image.fromarray(nn.clip(0, 255).astype('uint8')).convert('RGBA')
van = Image.open(TL / 'tai-nguyen/nipharie-van.png').convert('RGBA'); van = van.crop(van.getbbox())
def toi(im, k): # tranh vẽ chì sáng đều: tăng tương phản cho hợp thẻ sơn
    a = np.asarray(im).astype(float); a[..., :3] = 255 * (a[..., :3] / 255) ** k; return Image.fromarray(a.clip(0, 255).astype('uint8'))
b = toi(van, 1.25); b = b.resize((900, round(900 * b.height / b.width)), Image.LANCZOS).rotate(28, expand=True, resample=Image.BICUBIC)
p = toi(v, 1.15).resize((480, 480), Image.LANCZOS).rotate(12, resample=Image.BICUBIC)
def dat(im, cx, cy, r_, a_):
    o = Image.new('RGBA', (W, H)); o.paste(im, (round(cx - im.width / 2), round(cy - im.height / 2)), im); lop.alpha_composite(quang(o, (60, 130, 255), r_, a_))
dat(p, W * .36, H * .262, 26, .75); dat(b, W * .53, H * .475, 26, .7)
mk = Image.new('L', (W, H)); d = ImageDraw.Draw(mk); L, T, R, B = 78, 78, W - 78, 1062
d.polygon([(L + 150, T), (R - 150, T), (R, T + 150), (R, B), (L, B), (L, T + 150)], fill=255); mk = mk.filter(ImageFilter.GaussianBlur(14))
the = kh.copy(); the.paste(lop.convert('RGB'), (0, 0), mk)
the.resize((240, 346), Image.LANCZOS).save(A / 'ui7/vkc-van.webp', quality=92)
the.crop((97, 130, 957, 990)).resize((256, 256), Image.LANCZOS).save(A / 'vk-van.webp', quality=88)

# ---- chân dung nhỏ: cắt (10,70,490,518) trên khổ 500×700 như mọi người từ 0.27 ----
for e in ('', '-mat'): Image.open(A / f'card-nipharie{e}.webp').convert('RGB').crop((10, 70, 490, 518)).resize((300, 280), Image.LANCZOS).save(A / f'nv-nipharie{e}.webp', quality=84)

# ---- dải mắt: tranh cận mặt + tròng sáng, toạ độ trên khung 1536 ----
S0, X0, Y0 = 570, 312, 135; k = 1536 / S0
f = art.copy(); ImageDraw.Draw(f).polygon([(300, 560), (352, 560), (352, 600), (330, 660), (300, 660)], fill=tuple(int(c) for c in nen)); f = f.crop((X0, Y0, X0 + S0, Y0 + S0)); a = np.asarray(f).astype(float)
nenm = nd.gaussian_filter((np.abs(a - nen).max(2) > 10).astype(float), 2)[..., None]; g = a.mean(2, keepdims=True)
a = (g + (a - g) * .72) * np.array([.9, .9, .97]); a = a * nenm + np.array([4, 5, 11]) * (1 - nenm)
Image.fromarray(a.clip(0, 255).astype('uint8')).resize((1280, 1280), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2.2, 70, 2)).save(A / 'mat/nipharie.webp', quality=86)
C = lambda px, py: ((430 + px / 4 - X0) * k, (350 + py / 4 - Y0) * k) # toạ độ trên ảnh soi mắt phóng 4 lần
a_, b_ = C(340, 276), C(965, 225); Rm = 98 / 4 * k; w = 261; h = w * 3 / 4; i = (a_[0] - w / 2, a_[1] - h / 2)
mi = [C(*z) for z in ((240, 243), (300, 243), (360, 246), (440, 262), (446, 300), (420, 326), (380, 338), (330, 343), (285, 332), (255, 305))]
js = r"""
const { chromium } = require('playwright'), fs = require('fs');
let c = fs.readFileSync(process.argv[2], 'utf8'); const M = {}; new Function('module', c + ';module.exports.hoaVan=hoaVan')(M);
const o = JSON.parse(process.argv[3]), m = M.exports.DO.nipharie, S = 320 / o.w;
const P = o.mi.map(([x, y]) => [(x - o.i[0]) * S, (y - o.i[1]) * S]), n = P.length, mid = j => [(P[j][0] + P[(j + 1) % n][0]) / 2, (P[j][1] + P[(j + 1) % n][1]) / 2];
let d = 'M' + mid(n - 1); for (let j = 0; j < n; j++) d += 'Q' + P[j] + ' ' + mid(j);
const R = o.R * S;
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 320, height: 240 } });
  await p.setContent(`<body style="margin:0;background:transparent"><svg width="320" height="240"><defs><clipPath id="mi"><path d="${d}"/></clipPath><radialGradient id="g"><stop offset="0" stop-color="#2f5d9e"/><stop offset=".45" stop-color="#4a86cf"/><stop offset=".85" stop-color="#7cc0ff"/><stop offset="1" stop-color="#1b4fb0"/></radialGradient><filter id="s" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="e" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.6"/></filter><mask id="k"><path d="${d}" fill="#fff" filter="url(#e)"/></mask></defs>
  <g mask="url(#k)"><circle cx="160" cy="120" r="${R}" fill="url(#g)" opacity=".7"/><g fill="none" opacity=".5" transform="translate(160 120) scale(${R / 15.5})">${M.exports.hoaVan('nipharie', m)}</g></g></svg>`);
  await p.screenshot({ path: process.argv[4], omitBackground: true }); await b.close(); })();
"""
with tempfile.TemporaryDirectory() as t:
    (Path(t) / 'm.js').write_text(js); subprocess.run(['node', f'{t}/m.js', str(TL / 'mat-sang.js'), json.dumps(dict(i=i, w=w, R=Rm, mi=mi)), f'{t}/o.png'], check=True)
    Image.open(f'{t}/o.png').convert('RGBA').save(A / 'mat/nipharie-trong.webp', quality=92)
print('MAT: nipharie: { a: [%d, %d], b: [%d, %d], i: [%d, %d, %d] }' % (*a_, *b_, *i, w))
