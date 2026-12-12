# Định dạng cấu hình nhân vật lắp ráp — `thien-menh.character-assembly` v1

Một tệp JSON mô tả cách các ảnh bộ phận gắn lên xương của rig. Lab lắp ráp xuất và nạp lại tệp này. Luồng A và Luồng C nạp được bằng `js/runtime.js` + `js/bones.js` mà không cần giao diện.

## Cấu trúc

```jsonc
{
  "format": "thien-menh.character-assembly",
  "version": 1,
  "character": { "id": "thach-tam", "name": "Thạch Tam", "build": "A", "official": false, "note": "…" },
  "rig": { "adapter": "tt3", "bones": ["spine1", "spine2", "neck", "head", "upperArm_n", …] },
  "pxPerUnit": 4,                 // điểm ảnh chuẩn trên mỗi đơn vị thế giới
  "lightConvention": "axis",      // 'axis' = lớp vẽ duỗi theo trục x; 'rest' = vẽ theo hướng ở tư thế nghỉ
  "parts": [ {
    "id": "forearm_n", "name": "Cẳng tay gần", "bone": "foreArm_n",
    "image": "tt_forearm_n.png",  // tên ảnh lẻ, hoặc tên khung trong atlas
    "pivot": [40, 40],            // điểm ảnh trùng gốc xương (khớp cha)
    "child": [152, 40],           // điểm ảnh trùng đầu xương (khớp con); null nếu không có
    "axisDeg": 0,                 // trục ảnh khi KHÔNG có child (đầu, bàn tay, bàn chân, búa)
    "fit": "length",              // 'length' | 'none' | 'stretch' (xem dưới)
    "scale": 1,                   // nhân thêm, luôn đều hai chiều
    "offset": { "x": 0, "y": 0, "rot": 0 },  // dời/xoay trong hệ xương (đơn vị thế giới, độ)
    "z": 16,                      // thứ tự vẽ, lớn hơn = gần hơn
    "shade": 0,                   // phủ tối cho lớp xa (0–1), tính sẵn một lần
    "opacity": 1, "visible": true,
    "showIf": { "param": "chisel", "gt": 0.5 },          // tùy chọn: hiện theo tham số tư thế
    "variants": [ { "name": "nghe", "label": "nín thở nghe", "image": "tt_head@nghe.png", "pivot": [..], "child": null } ],
    "variantRule": { "by": "state", "map": { "langNghe": "nghe" }, "else": "thuong" },  // hoặc { by:'param', key:'grip', gt:.8, then, else }
    "variant": null, "variantLock": false,                // khóa một khung để xem
    "spec": { "w": 192, "h": 80, "pivot": [40,40], "child": [152,40], "len": 28, "halfW": 10, "material": "skin" },
    "note": ""
  } ],
  "images": { "tt_forearm_n.png": { "w": 192, "h": 80, "bytes": 21345, "type": "image/png", "test": false, "src": "data:…(chỉ có trong gói)" } },
  "atlas": { "image": "tt_atlas.webp", "width": 1024, "height": 512, "frames": { "tt_forearm_n.png": { "x": 1, "y": 1, "w": 192, "h": 80 } } }
}
```

`spec` là khung chuẩn lấy từ `partList()` của rig V3 (PRODUCTION_PACK mục 2). Nó chỉ dùng cho kiểm tra tài sản, không ảnh hưởng phép đặt.

## Phép đặt (runtime.js)

```
điểm ảnh u  →  thế giới:  W = gốc xương + R(góc xương)·offset + R(góc xương + offset.rot − trục ảnh) · s · (u − pivot)
trục ảnh   = hướng pivot → child trong ảnh (nếu có child), nếu không thì axisDeg
s (fit = length) = chiều dài xương / |child − pivot|   · scale
s (fit = none)   = scale / pxPerUnit
fit = stretch    : co giãn RIÊNG theo trục xương → kéo méo tranh. Chỉ để so sánh, cảnh báo khi kiểm tra.
```

Vì trục ảnh tự suy từ pivot → child, ảnh vẽ nghiêng hay vẽ đứng đều gắn đúng mà không cần xoay tay. Tỷ lệ luôn đều hai chiều.

## Dùng trong phòng thử khác

```js
import {parse} from './B-lap-rap/js/format.js';
import {bonesFromV3} from './B-lap-rap/js/bones.js';
import {drawAssembly} from './B-lap-rap/js/runtime.js';
const {cfg} = parse(await (await fetch('thach-tam.assembly.json')).text());
const img = name => ({src: images[name], sx: 0, sy: 0, sw: images[name].width, sh: images[name].height}); // hoặc khung atlas
// mỗi khung, sau solve() của tt3.js:
drawAssembly(ctx, cfg, bonesFromV3(S), {...S.p, state: L.state}, img);
```

Rig khác chỉ cần một hàm trả về `{tên xương: {x, y, a, len}}` giống `bonesFromV3`.

## Gói và nạp lại

- **Xuất JSON:** không kèm ảnh (khoảng 15 KB). Nạp lại: "Nạp JSON", rồi thả các ảnh cùng tên.
- **Xuất gói:** nhúng ảnh dạng dataURL; một tệp tự đủ.
- Nạp cấu hình luôn qua `validate()`. Lỗi thì từ chối nạp và liệt kê lỗi; cảnh báo thì vẫn nạp.
- Tên tệp theo bảng (`tt_<id>.png`, khung thay thế `tt_<id>@<tên>.png`) tự gắn đúng xương khi thả ảnh vào.
- Phiên bản sau tăng `version`. Tệp có `version` mới hơn công cụ sẽ bị từ chối, không đoán.
