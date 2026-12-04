# Kịch bản Chặng 5–6 · Đào Hồng Thắng · 2A202604076

Người điều phối: **Đào Hồng Thắng (`2A202604076`)** · Tester: người tham gia phỏng vấn ngày 17 của Thắng, mã `2A202603385`  · Thứ tự thử: **`A → B → C`** *(Quốc cũng thử theo thứ tự này; Tuấn thử `C → A → B`)*.
Phiếu ghi kết quả: [prototype-feedback-2A202604076.md](prototype-feedback-2A202604076.md).

Người tham gia ngày 17 của Thắng ở vai **nhóm trưởng / người ghép bài**: họ kể phải sửa lại khi các phần không ăn khớp. Phiên này vì vậy quan sát thêm một điểm: người thử có để ý **yêu cầu đầu ra** (nửa trang mô tả gửi Bình trước trưa thứ Năm, báo cáo PDF) hay chỉ chú ý phần việc chính.

---

## Chuẩn bị trước phiên (5 phút, làm trước khi tester ngồi vào)

1. Mở bằng **Microsoft Edge** (có giọng đọc tiếng Việt) ba tab riêng theo đúng thứ tự:
   `prototype/option-a/index.html` → `prototype/option-b/index.html` → `prototype/option-c/index.html`.
   Dùng file riêng, **không dùng bản gộp `prototype/index.html`**, để người thử không thấy ô "Đổi option".
2. Ở **từng tab**, bấm **`Ctrl + Shift + O`** để mở bảng điều phối, rồi bấm **Đặt lại phiên**. Nút này chỉ xoá option đang mở, nên phải làm ở cả ba tab. Điền tên người thử vào ô "Tên người thử" rồi đóng bảng.
3. Tab **B** và **C**: mở bảng điều phối, bấm **Tua tới cuối cuộc họp**, rồi đóng bảng. Để nguyên hộp thông báo "cuộc họp đã kết thúc". Ở C, hộp này chính là lúc AI chủ động báo có đề xuất. Người thử chỉ nghe cuộc họp **một lần** ở A. Ở B và C, họ có thể nghe lại qua tab *Bản ghi và audio* nếu muốn. Cách này giữ đủ thời gian cho phần sau họp, vì cuộc họp đã dài khoảng 2,5 phút.
4. Quay về tab **A**, đang ở màn "Cuộc họp", chưa bấm Tham gia. Mở đồng hồ bấm giờ 20 phút. Giao chuột và bàn phím cho người thử.

---

## Phút 0–2 · Mở đầu và một câu xác thực bối cảnh

**Đọc nguyên văn:**
> “Hôm nay nhóm mình thử ba cách chốt việc sau một buổi họp online. Đây là thử giao diện, không phải thử bạn, nên không có đúng hay sai. Bạn cứ tự thao tác và nghĩ gì thì nói to ra giúp mình. Mình sẽ ngồi quan sát và hạn chế giải thích. Bạn có thể dừng bất cứ lúc nào.”

**Hỏi duy nhất một câu mở:**
> “Lần gần nhất bạn ghép bài hoặc phân việc sau một buổi họp nhóm online, có phần nào phải làm lại vì mọi người hiểu khác nhau về việc của mình không?”

Ghi một dòng câu trả lời vào phiếu, phần *Bối cảnh và vai trò thực tế*.

---

## Phút 2–5 · Nghe cuộc họp (chỉ ở Option A)

**Đọc nguyên văn:**
> “Bạn là một thành viên trong nhóm bốn người: Lan là nhóm trưởng, bạn, An và Bình. Nhóm nộp Gate 3 sau ba ngày. Cuộc họp chốt việc đang diễn ra, bạn tham gia nhé.”

- Để người thử tự bấm **Tham gia** và nghe. Nếu họ rời họp sớm, ghi lại thời điểm và không nhắc gì.
- Không giải thích phòng họp, phụ đề hay mục lục.

---

## Phút 5–16 · Thử ba phương án theo thứ tự `A → B → C` (khoảng 3,5 phút mỗi option)

**Nhiệm vụ: đọc nguyên văn, giống hệt nhau trước mỗi option. Không chỉ nút, không nhắc AI:**
> **“Hãy dùng cách này để chốt phần việc bạn sẽ bắt đầu làm: rõ phạm vi, hạn và phần phụ thuộc với đồng đội. Những chi tiết chưa chốt thì giữ lại để hỏi nhóm.”**

Khi chuyển sang B và C, chỉ nói: *“Cuộc họp vừa rồi đã kết thúc. Giờ bạn thử cách thứ hai/thứ ba với cùng nhiệm vụ.”* Rồi đọc lại nhiệm vụ.

**Ba điểm cần âm thầm quan sát. Tuyệt đối không nhắc trước:**
1. **Phạm vi giao diện:** Lan giao "làm mượt giao diện" cho người thử, nhưng An cũng đang sửa giao diện. Ranh giới giữa hai người chưa chốt.
2. **Hạn luồng AI:** hạn không được nói thẳng. Chỉ suy ra được từ câu *"An cần bắt đầu test từ tối thứ Ba"*.
3. **Yêu cầu đầu ra** *(điểm riêng của phiên Thắng)*: Bình cần nửa trang mô tả trước trưa thứ Năm, và báo cáo nộp dạng PDF.

### Bảy hành vi cần ghi ngay khi thấy

| Hành vi | Ghi gì |
| --- | --- |
| 1. Hành động đầu tiên | Bấm vào đâu đầu tiên, nói câu gì. |
| 2. Dừng hơn 3 giây | Khựng ở màn nào, nút nào, khoảng bao lâu. |
| 3. Mở hay bỏ qua nguồn | Có bấm nút **Nguồn**, nghe câu in đậm, hoặc mở tab *Bản ghi và audio* không? **Đây là hàng về nguồn, không phải về tab Tin nhắn.** |
| 4. Hiểu sai tác dụng | Tưởng một nút làm gì mà hệ thống phản hồi khác. |
| 5. Cần trợ giúp | Đếm số lần và chép nguyên văn câu hỏi. |
| 6. Sửa và phục hồi | Có sửa trường, Hỏi lại, Tự điền, Bỏ qua, chọn "Cần nhóm xác nhận", từ chối, nhập thủ công, Hoàn tác không? |
| 7. Kết quả | Cuối mỗi option: hạn luồng AI người thử ghi là gì, mục giao diện xử lý thế nào, có ghi yêu cầu đầu ra cho Bình không. |

Hành vi 7 xem nhanh trong bảng điều phối, ở mục **Điểm mở · giao diện** và **Hạn luồng AI**. Chỉ mở bảng sau khi người thử đã xong option đó.

### Wizard of Oz: trả lời thay đồng đội

Nếu người thử gửi câu hỏi cho An hoặc Lan, đợi khoảng 20 giây rồi mở bảng điều phối và bấm **An trả lời câu hỏi** hoặc **Lan trả lời câu hỏi**. Ở **A**, sau khi người thử xác nhận read-back, bấm **Lan xác nhận bảng**. Nếu người thử ghi phần giao diện là "đã thống nhất" mà không hỏi An, bấm **Lan trả lại** với nội dung mặc định.

### Luật khi điều phối
- **Không** cầm chuột hộ, **không** chỉ tay, **không** giải thích biểu tượng, **không** lấp khoảng im lặng, **không** hỏi "Bạn có thích không?".
- Nếu người thử hỏi "Bấm đâu giờ?", hỏi ngược lại: **“Theo bạn, chỗ này nên hoạt động thế nào?”** Ghi một lần cần trợ giúp.
- Chỉ dùng câu gợi mở khi người thử khựng quá lâu:
  1. “Bạn cứ nói to điều đang nghĩ nhé.”
  2. “Trên màn hình này bạn định làm gì tiếp?”
  3. “Hệ thống phản hồi thế nào thì bạn thấy yên tâm?”

Hết khoảng 3,5 phút, ghi trạng thái đang dừng rồi chuyển sang option kế tiếp.

---

## Phút 16–19 · Bốn câu hỏi so sánh và đánh đổi

1. **Chọn phương án:**
   > “Nếu nhóm đang gấp nộp Gate 3 và chỉ được giữ một cách để dùng thật, bạn chọn A, B hay C? Lúc thao tác, điều gì cụ thể khiến bạn chọn cách đó?”
2. **Phân vai người và AI:**
   > “Ở cách bạn chọn, khâu nào bạn muốn tự tay quyết, khâu nào bạn sẵn sàng để AI làm trước?”
3. **Đánh đổi:**
   > “Để có lợi ích đó, bạn chấp nhận mất thêm thao tác, thời gian hay quyền kiểm soát nào?”
4. **Góc nhìn người ghép bài** *(câu riêng của phiên Thắng)*:
   > “Nếu bạn là người ghép báo cáo như Bình, cách nào giúp bạn yên tâm nhất là phần của mọi người sẽ ăn khớp? Còn điểm nào bạn vẫn lo sẽ phải sửa lại?”

Ghi lời nguyên văn. Nếu người thử nhắc tới công cụ khác như NotebookLM hay Google Sheet, ghi nguyên văn vì đó là bằng chứng ngược (counter-evidence).

---

## Phút 19–20 · Đóng phiên và chốt phiếu

1. Ở **từng tab A, B, C**: mở bảng điều phối, bấm **Chép nhật ký (JSON)**, rồi dán vào một file riêng trên máy. Không đưa file nhật ký lên repo nếu có họ tên người thử.
2. Cảm ơn người thử.
3. Điền ngay [prototype-feedback-2A202604076.md](prototype-feedback-2A202604076.md), tách rõ bốn phần: **Hành vi quan sát được**, **Lời nguyên văn**, **Diễn giải**, **Điều cần thay đổi hoặc kiểm tra tiếp**.
4. Điền cột **Phiên Thắng** trong [group-feedback-synthesis.md](group-feedback-synthesis.md).
