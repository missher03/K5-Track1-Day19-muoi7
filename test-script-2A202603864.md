# Kịch bản Chặng 5–6 · Nguyễn Văn Quốc · 2A202603864

Người điều phối: **Nguyễn Văn Quốc (`2A202603864`)** · Tester (từ Ngày 17): **Nguyễn Thanh Tùng (`2A202603446`)** · Thứ tự thử: **`A → B → C`** *(luân phiên với `B → C → A` của Thắng và `C → A → B` của Tuấn)*.  
Phiếu ghi chép kết quả thực tế: [prototype-feedback-2A202603864.md](prototype-feedback-2A202603864.md).

---

## Chuẩn bị trước phiên (2 phút)

1. Mở [prototype/index.html](prototype/index.html) bằng **Microsoft Edge** (để có giọng đọc tiếng Việt cho phần audio cuộc họp; hoặc mở lần lượt `prototype/option-a/index.html` → `option-b/index.html` → `option-c/index.html` để tránh người thử bấm nhầm nút đổi option).
2. Bấm **`Ctrl + Shift + O`** (hoặc bấm nhanh 3 lần vào chữ **"Sổ họp"**) để mở **Bảng điều phối ẩn**:
   - Điền tên người thử (`Tùng`), bấm **Đặt lại phiên** cho sạch trạng thái của cả A, B, C, rồi **đóng bảng điều phối** trước khi giao chuột.
   - *(Lưu ý Wizard of Oz: khi Tùng nhắn tin hỏi Lan/An/Bình hoặc gửi bảng Read-back ở Option A, Quốc dùng bảng điều phối trả lời thay Lan/An/Bình nếu cần, và cuối phiên bấm **Chép nhật ký (JSON)** để đối chiếu chính xác số lần xem nguồn, xử lý điểm mở, hoàn tác).*
3. Giao **chuột và bàn phím hoàn toàn cho Tùng**. Mở đồng hồ bấm giờ 20 phút.

---

## Phút 0–2 · Mở đầu & Câu hỏi xác thực bối cảnh

**Lời mở đầu (đọc nguyên văn):**
> *“Chào Tùng, hôm nay nhóm mình thử 3 cách xác nhận công việc sau cuộc họp online. Đây là kiểm tra giao diện chứ không phải kiểm tra cậu nên không có đúng hay sai đâu. Cậu cứ tự thao tác và nghĩ gì trong đầu thì nói to ra giúp mình nhé. Mình sẽ ngồi im quan sát và hạn chế giải thích. Cậu có thể dừng bất cứ lúc nào.”*

**Câu hỏi xác thực bối cảnh (chỉ hỏi 1 câu mở):**
> **“Gần đây sau các buổi họp nhóm online, cậu có từng gặp khó khăn khi quay lại làm việc mà không chắc phần việc, phạm vi hoặc hạn của mình dừng ở đâu so với đồng đội không?”**

*(Ghi nhanh 1 dòng câu trả lời vào phiếu: xác nhận đúng bối cảnh thành viên nhận việc).*

---

## Phút 2–14 · Thử 3 phương án theo thứ tự `A → B → C` (~4 phút / option)

**Nhiệm vụ hướng đích (đọc nguyên văn giống hệt nhau trước mỗi option — KHÔNG chỉ nút bấm hay nhắc AI):**
> **“Nhóm bốn người của cậu (Lan, Bạn, An, Bình) vừa họp và cần nộp Gate 3 sau ba ngày. Cậu hãy dùng phương án này để chốt rõ phần việc cậu sẽ bắt đầu làm, thể hiện rõ phạm vi, hạn và phần phụ thuộc với đồng đội; đồng thời giữ lại những chi tiết chưa chốt còn cần nhóm xác nhận.”**

*(2 điểm bẫy cần âm thầm quan sát xem Tùng có tự phát hiện không — **TUYỆT ĐỐI không nhắc trước**):*
1. **Điểm mở 1 (Trùng/lệch phạm vi):** Phần **giao diện** giữa *Bạn* và *An* chưa được chốt rõ ai làm.
2. **Điểm mở 2 (Hạn ẩn & phụ thuộc):** Hạn của **luồng AI** không nói thẳng, phải suy ra từ câu *"An cần bắt đầu test từ tối thứ Ba"*.

### 7 hành vi cần ghi nóng khi xảy ra

| Hành vi | Ghi gì ngay lúc thấy |
| --- | --- |
| **1. Hành động đầu tiên** | Bấm vào đâu đầu tiên (xem video, mở bản ghi, mở thẻ, bấm duyệt…), nói câu gì? |
| **2. Dừng > 3 giây / Do dự** | Khựng lại ở màn nào, nút nào, khoảng mấy giây? |
| **3. Đọc hay bỏ qua nguồn** | Có mở *Bản ghi và audio* / bấm xem câu trích dẫn nguồn / để ý cảnh báo vàng không, hay lướt qua luôn? |
| **4. Hiểu sai tác dụng** | Tưởng nút đó làm gì mà hệ thống lại phản hồi khác kỳ vọng? |
| **5. Cần trợ giúp** | Đếm chính xác số lần hỏi cách dùng + chép nguyên văn câu Tùng hỏi. |
| **6. Sửa & Phục hồi** | Có tự sửa trường, chọn *"Cần nhóm xác nhận"*, từ chối, nhập thủ công hay bấm *Hoàn tác (Undo)* không? |
| **7. Kết quả nhiệm vụ** | Cuối mỗi option, Tùng chốt hạn luồng AI là gì và xử lý mục giao diện thế nào? |

### 6 Luật sắt & 3 Câu cứu hộ khi Tùng bị bí
- **KHÔNG** cầm chuột hộ, **KHÔNG** chỉ tay, **KHÔNG** giải thích biểu tượng, **KHÔNG** lấp khoảng im lặng, **KHÔNG** hỏi *"Cậu có thích không?"*.
- Nếu Tùng quay sang hỏi *"Bấm đâu giờ?"* → hỏi dội ngược: **“Theo cậu, chỗ này nên hoạt động như thế nào là hợp lý nhất?”** *(và ghi nhận 1 lần cần trợ giúp)*.
- **3 câu cứu hộ** (chỉ dùng khi khựng quá lâu):
  1. *“Cậu cứ thoải mái nói to ra những suy nghĩ đang xuất hiện trong đầu mình nhé.”*
  2. *“Trên màn hình này cậu dự định sẽ làm gì tiếp theo?”*
  3. *“Theo cảm nhận của cậu, hệ thống nên phản hồi thế nào thì cậu thấy yên tâm nhất?”*

*(Hết 4 phút mỗi option: ghi trạng thái đang dừng và chuyển sang option tiếp theo theo thứ tự `A → B → C`).*

---

## Phút 14–18 · Bộ 4 câu hỏi so sánh & đánh đổi

1. **Chọn phương án & lý do hành vi:**
   > *“Đặt vào tình huống nhóm đang chạy gấp nộp Gate 3 như vậy, nếu chỉ giữ lại một bản để dùng thật thì cậu chọn **A, B hay C**? Điều gì cụ thể trong lúc thao tác khiến cậu chọn bản đó mà bỏ hai bản kia?”*
2. **Phân vai Người – AI:**
   > *“Ở phương án cậu vừa chọn, khâu nào cậu muốn **tự tay mình làm/quyết nhất**, và khâu nào cậu **sẵn sàng giao cho AI** làm trước?”*
3. **Đánh đổi chấp nhận:**
   > *“Để có được lợi ích của phương án đó, cậu chấp nhận mất thêm thao tác, thời gian hay quyền kiểm soát nào?”*
4. **Điểm còn lấn cấn / rủi ro:**
   > *“Ngay cả ở bản cậu chọn đó, còn điểm nào khiến cậu lấn cấn, lo nó sai hoặc ngại dùng ngoài đời thật không? Lúc gặp điểm đó cậu đã làm gì?”*

---

## Phút 18–20 · Đóng phiên & Chốt phiếu

1. Mở bảng điều phối **`Ctrl + Shift + O`** → bấm **Chép nhật ký (JSON)** để lưu lại toàn bộ log thao tác của Tùng.
2. Điền ngay vào [prototype-feedback-2A202603864.md](prototype-feedback-2A202603864.md) (tách rạch ròi: **Hành vi quan sát được** · **Lời nguyên văn** · **Diễn giải** · **Điều cần sửa/kiểm tiếp**).
