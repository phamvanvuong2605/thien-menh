#!/usr/bin/env python3
"""
Công cụ Quản lý Kho Tài sản & Manifest — Vạn Tượng Các 01 (Thiên Mệnh)
- Chuẩn hóa 18 trường bắt buộc theo Quy chuẩn Kỹ thuật (Mục XV).
- Tự đo kích thước, dung lượng, SHA-256, alpha, vùng hữu dụng từ tệp ảnh thực tế.
- Kiểm tra trùng lặp (hash) và kiểm định trạng thái phê duyệt (chỉ chủ dự án mới đặt APPROVED).
- Xuất `van-tuong-cac/19-manifests/catalog.json` và `van-tuong-cac/viewer/catalog-data.js` cho Thư viện xem trước HTML.
"""
import hashlib
import json
from pathlib import Path
from PIL import Image

REQUIRED_FIELDS = [
    'asset_id', 'name_vi', 'group', 'version', 'purpose',
    'reference_images', 'actual_model', 'production_prompt',
    'dimensions', 'camera_angle', 'anchor', 'useful_bbox',
    'scale_spec', 'layers', 'status', 'relations',
    'qa_result', 'integration_readiness'
]
ALLOWED_STATUS = {'REFERENCE', 'EXPERIMENTAL', 'CANDIDATE', 'APPROVED', 'INTEGRATED', 'REJECTED'}


def inspect_image(p: Path):
    if not p.exists():
        return None
    h = hashlib.sha256(p.read_bytes()).hexdigest()[:16]
    size_bytes = p.stat().st_size
    with Image.open(p) as im:
        w, h_px = im.size
        mode = im.mode
        has_alpha = 'A' in mode
        bbox = None
        has_real_alpha = False
        if has_alpha:
            a = im.getchannel('A')
            amin, _ = a.getextrema()
            has_real_alpha = amin < 10
            bbox = list(a.getbbox()) if a.getbbox() else None
        return {
            'width': w,
            'height': h_px,
            'mode': mode,
            'has_alpha': has_alpha,
            'has_real_alpha': has_real_alpha,
            'useful_bbox': bbox,
            'bytes': size_bytes,
            'sha256_16': h,
        }


def build_catalog(root: Path):
    manifest_path = root / '19-manifests' / 'assets-registry.json'
    if not manifest_path.exists():
        raise SystemExit(f'Missing {manifest_path}')
    registry = json.loads(manifest_path.read_text(encoding='utf-8'))
    assets = registry.get('assets', [])
    hashes = {}
    warnings = []
    enriched = []

    for item in assets:
        # Kiểm tra đủ trường và trạng thái hợp lệ
        if item.get('status') not in ALLOWED_STATUS:
            warnings.append(f"{item.get('asset_id')}: trạng thái không hợp lệ '{item.get('status')}'")
        if item.get('status') == 'APPROVED':
            warnings.append(f"{item.get('asset_id')}: CẢNH BÁO — trạng thái APPROVED chỉ do chủ dự án xác nhận")

        orig_rel = item.get('original_path')
        proc_rel = item.get('processed_path')
        orig_info = inspect_image(root / orig_rel) if orig_rel else None
        proc_info = inspect_image(root / proc_rel) if proc_rel else None

        active_info = proc_info or orig_info
        if active_info:
            item['dimensions'] = f"{active_info['width']}x{active_info['height']}"
            if active_info.get('useful_bbox'):
                item['useful_bbox'] = active_info['useful_bbox']
            item['file_meta'] = {
                'original': orig_info,
                'processed': proc_info,
            }
            if orig_info:
                h = orig_info['sha256_16']
                if h in hashes:
                    warnings.append(f"Trùng ảnh gốc SHA256={h}: {item['asset_id']} vs {hashes[h]}")
                else:
                    hashes[h] = item['asset_id']
        else:
            warnings.append(f"{item.get('asset_id')}: không tìm thấy tệp ảnh trên đĩa")

        missing = [f for f in REQUIRED_FIELDS if f not in item]
        if missing:
            warnings.append(f"{item.get('asset_id')}: thiếu trường {missing}")

        enriched.append(item)

    total_bytes = sum(
        (x.get('file_meta', {}).get('original', {}) or {}).get('bytes', 0)
        + (x.get('file_meta', {}).get('processed', {}) or {}).get('bytes', 0)
        for x in enriched
    )
    catalog = {
        'project': 'Vạn Tượng Các 01 · Thiên Mệnh',
        'schema_version': '1.0.0',
        'total_assets': len(enriched),
        'total_bytes': total_bytes,
        'status_counts': {st: sum(1 for a in enriched if a.get('status') == st) for st in sorted(ALLOWED_STATUS)},
        'warnings': warnings,
        'assets': enriched,
    }
    out_json = root / '19-manifests' / 'catalog.json'
    out_json.write_text(json.dumps(catalog, ensure_ascii=False, indent=2), encoding='utf-8')

    # Ghi dạng JS tĩnh để thư viện HTML mở trực tiếp bằng file:// trên PC không bị lỗi CORS!
    viewer_data = root / 'viewer' / 'catalog-data.js'
    viewer_data.write_text(
        'window.VTC_CATALOG = ' + json.dumps(catalog, ensure_ascii=False, indent=2) + ';\n',
        encoding='utf-8'
    )
    print(f"Built catalog: {len(enriched)} assets, {round(total_bytes/1024/1024, 2)} MB, {len(warnings)} warnings")
    for w in warnings[:20]:
        print("  WARN:", w)


if __name__ == '__main__':
    build_catalog(Path('/home/antigravity/phamvanvuong2605/thien-menh/van-tuong-cac'))
