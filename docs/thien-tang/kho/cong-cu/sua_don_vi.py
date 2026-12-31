#!/usr/bin/env python3
"""Sửa một đơn vị mà không phá luật không ghi đè: mọi thay đổi tự thêm một dòng lich_su.
  python3 -I cong-cu/sua_don_vi.py <kho> <id> --boi "Tên tác nhân" --su-kien "Vì sao" [--dat khoa.con=GIA_TRI_YAML ...] [--them-lien-he ID:quan_he ...]
Ví dụ: --dat do_tin_cay.muc=vua --dat 'phe_duyet.nguon_goc={xac_minh: van-ban-da-merge, nguon_phat_ngon: "main:GAME_VISION.md"}'
Không xóa trường, không xóa lịch sử, không đổi id."""
import sys, os, re, argparse, datetime, yaml

def main():
    a = argparse.ArgumentParser()
    a.add_argument("kho"); a.add_argument("id")
    a.add_argument("--boi", required=True); a.add_argument("--su-kien", required=True)
    a.add_argument("--dat", action="append", default=[]); a.add_argument("--them-lien-he", action="append", default=[])
    a.add_argument("--noi", action="append", default=[], help="khoa=GIA_TRI_YAML: nối một mục vào danh sách")
    a.add_argument("--ngay", default=datetime.date.today().isoformat())
    g = a.parse_args()
    p = os.path.join(g.kho, "don-vi", g.id + ".md")
    t = open(p, encoding="utf-8").read()
    m = re.match(r"^---\n(.*?)\n---\n?(.*)$", t, re.S)
    y, than = yaml.safe_load(m.group(1)), m.group(2)
    doi = []
    for kv in g.dat:
        k, v = kv.split("=", 1)
        if k in ("id", "lich_su"): sys.exit("Không được đặt id hay lich_su")
        o = y; ks = k.split(".")
        for kk in ks[:-1]: o = o.setdefault(kk, {})
        cu = o.get(ks[-1]); o[ks[-1]] = yaml.safe_load(v)
        tom = lambda x: (repr(x)[:120] + "…") if len(repr(x)) > 120 else repr(x)
        if isinstance(cu, list) and isinstance(o[ks[-1]], list) and o[ks[-1]][:len(cu)] == cu:
            doi.append(f"{k}: thêm {len(o[ks[-1]]) - len(cu)} mục")
        else:
            doi.append(f"{k}: {tom(cu)} → {tom(o[ks[-1]])}")
    for kv in g.noi:
        k, v = kv.split("=", 1)
        if k in ("id", "lich_su"): sys.exit("Không được nối vào id hay lich_su")
        o = y; ks = k.split(".")
        for kk in ks[:-1]: o = o.setdefault(kk, {})
        o.setdefault(ks[-1], []); o[ks[-1]].append(yaml.safe_load(v)); doi.append(f"{k}: thêm 1 mục")
    for lh in g.them_lien_he:
        i, q = lh.split(":", 1); y.setdefault("lien_he", []); y["lien_he"].append({"id": i, "quan_he": q}); doi.append(f"thêm liên hệ {q} → {i}")
    y["lich_su"].append({"ngay": g.ngay, "su_kien": g.su_kien + (" | " + "; ".join(doi) if doi else ""), "boi": g.boi})
    dau = yaml.safe_dump(y, allow_unicode=True, sort_keys=False, width=110)
    open(p, "w", encoding="utf-8").write("---\n" + dau + "---\n" + than)
    print("Đã sửa", g.id, "·", "; ".join(doi) or "chỉ thêm lịch sử")

if __name__ == "__main__": main()
