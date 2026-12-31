# Chạy lại thí nghiệm

Tệp kiểm thử được đổi đuôi `.test.js` → `.kiem.js` (và `.test.mjs` → `.kiem.mjs`) để `npm test` ở gốc kho mã không chạy chúng.
Băm trong `KHOA.txt` là của tên gốc, nội dung không đổi.

```
cd docs/thien-tang/kiem-dinh-02/thi-nghiem
node --test EA/a7-co-kho/khe-uoc.kiem.js                       # test của chính bài
BAI=$PWD/EA/a7-co-kho node --test EA/harness-EA.kiem.mjs         # bộ thử máy, BAI là thư mục bài
BAI=$PWD/EB/d8-co-kho node --test EB/harness-EB.kiem.mjs
```
