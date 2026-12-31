#!/usr/bin/env python3
"""
Công cụ Đóng gói & Kiểm định Chất lượng Alpha/Dung lượng cho Codex — Vạn Tượng Các 01
- Kiểm tra kênh alpha thực tế (halo sáng, chạm biên, độ trong suốt), sinh ảnh mặt nạ alpha đen-trắng để soi lỗi.
- Xuất gói thử nghiệm WebP tối ưu (q90 & kích thước chuẩn gameplay 2x retina) vào `21-codex-handover/packages/`.
- Không bao giờ chạm vào thư mục `assets/` của sản phẩm `main`.
"""
import json
from pathlib import Path
from PIL import Image


def inspect_alpha_quality(png_path: Path, mask_out: Path) -> dict:
    with Image.open(png_path) as im:
        rgba = im.convert("RGBA")
        w, h = rgba.size
        a = rgba.getchannel("A")
        # Lưu ảnh mặt nạ alpha để viewer soi trực tiếp
        mask_out.parent.mkdir(parents=True, exist_ok=True)
        a.save(mask_out, "PNG")

        px = rgba.load()
        semi_bright = 0
        semi_total = 0
        border_opaque = 0
        for y in range(h):
            for x in range(w):
                r, g, b, al = px[x, y]
                if 10 < al < 230:
                    semi_total += 1
                    if r > 220 and g > 220 and b > 220:
                        semi_bright += 1
                if (x in (0, w - 1) or y in (0, h - 1)) and al > 15:
                    border_opaque += 1

        bbox = a.getbbox()
        useful_w = (bbox[2] - bbox[0]) if bbox else 0
        useful_h = (bbox[3] - bbox[1]) if bbox else 0
        anchor_x = round(((bbox[0] + bbox[2]) / 2) / w, 4) if bbox else 0.5
        anchor_y = round(bbox[3] / h, 4) if bbox else 1.0

        return {
            "width": w,
            "height": h,
            "png_bytes": png_path.stat().st_size,
            "useful_bbox": list(bbox) if bbox else None,
            "useful_size": [useful_w, useful_h],
            "anchor_canvas_2d": [anchor_x, anchor_y],
            "border_clipping_px": border_opaque,
            "semi_alpha_px": semi_total,
            "bright_halo_ratio_pct": round(100.0 * semi_bright / max(1, semi_total), 2),
            "alpha_mask_path": str(mask_out),
        }


def package_for_codex(vtc_root: Path):
    pkg_dir = vtc_root / "21-codex-handover/packages"
    mask_dir = vtc_root / "20-quality-review/alpha-masks"
    pkg_dir.mkdir(parents=True, exist_ok=True)
    mask_dir.mkdir(parents=True, exist_ok=True)

    targets = [
        ("VTC-CHR-KT-001A", "kiem-tu-a", vtc_root / "02-characters/kiem-tu/processed/v2_03_kiem_tu_a_alpha.png", 96),
        ("VTC-NPC-AN-001C", "nguoi-dan-an-c", vtc_root / "05-npc/processed/v2_01_nguoi_dan_c_alpha.png", 88),
    ]

    results = []
    for asset_id, slug, png_path, canvas_h in targets:
        if not png_path.exists():
            continue
        qa = inspect_alpha_quality(png_path, mask_dir / f"{slug}_mask.png")
        with Image.open(png_path).convert("RGBA") as im:
            bbox = im.getchannel("A").getbbox()
            trimmed = im.crop(bbox) if bbox else im

            # Bản nguồn đầy đủ nén WebP q92
            full_webp = pkg_dir / f"{slug}-hd.webp"
            trimmed.save(full_webp, "WEBP", quality=92, method=6)

            # Bản tối ưu runtime (chiều cao 364px khớp đúng ô 280x364 của ui/world/actors.js, đủ nét cho zoom 2.5x retina)
            rt_h = 364
            rt_w = max(1, int(round(trimmed.width * rt_h / trimmed.height)))
            rt_im = trimmed.resize((rt_w, rt_h), Image.LANCZOS)
            rt_webp = pkg_dir / f"{slug}-runtime-364h.webp"
            rt_im.save(rt_webp, "WEBP", quality=90, method=6)

        qa.update({
            "asset_id": asset_id,
            "slug": slug,
            "recommended_canvas_height_units": canvas_h,
            "screen_height_at_zoom_1_30_px": round(canvas_h * 1.30),
            "hd_webp_bytes": full_webp.stat().st_size,
            "runtime_364h_webp_bytes": rt_webp.stat().st_size,
            "runtime_size_reduction_pct": round(100.0 * (1 - rt_webp.stat().st_size / qa["png_bytes"]), 2),
        })
        results.append(qa)

    out_manifest = pkg_dir / "codex-sprites-manifest.json"
    out_manifest.write_text(json.dumps({
        "coordinate_system": "HTML5 Canvas 2D (Top-Left Origin, bottom-center draw offset -w/2, -h)",
        "village_default_zoom": 1.30,
        "status": "CANDIDATE_PACKAGING_TEST (Not yet APPROVED for main)",
        "sprites": results,
    }, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(results, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    package_for_codex(Path("/home/antigravity/phamvanvuong2605/thien-menh/van-tuong-cac"))
