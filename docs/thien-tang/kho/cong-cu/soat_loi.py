#!/usr/bin/env python3
"""Nguyên mẫu bộ soát lời nói (hồ sơ chuyển hóa HSCH-01). Luật đơn giản, chỉ để đánh dấu cho người đọc lại.
Dùng: python3 -I cong-cu/soat_loi.py <thư-mục-mã> [tệp...]   (quét chuỗi tiếng Việt trong *.js)"""
import sys, os, re, unicodedata
LUAT = {
 "R1 nói tương lai về người chơi": re.compile(r"\b(ngươi|con|người|ta)\b[^.!?]{0,40}\bsẽ\b", re.I),
 "R2 kể công nhân quả": re.compile(r"\bnhờ\b[^.!?]{0,60}\b(nên|mà|đã)\b|\bvì ngươi\b[^.!?]{0,40}\bnên\b", re.I),
 "R3 tất định, huyền học": re.compile(r"định mệnh|số mệnh|tiền định|chắc chắn sẽ|nhất định sẽ|vận mệnh đã|ứng nghiệm", re.I),
 "R4 phán đã trưởng thành": re.compile(r"\b(ngươi|con)\b (đã|vừa) (hiểu ra|ngộ ra|giác ngộ|trưởng thành|thông suốt)", re.I),
}
CHUOI = re.compile(r"(['\"`])((?:\\.|(?!\1).){12,}?)\1", re.S)
def main(goc, *tep):
    ds = tep or [os.path.join(r, f) for r, _, fs in os.walk(goc) for f in fs if f.endswith(".js") and "/dist/" not in os.path.join(r, f)]
    tong, trung = 0, []
    for p in sorted(ds):
        t = unicodedata.normalize("NFC", open(p, encoding="utf-8").read())
        for m in CHUOI.finditer(t):
            s = m.group(2)
            if not re.search(r"[ạảãáàăắằẳẵặâấầẩẫậđẹẻẽéèêếềểễệịỉĩíìọỏõóòôốồổỗộơớờởỡợụủũúùưứừửữựỵỷỹýỳ]", s, re.I): continue
            tong += 1
            for ten, r in LUAT.items():
                if r.search(s):
                    dong = t.count("\n", 0, m.start()) + 1
                    trung.append((ten, os.path.relpath(p, goc), dong, s[:160].replace("\n", " ")))
    print(f"Đã quét {tong} chuỗi tiếng Việt. Đánh dấu {len(trung)} lần.")
    from collections import Counter
    for k, v in Counter(x[0] for x in trung).items(): print(f"  {k}: {v}")
    for ten, p, d, s in trung: print(f"- [{ten}] {p}:{d} :: {s}")
if __name__ == "__main__": main(*sys.argv[1:])
