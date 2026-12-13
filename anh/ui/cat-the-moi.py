# Cắt thẻ Function mới từ ảnh ChatGPT (bản đầu 12/12/2026: 6 thẻ; 0.32 thêm tên thẻ ở đối số thứ 3).
# Chạy: python3 -I anh/ui/cat-the-moi.py <ảnh gốc> <thư mục ra> [ten1,ten2,...] (thứ tự trái sang phải, trên xuống dưới)
# Lưới 3×2 trên nền đen. Lòng thẻ giữ đục, ngoài khung chỉ giữ vầng sáng (alpha theo độ sáng), rộng 240px như thẻ cũ.
import sys, os, numpy as np
from PIL import Image
SRC, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)
im = np.array(Image.open(SRC).convert('RGB')).astype(np.float32)
m = im.max(axis=2) > 40
def runs(idx):
    out, s, p = [], idx[0], idx[0]
    for i in idx[1:]:
        if i > p + 10: out.append((s, p)); s = i
        p = i
    out.append((s, p)); return out
XS, YS = runs(np.where(m.any(axis=0))[0]), runs(np.where(m.any(axis=1))[0])
NAMES = sys.argv[3].split(',') if len(sys.argv) > 3 else ['feint', 'bandage', 'whetstone', 'disarm', 'lucky', 'caltrops']
k = 0
for y0, y1 in YS:
    for x0, x1 in XS:
        pad = 6
        c = im[max(0, y0 - pad):y1 + pad + 1, max(0, x0 - pad):x1 + pad + 1]
        h, w = c.shape[:2]
        mx = c.max(axis=2)
        a = np.clip((mx - 22) / (255 - 22), 0, 1) ** 1.15
        inset = int(w * 0.06)
        a[inset:h - inset, inset:w - inset] = 1.0  # lòng thẻ đục
        col = np.where(a[..., None] < 1, c * (255.0 / np.maximum(mx, 1))[..., None], c)
        out = np.dstack([np.clip(col, 0, 255), a * 255]).astype(np.uint8)
        img = Image.fromarray(out, 'RGBA')
        img = img.resize((240, round(240 * h / w)), Image.LANCZOS)
        img.save(os.path.join(OUT, 'fn-' + NAMES[k] + '.webp'), quality=92)
        print(NAMES[k], img.size); k += 1
