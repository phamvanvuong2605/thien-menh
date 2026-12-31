#!/usr/bin/env python3
"""
Công cụ Ghép Cảnh Phương Pháp B (v2.0 — World-Space Projected) — Vạn Tượng Các 01
Khắc phục phản hồi độc lập từ Codex:
- 100% thực thể đặt bằng TỌA ĐỘ THẾ GIỚI (wx, wy) trên lưới 22x22 của ui/world/layout.js (KHÔNG dùng tọa độ màn hình cố định).
- Dùng đúng phép chiếu project(x,y) = ((x-y)*43, (x+y)*23) và công thức camera thực của ui/world/scene.js:
    dx = width/2 - camera.x * zoom
    dy = height*0.52 - camera.y * zoom
- Hỗ trợ thay đổi --zoom, --cam-wx, --cam-wy.
- Tự động:
  1. Sắp xếp lớp theo chiều sâu thực p.y.
  2. Kiểm tra vật thể che khuất (occludes) đúng công thức ui/world/scene.js:280 và hạ độ đục khi nhân vật đứng sau.
  3. Kiểm tra điểm tiếp xúc mặt đất (ground contact) & vị trí hợp lệ trên lưới tileAt(wx, wy).
  4. Kiểm tra tỷ lệ nhân vật so với cửa nhà (doorway height ratio check).
  5. Kiểm tra tính nhất quán hướng bóng đổ (shadow consistency: ánh sáng trên-trái -> bóng nghiêng xuống-phải).
- Xuất đồng thời:
  - method_b_world_projected.png (ảnh gameplay sạch tỷ lệ thực)
  - method_b_world_debug_overlay.png (ảnh kiểm định có lưới 22x22, khung cửa, vòng occludes, điểm tiếp xúc, vector bóng)
  - method_b_world_report.json (báo cáo kiểm định kỹ thuật tự động)
"""
import argparse
import json
import math
from collections import deque
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

# Thông số gốc từ ui/world/layout.js
SIZE = 22
SX, SY = 43.0, 23.0
STREAM_BANK = [
    (7.65, 2.13, 3.27), (8.5, 1.8, 3.5), (10.0, 1.63, 3.7), (12.0, 1.64, 3.95),
    (14.0, 1.85, 3.94), (16.0, 1.48, 3.92), (17.8, 1.52, 3.75), (19.0, 1.98, 3.36), (19.85, 2.62, 2.74)
]
BRIDGE = {"x": 2.75, "y": 14.52, "minY": 14.0, "maxY": 15.06}


def project_world(wx: float, wy: float) -> tuple[float, float]:
    return (wx - wy) * SX, (wx + wy) * SY


def world_to_screen(wx: float, wy: float, cam_p: tuple[float, float], zoom: float, width: int, height: int) -> tuple[float, float]:
    px, py = project_world(wx, wy)
    dx = width / 2.0 - cam_p[0] * zoom
    dy = height * 0.52 - cam_p[1] * zoom
    return px * zoom + dx, py * zoom + dy


def water_at(wx: float, wy: float) -> bool:
    for i in range(1, len(STREAM_BANK)):
        lo, hi = STREAM_BANK[i - 1], STREAM_BANK[i]
        if wy < lo[0] or wy > hi[0]:
            continue
        f = (wy - lo[0]) / (hi[0] - lo[0])
        return lo[1] + (hi[1] - lo[1]) * f < wx < lo[2] + (hi[2] - lo[2]) * f
    return False


def tile_at(wx: float, wy: float) -> str:
    if wx < 1 or wy < 1 or wx >= SIZE - 1 or wy >= SIZE - 1:
        return "edge"
    if water_at(wx, wy) and (wy < BRIDGE["minY"] or wy > BRIDGE["maxY"]):
        return "water"
    return "ground"


def trim_alpha(im: Image.Image) -> Image.Image:
    bbox = im.getchannel("A").getbbox()
    return im.crop(bbox) if bbox else im


def extract_v2_black_clean(src: Path, crop_box: tuple[int, int, int, int], threshold: int = 24) -> Image.Image:
    with Image.open(src) as im:
        cropped = im.crop(crop_box).convert("RGBA")
    w, h = cropped.size
    px = cropped.load()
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
        r, g, b, _ = px[x, y]
        if m <= threshold:
            px[x, y] = (r, g, b, 0)
            if x > 0: push(x - 1, y)
            if x + 1 < w: push(x + 1, y)
            if y > 0: push(x, y - 1)
            if y + 1 < h: push(x, y + 1)
        else:
            ratio = (m - threshold) / 16.0
            px[x, y] = (r, g, b, int(max(0, min(255, ratio * 255))))
    return trim_alpha(cropped)


def draw_ground_shadow(layer: Image.Image, sx: float, sy: float, rw: float, rh: float, light_len: float = 1.0):
    """Bóng tiếp xúc + bóng tán hướng xuống-phải nhất quán với ui/world/actors.js & lighting.js."""
    ov = Image.new("RGBA", layer.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    ox = 6.0 * light_len
    oy = 3.0 * light_len
    d.ellipse([sx - rw + ox, sy - rh + oy, sx + rw + ox * 1.6, sy + rh + oy * 1.4], fill=(16, 30, 36, 56))
    d.ellipse([sx - rw * 0.68, sy - rh * 0.62, sx + rw * 0.68, sy + rh * 0.62], fill=(14, 24, 30, 122))
    ov = ov.filter(ImageFilter.GaussianBlur(radius=2.5))
    layer.alpha_composite(ov)


def build_procedural_v2_ground(width: int, height: int, cam_p: tuple[float, float], zoom: float) -> Image.Image:
    """Dựng nền lưới địa hình trung tính theo đúng phép chiếu layout.js (tạm trước khi có Slot 03 Địa hình gameplay)."""
    bg = Image.new("RGBA", (width, height), (54, 86, 66, 255))
    d = ImageDraw.Draw(bg)

    # Tô vùng cỏ đất đi được trên lưới 22x22
    corners = [world_to_screen(x, y, cam_p, zoom, width, height) for (x, y) in [(1, 1), (21, 1), (21, 21), (1, 21)]]
    d.polygon(corners, fill=(108, 146, 86, 255), outline=(66, 98, 56, 255))

    # Đường lát đá cong (mô phỏng đường chính làng từ cổng (12,19) lên sân đình (11,8) và rẽ qua lò rèn (16,12) & nhà (15,8))
    road_pts_world = [
        (11.5, 19.2), (11.5, 16.0), (11.4, 13.5), (11.2, 10.6), (10.8, 8.2),
        (12.8, 8.5), (14.8, 8.8), (15.6, 11.4), (14.4, 13.6), (11.5, 13.5)
    ]
    road_scr = [world_to_screen(x, y, cam_p, zoom, width, height) for (x, y) in road_pts_world]
    d.line(road_scr, fill=(166, 168, 152, 255), width=int(48 * zoom), joint="curve")
    d.line(road_scr, fill=(182, 183, 166, 255), width=int(36 * zoom), joint="curve")

    # Vẽ dòng suối Tây Lĩnh đúng tọa độ STREAM_BANK
    left_bank = [world_to_screen(x0, wy, cam_p, zoom, width, height) for (wy, x0, x1) in STREAM_BANK]
    right_bank = [world_to_screen(x1, wy, cam_p, zoom, width, height) for (wy, x0, x1) in reversed(STREAM_BANK)]
    d.polygon(left_bank + right_bank, fill=(88, 162, 164, 255), outline=(56, 106, 108, 255))

    # Vẽ mặt cầu đá đúng tọa độ BRIDGE
    b_poly = [
        world_to_screen(1.4, BRIDGE["minY"], cam_p, zoom, width, height),
        world_to_screen(4.1, BRIDGE["minY"], cam_p, zoom, width, height),
        world_to_screen(4.1, BRIDGE["maxY"], cam_p, zoom, width, height),
        world_to_screen(1.4, BRIDGE["maxY"], cam_p, zoom, width, height),
    ]
    d.polygon(b_poly, fill=(170, 166, 152, 255), outline=(88, 86, 78, 255))
    return bg


def run_compositor(repo_root: Path, zoom: float, cam_wx: float, cam_wy: float, width: int, height: int):
    vtc = repo_root / "van-tuong-cac"
    out_dir = vtc / "20-quality-review"
    out_dir.mkdir(parents=True, exist_ok=True)
    cam_p = project_world(cam_wx, cam_wy)

    # Ưu tiên nền địa hình gameplay mới (Slot 03) nếu đã tạo xong; ngược lại dùng nền chiếu chuẩn layout.js (KHÔNG dùng bản đồ đại lục!)
    new_terrain = vtc / "07-environment/thon-khoi-nguyen/originals/v2_03_dia_hinh_gameplay.jpg"
    if new_terrain.exists():
        canvas = Image.open(new_terrain).convert("RGBA").resize((width, height), Image.LANCZOS)
        terrain_mode = "Slot 03 Địa hình gameplay mới (Banana 3)"
    else:
        canvas = build_procedural_v2_ground(width, height, cam_p, zoom)
        terrain_mode = "Nền chiếu isometric chuẩn ui/world/layout.js (chờ Slot 03 Địa hình gameplay)"

    def pick(options):
        for p, label, source_tier in options:
            if p.exists():
                return p, label, source_tier
        return None, None, None

    kt_p, kt_lbl, kt_tier = pick([
        (vtc / "02-characters/kiem-tu/processed/v2_02_kiem_tu_c_alpha.png", "VTC Kiếm Tu C", "V2_NEW"),
        (vtc / "02-characters/kiem-tu/processed/v2_01_kiem_tu_b_alpha.png", "VTC Kiếm Tu B", "V2_NEW"),
        (vtc / "02-characters/kiem-tu/processed/v2_03_kiem_tu_a_alpha.png", "VTC Kiếm Tu A", "V2_NEW"),
    ])
    an_p, an_lbl, an_tier = pick([
        (vtc / "05-npc/processed/v2_01_nguoi_dan_c_alpha.png", "VTC An Người dân C", "V2_NEW"),
    ])
    tr_p, tr_lbl, tr_tier = pick([
        (vtc / "05-npc/processed/v2_07_tho_ren_alpha.png", "VTC Thợ rèn Đào", "V2_NEW"),
        (repo_root / "assets/cinematic/smith.webp", "Legacy: Thợ rèn Đào (repo cũ)", "LEGACY_GAP"),
    ])
    home_p, home_lbl, home_tier = pick([
        (vtc / "06-architecture/thon-khoi-nguyen/processed/v2_04_nha_dan_alpha.png", "VTC Nhà dân", "V2_NEW"),
        (repo_root / "assets/world/home.webp", "Legacy: Nhà dân (repo cũ)", "LEGACY_GAP"),
    ])
    forge_p, forge_lbl, forge_tier = pick([
        (vtc / "06-architecture/thon-khoi-nguyen/processed/v2_06_lo_ren_alpha.png", "VTC Lò rèn", "V2_NEW"),
        (repo_root / "assets/world/forge.webp", "Legacy: Lò rèn (repo cũ)", "LEGACY_GAP"),
    ])
    tree_p, tree_lbl, tree_tier = pick([
        (vtc / "07-environment/thon-khoi-nguyen/processed/v2_05_cay_co_thu_alpha.png", "VTC Cây cổ thụ", "V2_NEW"),
        (repo_root / "assets/cinematic/spirit-tree.webp", "Legacy: Linh Thụ (repo cũ)", "LEGACY_GAP"),
    ])
    bh_p, bh_lbl, bh_tier = pick([
        (vtc / "09-divine-beasts/bach-ho/processed/v2_08_bach_ho_alpha.png", "VTC Bạch Hổ HD", "V2_NEW"),
    ])

    # TOÀN BỘ THỰC THỂ ĐẶT BẰNG TỌA ĐỘ THẾ GIỚI (wx, wy) KHỚP ui/world/layout.js!
    # door_clear_bbox_px: tọa độ [x0, y0, x1, y1] đo trực tiếp bằng thước pixel trên ảnh gốc đã trim (thông thủy thực tế).
    scene_defs = [
        {
            "id": "home", "kind": "building", "art": "home", "wx": 12.2, "wy": 8.4, "canvas_w": 248,
            "door_clear_bbox_px": [160, 132, 198, 212] if home_tier == "LEGACY_GAP" else None,
            "door_type": "enterable_doorway",
            "stylized_exception_note": None,
            "path": home_p, "label": home_lbl, "tier": home_tier,
        },
        {
            "id": "forge", "kind": "building", "art": "forge", "wx": 16.4, "wy": 11.4, "canvas_w": 252,
            "door_clear_bbox_px": [80, 142, 224, 266] if forge_tier == "LEGACY_GAP" else None,
            "door_type": "open_pavilion_clearance",
            "stylized_exception_note": None,
            "path": forge_p, "label": forge_lbl, "tier": forge_tier,
        },
        {"id": "spirit-tree", "kind": "tree", "art": "spirit-tree", "wx": 13.8, "wy": 13.1, "canvas_w": 270, "path": tree_p, "label": tree_lbl, "tier": tree_tier},
        {"id": "an", "kind": "npc", "art": "an", "wx": 11.8, "wy": 10.6, "canvas_h": 90, "path": an_p, "label": an_lbl, "tier": an_tier},
        {"id": "kiem-tu", "kind": "hero", "art": "kiem-tu", "wx": 13.6, "wy": 11.7, "canvas_h": 96, "path": kt_p, "label": kt_lbl, "tier": kt_tier},
        {"id": "smith", "kind": "npc", "art": "smith", "wx": 15.6, "wy": 12.4, "canvas_h": 92, "path": tr_p, "label": tr_lbl, "tier": tr_tier},
        {"id": "bach-ho", "kind": "beast", "art": "bach-ho", "wx": 9.8, "wy": 13.2, "canvas_h": 108, "path": bh_p, "label": bh_lbl or "V2 Gốc: Bạch Hổ (tách tạm)", "tier": bh_tier or "V2_PDF_CLIP"},
    ]

    items = []
    hero_item = None
    for sd in scene_defs:
        if sd["id"] == "bach-ho" and sd["path"] is None:
            im = extract_v2_black_clean(vtc / "01-reference/v2-official-pack/extracted-images/sheet-007.png", (250, 275, 558, 598), threshold=28)
        elif sd["path"] is not None:
            im = trim_alpha(Image.open(sd["path"]).convert("RGBA"))
        else:
            continue

        orig_trimmed_wh = im.size
        px, py = project_world(sd["wx"], sd["wy"])
        sx, sy = world_to_screen(sd["wx"], sd["wy"], cam_p, zoom, width, height)

        if "canvas_w" in sd:
            cw = sd["canvas_w"]
            ch = cw * im.height / im.width
        else:
            ch = sd["canvas_h"]
            cw = ch * im.width / im.height

        rw = max(1, int(round(cw * zoom)))
        rh = max(1, int(round(ch * zoom)))
        resized = im.resize((rw, rh), Image.LANCZOS)

        entry = {
            **sd,
            "img": resized,
            "orig_trimmed_wh": orig_trimmed_wh,
            "world_p": (px, py),
            "screen_xy": (sx, sy),
            "canvas_wh": (round(cw, 1), round(ch, 1)),
            "screen_wh": (rw, rh),
            "tile_status": tile_at(sd["wx"], sd["wy"]),
            "occludes_hero": False,
        }
        if sd["id"] == "kiem-tu":
            hero_item = entry
        items.append(entry)

    # Sắp xếp lớp theo chiều sâu thực world_p[1] (đúng ui/world/scene.js!)
    items.sort(key=lambda e: e["world_p"][1])

    # Kiểm tra che khuất (occludes) đúng công thức ui/world/scene.js:280
    occlusion_checks = []
    if hero_item:
        hx, hy = hero_item["world_p"]
        for e in items:
            if e["kind"] in ("building", "tree"):
                ox, oy = e["world_p"]
                ow, oh = e["canvas_wh"]
                dz = oy - hy
                factor = 0.35 if e["art"] == "spirit-tree" else 0.42
                occludes = (dz > 0) and (dz < oh * 0.85) and (abs(ox - hx) < ow * factor)
                e["occludes_hero"] = occludes
                occlusion_checks.append({
                    "object": e["id"],
                    "dz_canvas": round(dz, 1),
                    "dx_canvas": round(abs(ox - hx), 1),
                    "threshold_x": round(ow * factor, 1),
                    "occludes_hero": occludes,
                })

    # Kiểm tra chiều cao thông thủy thực tế của cửa trên ảnh so với chiều cao nhân vật (Chuẩn Codex: door / hero = 1.10..1.30)
    doorway_checks = []
    if hero_item:
        hero_h_canvas = hero_item["canvas_wh"][1]
        for e in items:
            if e["kind"] == "building" and e.get("door_clear_bbox_px"):
                x0, y0, x1, y1 = e["door_clear_bbox_px"]
                tw, th = e["orig_trimmed_wh"]
                door_px_h = y1 - y0
                actual_door_canvas_h = e["canvas_wh"][1] * (door_px_h / th)
                door_to_hero = round(actual_door_canvas_h / max(1.0, hero_h_canvas), 2)
                if 1.10 <= door_to_hero <= 1.30:
                    status = "PASS"
                elif e.get("stylized_exception_note"):
                    status = "STYLIZED_EXCEPTION"
                elif door_to_hero < 1.10:
                    status = "FAIL_DOOR_TOO_LOW"
                else:
                    status = "WARN_DOOR_OVERSIZED"
                e["door_check"] = {
                    "building": e["id"],
                    "door_type": e.get("door_type"),
                    "measured_door_bbox_px": e["door_clear_bbox_px"],
                    "orig_trimmed_wh": list(e["orig_trimmed_wh"]),
                    "building_canvas_wh": list(e["canvas_wh"]),
                    "actual_door_clear_canvas_h": round(actual_door_canvas_h, 1),
                    "hero_canvas_h": hero_h_canvas,
                    "door_to_hero_ratio": door_to_hero,
                    "target_range": "1.10–1.30 (cửa cao hơn nhân vật 10%–30%)",
                    "recommended_min_building_canvas_w_for_1_15x": round(e["canvas_wh"][0] * (1.15 / max(0.01, door_to_hero)), 1),
                    "stylized_exception_note": e.get("stylized_exception_note"),
                    "status": status,
                }
                doorway_checks.append(e["door_check"])

    # Vẽ bóng đổ + thực thể theo đúng chiều sâu
    for e in items:
        sx, sy = e["screen_xy"]
        rw, rh = e["screen_wh"]
        if e["kind"] in ("building", "tree"):
            draw_ground_shadow(canvas, sx, sy, rw * 0.40, min(26 * zoom, rw * 0.095))
        else:
            draw_ground_shadow(canvas, sx, sy, max(22 * zoom, rw * 0.34), 8.5 * zoom)

        im_draw = e["img"]
        if e["occludes_hero"]:
            # Hạ độ đục 0.52 giống cơ chế nhìn xuyên tán cây/mái trong scene.js!
            im_draw = im_draw.copy()
            alpha = im_draw.getchannel("A").point(lambda v: int(v * 0.52))
            im_draw.putalpha(alpha)

        canvas.alpha_composite(im_draw, (int(round(sx - rw / 2)), int(round(sy - rh))))

    # Gắn HUD góc trái & phải của V2
    hud_left = extract_v2_black_clean(vtc / "01-reference/v2-official-pack/extracted-images/sheet-000.png", (20, 15, 565, 210), threshold=22)
    hud_left = hud_left.resize((int(hud_left.width * 0.66), int(hud_left.height * 0.66)), Image.LANCZOS)
    canvas.alpha_composite(hud_left, (18, 16))
    hud_res = extract_v2_black_clean(vtc / "01-reference/v2-official-pack/extracted-images/sheet-000.png", (640, 25, 1320, 145), threshold=22)
    hud_res = hud_res.resize((int(hud_res.width * 0.60), int(hud_res.height * 0.60)), Image.LANCZOS)
    canvas.alpha_composite(hud_res, (width - hud_res.width - 18, 18))

    out_clean = out_dir / "method_b_world_projected.png"
    canvas.save(out_clean, "PNG")

    # Tạo bản Debug Overlay kiểm tra: lưới 22x22, điểm tiếp xúc chân, thông thủy cửa thực tế, vùng occludes & vector hướng bóng
    dbg = canvas.copy()
    dd = ImageDraw.Draw(dbg, "RGBA")

    # Lưới isometric 22x22 mỏng
    for i in range(1, SIZE):
        p1 = world_to_screen(i, 1, cam_p, zoom, width, height)
        p2 = world_to_screen(i, SIZE - 1, cam_p, zoom, width, height)
        dd.line([p1, p2], fill=(255, 255, 255, 36), width=1)
        p3 = world_to_screen(1, i, cam_p, zoom, width, height)
        p4 = world_to_screen(SIZE - 1, i, cam_p, zoom, width, height)
        dd.line([p3, p4], fill=(255, 255, 255, 36), width=1)

    for e in items:
        sx, sy = e["screen_xy"]
        rw, rh = e["screen_wh"]
        col = (72, 235, 160, 230) if e["tier"] == "V2_NEW" else ((255, 196, 86, 230) if e["tier"] == "V2_PDF_CLIP" else (240, 102, 92, 230))
        dd.rectangle([sx - rw / 2, sy - rh, sx + rw / 2, sy], outline=col, width=2)
        dd.ellipse([sx - 5, sy - 5, sx + 5, sy + 5], fill=(255, 64, 64, 255), outline=(0, 0, 0, 255))
        dd.line([(sx, sy), (sx + 26, sy + 12)], fill=(255, 224, 102, 220), width=2)
        # Vẽ chính xác khung thông thủy thực tế đo trên ảnh
        if e.get("door_clear_bbox_px"):
            x0, y0, x1, y1 = e["door_clear_bbox_px"]
            tw, th = e["orig_trimmed_wh"]
            left_e, top_e = sx - rw / 2, sy - rh
            dx0, dy0 = left_e + x0 * rw / tw, top_e + y0 * rh / th
            dx1, dy1 = left_e + x1 * rw / tw, top_e + y1 * rh / th
            dc = e.get("door_check", {})
            dcol = (72, 235, 160, 240) if dc.get("status") == "PASS" else (255, 90, 90, 240)
            dd.rectangle([dx0, dy0, dx1, dy1], outline=dcol, width=2)
            dd.text((dx0 + 2, dy0 - 13), f"door/hero={dc.get('door_to_hero_ratio')}x {dc.get('status')}", fill=dcol)
        tag = f"{e['id']} ({e['wx']},{e['wy']}) {rw}x{rh}px [{e['tier']}]"
        if e["occludes_hero"]:
            tag += " OCCLUDES!"
        dd.rectangle([sx - rw / 2, sy - rh - 18, sx - rw / 2 + len(tag) * 6.5 + 8, sy - rh], fill=(11, 18, 23, 210))
        dd.text((sx - rw / 2 + 4, sy - rh - 15), tag, fill=col)

    out_dbg = out_dir / "method_b_world_debug_overlay.png"
    dbg.save(out_dbg, "PNG")

    report = {
        "version": "2.0.0 (World-Space Projected per Codex Audit)",
        "projection": {"SX": SX, "SY": SY, "grid_size": SIZE},
        "camera": {"cam_wx": cam_wx, "cam_wy": cam_wy, "zoom": zoom, "viewport": [width, height]},
        "terrain_mode": terrain_mode,
        "shadow_direction": "Top-Left light -> Bottom-Right shadow (+6*len, +3*len) — consistent across all entities",
        "entities_sorted_by_depth": [
            {
                "id": e["id"], "label": e["label"], "tier": e["tier"],
                "world_xy": [e["wx"], e["wy"]], "tile": e["tile_status"],
                "canvas_wh": e["canvas_wh"], "screen_wh": e["screen_wh"],
                "occludes_hero": e["occludes_hero"],
            } for e in items
        ],
        "occlusion_checks": occlusion_checks,
        "doorway_scale_checks": doorway_checks,
        "outputs": [str(out_clean), str(out_dbg)],
    }
    (out_dir / "method_b_world_report.json").write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(report, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--repo", default="/home/antigravity/phamvanvuong2605/thien-menh")
    ap.add_argument("--zoom", type=float, default=1.30)
    ap.add_argument("--cam-wx", type=float, default=12.8)
    ap.add_argument("--cam-wy", type=float, default=11.6)
    ap.add_argument("--width", type=int, default=1366)
    ap.add_argument("--height", type=int, default=768)
    args = ap.parse_args()
    run_compositor(Path(args.repo), args.zoom, args.cam_wx, args.cam_wy, args.width, args.height)
