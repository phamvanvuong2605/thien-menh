# Hồ sơ bàn giao Codex · GP01 Sinh Mệnh

> Dành cho Codex khi chủ dự án cho phép đưa nhân vật lắp ráp vào game. **Chưa làm gì trong game.** Nhánh `research/gp01-sinh-menh`, không merge, không sửa `main`, không đụng bản lưu.
> Tranh hiện có là tài sản thử vẽ bằng mã. Không dùng làm tranh Thạch Tam chính thức.

## 0. Trước khi bắt đầu

Ba quyết định phải có từ chủ dự án (xem [QUY_TRINH.md](QUY_TRINH.md), "Điểm còn mở"). Mỗi quyết định đổi một nhánh mã:

| Quyết định | Nếu giữ hiện hành | Nếu duyệt đề xuất |
| --- | --- | --- |
| Quy tắc vẽ lớp | Lớp vẽ sẵn sáng, shader chỉ nhân màu môi trường (`uLive=0`) | Lớp màu gốc, shader tính sáng theo giờ (`uLive=1`); normal map cho cẳng tay gần, bàn tay cầm búa, búa nếu duyệt |
| Tách nền giữa nắng | Không làm gì | `expo = 1 − 0,2·sun` (phương án đạt ở cả hai bộ tranh thử) hoặc sửa tranh nền |
| Dải liền cho chi | Lớp cứng chồng lấp (định dạng B hiện tại) | Lưới lai quanh khớp (A), định dạng B thêm khối `strips` |

## 1. Thành phần đã chọn và nơi lấy mã

| Phần | Lấy từ | Ghi chú |
| --- | --- | --- |
| Rig, đời sống, IK, nhịp gõ | `gr02-vertical-slice/labs/shared/tt3.js` (`Life`, `solve`) | Không đổi bảng nhịp, tiếp xúc, tầm với |
| Thứ cấp | `A-hoat-anh-mem/lib/life2.js` (`Life2`, bộ `vuaPhai`, trộn chéo 0,28 s) | Giữ: chuyển trọng tâm, khăn/vạt áo, thở. Chớp mắt, ánh mắt, phản lực: chờ chủ dự án xem |
| Khớp | `A-hoat-anh-mem/lib/body.js` `buildGeometry(sk,'C',{skin:'rot',band:.5})` | Chỉ khi duyệt dải liền; nếu không, dùng `B-lap-rap/js/runtime.js` |
| Lắp ráp, định dạng | `B-lap-rap/js/format.js`, `runtime.js`, `bones.js` | `bonesFromV3(S)` nhận thẳng đầu ra của `Life2` (kiểm thử D #5) |
| Ánh sáng theo giờ | `C-ket-xuat-anh-sang-hieu-nang/shared/lightmodel.js` `lightFor` + `D-tich-hop/js/light.js` | Đọc cột nắng của cảnh, nhân vật và cảnh dùng chung một nguồn sáng |
| Shader nhân vật | `D-tich-hop/js/glchar.js` (`LitGL`) | Công thức của C chạy trong shader; cùng bố cục đỉnh với A |
| Bóng | `C-…/shared/render2d.js` `contactAO`, `CharRT.cast(…,{mode:'rtLow'})` | Bóng tiếp xúc luôn có; bóng đổ chỉ khi `sun > 0,08`. Bỏ `castShadow` vẽ lại nhân vật của Lab 07 (≈ 5 ms mỗi nhân vật) |
| Hồ sơ kỹ thuật | Nút "Xuất cấu hình phòng thử" của D → `sinh-menh.profile.json` (`thien-menh.sinh-menh-profile` v1) | Ghi lựa chọn khớp, thứ cấp, sáng, bóng; mục `pending:true` là chưa duyệt |

## 2. Vòng vẽ một nhân vật (đúng thứ tự trong phòng thử D)

```
o   = life2.step(dt)                         // {S, sk, extra, skirtAdd, state}
lt  = sceneLight(minute, {sep, x})           // D/js/light.js
// a) lưới lai (WebGL2)
items = scene.items(buildGeometry(o.sk,'C',{skin:'rot',band:.5,skirtAdd:o.skirtAdd}), o.sk, {policy, glr, extra:o.extra})
glr.draw(items, view, shaderLight(lt))
// b) hoặc lớp lắp ráp (Canvas 2D)
drawAssembly(ctx, cfg, bonesFromV3(o.S), {...o.S.p, state:o.state}, getImage); rt.light(lt)
// hòa nhập
contactAO(ctx, o.S, lt); if (lt.castOn) rt.cast(ctx, lt, {mode:'rtLow'}); rt.draw(ctx); mạt đá
```

Phòng thử vẽ nhân vật WebGL vào canvas riêng rồi chép sang cảnh Canvas 2D (vì cảnh Vách Thợ là Canvas 2D). Trong game nên vẽ nhân vật thẳng vào lớp WebGL trên cảnh để bỏ bước chép.

## 3. Việc cần làm khi tích hợp vào game

1. Gộp lô: phòng thử dùng 14 lần vẽ (mỗi dải hoặc lớp một lần). Dùng atlas một tấm như `C-…/shared/gl.js` để còn **1 lần vẽ** mỗi nhân vật (C đo: 32 nhân vật = 2 lần vẽ).
2. Cảnh nền là nút thắt, không phải nhân vật: cột nắng lọc `blur(14px)` mỗi khung tốn khoảng 12 ms (C). Vẽ sẵn cột nắng khi đổi giờ. Việc này nằm trong gr02; chỉ làm khi được giao.
3. Lớp đùi gắn vào gốc IK ±0,35·hipW, không gắn `S.hip` (C đã sửa trong `shared/bones.js`; B dùng đúng điểm này).
4. Theo AGENTS.md: cập nhật PROGRESS.md (ghi rõ phạm vi kiểm thử), ASSET_LICENSES.md (nguồn tranh AI), chạy `npm test`.
5. Đo hiệu năng trên **điện thoại thật** trước khi tuyên bố bất cứ điều gì (`C-…/bench/bench-mot-tep.html` mở thẳng trên điện thoại, hoặc `D-tich-hop/tools/serve.mjs --lan`).

## 4. Kiểm thử phải giữ xanh

```
node --test design/research/gp01-sinh-menh/A-hoat-anh-mem/tests/a.test.js            # 10
node --test design/research/gp01-sinh-menh/B-lap-rap/tests/lap-rap.test.js            # 15
node --test design/research/gp01-sinh-menh/C-ket-xuat-anh-sang-hieu-nang/tests/c-render.test.js   # 7
node --test design/research/gp01-sinh-menh/D-tich-hop/tests/d.test.js                 # 6
node design/research/gp01-sinh-menh/D-tich-hop/tools/verify.mjs                       # trình duyệt thật, 0 lỗi console
```

## 5. Không được làm

- Không đổi tạo hình Thạch Tam, PRODUCTION_PACK, CHARACTER_BIBLE khi chủ dự án chưa duyệt.
- Không sản xuất hàng loạt tranh trước khi model sheet được duyệt.
- Không biến thứ cấp thành rung liên tục: ngưỡng đo 1,5 lần đảo chiều/s khi đứng chờ (A). Bộ "quá đà" là đối chứng âm, không dùng.
- Không ghi "chạy tốt trên điện thoại" khi chưa có số đo trên máy thật.
