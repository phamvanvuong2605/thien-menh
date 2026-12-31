window.VTC_CATALOG = {
  "project": "Vạn Tượng Các 01 · Thiên Mệnh",
  "schema_version": "1.0.0",
  "total_assets": 39,
  "total_bytes": 44493435,
  "status_counts": {
    "APPROVED": 0,
    "CANDIDATE": 15,
    "EXPERIMENTAL": 12,
    "INTEGRATED": 0,
    "REFERENCE": 12,
    "REJECTED": 0
  },
  "warnings": [],
  "assets": [
    {
      "asset_id": "VTC-QA-TER03-05",
      "name_vi": "Thôn Khởi Nguyên (Tiến độ Sóng 1B): Địa hình 03 + Linh Thụ 05 + Kiếm Tu C + An C",
      "group": "20-quality-review",
      "version": "1.0.0",
      "purpose": "Phiên bản trải nghiệm thuần ghép 4 tài sản độc lập hoàn toàn mới (Địa hình 03, Linh Thụ 05, Kiếm Tu C, An C) — kiểm chứng bố cục, bóng mát, lối đi mở rộng và tiếp xúc chân vững chãi của An trên thềm cầu.",
      "reference_images": [
        "VTC-ENV-TER-003",
        "VTC-ENV-TREE-005",
        "VTC-CHR-KT-001C",
        "VTC-NPC-AN-001C"
      ],
      "actual_model": "Python PIL Clean Experience Composite",
      "production_prompt": "(Ghép thuần kỹ thuật từ 4 tài sản độc lập)",
      "dimensions": "1344x756",
      "camera_angle": "2.5D Isometric Experience View",
      "anchor": [
        0.5,
        0.5
      ],
      "useful_bbox": [
        0,
        0,
        1344,
        756
      ],
      "scale_spec": "1344x756 clean experience",
      "layers": [
        "slot03 terrain",
        "slot05 tree",
        "Kiếm Tu C",
        "An C"
      ],
      "status": "CANDIDATE",
      "relations": [
        "VTC-ENV-TER-003",
        "VTC-ENV-TREE-005"
      ],
      "qa_result": "Hòa quyện xuất sắc — chứng minh sức mạnh thực tế của Phương pháp B bằng tài sản độc lập.",
      "integration_readiness": "Tài liệu nghiệm thu trực quan cho chủ dự án",
      "original_path": "20-quality-review/slot03_05_village_progress_preview.png",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1344,
          "height": 756,
          "mode": "RGBA",
          "has_alpha": true,
          "has_real_alpha": false,
          "useful_bbox": [
            0,
            0,
            1344,
            756
          ],
          "bytes": 2179678,
          "sha256_16": "cd5f3e7118bf7caf"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-ENV-TREE-005",
      "name_vi": "Linh Thụ Bạch Hoa (Sóng 1B Slot 05 — Cổ thụ ghế đá & lụa đỏ)",
      "group": "07-environment",
      "version": "1.0.0",
      "purpose": "Slot 05 Sóng 1B: cây cổ thụ Linh Thụ Bạch Hoa đứng độc lập có ghế đá tự nhiên giữa rễ, thẻ gỗ & dải lụa đỏ mộc, đồng bộ 100% nét mực & bảng màu Slot 03 và Kiếm Tu C.",
      "reference_images": [
        "VTC-ENV-TER-003",
        "VTC-CHR-KT-001C",
        "ref_world_village_zone_v2.png"
      ],
      "actual_model": "gemini-nano-banana-3",
      "production_prompt": "Wave 1B Slot 05 — White-Blossom Spirit Tree anchored to Slot 03 terrain & Kiếm Tu C.",
      "dimensions": "1152x864",
      "camera_angle": "2.5D Isometric (~28°)",
      "anchor": [
        0.4974,
        0.9375
      ],
      "useful_bbox": [
        101,
        61,
        1045,
        810
      ],
      "scale_spec": "Cổ thụ trung tâm tạo bóng mát, không che khu vực tương tác",
      "layers": [
        "tree+bench+ribbons (alpha PNG)"
      ],
      "status": "CANDIDATE",
      "relations": [
        "VTC-ENV-TER-003",
        "VTC-QA-TER03-05"
      ],
      "qa_result": "Xuất sắc — sạch alpha kẽ cành/rễ, giữ nguyên 100% hoa trắng không đục thủng, hòa quyện hoàn toàn vào Slot 03.",
      "integration_readiness": "Sẵn sàng cho Phương pháp B & Sandbox (chờ chủ dự án duyệt APPROVED)",
      "original_path": "07-environment/thon-khoi-nguyen/originals/v2_05_cay_co_thu_orig.jpg",
      "processed_path": "07-environment/thon-khoi-nguyen/processed/v2_05_cay_co_thu_alpha.png",
      "file_meta": {
        "original": {
          "width": 1152,
          "height": 864,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 674531,
          "sha256_16": "d99a7b3554f2b8dc"
        },
        "processed": {
          "width": 1152,
          "height": 864,
          "mode": "RGBA",
          "has_alpha": true,
          "has_real_alpha": true,
          "useful_bbox": [
            101,
            61,
            1045,
            810
          ],
          "bytes": 1396162,
          "sha256_16": "acb62c02e0791350"
        }
      }
    },
    {
      "asset_id": "VTC-QA-TER03-PREVIEW",
      "name_vi": "Trải Nghiệm Thuần: Kiếm Tu C & An C Trên Địa Hình Gameplay Mới (Slot 03)",
      "group": "20-quality-review",
      "version": "1.0.0",
      "purpose": "Kiểm chứng trực tiếp độ hòa quyện của Kiếm Tu C (152px) & An C (144px) trên nền địa hình Slot 03 mới không có lưới/UI kiểm định.",
      "reference_images": [
        "VTC-ENV-TER-003",
        "VTC-CHR-KT-001C",
        "VTC-NPC-AN-001C"
      ],
      "actual_model": "Python PIL Clean Experience Composite",
      "production_prompt": "(Ghép thuần kỹ thuật không qua AI)",
      "dimensions": "1344x756",
      "camera_angle": "2.5D Isometric Experience View",
      "anchor": [
        0.5,
        0.5
      ],
      "useful_bbox": [
        0,
        0,
        1344,
        756
      ],
      "scale_spec": "1376x768 clean experience",
      "layers": [
        "slot03 terrain",
        "cast shadows",
        "Kiếm Tu C",
        "An C"
      ],
      "status": "CANDIDATE",
      "relations": [
        "VTC-ENV-TER-003",
        "VTC-CHR-KT-001C",
        "VTC-NPC-AN-001C"
      ],
      "qa_result": "Hòa quyện xuất sắc — chứng minh hướng đồng bộ mỹ thuật đã khớp hoàn toàn giữa nhân vật và thế giới.",
      "integration_readiness": "Tài liệu nghiệm thu trực quan cho chủ dự án",
      "original_path": "20-quality-review/slot03_terrain_with_kiem_tu_c_an_c.png",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1344,
          "height": 756,
          "mode": "RGBA",
          "has_alpha": true,
          "has_real_alpha": false,
          "useful_bbox": [
            0,
            0,
            1344,
            756
          ],
          "bytes": 2142660,
          "sha256_16": "ba32b986bfc78d2e"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-ENV-TER-003",
      "name_vi": "Địa Hình Gameplay Thôn Khởi Nguyên (Sóng 1B Slot 03 — Trống công trình)",
      "group": "07-environment",
      "version": "1.0.0",
      "purpose": "Slot 03 Sóng 1B: nền địa hình 2.5D sống động, trống hoàn toàn nhà/cây lớn, có 3 sân đất bậc thang (trái-trên, phải, quảng trường đá tròn giữa), cầu đá & suối thác ngọc Tây Lĩnh.",
      "reference_images": [
        "VTC-CHR-KT-001C",
        "ref_world_village_zone_v2.png",
        "ref_world_map_v2.png"
      ],
      "actual_model": "gemini-nano-banana-3",
      "production_prompt": "Wave 1B Slot 03 — Rich organic empty 2.5D gameplay terrain anchored to Kiếm Tu C & V2 originals.",
      "dimensions": "1344x756",
      "camera_angle": "2.5D Isometric (~28°)",
      "anchor": [
        0.5,
        0.5
      ],
      "useful_bbox": [
        0,
        0,
        1376,
        768
      ],
      "scale_spec": "16:9 Gameplay Baseplate (0 công trình cố định)",
      "layers": [
        "terrain_baseplate (giữ nguyên gốc)",
        "future_split: mặt nước suối & gợn sóng",
        "future_split: thác nước động",
        "future_split: lan can cầu đá (Y-sort khi nhân vật qua cầu)",
        "future_split: cụm trúc tiền cảnh trái/phải",
        "future_split: dãy núi sương hậu cảnh parallax"
      ],
      "status": "CANDIDATE",
      "relations": [
        "VTC-CHR-KT-001C",
        "VTC-QA-TER03-PREVIEW"
      ],
      "qa_result": "Xuất sắc — không gian thoáng rộng, chiều sâu bậc thang tự nhiên, không dính nhà/cây cố định, đồng bộ 100% với Kiếm Tu C & An C.",
      "integration_readiness": "Làm ảnh tham chiếu động cho Slot 04–09 và nền Phương pháp B",
      "original_path": "07-environment/thon-khoi-nguyen/originals/v2_03_dia_hinh_gameplay_orig.jpg",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1344,
          "height": 756,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 967424,
          "sha256_16": "a7f5da85444a1540"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-CHR-KT-001A",
      "name_vi": "Kiếm Tu Chuẩn — Mức A (Kế thừa sát V2)",
      "group": "02-characters",
      "version": "1.0.0",
      "purpose": "Mẫu đối chứng Mức A kế thừa trực tiếp Kiếm Tu gốc V2 độ phân giải cao, nền sáng tách PNG alpha thật.",
      "reference_images": [
        "01-reference/v2-official-pack/cropped-refs/ref_kiem_tu_v2_idle.png",
        "01-reference/v2-official-pack/cropped-refs/ref_kiem_tu_v2_sheet.png"
      ],
      "actual_model": "gemini-nano-banana-3",
      "production_prompt": "LEVEL A (Faithful V2 Inheritance): Full-body 2D xianxia game character sprite of the exact same Sword Cultivator from attached V2 references on flat uniform #E8ECE8 background.",
      "dimensions": "864x1152",
      "camera_angle": "3/4 chính diện 2.5D",
      "anchor": [
        0.5041,
        0.9549
      ],
      "useful_bbox": [
        102,
        97,
        769,
        1100
      ],
      "scale_spec": "6.5 đầu · chuẩn gameplay 96-98 đơn vị Canvas",
      "layers": [
        "body+robe+sword (alpha PNG)",
        "VFX tách riêng"
      ],
      "status": "CANDIDATE",
      "relations": [
        "VTC-REF-V2-S13",
        "VTC-QA-COMP-001"
      ],
      "qa_result": "Đạt vòng 1-3 (9.3/10): khớp 100% DNA V2, sạch nền alpha không halo đen, không cắt tóc/kiếm.",
      "integration_readiness": "Sẵn sàng đóng gói WebP sau khi chủ dự án duyệt APPROVED",
      "original_path": "02-characters/kiem-tu/originals/v2_03_kiem_tu_a_orig.jpg",
      "processed_path": "02-characters/kiem-tu/processed/v2_03_kiem_tu_a_alpha.png",
      "file_meta": {
        "original": {
          "width": 864,
          "height": 1152,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 527397,
          "sha256_16": "61a6f9f72f3adb52"
        },
        "processed": {
          "width": 864,
          "height": 1152,
          "mode": "RGBA",
          "has_alpha": true,
          "has_real_alpha": true,
          "useful_bbox": [
            102,
            97,
            769,
            1100
          ],
          "bytes": 1086272,
          "sha256_16": "2a6f9eadcfb48cac"
        }
      }
    },
    {
      "asset_id": "VTC-QA-KT-ABC",
      "name_vi": "Bảng Đối Chiếu Kiếm Tu A / B / C + An Người Dân C (Nền Tối & Sáng + 125px)",
      "group": "20-quality-review",
      "version": "1.1.0",
      "purpose": "Bàn giao trực quan số 1 (Mục V): đặt Kiếm Tu A, Kiếm Tu B, Kiếm Tu C và An C cạnh nhau trên cả nền tối HUD, nền sáng trung tính và kích thước gameplay 125px.",
      "reference_images": [
        "VTC-CHR-KT-001A",
        "VTC-CHR-KT-001B",
        "VTC-CHR-KT-001C",
        "VTC-NPC-AN-001C"
      ],
      "actual_model": "Python PIL Verification Plate",
      "production_prompt": "(Bảng đối chiếu trực quan không qua tái tạo AI)",
      "dimensions": "1800x1180",
      "camera_angle": "Đối chiếu song song",
      "anchor": [
        0.5,
        0.5
      ],
      "useful_bbox": [
        0,
        0,
        1800,
        1180
      ],
      "scale_spec": "520px / 420px / 125px",
      "layers": [
        "composite comparison"
      ],
      "status": "CANDIDATE",
      "relations": [
        "VTC-CHR-KT-001A",
        "VTC-CHR-KT-001B",
        "VTC-CHR-KT-001C"
      ],
      "qa_result": "Đạt kiểm định sạch alpha trên cả 4 nhân vật sau khi sửa bóng chân B và bỏ --remove-holes trên áo trắng.",
      "integration_readiness": "Tài liệu nghiệm thu trực tiếp cho chủ dự án",
      "original_path": "20-quality-review/kiem_tu_abc_comparison_plate.png",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1800,
          "height": 1180,
          "mode": "RGBA",
          "has_alpha": true,
          "has_real_alpha": false,
          "useful_bbox": [
            0,
            0,
            1800,
            1180
          ],
          "bytes": 1521928,
          "sha256_16": "4479a08afbef0ad7"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-CHR-KT-001C",
      "name_vi": "Kiếm Tu C — Khí chất tĩnh tại & bản sắc Thiên Mệnh (Sóng 1B Slot 02)",
      "group": "02-characters",
      "version": "1.0.0",
      "purpose": "Slot 02 Sóng 1B: giữ 100% danh tính và bộ đồ V2 nhưng thay đổi hoàn toàn ngôn ngữ hình thể — đứng thả lỏng tự chủ, kiếm tra vỏ gỗ-đồng cổ, không hào quang, đồng bộ tuyệt đối với An C.",
      "reference_images": [
        "VTC-CHR-KT-001A",
        "VTC-NPC-AN-001C"
      ],
      "actual_model": "gemini-nano-banana-3",
      "production_prompt": "Wave 1B Slot 02 — Kiếm Tu C (BO_PROMPT_SAN_XUAT_BANANA3_V2.json)",
      "dimensions": "864x1152",
      "camera_angle": "3/4 chính diện 2.5D",
      "anchor": [
        0.5266,
        0.9653
      ],
      "useful_bbox": [
        175,
        54,
        735,
        1112
      ],
      "scale_spec": "6.5 đầu · 96u Canvas (~125px @ zoom 1.30)",
      "layers": [
        "body+robe+sheathed-sword (alpha PNG)"
      ],
      "status": "CANDIDATE",
      "relations": [
        "VTC-CHR-KT-001A",
        "VTC-NPC-AN-001C",
        "VTC-QA-KT-ABC"
      ],
      "qa_result": "Xuất sắc — bước tiến rõ rệt về thần thái tĩnh tại & chiều sâu Thiên Mệnh; sạch alpha 100% trên cả nền tối và sáng.",
      "integration_readiness": "Ứng viên hàng đầu cho trạng thái đứng làng (chờ chủ dự án duyệt APPROVED)",
      "original_path": "02-characters/kiem-tu/originals/v2_02_kiem_tu_c_orig.jpg",
      "processed_path": "02-characters/kiem-tu/processed/v2_02_kiem_tu_c_alpha.png",
      "file_meta": {
        "original": {
          "width": 864,
          "height": 1152,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 552111,
          "sha256_16": "d789f380afd6f823"
        },
        "processed": {
          "width": 864,
          "height": 1152,
          "mode": "RGBA",
          "has_alpha": true,
          "has_real_alpha": true,
          "useful_bbox": [
            175,
            54,
            735,
            1112
          ],
          "bytes": 1153242,
          "sha256_16": "4975238c138c9393"
        }
      }
    },
    {
      "asset_id": "VTC-CHR-KT-001B",
      "name_vi": "Kiếm Tu B — Tinh luyện nét, hoa văn lụa & kiếm (Sóng 1B Slot 01)",
      "group": "02-characters",
      "version": "1.0.0",
      "purpose": "Slot 01 Sóng 1B: nâng độ tinh xảo hoa văn mây chìm trên áo lụa, vân khắc lưỡi kiếm, loại bỏ bloom quanh lưỡi kiếm.",
      "reference_images": [
        "VTC-CHR-KT-001A",
        "ref_kiem_tu_v2_idle.png",
        "ref_kiem_tu_v2_sheet.png"
      ],
      "actual_model": "gemini-nano-banana-3",
      "production_prompt": "Wave 1B Slot 01 — Kiếm Tu B (BO_PROMPT_SAN_XUAT_BANANA3_V2.json)",
      "dimensions": "864x1152",
      "camera_angle": "3/4 chính diện 2.5D",
      "anchor": [
        0.5035,
        0.9583
      ],
      "useful_bbox": [
        102,
        98,
        768,
        1104
      ],
      "scale_spec": "6.5 đầu · 96u Canvas (~125px @ zoom 1.30)",
      "layers": [
        "body+robe+sword (alpha PNG)"
      ],
      "status": "CANDIDATE",
      "relations": [
        "VTC-CHR-KT-001A",
        "VTC-CHR-KT-001C",
        "VTC-QA-KT-ABC"
      ],
      "qa_result": "Đạt độ tinh xảo chất liệu & không bloom; ghi chú phản biện: dáng đứng còn gần A do dùng 3 ảnh cùng thế đứng. Đã sửa sạch bóng chân & lỗ áo trắng.",
      "integration_readiness": "Chờ chủ dự án duyệt APPROVED",
      "original_path": "02-characters/kiem-tu/originals/v2_01_kiem_tu_b_orig.jpg",
      "processed_path": "02-characters/kiem-tu/processed/v2_01_kiem_tu_b_alpha.png",
      "file_meta": {
        "original": {
          "width": 864,
          "height": 1152,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 579239,
          "sha256_16": "d6256508358a0fe6"
        },
        "processed": {
          "width": 864,
          "height": 1152,
          "mode": "RGBA",
          "has_alpha": true,
          "has_real_alpha": true,
          "useful_bbox": [
            102,
            98,
            768,
            1104
          ],
          "bytes": 1209926,
          "sha256_16": "1d43adf9bb42e4ac"
        }
      }
    },
    {
      "asset_id": "VTC-NPC-AN-001C",
      "name_vi": "An (Người dân giữ nước Thôn Khởi Nguyên) — Mức C",
      "group": "05-npc",
      "version": "1.1.0",
      "purpose": "Mẫu đối chứng Mức C (Kế thừa V2 + Bản sắc Thiên Mệnh): cư dân đời thường giữ sổ chia nước, đồng bộ 100% phong cách 2D ink-line với Kiếm Tu V2.",
      "reference_images": [
        "01-reference/v2-official-pack/cropped-refs/ref_kiem_tu_v2_idle.png",
        "01-reference/v2-official-pack/cropped-refs/ref_world_village_zone_v2.png"
      ],
      "actual_model": "gemini-nano-banana-3",
      "production_prompt": "LEVEL C (V2 Inherited + Thien Menh Identity): Full-body 2D xianxia game NPC illustration of An, water-gate keeper of Origin Village, matching Sword Cultivator 2D ink-line stylized system on flat #E8ECE8 background.",
      "dimensions": "864x1152",
      "camera_angle": "3/4 chính diện 2.5D",
      "anchor": [
        0.4826,
        0.967
      ],
      "useful_bbox": [
        181,
        87,
        653,
        1114
      ],
      "scale_spec": "6.5 đầu · chuẩn NPC 74-90 đơn vị Canvas",
      "layers": [
        "body+tools (alpha PNG)"
      ],
      "status": "CANDIDATE",
      "relations": [
        "VTC-CHR-KT-001A",
        "VTC-REF-V2-S03",
        "VTC-QA-COMP-001"
      ],
      "qa_result": "Đạt sau sửa lỗi vòng 2 (9.2/10): đã làm sạch lỗ nền kín bên trong quai xô gỗ bằng --remove-holes.",
      "integration_readiness": "Sẵn sàng đóng gói WebP sau khi chủ dự án duyệt APPROVED",
      "original_path": "05-npc/originals/v2_01_nguoi_dan_c_orig.jpg",
      "processed_path": "05-npc/processed/v2_01_nguoi_dan_c_alpha.png",
      "file_meta": {
        "original": {
          "width": 864,
          "height": 1152,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 495738,
          "sha256_16": "2ae4643b0574553d"
        },
        "processed": {
          "width": 864,
          "height": 1152,
          "mode": "RGBA",
          "has_alpha": true,
          "has_real_alpha": true,
          "useful_bbox": [
            181,
            87,
            653,
            1114
          ],
          "bytes": 1061245,
          "sha256_16": "8f12eebf5c634368"
        }
      }
    },
    {
      "asset_id": "VTC-QA-COMP-001",
      "name_vi": "Bảng Ghép Kiểm Định Đồng Bộ V2 (Kiếm Tu V2 + Kiếm Tu A + An C trên nền Làng V2)",
      "group": "20-quality-review",
      "version": "1.1.0",
      "purpose": "Bằng chứng kiểm nghiệm thực tế Mục VII: đặt Kiếm Tu gốc V2, Kiếm Tu mới Mức A (alpha) và An Người dân Mức C (alpha) cạnh nhau và ghép trực tiếp lên vùng làng Bản Đồ V2 ở cả cỡ lớn lẫn cỡ nhỏ 115px.",
      "reference_images": [
        "VTC-REF-V2-S13",
        "VTC-REF-V2-S03",
        "VTC-CHR-KT-001A",
        "VTC-NPC-AN-001C"
      ],
      "actual_model": "Python PIL Composite Verification",
      "production_prompt": "(Ảnh ghép kiểm định kỹ thuật không qua tái tạo AI)",
      "dimensions": "1800x900",
      "camera_angle": "Đối chiếu song song + Cảnh 2.5D",
      "anchor": [
        0.5,
        0.5
      ],
      "useful_bbox": [
        0,
        0,
        1800,
        900
      ],
      "scale_spec": "520px đối chiếu / 340px cận / 115px gameplay",
      "layers": [
        "composite QA plate"
      ],
      "status": "CANDIDATE",
      "relations": [
        "VTC-CHR-KT-001A",
        "VTC-NPC-AN-001C",
        "VTC-REF-V2-S03"
      ],
      "qa_result": "Đạt kiểm định đồng bộ mỹ thuật và sạch alpha quai xô.",
      "integration_readiness": "Tài liệu nghiệm thu cho chủ dự án",
      "original_path": "20-quality-review/v2_compatibility_verification_plate.png",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1800,
          "height": 900,
          "mode": "RGBA",
          "has_alpha": true,
          "has_real_alpha": false,
          "useful_bbox": [
            0,
            0,
            1800,
            900
          ],
          "bytes": 2018673,
          "sha256_16": "51abc6a203a067c0"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-QA-SANDBOX-LIVE",
      "name_vi": "Bãi Thử Tương Tác village-sandbox.html (Import trực tiếp ui/world/)",
      "group": "20-quality-review",
      "version": "1.0.0",
      "purpose": "Ảnh chụp thực tế từ Chrome headless của trang thử nghiệm độc lập chạy trực tiếp ui/world/layout.js, movement.js, lighting.js, climate.js (không sửa mã nguồn chính).",
      "reference_images": [
        "VTC-CHR-KT-001A",
        "VTC-NPC-AN-001C"
      ],
      "actual_model": "Google Chrome Headless + Thiên Mệnh ui/world/ ES Modules",
      "production_prompt": "(Ảnh chụp runtime thực tế)",
      "dimensions": "1366x768",
      "camera_angle": "Live Canvas 2D Renderer (zoom 1.30)",
      "anchor": [
        0.5,
        0.5
      ],
      "useful_bbox": [
        0,
        0,
        1366,
        768
      ],
      "scale_spec": "Live interactive 1366x768",
      "layers": [
        "live canvas renderer"
      ],
      "status": "CANDIDATE",
      "relations": [
        "VTC-QA-METHOD-B-V2"
      ],
      "qa_result": "Chạy thành công không lỗi JS với module thật của Thiên Mệnh.",
      "integration_readiness": "Sẵn sàng cho Codex & chủ dự án đi thử bằng WASD/chuột",
      "original_path": "20-quality-review/village_sandbox_live_screenshot.png",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1366,
          "height": 768,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 542359,
          "sha256_16": "31829830a5de32da"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-QA-METHOD-B-DBG",
      "name_vi": "Phương pháp B v2.0 — Lớp Kiểm Định (Lưới 22×22, Cửa nhà, Occludes, Bóng)",
      "group": "20-quality-review",
      "version": "2.0.0",
      "purpose": "Lớp kiểm định kỹ thuật trực quan hiển thị lưới 22x22, điểm tiếp xúc mặt đất (đỏ), vector hướng bóng (vàng), khung đo cửa nhà (lam) và trạng thái OCCLUDES.",
      "reference_images": [
        "VTC-QA-METHOD-B-V2"
      ],
      "actual_model": "scene_compositor.py v2.0 (Debug Overlay)",
      "production_prompt": "(Lớp kiểm định kỹ thuật không AI)",
      "dimensions": "1366x768",
      "camera_angle": "2.5D Isometric Debug",
      "anchor": [
        0.5,
        0.5
      ],
      "useful_bbox": [
        0,
        0,
        1366,
        768
      ],
      "scale_spec": "1366x768 @ zoom 1.30",
      "layers": [
        "debug grid",
        "contact points",
        "doorway boxes",
        "shadow vectors"
      ],
      "status": "CANDIDATE",
      "relations": [
        "VTC-QA-METHOD-B-V2"
      ],
      "qa_result": "Đã xác minh trực quan toàn bộ 5 tiêu chí kiểm tra của Codex.",
      "integration_readiness": "Tài liệu nghiệm thu kỹ thuật",
      "original_path": "20-quality-review/method_b_world_debug_overlay.png",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1366,
          "height": 768,
          "mode": "RGBA",
          "has_alpha": true,
          "has_real_alpha": false,
          "useful_bbox": [
            0,
            0,
            1366,
            768
          ],
          "bytes": 576733,
          "sha256_16": "34211b83eac9e287"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-QA-METHOD-B-V2",
      "name_vi": "Phương pháp B v2.0 — Chiếu 100% từ tọa độ thế giới layout.js (zoom 1.30)",
      "group": "20-quality-review",
      "version": "2.0.0",
      "purpose": "Khắc phục kiểm định Codex: chiếu 100% thực thể từ tọa độ thế giới (wx,wy) qua SX=43, SY=23, camera thực scene.js, Y-sort, tự động hạ opacity khi occludes và nhất quán bóng đổ.",
      "reference_images": [
        "VTC-CHR-KT-001A",
        "VTC-NPC-AN-001C",
        "VTC-REF-V2-S01"
      ],
      "actual_model": "scene_compositor.py v2.0 (World-Space Projected)",
      "production_prompt": "(Ghép thuần kỹ thuật chiếu từ hệ tọa độ thế giới ui/world/layout.js)",
      "dimensions": "1366x768",
      "camera_angle": "2.5D Isometric (SX=43, SY=23, zoom=1.30)",
      "anchor": [
        0.5,
        0.5
      ],
      "useful_bbox": [
        0,
        0,
        1366,
        768
      ],
      "scale_spec": "Hero 96u (125px), NPC 90u (117px), Buildings 248-270u",
      "layers": [
        "projected ground",
        "cast shadows",
        "y-sorted entities",
        "occludes fade",
        "V2 HUD"
      ],
      "status": "CANDIDATE",
      "relations": [
        "VTC-CHR-KT-001A",
        "VTC-NPC-AN-001C",
        "VTC-QA-METHOD-B-DBG"
      ],
      "qa_result": "Đạt kiểm định world-space projection, occludes hoạt động thực trên spirit-tree, cửa nhà legacy tỷ lệ 1.37 cần mở thoáng hơn ở Slot 04.",
      "integration_readiness": "Chuẩn đối chiếu Phương pháp A vs B cho Codex",
      "original_path": "20-quality-review/method_b_world_projected.png",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1366,
          "height": 768,
          "mode": "RGBA",
          "has_alpha": true,
          "has_real_alpha": false,
          "useful_bbox": [
            0,
            0,
            1366,
            768
          ],
          "bytes": 554475,
          "sha256_16": "f14607ae09356aaf"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-QA-3TIER-001",
      "name_vi": "Nghiên cứu 3 Tầng Không Gian (Đại cảnh · Trung cảnh 126px · Cận cảnh 380px)",
      "group": "20-quality-review",
      "version": "1.0.0",
      "purpose": "Kiểm chứng sự thống nhất thị giác xuyên suốt 3 tầng: Đại cảnh (Bản đồ đại lục V2), Trung cảnh (Gameplay zoom 1.30) và Cận cảnh (Đối thoại/Hồ sơ 380px).",
      "reference_images": [
        "VTC-REF-V2-S03",
        "VTC-QA-METHOD-B-001",
        "VTC-CHR-KT-001A",
        "VTC-NPC-AN-001C"
      ],
      "actual_model": "scene_compositor.py (Python PIL)",
      "production_prompt": "(Bảng đối chiếu 3 tầng không gian)",
      "dimensions": "1800x620",
      "camera_angle": "3 tầng: 40° / 28° / 3/4 cận",
      "anchor": [
        0.5,
        0.5
      ],
      "useful_bbox": [
        0,
        0,
        1800,
        620
      ],
      "scale_spec": "16:9 World / 126px Mid / 380px Close",
      "layers": [
        "composite 3-tier study"
      ],
      "status": "CANDIDATE",
      "relations": [
        "VTC-QA-METHOD-B-001"
      ],
      "qa_result": "Đạt kiểm định độ đọc rõ trên cả 3 tầng cho Kiếm Tu A & An C.",
      "integration_readiness": "Tài liệu kiểm định Mục V",
      "original_path": "20-quality-review/three_tier_spatial_study.png",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1800,
          "height": 620,
          "mode": "RGBA",
          "has_alpha": true,
          "has_real_alpha": false,
          "useful_bbox": [
            0,
            0,
            1800,
            620
          ],
          "bytes": 1085785,
          "sha256_16": "ef3848be1c26b13f"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-QA-METHOD-B-001",
      "name_vi": "Phương pháp B (Sơ bộ) — Ghép tỷ lệ gameplay 1366×768 + HUD V2",
      "group": "20-quality-review",
      "version": "1.0.0",
      "purpose": "Ghép thuần kỹ thuật bằng scene_compositor.py (SX=43, SY=23, zoom=1.30): Kiếm Tu A (126px) + An C (118px) + HUD V2 + công trình repo cũ & Bạch Hổ V2 tách tạm để đo khoảng cách thực tế trước khi chạy Sóng 1B.",
      "reference_images": [
        "VTC-CHR-KT-001A",
        "VTC-NPC-AN-001C",
        "VTC-REF-V2-S01",
        "VTC-REF-V2-S09"
      ],
      "actual_model": "scene_compositor.py (Python PIL — không vẽ lại AI)",
      "production_prompt": "(Ghép thuần kỹ thuật trên hệ tọa độ ui/world/layout.js)",
      "dimensions": "1366x768",
      "camera_angle": "2.5D Isometric Gameplay (zoom 1.30)",
      "anchor": [
        0.5,
        0.5
      ],
      "useful_bbox": [
        0,
        0,
        1366,
        768
      ],
      "scale_spec": "Hero 126px, NPC 118px, Home 283w, Forge 293w, Tree 338w",
      "layers": [
        "bg",
        "shadows",
        "y-sorted entities",
        "V2 HUD"
      ],
      "status": "CANDIDATE",
      "relations": [
        "VTC-CHR-KT-001A",
        "VTC-NPC-AN-001C"
      ],
      "qa_result": "Phát hiện trực quan rõ 3 khoảng cách cần giải quyết ở Sóng 1B: công trình repo cũ lệch style, đuôi Bạch Hổ V2 dính mẩu cánh Chu Tước do chồng lưới 667px, cần nền địa hình trống Slot 09.",
      "integration_readiness": "Tài liệu đối chiếu Phương pháp A vs B",
      "original_path": "20-quality-review/method_b_gameplay_prototype.png",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1366,
          "height": 768,
          "mode": "RGBA",
          "has_alpha": true,
          "has_real_alpha": false,
          "useful_bbox": [
            0,
            0,
            1366,
            768
          ],
          "bytes": 1928625,
          "sha256_16": "785511e851bd0285"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-REF-V2-S01",
      "name_vi": "Bảng 01 V2 · Giao Diện UI/HUD & Nút Bấm",
      "group": "01-reference",
      "version": "2.0.0",
      "purpose": "Tài sản gốc trích từ Tu_Tien_Thien_Menh_Full_Asset_Pack_v2.pdf làm chuẩn tham chiếu chính thức.",
      "reference_images": [],
      "actual_model": "Gemini (bộ V2 chủ dự án cung cấp)",
      "production_prompt": "(Nguồn gốc từ bộ V2 PDF — không tạo lại)",
      "dimensions": "1344x756",
      "camera_angle": "2D / 2.5D V2",
      "anchor": [
        0.5,
        1.0
      ],
      "useful_bbox": [
        0,
        0,
        1344,
        756
      ],
      "scale_spec": "Nguồn PDF nén JPEG 1344x756",
      "layers": [
        "flattened RGB on #000000 (trừ Bảng 03)"
      ],
      "status": "REFERENCE",
      "relations": [
        "Tu_Tien_Thien_Menh_Config_v2.json"
      ],
      "qa_result": "B — Cần tách alpha từ PNG gốc",
      "integration_readiness": "Tham chiếu gốc (không tích hợp trực tiếp khi chưa xử lý alpha/cắt ô)",
      "original_path": "01-reference/v2-official-pack/extracted-images/sheet-000.png",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1344,
          "height": 756,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 796375,
          "sha256_16": "e307189425a95f27"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-REF-V2-S02",
      "name_vi": "Bảng 02 V2 · 24 Vật Phẩm, Đan Dược, Pháp Bảo & Bí Kíp",
      "group": "01-reference",
      "version": "2.0.0",
      "purpose": "Tài sản gốc trích từ Tu_Tien_Thien_Menh_Full_Asset_Pack_v2.pdf làm chuẩn tham chiếu chính thức.",
      "reference_images": [],
      "actual_model": "Gemini (bộ V2 chủ dự án cung cấp)",
      "production_prompt": "(Nguồn gốc từ bộ V2 PDF — không tạo lại)",
      "dimensions": "1344x756",
      "camera_angle": "2D / 2.5D V2",
      "anchor": [
        0.5,
        1.0
      ],
      "useful_bbox": [
        0,
        0,
        1344,
        756
      ],
      "scale_spec": "Nguồn PDF nén JPEG 1344x756",
      "layers": [
        "flattened RGB on #000000 (trừ Bảng 03)"
      ],
      "status": "REFERENCE",
      "relations": [
        "Tu_Tien_Thien_Menh_Config_v2.json"
      ],
      "qa_result": "B — Tách lớp VFX khỏi nền đen",
      "integration_readiness": "Tham chiếu gốc (không tích hợp trực tiếp khi chưa xử lý alpha/cắt ô)",
      "original_path": "01-reference/v2-official-pack/extracted-images/sheet-001.png",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1344,
          "height": 756,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 915160,
          "sha256_16": "6005a0768c918c00"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-REF-V2-S03",
      "name_vi": "Bảng 03 V2 · Bản Đồ Thế Giới Đại Lục Tu Tiên (Chuẩn màu & thế giới)",
      "group": "01-reference",
      "version": "2.0.0",
      "purpose": "Tài sản gốc trích từ Tu_Tien_Thien_Menh_Full_Asset_Pack_v2.pdf làm chuẩn tham chiếu chính thức.",
      "reference_images": [],
      "actual_model": "Gemini (bộ V2 chủ dự án cung cấp)",
      "production_prompt": "(Nguồn gốc từ bộ V2 PDF — không tạo lại)",
      "dimensions": "1344x756",
      "camera_angle": "2D / 2.5D V2",
      "anchor": [
        0.5,
        1.0
      ],
      "useful_bbox": [
        0,
        0,
        1344,
        756
      ],
      "scale_spec": "Nguồn PDF nén JPEG 1344x756",
      "layers": [
        "flattened RGB on #000000 (trừ Bảng 03)"
      ],
      "status": "REFERENCE",
      "relations": [
        "Tu_Tien_Thien_Menh_Config_v2.json"
      ],
      "qa_result": "A/D — Chuẩn tham chiếu thế giới",
      "integration_readiness": "Tham chiếu gốc (không tích hợp trực tiếp khi chưa xử lý alpha/cắt ô)",
      "original_path": "01-reference/v2-official-pack/extracted-images/sheet-002.png",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1344,
          "height": 756,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 1790853,
          "sha256_16": "b0a7f7eff297373c"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-REF-V2-S05",
      "name_vi": "Bảng 05 V2 · Boss Ma Tướng / Thiên Ma Vực Ngoại (439px chồng ranh)",
      "group": "01-reference",
      "version": "2.0.0",
      "purpose": "Tài sản gốc trích từ Tu_Tien_Thien_Menh_Full_Asset_Pack_v2.pdf làm chuẩn tham chiếu chính thức.",
      "reference_images": [],
      "actual_model": "Gemini (bộ V2 chủ dự án cung cấp)",
      "production_prompt": "(Nguồn gốc từ bộ V2 PDF — không tạo lại)",
      "dimensions": "1344x756",
      "camera_angle": "2D / 2.5D V2",
      "anchor": [
        0.5,
        1.0
      ],
      "useful_bbox": [
        0,
        0,
        1344,
        756
      ],
      "scale_spec": "Nguồn PDF nén JPEG 1344x756",
      "layers": [
        "flattened RGB on #000000 (trừ Bảng 03)"
      ],
      "status": "REFERENCE",
      "relations": [
        "Tu_Tien_Thien_Menh_Config_v2.json"
      ],
      "qa_result": "C/D — Chồng biên & nền đen",
      "integration_readiness": "Tham chiếu gốc (không tích hợp trực tiếp khi chưa xử lý alpha/cắt ô)",
      "original_path": "01-reference/v2-official-pack/extracted-images/sheet-003.png",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1344,
          "height": 756,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 914508,
          "sha256_16": "a36ae646621bb955"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-REF-V2-S06",
      "name_vi": "Bảng 06 V2 · Tiên Đế & Thần Tướng Thiên Giới (410px chồng ranh)",
      "group": "01-reference",
      "version": "2.0.0",
      "purpose": "Tài sản gốc trích từ Tu_Tien_Thien_Menh_Full_Asset_Pack_v2.pdf làm chuẩn tham chiếu chính thức.",
      "reference_images": [],
      "actual_model": "Gemini (bộ V2 chủ dự án cung cấp)",
      "production_prompt": "(Nguồn gốc từ bộ V2 PDF — không tạo lại)",
      "dimensions": "1344x756",
      "camera_angle": "2D / 2.5D V2",
      "anchor": [
        0.5,
        1.0
      ],
      "useful_bbox": [
        0,
        0,
        1344,
        756
      ],
      "scale_spec": "Nguồn PDF nén JPEG 1344x756",
      "layers": [
        "flattened RGB on #000000 (trừ Bảng 03)"
      ],
      "status": "REFERENCE",
      "relations": [
        "Tu_Tien_Thien_Menh_Config_v2.json"
      ],
      "qa_result": "D — Tham chiếu tạo hình",
      "integration_readiness": "Tham chiếu gốc (không tích hợp trực tiếp khi chưa xử lý alpha/cắt ô)",
      "original_path": "01-reference/v2-official-pack/extracted-images/sheet-004.png",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1344,
          "height": 756,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 996831,
          "sha256_16": "072652a8c745175e"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-REF-V2-S07",
      "name_vi": "Bảng 07 V2 · Thánh Nhân & Cổ Thần Thượng Cổ (225px chồng ranh)",
      "group": "01-reference",
      "version": "2.0.0",
      "purpose": "Tài sản gốc trích từ Tu_Tien_Thien_Menh_Full_Asset_Pack_v2.pdf làm chuẩn tham chiếu chính thức.",
      "reference_images": [],
      "actual_model": "Gemini (bộ V2 chủ dự án cung cấp)",
      "production_prompt": "(Nguồn gốc từ bộ V2 PDF — không tạo lại)",
      "dimensions": "1344x756",
      "camera_angle": "2D / 2.5D V2",
      "anchor": [
        0.5,
        1.0
      ],
      "useful_bbox": [
        0,
        0,
        1344,
        756
      ],
      "scale_spec": "Nguồn PDF nén JPEG 1344x756",
      "layers": [
        "flattened RGB on #000000 (trừ Bảng 03)"
      ],
      "status": "REFERENCE",
      "relations": [
        "Tu_Tien_Thien_Menh_Config_v2.json"
      ],
      "qa_result": "D — Tham chiếu tạo hình",
      "integration_readiness": "Tham chiếu gốc (không tích hợp trực tiếp khi chưa xử lý alpha/cắt ô)",
      "original_path": "01-reference/v2-official-pack/extracted-images/sheet-005.png",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1344,
          "height": 756,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 902458,
          "sha256_16": "8fc0f298885bc30e"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-REF-V2-S08",
      "name_vi": "Bảng 08 V2 · Ma Thần Thượng Cổ / Tổ Vu (315px chồng ranh)",
      "group": "01-reference",
      "version": "2.0.0",
      "purpose": "Tài sản gốc trích từ Tu_Tien_Thien_Menh_Full_Asset_Pack_v2.pdf làm chuẩn tham chiếu chính thức.",
      "reference_images": [],
      "actual_model": "Gemini (bộ V2 chủ dự án cung cấp)",
      "production_prompt": "(Nguồn gốc từ bộ V2 PDF — không tạo lại)",
      "dimensions": "1344x756",
      "camera_angle": "2D / 2.5D V2",
      "anchor": [
        0.5,
        1.0
      ],
      "useful_bbox": [
        0,
        0,
        1344,
        756
      ],
      "scale_spec": "Nguồn PDF nén JPEG 1344x756",
      "layers": [
        "flattened RGB on #000000 (trừ Bảng 03)"
      ],
      "status": "REFERENCE",
      "relations": [
        "Tu_Tien_Thien_Menh_Config_v2.json"
      ],
      "qa_result": "D — Tham chiếu tạo hình",
      "integration_readiness": "Tham chiếu gốc (không tích hợp trực tiếp khi chưa xử lý alpha/cắt ô)",
      "original_path": "01-reference/v2-official-pack/extracted-images/sheet-006.png",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1344,
          "height": 756,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 943218,
          "sha256_16": "2dca3bbbcb9ec0fa"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-REF-V2-S09",
      "name_vi": "Bảng 09 V2 · Thần Thú Tứ Tượng & Kỳ Lân (Chuẩn Bạch Hổ · 667px chồng ranh)",
      "group": "01-reference",
      "version": "2.0.0",
      "purpose": "Tài sản gốc trích từ Tu_Tien_Thien_Menh_Full_Asset_Pack_v2.pdf làm chuẩn tham chiếu chính thức.",
      "reference_images": [],
      "actual_model": "Gemini (bộ V2 chủ dự án cung cấp)",
      "production_prompt": "(Nguồn gốc từ bộ V2 PDF — không tạo lại)",
      "dimensions": "1344x756",
      "camera_angle": "2D / 2.5D V2",
      "anchor": [
        0.5,
        1.0
      ],
      "useful_bbox": [
        0,
        0,
        1344,
        756
      ],
      "scale_spec": "Nguồn PDF nén JPEG 1344x756",
      "layers": [
        "flattened RGB on #000000 (trừ Bảng 03)"
      ],
      "status": "REFERENCE",
      "relations": [
        "Tu_Tien_Thien_Menh_Config_v2.json"
      ],
      "qa_result": "D — Chuẩn nhận dạng Bạch Hổ",
      "integration_readiness": "Tham chiếu gốc (không tích hợp trực tiếp khi chưa xử lý alpha/cắt ô)",
      "original_path": "01-reference/v2-official-pack/extracted-images/sheet-007.png",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1344,
          "height": 756,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 871710,
          "sha256_16": "e53d519abb42a36b"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-REF-V2-S10",
      "name_vi": "Bảng 10 V2 · Thần Thú Biến Dị / Ác Thú Hồng Hoang (525px chồng ranh)",
      "group": "01-reference",
      "version": "2.0.0",
      "purpose": "Tài sản gốc trích từ Tu_Tien_Thien_Menh_Full_Asset_Pack_v2.pdf làm chuẩn tham chiếu chính thức.",
      "reference_images": [],
      "actual_model": "Gemini (bộ V2 chủ dự án cung cấp)",
      "production_prompt": "(Nguồn gốc từ bộ V2 PDF — không tạo lại)",
      "dimensions": "1344x756",
      "camera_angle": "2D / 2.5D V2",
      "anchor": [
        0.5,
        1.0
      ],
      "useful_bbox": [
        0,
        0,
        1344,
        756
      ],
      "scale_spec": "Nguồn PDF nén JPEG 1344x756",
      "layers": [
        "flattened RGB on #000000 (trừ Bảng 03)"
      ],
      "status": "REFERENCE",
      "relations": [
        "Tu_Tien_Thien_Menh_Config_v2.json"
      ],
      "qa_result": "D — Tham chiếu tạo hình",
      "integration_readiness": "Tham chiếu gốc (không tích hợp trực tiếp khi chưa xử lý alpha/cắt ô)",
      "original_path": "01-reference/v2-official-pack/extracted-images/sheet-008.png",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1344,
          "height": 756,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 874946,
          "sha256_16": "04d179ddcb5e59d2"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-REF-V2-S11",
      "name_vi": "Bảng 11 V2 · Animation Kiếm Tu Chạy & Ngự Kiếm (144px chồng ranh)",
      "group": "01-reference",
      "version": "2.0.0",
      "purpose": "Tài sản gốc trích từ Tu_Tien_Thien_Menh_Full_Asset_Pack_v2.pdf làm chuẩn tham chiếu chính thức.",
      "reference_images": [],
      "actual_model": "Gemini (bộ V2 chủ dự án cung cấp)",
      "production_prompt": "(Nguồn gốc từ bộ V2 PDF — không tạo lại)",
      "dimensions": "1344x756",
      "camera_angle": "2D / 2.5D V2",
      "anchor": [
        0.5,
        1.0
      ],
      "useful_bbox": [
        0,
        0,
        1344,
        756
      ],
      "scale_spec": "Nguồn PDF nén JPEG 1344x756",
      "layers": [
        "flattened RGB on #000000 (trừ Bảng 03)"
      ],
      "status": "REFERENCE",
      "relations": [
        "Tu_Tien_Thien_Menh_Config_v2.json"
      ],
      "qa_result": "C — Lỗi 2 kiếm khi ngự kiếm & 224x378/ô",
      "integration_readiness": "Tham chiếu gốc (không tích hợp trực tiếp khi chưa xử lý alpha/cắt ô)",
      "original_path": "01-reference/v2-official-pack/extracted-images/sheet-009.png",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1344,
          "height": 756,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 847824,
          "sha256_16": "f98b3ae367adbdaf"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-REF-V2-S12",
      "name_vi": "Bảng 12 V2 · Animation Kiếm Tu Xuất Chiêu & Triệu Hồi (179px chồng ranh)",
      "group": "01-reference",
      "version": "2.0.0",
      "purpose": "Tài sản gốc trích từ Tu_Tien_Thien_Menh_Full_Asset_Pack_v2.pdf làm chuẩn tham chiếu chính thức.",
      "reference_images": [],
      "actual_model": "Gemini (bộ V2 chủ dự án cung cấp)",
      "production_prompt": "(Nguồn gốc từ bộ V2 PDF — không tạo lại)",
      "dimensions": "1344x756",
      "camera_angle": "2D / 2.5D V2",
      "anchor": [
        0.5,
        1.0
      ],
      "useful_bbox": [
        0,
        0,
        1344,
        756
      ],
      "scale_spec": "Nguồn PDF nén JPEG 1344x756",
      "layers": [
        "flattened RGB on #000000 (trừ Bảng 03)"
      ],
      "status": "REFERENCE",
      "relations": [
        "Tu_Tien_Thien_Menh_Config_v2.json"
      ],
      "qa_result": "C — Trôi màu đai áo & dính VFX",
      "integration_readiness": "Tham chiếu gốc (không tích hợp trực tiếp khi chưa xử lý alpha/cắt ô)",
      "original_path": "01-reference/v2-official-pack/extracted-images/sheet-010.png",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1344,
          "height": 756,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 1023896,
          "sha256_16": "0b2468882a910dc1"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-REF-V2-S13",
      "name_vi": "Bảng 13 V2 · Animation Kiếm Tu Đứng Chờ & Trúng Đòn (Chuẩn Kiếm Tu gốc)",
      "group": "01-reference",
      "version": "2.0.0",
      "purpose": "Tài sản gốc trích từ Tu_Tien_Thien_Menh_Full_Asset_Pack_v2.pdf làm chuẩn tham chiếu chính thức.",
      "reference_images": [],
      "actual_model": "Gemini (bộ V2 chủ dự án cung cấp)",
      "production_prompt": "(Nguồn gốc từ bộ V2 PDF — không tạo lại)",
      "dimensions": "1344x756",
      "camera_angle": "2D / 2.5D V2",
      "anchor": [
        0.5,
        1.0
      ],
      "useful_bbox": [
        0,
        0,
        1344,
        756
      ],
      "scale_spec": "Nguồn PDF nén JPEG 1344x756",
      "layers": [
        "flattened RGB on #000000 (trừ Bảng 03)"
      ],
      "status": "REFERENCE",
      "relations": [
        "Tu_Tien_Thien_Menh_Config_v2.json"
      ],
      "qa_result": "C/D — Khung 0 chuẩn gốc; khung 3 đổi màu kiếm",
      "integration_readiness": "Tham chiếu gốc (không tích hợp trực tiếp khi chưa xử lý alpha/cắt ô)",
      "original_path": "01-reference/v2-official-pack/extracted-images/sheet-011.png",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1344,
          "height": 756,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 883410,
          "sha256_16": "9523b777810d805d"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-EXP-PRE-01",
      "name_vi": "Tiền-V2 · Phương án A (Bán tả thực) · Bạch Hổ",
      "group": "00-art-direction",
      "version": "0.1.0",
      "purpose": "Phương án thử nghiệm trước khi nhận bộ V2 — lưu bảo tồn làm tư liệu đối chứng (đã tạm dừng nhân rộng theo chỉ đạo).",
      "reference_images": [],
      "actual_model": "gemini-nano-banana-3",
      "production_prompt": "Pre-V2 comparative study: dir_a_bach_ho",
      "dimensions": "1152x864",
      "camera_angle": "3/4 hoặc 2.5D",
      "anchor": [
        0.5,
        0.9
      ],
      "useful_bbox": null,
      "scale_spec": "Concept đối chứng",
      "layers": [
        "full scene"
      ],
      "status": "EXPERIMENTAL",
      "relations": [
        "00-art-direction/ART_BIBLE_THIEN_MENH_V2_INHERITED.md"
      ],
      "qa_result": "Bảo tồn đối chứng — không nhân rộng vì lệch hệ 2D ink-line V2.",
      "integration_readiness": "Không tích hợp (tư liệu nghiên cứu)",
      "original_path": "00-art-direction/pre-v2-comparative-archive/dir_a_bach_ho_1798696445670.jpg",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1152,
          "height": 864,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 820908,
          "sha256_16": "a298d6f71a3ca32a"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-EXP-PRE-02",
      "name_vi": "Tiền-V2 · Phương án A (Bán tả thực) · Kiếm Tu",
      "group": "00-art-direction",
      "version": "0.1.0",
      "purpose": "Phương án thử nghiệm trước khi nhận bộ V2 — lưu bảo tồn làm tư liệu đối chứng (đã tạm dừng nhân rộng theo chỉ đạo).",
      "reference_images": [],
      "actual_model": "gemini-nano-banana-3",
      "production_prompt": "Pre-V2 comparative study: dir_a_kiem_tu",
      "dimensions": "864x1152",
      "camera_angle": "3/4 hoặc 2.5D",
      "anchor": [
        0.5,
        0.9
      ],
      "useful_bbox": null,
      "scale_spec": "Concept đối chứng",
      "layers": [
        "full scene"
      ],
      "status": "EXPERIMENTAL",
      "relations": [
        "00-art-direction/ART_BIBLE_THIEN_MENH_V2_INHERITED.md"
      ],
      "qa_result": "Bảo tồn đối chứng — không nhân rộng vì lệch hệ 2D ink-line V2.",
      "integration_readiness": "Không tích hợp (tư liệu nghiên cứu)",
      "original_path": "00-art-direction/pre-v2-comparative-archive/dir_a_kiem_tu_1798696386153.jpg",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 864,
          "height": 1152,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 760002,
          "sha256_16": "8d4ba74d8b64a5db"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-EXP-PRE-03",
      "name_vi": "Tiền-V2 · Phương án A (Bán tả thực) · Người dân",
      "group": "00-art-direction",
      "version": "0.1.0",
      "purpose": "Phương án thử nghiệm trước khi nhận bộ V2 — lưu bảo tồn làm tư liệu đối chứng (đã tạm dừng nhân rộng theo chỉ đạo).",
      "reference_images": [],
      "actual_model": "gemini-nano-banana-3",
      "production_prompt": "Pre-V2 comparative study: dir_a_nguoi_dan",
      "dimensions": "864x1152",
      "camera_angle": "3/4 hoặc 2.5D",
      "anchor": [
        0.5,
        0.9
      ],
      "useful_bbox": null,
      "scale_spec": "Concept đối chứng",
      "layers": [
        "full scene"
      ],
      "status": "EXPERIMENTAL",
      "relations": [
        "00-art-direction/ART_BIBLE_THIEN_MENH_V2_INHERITED.md"
      ],
      "qa_result": "Bảo tồn đối chứng — không nhân rộng vì lệch hệ 2D ink-line V2.",
      "integration_readiness": "Không tích hợp (tư liệu nghiên cứu)",
      "original_path": "00-art-direction/pre-v2-comparative-archive/dir_a_nguoi_dan_1798696442334.jpg",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 864,
          "height": 1152,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 840912,
          "sha256_16": "74e0e4c47adbddda"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-EXP-PRE-04",
      "name_vi": "Tiền-V2 · Phương án A (Bán tả thực) · Thôn Khởi Nguyên",
      "group": "00-art-direction",
      "version": "0.1.0",
      "purpose": "Phương án thử nghiệm trước khi nhận bộ V2 — lưu bảo tồn làm tư liệu đối chứng (đã tạm dừng nhân rộng theo chỉ đạo).",
      "reference_images": [],
      "actual_model": "gemini-nano-banana-3",
      "production_prompt": "Pre-V2 comparative study: dir_a_thon_khoi_nguyen",
      "dimensions": "1344x756",
      "camera_angle": "3/4 hoặc 2.5D",
      "anchor": [
        0.5,
        0.9
      ],
      "useful_bbox": null,
      "scale_spec": "Concept đối chứng",
      "layers": [
        "full scene"
      ],
      "status": "EXPERIMENTAL",
      "relations": [
        "00-art-direction/ART_BIBLE_THIEN_MENH_V2_INHERITED.md"
      ],
      "qa_result": "Bảo tồn đối chứng — không nhân rộng vì lệch hệ 2D ink-line V2.",
      "integration_readiness": "Không tích hợp (tư liệu nghiên cứu)",
      "original_path": "00-art-direction/pre-v2-comparative-archive/dir_a_thon_khoi_nguyen_1798696388644.jpg",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1344,
          "height": 756,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 1039487,
          "sha256_16": "90307c42287fb827"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-EXP-PRE-05",
      "name_vi": "Tiền-V2 · Phương án B (Thủy mặc khoáng vật) · Bạch Hổ",
      "group": "00-art-direction",
      "version": "0.1.0",
      "purpose": "Phương án thử nghiệm trước khi nhận bộ V2 — lưu bảo tồn làm tư liệu đối chứng (đã tạm dừng nhân rộng theo chỉ đạo).",
      "reference_images": [],
      "actual_model": "gemini-nano-banana-3",
      "production_prompt": "Pre-V2 comparative study: dir_b_bach_ho",
      "dimensions": "1152x864",
      "camera_angle": "3/4 hoặc 2.5D",
      "anchor": [
        0.5,
        0.9
      ],
      "useful_bbox": null,
      "scale_spec": "Concept đối chứng",
      "layers": [
        "full scene"
      ],
      "status": "EXPERIMENTAL",
      "relations": [
        "00-art-direction/ART_BIBLE_THIEN_MENH_V2_INHERITED.md"
      ],
      "qa_result": "Bảo tồn đối chứng — không nhân rộng vì lệch hệ 2D ink-line V2.",
      "integration_readiness": "Không tích hợp (tư liệu nghiên cứu)",
      "original_path": "00-art-direction/pre-v2-comparative-archive/dir_b_bach_ho_1798696447765.jpg",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1152,
          "height": 864,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 926087,
          "sha256_16": "9694702096e8d708"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-EXP-PRE-06",
      "name_vi": "Tiền-V2 · Phương án B (Thủy mặc khoáng vật) · Kiếm Tu",
      "group": "00-art-direction",
      "version": "0.1.0",
      "purpose": "Phương án thử nghiệm trước khi nhận bộ V2 — lưu bảo tồn làm tư liệu đối chứng (đã tạm dừng nhân rộng theo chỉ đạo).",
      "reference_images": [],
      "actual_model": "gemini-nano-banana-3",
      "production_prompt": "Pre-V2 comparative study: dir_b_kiem_tu",
      "dimensions": "864x1152",
      "camera_angle": "3/4 hoặc 2.5D",
      "anchor": [
        0.5,
        0.9
      ],
      "useful_bbox": null,
      "scale_spec": "Concept đối chứng",
      "layers": [
        "full scene"
      ],
      "status": "EXPERIMENTAL",
      "relations": [
        "00-art-direction/ART_BIBLE_THIEN_MENH_V2_INHERITED.md"
      ],
      "qa_result": "Bảo tồn đối chứng — không nhân rộng vì lệch hệ 2D ink-line V2.",
      "integration_readiness": "Không tích hợp (tư liệu nghiên cứu)",
      "original_path": "00-art-direction/pre-v2-comparative-archive/dir_b_kiem_tu_1798696394904.jpg",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 864,
          "height": 1152,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 844903,
          "sha256_16": "644d197b6f770d87"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-EXP-PRE-07",
      "name_vi": "Tiền-V2 · Phương án B (Thủy mặc khoáng vật) · Người dân",
      "group": "00-art-direction",
      "version": "0.1.0",
      "purpose": "Phương án thử nghiệm trước khi nhận bộ V2 — lưu bảo tồn làm tư liệu đối chứng (đã tạm dừng nhân rộng theo chỉ đạo).",
      "reference_images": [],
      "actual_model": "gemini-nano-banana-3",
      "production_prompt": "Pre-V2 comparative study: dir_b_nguoi_dan",
      "dimensions": "864x1152",
      "camera_angle": "3/4 hoặc 2.5D",
      "anchor": [
        0.5,
        0.9
      ],
      "useful_bbox": null,
      "scale_spec": "Concept đối chứng",
      "layers": [
        "full scene"
      ],
      "status": "EXPERIMENTAL",
      "relations": [
        "00-art-direction/ART_BIBLE_THIEN_MENH_V2_INHERITED.md"
      ],
      "qa_result": "Bảo tồn đối chứng — không nhân rộng vì lệch hệ 2D ink-line V2.",
      "integration_readiness": "Không tích hợp (tư liệu nghiên cứu)",
      "original_path": "00-art-direction/pre-v2-comparative-archive/dir_b_nguoi_dan_1798696445473.jpg",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 864,
          "height": 1152,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 907558,
          "sha256_16": "6fc8439ce8cfa3ff"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-EXP-PRE-08",
      "name_vi": "Tiền-V2 · Phương án B (Thủy mặc khoáng vật) · Thôn Khởi Nguyên",
      "group": "00-art-direction",
      "version": "0.1.0",
      "purpose": "Phương án thử nghiệm trước khi nhận bộ V2 — lưu bảo tồn làm tư liệu đối chứng (đã tạm dừng nhân rộng theo chỉ đạo).",
      "reference_images": [],
      "actual_model": "gemini-nano-banana-3",
      "production_prompt": "Pre-V2 comparative study: dir_b_thon_khoi_nguyen",
      "dimensions": "1344x756",
      "camera_angle": "3/4 hoặc 2.5D",
      "anchor": [
        0.5,
        0.9
      ],
      "useful_bbox": null,
      "scale_spec": "Concept đối chứng",
      "layers": [
        "full scene"
      ],
      "status": "EXPERIMENTAL",
      "relations": [
        "00-art-direction/ART_BIBLE_THIEN_MENH_V2_INHERITED.md"
      ],
      "qa_result": "Bảo tồn đối chứng — không nhân rộng vì lệch hệ 2D ink-line V2.",
      "integration_readiness": "Không tích hợp (tư liệu nghiên cứu)",
      "original_path": "00-art-direction/pre-v2-comparative-archive/dir_b_thon_khoi_nguyen_1798696387897.jpg",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1344,
          "height": 756,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 1022380,
          "sha256_16": "560c8741ccaf72ce"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-EXP-PRE-09",
      "name_vi": "Tiền-V2 · Phương án C (Kỳ ảo chiều sâu) · Bạch Hổ",
      "group": "00-art-direction",
      "version": "0.1.0",
      "purpose": "Phương án thử nghiệm trước khi nhận bộ V2 — lưu bảo tồn làm tư liệu đối chứng (đã tạm dừng nhân rộng theo chỉ đạo).",
      "reference_images": [],
      "actual_model": "gemini-nano-banana-3",
      "production_prompt": "Pre-V2 comparative study: dir_c_bach_ho",
      "dimensions": "1152x864",
      "camera_angle": "3/4 hoặc 2.5D",
      "anchor": [
        0.5,
        0.9
      ],
      "useful_bbox": null,
      "scale_spec": "Concept đối chứng",
      "layers": [
        "full scene"
      ],
      "status": "EXPERIMENTAL",
      "relations": [
        "00-art-direction/ART_BIBLE_THIEN_MENH_V2_INHERITED.md"
      ],
      "qa_result": "Bảo tồn đối chứng — không nhân rộng vì lệch hệ 2D ink-line V2.",
      "integration_readiness": "Không tích hợp (tư liệu nghiên cứu)",
      "original_path": "00-art-direction/pre-v2-comparative-archive/dir_c_bach_ho_1798696460397.jpg",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1152,
          "height": 864,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 736274,
          "sha256_16": "94f1292b71c7d9ed"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-EXP-PRE-10",
      "name_vi": "Tiền-V2 · Phương án C (Kỳ ảo chiều sâu) · Kiếm Tu",
      "group": "00-art-direction",
      "version": "0.1.0",
      "purpose": "Phương án thử nghiệm trước khi nhận bộ V2 — lưu bảo tồn làm tư liệu đối chứng (đã tạm dừng nhân rộng theo chỉ đạo).",
      "reference_images": [],
      "actual_model": "gemini-nano-banana-3",
      "production_prompt": "Pre-V2 comparative study: dir_c_kiem_tu",
      "dimensions": "864x1152",
      "camera_angle": "3/4 hoặc 2.5D",
      "anchor": [
        0.5,
        0.9
      ],
      "useful_bbox": null,
      "scale_spec": "Concept đối chứng",
      "layers": [
        "full scene"
      ],
      "status": "EXPERIMENTAL",
      "relations": [
        "00-art-direction/ART_BIBLE_THIEN_MENH_V2_INHERITED.md"
      ],
      "qa_result": "Bảo tồn đối chứng — không nhân rộng vì lệch hệ 2D ink-line V2.",
      "integration_readiness": "Không tích hợp (tư liệu nghiên cứu)",
      "original_path": "00-art-direction/pre-v2-comparative-archive/dir_c_kiem_tu_1798696384548.jpg",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 864,
          "height": 1152,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 733406,
          "sha256_16": "489525e8518ba717"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-EXP-PRE-11",
      "name_vi": "Tiền-V2 · Phương án C (Kỳ ảo chiều sâu) · Người dân",
      "group": "00-art-direction",
      "version": "0.1.0",
      "purpose": "Phương án thử nghiệm trước khi nhận bộ V2 — lưu bảo tồn làm tư liệu đối chứng (đã tạm dừng nhân rộng theo chỉ đạo).",
      "reference_images": [],
      "actual_model": "gemini-nano-banana-3",
      "production_prompt": "Pre-V2 comparative study: dir_c_nguoi_dan",
      "dimensions": "864x1152",
      "camera_angle": "3/4 hoặc 2.5D",
      "anchor": [
        0.5,
        0.9
      ],
      "useful_bbox": null,
      "scale_spec": "Concept đối chứng",
      "layers": [
        "full scene"
      ],
      "status": "EXPERIMENTAL",
      "relations": [
        "00-art-direction/ART_BIBLE_THIEN_MENH_V2_INHERITED.md"
      ],
      "qa_result": "Bảo tồn đối chứng — không nhân rộng vì lệch hệ 2D ink-line V2.",
      "integration_readiness": "Không tích hợp (tư liệu nghiên cứu)",
      "original_path": "00-art-direction/pre-v2-comparative-archive/dir_c_nguoi_dan_1798696454028.jpg",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 864,
          "height": 1152,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 857828,
          "sha256_16": "882fea2b9fe00ee4"
        },
        "processed": null
      }
    },
    {
      "asset_id": "VTC-EXP-PRE-12",
      "name_vi": "Tiền-V2 · Phương án C (Kỳ ảo chiều sâu) · Thôn Khởi Nguyên",
      "group": "00-art-direction",
      "version": "0.1.0",
      "purpose": "Phương án thử nghiệm trước khi nhận bộ V2 — lưu bảo tồn làm tư liệu đối chứng (đã tạm dừng nhân rộng theo chỉ đạo).",
      "reference_images": [],
      "actual_model": "gemini-nano-banana-3",
      "production_prompt": "Pre-V2 comparative study: dir_c_thon_khoi_nguyen",
      "dimensions": "1344x756",
      "camera_angle": "3/4 hoặc 2.5D",
      "anchor": [
        0.5,
        0.9
      ],
      "useful_bbox": null,
      "scale_spec": "Concept đối chứng",
      "layers": [
        "full scene"
      ],
      "status": "EXPERIMENTAL",
      "relations": [
        "00-art-direction/ART_BIBLE_THIEN_MENH_V2_INHERITED.md"
      ],
      "qa_result": "Bảo tồn đối chứng — không nhân rộng vì lệch hệ 2D ink-line V2.",
      "integration_readiness": "Không tích hợp (tư liệu nghiên cứu)",
      "original_path": "00-art-direction/pre-v2-comparative-archive/dir_c_thon_khoi_nguyen_1798696388906.jpg",
      "processed_path": null,
      "file_meta": {
        "original": {
          "width": 1344,
          "height": 756,
          "mode": "RGB",
          "has_alpha": false,
          "has_real_alpha": false,
          "useful_bbox": null,
          "bytes": 988298,
          "sha256_16": "f05dc7259d531829"
        },
        "processed": null
      }
    }
  ]
};
