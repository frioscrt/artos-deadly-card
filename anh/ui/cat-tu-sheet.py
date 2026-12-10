# Cắt hình UI 0.7 từ hai tấm asset nền đen ChatGPT vẽ (Clair gửi 10/12/2026).
# Chạy: python3 -I anh/ui/cat-tu-sheet.py <thư mục chứa 4-sheet-the.png, 5-sheet-nut.png> <thư mục ra>
# Ảnh gốc: project files deadly-card/ui-moi-chatgpt/.
import cv2, numpy as np, sys, os
SRC, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)
IM = {'T': cv2.imread(os.path.join(SRC, '4-sheet-the.png')), 'N': cv2.imread(os.path.join(SRC, '5-sheet-nut.png')),
      'B': cv2.imread(os.path.join(SRC, '1-ban.png')), 'R': cv2.imread(os.path.join(SRC, '2-tran.png'))}

def inpaint(im, boxes, x0, y0, th=None):
    mask = np.zeros(im.shape[:2], np.uint8)
    for a, b, c, d in boxes:
        sub = im[b - y0:d - y0, a - x0:c - x0]
        if th is None: mask[b - y0:d - y0, a - x0:c - x0] = 255
        else: mask[b - y0:d - y0, a - x0:c - x0] = (sub.max(axis=2) > th).astype(np.uint8) * 255
    if th is not None: mask = cv2.dilate(mask, np.ones((3, 3), np.uint8), 2)
    return cv2.inpaint(im, mask, 5, cv2.INPAINT_TELEA)

def job(name, src, box, alpha=True, bp=22, gamma=1.15, fill=(), paint=(), th=None, blue=False, scale=1.0, trim=True):
    x0, y0, x1, y1 = box
    im = IM[src][y0:y1, x0:x1].copy()
    for a, b, c, d in fill:  # tô đen hẳn
        cv2.rectangle(im, (a - x0, b - y0), (c - x0 - 1, d - y0 - 1), (0, 0, 0), -1)
    if paint: im = inpaint(im, paint, x0, y0, th)
    if blue:  # đổi đỏ sang xanh băng: giữ độ sáng, lõi vẫn trắng
        f = im.astype(np.float32); v = f.max(axis=2, keepdims=True); w = f.min(axis=2, keepdims=True)
        im = np.clip(v * np.array([1.0, 0.62, 0.30]) + w * 0.9, 0, 255).astype(np.uint8)
    if scale != 1.0: im = cv2.resize(im, None, fx=scale, fy=scale, interpolation=cv2.INTER_AREA)
    if not alpha:
        cv2.imwrite(os.path.join(OUT, name + '.webp'), im, [cv2.IMWRITE_WEBP_QUALITY, 90]); return
    f = im.astype(np.float32); m = f.max(axis=2)
    a = np.clip((m - bp) / (255 - bp), 0, 1) ** gamma
    col = f * (255.0 / np.maximum(m, 1))[..., None]
    out = np.dstack([np.clip(col, 0, 255), a * 255]).astype(np.uint8)
    # cắt sát phần còn thấy
    ys, xs = np.where(out[..., 3] > 6)
    if trim and len(xs): out = out[max(0, ys.min() - 2):ys.max() + 3, max(0, xs.min() - 2):xs.max() + 3]
    cv2.imwrite(os.path.join(OUT, name + '.webp'), out, [cv2.IMWRITE_WEBP_QUALITY, 92])

# ---- tấm 4: khung card, mặt sau, tim, sao ----
job('k-xanh', 'T', (128, 8, 496, 468), paint=[(232, 50, 392, 82)], th=60)      # khung quái mình (bỏ 5 sao in sẵn)
job('k-do', 'T', (575, 8, 946, 468), paint=[(680, 50, 840, 82)], th=60)        # khung quái đối thủ
job('lung', 'T', (1049, 18, 1385, 441), alpha=False)                            # mặt sau lá bài
job('kn-xanh', 'T', (50, 512, 246, 778))                                        # khung nhỏ
job('kn-do', 'T', (290, 512, 485, 776))
job('kn-bac', 'T', (551, 518, 744, 771))
job('kl-xanh', 'T', (820, 470, 1136, 948))                                      # khung lớn (lá rút, tấm đọc)
job('kl-do', 'T', (1171, 470, 1487, 948))
job('tim', 'T', (62, 836, 188, 959), bp=30)
job('tim-off', 'T', (209, 842, 334, 957), bp=30)
job('sao', 'T', (363, 841, 469, 943), bp=30)
job('sao-nua', 'T', (498, 841, 605, 943), bp=30)
job('sao-rong', 'T', (622, 841, 729, 944), bp=30)

# ---- tấm 5: băng, thế, mắt, ô, HP, vòng, chồng bài, vạch pha ----
job('bang-do', 'N', (30, 10, 515, 150))
job('bang-do-sang', 'N', (511, 6, 993, 151))
job('the-bac', 'N', (1005, 34, 1257, 124))
job('the-xanh', 'N', (1260, 26, 1508, 133))
for i, nm in enumerate(['atk', 'atk-sang', 'atk-khoa', 'gua', 'gua-sang', 'gua-khoa', 'dod', 'dod-sang', 'dod-khoa']):
    xs = [30, 192, 352, 539, 698, 853, 1038, 1196, 1356][i]
    job('s-' + nm, 'N', (xs, 168, xs + 156, 400), bp=18)
job('mat', 'N', (108, 422, 356, 570))
job('mat-sang', 'N', (393, 421, 645, 571))
job('o', 'N', (795, 425, 942, 566))
job('o-bac', 'N', (1016, 423, 1165, 567))
job('o-xanh', 'N', (1236, 418, 1399, 572))
job('hp-khung', 'N', (56, 583, 777, 674), fill=[(110, 606, 726, 652)])
job('hp-do', 'N', (808, 593, 1476, 658), bp=30)
job('hp-xanh', 'N', (808, 593, 1476, 658), bp=30, blue=True)
job('vong-bac', 'N', (27, 684, 273, 950), paint=[(118, 893, 178, 939)], th=200)
job('vong-do', 'N', (270, 684, 515, 951))
job('chong', 'N', (535, 694, 742, 955))
job('la-up', 'N', (793, 693, 976, 954), fill=[(824, 896, 946, 932)])
job('pha-khung', 'N', (1001, 708, 1499, 831), paint=[(1078, 748, 1436, 797)])
job('pha-tat', 'N', (1082, 753, 1120, 792), bp=30)
job('pha-sang', 'N', (1076, 870, 1155, 920), bp=26)
job('bang-xanh-sang', 'N', (511, 6, 993, 151), blue=True)
# ---- đầu màn, lấy từ mockup (xoá nút menu vẽ sẵn) ----
job('dau-ban', 'B', (0, 0, 852, 124), alpha=False, paint=[(744, 18, 830, 92)])
job('dau-tran', 'R', (150, 8, 700, 108), bp=70, paint=[(150, 8, 300, 108)])

# ---- 13 thẻ function (tấm 6 đỏ, tấm 7 xanh) ----
def the_fn(name, src, box, w=240):
    x0, y0, x1, y1 = box
    im = IM[src][y0:y1, x0:x1].copy(); f = im.astype(np.float32); m = f.max(axis=2)
    ys, xs = np.where(m > 120)  # khung sáng: lấy hình chữ nhật trong khung làm phần đặc
    inner = np.zeros(m.shape, np.float32); inner[ys.min() + 3:ys.max() - 2, xs.min() + 3:xs.max() - 2] = 1
    a = np.maximum(np.clip((m - 22) / 233, 0, 1) ** 1.15, inner)
    out = np.dstack([im, a * 255]).astype(np.uint8)
    out = out[max(0, ys.min() - 6):ys.max() + 7, max(0, xs.min() - 6):xs.max() + 7]
    out = cv2.resize(out, (w, round(out.shape[0] * w / out.shape[1])), interpolation=cv2.INTER_AREA)
    cv2.imwrite(os.path.join(OUT, 'fn-' + name + '.webp'), out, [cv2.IMWRITE_WEBP_QUALITY, 90])
IM['F'] = cv2.imread(os.path.join(SRC, '6-the-do.png')); IM['G'] = cv2.imread(os.path.join(SRC, '7-the-xanh.png'))
for nm, b in [('teleport', (30, 40, 402, 602)), ('decoy', (414, 39, 786, 603)), ('counter', (797, 39, 1169, 603)),
              ('adrenaline', (30, 633, 402, 1198)), ('lastbreath', (414, 632, 786, 1198)), ('blackout', (797, 632, 1170, 1198))]:
    the_fn(nm, 'F', b)
for nm, b in [('guard', (18, 55, 344, 534)), ('protect', (349, 56, 674, 533)), ('quickstep', (681, 55, 1006, 534)), ('remedy', (1011, 54, 1337, 533)),
              ('steady', (142, 572, 479, 1053)), ('flare', (510, 573, 846, 1052)), ('smoke', (875, 567, 1214, 1057))]:
    the_fn(nm, 'G', b)
# băng lượt (tấm 9)
IM['L'] = cv2.imread(os.path.join(SRC, '9-bang-luot.png'))
for nm, b in [('bl-your', (60, 26, 1026, 362)), ('bl-enemy', (60, 364, 1026, 700)), ('bl-do', (60, 706, 1026, 1042)), ('bl-xanh', (60, 1042, 1026, 1378))]:
    job(nm, 'L', b, bp=16, gamma=1.05)
# 8 thẻ vũ khí (tấm 10)
IM['W'] = cv2.imread(os.path.join(SRC, '10-vu-khi.png'))
for nm, b in [('kiem', (32, 50, 338, 566)), ('xich', (347, 50, 652, 566)), ('o', (661, 51, 967, 567)), ('drone', (975, 49, 1281, 566)),
              ('quat', (32, 590, 338, 1107)), ('micro', (348, 590, 652, 1107)), ('kiemtre', (662, 591, 966, 1108)), ('daobep', (975, 590, 1281, 1107))]:
    the_fn(nm, 'W', b)
    os.replace(os.path.join(OUT, 'fn-' + nm + '.webp'), os.path.join(OUT, 'vkt-' + nm + '.webp'))
# hiệu ứng (tấm 11, 12): loé sau lá rút, chồng bài nghiêng, nổ sau chữ kết quả
IM['X'] = cv2.imread(os.path.join(SRC, '11-hieu-ung.png')); IM['Y'] = cv2.imread(os.path.join(SRC, '12-loe-do.png'))
job('loe-do', 'Y', (127, 0, 1407, 976), bp=10, gamma=1.0, trim=False)
job('loe-xanh', 'X', (803, 0, 1463, 574), bp=10, gamma=1.0, trim=False)
job('chong-nghieng', 'X', (120, 575, 640, 1000), bp=14, gamma=1.0)
job('no', 'X', (756, 560, 1496, 950), bp=10, gamma=1.0, trim=False)
# nền bàn trống (tấm 8)
nb = cv2.imread(os.path.join(SRC, '8-nen-ban.png')); cv2.imwrite(os.path.join(OUT, 'nen-ban.webp'), nb, [cv2.IMWRITE_WEBP_QUALITY, 84])
print('xong')
