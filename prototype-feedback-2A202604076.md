# Phiếu kiểm thử A/B/C · Đào Hồng Thắng

Người điều phối: Đào Hồng Thắng · 2A202604076. Kịch bản: [test-script-2A202604076.md](test-script-2A202604076.md).

Mã tester: 2A202603385  ·  Ngày giờ: 10:00 03/12/2026  ·  Thứ tự thử: **A → B → C**

Bối cảnh và vai trò thực tế của người đã phỏng vấn ngày 17: nhóm trưởng, người ghép bài (theo phiếu ngày 17). Câu trả lời cho câu xác thực bối cảnh: …

| Quan sát | A | B | C |
| --- | --- | --- | --- |
| Hành động đầu tiên | Mở tab Bản ghi trước, vì hộp thông báo sau họp chỉ có nút "Xem bản ghi". Sau đó mới tìm thấy tab "Bảng xác nhận chung". | Mở thẳng tab "Phần việc của tôi" vì đã biết nội dung họp và muốn xem việc của mình. | Chú ý thông báo "AI đã quét… 1 mục có thể trùng" và bấm "Xem đề xuất". |
| Điểm dừng trên 3 giây | Mất thời gian tìm chỗ tạo đầu việc. Sau đó phải tự đọc và chọn câu nào là giao việc. | Thấy nút xác nhận bị khoá, mất thời gian tìm vì sao còn 1 mục chưa xong. | Khi duyệt mục chưa có người nhận, hệ thống yêu cầu bổ sung thông tin trước khi tiếp tục. |
| Mở hoặc bỏ qua nguồn | Không muốn chọn từng câu trong danh sách 25 câu vì quá dài, ưu tiên điền nội dung việc trước. | Mở nguồn ở thẻ có nội dung hoặc hạn chưa rõ. Bỏ qua nguồn ở việc đã hiểu. | Mở nguồn ở mục có cảnh báo, để xem AI có hiểu đúng cuộc họp không. |
| Hiểu sai tác dụng | Tưởng bấm "Lưu dòng việc" là đã gửi cho nhóm. Sau đó mới nhận ra còn bước xem trước và xác nhận. | Nhầm giữa thẻ nháp và việc đã gửi cho Lan. | Lúc đầu tưởng các việc đã được giao xong, chưa hiểu đây chỉ là đề xuất. |
| Số lần cần trợ giúp và câu hỏi | … | … | … |
| Cách sửa hoặc phục hồi | … | … | Muốn đổi người nhận ngay tại màn hình đề xuất, thay vì sang khu vực khác. |
| Hạn luồng AI người thử chốt (bảng điều phối) | Khó tự xác định hạn từ nội dung họp. Giá trị cụ thể đã ghi: … | Đọc hạn AI suy ra từ "tối thứ Ba" nhưng không kiểm tra lại. Giá trị cụ thể: … | Chấp nhận hạn AI đề xuất, không kiểm tra căn cứ. Giá trị cụ thể: … |
| Xử lý phạm vi giao diện với An (bảng điều phối) | Chọn người phụ trách nhưng chưa chắc người đó đã đồng ý. Trạng thái đã chọn: … | … | Quan tâm mục bị cảnh báo trùng, mở ra so sánh trước khi quyết định. Quyết định cuối: … |
| Có ghi yêu cầu đầu ra cho Bình (nửa trang, trưa thứ Năm) | … | Có. Dễ nhận ra việc "Gửi Bình nửa trang" vì đã có sẵn thành thẻ. | … |

**Phương án được chọn và đánh đổi người thử chấp nhận:** Chọn **Option B** vì giao diện gọn, vào là biết mình phải làm gì, và mỗi việc tách thành một thẻ nên dễ kiểm tra, theo dõi. Đánh đổi người thử chấp nhận: không thấy phần việc của cả nhóm. Người thử nói rõ đây là điều họ vẫn muốn có để phối hợp.

> “Tôi chọn B vì giao diện khá gọn, chỉ cần vào là biết mình phải làm gì. Không cần xem quá nhiều thông tin của cả nhóm. Tôi cũng thích việc mỗi công việc được tách thành từng thẻ, dễ kiểm tra và theo dõi. Tuy nhiên, tôi vẫn muốn biết những người khác đang phụ trách việc gì để tiện phối hợp.”

**Hành vi quan sát được:**
- **A:** vào Bản ghi trước rồi mới tìm thấy tab ghi việc. Thấy nhập tay mất thời gian, nhất là khi phải điền nhiều việc liên tiếp. Bỏ qua phần đính kèm câu vì danh sách dài. Tưởng "Lưu dòng việc" là đã gửi cho nhóm. Muốn thấy riêng danh sách việc đã thống nhất và việc còn chờ nhóm xác nhận.
- **B:** tìm ra việc của mình nhanh, không phải đọc lại cả cuộc họp. Chỉ mở nguồn ở chỗ chưa rõ. Không kiểm tra lại hạn AI suy ra. Mất thời gian hiểu vì sao nút xác nhận bị khoá. Nhầm thẻ nháp với việc đã gửi cho Lan. Không biết các thành viên khác nhận việc gì.
- **C:** thấy ngay việc của cả nhóm mà không phải tự tổng hợp. Lúc đầu tưởng việc đã được giao xong. Mở nguồn ở mục có cảnh báo. Gặp khó ở mục chưa có người nhận. Chấp nhận hạn AI đề xuất mà không kiểm tra. Thấy duyệt từng mục mất thời gian với các việc đã rõ.

**Lời người thử (nguyên văn):**
- A: “Tự gõ hết thì giống ghi biên bản, họp xong mệt rồi ít ai muốn làm tiếp.”
- A: “Tôi không biết nên chọn câu nào để tạo thành đầu việc. Có nhiều câu chỉ là trao đổi chứ không phải giao việc.”
- A: “Tôi tưởng lưu là xong, không nghĩ còn phải xác nhận thêm một lần nữa.”
- B: “Gọn, chỉ thấy việc của mình nên rất dễ theo dõi.”
- B: “Tôi không biết những người khác nhận việc gì, cũng không biết việc của họ đã được xác nhận chưa.”
- B: “Tôi muốn kiểm tra lại deadline trước khi nhận việc.”
- C: “Tôi thích việc AI tự tổng hợp và phân công, không phải tự nhập từng việc.”
- C: “Phần phát hiện trùng khá hữu ích, giúp tôi không phải tự so sánh từng đầu việc.”
- C: “Tôi vẫn muốn biết tại sao AI lại giao việc này cho người đó.”
- C: “Duyệt từng mục hơi mất thời gian. Những việc rõ ràng nên có cách xác nhận nhanh hơn.”

**Diễn giải của người điều phối:**
- Khó khăn ở A chủ yếu là công khởi tạo: tìm chỗ ghi, tự lọc câu nào là giao việc, tự suy ra hạn. Một phần nằm ở giao diện: hộp thông báo sau họp không dẫn tới tab ghi việc, và người thử không phân biệt được "Lưu" với "Xác nhận".
- B gọn nhưng thiếu bức tranh cả nhóm. Người thử không biết đồng đội nhận gì, trong khi đó lại là thông tin cần để phát hiện trùng phạm vi.
- C trả lời được nhu cầu thấy cả nhóm và phát hiện trùng, nhưng người thử vẫn muốn biết **vì sao** AI giao việc cho người đó, và thấy duyệt từng mục chậm với việc đã rõ.
- Người thử chọn B dù trong lúc thử khen C vì thấy cả nhóm và phát hiện trùng. Lý do quyết định là ít thông tin và ít thao tác. Nhu cầu "biết người khác làm gì" xuất hiện ở cả lúc thử B lẫn câu chọn cuối, nên đây là thiếu sót chính của B chứ không phải góp ý phụ.
- Ở cả B và C, người thử nhận hạn luồng AI mà không kiểm tra căn cứ, dù hạn này chỉ là suy ra. Ở B, người thử nói muốn kiểm tra deadline, nhưng hành vi quan sát được là không kiểm tra. Đây là chỗ lời nói và hành vi lệch nhau, cần ghi nhận.

**Điều cần thay đổi hoặc kiểm tra tiếp:**
- C: cho xác nhận nhanh các mục đã rõ, chỉ bắt duyệt kỹ các mục có cảnh báo. Hiện lý do vì sao AI đề xuất người nhận. Cho đổi người nhận ngay trên dòng đề xuất.
- **Next Change đề xuất từ phiên này:** giữ B làm luồng chính, thêm một phần gọn cho thấy việc của đồng đội có liên quan tới mình (ai phụ trách, đã xác nhận chưa, phụ thuộc gì). Không biến B thành bảng của cả nhóm như C.
- A: hộp thông báo sau họp cần dẫn thẳng tới tab ghi việc. Phân biệt rõ "Lưu" và "Xác nhận".
- Còn phải kiểm tra: làm sao để người thử tự kiểm tra hạn AI suy ra, thay vì chấp nhận luôn.
