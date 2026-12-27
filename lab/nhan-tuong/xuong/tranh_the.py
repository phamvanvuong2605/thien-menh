"""Bộ thế võ: mỗi thế là một bức tranh gốc trong assets/grove, tách thành thân và tay cầm kiếm, có khớp và độ mềm.
python tranh_the.py <tên> [đuôi tệp, ví dụ -cultivator]   xuất ../tranh/<tên>.webp + .json. Toạ độ theo ô tranh 280x364."""
import sys, json, numpy as np, cv2
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates
from tranh import ss, luoi, K, PAD
from tranh_chay import mat_na, dap, dgtron, mem_theo
OW, OH, W0 = 280, 364, 340        # ô tranh trong game rộng 280 (bộ benchmark 400), ô xuất rộng 340
# k: phóng cho đầu bằng tranh đứng. hong, co (gốc cổ), dau: trục thân. ct/cs: cổ chân trước/sau, mt/ms: mũi. nam: chỗ nắm chuôi, mui: mũi kiếm.
# vai: các điểm tay dính vào thân. tay: đường cắt tay và kiếm. va: phần thân khuất sau tay cần đắp. mem: dải tóc, tà, tay áo buông.
THE = {
 'thu': dict(o=('teal-benchmark', 0), dich=60, kia=(204, 188), k=1.14, hong=(181, 186), co=(192, 98), dau=(194, 72), ct=(275, 318), mt=(308, 346), cs=(106, 325), ms=(95, 352), nam=(155, 167), mui=(294, 120), vai=[(138, 112), (146, 134)],
   tay=[(133, 99), (142, 108), (147, 120), (150, 132), (147, 146), (146, 153), (158, 157), (165, 156), (170, 153), (175, 157), (240, 137), (293, 117), (296, 121), (240, 147), (177, 165), (175, 172), (169, 171), (160, 176), (150, 176), (142, 179), (136, 187), (122, 197), (112, 207), (102, 215), (91, 201), (87, 180), (91, 162), (85, 152), (85, 146), (95, 133), (112, 117), (126, 104)],
   va=[(132, 98), (152, 112), (162, 148), (180, 154), (180, 174), (160, 183), (134, 198), (120, 198), (138, 170), (140, 140), (134, 118)],
   mem=[('dai', (158, 54), (120, 56)), ('dai', (160, 60), (122, 86)), ('toc', (172, 72), (130, 104)), ('ta', (130, 205), (76, 290)), ('ta', (140, 230), (82, 262)), ('ta', (183, 205), (186, 262)), ('ta', (160, 240), (142, 328)), ('ta', (235, 235), (288, 280)), ('tay', (110, 165), (102, 212)), ('tay', (235, 165), (240, 208))]),
 'giau': dict(o=('teal-benchmark', 4), dich=60, kia=(202, 173), k=1.14, hong=(188, 190), co=(196, 101), dau=(200, 75), ct=(283, 318), mt=(316, 346), cs=(105, 322), ms=(92, 352), nam=(142, 168), mui=(270, 94), vai=[(146, 118), (158, 136)],
   tay=[(142, 105), (152, 107), (160, 117), (165, 131), (162, 142), (151, 148), (147, 153), (154, 156), (160, 154), (268, 93), (273, 93), (262, 104), (163, 163), (160, 168), (154, 169), (152, 173), (140, 178), (130, 181), (125, 178), (118, 179), (100, 184), (92, 186), (84, 179), (85, 165), (91, 150), (92, 138), (104, 129), (122, 119), (134, 111)],
   va=[(142, 106), (162, 118), (166, 140), (166, 160), (158, 170), (150, 177), (142, 180), (144, 150), (142, 125)],
   mem=[('dai', (166, 56), (140, 50)), ('dai', (166, 62), (118, 73)), ('toc', (178, 76), (130, 104)), ('toc', (175, 85), (138, 82)), ('ta', (150, 205), (102, 235)), ('ta', (150, 230), (76, 290)), ('ta', (208, 208), (212, 264)), ('ta', (170, 240), (165, 330)), ('ta', (250, 230), (302, 275)), ('tay', (110, 145), (90, 182)), ('tay', (240, 155), (244, 203))]),
 'dam': dict(o=('teal-benchmark', 2), dich=60, kia=(112, 180), k=1.14, hong=(196, 194), co=(207, 102), dau=(212, 78), ct=(288, 318), mt=(320, 344), cs=(100, 322), ms=(88, 352), nam=(280, 131), mui=(392, 124), vai=[(194, 112), (188, 134)],
   tay=[(206, 101), (218, 106), (230, 111), (246, 114), (262, 117), (272, 121), (285, 122), (290, 124), (296, 123), (300, 128), (380, 120), (394, 124), (380, 129), (300, 137), (297, 142), (290, 139), (280, 143), (268, 140), (262, 141), (256, 150), (246, 163), (230, 173), (215, 178), (203, 178), (195, 168), (193, 152), (191, 145), (184, 141), (178, 132), (178, 120), (186, 108), (196, 102)],
   va=[(182, 104), (200, 98), (214, 104), (222, 114), (222, 150), (224, 176), (196, 180), (182, 146), (172, 134), (172, 116)],
   mem=[('dai', (180, 56), (152, 54)), ('dai', (182, 62), (122, 68)), ('toc', (186, 75), (122, 102)), ('toc', (182, 88), (130, 124)), ('ta', (150, 205), (82, 240)), ('ta', (150, 215), (70, 285)), ('ta', (212, 208), (210, 270)), ('ta', (180, 235), (165, 322)), ('ta', (255, 225), (302, 275)), ('tay', (215, 140), (206, 176)), ('tay', (150, 150), (148, 187))]),
 'ha': dict(o=('teal-benchmark', 3), dich=60, kia=(245, 210), k=1.14, hong=(190, 188), co=(194, 100), dau=(195, 74), ct=(275, 326), mt=(302, 346), cs=(112, 326), ms=(104, 353), nam=(175, 211), mui=(288, 313), vai=[(152, 116), (164, 134)],
   tay=[(142, 109), (152, 111), (162, 119), (170, 133), (173, 150), (175, 168), (178, 180), (179, 198), (185, 205), (188, 213), (192, 216), (191, 222), (200, 230), (286, 306), (290, 314), (280, 310), (188, 230), (180, 230), (177, 226), (172, 223), (165, 215), (159, 204), (152, 205), (140, 211), (132, 221), (124, 226), (117, 215), (121, 206), (130, 196), (124, 190), (117, 182), (126, 171), (132, 158), (136, 145), (138, 128)],
   va=[(140, 106), (156, 108), (174, 125), (184, 160), (188, 200), (200, 232), (178, 238), (160, 226), (138, 220), (145, 190), (150, 160), (146, 130)],
   mem=[('dai', (160, 54), (124, 58)), ('dai', (160, 60), (124, 70)), ('toc', (172, 75), (130, 96)), ('toc', (170, 85), (130, 132)), ('ta', (140, 225), (88, 300)), ('ta', (135, 230), (98, 262)), ('ta', (198, 200), (200, 268)), ('ta', (165, 240), (158, 328)), ('ta', (240, 230), (278, 290)), ('tay', (140, 175), (122, 222)), ('tay', (228, 165), (240, 195))]),
 'lieu': dict(o=('teal-benchmark', 6), dich=60, kia=(272, 168), k=1.14, hong=(190, 192), co=(184, 92), dau=(187, 66), ct=(288, 318), mt=(320, 344), cs=(98, 322), ms=(85, 352), nam=(270, 70), mui=(360, 29), vai=[(182, 100), (176, 124)],
   tay=[(190, 88), (202, 84), (214, 78), (228, 71), (240, 69), (252, 69), (262, 65), (272, 60), (278, 59), (283, 59), (288, 59), (358, 26), (362, 29), (340, 46), (290, 67), (287, 72), (282, 71), (275, 78), (262, 82), (254, 87), (250, 95), (244, 106), (236, 122), (230, 133), (215, 141), (200, 149), (186, 158), (176, 158), (176, 152), (188, 142), (194, 135), (182, 134), (172, 134), (165, 126), (164, 112), (170, 97), (180, 90)],
   va=[(172, 92), (188, 84), (204, 86), (212, 100), (214, 140), (212, 162), (174, 162), (168, 138), (158, 126), (158, 104)],
   mem=[('dai', (158, 50), (124, 50)), ('dai', (160, 55), (106, 77)), ('toc', (170, 70), (120, 95)), ('toc', (168, 82), (112, 122)), ('toc', (165, 95), (126, 146)), ('ta', (150, 205), (96, 235)), ('ta', (150, 215), (65, 290)), ('ta', (206, 205), (208, 263)), ('ta', (180, 235), (165, 322)), ('ta', (255, 225), (302, 275)), ('tay', (210, 115), (180, 156)), ('tay', (240, 150), (236, 195))]),
 'dan': dict(o=('teal-combo', 2), kia=(207, 124), k=1.22, hong=(168, 212), co=(146, 150), dau=(158, 128), ct=(240, 310), mt=(268, 335), cs=(70, 318), ms=(62, 342), nam=(204, 112), mui=(180, 22), vai=[(132, 160)],
   tay=[(180, 19), (187, 30), (200, 92), (207, 98), (203, 102), (211, 118), (222, 128), (232, 140), (239, 160), (239, 180), (228, 200), (220, 209), (212, 204), (206, 192), (198, 191), (193, 200), (188, 211), (178, 206), (165, 198), (150, 192), (135, 192), (125, 185), (122, 170), (124, 155), (132, 148), (152, 150), (168, 141), (180, 132), (190, 117), (190, 105), (187, 100), (193, 96), (191, 88), (178, 25)],
   va=[(122, 160), (134, 150), (158, 151), (174, 162), (184, 182), (188, 214), (135, 206), (125, 180)],
   mem=[('dai', (140, 104), (118, 98)), ('dai', (138, 112), (100, 125)), ('toc', (138, 135), (102, 160)), ('ta', (135, 225), (50, 260)), ('ta', (140, 230), (50, 305)), ('ta', (169, 235), (168, 288)), ('ta', (175, 245), (140, 330)), ('ta', (230, 240), (245, 285)), ('tay', (175, 155), (186, 208)), ('tay', (225, 150), (220, 206))]),
 'tram': dict(o=('teal-combo', 3), kia=(176, 256), k=1.16, hong=(128, 250), co=(145, 188), dau=(152, 168), ct=(205, 325), mt=(226, 350), cs=(35, 328), ms=(20, 355), nam=(185, 262), mui=(272, 340), vai=[(112, 204)],
   tay=[(100, 197), (118, 193), (130, 198), (142, 210), (155, 221), (172, 218), (183, 226), (185, 240), (193, 250), (201, 261), (202, 269), (272, 337), (273, 343), (264, 339), (196, 279), (190, 279), (178, 274), (170, 264), (168, 258), (158, 250), (150, 248), (138, 256), (124, 264), (112, 266), (108, 256), (110, 235), (108, 215), (98, 205)],
   va=[(98, 200), (155, 205), (165, 245), (200, 258), (212, 285), (160, 280), (105, 264), (104, 230)],
   mem=[('toc', (135, 165), (74, 172)), ('toc', (125, 172), (78, 192)), ('dai', (128, 142), (108, 138)), ('ta', (100, 240), (20, 270)), ('ta', (100, 255), (12, 305)), ('ta', (130, 262), (122, 305)), ('ta', (125, 270), (90, 345)), ('ta', (190, 275), (200, 300)), ('tay', (130, 225), (114, 264))]),
 'tra': dict(o=('teal', 3), kia=(248, 88), k=1.24, hong=(125, 150), co=(120, 82), dau=(122, 55), ct=(155, 310), mt=(185, 333), cs=(50, 325), ms=(45, 350), nam=(38, 190), mui=(146, 290), vai=[(76, 104)],
   tay=[(72, 90), (82, 95), (88, 108), (88, 125), (82, 140), (80, 152), (72, 158), (66, 168), (58, 178), (52, 184), (56, 188), (146, 285), (149, 293), (140, 289), (48, 201), (42, 208), (36, 203), (28, 193), (24, 184), (16, 176), (20, 170), (28, 174), (32, 160), (34, 145), (40, 135), (36, 127), (46, 116), (56, 104), (62, 96)],
   va=[(75, 95), (105, 100), (105, 150), (155, 300), (20, 300), (30, 230), (62, 180), (82, 150)],
   mem=[('dai', (92, 32), (68, 39)), ('dai', (92, 40), (74, 72)), ('toc', (100, 70), (58, 110)), ('ta', (90, 180), (25, 290)), ('ta', (126, 175), (125, 240)), ('ta', (125, 200), (110, 312)), ('ta', (165, 190), (185, 255)), ('tay', (185, 110), (196, 178)), ('tay', (68, 135), (54, 180))]),
 'luot': dict(o=('teal-defense', 0), kia=(76, 188), k=1.2, hong=(158, 256), co=(180, 206), dau=(192, 182), ct=(172, 305), mt=(186, 326), cs=(40, 325), ms=(18, 352), nam=(198, 258), mui=(296, 292), vai=[(162, 222)], noi=1,
   tay=[(168, 214), (176, 222), (180, 232), (182, 242), (190, 248), (202, 250), (208, 256), (274, 278), (300, 288), (302, 298), (272, 292), (210, 271), (204, 273), (198, 267), (190, 265), (180, 267), (168, 263), (160, 259), (140, 269), (122, 274), (107, 262), (116, 255), (130, 249), (140, 243), (142, 232), (150, 222)],
   va=[(150, 215), (180, 222), (178, 248), (212, 262), (222, 285), (160, 280), (120, 272), (112, 255), (140, 240)],
   mem=[('toc', (165, 180), (100, 172)), ('toc', (165, 160), (124, 155)), ('ta', (120, 235), (28, 240)), ('ta', (120, 250), (20, 270)), ('ta', (125, 262), (16, 305)), ('ta', (130, 280), (80, 340)), ('ta', (160, 280), (150, 320)), ('tay', (150, 250), (112, 262))]),
 'do': dict(o=('teal-defense', 1), kia=(184, 142), k=1.24, hong=(143, 208), co=(143, 150), dau=(147, 122), ct=(225, 305), mt=(258, 335), cs=(70, 320), ms=(55, 350), nam=(135, 193), mui=(266, 163), vai=[(104, 164)],
   tay=[(100, 156), (110, 160), (116, 170), (116, 182), (122, 187), (138, 186), (150, 187), (152, 189), (262, 160), (268, 163), (262, 168), (156, 195), (150, 201), (138, 205), (122, 206), (112, 204), (105, 207), (92, 219), (80, 227), (72, 214), (68, 200), (65, 186), (72, 176), (82, 166), (92, 158)],
   va=[(105, 160), (165, 165), (178, 200), (168, 214), (108, 214), (112, 190), (105, 175)],
   mem=[('toc', (130, 125), (94, 120)), ('toc', (128, 140), (94, 150)), ('ta', (120, 225), (45, 310)), ('ta', (115, 220), (65, 260)), ('ta', (149, 225), (149, 275)), ('ta', (145, 240), (110, 330)), ('ta', (210, 250), (240, 285)), ('tay', (90, 190), (80, 224)), ('tay', (200, 180), (202, 222))]),
 'dau': dict(o=('teal-defense', 2), kia=(113, 126), k=1.14, hong=(122, 162), co=(98, 100), dau=(80, 72), ct=(222, 290), mt=(260, 318), cs=(85, 320), ms=(92, 350), nam=(88, 205), mui=(184, 310), vai=[(74, 122)],
   tay=[(62, 114), (76, 114), (88, 122), (95, 135), (97, 150), (97, 170), (96, 182), (98, 200), (103, 212), (106, 218), (184, 305), (187, 315), (178, 309), (102, 227), (96, 225), (90, 222), (84, 217), (76, 208), (66, 208), (50, 214), (36, 221), (20, 216), (18, 210), (30, 190), (40, 170), (46, 150), (50, 132), (56, 118)],
   va=[(62, 116), (105, 110), (108, 160), (110, 200), (190, 285), (180, 310), (95, 235), (75, 222), (86, 190), (80, 150)],
   mem=[('toc', (60, 85), (14, 104)), ('toc', (58, 95), (20, 150)), ('ta', (95, 215), (14, 250)), ('ta', (100, 225), (18, 305)), ('ta', (130, 175), (152, 204)), ('ta', (125, 200), (110, 318)), ('ta', (185, 185), (262, 215)), ('ta', (190, 200), (240, 262)), ('tay', (68, 165), (24, 215)), ('tay', (155, 125), (186, 168))]),
}
for q in THE.values():   # bộ benchmark ghi toạ độ theo ô 400, dời về ô xuất
    if d := q.get('dich'):
        for k in ('hong', 'co', 'dau', 'ct', 'mt', 'cs', 'ms', 'nam', 'mui', 'kia'): q[k] = (q[k][0] - d, q[k][1])
        for k in ('vai', 'tay', 'va'): q[k] = [(x - d, y) for x, y in q[k]]
        q['mem'] = [(n, (a[0] - d, a[1]), (b[0] - d, b[1])) for n, a, b in q['mem']]


def tra_mau(ao, goc, q):
    """Phép nhuộm áp lên cả hình nên tóc, mặt, tay, kiếm, giày cũng xanh. Trả các phần đó về màu tranh gốc, chỉ giữ màu nhuộm ở vải."""
    h, W = goc.shape[:2]; hsv = cv2.cvtColor(goc[..., :3], cv2.COLOR_RGB2HSV).astype(float); H, Sa, V = hsv[..., 0] * 2, hsv[..., 1] / 255, hsv[..., 2] / 255; yy, xx = np.mgrid[:h, :W]; X = np.stack([xx, yy], -1).astype(float)
    P = {k: np.array(q[k], float) for k in ('co', 'dau', 'nam', 'mui', 'ct', 'cs', 'mt', 'ms')}
    def gan(a, b): d = b - a; t = np.clip(((X - a) @ d) / (d @ d), 0, 1); return np.hypot(*np.moveaxis(X - (a + t[..., None] * d), -1, 0))
    nau = ((H < 48) | (H > 330)) & (Sa > .16) | (V < .20); da = (H > 6) & (H < 34) & (Sa > .30) & (V > .42)
    # khoanh đúng từng phần: kiếm và chuôi, hai bàn tay, đầu, tóc, dây buộc, giày
    tam = lambda p, r: np.hypot(*np.moveaxis(X - np.array(p, float), -1, 0)) < r; hk = (P['mui'] - P['nam']) / np.hypot(*(P['mui'] - P['nam'])); 
    m = (gan(P['nam'] + hk * 26, P['mui']) < 8) | (gan(P['nam'] - hk * 26, P['nam'] + hk * 26) < 8) | da & (tam(P['nam'], 26) | tam(q['kia'], 30) | tam(P['dau'], 34)) | (gan(P['dau'] + [-4, -6], P['dau'] + [-15, -30]) < 23) & (yy < P['co'][1] - 4)
    for n, a_, b_ in q['mem']:
        if n in ('toc', 'dai'): m |= (gan(np.array(a_, float), np.array(b_, float)) < (17 if n == 'toc' else 6)) & (nau & (V < .5) | (n == 'dai'))
    for c, n in (('ct', 'mt'), ('cs', 'ms')): m |= (gan(P[c] + [0, 4], P[n]) < 32) & (yy > P[c][1] + 2) | (gan(P[c] - [0, 32], P[c]) < 20) & nau & (V < .44) & (Sa > .22)
    w = cv2.GaussianBlur(cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8)).astype(np.float32), (0, 0), .8)[..., None]
    o = ao.copy(); o[..., :3] = np.clip(ao[..., :3] * (1 - w) + goc[..., :3] * w, 0, 255).astype(np.uint8); return o


def o_tranh(ten, i, d):
    A = Image.open(f'../../../assets/grove/{ten}.webp').convert('RGBA'); w = 400 if d else OW; o = Image.new('RGBA', (W0, OH)); o.paste(A.crop((i * w + d, 0, i * w + w, OH)), (0, 0)); return o, A


_nhuom = None
def nhuom(g):
    """Bộ benchmark không có bản áo tu hành, các bộ còn lại nhuộm loang mỗi thế một khác. Học phép nhuộm từ các cặp tranh có đủ hai bản trong game rồi áp chung cho mọi thế."""
    global _nhuom
    if _nhuom is None:   # bảng tra 32 bậc mỗi màu: màu gốc -> màu nhuộm trung bình, ô trống lấy từ ô lân cận
        T, N = np.zeros((32, 32, 32, 3)), np.zeros((32, 32, 32))
        for t in ('teal', 'teal-combo', 'teal-follow'):
            a, b = [np.array(Image.open(f'../../../assets/grove/{t}{e}.webp').convert('RGBA')) for e in ('', '-cultivator')]; k = (a[..., 3] > 250) & (b[..., 3] > 250); u, v = a[k][:, :3], b[k][:, :3].astype(float) - a[k][:, :3]
            i = tuple((u // 8).T); np.add.at(T, i, v); np.add.at(N, i, 1)
        S_, W_ = T * 1., N * 1.
        for sg in (.7, 1.5, 3, 6): S_ += np.stack([gaussian_filter(T[..., c], sg) for c in range(3)], -1) * .02; W_ += gaussian_filter(N, sg) * .02
        _nhuom = S_ / np.maximum(W_, 1e-9)[..., None]
    d = np.stack([map_coordinates(_nhuom[..., c], (np.moveaxis(g[..., :3].astype(float), -1, 0) - 3.5) / 8, order=1, mode='nearest') for c in range(3)], -1)
    # vải lót kem và chỉ vàng giữ màu ấm như tranh đứng áo tu hành, chỉ vải ngoài ngả xanh lam
    hv = cv2.cvtColor(g[..., :3], cv2.COLOR_RGB2HSV).astype(np.float32); am = ss(64, 44, hv[..., 0] * 2) * ss(.36, .56, hv[..., 2] / 255); am = .82 * cv2.GaussianBlur(am.astype(np.float32), (0, 0), 1.1)[..., None]
    o = g.copy(); o[..., :3] = np.clip(g[..., :3] + d * (1 - am), 0, 255).astype(np.uint8); return o


_sac = {}
def hop_sac(o, f, duoi, q):
    """Tranh đánh nhạt hơn tranh đứng, đổi thế là áo đổi màu. Kéo sắc trung bình và độ tương phản của cả bộ tranh về tranh đứng, chung một phép cho mọi thế cùng bộ."""
    k = lambda a: cv2.cvtColor(a[..., :3], cv2.COLOR_RGB2LAB)[a[..., 3] > 240].astype(float)
    if f not in _sac:
        D = k(np.array(Image.open(f"../tranh/thanh{'-tu' if duoi else ''}.webp").convert('RGBA'))); N = np.concatenate([k(ao_mau(*q['o'], duoi, q.get('dich', 0), q)[0]) for q in THE.values() if q['o'][0] == f]); _sac[f] = (N.mean(0), N.std(0), D.mean(0), D.std(0)); print(f, *[v.round(1) for v in _sac[f]])
    m0, s0, m1, s1 = _sac[f]; L = cv2.cvtColor(o[..., :3], cv2.COLOR_RGB2LAB).astype(float); kv = np.array([.62, .25, .25]); M = (L - m0) * (1 + .7 * (np.clip(s1 / s0, .9, 1.35) - 1)) + m0 + kv * (m1 - m0); r = o.copy(); r[..., :3] = cv2.cvtColor(np.clip(M, 0, 255).astype(np.uint8), cv2.COLOR_LAB2RGB)
    a, b = np.array(q['nam'], float), np.array(q['mui'], float); h = (b - a) / np.hypot(*(b - a)); yy, xx = np.mgrid[:o.shape[0], :o.shape[1]]; X = np.stack([xx, yy], -1) - (a + h * 20); t = np.clip(X @ h, 0, np.hypot(*(b - a)) - 20); w = ss(7, 4.5, np.hypot(*np.moveaxis(X - t[..., None] * h, -1, 0)))[..., None]   # lưỡi kiếm giữ độ sáng gốc
    r[..., :3] = np.clip(r[..., :3] * (1 - w) + o[..., :3] * w, 0, 255).astype(np.uint8); return r


def ao_mau(f, i, duoi, d, q):
    g, G = o_tranh(f, i, d); sua = f == 'teal-defense' and i == 0
    if sua: g.alpha_composite(G.crop((OW + 6, 270, OW + 28, 292)), (270, 276))   # mũi kiếm bị cắt sang ô bên cạnh trong tranh gốc
    g = np.array(g); return (tra_mau(nhuom(g), g, q) if duoi else g), g


def doc(f, i, duoi, q):
    W = W0; o = hop_sac(ao_mau(f, i, duoi, q.get('dich', 0), q)[0], f, duoi, q)
    im = np.array(o); n, nh, tk, _ = cv2.connectedComponentsWithStats((im[..., 3] > 24).astype(np.uint8)); lon = 1 + int(np.argmax(tk[1:, 4]))
    im[..., 3][(nh != lon) & (nh > 0)] = 0; im[..., :3] = cv2.inpaint(im[..., :3], (im[..., 3] < 60).astype(np.uint8) * 255, 3, cv2.INPAINT_TELEA)
    a = np.zeros(((OH + 2 * PAD) * K, (W + 2 * PAD) * K, 4), np.uint8); a[PAD * K:-PAD * K, PAD * K:-PAD * K] = np.array(Image.fromarray(im).resize((W * K, OH * K), Image.LANCZOS)); r = a[..., :3].astype(float); a[..., :3] = np.clip(r + .5 * (r - cv2.GaussianBlur(r, (0, 0), 1.6)), 0, 255); return a


def lam(ten, duoi=''):
    J = dict(ten=ten, kieu='the', canh=[], the=[]); O = []
    for t, q in THE.items():
        im = doc(*q['o'], duoi, q); sh = im.shape[:2]; goc = im.copy(); L = []; P = {k: np.array(q[k], float) for k in ('hong', 'co', 'dau', 'ct', 'mt', 'cs', 'ms', 'nam', 'mui')}; g, m = mat_na(q['tay'], sh, .9)
        luoi_k = np.zeros(sh, np.uint8); hk = (P['mui'] - P['nam']) / np.hypot(*(P['mui'] - P['nam'])); ngk = np.array([-hk[1], hk[0]]); a_, b_ = P['nam'] + hk * 22, P['mui'] + hk * 3
        cv2.fillPoly(luoi_k, [np.round((np.array([a_ + ngk * 4.6, b_ - hk * 14 + ngk * 3.2, b_, b_ - hk * 14 - ngk * 3.2, a_ - ngk * 4.6]) + PAD) * K).astype(np.int32)], 255); 
        if 1:   # dọc lưỡi kiếm chỉ lấy đúng lưỡi, không kéo theo vải phía sau
            yy, xx = np.mgrid[:sh[0], :sh[1]]; vx, vy = xx / K - PAD - P['nam'][0], yy / K - PAD - P['nam'][1]; m[(vx * hk[0] + vy * hk[1] > 24) & (np.abs(vx * ngk[0] + vy * ngk[1]) < 15)] = 0
        m = np.maximum(m, luoi_k); g = cv2.GaussianBlur(m, (0, 0), .9) / 255.
        lab = cv2.cvtColor(goc[..., :3], cv2.COLOR_RGB2LAB).astype(int); da = (lab[..., 1] > 141) & (lab[..., 0] > 90); da = cv2.dilate(da.astype(np.uint8), np.ones((9, 9), np.uint8)); ng = ((goc[..., 3] > 240) & (m == 0) & (da == 0)).astype(np.uint8) * 255
        yc = int((max(P['co'][1], P['dau'][1]) + 6 + PAD) * K); ng[:yc] = 0; th = im.copy(); th[..., 3] = (th[..., 3] * (1 - cv2.GaussianBlur(np.maximum(cv2.dilate(m, np.ones((3, 3), np.uint8)), cv2.dilate(luoi_k, np.ones((7, 7), np.uint8))), (0, 0), .7) / 255.)).astype(np.uint8)
        doc_k = cv2.dilate(luoi_k, np.ones((27, 27), np.uint8)) > 0; th[..., 3] = np.where(doc_k, np.minimum(th[..., 3], cv2.morphologyEx(th[..., 3], cv2.MORPH_OPEN, np.ones((9, 9), np.uint8))), th[..., 3])   # viền mảnh còn sót dọc lưỡi kiếm
        kin = cv2.morphologyEx((th[..., 3] > 120).astype(np.uint8) * 255, cv2.MORPH_CLOSE, np.ones((25, 25), np.uint8)); va = np.maximum(mat_na(q['va'], sh)[1], np.where(cv2.dilate(luoi_k, np.ones((9, 9), np.uint8)) > 0, kin, 0)); th = dap(th, np.where((th[..., 3] < 200) & (cv2.dilate(m, np.ones((9, 9), np.uint8)) > 0), va, 0).astype(np.uint8), ng, .86, goc)
        # chỗ lưỡi kiếm che vải: phản chiếu vải ở hai bên lưỡi vào rồi hoà hai phía, giữ được nếp và hoa văn
        yy, xx = np.mgrid[:sh[0], :sh[1]].astype(np.float32); s_ = (xx / K - PAD - P['nam'][0]) * ngk[0] + (yy / K - PAD - P['nam'][1]) * ngk[1]; w_ = 8.; vung = (cv2.dilate(luoi_k, np.ones((13, 13), np.uint8)) > 0) & (kin > 0) & (np.abs(s_) < w_)
        cu = ((goc[..., 3] > 235) & (cv2.dilate(m, np.ones((5, 5), np.uint8)) == 0)).astype(np.float32); sg = goc[..., :3].astype(np.float32) * cu[..., None]
        lay = lambda e: [cv2.remap(q_, xx + ((e * 2 * w_ - 2 * s_) * ngk[0] * K).astype(np.float32), yy + ((e * 2 * w_ - 2 * s_) * ngk[1] * K).astype(np.float32), cv2.INTER_LINEAR) for q_ in (sg, cu)]
        (a1, c1), (a2, c2) = lay(1), lay(-1); t_ = ss(-.8, .8, s_ / w_); g1, g2 = t_, 1 - t_; to = a1 * g1[..., None] + a2 * g2[..., None]; ca = c1 * g1 + c2 * g2; du = np.where((c1 > .9) | (c2 > .9), ca, 0); bl = cv2.GaussianBlur((vung & (du > .02)).astype(np.float32), (0, 0), 1.)[..., None]
        th[..., :3] = np.clip(th[..., :3] * (1 - bl) + to / np.maximum(du, .02)[..., None] * bl, 0, 255).astype(np.uint8)
        n, nh, tk, _ = cv2.connectedComponentsWithStats((th[..., 3] > 24).astype(np.uint8))
        for i in range(1, n):
            if tk[i, 4] < 700: th[..., 3][nh == i] = 0
        tr = P['co'] - P['hong']; LL = tr @ tr; th_mem = [x for x in q['mem'] if x[0] != 'tay']; ty_mem = [x for x in q['mem'] if x[0] == 'tay']
        V, F = luoi(th[..., 3], 6); u = ((V - P['hong']) @ tr) / LL; tor = ss(-.12, .42, u); dau = ss(.96, 1.16, u) * np.exp(-(np.maximum(0, np.hypot(*(V - P['dau']).T) - 34) / 40) ** 2)
        f1 = ss(62, 12, dgtron(V, P['ct'] + (P['hong'] - P['ct']) * .16, P['mt'])[0]); f2 = ss(62, 12, dgtron(V, P['cs'] + (P['hong'] - P['cs']) * .16, P['ms'])[0]); tg = f1 + f2; q1 = np.maximum(1, tg); f1, f2 = f1 / q1, f2 / q1; con = 1 - f1 - f2
        W = np.stack([con * (1 - tor), con * tor * (1 - dau), con * tor * dau, f1, f2], 1); W /= W.sum(1, keepdims=True)
        mem = np.maximum(mem_theo(V, th_mem), mem_theo(V, [x for x in ty_mem if m[int((x[2][1] + PAD) * K) - 6, int((x[2][0] + PAD) * K)] == 0])) * (1 - .85 * np.maximum(f1, f2)); L.append(dict(ten='than', V=np.round(V, 1).ravel().tolist(), F=F.ravel().tolist(), W=np.round(W, 3).ravel().tolist(), nb=5, mem=np.round(mem, 3).tolist(), o=len(O))); O.append(th)
        ta = im.copy(); ta[..., 3] = (ta[..., 3] * g).astype(np.uint8); V, F = luoi(ta[..., 3], 6); vs = np.array(q['vai'], float); d = np.min([np.hypot(*(V - v).T) for v in vs], 0); w0 = ss(46, 12, d)
        hd = (P['mui'] - P['nam']) / np.hypot(*(P['mui'] - P['nam'])); dk, tk_, _ = dgtron(V, P['nam'] - hd * 26, P['mui']); doc_ = (V - P['nam']) @ hd; w2 = np.where((doc_ > 26) & (dk < 15), 1, np.maximum(ss(15, 8, dk), ss(24, 13, np.hypot(*(V - P['nam']).T))) * (1 - w0)); w0 = np.minimum(w0, 1 - w2); w1 = 1 - w0 - w2
        mem = mem_theo(V, ty_mem) * (1 - w2) * (1 - .6 * w0); L.append(dict(ten='tay', V=np.round(V, 1).ravel().tolist(), F=F.ravel().tolist(), W=np.round(np.stack([w0, w1, w2], 1), 3).ravel().tolist(), nb=3, mem=np.round(mem, 3).tolist(), o=len(O))); O.append(ta)
        J['the'].append(t); J['canh'].append(dict(ten=t, k=q['k'], noi=q.get('noi', 0), khop={**{k: q[k] for k in P}, 'vai': tuple(vs.mean(0).round(1))}, lop=L))
    cw, ch, cot = O[0].shape[1], O[0].shape[0], 5; hang = -(-len(O) // cot); A = np.zeros((ch * hang, cw * cot, 4), np.uint8)
    for i, o in enumerate(O): A[i // cot * ch:i // cot * ch + ch, i % cot * cw:i % cot * cw + cw] = o
    J.update(o=[cw, ch], cot=cot, anh=[A.shape[1], A.shape[0]], pad=PAD, k=K); Image.fromarray(A).save(f'../tranh/{ten}.webp', quality=88, method=5, exact=True); json.dump(J, open(f'../tranh/{ten}.json', 'w'), separators=(',', ':')); print(ten, A.shape); return A


if __name__ == '__main__':
    A = lam(sys.argv[1] if len(sys.argv) > 1 else 'thanh-the', sys.argv[2] if len(sys.argv) > 2 else '')
    if len(sys.argv) > 3: r = Image.new('RGB', (A.shape[1], A.shape[0]), (170, 120, 120)); i = Image.fromarray(A); r.paste(i, (0, 0), i); r.resize((A.shape[1] // 2, A.shape[0] // 2)).save(sys.argv[3])
