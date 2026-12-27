"""Cắt lớp bốn tranh đứng của Thanh Y thành tranh biết cử động.
python ty_cat.py [thư mục tranh sạch]   xuất ../tranh/thanh-y.webp + .json
Bốn hướng là bốn bức vẽ riêng, không lật gương: tranh hướng trái được lật khi cắt để dùng chung phép tính, lúc vẽ lật trả lại đúng bức gốc.
Đơn vị: 460 = chiều cao người. p = tay, chân gần người xem; t = tay, chân xa."""
import sys, json, numpy as np, cv2
from PIL import Image
from tranh import ss, luoi, XUONG
from tranh_chay import dap, dgtron
PAD, K = 12, 2
CH = [
    dict(ten='se', nga=.30, yaw=50, le=dict(tay='p', dich=(309, 183), cui=.44, dau=.24, lui=9, ngan=.93, ben=1), goc=(264, 450), cat=dict(p=408, t=366),
         khop=dict(hong=(268, 196), lung=(268, 168), co=(256, 82), dau=(252, 68), vai_p=(212, 106), khuyu_p=(207, 180), cotay_p=(212, 232), tay_p=(219, 256), vai_t=(298, 106), khuyu_t=(312, 150), cotay_t=(316, 172), tay_t=(320, 186),
                   dui_p=(255, 206), goi_p=(240, 318), cochan_p=(231, 438), mui_p=(231, 466), dui_t=(282, 204), goi_t=(290, 312), cochan_t=(290, 412), mui_t=(322, 430)),
         tay=dict(p=dict(bien=.8, lui=.72, gap=.64)), ru=(170, 200, 186, 262),
         lop=dict(chan_t=[(277, 360), (283, 359), (296, 361), (307, 359), (309, 364), (307, 375), (305, 395), (306, 407), (318, 417), (331, 424), (332, 435), (318, 439), (300, 437), (288, 432), (274, 431), (274, 418), (279, 402), (279, 380), (277, 366)],
                  chan_p=[(220, 393), (224, 390), (236, 385), (249, 383), (251, 390), (250, 397), (246, 402), (246, 415), (246, 440), (248, 474), (213, 474), (214, 440), (218, 410), (218, 397)],
                  tay_p=[(203, 98), (194, 110), (194, 122), (190, 133), (179, 147), (181, 152), (188, 166), (184, 176), (171, 190), (178, 199), (178, 206), (168, 218), (165, 225), (170, 234), (178, 239), (176, 250), (169, 256), (173, 266), (180, 262), (192, 250), (195, 240), (198, 230), (204, 225), (205, 236), (205, 250), (210, 261), (220, 267), (226, 267), (227, 263), (224, 259), (228, 258), (229, 250), (227, 242), (225, 236), (222, 227), (224, 214), (230, 208), (233, 202), (233, 196), (235, 190), (235, 180), (233, 168), (234, 150), (234, 128), (230, 110), (222, 98), (212, 94)]),
         bu=[dict(vung=[(212, 97), (236, 97), (237, 182), (232, 178), (226, 160), (219, 140), (211, 118)], nguon=[(234, 120), (262, 128), (262, 160), (240, 176), (234, 170)], toi=.74),
             dict(vung=[(232, 220), (228, 244), (221, 260), (214, 272), (236, 272), (246, 258), (246, 220)], nguon=[(228, 262), (250, 250), (262, 210), (250, 210), (238, 232), (250, 300), (225, 330), (205, 330), (222, 290)], toi=.86)],
         sau=[[(221, 380), (252, 380), (250, 394), (238, 398), (223, 400)]],
         cung=[[(324, 139), (339, 141), (339, 152), (331, 172), (332, 186), (325, 196), (322, 212), (317, 240), (316, 272), (306, 272), (305, 240), (308, 205), (306, 180), (312, 165), (322, 155)]],
         bo=[[(246, 386), (258, 386), (258, 412), (243, 412)]],
         kiem=dict(tay=(316, 188), y=198, vung=[(310, 192), (324, 193), (321.5, 203), (319, 215), (315.5, 238), (314.5, 250), (313, 262), (311.5, 272), (308.5, 262), (305.5, 250), (305.5, 236), (307, 215), (308.5, 202)], nguon=[(281, 214), (296, 214), (293, 252), (284, 252)], toi=.66),
         ta=(262, 205, 410, 1.0), dai=[((234, 32), (166, 86), 9, .95), ((229, 46), (186, 100), 9, .95), ((238, 52), (214, 94), 14, .5), ((246, 82), (245, 142), 10, .22), ((267, 178), (246, 302), 11, .75), ((240, 196), (236, 234), 12, .3), ((215, 268), (122, 352), 52, 1.0)]),
    dict(ten='ne', nga=.28, yaw=130, le=dict(tay='p', dich=(334, 168), cui=.28, dau=.17, lui=8, ngan=.9, ben=1), goc=(248, 452), cat=dict(p=404, t=398),
         khop=dict(hong=(246, 196), lung=(244, 165), co=(254, 74), dau=(256, 60), vai_p=(290, 100), khuyu_p=(303, 178), cotay_p=(317, 216), tay_p=(324, 236), vai_t=(212, 98), khuyu_t=(200, 165), cotay_t=(205, 205), tay_t=(207, 230),
                   dui_p=(264, 204), goi_p=(274, 312), cochan_p=(277, 436), mui_p=(314, 452), dui_t=(232, 202), goi_t=(212, 306), cochan_t=(200, 420), mui_t=(214, 436)),
         tay=dict(p=dict(bien=.8, lui=.58, gap=.52)), ru=(270, 300, 176, 236), rul=1,
         lop=dict(chan_t=[(192, 372), (199, 369), (208, 377), (213, 388), (217, 394), (213, 402), (214, 409), (223, 411), (226, 420), (219, 431), (211, 441), (204, 445), (188, 445), (186, 432), (189, 410), (189, 395), (185, 391), (192, 386)],
                  chan_p=[(272, 380), (290, 370), (298, 366), (300, 378), (299, 388), (295, 394), (294, 405), (292, 415), (291, 430), (297, 436), (318, 436), (325, 446), (319, 457), (300, 463), (285, 467), (260, 469), (258, 458), (261, 440), (262, 420), (262, 408), (257, 398), (270, 398), (272, 392)],
                  tay_p=[(288, 90), (297, 91), (305, 100), (308, 112), (314, 126), (322, 139), (315, 143), (320, 155), (326, 163), (325, 168), (329, 180), (322, 189), (324, 195), (329, 210), (335, 230), (333, 241), (325, 248), (312, 247), (312, 238), (319, 235), (315, 225), (309, 216), (304, 212), (302, 218), (296, 216), (290, 224), (283, 230), (276, 232), (271, 216), (270, 205), (265, 201), (269, 190), (270, 175), (269, 163), (260, 156), (264, 140), (268, 120), (274, 104), (281, 95)]),
         bu=[dict(vung=[(268, 95), (296, 92), (301, 110), (300, 130), (294, 150), (291, 166), (292, 193), (268, 193), (268, 180), (268, 163), (259, 156), (263, 130)], nguon=[(250, 96), (270, 88), (266, 130), (260, 152), (244, 150)], toi=.82),
             dict(vung=[(268, 187), (297, 194), (303, 215), (305, 236), (274, 236), (264, 202)], nguon=[(276, 248), (298, 240), (296, 300), (272, 330), (262, 300)], toi=.8)],
         chuoi=dict(a=(322.3, 122.5), doc=-.31, rong=9.6, mau=7.5, dai=80),
         sau=[[(260, 386), (296, 362), (298, 378), (288, 388), (264, 393)], [(192, 364), (211, 381), (210, 388), (193, 387)]], cung=[[(314, 110), (334, 110), (322, 152), (306, 202), (294, 202), (311, 150)]],
         ta=(246, 205, 410, 1.0), dai=[((246, 32), (170, 86), 9, .95), ((236, 42), (189, 95), 9, .95), ((244, 60), (238, 152), 26, .30), ((246, 184), (206, 296), 13, .75), ((250, 192), (260, 236), 13, .3), ((218, 240), (138, 350), 46, 1.0), ((200, 312), (156, 395), 30, .95), ((226, 166), (202, 218), 14, .6), ((305, 235), (318, 330), 16, .7)]),
    dict(ten='sw', nga=.27, yaw=50, le=dict(tay='t', dich=(238, 203), cui=.38, dau=.23, lui=8, ngan=.9, ben=-1, truoc=1), goc=(262, 452), cat=dict(p=396, t=387),
         khop=dict(hong=(248, 196), lung=(246, 168), co=(250, 86), dau=(246, 72), vai_p=(212, 112), khuyu_p=(190, 175), cotay_p=(205, 200), tay_p=(222, 212), vai_t=(292, 104), khuyu_t=(304, 165), cotay_t=(309, 216), tay_t=(312, 242),
                   dui_p=(235, 206), goi_p=(228, 320), cochan_p=(225, 434), mui_p=(234, 462), dui_t=(265, 204), goi_t=(278, 308), cochan_t=(284, 404), mui_t=(320, 426)),
         tay=dict(t=dict(bien=.62, du=1, lui=.84, gap=.56)), ru=(318, 330, 176, 212), rul=2,
         lop=dict(chan_t=[(270, 372), (276, 381), (280, 384), (286, 381), (291, 373), (299, 371), (301, 383), (301, 398), (304, 403), (315, 411), (328, 417), (333, 425), (323, 434), (308, 435), (290, 429), (273, 423), (269, 415), (272, 400), (272, 388), (269, 378)],
                  chan_p=[(207, 380), (215, 378), (235, 382), (249, 380), (246, 386), (240, 393), (240, 402), (238, 415), (238, 432), (243, 449), (249, 461), (248, 470), (236, 474), (225, 472), (214, 463), (211, 452), (208, 440), (210, 420), (211, 402), (208, 388)],
                  tay_t=[(289, 152), (297, 147), (303, 136), (307, 130), (314, 139), (324, 153), (326, 159), (320, 168), (325, 180), (329, 194), (322, 208), (318, 212), (320, 219), (324, 232), (323, 245), (312, 254), (304, 251), (300, 240), (302, 232), (300, 218), (299, 205), (296, 196), (290, 189), (283, 189), (279, 180), (279, 165), (282, 160)]),
         bu=[dict(vung=[(278, 158), (290, 151), (291, 192), (282, 191), (278, 180)], nguon=[(255, 200), (268, 200), (270, 230), (285, 230), (285, 300), (262, 300), (250, 260)], toi=.72)],
         noi=dict(tay_t=dict(vung=[(284, 152), (290, 122), (300, 112), (309, 122), (308, 132), (303, 138), (297, 149), (289, 154)], nguon=[(296, 152), (304, 140), (312, 146), (316, 156), (300, 164), (288, 178), (283, 166)], toi=.7)),
         sau=[[(209, 370), (246, 370), (244, 383), (212, 383)], [(273, 362), (298, 360), (298, 374), (274, 378)]],
         cung=[[(230, 156), (246, 159), (246, 173), (238, 188), (234, 215), (227, 231), (222, 250), (214, 282), (203, 312), (192, 346), (176, 346), (181, 325), (194, 280), (204, 245), (209, 231), (202, 211), (190, 196), (196, 180), (212, 185), (222, 190), (227, 172)]],
         kiem=dict(tay=(218, 212), y=226, vung=[(211, 221), (224, 221), (225.5, 228), (221.5, 240), (218.5, 254), (214, 262), (209.5, 280), (201.5, 305), (194.5, 328), (190.5, 338), (187, 347), (179, 346), (180, 332), (182.5, 318), (188.5, 300), (195.5, 275), (200.5, 262), (202.5, 248), (206, 244), (210.5, 229)], nguon=[(186, 232), (205, 232), (199, 258), (182, 288), (170, 284)], toi=.84),
         ta=(246, 205, 410, 1.0), dai=[((230, 30), (170, 86), 9, .95), ((224, 44), (201, 84), 9, .95), ((228, 50), (190, 122), 14, .5), ((273, 178), (299, 300), 11, .75), ((196, 258), (138, 348), 40, 1.0), ((302, 248), (340, 336), 38, 1.0), ((192, 190), (180, 236), 16, .55), ((184, 350), (192, 402), 16, .9)]),
    dict(ten='nw', nga=.28, yaw=130, le=dict(tay='t', dich=(226, 206), cui=.28, dau=.17, lui=8, ngan=.9, ben=1), goc=(256, 452), cat=dict(p=398, t=409),
         khop=dict(hong=(256, 200), lung=(252, 165), co=(250, 74), dau=(250, 58), vai_p=(288, 100), khuyu_p=(300, 165), cotay_p=(318, 170), tay_p=(322, 180), vai_t=(208, 92), khuyu_t=(205, 150), cotay_t=(206, 192), tay_t=(206, 214),
                   dui_p=(272, 206), goi_p=(284, 314), cochan_p=(287, 436), mui_p=(322, 452), dui_t=(238, 204), goi_t=(220, 306), cochan_t=(208, 418), mui_t=(222, 434)),
         tay=dict(t=dict(bien=.62, du=1, lui=.84, gap=.56)), ru=(174, 192, 176, 214), rul=2,
         lop=dict(chan_t=[(202, 404), (210, 407), (218, 405), (219, 400), (222, 395), (227, 393), (228, 403), (229, 407), (236, 411), (237, 420), (229, 429), (221, 440), (212, 443), (197, 441), (195, 428), (199, 415)],
                  chan_p=[(263, 386), (275, 384), (290, 383), (300, 378), (305, 380), (304, 390), (303, 400), (301, 415), (300, 429), (304, 436), (322, 437), (332, 448), (325, 459), (305, 464), (290, 470), (270, 470), (267, 458), (270, 440), (271, 418), (269, 402), (265, 392)],
                  tay_t=[(196, 118), (200, 128), (210, 137), (222, 146), (228, 150), (226, 160), (220, 172), (220, 178), (214, 184), (215, 192), (216, 203), (216, 212), (213, 209), (212, 215), (211, 221), (205, 223), (196, 215), (193, 201), (190, 204), (186, 212), (178, 214), (177, 221), (172, 219), (178, 204), (179, 196), (173, 185), (171, 178), (178, 172), (182, 160), (177, 146), (180, 140)]),
         bu=[], noi=dict(tay_t=dict(vung=[(195, 122), (200, 108), (214, 108), (226, 130), (230, 151), (222, 148), (210, 139), (200, 130)], nguon=[(190, 140), (200, 134), (216, 146), (222, 152), (214, 172), (190, 164)], toi=.7)),
         sau=[[(268, 376), (302, 372), (300, 384), (270, 388)], [(203, 388), (226, 384), (224, 397), (204, 400)]],
         cung=[[(313, 107), (331, 109), (329, 122), (323, 150), (327, 162), (327, 180), (321, 186), (319, 228), (317, 290), (313, 329), (301, 329), (302, 290), (305, 228), (307, 190), (312, 180), (316, 160), (311, 148), (316, 120)]],
         kiem=dict(tay=(321, 174), y=184, vung=[(312, 183), (321, 183), (320, 200), (319, 226), (318, 240), (316.5, 262), (315.5, 285), (314.5, 305), (313.5, 332), (300.5, 332), (301.5, 305), (302.5, 280), (303.5, 250), (304.5, 228), (306, 214), (307, 200), (309, 190)], nguon=[(288, 230), (301, 230), (300, 262), (286, 300), (272, 300)], toi=.85),
         ta=(254, 205, 410, 1.0), dai=[((246, 28), (172, 84), 9, .95), ((232, 42), (200, 85), 5, .9), ((238, 60), (232, 142), 26, .30), ((248, 186), (206, 294), 13, .75), ((212, 246), (138, 350), 46, 1.0), ((205, 330), (180, 405), 26, .95), ((290, 180), (283, 238), 16, .55), ((316, 262), (326, 352), 13, .7)])]
px = lambda dg: np.round((np.array(dg, float) + PAD) * K).astype(np.int32)


def na(dg, sh, mo=1.1):
    m = np.zeros(sh, np.uint8); cv2.fillPoly(m, [px(dg)], 255); return cv2.GaussianBlur(m, (0, 0), mo).astype(np.float32) / 255 if mo else m


_quan = None


def quan():
    """Vải ống quần duỗi thẳng thành tấm chữ nhật, từ khung chạy thứ hai của tranh gốc."""
    global _quan
    if _quan is None:
        a = np.array(Image.open('../nguon/thanh-y/goc/run-atlas.webp').convert('RGB')); ys = np.linspace(339, 382, 86); q = np.array([336, 340, 350, 360, 370, 378, 384]); x0 = np.interp(ys, q, [786, 781, 774, 764, 763, 766, 776]); x1 = np.interp(ys, q, [809, 813, 813, 811, 808, 804, 799]); f = np.linspace(0, 1, 96)
        _quan = cv2.remap(a, (x0[:, None] + (x1 - x0)[:, None] * f).astype(np.float32), np.repeat(ys[:, None], 96, 1).astype(np.float32), cv2.INTER_CUBIC).astype(np.float32); g = _quan.mean((0, 1)); _quan = np.clip((_quan - g) * 1.05 + g * [.98, .97, .92], 0, 255)
    return _quan


def lop(im, c):
    H, W = sh = im.shape[:2]; L = {}; than = im.copy(); A = im[..., 3].astype(np.float32)
    goc = im.copy()
    if 'kiem' in c:   # bao kiếm là vật cứng, đi theo tay: tách lớp riêng, đắp vải áo phía sau
        b = c['kiem']; m = na(b['vung'], sh, .9); r = im.copy(); r[..., 3] = (A * m).astype(np.uint8); L['kiem'] = r; v = cv2.dilate((na(b['vung'], sh, 0) > 0).astype(np.uint8) * 255, np.ones((3, 3), np.uint8)); v[A < 200] = 0; than = dap(than, v, na(b['nguon'], sh, 0), b['toi'], goc)
    for t, dg in c['lop'].items():
        m = na(dg, sh); r = im.copy(); r[..., 3] = (A * m).astype(np.uint8); L[t] = r;
        if t.startswith('tay'):   # vải thân áo kẹt trong lòng bàn tay: bỏ điểm không phải màu da ở vùng bàn tay
            yb = c['khop']['cotay_' + t[-1]][1] + 5; hx, hy = c['khop']['tay_' + t[-1]]; R, G, Bl = [cv2.GaussianBlur(im[..., q].astype(np.float32), (0, 0), .8) for q in range(3)]
            yy, xx = np.mgrid[0:sh[0], 0:sh[1]]; yy = yy / K - PAD; xx = xx / K - PAD; ko = ((R - Bl) < 14).astype(np.float32) * (yy > yb) * (np.hypot(xx - hx, yy - hy) < 24); ko = cv2.GaussianBlur(ko.astype(np.float32), (0, 0), .8); r[..., 3] = (r[..., 3] * (1 - np.clip(ko * 1.3, 0, 1))).astype(np.uint8)
        than[..., 3] = (than[..., 3] * (1 - m)).astype(np.uint8)
    for dg in c.get('bo', []): than[..., 3] = (than[..., 3] * (1 - na(dg, sh))).astype(np.uint8)   # vụn vải giữa hai ủng
    for b in c['bu']:   # vải phía sau cánh tay: đắp bằng chính vải của tranh
        g = na(b['nguon'], sh, 0); g[(goc[..., 3] < 240)] = 0
        for dg in c['lop'].values(): g[na(dg, sh, 0) > 0] = 0
        v = na(b['vung'], sh, 0); che = np.zeros(sh, np.float32)
        for t in c['lop']:
            if t.startswith('tay'): che = np.maximum(che, na(c['lop'][t], sh))
        v = np.where((v > 0) & (che > .02), 255, 0).astype(np.uint8); than = dap(than, v, g, b['toi'], goc)
    if 'chuoi' in c:   # đoạn chuôi kiếm khuất sau tay áo: nối thẳng vào người bằng chính nét quấn chuôi, để tay hạ xuống không hở
        b = c['chuoi']; yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); X = xx / K - PAD - b['a'][0]; Y = yy / K - PAD - b['a'][1]; n = np.hypot(1, b['doc']); u = (X - b['doc'] * Y) / n; t = (Y + b['doc'] * X) / n
        q = np.abs((t + b['mau']) % (2 * b['mau']) - b['mau']); r = cv2.remap(goc, ((b['a'][0] + (u + b['doc'] * q) / n + PAD) * K).astype(np.float32), ((b['a'][1] + (q - b['doc'] * u) / n + PAD) * K).astype(np.float32), cv2.INTER_LINEAR)
        m = np.clip((b['rong'] / 2 - np.abs(u)) * K + .5, 0, 1) * ss(1, 5, t) * (1 - ss(b['dai'] - 2, b['dai'], t)); d = than[..., 3:] / 255.; m = (m * (1 - d[..., 0]))[..., None]; al = m + d
        than = np.dstack([np.where(al > .01, (r[..., :3] * (.92 - .3 * ss(20, 70, t))[..., None] * m + than[..., :3] * d) / np.maximum(al, .01), than[..., :3]), al * 255]).clip(0, 255).astype(np.uint8)
    if c['le'].get('truoc'): L['tay_tr'] = L['tay_' + c['le']['tay']].copy()   # tay rảnh khi thi lễ nằm trước thân, chưa đắp phần khuất dưới vai
    for t, b in c.get('noi', {}).items():   # ống tay kéo dài lên khuất dưới vai áo
        g = na(b['nguon'], sh, 0); g[(goc[..., 3] < 240)] = 0; v = na(b['vung'], sh, 0); v[L[t][..., 3] > 200] = 0; L[t] = dap(L[t], v, g, b['toi'], goc)
    sau = np.zeros_like(im); rg = np.random.default_rng(3); van = cv2.GaussianBlur(rg.normal(size=(H, W)), (0, 0), sigmaX=2, sigmaY=9); van *= 5 / van.std(); m = np.max([na(d, sh, 3.2) for d in c['sau']], 0)
    sau[..., :3] = np.clip(np.array([58, 52, 45])[None, None] + van[..., None], 0, 255); sau[..., 3] = (m * 255).astype(np.uint8)
    for s in 'tp':   # ống quần túm phồng trên cổ ủng, lấy từ vải quần vẽ sẵn trong tranh chạy
        r = L['chan_' + s]; g = c['khop']['goi_' + s]; yb = int((c['cat'][s] + PAD) * K); yt = int((g[1] - 20 + PAD) * K); dai = r[yb:yb + 6 * K]; x = np.where((dai[..., 3] > 200).all(0))[0]; x0, x1 = x.min() + 1, x.max() - 1; q = quan()
        for y in range(yt, yb + 5):
            t = (yb - y) / K; u = min(1, max(0, (y - yt) / (yb - yt))); tam = (g[0] + PAD) * K * (1 - u) + (x0 + x1) / 2 * u; w = (x1 - x0) / 2 * u + 17 * K * (1 - u) + 4.5 * K * ss(-1, 9, t) * u; xs = np.arange(int(tam - w), int(tam + w)); f = (xs - tam + w) / (2 * w)
            moi = cv2.remap(q, (f * (q.shape[1] - 1)).astype(np.float32)[None], np.full((1, len(xs)), np.clip(q.shape[0] - 1 - t * 1.25 * q.shape[0] / 86, 0, q.shape[0] - 1), np.float32), cv2.INTER_LINEAR)[0]
            al = ss(0, .08, f) * (1 - ss(.92, 1, f)) * ss(0, .3, u) * ss(-2, .5, t); tr = r[y, xs, 3] / 255.; al = al * (1 - tr); m = al + tr; r[y, xs, :3] = np.where(m[:, None] > .01, (moi * (.90 - .45 * ss(16, 62, t)) * al[:, None] + r[y, xs, :3] * tr[:, None]) / np.maximum(m, .01)[:, None], r[y, xs, :3]); r[y, xs, 3] = (m * 255).astype(np.uint8)
    for t, r in [('than', than)] + list(L.items()):   # bỏ vụn cắt
        n, nh, tk, _ = cv2.connectedComponentsWithStats((r[..., 3] > 24).astype(np.uint8))
        for i in range(1, n):
            if tk[i, 4] < (260 if t != 'than' else 420): r[..., 3][nh == i] = 0
    tt = ['sau', 'chan_t', 'chan_p'] + (['tay_t'] if 'tay_t' in L else []) + ['than'] + (['kiem'] if 'kiem' in L else []) + (['tay_p'] if 'tay_p' in L else []) + (['tay_tr'] if 'tay_tr' in L else []); L.update(than=than, sau=sau); return [(t, L[t]) for t in tt]


def can(ten, V, c):
    k = c['khop']; x, y = V.T; n = len(V); w = np.zeros((n, len(XUONG))); mem = np.zeros(n); chan = np.zeros((n, 4))
    if ten in ('than', 'sau'):
        cx, cy = k['co']; d = ss(cy + 10, k['dau'][1] - 8, y)
        toc = ss(k['dau'][1] + 5, k['dau'][1] + 70, y); d = np.where(y > k['dau'][1] - 8, d * (1 - toc), d); g = 1 - ss(k['lung'][1] - 45, k['lung'][1] + 12, y)
        w[:, 2] = d; w[:, 1] = (1 - d) * g; w[:, 0] = (1 - d) * (1 - g); ta0, y0, y1, muc = c['ta']; mem = muc * ss(y0, y1, y) ** 1.25
        for a, b, r, m in c['dai']:
            q, t, L = dgtron(V, np.array(a, float), b); mem = np.maximum(mem, m * np.clip(t, 0, 1) ** 1.15 * np.exp(-(np.maximum(0, q - r * .7) / (r * .55)) ** 2))
        ta = ss(k['hong'][1] + 4, k['hong'][1] + 90, y)
        for s, o in (('p', 0), ('t', 2)):
            q = [k['dui_' + s], k['goi_' + s], k['cochan_' + s]]; tau = np.interp(y, [p[1] for p in q], [0, 1, 2]); lx = np.interp(y, [p[1] for p in q], [p[0] for p in q]); chan[:, o] = np.exp(-((x - lx) / 44) ** 2) * ta; chan[:, o + 1] = tau
        t = chan[:, 0] + chan[:, 2]; f = np.where(t > .95, .95 / np.maximum(t, 1e-6), 1); chan[:, 0] *= f; chan[:, 2] *= f
        for dg in c['cung']:   # kiếm và vỏ là vật cứng
            p = np.array(dg, np.float32).reshape(-1, 1, 2); e = np.array([cv2.pointPolygonTest(p, (float(a), float(b)), True) for a, b in V]); yk = c['kiem']['y'] if 'kiem' in c else 190; r = ss(-13 if 'kiem' in c else -4, -2 if 'kiem' in c else 0, e) * (1 - ss(yk, yk + 24, y)); mem *= 1 - r; chan[:, 0] *= 1 - r; chan[:, 2] *= 1 - r
            w = w * (1 - r[:, None]); w[:, 0] += r * .62; w[:, 1] += r * .38
    elif ten.startswith('tay'):
        s = ten[4]; e, cy = k['khuyu_' + s], k['cotay_' + s]; b = ss(e[1] - 16, e[1] + 14, y); h = ss(cy[1] - 5, cy[1] + 8, y); _, _, y0, y1 = c['ru']; dx = x - np.interp(y, [e[1], cy[1], k['tay_' + s][1]], [e[0], cy[0], k['tay_' + s][0]])
        trong = 1 - ss(12, 24, abs(dx)); trong *= ss(e[1] - 14, e[1] + 6, y); ru = (1 - trong) * ss(y0 - 25, y0 + 25, y); ru = np.where(y > cy[1] + 2, np.where(abs(dx) < 22, 0, ru), ru)
        w[:, 3] = (1 - b) * (1 - ru); w[:, 4] = b * (1 - h) * (1 - ru); w[:, 5] = b * h * (1 - ru); w[:, 6] = ru; mem = ru * (.15 + .7 * ss(y0, y1, y))
    elif ten == 'kiem': w[:, 0] = .62; w[:, 1] = .38
    else: s = ten[-1]; a = k['cochan_' + s]; b = ss(a[1] - 6, a[1] + 8, y); w[:, 7] = 1 - b; w[:, 8] = b
    return w, mem, chan


def goi_anh(O, rong=2600):
    """Xếp các mảnh đã xén sát vào một tấm ảnh."""
    B = []
    for o in O:
        y, x = np.where(o[..., 3] > 0); B.append((max(0, x.min() - 4), max(0, y.min() - 4), min(o.shape[1], x.max() + 5), min(o.shape[0], y.max() + 5)))
    tt = sorted(range(len(O)), key=lambda i: B[i][1] - B[i][3]); X = Y = hang = 0; at = [None] * len(O)
    for i in tt:
        a, b, c, d = B[i]
        if X + c - a > rong: X, Y, hang = 0, Y + hang, 0
        at[i] = (X - a, Y - b); X += c - a; hang = max(hang, d - b)
    A = np.zeros((Y + hang, rong, 4), np.uint8)
    for i, o in enumerate(O): a, b, c, d = B[i]; A[at[i][1] + b:at[i][1] + d, at[i][0] + a:at[i][0] + c] = o[b:d, a:c]
    return A, [(int(a), int(b)) for a, b in at]


def tong(a):
    """Chuyển tông cho cỡ game: ở 96 đơn vị áo xanh sẫm chìm thành đen, nên nâng riêng vùng tối và vùng giữa, thêm chút sắc. Da, vải sáng gần như không đổi."""
    l = cv2.cvtColor(a[..., :3].astype(np.float32) / 255, cv2.COLOR_RGB2LAB); L = l[..., 0]; g = np.exp(-((L - 33) / 17) ** 2); l[..., 0] = L + 7.5 * g + 2.0 * np.exp(-((L - 60) / 20) ** 2); l[..., 1:] *= (1 + .24 * g)[..., None]
    o = a.copy(); o[..., :3] = np.clip(cv2.cvtColor(l, cv2.COLOR_LAB2RGB) * 255, 0, 255); return o


def lam(nguon='../nguon/thanh-y/sach/'):
    J = dict(ten='thanh-y', xuong=XUONG, trai=2, ta=[.60, .10], gau=1, canh=[]); O = []
    for c in CH:
        im = np.array(Image.open(nguon + c['ten'] + '.webp').convert('RGBA')); im = im[:, ::-1] if c['ten'][1] == 'w' else im; im = im.copy(); im[..., :3] = cv2.inpaint(im[..., :3], (im[..., 3] < 30).astype(np.uint8) * 255, 3, cv2.INPAINT_TELEA)
        h, w = im.shape[:2]; a = np.zeros((h + 2 * PAD * K, w + 2 * PAD * K, 4), np.uint8); a[..., :3] = 60; a[PAD * K:PAD * K + h, PAD * K:PAD * K + w] = im; L = []
        for t, r in lop(a, c):
            V, F = luoi(r[..., 3]); W, m, ch = can(t, V, c); L.append(dict(ten=t, V=np.round(V, 1).ravel().tolist(), F=F.ravel().tolist(), W=np.round(W, 3).ravel().tolist(), mem=np.round(m, 3).tolist(), chan=np.round(ch, 3).ravel().tolist() if t in ('than', 'sau') else None, o=len(O))); O.append(r)
        J['canh'].append(dict(yaw=c['yaw'], goc=c['goc'], nga=c['nga'], le=c['le'], kiem=c['kiem']['tay'] if 'kiem' in c else None, khop=c['khop'], tay=c['tay'], w=w / K, h=h / K, lop=L))
    A, at = goi_anh(O)
    for c in J['canh']:
        for l in c['lop']: l['at'] = at[l['o']]
    J.update(o=[0, 0], cot=1, anh=[A.shape[1], A.shape[0]], pad=PAD, k=K); Image.fromarray(tong(A)).save('../tranh/thanh-y.webp', quality=92, method=5, exact=True); json.dump(J, open('../tranh/thanh-y.json', 'w'), separators=(',', ':'))
    print('thanh-y', A.shape, [(c['ten'], len(l['mem'])) for c, d in zip(CH, J['canh']) for l in d['lop'] if l['ten'] == 'than']); return A


if __name__ == '__main__': lam(*sys.argv[1:])
