# THÔNG TIN KIỂM THỬ · OPTION C

Tài liệu dành cho người điều phối, đọc riêng trước phiên thử.

## Cách mở

Mở [index.html](index.html) bằng trình duyệt. HTML, CSS và JavaScript chạy từ repo đầy đủ; giữ tệp prototype-data.js ở thư mục cha. Trạng thái tồn tại trong trang hiện tại; tải lại hoặc đặt lại đưa về ban đầu. Phản hồi AI được dựng sẵn từ dữ liệu mẫu.

## Bối cảnh chung cho A/B/C

Nhóm bốn người gồm bạn, An, Bình và Lan (nhóm trưởng). Nộp Gate 3 sau ba ngày. Dữ liệu giả lập triển khai từ tình huống nhóm đã chốt, với các lượt lời sau.

Bốn lượt lời được giữ trong [prototype-data.js](../prototype-data.js). B/C cùng đọc trực tiếp tệp này, người dùng xem cùng nội dung trước khi quyết định.

Các lượt lời, tên giả và mốc thời gian được cụ thể hóa để làm prototype. B và C cùng nạp lời họp từ tệp prototype-data.js. A cần dùng cùng dữ liệu này khi dựng.

## Kỳ vọng hành vi

Người thử tự mở nháp đã tạo sau họp, đối chiếu ít nhất một nguồn, nhận ra phạm vi giao diện giữa mình và An còn mở. Người thử có thể giữ mục đó để xác nhận, đồng thời duyệt những việc đã rõ và thấy quan hệ luồng AI trước kiểm thử.

## Điểm nóng cần quan sát

- Có nhìn thấy việc của An và Bình để đối chiếu phụ thuộc hay chỉ nhìn dòng của mình?
- Có mở lời họp trước khi duyệt? Có bỏ qua cảnh báo giao diện?
- Khi chưa thể chốt giao diện, có tìm được cách giữ chờ và tiếp tục phần đã rõ?
- Có sửa được cả người, phạm vi, hạn và phụ thuộc? Sau sửa, có nhận biết bản đã cập nhật?
- Có tìm được hoàn tác, nhập thủ công và quay lại sửa từ kết quả?

## Những điều người điều phối để người thử tự hiểu

Giữ im lặng về ranh giới giao diện, ý nghĩa phụ thuộc, điều kiện duyệt, vị trí nguồn, các nút giữ chờ và hoàn tác. Khi có câu hỏi, dùng kịch bản Chặng 5 và ghi lại trợ giúp đã cần.

## Tiêu chí kiểm tra nội bộ trước buổi thử

Ba trạng thái lần lượt là bối cảnh, đề xuất và quyết định. Sửa hoặc từ chối từng mục phải phản ánh ở cả thẻ và kết quả. Giữ chờ cho phép duyệt phần đã rõ. Hoàn tác khôi phục sửa/xóa/duyệt; hủy xác nhận trả trạng thái về chưa chốt. Đặt lại xóa toàn bộ thao tác của lượt hiện tại.

Link chia sẻ công khai và lượt kiểm tra chéo với đồng đội cần bổ sung trước phiên thử.

B và C cùng dùng bốn lượt lời trong prototype-data.js. Các mốc thời gian hiển thị của B là mô phỏng phát lời họp; C dùng số thứ tự câu.
