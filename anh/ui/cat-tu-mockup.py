import cv2, numpy as np, json, sys
M = {'B': '/mnt/project-files/deadly-card/mockup-chatgpt/1-ban-sang.png', 'T': '/mnt/project-files/deadly-card/mockup-chatgpt/2-tran-sang.png'}
IM = {k: cv2.imread(v) for k, v in M.items()}
def job(name, src, box, ops=(), alpha=True, bp=58):
    x0, y0, x1, y1 = box
    im = IM[src][y0:y1, x0:x1].copy()
    for op in ops:
        kind = op[0]
        if kind == 'rect':  # tô đen vùng (toạ độ tuyệt đối)
            a, b, c, d = op[1:5]; cv2.rectangle(im, (a - x0, b - y0), (c - x0 - 1, d - y0 - 1), (0, 0, 0), -1)
        elif kind == 'ell':
            cx, cy, rx, ry = op[1:5]; cv2.ellipse(im, (cx - x0, cy - y0), (rx, ry), 0, 0, 360, (0, 0, 0), -1)
        elif kind == 'paint':  # vá chữ: điểm sáng trong vùng
            a, b, c, d, th = op[1:6]
            mask = np.zeros(im.shape[:2], np.uint8)
            sub = im[b - y0:d - y0, a - x0:c - x0]
            m = (sub.max(axis=2) > th).astype(np.uint8) * 255
            mask[b - y0:d - y0, a - x0:c - x0] = m
            mask = cv2.dilate(mask, np.ones((5, 5), np.uint8), 2)
            im = cv2.inpaint(im, mask, 6, cv2.INPAINT_TELEA)
        elif kind == 'paintall':
            a, b, c, d = op[1:5]
            mask = np.zeros(im.shape[:2], np.uint8); mask[b - y0:d - y0, a - x0:c - x0] = 255
            im = cv2.inpaint(im, mask, 6, cv2.INPAINT_TELEA)
    if not alpha:
        cv2.imwrite(f'/tmp/cut/out/{name}.webp', im, [cv2.IMWRITE_WEBP_QUALITY, 88]); return
    f = im.astype(np.float32); m = f.max(axis=2)
    a = np.clip((m - bp) / (255 - bp), 0, 1) ** 1.35
    col = f * (255.0 / np.maximum(m, 1))[..., None]
    out = np.dstack([np.clip(col, 0, 255), a * 255]).astype(np.uint8)
    cv2.imwrite(f'/tmp/cut/out/{name}.webp', out, [cv2.IMWRITE_WEBP_QUALITY, 90])
J = [
 # màn bàn
 ('hd-ban', 'B', (0, 0, 852, 114), [], False),
 ('card-do', 'B', (74, 171, 310, 498), [('rect', 89, 186, 297, 217), ('rect', 88, 222, 298, 442), ('rect', 90, 447, 296, 485)]),
 ('card-xanh', 'B', (128, 894, 390, 1210), [('rect', 143, 909, 375, 940), ('rect', 142, 946, 376, 1146), ('rect', 144, 1148, 374, 1190)]),
 ('tim', 'B', (26, 258, 74, 302), [], True, 40),
 ('o-trong', 'B', (143, 1215, 212, 1283), []),
 ('vong-do', 'B', (640, 96, 846, 269), [('ell', 742, 197, 74, 74)]),
 ('nhan-do', 'B', (648, 270, 838, 314), [('paint', 680, 278, 805, 306, 120)]),
 ('skill-do', 'B', (652, 326, 836, 392), [('paint', 690, 336, 800, 382, 120)]),
 ('vong-xanh', 'B', (14, 1284, 218, 1452), [('ell', 117, 1380, 76, 76)]),
 ('nhan-xanh', 'B', (18, 1452, 214, 1494), [('paint', 60, 1460, 175, 1488, 120)]),
 ('mat', 'B', (40, 1498, 200, 1556), [('ell', 120, 1528, 22, 22)]),
 ('nhan-skill', 'B', (62, 1552, 182, 1592), [('paint', 85, 1558, 160, 1588, 120)]),
 ('canh', 'B', (410, 1336, 540, 1500), [('rect', 422, 1348, 528, 1460), ('paint', 425, 1462, 525, 1490, 110)]),
 ('chong-xanh', 'B', (24, 1604, 172, 1840), [('paint', 55, 1790, 145, 1830, 100)]),
 ('chong-do', 'B', (686, 1604, 828, 1840), [('paint', 715, 1790, 805, 1830, 100)]),
 ('nut-do', 'B', (118, 766, 738, 850), [('paint', 300, 778, 560, 838, 150)]),
 ('la-xanh', 'B', (43, 1613, 166, 1779), [('rect', 57, 1627, 152, 1765)]),
 ('la-do', 'B', (693, 1613, 813, 1778), [('rect', 707, 1627, 799, 1764)]),
 # màn trận
 ('hd-tran', 'T', (0, 0, 852, 78), [], True, 75),
 ('hp', 'T', (226, 106, 816, 145), [('rect', 240, 114, 806, 137)]),
 ('the-do', 'T', (330, 154, 786, 738), [('rect', 346, 170, 770, 722)]),
 ('the-xanh', 'T', (180, 1024, 578, 1556), [('rect', 196, 1040, 562, 1540)]),
 ('o-do', 'T', (42, 229, 313, 365), [('rect', 56, 243, 300, 352)]),
 ('o-xanh', 'T', (587, 1075, 839, 1203), [('rect', 600, 1088, 826, 1190)]),
 ('khung-kq', 'T', (48, 764, 806, 872), [('rect', 60, 778, 796, 863)]),
 ('bau', 'T', (5, 1116, 181, 1446), [('ell', 93, 1281, 70, 145)]),
 ('n-skill', 'T', (12, 1622, 168, 1811), [('ell', 90, 1700, 50, 30), ('paint', 35, 1748, 145, 1795, 110)]),
 ('n-attack', 'T', (202, 1622, 413, 1811), [('paint', 222, 1685, 395, 1750, 135)]),
 ('n-guard', 'T', (419, 1622, 628, 1811), [('paint', 437, 1685, 615, 1750, 135)]),
 ('n-dodge', 'T', (635, 1622, 843, 1811), [('paint', 650, 1685, 830, 1750, 135)]),
]
for j in J:
    name, src, box, ops = j[:4]; alpha = j[4] if len(j) > 4 else True; bp = j[5] if len(j) > 5 else 58
    job(name, src, box, ops, alpha, bp)
print('ok', len(J))
