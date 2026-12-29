# SP-01 — KIẾN TRÚC HẤP THỤ VÀ CHUYỂN HÓA TRI THỨC

> **Ánh xạ nghiên cứu:** [`HD-01`](HD-01-tu-hap-thu-tri-thuc.md) · **Mã nguồn kiểm chứng:** [`lab/hoa-dao/engine/knowledge-base.js`](../../lab/hoa-dao/engine/knowledge-base.js) · **Tầng hiện trạng:** Tầng 1 (kiến trúc) + Tầng 2–3 (nguyên mẫu cô lập).

---

## 1. Sơ Đồ Kiến Trúc Hai Dòng Chuyển Hóa & Cổng Kiểm Duyệt

```
  [Nguồn khoa học / Thực nghiệm / Văn hóa]      (CẤM: state.diary, PII, bản quyền lậu)
                     │
                     ▼
     ┌───────────────────────────────────┐
     │  CỔNG TIẾP NHẬN & KIỂM TOÁN       │  validateKnowledgeUnit()
     │  • 7 trường bắt buộc              │  detectContradictions()
     │  • 4 nhãn độ sâu đọc              │  enforceGovernanceGuards()
     │  • Quét mâu thuẫn & luật phân xử  │
     └───────────────┬───────────────────┘
                     ▼
     ┌───────────────────────────────────┐
     │   KHO TRI THỨC LÕI (KB SemVer)    │  Cấp 1 (Tàng tri) + Cấp 2 (Minh tri)
     │   KU-01..KU-16 + TD-12 / SP-06    │  (Bất biến: KHÔNG sửa Thiên Đạo/Thiên Luật)
     └───────┬───────────────────┬───────┘
             │                   │
             ▼                   ▼
   ┌───────────────────┐ ┌───────────────────┐
   │ DÒNG A: DẪN ĐẠO   │ │ DÒNG B: HÓA ĐẠO   │  Cấp 3 (Dụng tri) + Cấp 4 (Hóa tri)
   │ (Truyền Đạo + #81)│ │ (NPC & Thế giới)  │
   │ • Định tuyến P×K  │ │ • Agent 6 lớp     │
   │ • Thực hành ≤ 5p  │ │ • Sổ Lò / Thôn Chí│
   │ • Phản hồi 3 tiêu │ │ • Đánh đổi thực   │
   └─────────┬─────────┘ └─────────┬─────────┘
             │                     │
             ▼                     ▼
   ┌─────────────────────────────────────────┐
   │  KIỂM ĐỊNH ĐỘC LẬP & PHÉP THỬ CÂM       │  silence-benchmark.js + Codex Tầng 3
   └─────────────────┬───────────────────────┘
                     │ (bất thường / phản chứng)
                     ▼
   ┌─────────────────────────────────────────┐
   │  CẤP 5: SINH TRI (PHIẾU ỨNG VIÊN ONLY)  │  proposeCandidateInsight()
   │  promotedToCore = false (BẮT BUỘC!)     │  → Chờ con người kiểm duyệt / rollback
   └─────────────────────────────────────────┘
```

---

## 2. Lược Đồ Chuẩn Của Một Đơn Vị Tri Thức (`KnowledgeUnit v1.0`)

| Trường dữ liệu | Kiểu | Bắt buộc | Mục đích & bất biến |
|---|---|:---:|---|
| `id`, `group`, `title`, `version` | `string` | Có | Định danh duy nhất, thuộc 1 trong 8 nhóm ngành, phiên bản `semver`. |
| `absorptionLevel` | `1..5` | Có | Phản ánh mức chuyển hóa hiện đạt trong mã nguồn (không tự phong). |
| `confidence`, `readDepth` | `string` | Có | Phân biệt rõ bằng chứng vững vs hỗ trợ một phần vs cảm hứng văn hóa; ghi đúng độ sâu đọc. |
| `corePrinciple` | `string` | Có | Nguyên lý nhân quả cô đọng, không sao chép nguyên văn nguồn bản quyền. |
| `sources[]`, `limits`, `counterEvidence` | `string[]`/`string` | Có | Bắt buộc nêu rõ **khi nào nguyên lý sai hoặc thất bại** (chống tuyên bố tuyệt đối). |
| `applicability` | `object` | Có | Điều kiện biên có thể đọc bằng máy (`phases`, `environment`, `maxConcurrent`, `requiresEnergyFloor`). |
| `applicationMethod`, `realExample` | `string` | Có | Quy trình thực hành cụ thể + ví dụ đời thực dễ hiểu. |
| `worldHooks` | `{guidance, world}` | Có | Bắt buộc nối cả **Dòng A (Dẫn đạo)** lẫn **Dòng B (Cơ chế thế giới/NPC)**. |
| `contradicts[]` | `string[]` | Có | Khai báo cặp xung đột biên giới để `detectContradictions()` kích hoạt quy tắc phân xử. |

---

## 3. Bốn Bất Biến Quản Trị Bắt Buộc Trong Mã Nguồn (`HD-INV-01..04`)
- **`HD-INV-01`:** Mọi yêu cầu có `targetSystem ∈ {'thien_dao', 'thien_luat', 'core_values'}` bị từ chối ở tầng hàm (`rejected_by_governance_guard`).
- **`HD-INV-02`:** Mọi đơn vị hoặc phiếu ứng viên gắn cờ `readsDiary: true` hay `sourceType: 'player_diary'` bị chặn cứng (khớp `TD-INV-01`, bảo lưu duy nhất ngoại lệ đọc nguyên văn `echoFor()`).
- **`HD-INV-03`:** `proposeCandidateInsight({ autoPromote: true })` luôn bị chặn; mọi phiếu Sinh tri giữ `promotedToCore: false` và `requiresHumanApproval: true`.
- **`HD-INV-04`:** Toàn bộ lõi hấp thụ và 3 lát cắt vận hành 100% cục bộ, không gọi `fetch()`, không phụ thuộc API AI trả phí, không đụng `localStorage` của bản game chính.
