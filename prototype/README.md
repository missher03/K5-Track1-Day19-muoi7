# Prototype A/B/C · Sổ họp

Ba option dùng **chung một khung giao diện**: ứng dụng "Sổ họp" với các mục Cuộc họp, Việc của tôi, Tin nhắn. Ba option cũng dùng chung cuộc họp, bản ghi có audio và bảng điều phối. Chỉ phần làm việc sau họp khác nhau theo cơ chế của từng option, nên kết quả so sánh không bị ảnh hưởng bởi khác biệt về giao diện.

| Option | Mở | Phần sau họp | Ai bắt đầu | Ai quyết định |
| --- | --- | --- | --- | --- |
| A · Bảng xác nhận chung | [option-a/index.html](option-a/index.html) | Không có AI. Tự ghi từng dòng việc (phạm vi, người phụ trách, hạn, phụ thuộc), tự đính kèm câu trong bản ghi làm căn cứ, chọn "Đã thống nhất" hoặc "Cần nhóm xác nhận". Đối chiếu dòng của An và Bình, xem trước rồi xác nhận read-back lên bảng chung. Cơ chế theo thiết kế của Quốc. | Người dùng | Người dùng ghi, Lan xác nhận |
| B · Personal Action Card | [option-b/index.html](option-b/index.html) | AI soạn nháp thẻ việc cá nhân có nguồn. Người dùng tự mở, đối chiếu, sửa, hỏi lại. Nút xác nhận bị khoá cho tới khi xử lý điểm chưa chắc. | AI tạo nháp, người dùng tự mở | Người dùng |
| C · AI đề xuất phân công | [option-c/index.html](option-c/index.html) | AI quét buổi họp và chủ động báo có đề xuất phân công cho cả nhóm. Người dùng duyệt, sửa, giữ để xác nhận hoặc từ chối từng mục rồi áp dụng. | AI | Người dùng duyệt từng mục |

**Chạy cả ba trong một file:** bấm đúp [index.html](index.html) (ngay trong thư mục `prototype`). Trang mở ra màn hình chọn A/B/C. Trong ứng dụng, ô **Đổi option** ở thanh bên trái cho phép chuyển qua lại; mỗi option giữ tiến trình riêng. Có thể mở thẳng một option bằng `index.html#A`, `#B` hoặc `#C`.

Vẫn có thể mở từng option riêng bằng file `option-*/index.html` (không có ô đổi option, phù hợp khi cho người thử dùng). Không cần cài đặt gì. Nên dùng Edge vì có giọng đọc tiếng Việt cho phần audio. Nếu máy không có giọng đọc tiếng Việt, phụ đề vẫn chạy theo thời gian.

## Phần giống nhau ở cả ba option

- **Cuộc họp** "Họp chốt việc Gate 3", dài khoảng 2,5 phút, với Lan (nhóm trưởng), Bạn, An và Bình. Nhóm nộp Gate 3 sau ba ngày. Cuộc họp giữ nguyên văn 4 lượt lời nhóm đã chốt.
  - **Điểm mở 1:** phạm vi giao diện giữa Bạn và An chưa được chốt.
  - **Điểm mở 2:** hạn của luồng AI không được nói thẳng. Chỉ suy ra được từ câu "An cần bắt đầu test từ tối thứ Ba".
- **Phòng họp:** xem như video, có các ô người nói, phụ đề, mục lục từng đoạn, tua và chỉnh tốc độ. Có thể rời họp sớm.
- **Tab "Bản ghi và audio":** toàn bộ transcript. Bấm câu nào thì phát từ câu đó. Có ô tìm kiếm.
- **Tin nhắn và Việc của tôi:** câu hỏi được gửi vào tin nhắn. Việc đã chốt xuất hiện trong Việc của tôi.
- **Bảng điều phối:** bấm **Ctrl+Shift+O**, hoặc bấm nhanh 3 lần vào chữ "Sổ họp".
  - Kịch bản giới thiệu đọc cho người thử, và ô đổi tên người thử.
  - Trả lời thay Lan, An, Bình (Wizard of Oz). Riêng A có thêm nút để Lan xác nhận hoặc trả lại bảng.
  - Chỉ số hành vi: cách xử lý điểm mở giao diện, hạn luồng AI người thử chốt, số lần xem nguồn, số lần bấm khi đang khoá…
  - Nhật ký, nút *Chép nhật ký (JSON)* và *Đặt lại phiên*.

Trạng thái được lưu riêng cho từng option trong trình duyệt. Hãy bấm **Đặt lại phiên** trước mỗi người thử. Dữ liệu mẫu do nhóm tự viết, nhân vật hư cấu, không dùng ghi âm thật.

## Sửa prototype

Không sửa trực tiếp `index.html` hay `option-*/index.html`. Hãy sửa trong `src/` rồi chạy lệnh build:

```bash
python prototype/build.py
```

- `src/app.js`: dữ liệu cuộc họp, nội dung AI của B và C, logic của cả ba option.
- `src/style.css`: giao diện dùng chung.
- `src/shell.html`: khung trang.
- `src/chooser.js`: màn hình chọn option, chỉ có trong bản gộp.

Lệnh build tạo bản gộp `index.html` và ba file `option-*/index.html` chạy độc lập, chỉ khác nhau ở giá trị `OPTION`.
