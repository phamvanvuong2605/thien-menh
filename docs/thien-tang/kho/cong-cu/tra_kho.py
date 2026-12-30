#!/usr/bin/env python3
"""Tra kho Thiên Tàng, không cần thư viện ngoài ngoài pyyaml.
  python3 -I cong-cu/tra_kho.py <kho> tim "từ khóa" [thêm từ...]      xếp đơn vị theo số từ khớp
  python3 -I cong-cu/tra_kho.py <kho> xem TT-LT-003                     in đơn vị và các đơn vị liền kề
  python3 -I cong-cu/tra_kho.py <kho> loc phe_duyet=da-duyet loai=mau-thuan   lọc theo trường
"""
import sys, os, re, yaml, unicodedata

def chuan(s): return unicodedata.normalize("NFC", s).lower()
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
    return f"{y['id']} · {y['ten']} · {y['loai']} · tin cậy {y['do_tin_cay']['muc']} · {y['phe_duyet']['trang_thai']}"
def main():
    kho, lenh, *thamso = sys.argv[1:]
    d = nap(kho)
    if lenh == "tim":
        tu = [chuan(x) for x in " ".join(thamso).split()]
        kq = []
        for i, (y, b, t) in d.items():
            tt = chuan(t); diem = sum(tt.count(w) for w in tu) + 5 * sum(w in chuan(y["ten"]) for w in tu)
            phu = sum(w in tt for w in tu)
            if phu: kq.append((phu, diem, i))
        for phu, diem, i in sorted(kq, reverse=True)[:12]:
            print(f"[{phu}/{len(tu)} từ, {diem} lần] " + dong(d[i][0]))
    elif lenh == "xem":
        y, b, t = d[thamso[0]]; print(t)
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
