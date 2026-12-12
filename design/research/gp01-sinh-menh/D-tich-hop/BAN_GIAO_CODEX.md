# Hồ sơ bàn giao Codex · GP01 Sinh Mệnh

> Trạng thái: **GP01 kết thúc, chờ nghiệm thu bằng tài sản mỹ thuật thật.** Chưa làm gì trong game.
> Nhánh `research/gp01-sinh-menh`. Commit, danh sách tệp và vấn đề chưa giải quyết: README.md, mục "Bàn giao". Không merge, không sửa `main`, không phát hành, không đụng bản lưu.
> Tranh hiện có là tài sản thử vẽ bằng mã, không phải tranh Thạch Tam chính thức.

## 0. Quyết định của chủ dự án (Decision Gate 01, 12/12/2026)

| Mục | Quyết định | Hệ quả cho mã |
| --- | --- | --- |
| Quy chuẩn layer | **Thử** quy chuẩn mới (hướng model sheet, màu gốc + sắc độ mềm, hướng sáng do hệ kết xuất) **chỉ trong GP01**. Giữ quy chuẩn cũ làm đối chứng | Shader `uLive=1` cho lớp màu gốc, `uLive=0` cho lớp vẽ sẵn sáng (đối chứng). PRODUCTION_PACK không đổi |
| Normal map | Thử cho bàn tay, búa và bộ phận thực sự cần; không bắt buộc cho mọi tài sản | `uLive=2` (lớp cứng + normal map), `uLive=3` (lớp cứng màu gốc, không normal map); bàn tay trong dải dùng pháp tuyến trụ, tắt bằng `flatHands` |
| Tách nền | Không tăng sáng toàn thân, không viền nhân tạo, không phá thống nhất cảnh. Dùng ánh dội tự nhiên, tương phản cục bộ. 30/255 chỉ là tham chiếu | `sep:'tuongPhan'`: phía khuất sáng mất bớt ánh trời khi đứng giữa nắng (`shadowK=0,7·sun`), ánh dội ấm từ sân lên mặt dưới (`ground=0,3·sun`). Viền sáng mặc định tắt |
| Hiệu năng | Ưu tiên nút thắt cảnh nền, đặc biệt cột nắng. Không đổi engine. Hướng 60 FPS máy tính, ≥ 30 FPS điện thoại cấu hình thấp (chưa có máy thật) | `js/scene-opt.js`, ba mức chất lượng |

Còn mở: **dải liền cho chi** (lưới lai cần tranh dải liền theo chuỗi xương; định dạng B là bộ phận rời). Xem QUY_TRINH.md.

## 1. Thành phần đã chọn và nơi lấy mã

| Phần | Lấy từ | Ghi chú |
| --- | --- | --- |
| Rig, đời sống, IK, nhịp gõ | `gr02-vertical-slice/labs/shared/tt3.js` (`Life`, `solve`) | Không đổi bảng nhịp, tiếp xúc, tầm với |
| Thứ cấp | `A-hoat-anh-mem/lib/life2.js` (`Life2`, bộ `vuaPhai`, trộn chéo 0,28 s) | Giữ: chuyển trọng tâm, khăn/vạt áo, thở. Chớp mắt, ánh mắt, phản lực: chờ chủ dự án xem trên tranh thật |
| Khớp | `A-hoat-anh-mem/lib/body.js` `buildGeometry(sk,'C',{skin:'rot',band:.5})` | Nếu tranh thật là bộ phận rời: `B-lap-rap/js/runtime.js` |
| Lắp ráp, định dạng | `B-lap-rap/js/format.js`, `runtime.js`, `bones.js` | `bonesFromV3(S)` nhận thẳng đầu ra `Life2` (kiểm thử D) |
| Ánh sáng | `C-…/shared/lightmodel.js` `lightFor` + `D-tich-hop/js/light.js` | Nhân vật và cảnh đọc cùng cột nắng |
| Shader nhân vật | `D-tich-hop/js/glchar.js` (`LitGL`) | Bố cục đỉnh 10 số như A; 4 chế độ sáng (`uLive` 0–3) |
| Normal map | `D-tich-hop/js/normalmap.js` | `normalFromAlpha` (búa), `+ addDetail` (bàn tay), `normalFromLights` (4 ảnh). Thuần, chạy được trong node để làm công cụ đóng gói |
| Bóng | `C-…/shared/render2d.js` `contactAO`, `CharRT.cast(…,{mode:'rtLow'})` | Bóng tiếp xúc luôn có; bóng đổ chỉ khi `sun > 0,08`. Bỏ `castShadow` vẽ lại nhân vật của Lab 07 |
| Cảnh nền | `D-tich-hop/js/scene-opt.js` `createSceneRenderer(V).render(ctx,w,h,t,dt,opts,'vua')` | Lớp tĩnh và cột nắng vẽ sẵn; hình giống gốc (sai khác trung bình 0,42/255, 0 % điểm ảnh lệch > 8) |
| Hồ sơ kỹ thuật | Nút "Xuất hồ sơ kỹ thuật" → `sinh-menh.profile.json` (`thien-menh.sinh-menh-profile` v2) | Ghi lựa chọn khớp, thứ cấp, sáng, normal map, bóng, mức môi trường |

## 2. Vòng vẽ (đúng thứ tự trong phòng thử)

```
o   = life2.step(dt)                                   // {S, sk, extra, skirtAdd, state}
lt  = sceneLight(minute, {sep:'tuongPhan', x})          // D/js/light.js
scene.render(ctx, w, h, t, dt, {minute, ttDraw}, 'vua') // D/js/scene-opt.js; ttDraw vẽ nhân vật ở đúng lớp
  ttDraw: items = scene.items(buildGeometry(o.sk,'C',{skin:'rot',band:.5,skirtAdd:o.skirtAdd}), o.sk, {policy:'live', glr, extra:o.extra})
          (búa: thay bằng lớp màu gốc + normal map, mode 2)
          glr.draw(items, view, shaderLight(lt))
          contactAO(ctx, o.S, lt); if (lt.castOn) rt.cast(ctx, lt, {mode:'rtLow'}); rt.draw(ctx); mạt đá
```

## 3. Hiệu năng: đã làm, chưa làm

Đã làm trong phòng thử: vẽ sẵn lớp tĩnh; cột nắng lọc blur một lần khi đổi giờ; vignette vẽ sẵn; khí quyển cập nhật 30 lần/s (mức thấp).
Đã thử và bỏ: vẽ cột nắng, khí quyển ở ½ độ phân giải (trên Canvas 2D raster bằng CPU, bước phóng to đắt hơn phần tiết kiệm; `HALF_RES` để đo lại trên GPU thật).

Còn phải làm khi tích hợp:
1. Vẽ nhân vật thẳng vào lớp WebGL2 trên cảnh, bỏ bước chép canvas WebGL sang Canvas 2D (phần đắt nhất của nhân vật trong phòng thử).
2. Gộp atlas dùng chung: phòng thử dùng 14 lần vẽ mỗi nhân vật; `C-…/shared/gl.js` đã chứng minh 1 atlas = 1 lần vẽ (32 nhân vật = 2).
3. Đưa cách vẽ sẵn cột nắng vào `gr02` (chỉ khi được giao; GP01 không sửa gr02).
4. Mức chất lượng cho game: Cao = gốc; Cân bằng = vẽ sẵn (mặc định); Thấp = thêm khí quyển 30 lần/s, tắt bóng đổ, 1 nhân vật nền. Chọn bằng số đo trên máy thật.
5. **Đo trên điện thoại thật** trước mọi tuyên bố (mục 6).

## 4. Tiếp nhận tranh thật

Làm theo [NHAP_TRANH.md](NHAP_TRANH.md). Ba lớp đầu: cẳng tay gần, bàn tay nắm búa, búa; mỗi lớp hai bản (mới + cũ đối chứng). Nạp qua "Nạp cấu hình B / hồ sơ…" (ảnh `tt_<id>.png` hoặc gói JSON xuất từ Assembly Lab). Dải lưới của A hiện chỉ có tranh thử.

## 5. Kiểm thử phải giữ xanh

```
node --test design/research/gp01-sinh-menh/A-hoat-anh-mem/tests/a.test.js                    # 10
node --test design/research/gp01-sinh-menh/B-lap-rap/tests/lap-rap.test.js                    # 15
node --test design/research/gp01-sinh-menh/C-ket-xuat-anh-sang-hieu-nang/tests/c-render.test.js   # 7
node --test design/research/gp01-sinh-menh/D-tich-hop/tests/d.test.js                         # 9
node design/research/gp01-sinh-menh/D-tich-hop/tools/verify.mjs                               # Chromium, 0 lỗi console
```
Khi đưa vào game, theo AGENTS.md: cập nhật PROGRESS.md (ghi rõ phạm vi kiểm thử), ASSET_LICENSES.md (nguồn tranh AI), chạy `npm test`.

## 6. Đo trên điện thoại thật

`node design/research/gp01-sinh-menh/D-tich-hop/tools/serve.mjs --lan` → mở `http://<IP máy>:5198/gp01-sinh-menh/D-tich-hop/?view=scene&q=vua` trên điện thoại cùng mạng; HUD hiện thời gian khung. Hoặc `C-…/bench/bench-mot-tep.html` (một tệp, không cần máy chủ). Ghi lại máy, trình duyệt, FPS ở `q=cao` và `q=vua`.

## 7. Không được làm

- Không đổi tạo hình Thạch Tam, PRODUCTION_PACK, CHARACTER_BIBLE. Quy chuẩn mới chỉ trong GP01.
- Không sản xuất hàng loạt tranh. Không đánh giá nghệ thuật cuối bằng hình nhân dựng tạm.
- Không biến thứ cấp thành rung liên tục (ngưỡng 1,5 lần đảo chiều/s khi đứng chờ). Bộ "quá đà" là đối chứng âm.
- Không ghi "đạt hiệu năng trên điện thoại" khi chưa đo trên máy thật.
