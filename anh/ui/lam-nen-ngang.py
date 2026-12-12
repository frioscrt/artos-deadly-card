# Dựng nền bàn ngang (laptop) từ nen-ban.webp: trời + trăng trên, vòng ấn giữa, khung bạc 4 góc.
import sys
from PIL import Image, ImageChops, ImageDraw, ImageFilter
src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB')
W, H = 1920, 1080
# nền: vùng tối dưới đáy ảnh gốc
base = im.crop((40, 1180, 812, 1780)).resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(2))
# dải trời: bản gốc bên trái, nối tiếp phần không có trăng (lật xen kẽ cho liền mép)
sky = im.crop((22, 22, 742, 330)); R = sky.crop((330, 0, 720, sky.height)); Rm = R.transpose(Image.FLIP_LEFT_RIGHT)
band = Image.new('RGB', (W, sky.height)); x = 0; band.paste(sky, (0, 0)); x = sky.width; k = 0
while x < W: piece = Rm if k % 2 == 0 else R; band.paste(piece, (x, 0)); x += piece.width; k += 1
mask = Image.linear_gradient('L').resize((W, sky.height)).point(lambda v: 255 - max(0, v - 120) * 255 // 135)
base.paste(band, (0, 0), mask)
# vòng ấn giữa (chồng sáng để không lộ ô vuông)
sig = im.crop((40, 380, 812, 1140)); s = 0.92; sig = sig.resize((int(sig.width * s), int(sig.height * s)), Image.LANCZOS)
lay = Image.new('RGB', (W, H)); lay.paste(sig, ((W - sig.width) // 2, int(H * 0.56 - sig.height / 2)))
base = ImageChops.lighter(base, lay)
# khung: 4 góc gốc + đường viền kéo dài
c = 120
tl = im.crop((0, 0, c, c)); tr = im.crop((852 - c, 0, 852, c)); bl = im.crop((0, 1846 - c, c, 1846)); br = im.crop((852 - c, 1846 - c, 852, 1846))
top = im.crop((c, 0, c + 40, 30)).resize((W - 2 * c, 30)); bot = im.crop((c, 1846 - 30, c + 40, 1846)).resize((W - 2 * c, 30))
left = im.crop((0, c + 40, 30, c + 80)).resize((30, H - 2 * c)); right = im.crop((822, c + 40, 852, c + 80)).resize((30, H - 2 * c))
for img, pos in [(top, (c, 0)), (bot, (c, H - 30)), (left, (0, c)), (right, (W - 30, c))]:
    base = ImageChops.lighter(base, (lambda L: (L.paste(img, pos), L)[1])(Image.new('RGB', (W, H))))
for img, pos in [(tl, (0, 0)), (tr, (W - c, 0)), (bl, (0, H - c)), (br, (W - c, H - c))]:
    base.paste(img, pos)
# điểm giữa cạnh trên: hoa văn kim cương gốc
mid = im.crop((396, 0, 456, 40)); L = Image.new("RGB", (W, H)); L.paste(mid, (W // 2 - 30, 0)); base = ImageChops.lighter(base, L)
base.save(out, 'WEBP', quality=82)
