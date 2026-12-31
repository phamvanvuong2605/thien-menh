#!/usr/bin/env python3
"""Tra kho Thiên Tàng, không cần thư viện ngoài ngoài pyyaml.
  python3 -I cong-cu/tra_kho.py <kho> tim "từ khóa" [thêm từ...]      xếp đơn vị theo số từ khớp
  python3 -I cong-cu/tra_kho.py <kho> tim "cụm từ nguyên văn"          cụm trong ngoặc được cộng điểm khi khớp liền
  python3 -I cong-cu/tra_kho.py <kho> xem TT-LT-003                     in đơn vị và các đơn vị liền kề
  python3 -I cong-cu/tra_kho.py <kho> xem TT-LT-003 gon                 bản gọn: luận điểm, nguồn, phản chứng, phê duyệt (bỏ lịch sử)
Tìm không phân biệt dấu: "luyen khi" khớp "Luyện Khí" (điểm thấp hơn khớp có dấu).
  python3 -I cong-cu/tra_kho.py <kho> loc phe_duyet=da-duyet loai=mau-thuan   lọc theo trường
"""
import sys, os, re, yaml, unicodedata

def chuan(s): return unicodedata.normalize("NFC", s).lower()
def bodau(s):
    s = unicodedata.normalize("NFD", chuan(s)).replace("đ", "d")
    return "".join(c for c in s if unicodedata.category(c) != "Mn")
def doc(p):
    t = open(p, encoding="utf-8").read()
    m = re.match(r"^---\n(.*?)\n---\n?(.*)$", t, re.S)
    return yaml.safe_load(m.group(1)), m.group(2), t
def nap(kho):
    d = {}
    for f in sorted(os.listdir(os.path.join(kho, "don-vi"))):
        if f.endswith(".md"):
            y, b, t = doc(os.path.join(kho, "don-vi", f)); d[y["id"]] = (y, b, t)
    return d
def dong(y):
    them = f" · LỖI THỜI, xem {y['thay_the_boi']}" if y.get("thay_the_boi") else ""
    if y.get("don_vi_chinh"): them += f" · bản chính là {y['don_vi_chinh']}"
    return f"{y['id']} · {y['ten']} · {y['loai']} · tin cậy {y['do_tin_cay']['muc']} · {y['phe_duyet']['trang_thai']}{them}"
def main():
    kho, lenh, *thamso = sys.argv[1:]
    d = nap(kho)
    if lenh == "tim":
        cum = [chuan(x) for x in thamso if " " in x.strip()]
        tu = [chuan(x) for x in " ".join(thamso).split()]
        kq = []
        for i, (y, b, t) in d.items():
            tt = chuan(t); kd = bodau(t)
            diem = sum(tt.count(w) for w in tu) + 5 * sum(w in chuan(y["ten"]) for w in tu)
            diem += sum(kd.count(bodau(w)) for w in tu) // 2
            diem += 20 * sum(tt.count(c) for c in cum) + 10 * sum(kd.count(bodau(c)) for c in cum)
            phu = sum((w in tt) or (bodau(w) in kd) for w in tu)
            if y.get("thay_the_boi"): diem //= 3
            if phu: kq.append((phu, diem, i))
        for phu, diem, i in sorted(kq, reverse=True)[:12]:
            print(f"[{phu}/{len(tu)} từ, {diem} lần] " + dong(d[i][0]))
    elif lenh == "xem":
        y, b, t = d[thamso[0]]
        if len(thamso) > 1 and thamso[1] == "gon":
            print(dong(y)); print("Luận điểm:", " ".join(str(y.get("luan_diem","")).split()))
            print("Phạm vi:", " ".join(str(y.get("pham_vi","")).split()))
            for n in y.get("nguon") or []: print("  nguồn:", n.get("ref"), n.get("commit",""), n.get("pr",""))
            for n in y.get("bang_chung") or []: print(f"  bằng chứng [{n.get('kieu')}]:", " ".join(str(n.get("mo_ta","")).split())[:220])
            for n in y.get("phan_chung") or []: print("  phản chứng:", " ".join(str(n).split()))
            pd = y["phe_duyet"]; ng = pd.get("nguon_goc") or {}
            print("Phê duyệt:", pd["trang_thai"], "· xác minh:", ng.get("xac_minh","(không ghi)"), "·", " ".join(str(pd.get("bang_chung","")).split())[:300])
            print("Chưa biết:", " ".join(str(y["do_tin_cay"].get("chua_biet","")).split()))
            print(f"Lịch sử: {len(y.get('lich_su') or [])} mục (xem đủ: bỏ chữ gon)")
        else: print(t)
        print("\n--- Liền kề ---")
        for l in y.get("lien_he") or []:
            if l["id"] in d: print(f"→ {l['quan_he']}: " + dong(d[l["id"]][0]))
        for j, (y2, _, _) in d.items():
            for l in y2.get("lien_he") or []:
                if l["id"] == y["id"]: print(f"← {l['quan_he']}: " + dong(y2))
    elif lenh == "loc":
        dk = [x.split("=", 1) for x in thamso]
        def lay(y, k):
            for p in k.split("."): y = (y or {}).get(p) if isinstance(y, dict) else None
            return y
        for i, (y, _, _) in d.items():
            if all(str(lay(y, k) if "." in k else (y.get(k) if k not in ("phe_duyet","tin_cay") else (y["phe_duyet"]["trang_thai"] if k=="phe_duyet" else y["do_tin_cay"]["muc"]))) == v for k, v in dk):
                print(dong(y))
if __name__ == "__main__": main()
