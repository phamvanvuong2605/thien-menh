#!/usr/bin/env python3
"""
Công cụ Kiểm toán Tài sản Mỹ thuật — Vạn Tượng Các 01 (Thiên Mệnh)
Hỗ trợ hai chế độ:
1. Kiểm toán trực tiếp kho tài sản hiện hành trong repo (`assets/` + `design/concepts/`).
2. Kiểm toán bộ tài sản V2 (`Tu_Tien_Thien_Menh_Config_v2.json` + 13 bảng PNG) khi được cung cấp.
"""
import argparse
import hashlib
import json
import os
from pathlib import Path
from PIL import Image

IMAGE_EXTS = {'.png', '.webp', '.jpg', '.jpeg'}


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open('rb') as f:
        for chunk in iter(lambda: f.read(65536), b''):
            h.update(chunk)
    return h.hexdigest()[:16]


def analyze_image(path: Path):
    with Image.open(path) as im:
        w, h = im.size
        mode = im.mode
        has_alpha = 'A' in mode
        rgba = im.convert('RGBA')
        px = rgba.load()

        # Kiểm tra nền đen đặc ở 4 góc và mép ảnh (lỗi phổ biến khi tách nền chưa xong)
        corners = [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)]
        black_opaque_corners = 0
        transparent_corners = 0
        for cx, cy in corners:
            r, g, b, a = px[cx, cy]
            if a < 10:
                transparent_corners += 1
            elif r < 15 and g < 15 and b < 15:
                black_opaque_corners += 1

        border_opaque = 0
        border_total = 0
        for x in range(w):
            for y in (0, h - 1):
                border_total += 1
                if px[x, y][3] > 15:
                    border_opaque += 1
        for y in range(h):
            for x in (0, w - 1):
                border_total += 1
                if px[x, y][3] > 15:
                    border_opaque += 1

        # Tính vùng hữu dụng theo kênh alpha
        alpha_band = rgba.getchannel('A')
        bbox = alpha_band.getbbox()
        amin, amax = alpha_band.getextrema()

        # Ước lượng tỷ lệ pixel thực sự trong suốt
        hist = alpha_band.histogram()
        total_px = w * h
        transparent_pct = round(100.0 * sum(hist[:10]) / max(1, total_px), 2)
        semi_alpha_pct = round(100.0 * sum(hist[10:245]) / max(1, total_px), 2)

        return {
            'width': w,
            'height': h,
            'mode': mode,
            'has_alpha_channel': has_alpha,
            'has_real_transparency': amin < 10,
            'transparent_pct': transparent_pct,
            'semi_alpha_pct': semi_alpha_pct,
            'border_opaque_pct': round(100.0 * border_opaque / max(1, border_total), 2),
            'black_opaque_corners': black_opaque_corners,
            'transparent_corners': transparent_corners,
            'useful_bbox': list(bbox) if bbox else None,
        }


def classify_current_asset(rel: str, info: dict) -> tuple[str, list[str]]:
    """Phân loại sơ bộ A/B/C/D/E dựa trên tiêu chí kỹ thuật khách quan + nhóm tài sản."""
    issues = []
    if info.get('ext') not in IMAGE_EXTS:
        return 'A', ['Tệp vector/font không thuộc nhóm ảnh raster']

    w, h = info['width'], info['height']
    is_bg = any(k in rel for k in [
        'valley.webp', 'khoi-nguyen', 'tay-linh', 'atlas.webp', 'character-hall',
        'vista.webp', 'moss', 'stone', 'water-quilt', 'cliff.webp',
        'arena.webp', 'arena-benchmark.webp', 'forest.webp', 'trail.webp',
        'thon-khoi-nguyen.webp'
    ])
    is_portrait = 'portrait' in rel
    is_atlas = any(k in rel for k in [
        'motion/', 'grove/', 'sword/teal-combat', 'sword/teal-flash',
        'sword/teal-motion', 'sword/teal-world', 'cultivator/'
    ]) and not is_bg and not is_portrait

    if not is_bg and not info['has_real_transparency']:
        issues.append('Thiếu kênh alpha thật / nền đặc')
    if not is_bg and info['black_opaque_corners'] >= 2:
        issues.append('Nền đen đặc ở góc')
    if not is_bg and not is_portrait and info['border_opaque_pct'] > 3.0:
        issues.append(f"Chạm mép khung ({info['border_opaque_pct']}%) — nguy cơ bị cắt tóc/vũ khí/vạt áo")
    if w < 256 and h < 256 and not is_portrait:
        issues.append(f'Độ phân giải thấp ({w}x{h})')
    if is_atlas and w > 1200 and h > 300:
        # Kiểm tra độ lệch khung đơn giản: cảnh báo cần đối chiếu cắt ô
        issues.append('Atlas nhiều khung — cần kiểm định đồng nhất danh tính và rìa cắt từng ô')

    if 'design/concepts/' in rel or rel in ('valley.webp', 'art/khoi-nguyen.webp', 'art/tay-linh.webp'):
        return 'D', issues + ['Phù hợp làm ảnh tham chiếu mỹ thuật/bố cục hơn là lớp tách rời runtime']
    if rel.startswith('world/') and w <= 390:
        return 'C', issues + ['Công trình độ phân giải thấp (<=390px), thiếu trạng thái ngày/đêm và lớp tách mái/cửa']
    if rel.startswith('sword/teal-combat') or rel.startswith('grove/'):
        if issues:
            return 'B', issues
        return 'A', ['Đạt điều kiện hiển thị hiện hành; cần bản nguồn độ phân giải cao ở Vạn Tượng Các']
    if issues:
        return ('C' if len(issues) >= 2 and not is_portrait else 'B'), issues
    return 'A', ['Đủ điều kiện sử dụng kỹ thuật hiện hành']


def audit_repo_assets(repo_root: Path, out_json: Path):
    targets = [repo_root / 'assets', repo_root / 'design' / 'concepts']
    records = []
    summary = {'A': 0, 'B': 0, 'C': 0, 'D': 0, 'E': 0}
    for base in targets:
        if not base.exists():
            continue
        for dp, _, files in os.walk(base):
            for fname in sorted(files):
                fpath = Path(dp) / fname
                rel = str(fpath.relative_to(repo_root))
                ext = fpath.suffix.lower()
                rec = {
                    'path': rel,
                    'group': rel.split('/')[1] if rel.startswith('assets/') and rel.count('/') >= 2 else rel.split('/')[0],
                    'ext': ext,
                    'bytes': fpath.stat().st_size,
                    'sha256_16': sha256_file(fpath),
                }
                if ext in IMAGE_EXTS:
                    rec.update(analyze_image(fpath))
                grade, notes = classify_current_asset(rel, rec)
                rec['grade'] = grade
                rec['notes'] = notes
                summary[grade] += 1
                records.append(rec)

    payload = {
        'audit_target': 'Thiên Mệnh repo current assets (main baseline)',
        'v2_pack_status': {
            'pdf_found': False,
            'config_v2_json_found': False,
            'v2_13_png_sheets_found': False,
            'note': 'Tu_Tien_Thien_Menh_Full_Asset_Pack_v2.pdf, Tu_Tien_Thien_Menh_Config_v2.json và 13 bảng PNG gốc V2 không có trong workspace/repo. Chạy script với --v2-config và --v2-dir ngay khi tệp được cung cấp.'
        },
        'total_files': len(records),
        'grade_summary': summary,
        'records': records,
    }
    out_json.parent.mkdir(parents=True, exist_ok=True)
    out_json.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding='utf-8')
    print(f"Audited {len(records)} files -> {out_json}")
    print("Summary:", json.dumps(summary))


def audit_v2_pack(config_path: Path, png_dir: Path, out_json: Path):
    cfg = json.loads(config_path.read_text(encoding='utf-8'))
    results = []
    sheets = cfg if isinstance(cfg, list) else cfg.get('sheets') or cfg.get('assets') or cfg.get('tables') or []
    if isinstance(sheets, dict):
        sheets = [{'id': k, **v} if isinstance(v, dict) else {'id': k, 'file': v} for k, v in sheets.items()]

    for entry in sheets:
        fname = entry.get('file') or entry.get('filename') or entry.get('path') or f"{entry.get('id', 'unknown')}.png"
        p = png_dir / fname
        if not p.exists():
            results.append({'entry': entry, 'exists': False, 'grade': 'E', 'issues': ['Thiếu tệp PNG gốc']})
            continue
        info = analyze_image(p)
        issues = []
        if info['black_opaque_corners'] >= 2 and not info['has_real_transparency']:
            issues.append('Nền đen đặc — cần tách nền hoặc vẽ lại')
        cols = entry.get('cols') or entry.get('columns')
        rows = entry.get('rows')
        if cols and rows:
            if info['width'] % cols != 0 or info['height'] % rows != 0:
                issues.append(f"Kích thước {info['width']}x{info['height']} không chia hết cho lưới {cols}x{rows}")
            # Kiểm tra chồng lấn đường cắt lưới (pixel không trong suốt cắt ngang ranh giới ô)
            with Image.open(p).convert('RGBA') as im:
                a = im.getchannel('A').load()
                cw, ch = info['width'] // cols, info['height'] // rows
                seam_hits = 0
                for c in range(1, cols):
                    x = c * cw
                    for y in range(info['height']):
                        if a[x, y] > 20:
                            seam_hits += 1
                for r in range(1, rows):
                    y = r * ch
                    for x in range(info['width']):
                        if a[x, y] > 20:
                            seam_hits += 1
                if seam_hits > 0:
                    issues.append(f'Phát hiện {seam_hits} pixel đè lên ranh giới cắt lưới — sai lệch khoảng cách hoặc chồng lấn')
        grade = 'A' if not issues else ('C' if len(issues) >= 2 else 'B')
        results.append({'entry': entry, 'exists': True, 'info': info, 'grade': grade, 'issues': issues})

    out_json.parent.mkdir(parents=True, exist_ok=True)
    out_json.write_text(json.dumps({'config': str(config_path), 'results': results}, ensure_ascii=False, indent=2), encoding='utf-8')
    print(f"V2 audit done: {len(results)} sheets -> {out_json}")


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--repo', default='/home/antigravity/phamvanvuong2605/thien-menh')
    ap.add_argument('--out', default='van-tuong-cac/20-quality-review/v2-audit/repo_assets_audit.json')
    ap.add_argument('--v2-config')
    ap.add_argument('--v2-dir')
    args = ap.parse_args()
    if args.v2_config and args.v2_dir:
        audit_v2_pack(Path(args.v2_config), Path(args.v2_dir), Path(args.out))
    else:
        audit_repo_assets(Path(args.repo), Path(args.out))
