# Quà Giáng Sinh & Chúc Mừng Sinh Nhật Tuổi 21 của Linh

Trang web tĩnh (single-page web app) mang không khí Giáng Sinh mùa đông ấm áp, hiển thị đồng thời **2 múi giờ Việt Nam (`Asia/Ho_Chi_Minh`) & Đức (`Europe/Berlin`)**, tự động mở khóa hành trình **7 món quà nối tiếp nhau kiểu Menu Game** đúng lúc **`00:00` ngày `25/12/2026` giờ Đức (`06:00` sáng `25/12` tại TP. Hồ Chí Minh)**:

- **Chặng 1 (Đêm Giáng Sinh & Kỷ Niệm):** `Màn 1.1` Lời chào lúc 00:00 & chân dung → `Màn 1.2` Album 80 ảnh Polaroid (kèm bộ ảnh đi chơi trượt tuyết chiều 24/12) → `Màn 1.3` Thước phim mùa đông → `Màn 1.4` Hai phong thư đầu.
- **Chặng 2 (Cao trào Tuổi 21 — tự mở ngay sau khi hoàn thành `Màn 1.4`):** `Màn 2.1` Thổi nến bánh kem tuổi 21 → `Màn 2.2` Hai phong thư Tuổi 21 → `Màn 2.3` 4 Phiếu Đặc Quyền lật thẻ 3D.

Mọi màn quà đã mở đều được lưu tự động trên máy của Linh (`localStorage`) để em có thể quay lại Menu xem lại bất cứ lúc nào.

---

## 1. Cấu trúc thư mục

```text
.
├── index.html          # Giao diện chính (HTML5 + Tailwind CDN, có thẻ noindex/nofollow)
├── css/
│   └── styles.css      # Giao diện Giáng Sinh trầm ấm, Polaroid, 3D flip card, bánh kem
├── js/
│   ├── config.js       # Toàn bộ nội dung chữ, mốc giờ, ảnh, 4 lá thư, 4 phiếu đặc quyền
│   └── app.js          # Đồng hồ đôi, đếm ngược tự mở khóa, lightbox, thổi nến, tuyết & confetti
├── assets/
│   ├── photos/         # 80 ảnh của Linh đã xoay đúng chiều, xóa EXIF & tối ưu dung lượng (linh-01.jpg → linh-80.jpg)
│   ├── audio/          # 5 bản ghi âm giọng Nguyên Anh (thu-01.m4a → thu-04.m4a & hat-mung-sinh-nhat.m4a)
│   ├── video-recap.mp4 # (Tùy chọn) Video kỷ niệm — nếu chưa có, web tự hiển thị khung Giáng Sinh thẩm mỹ
│   └── bg-music.mp3    # (Tùy chọn) Nhạc nền MP3 — nếu chưa có, trang tự phát YouTube chính thức "để dành cho em"
├── .gitignore          # Loại sẵn file ảnh gốc chưa lọc và Photos-1-001.zip khỏi Git
└── .vercelignore       # Loại sẵn file gốc ở thư mục root khi deploy lên Vercel
```

---

## 2. Cách chỉnh sửa nhanh trước giờ gửi

Mọi nội dung hiển thị đều nằm gọn trong **`js/config.js`**:

- **Chỉnh thời gian mở khóa:** Sửa `deTargetTime` trong `js/config.js` (mặc định `"2026-12-25T00:00:00+01:00"` — giữ nguyên định dạng ISO 8601 có offset `+01:00`).
- **Đổi ảnh điểm nhấn:** Sửa `featuredPhoto` (ảnh khung oval ở Chặng 1) và `birthdayPortrait` (ảnh tròn nhỏ ở khu vực bánh kem Chặng 2).
- **Thêm / xóa / đổi thứ tự ảnh trong album:**
  1. Chép ảnh mới vào `assets/photos/` (nên đặt tên chữ thường, không dấu, không khoảng trắng, ví dụ `linh-58.jpg`).
  2. Thêm, xóa hoặc đảo vị trí phần tử `{ src, caption, alt, category }` trong mảng `photos` của `js/config.js`.
  - Dùng `category: "portrait"` cho ảnh chân dung hoặc `category: "videocall"` cho ảnh gọi video.
  - Thêm `aspect: "wide"` nếu là ảnh ngang để giữ trọn khung hình.
- **Nhạc nền & video kỷ niệm:**
  - Mặc định trang đã gắn sẵn trình phát nhạc nền YouTube chính thức cho bài **"để dành cho em" — Dangrangto** (`musicYoutubeId: "3KakOqfMKbk"` trong `js/config.js`), có thể thu gọn mà nhạc vẫn phát xuyên suốt 7 màn quà.
  - Nếu muốn dùng file MP3 trực tiếp hoặc video riêng, chỉ cần chép vào `assets/bg-music.mp3` (trang sẽ tự ưu tiên file MP3) và/hoặc `assets/video-recap.mp4` (hỗ trợ cả dọc 9:16 lẫn ngang 16:9).
- **Chỉnh lời chúc, 4 lá thư, 4 thẻ đặc quyền:** Sửa trực tiếp các trường `stage1`, `stage2`, `envelopes`, `vouchers`, `footer` trong `js/config.js`.

---

## 3. Kiểm thử đủ 3 chặng trước giờ G

Để chạy xem thử ngay trên máy tính:

```bash
python -m http.server 8080
```

Sau đó mở trình duyệt (hoặc xem trên điện thoại sau khi deploy Vercel) kèm tham số URL:

| Đường dẫn | Kết quả |
| --- | --- |
| `/?stage=0` | Xem giao diện chờ trước `00:00` ngày `25/12` giờ Đức (`06:00` sáng VN) |
| `/?stage=1` hoặc `/?preview=true` | Ép đã đến `00:00` giờ Đức — mở đầu hành trình từ `Màn 1.1`, chơi lần lượt tới `Màn 2.3` |
| `/?stage=2` | Ép đã qua Chặng 1, mở sẵn `Chặng 2` (`Màn 2.1` Bánh kem thổi nến tuổi 21) để test nhanh |
| `/` *(link sạch, không query)* | **Chạy 100% theo giờ thực** (tự mở lúc `00:00` giờ Đức / `06:00` sáng VN) — đây là link gửi cho Linh |

> **Mẹo kiểm thử nhanh:** Khi mở trang kèm `?stage=0/1/2` hoặc `?preview=true`, thanh xem trước trên cùng sẽ hiện thêm 2 nút **`Mở hết 7 màn`** (xem nhanh mọi màn) và **`Đặt lại`** (xóa tiến độ về `0 / 7` để trải nghiệm lại đúng như lúc Linh mới mở).
>
> **Lưu ý khi gửi cho Linh:** Gửi đường dẫn sạch (ví dụ `https://ten-du-an.vercel.app`), **không kèm** `?stage=...` hay `?preview=true` để thanh xem trước không hiển thị và quà mở khóa đúng giờ thật.

---

## 4. Deploy nhanh lên GitHub + Vercel

### Cách 1: Đẩy lên GitHub rồi nối Vercel (khuyên dùng)
1. Khởi tạo Git và đẩy mã nguồn lên một repo GitHub (**nên để Private** để bảo mật tối đa ảnh cá nhân):
   ```bash
   git init
   git add .
   git commit -m "Qua Giang Sinh va sinh nhat tuoi 21 cho Linh"
   git branch -M main
   git remote add origin https://github.com/<ten-github-cua-anh>/<ten-repo>.git
   git push -u origin main
   ```
   *(File `.gitignore` đã tự động bỏ qua `Photos-1-001.zip` và các file ảnh gốc nằm ngoài `assets/photos/`.)*
2. Vào [vercel.com](https://vercel.com) → **Add New Project** → chọn repo GitHub vừa tạo.
3. Giữ nguyên **Framework Preset: Other** (không cần lệnh build), bấm **Deploy**.
4. Sau khoảng 20–30 giây, Vercel sẽ cấp đường dẫn `https://...vercel.app` sẵn HTTPS (giúp tính năng thổi nến bằng micro hoạt động mượt trên điện thoại).

### Cách 2: Deploy trực tiếp bằng Vercel CLI
```bash
npm i -g vercel
vercel --prod
```
*(File `.vercelignore` đã tự động loại bỏ `Photos-1-001.zip` và ảnh gốc ngoài thư mục `assets/photos/`.)*
