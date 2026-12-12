import sys, numpy as np
from PIL import Image
from scipy import ndimage
im = np.array(Image.open(sys.argv[1]).convert('RGB')).astype(int)
mx = im.max(axis=2)
lab, n = ndimage.label(mx > 40)
objs = ndimage.find_objects(lab)
boxes = sorted([o for o in objs if (o[0].stop-o[0].start)*(o[1].stop-o[1].start) > 20000], key=lambda o: o[1].start)
print([(o[1].start, o[0].start, o[1].stop, o[0].stop) for o in boxes])
names = ['def-luc', 'def-thoi', 'buff-ngang', 'buff-doc']
for o, nm in zip(boxes, names):
    y0, y1, x0, x1 = max(0, o[0].start-12), o[0].stop+12, max(0, o[1].start-12), o[1].stop+12
    c = im[y0:y1, x0:x1]; m = c.max(axis=2)
    dark = m < 30
    l2, _ = ndimage.label(dark)
    edge = set(np.unique(np.concatenate([l2[0], l2[-1], l2[:, 0], l2[:, -1]]))) - {0}
    outside = np.isin(l2, list(edge))
    # vùng ngoài (kể cả quầng sáng nối với mép) có alpha theo độ sáng; trong khung giữ đặc
    lo, _ = ndimage.label(~outside)
    a = np.where(outside, 0, 255).astype(float)
    # quầng sáng ngoài viền: pixel sáng mờ ngoài khung -> alpha theo độ sáng
    glow = (~outside) & (m < 90)
    inner = ndimage.binary_fill_holes(m >= 90)
    g2 = glow & ~inner
    a[g2] = np.clip(m[g2] * 2.8, 0, 255)
    out = np.dstack([c, a]).astype(np.uint8)
    Image.fromarray(out, 'RGBA').save(f'{sys.argv[2]}/{nm}.webp', quality=90)
    print(nm, out.shape)
