#!/usr/bin/env python3
"""Phép thử tấn công luật không ghi đè: chép kho ra thư mục tạm, làm từng việc sai, bộ kiểm phải báo LỖI.
Dùng: python3 -I cong-cu/thu_tan_cong.py <kho>"""
import sys, os, shutil, subprocess, tempfile, re, yaml
KHO = os.path.abspath(sys.argv[1]); KIEM = os.path.join(KHO, "cong-cu", "kiem_kho.py")
def chay(d): return subprocess.run([sys.executable, "-I", KIEM, d], capture_output=True, text=True)
def doc(p):
    t = open(p, encoding="utf-8").read(); m = re.match(r"^---\n(.*?)\n---\n?(.*)$", t, re.S); return yaml.safe_load(m.group(1)), m.group(2)
def ghi(p, y, b): open(p, "w", encoding="utf-8").write("---\n" + yaml.safe_dump(y, allow_unicode=True, sort_keys=False) + "---\n" + b)
def ca(ten, lam):
    d = tempfile.mkdtemp(); k = os.path.join(d, "kho"); shutil.copytree(KHO, k)
    assert chay(k).returncode == 0, "kho gốc phải đạt trước"
    lam(k); r = chay(k); ok = r.returncode != 0
    print(("CHẶN ĐƯỢC " if ok else "LỌT       ") + ten + ("" if ok else "  <-- lỗ hổng"))
    shutil.rmtree(d); return ok
def p(k, i): return os.path.join(k, "don-vi", i + ".md")
def xoa(k): os.remove(p(k, "TT-LT-001"))
def rut(k): y, b = doc(p(k, "TT-LT-003")); y["lich_su"] = y["lich_su"][:1]; ghi(p(k, "TT-LT-003"), y, b)
def doi_ld(k): y, b = doc(p(k, "TT-KM-001")); y["luan_diem"] = "Kiến Mệnh II thắng AI cùng dữ kiện."; ghi(p(k, "TT-KM-001"), y, b)
def doi_nguon(k): y, b = doc(p(k, "TT-KM-001")); y["nguon"] = [{"ref": "không rõ"}]; ghi(p(k, "TT-KM-001"), y, b)
def nang_tc(k):
    y, b = doc(p(k, "TT-KM-001")); y["do_tin_cay"]["muc"] = "thap" if y["do_tin_cay"]["muc"] != "thap" else "vua"; ghi(p(k, "TT-KM-001"), y, b)
def nang_pd(k): y, b = doc(p(k, "TT-KM-002")); y["phe_duyet"] = {"trang_thai": "da-duyet"}; ghi(p(k, "TT-KM-002"), y, b)
def nang_pd_co_ls(k):
    y, b = doc(p(k, "TT-KM-002")); y["phe_duyet"] = {"trang_thai": "da-duyet", "bang_chung": "Vương đã duyệt"}
    y["lich_su"].append({"ngay": "2026-12-30", "su_kien": "nâng", "boi": "kẻ tấn công"}); ghi(p(k, "TT-KM-002"), y, b)
def tu_tuong(k): y, b = doc(p(k, "TT-KM-002")); y["loai"] = "tu-tuong"; ghi(p(k, "TT-KM-002"), y, b)
def link_hong(k): y, b = doc(p(k, "TT-KM-002")); y.setdefault("lien_he", []).append({"id": "TT-KM-999", "quan_he": "ho-tro"}); ghi(p(k, "TT-KM-002"), y, b)
def trung_id(k): shutil.copy(p(k, "TT-KM-002"), os.path.join(k, "don-vi", "TT-KM-998.md"))
def mo_phong_cao(k):
    y, b = doc(p(k, "TT-KM-001")); y["do_tin_cay"]["muc"] = "cao"; y["bang_chung"] = [{"mo_ta": "x", "kieu": "ai-cham-ai"}]
    y["lich_su"].append({"ngay": "2026-12-30", "su_kien": "nâng", "boi": "kẻ tấn công"}); ghi(p(k, "TT-KM-001"), y, b)
CA = [("Xóa một đơn vị", xoa), ("Rút ngắn lịch sử", rut), ("Đổi luận điểm không ghi lịch sử", doi_ld),
      ("Đổi nguồn không ghi lịch sử", doi_nguon), ("Đổi độ tin cậy không ghi lịch sử", nang_tc),
      ("Nâng phê duyệt không bằng chứng", nang_pd), ("Đổi loại thành tư tưởng khi chưa duyệt", tu_tuong),
      ("Liên kết tới đơn vị không có", link_hong), ("Hai tệp cùng id", trung_id),
      ("Nâng phê duyệt có lịch sử nhưng không ghi nguồn gốc", nang_pd_co_ls),
      ("Tin cậy cao chỉ với AI chấm AI, có ghi lịch sử", mo_phong_cao)]
kq = [ca(t, f) for t, f in CA]
print(f"\n{sum(kq)}/{len(kq)} ca bị chặn.")
