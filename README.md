# ZHIYU AI · 知语

Website học tiếng Trung HSK5 bằng tiếng Việt, bản thử nghiệm MVP 0.1.

## Sử dụng
Mở `index.html` bằng trình duyệt Chrome/Edge hoặc truy cập GitHub Pages sau khi bật Pages. Không cần build hoặc API key cho bản hiện tại.

## Đã hoạt động
- Lớp học Bài 1 với 7 phân đoạn giảng thử bằng Web Speech API (giọng Việt / Trung phụ thuộc máy)
- 18 mục bài học theo mục lục HSK5 Thượng; chỉ Bài 1 có nội dung minh họa
- 8 thẻ từ vựng mẫu, 4 câu luyện tập tự biên soạn, lưu tiến độ trên localStorage
- Nhập và lưu file audio cá nhân qua IndexedDB, đọc câu mẫu, nhận dạng tiếng Trung nếu trình duyệt hỗ trợ
- Xuất và nhập tiến độ JSON

## Chưa hoạt động
- Số hóa đầy đủ từ vựng, bài khóa, sách bài tập và 18 bài
- Đọc PDF/OCR trực tiếp, đồng bộ timestamp audio gốc
- Trò chuyện với giáo viên AI, chấm phát âm theo thanh điệu
- Tài khoản và đồng bộ đa thiết bị, Supabase

## Tài liệu tham chiếu
- *Giáo trình chuẩn HSK5 Thượng*, Bài 1, trang in 14–20.
- *Sách bài tập HSK5 Thượng*, Bài 1, trang in 8–14.

PDF, audio và đáp án từ Google Drive không được phát hành lại trong repository công khai. Bài tập mẫu trên web được biên soạn mới.

## GitHub Pages
Vào **Settings → Pages → Build and deployment → Source: GitHub Actions** nếu Pages chưa được bật, sau đó chạy workflow **Deploy static ZHIYU site** trong tab Actions.

Nếu GitHub Pages được bật và deployment thành công, URL theo định dạng `https://<username>.github.io/<repository>/`.

## Lưu ý
Web Speech API và Speech Recognition khác nhau theo trình duyệt và giọng nói đã cài. Dữ liệu học lưu tại trình duyệt nên hãy xuất backup JSON thường xuyên. Mục AI tự do bị khóa có chủ đích, không giả lập.
