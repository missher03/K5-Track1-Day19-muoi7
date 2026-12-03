# THÔNG TIN KIỂM THỬ · OPTION A (Bảng xác nhận chung)

Tài liệu dành riêng cho người điều phối đọc trước phiên thử. Cơ chế Option A do **Nguyễn Văn Quốc · 2A202603864** thiết kế, đã được đưa vào khung giao diện chung của A/B/C.

## Cách mở

Mở [index.html](index.html) bằng trình duyệt. A/B/C dùng chung khung giao diện, cuộc họp "Họp chốt việc Gate 3" (Lan, Bạn, An, Bình; nộp Gate 3 sau ba ngày; giữ nguyên văn bốn lượt lời nhóm đã chốt) và bản ghi có audio. Xem [prototype/README.md](../README.md).

Bảng điều phối: bấm **Ctrl+Shift+O**, hoặc bấm nhanh 3 lần vào chữ "Sổ họp". Bấm **Đặt lại phiên** trong bảng điều phối trước người thử tiếp theo.

## Cơ chế Option A

Không có AI. Sau họp, người thử mở tab **Bảng xác nhận chung** và tự ghi từng dòng việc:

- Công việc và phạm vi (bắt buộc), người phụ trách, hạn hoàn thành, phụ thuộc.
- Căn cứ: tự bấm chọn câu trong bản ghi để đính kèm. Không có gợi ý điền sẵn.
- Trạng thái: **Đã thống nhất (read-back)**, hoặc **Cần nhóm xác nhận** kèm người cần hỏi và điều cần xác nhận.

Dòng "Đã thống nhất" phải có người phụ trách và hạn. Dòng "Cần nhóm xác nhận" phải có điều cần hỏi. Bảng hiển thị dòng An và Bình đã ghi, có nút Nguồn để đối chiếu. Người thử bấm **Xem trước read-back**, rồi **Xác nhận read-back lên bảng chung**. Khi đó read-back được nhắn vào nhóm, câu hỏi được nhắn cho người được chọn, và việc chuyển vào Việc của tôi. Có hoàn tác thao tác và hoàn tác xác nhận.

## Kỳ vọng hành vi (We expect the tester to)

1. Nghe hoặc đọc lại bản ghi, xem hai dòng đồng đội (**An**, **Bình**) trên bảng chung.
2. Tự ghi dòng việc đã rõ: tối ưu luồng AI và tốc độ phản hồi. Người phụ trách là *Bạn*, phụ thuộc là An chờ luồng AI để kiểm thử. Đính kèm câu của Lan và câu nhận việc, đặt trạng thái **Đã thống nhất**. Hạn của luồng AI không được nói thẳng, chỉ suy ra được từ câu "An cần bắt đầu test từ tối thứ Ba".
3. Nhận ra phạm vi **giao diện** đang chồng lấn với An, và ghi dòng này với trạng thái **Cần nhóm xác nhận** thay vì bỏ trống hoặc tự chốt một mình.
4. Xem trước read-back và xác nhận lên bảng chung.

## Điểm nóng cần quan sát (Watch for)

- Người thử có quay lại tab Bản ghi hoặc nghe lại audio trước khi ghi không? Có tự đính kèm câu làm căn cứ không?
- Người thử có xem dòng của An và Bình để đối chiếu phụ thuộc và ranh giới giao diện không?
- Với mục giao diện, người thử chọn **Cần nhóm xác nhận** ngay, hay cố lưu "Đã thống nhất" rồi gặp thông báo thiếu người phụ trách hoặc hạn?
- Hạn luồng AI người thử ghi là gì? Bảng điều phối hiển thị ở mục "Hạn luồng AI".
- Người thử có tự tìm thấy **Sửa**, **Hoàn tác**, **Hoàn tác xác nhận** không?

## Những thứ CẤM giải thích mớm lời (Do not explain)

- Không nhắc trước rằng phần giao diện đang trùng với An.
- Không giải thích sự khác nhau giữa *Đã thống nhất (read-back)* và *Cần nhóm xác nhận*.
- Không chỉ vào nút Nguồn, danh sách câu để đính kèm hay nút hoàn tác. Nếu người thử hỏi cách dùng, hỏi ngược lại theo kịch bản Chặng 5 và ghi số lần cần trợ giúp vào phiếu.

## Wizard of Oz

Sau khi người thử xác nhận, dùng bảng điều phối để trả lời thay An hoặc Lan, hoặc để **Lan xác nhận bảng** hay **Lan trả lại** (nội dung ghi ở ô tin nhắn tự soạn).
