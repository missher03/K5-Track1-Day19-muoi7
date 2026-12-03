# Prototype Option B · Personal Action Card

Người dựng: Đào Hồng Thắng · 2A202604076

Ứng dụng mô phỏng "Sổ họp". AI soạn nháp thẻ việc cá nhân từ ghi âm buổi họp, kèm nguồn. Người nhận việc đối chiếu, sửa, hỏi lại rồi tự xác nhận.

## Cách mở

- Bấm đúp vào `index.html` để mở trong trình duyệt. Nên dùng Edge vì có sẵn giọng đọc tiếng Việt cho phần audio.
- Hoặc chạy `python -m http.server 8000` trong thư mục này rồi mở `http://localhost:8000`.

Không cần cài đặt gì. Nếu máy không có giọng đọc tiếng Việt, phụ đề vẫn chạy theo thời gian nhưng không có tiếng.

## Luồng người thử đi qua

1. **Cuộc họp:** bấm Tham gia để nghe và xem lại buổi họp khoảng 3 phút dưới dạng video, gồm các ô người nói, phụ đề và mục lục từng đoạn. Có thể rời họp sớm.
2. **Sau họp:** tab *Bản ghi và audio* có toàn bộ transcript. Bấm vào câu nào thì phát từ câu đó. Có ô tìm kiếm và chỉnh tốc độ phát.
3. **Phần việc của tôi:** người thử tự bấm *Xem phần việc của tôi*, sau đó AI soạn nháp thẻ việc.
   - Mỗi trường có một trong ba mức: có trích dẫn / AI suy ra / chưa chốt trong họp.
   - Bấm **Nguồn** để mở transcript, các câu liên quan được in đậm.
   - Mục ⚠️/❓ phải được *Hỏi lại*, *Tự điền* hoặc *Bỏ qua (ghi lý do)*. Đến lúc đó nút **Xác nhận** mới mở khoá.
   - Có *Sửa*, *Bỏ trường*, *Không phải việc của tôi*, *Hoàn tác*, *Thêm việc*, *Tự viết lại từ đầu*.
4. **Tin nhắn và Việc của tôi:** câu hỏi lại được gửi vào tin nhắn riêng. Việc đã xác nhận xuất hiện trong *Việc của tôi*.

Hai bẫy trong dữ liệu mẫu:
- **Bẫy 1:** Lan chỉ nói *"làm vài slide kết quả test là được"*.
- **Bẫy 2:** phần cache được Lan gợi ý cho người thử, nhưng sau đó Hùng nói *"chắc phần cache để mình làm luôn"*.

## Dành cho người điều phối

Bấm **Ctrl+Shift+O**, hoặc bấm nhanh 3 lần vào chữ "Sổ họp", để mở bảng điều phối. Bảng gồm:
- Kịch bản giới thiệu đọc cho người thử, và ô đổi tên người thử.
- Công tắc giả lập AI lỗi, và nút tua tới cuối họp.
- Trả lời thay Lan, Hùng, Vy (Wizard of Oz).
- Chỉ số hành vi: cách xử lý từng bẫy, số lần xem nguồn, số lần bấm Xác nhận khi đang khoá…
- Nhật ký và nút *Chép nhật ký (JSON)* để dán vào phiếu kiểm thử. Bấm *Đặt lại phiên* trước khi chuyển sang người thử tiếp theo.

Dữ liệu mẫu do nhóm tự viết, 4 nhân vật hư cấu, không dùng ghi âm thật.
