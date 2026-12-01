# Thủy Đình · Múa rối nước (bản final)

## Chạy trên localhost
Cần Python 3 (hoặc Node). Trong thư mục này chạy MỘT trong hai lệnh:

    python3 -m http.server 8000      # Windows: py -m http.server 8000
    npx serve -l 8000                # nếu dùng Node

Mở http://localhost:8000 rồi bấm "Bước vào thủy đình" (nhạc chỉ bật sau khi bạn bấm).

## Cấu trúc
- index.html — trang đầy đủ, một file duy nhất (đã ghép sẵn)
- src/ — mã nguồn tách phần: 01-head (CSS), 02-body (HTML), 03-js-art (dữ liệu + hình SVG),
  04-js-app (router, i18n, Dial, Hero, Cards, nền thủy đình), 05-js-music (nhạc), 06-js-teu (Chú Tễu 3D, chatbot, khởi động)
- build.sh — sau khi sửa src/ chạy `./build.sh` để tạo lại index.html

## Lưu ý khi test
- Cần internet: Google Fonts và Three.js (cdnjs) tải từ mạng. Không có Three.js thì Chú Tễu tự chuyển sang hình 2D.
- Chatbot Chú Tễu: trên localhost chạy bằng bộ trả lời có sẵn (offline). Chế độ AI chỉ hoạt động khi trang chạy trong claude.ai.
- Giờ diễn / giá vé là số tham khảo, cần đối chiếu lại với Rồng Vàng và Phương Nam trước khi đăng.
- Dữ liệu sửa nhanh: VENUES, STORIES, MORE trong src/03-js-art.js; câu trả lời Chú Tễu (KB) trong src/06-js-teu.js.
