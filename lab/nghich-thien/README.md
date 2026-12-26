# Nghịch Thiên · Phòng thử Kính Đầm

Một phòng chơi riêng, tách khỏi Thiên Mệnh. Không đọc và không ghi bản lưu chính, không gọi mạng, không có mặt trong `dist/`.

**Trạng thái:** đạt kỹ thuật, **chưa được chủ dự án nghiệm thu**.

## Chạy

**Windows, cách nhanh nhất.** Tải [`release/NghichThien.html`](release/NghichThien.html) (nút *Download raw file* trên GitHub), nhấp đúp để mở bằng Chrome, Edge hoặc Firefox. Không cần cài gì, không cần mạng.

**Từ mã nguồn.** Cần Node 20 trở lên:

```bash
npm run dev
```

rồi mở <http://localhost:4173/lab/nghich-thien/index.html>.

## Chơi

| Phím | Việc |
| --- | --- |
| W A S D, mũi tên | Đi. Bước chậm ít làm động nước |
| Shift | Chạy |
| J, chuột trái | Chém |
| K, chuột phải | Đỡ |
| Space, L | Lướt |
| E | Chạm vào phiến đá, tán thông, ống trúc |
| Esc | Tùy chỉnh (âm lượng, giảm chuyển động, vạch báo chỗ mổ, đồ họa nhẹ) |
| F2 | Bảng kiểm chứng |

Điện thoại: vòng tròn bên trái để đi, ba nút bên phải.

**Nên trải nghiệm theo thứ tự này, khoảng 15 đến 20 phút:** đeo tai nghe, đi thẳng xuống đầm và thử hết sức mình. Ngã rồi thì đọc phiến đá, luyện dưới tán thông (trái), quay lại đầm thử lần nữa, luyện ống trúc (phải), rồi trở lại lần cuối.

## Kiểm duyệt nhanh

F2 mở **Bảng kiểm chứng**: đổi trạng thái thử nghiệm, xem người máy đánh mẫu, xem thẳng cảnh đặt chân, bật số đo. Chạy mẫu dùng một đầm tạm và không ghi vào ký ức. Muốn chơi lại từ đầu: Esc, *Xóa ký ức phòng thử*.

## Kiểm thử

```bash
node --test tests/nghich-thien.test.js
```

```bash
cd lab/nghich-thien && node tools/app-shot.mjs tools/e2e.mjs 640 360
```

```bash
cd lab/nghich-thien && node tools/app-shot.mjs tools/e2e-loi.mjs 640 360
```

```bash
cd lab/nghich-thien && node tools/balance.mjs 2 24
```

Gói lại bản một tệp: `node lab/nghich-thien/tools/bundle.mjs`.

## Hồ sơ

- [Kế hoạch và tiến độ](docs/00_KE_HOACH_VA_TIEN_DO.md)
- [Thiết kế sinh linh và lối chơi](docs/01_THIET_KE.md)
- [Nghiên cứu](docs/02_NGHIEN_CUU.md)
- [Tám cổng tự kiểm duyệt](docs/03_TAM_CONG.md)
- [Kiểm thử và bằng chứng](docs/04_KIEM_THU.md)
