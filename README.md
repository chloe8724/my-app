# ZHIYU AI · 知语 — HSK5

Website tự học tiếng Trung HSK5 bằng tiếng Việt, triển khai trên GitHub Pages.

**Học trực tuyến:** https://chloe8724.github.io/my-app/

## Phạm vi hiện tại (rà soát 08/12/2026)

- Danh mục **36/36 bài** HSK5: Thượng (1–18), Hạ (19–36).
- Mỗi bài có danh sách từ vựng, bài luyện tập và audio giáo trình + SBT theo hai phần: **144 MP3 gốc**, 4 file/bài. Audio là bản được người học cung cấp, không được phép suy ra mọi phần bài khóa đã được số hóa.
- **Bài 1**: vẫn giữ phần giảng bằng slide, đồng thời đã bổ sung module luyện nghe (14 câu), đọc (14 câu tự biên soạn), ngữ pháp và viết 29–31. Bài khóa còn là bản tóm tắt.\n- **Bài 2–7**: giao diện và nội dung theo module nhúng trong `index.html`; cần tiếp tục đối chiếu nguyên văn từng mục với sách gốc.
- **Bài 8–10**: đã bổ sung đầy đủ câu hỏi nghe cho Bài 9–10 và ví dụ tiếng Trung–Việt cho các từ còn thiếu ví dụ; vẫn chỉ có **dẫn đọc do ZHIYU AI biên soạn**, không phải bài khóa nguyên văn.
- **Bài 11–20**: có bài khóa từ giáo trình và những phần đọc SBT đã tích hợp. Cần đối chiếu lại đầy đủ từng câu, dấu câu và từ vựng với bản in trước khi coi là bản số hóa chuẩn tuyệt đối.
- **Bài 21–36**: hiện chủ yếu là **tóm tắt bài khóa và câu luyện đọc tự biên soạn**, không phải bản chép nguyên văn. Một số bài có dữ liệu từ sách để đối chiếu.
- Mỗi module có **`listeningKeys` / `readingKeys` theo sách đáp án**, nhưng câu hỏi luyện đọc tự biên soạn dùng **`readingPractice[].answer`** để chấm. **Không được lấy đáp án SBT gốc để chấm các câu hỏi tự biên soạn.**
- Không tự dùng bản tóm tắt làm đáp án đối chiếu cho audio bài khóa trong chức năng nghe–viết. Với bài chưa có nguyên văn, người học có thể dán nguyên văn bài khóa của chính mình vào phần đối chiếu.

## Kiểm thử và báo cáo chất lượng

Chạy từ thư mục repo với Node.js:

```bash
node audit-zhiyu.cjs
```

Lệnh kiểm tra đủ 36 bài, 144 file MP3, số lượng từ, mục trùng, cấu trúc câu hỏi và định dạng đáp án. Các cảnh báo về **thiếu nguyên văn** phải được xử lý bằng việc đối chiếu PDF gốc; tự động kiểm tra không thể chứng minh bài khóa, từ vựng hoặc đáp án giống 100% sách in.

Kiểm tra giao diện và điều hướng (cần `jsdom`):

```bash
npm install --no-save jsdom@24
node test-zhiyu.cjs
```

GitHub Actions: `.github/workflows/validate.yml`.

## Audio

- `audio/textbook/NN-1.mp3` và `NN-2.mp3`
- `audio/workbook/NN-1.mp3` và `NN-2.mp3`

`NN` là số bài hai chữ số, từ `01` đến `36`. Ở tab **Nghe–viết**, chọn **Giáo trình** hoặc **Sách bài tập**, phần 1 hoặc 2. Trình duyệt có thể chặn tự phát âm thanh; cần nhấn phát trực tiếp.

## Giới hạn cần tiếp tục hoàn thiện

1. Đối chiếu và bổ sung nguyên văn bài khóa Bài 8–10 và 21–36 từ giáo trình người học cung cấp.
2. Soát danh sách từ bắt buộc với từng trang từ vựng chính thức, tách từ mở rộng khỏi từ trong sách.
3. Rà soát nội dung câu hỏi và bản giải thích so với sách bài tập, đặc biệt các bài dùng lựa chọn đáp án tự biên soạn.
4. Kiểm tra phát audio trực tiếp trên thiết bị của người học; việc file MP3 tồn tại và codec được kiểm tra không chứng minh mọi trình duyệt đều phát được.

Dữ liệu tiến độ lưu trong `localStorage` trình duyệt. Có chức năng nhập/xuất tiến độ; nên sao lưu thường xuyên. Giọng đọc từ vựng phụ thuộc Web Speech API của trình duyệt.
