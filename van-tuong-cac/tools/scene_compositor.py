#!/usr/bin/env python3
"""
Công cụ Ghép Cảnh Tỷ Lệ Gameplay Thật — Phương pháp B (Vạn Tượng Các 01)
- Khớp hệ tọa độ isometric Thiên Mệnh: SX=43, SY=23, zoom mặc định 1.30 (ui/world/layout.js & scene.js).
- KHÔNG vẽ lại bằng AI: ghép thuần kỹ thuật từ các tài sản PNG alpha độc lập, tự Y-sort theo điểm neo đáy,
  vẽ bóng tiếp xúc + bóng đổ nghiêng xuống-phải đúng chuẩn ui/world/actors.js, và gắn phần HUD V2 góc trái.
- Sinh đồng thời:
  1. Ảnh ghép cảnh Phương pháp B (`method_b_gameplay_prototype.png` / `method_b_full_village.png`).
  2. Ảnh nghiên cứu 3 tầng không gian (`three_tier_spatial_study.png`: Đại cảnh / Trung cảnh / Cận cảnh).
"""
import argparse
import json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

SX, SY = 43.0, 23.0


def project(x: float, y: float, zoom: float = 1.30, cx: float = 683.0, cy: float = 160.0):
    px = (x - y) * SX * zoom + cx
    py = (x + y) * SY * zoom + cy
    return int(round(px)), int(round(py))


def extract_v2_black_clean(src: Path, crop_box: tuple[int, int, int, int], threshold: int = 24) -> Image.Image:
    """Tách tạm HUD/thực thể từ bảng V2 nền đen cho phép thử đối chứng kỹ thuật (giữ nét, giảm halo đen)."""
    with Image.open(src) as im:
        cropped = im.crop(crop_box).convert("RGBA")
    w, h = cropped.size
    px = cropped.load()
    # Flood-fill từ biên ngoài các pixel tối <= threshold
    from collections import deque
    vis = bytearray(w * h)
    q = deque()

    def push(x, y):
        i = y * w + x
        if vis[i]:
            return
        r, g, b, _ = px[x, y]
        if max(r, g, b) <= threshold + 16:
            vis[i] = 1
            q.append((x, y, max(r, g, b)))

    for x in range(w):
        push(x, 0)
        push(x, h - 1)
    for y in range(h):
        push(0, y)
        push(w - 1, y)
    while q:
        x, y, m = q.popleft()
        r, g, b, a = px[x, y]
        if m <= threshold:
            px[x, y] = (r, g, b, 0)
            if x > 0: push(x - 1, y)
            if x + 1 < w: push(x + 1, y)
            if y > 0: push(x, y - 1)
            if y + 1 < h: push(x, y + 1)
        else:
            ratio = (m - threshold) / 16.0
            px[x, y] = (r, g, b, int(max(0, min(255, ratio * 255))))
    bbox = cropped.getchannel("A").getbbox()
    return cropped.crop(bbox) if bbox else cropped


def trim_alpha(im: Image.Image) -> Image.Image:
    bbox = im.getchannel("A").getbbox()
    return im.crop(bbox) if bbox else im


def draw_ground_shadow(layer: Image.Image, fx: int, fy: int, rw: int, rh: int, alpha_core: int = 115):
    """Vẽ bóng tiếp xúc + bóng tán nghiêng xuống-phải đúng ui/world/actors.js."""
    ov = Image.new("RGBA", layer.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    # Penumbra lệch phải + xuống
    d.ellipse([fx - rw + 8, fy - rh + 4, fx + rw + 14, fy + rh + 6], fill=(16, 30, 36, int(alpha_core * 0.45)))
    # Core contact shadow ngay dưới chân
    d.ellipse([fx - int(rw * 0.72), fy - int(rh * 0.65), fx + int(rw * 0.72), fy + int(rh * 0.65)], fill=(14, 24, 30, alpha_core))
    ov = ov.filter(ImageFilter.GaussianBlur(radius=3))
    layer.alpha_composite(ov)


def build_method_b_scene(repo_root: Path, scene_spec_path: Path | None = None):
    vtc = repo_root / "van-tuong-cac"
    out_dir = vtc / "20-quality-review"
    out_dir.mkdir(parents=True, exist_ok=True)

    W, H = 1366, 768
    zoom = 1.30

    # Nền mặt đất trung cảnh tạm (tái sử dụng texture địa hình hiện hành của game hoặc nền địa hình mới khi Sóng 1B sinh xong)
    # Ưu tiên nền mới nếu tồn tại trong 07-environment/thon-khoi-nguyen/originals/v2_09_dia_hinh.jpg
    new_terrain = vtc / "07-environment/thon-khoi-nguyen/originals/v2_09_dia_hinh.jpg"
    if new_terrain.exists():
        bg = Image.open(new_terrain).convert("RGBA").resize((W, H), Image.LANCZOS)
        terrain_source = "v2_09_dia_hinh.jpg (Mới Sóng 1B)"
    else:
        # Dùng đúng vùng làng Linh Dược Cốc (bản V2) làm lớp nền tông màu tham chiếu + lớp lát đá/cỏ mờ dịu cho thử nghiệm tỷ lệ
        bg = Image.open(vtc / "01-reference/v2-official-pack/cropped-refs/ref_world_village_zone_v2.png").convert("RGBA").resize((W, H), Image.LANCZOS)
        terrain_source = "ref_world_village_zone_v2.png (Tạm nền V2 trước khi sinh Lớp 09 Địa hình)"

    canvas = bg.copy()

    # Tải các tài sản độc lập hiện có (tự động ưu tiên tài sản Vạn Tượng Các mới nếu đã tạo xong ở Sóng 1B)
    def pick(candidates):
        for p, label in candidates:
            if p.exists():
                return p, label
        return None, None

    kt_p, kt_lbl = pick([
        (vtc / "02-characters/kiem-tu/processed/v2_03_kiem_tu_c_alpha.png", "VTC Kiếm Tu C (Mới)"),
        (vtc / "02-characters/kiem-tu/processed/v2_03_kiem_tu_b_alpha.png", "VTC Kiếm Tu B (Mới)"),
        (vtc / "02-characters/kiem-tu/processed/v2_03_kiem_tu_a_alpha.png", "VTC Kiếm Tu A (Alpha thật)"),
    ])
    nd_p, nd_lbl = pick([
        (vtc / "05-npc/processed/v2_01_nguoi_dan_c_alpha.png", "VTC An Người dân C (Alpha thật)"),
    ])
    tr_p, tr_lbl = pick([
        (vtc / "05-npc/processed/v2_02_tho_ren_alpha.png", "VTC Thợ rèn (Mới)"),
        (repo_root / "assets/cinematic/smith.webp", "Repo hiện hành: Thợ rèn Đào (Đối chứng khoảng cách)"),
    ])
    house_p, house_lbl = pick([
        (vtc / "06-architecture/thon-khoi-nguyen/processed/v2_04_nha_dan_alpha.png", "VTC Nhà dân (Mới)"),
        (repo_root / "assets/world/home.webp", "Repo hiện hành: Nhà dân (Đối chứng khoảng cách)"),
    ])
    forge_p, forge_lbl = pick([
        (vtc / "06-architecture/thon-khoi-nguyen/processed/v2_05_lo_ren_alpha.png", "VTC Lò rèn (Mới)"),
        (repo_root / "assets/world/forge.webp", "Repo hiện hành: Lò rèn (Đối chứng khoảng cách)"),
    ])
    tree_p, tree_lbl = pick([
        (vtc / "07-environment/thon-khoi-nguyen/processed/v2_06_cay_co_thu_alpha.png", "VTC Linh Thụ Bạch Hoa (Mới)"),
        (repo_root / "assets/cinematic/spirit-tree.webp", "Repo hiện hành: Linh Thụ (Đối chứng khoảng cách)"),
    ])
    bh_p, bh_lbl = pick([
        (vtc / "09-divine-beasts/bach-ho/processed/v2_05_bach_ho_alpha.png", "VTC Bạch Hổ HD (Mới)"),
    ])

    # Xây danh sách thực thể theo đúng tỷ lệ Canvas thực tế (ui/world/layout.js & actors.js @ zoom=1.30)
    # Tọa độ màn hình 1366x768 (fx, fy là điểm neo chân đáy-giữa)
    entities = []

    def add_entity(path_or_img, label, fx, fy, target_w=None, target_h=None, shadow_rw=26, shadow_rh=8):
        im = Image.open(path_or_img).convert("RGBA") if isinstance(path_or_img, Path) else path_or_img
        im = trim_alpha(im)
        if target_h is not None:
            sc = target_h / im.height
            nw, nh = max(1, int(im.width * sc)), int(target_h)
        elif target_w is not None:
            sc = target_w / im.width
            nw, nh = int(target_w), max(1, int(im.height * sc))
        else:
            nw, nh = im.size
        im = im.resize((nw, nh), Image.LANCZOS)
        entities.append({"img": im, "label": label, "fx": fx, "fy": fy, "srw": shadow_rw, "srh": shadow_rh})

    # Công trình (tỷ lệ thực tế layout.js * zoom 1.30: home=283w, forge=293w, spirit-tree=338w)
    if house_p:
        add_entity(house_p, house_lbl, 340, 410, target_w=283, shadow_rw=108, shadow_rh=26)
    if forge_p:
        add_entity(forge_p, forge_lbl, 1020, 455, target_w=293, shadow_rw=112, shadow_rh=26)
    if tree_p:
        add_entity(tree_p, tree_lbl, 690, 365, target_w=338, shadow_rw=95, shadow_rh=24)

    # Nhân vật & Thần thú (tỷ lệ thực tế actors.js * zoom 1.30: Kiếm Tu 125px, NPC 112px đề xuất mới, Bạch Hổ ~148px vai rộng)
    if kt_p:
        add_entity(kt_p, kt_lbl, 560, 560, target_h=126, shadow_rw=28, shadow_rh=9)
    if nd_p:
        add_entity(nd_p, nd_lbl, 430, 540, target_h=118, shadow_rw=24, shadow_rh=8)
    if tr_p:
        add_entity(tr_p, tr_lbl, 925, 520, target_h=116, shadow_rw=26, shadow_rh=8)

    if bh_p:
        add_entity(bh_p, bh_lbl, 770, 585, target_h=138, shadow_rw=56, shadow_rh=15)
    else:
        # Tách tạm Bạch Hổ từ sheet-007 cột 1 để làm mốc đối chứng thực tế (ghi rõ là V2 gốc tách tạm!)
        bh_tmp = extract_v2_black_clean(vtc / "01-reference/v2-official-pack/extracted-images/sheet-007.png", (250, 275, 558, 598), threshold=28)
        bh_lbl = "V2 Gốc: Bạch Hổ (Tách tạm nền đen)"
        add_entity(bh_tmp, bh_lbl, 770, 585, target_h=142, shadow_rw=56, shadow_rh=15)

    # Y-sorting theo điểm neo chân fy (đúng hệt ui/world/scene.js!)
    entities.sort(key=lambda e: e["fy"])
    for e in entities:
        draw_ground_shadow(canvas, e["fx"], e["fy"], e["srw"], e["srh"])
        im = e["img"]
        x0 = e["fx"] - im.width // 2
        y0 = e["fy"] - im.height
        canvas.alpha_composite(im, (x0, y0))

    # Gắn 1 phần giao diện V2 (HUD Hồ sơ góc trên-trái + Tài nguyên góc trên-phải) từ sheet-000.png
    hud_left = extract_v2_black_clean(vtc / "01-reference/v2-official-pack/extracted-images/sheet-000.png", (20, 15, 565, 210), threshold=22)
    hud_left = hud_left.resize((int(hud_left.width * 0.68), int(hud_left.height * 0.68)), Image.LANCZOS)
    canvas.alpha_composite(hud_left, (18, 16))

    hud_res = extract_v2_black_clean(vtc / "01-reference/v2-official-pack/extracted-images/sheet-000.png", (640, 25, 1320, 145), threshold=22)
    hud_res = hud_res.resize((int(hud_res.width * 0.62), int(hud_res.height * 0.62)), Image.LANCZOS)
    canvas.alpha_composite(hud_res, (W - hud_res.width - 18, 18))

    out_b = out_dir / "method_b_gameplay_prototype.png"
    canvas.save(out_b, "PNG")

    # 2. Sinh ảnh Nghiên cứu 3 Tầng Không Gian (Đại cảnh / Trung cảnh 126px / Cận cảnh 380px)
    tier_img = Image.new("RGBA", (1800, 620), (14, 24, 29, 255))
    td = ImageDraw.Draw(tier_img)

    # Tầng 1: Đại cảnh (Bản đồ đại lục V2)
    t1 = Image.open(vtc / "01-reference/v2-official-pack/extracted-images/sheet-002.png").convert("RGBA").resize((560, 315), Image.LANCZOS)
    td.rectangle([20, 20, 588, 598], fill=(18, 31, 37, 255), outline=(165, 212, 188, 255), width=2)
    tier_img.paste(t1, (24, 140))

    # Tầng 2: Trung cảnh (Trích tâm gameplay Method B ở zoom 1.30)
    t2 = canvas.crop((320, 240, 1080, 668)).resize((560, 315), Image.LANCZOS)
    td.rectangle([612, 20, 1188, 598], fill=(18, 31, 37, 255), outline=(227, 195, 135, 255), width=2)
    tier_img.paste(t2, (620, 140))

    # Tầng 3: Cận cảnh (Kiếm Tu A + An C ở kích thước đối thoại/chiến đấu 380px trên nền tối HUD)
    td.rectangle([1212, 20, 1780, 598], fill=(22, 36, 42, 255), outline=(165, 212, 188, 255), width=2)
    kt_close = trim_alpha(Image.open(kt_p).convert("RGBA"))
    nd_close = trim_alpha(Image.open(nd_p).convert("RGBA"))
    kt_close = kt_close.resize((int(kt_close.width * 390 / kt_close.height), 390), Image.LANCZOS)
    nd_close = nd_close.resize((int(nd_close.width * 380 / nd_close.height), 380), Image.LANCZOS)
    tier_img.alpha_composite(kt_close, (1235, 560 - kt_close.height))
    tier_img.alpha_composite(nd_close, (1515, 560 - nd_close.height))

    out_tier = out_dir / "three_tier_spatial_study.png"
    tier_img.save(out_tier, "PNG")

    meta = {
        "canvas_size": [W, H],
        "camera_zoom": zoom,
        "isometric_ratio": f"{SX}:{SY}",
        "terrain_source": terrain_source,
        "entities_placed": [{"label": e["label"], "foot_anchor_xy": [e["fx"], e["fy"]], "rendered_wh": list(e["img"].size)} for e in entities],
        "outputs": [str(out_b), str(out_tier)],
    }
    (out_dir / "method_b_report.json").write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(meta, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--repo", default="/home/antigravity/phamvanvuong2605/thien-menh")
    args = ap.parse_args()
    build_method_b_scene(Path(args.repo))
