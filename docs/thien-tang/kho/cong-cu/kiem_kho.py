#!/usr/bin/env python3
"""Kiểm kho Thiên Tàng và sinh chỉ mục.
Dùng: python3 -I cong-cu/kiem_kho.py <thư-mục-kho>
Sinh: chi-muc.json (máy đọc), CHI_MUC.md (người đọc), BAN_DO_LIEN_KET.md.
Nếu đã có chi-muc.json cũ: báo đơn vị biến mất (vi phạm luật không ghi đè) và lich_su bị rút ngắn."""
import sys, os, json, re, datetime, hashlib
import yaml

LOAI = {"khoa-hoc","gia-thuyet","quyet-dinh-thiet-ke","tu-tuong","phat-hien","bai-hoc","mau-thuan"}
KIEU = {"nguoi-that","mo-phong","ai-cham-ai","tai-lieu-khoa-hoc","kiem-lai","tu-thuat"}
MUC = {"cao","vua","thap","chua-danh-gia"}
PD = {"da-duyet","dinh-huong","de-xuat","bao-luu","bi-bac","loi-thoi"}
QH = {"ke-thua","ho-tro","mau-thuan","trung-lap","cung-ten-khac-nghia","lam-ro","thay-the","giai-quyet"}
XM = {"truc-tiep-cua-vuong","vuong-xac-nhan-trong-kenh","thuat-lai-chua-kiem","ai-trong-uy-quyen","de-xuat-ai","van-ban-da-merge"}
TH = {"main","nhanh","ngoai-git","khong"}
KIEU_MANH = {"nguoi-that","kiem-lai"}
BUOC = ["id","ten","loai","luan_diem","nguon","bang_chung","phan_chung","pham_vi","do_tin_cay","phe_duyet","lich_su"]
ID_RE = re.compile(r"^TT-(LD|LT|TD|HD|KM|TC|TCO|GCL|VD|TG|SM|TT)-\d{3}$")

def bam(d):
    s = json.dumps([d.get("luan_diem"), [n.get("ref") for n in d.get("nguon") or []], (d.get("phe_duyet") or {}).get("trang_thai"), (d.get("do_tin_cay") or {}).get("muc")], ensure_ascii=False)
    return hashlib.sha256(s.encode()).hexdigest()[:16]

def doc(path):
    t = open(path, encoding="utf-8").read()
    m = re.match(r"^---\n(.*?)\n---\n?(.*)$", t, re.S)
    if not m: raise ValueError("thiếu phần đầu YAML")
    return yaml.safe_load(m.group(1)), m.group(2)

def main(kho):
    dv_dir = os.path.join(kho, "don-vi")
    loi, canh, dv = [], [], {}
    for f in sorted(os.listdir(dv_dir)):
        if not f.endswith(".md"): continue
        p = os.path.join(dv_dir, f)
        try: d, than = doc(p)
        except Exception as e: loi.append(f"{f}: {e}"); continue
        for k in BUOC:
            if k not in d: loi.append(f"{f}: thiếu `{k}`")
        i = d.get("id", "")
        if not ID_RE.match(str(i)): loi.append(f"{f}: id sai dạng `{i}`")
        if f != f"{i}.md": loi.append(f"{f}: tên tệp phải là {i}.md")
        if i in dv: loi.append(f"{f}: trùng id {i}")
        if d.get("loai") not in LOAI: loi.append(f"{i}: loai `{d.get('loai')}` không hợp lệ")
        if not d.get("nguon"): loi.append(f"{i}: không có nguồn (luật 2)")
        for b in d.get("bang_chung") or []:
            if b.get("kieu") not in KIEU: loi.append(f"{i}: kiểu bằng chứng `{b.get('kieu')}` không hợp lệ")
        dt = d.get("do_tin_cay") or {}
        if dt.get("muc") not in MUC: loi.append(f"{i}: do_tin_cay.muc không hợp lệ")
        pd = d.get("phe_duyet") or {}
        if pd.get("trang_thai") not in PD: loi.append(f"{i}: phe_duyet.trang_thai không hợp lệ")
        if pd.get("trang_thai") in ("da-duyet","dinh-huong") and not pd.get("bang_chung"):
            loi.append(f"{i}: phê duyệt `{pd.get('trang_thai')}` mà không có bằng chứng (luật 3)")
        if d.get("loai") == "tu-tuong" and pd.get("trang_thai") != "da-duyet":
            loi.append(f"{i}: loai tu-tuong nhưng chưa da-duyet (luật 5)")
        kieus = {b.get("kieu") for b in d.get("bang_chung") or []}
        if dt.get("muc") == "cao" and d.get("loai") in ("khoa-hoc","gia-thuyet","phat-hien","bai-hoc") and not (kieus & KIEU_MANH) and not ({"tai-lieu-khoa-hoc"} <= kieus and "kiem-lai" in kieus):
            loi.append(f"{i}: độ tin cậy cao nhưng không có bằng chứng người thật hay kiểm lại (thang tin cậy v0.2)")
        ng = pd.get("nguon_goc")
        if ng is not None:
            if ng.get("xac_minh") not in XM: loi.append(f"{i}: nguon_goc.xac_minh `{ng.get('xac_minh')}` không hợp lệ")
            if not ng.get("nguon_phat_ngon"): loi.append(f"{i}: nguon_goc thiếu nguon_phat_ngon")
        elif pd.get("trang_thai") in ("da-duyet","dinh-huong"):
            loi.append(f"{i}: phê duyệt `{pd.get('trang_thai')}` chưa ghi nguon_goc (khuôn v0.2, TT-TT-004)")
        if d.get("tich_hop") is not None and d.get("tich_hop") not in TH: loi.append(f"{i}: tich_hop không hợp lệ")
        if not d.get("lich_su"): loi.append(f"{i}: lich_su rỗng")
        dv[i] = d
    for i, d in dv.items():
        for l in d.get("lien_he") or []:
            if l.get("id") not in dv: loi.append(f"{i}: liên hệ tới `{l.get('id')}` không tồn tại")
            if l.get("quan_he") not in QH: loi.append(f"{i}: quan hệ `{l.get('quan_he')}` không hợp lệ")
        for k in ("thay_the_boi","thay_the_cho","don_vi_chinh"):
            if d.get(k) and d[k] not in dv: loi.append(f"{i}: {k} trỏ tới id không tồn tại")
    cu_p = os.path.join(kho, "chi-muc.json")
    if os.path.exists(cu_p):
        cu = json.load(open(cu_p, encoding="utf-8"))
        for i, c in cu.get("don_vi", {}).items():
            if i not in dv: loi.append(f"{i}: đã có trong chỉ mục trước nhưng nay biến mất (luật 1)")
            elif len(dv[i].get("lich_su") or []) < c.get("so_lich_su", 0): loi.append(f"{i}: lich_su bị rút ngắn (luật 1)")
            elif c.get("bam") and c["bam"] != bam(dv[i]) and len(dv[i].get("lich_su") or []) <= c.get("so_lich_su", 0):
                loi.append(f"{i}: luận điểm, nguồn hoặc phê duyệt đổi mà không thêm lich_su (luật 1)")
    if loi:
        print("LỖI:"); [print(" -", x) for x in loi]
    if canh:
        print("CẢNH BÁO:"); [print(" -", x) for x in canh]
    if loi: sys.exit(1)
    hom_nay = datetime.date.today().isoformat()
    cm = {"phien_ban_khuon": "TT-KU v0.2", "sinh_luc": hom_nay, "so_don_vi": len(dv), "don_vi": {}}
    for i, d in sorted(dv.items()):
        cm["don_vi"][i] = {k: d.get(k) for k in ("ten","loai","ma_goc","nhan")}
        cm["don_vi"][i].update({"tin_cay": d["do_tin_cay"]["muc"], "phe_duyet": d["phe_duyet"]["trang_thai"],
            "nguon": [n.get("ref") for n in d["nguon"]], "lien_he": d.get("lien_he") or [],
            "chuyen_hoa": (d.get("chuyen_hoa") or {}).get("kha_nang"), "so_lich_su": len(d["lich_su"]),
            "thay_the_boi": d.get("thay_the_boi"), "bam": bam(d), "tich_hop": d.get("tich_hop"),
            "don_vi_chinh": d.get("don_vi_chinh"), "xac_minh": ((d["phe_duyet"].get("nguon_goc") or {}).get("xac_minh"))})
    json.dump(cm, open(cu_p, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    # chỉ mục người đọc
    out = [f"# Chỉ mục kho Thiên Tàng\n\nSinh tự động ngày {hom_nay} từ `don-vi/`. {len(dv)} đơn vị. Đừng sửa tay.\n",
           "| id | Tên | Loại | Tin cậy | Phê duyệt | Chuyển hóa |", "| --- | --- | --- | --- | --- | --- |"]
    for i, d in sorted(dv.items()):
        out.append(f"| [{i}](don-vi/{i}.md) | {d['ten']} | {d['loai']} | {d['do_tin_cay']['muc']} | {d['phe_duyet']['trang_thai']} | {(d.get('chuyen_hoa') or {}).get('kha_nang','')} |")
    open(os.path.join(kho, "CHI_MUC.md"), "w", encoding="utf-8").write("\n".join(out) + "\n")
    # bản đồ liên kết
    ed = [(i, l["id"], l["quan_he"]) for i, d in sorted(dv.items()) for l in d.get("lien_he") or []]
    cum = lambda x: x.split("-")[1]
    from collections import Counter
    cc = Counter((cum(a), cum(b), q) for a, b, q in ed if cum(a) != cum(b))
    bd = [f"# Bản đồ liên kết tri thức\n\nSinh tự động ngày {hom_nay}. {len(ed)} liên kết, trong đó {sum(cc.values())} liên kết giữa hai cụm khác nhau.\n",
          "## Liên kết giữa các cụm\n", "| Từ cụm | Tới cụm | Quan hệ | Số |", "| --- | --- | --- | --- |"]
    for (a, b, q), n in sorted(cc.items(), key=lambda x: -x[1]): bd.append(f"| {a} | {b} | {q} | {n} |")
    bd += ["\n## Mọi liên kết\n", "| Từ | Quan hệ | Tới |", "| --- | --- | --- |"]
    for a, b, q in ed: bd.append(f"| {a} {dv[a]['ten']} | {q} | {b} {dv[b]['ten']} |")
    bd += ["\n## Đơn vị chưa có liên kết nào\n"]
    co = {a for a, _, _ in ed} | {b for _, b, _ in ed}
    bd += [f"- {i} {dv[i]['ten']}" for i in sorted(dv) if i not in co]
    open(os.path.join(kho, "BAN_DO_LIEN_KET.md"), "w", encoding="utf-8").write("\n".join(bd) + "\n")
    print(f"ĐẠT: {len(dv)} đơn vị, {len(ed)} liên kết, {len(canh)} cảnh báo.")

if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else ".")
