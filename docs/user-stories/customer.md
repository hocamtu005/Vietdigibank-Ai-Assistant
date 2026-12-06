# Customer User Stories — AI Financial Assistant (VietDigiBank)

## 1. Tổng quan

### 1.1 Persona
**Nguyễn Minh Anh**, 28 tuổi, nhân viên marketing, TP.HCM. Dùng app ngân hàng hằng ngày; muốn biết tiền đi đâu, sợ bị lừa, ngại tự tính toán khi vay.

### 1.2 Mục tiêu và giá trị
Khách hàng tự tra cứu thông tin, hiểu tình hình tài chính, lập kế hoạch tiết kiệm/vay, nhận cảnh báo kịp thời và được hỗ trợ khi cần, mà không phải tự tìm trong nhiều màn hình.

### 1.3 Phạm vi
**Trong phạm vi:** Customer Portal (/app), dữ liệu mock, đăng nhập mock nhưng phiên và phân quyền được kiểm soát.

**Ngoài phạm vi:** trợ lý AI không chuyển tiền, không phê duyệt khoản vay thật, không tự khoá thẻ, không tư vấn đầu tư chứng khoán; không có live chat với nhân viên (Phase 2).

### 1.4 Bản đồ story (Epic → Feature → Story)

| Epic | Feature | Số story | P0 | P1 | P2 |
|---|---|---|---|---|---|
| E0 Truy cập, thiết lập và trải nghiệm chung | AUTH Xác thực | 2 | 2 | 0 | 0 |
| E0 Truy cập, thiết lập và trải nghiệm chung | SET Thiết lập cá nhân | 2 | 1 | 1 | 0 |
| E0 Truy cập, thiết lập và trải nghiệm chung | UX Trải nghiệm chung | 4 | 3 | 0 | 1 |
| E1 Hỏi đáp tài chính với trợ lý AI | CHAT Khung chat chung | 7 | 5 | 2 | 0 |
| E1 Hỏi đáp tài chính với trợ lý AI | FR-01 Hỏi số dư | 4 | 3 | 1 | 0 |
| E1 Hỏi đáp tài chính với trợ lý AI | FR-02 Giải thích giao dịch | 4 | 3 | 1 | 0 |
| E2 Hiểu chi tiêu và dòng tiền | DASH Dashboard tổng quan | 1 | 1 | 0 | 0 |
| E2 Hiểu chi tiêu và dòng tiền | FR-07 Phân tích chi tiêu | 6 | 3 | 3 | 0 |
| E2 Hiểu chi tiêu và dòng tiền | FR-06 Dự đoán dòng tiền | 3 | 2 | 1 | 0 |
| E3 Lập kế hoạch tiết kiệm và vay | FR-03 Tư vấn tiết kiệm | 5 | 4 | 0 | 1 |
| E3 Lập kế hoạch tiết kiệm và vay | FR-04 Tư vấn vay | 5 | 5 | 0 | 0 |
| E4 Cảnh báo và bảo vệ tài khoản | FR-05a Cảnh báo bất thường | 5 | 4 | 1 | 0 |
| E4 Cảnh báo và bảo vệ tài khoản | FR-05b Cảnh báo ngân sách | 5 | 2 | 3 | 0 |
| E4 Cảnh báo và bảo vệ tài khoản | FR-09 Báo cáo nghi ngờ gian lận | 2 | 1 | 1 | 0 |
| E4 Cảnh báo và bảo vệ tài khoản | FR-17 Trung tâm thông báo | 6 | 0 | 5 | 1 |
| E5 Hỗ trợ và phản hồi | FR-15 Chuyển tiếp sang nhân viên | 4 | 0 | 4 | 0 |
| E5 Hỗ trợ và phản hồi | FR-16 Đánh giá hội thoại | 3 | 0 | 2 | 1 |
| E6 Gợi ý sản phẩm | FR-08 Gợi ý sản phẩm cá nhân hoá | 3 | 0 | 0 | 3 |
| **Tổng** | | **71** | **39** | **25** | **7** |

### 1.5 Hành trình demo → story

| Bước | Khách làm gì | Story liên quan |
|---|---|---|
| 1 | Mở Dashboard xem bức tranh tài chính | DASH-01, FR07-01, FR07-02, FR07-03 |
| 2 | Hỏi chat về chi tiêu mua sắm, thấy thẻ biểu đồ và nguồn số liệu | CHAT-01, CHAT-03, CHAT-04, FR07-01 |
| 3 | Hỏi về giao dịch 12,8 triệu lúc 2 giờ sáng | FR02-01, FR02-02 |
| 4 | Bấm “Không phải tôi” và nhận mã case | FR02-04, FR05A-05, FR09-01 |
| 5 | Xem Alerts và chuông thông báo | FR05A-01, FR05A-03, FR05B-01, FR17-01 |
| 6 | Xem dự đoán dòng tiền | FR06-01 |
| 7 | Kéo thanh trượt mục tiêu tiết kiệm | FR03-02, FR03-03 |
| 8 | Kéo thanh trượt khoản vay, xem DTI và disclaimer | FR04-02, FR04-03, FR04-04, FR04-05 |
| 9 | Chuyển sang Admin xem case vừa tạo | (phía Admin) US-A-FR10-01 đến 03 |

---

## 2. Quy ước và chuẩn INVEST

### 2.1 Mã story
`US-C-<NHÓM>-<nn>`. Nhóm: `AUTH`, `SET`, `UX`, `CHAT`, `DASH` (chức năng chung) và `FRxx` (theo mã FR). Ví dụ: `US-C-FR04-03`. Trong trường **Phụ thuộc**, mã được viết rút gọn bỏ tiền tố `US-C-`.

### 2.2 Ưu tiên
- **P0:** cần cho kịch bản demo, làm đầu tiên.
- **P1:** làm sau khi P0 chạy ổn.
- **P2:** làm nếu còn thời gian.

### 2.3 Cỡ story (ước lượng sơ bộ)
| Cỡ | Ý nghĩa | Quy tắc |
|---|---|---|
| S | Nhỏ, khoảng nửa ngày đến 1 ngày làm việc | Làm trọn trong một lượt |
| M | Vừa, khoảng 2 đến 3 ngày | Làm trọn trong một lượt, nên chia nhỏ nếu có thể |
| L | Lớn, trên 3 ngày | Bắt buộc tách thành nhiệm vụ kỹ thuật khi lập kế hoạch |

Số ngày chỉ để tham khảo, hãy hiệu chỉnh theo tốc độ làm thực tế của bạn sau 2 đến 3 story đầu.

### 2.4 Áp dụng INVEST
| Chữ | Nguyên tắc | Thể hiện trong file |
|---|---|---|
| **I**ndependent | Độc lập | Trường **Phụ thuộc** chỉ ghi phụ thuộc bắt buộc; không có vòng phụ thuộc. Mọi story đều cần khách đã đăng nhập (US-C-AUTH-01) trừ khi ghi khác. |
| **N**egotiable | Thương lượng được | Story không quy định bố cục, màu sắc, hiệu ứng. Trường **Thương lượng được** nêu phần có thể đổi; chỉ tiêu chí chấp nhận là cố định. |
| **V**aluable | Có giá trị | Vế “để...” nêu lợi ích cho khách hàng. Phần thuần kỹ thuật không viết thành story. |
| **E**stimable | Ước lượng được | Trường **Cỡ** (S/M/L) và AC có giá trị cụ thể. |
| **S**mall | Nhỏ | Hầu hết story là S hoặc M; story cỡ L được đánh dấu để tách. |
| **T**estable | Kiểm thử được | AC theo Given/When/Then với giá trị đo được; không dùng từ mơ hồ như “nhanh”, “đẹp”, “ngay”. |

### 2.5 Tiêu chí chấp nhận (AC)
- Viết theo **Given / When / Then**, một AC kiểm một hành vi, đánh số 1, 2, 3.
- Giá trị cụ thể (số, ngưỡng, văn bản) được ghi trực tiếp trong AC.
- Nhãn nguồn: `[TL]` lấy từ tài liệu yêu cầu (AC, Business Rule hoặc Edge case); `[MR]` mở rộng đã được chấp nhận hoặc ngưỡng đo bổ sung, cần ghi vào tài liệu (mục 12). Một AC có cả hai nhãn nghĩa là phần hành vi lấy từ tài liệu, phần số đo hoặc chi tiết giao diện là bổ sung.

### 2.6 Sẵn sàng làm (Definition of Ready) và Hoàn thành (Definition of Done)
**Sẵn sàng:** story đạt INVEST, cỡ S hoặc M, phụ thuộc đã xong, có dữ liệu mock cho AC.

**Hoàn thành:** mọi AC đạt; có trạng thái đang tải, rỗng, lỗi (US-C-UX-03); hiển thị đúng ở màn hình 360 px (US-C-UX-01); số tiền và ngày đúng định dạng (US-C-UX-02); có dữ liệu mock phục vụ demo.

---

## 3. Epic E0 — Truy cập, thiết lập và trải nghiệm chung

**Mục tiêu:** Khách vào được ứng dụng an toàn, tự đặt các ngưỡng của mình và có trải nghiệm nhất quán trên mọi màn hình.

**Các feature:** AUTH Xác thực; SET Thiết lập cá nhân; UX Trải nghiệm chung

### 3.1 AUTH — Xác thực

*Đăng nhập và xử lý phiên hết hạn.*

#### US-C-AUTH-01 — Đăng nhập vào ứng dụng

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E0 | AUTH | P0 | S | Login | — |

**Thương lượng được:** Hình thức đăng nhập (mock) và bố cục form.

**Story:** Là khách hàng, tôi muốn đăng nhập vào ứng dụng, để chỉ mình tôi xem được thông tin tài chính của mình.

**Tiêu chí chấp nhận:**

1. Given tôi có tài khoản mock hợp lệ, When tôi nhập đúng thông tin và bấm “Đăng nhập”, Then tôi vào Customer Portal và thấy Dashboard. `[MR]`
2. Given tôi nhập sai thông tin, When tôi bấm “Đăng nhập”, Then tôi thấy thông báo lỗi ngay trên form, không vào được ứng dụng và không biết tài khoản đó có tồn tại hay không. `[MR]`
3. Given tôi chưa đăng nhập, When tôi mở một màn hình tài chính bất kỳ, Then tôi được chuyển về trang đăng nhập và không thấy dữ liệu nào. `[MR]`

#### US-C-AUTH-02 — Đăng nhập lại khi phiên hết hạn

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E0 | AUTH | P0 | S | Chat AI, Login | AUTH-01 |

**Story:** Là khách hàng, tôi muốn được yêu cầu đăng nhập lại khi phiên hết hạn, để dữ liệu tài chính không bị lộ khi tôi rời máy.

**Tiêu chí chấp nhận:**

1. Given tôi không hoạt động quá 15 phút, When tôi thao tác tiếp theo, Then tôi được yêu cầu đăng nhập lại. `[TL]`
2. Given phiên đã hết hạn, When tôi hỏi số dư, Then hệ thống không hiển thị số dư nào và yêu cầu tôi đăng nhập lại. `[TL]`

### 3.2 SET — Thiết lập cá nhân

*Khách tự đặt ngân sách và ngưỡng số dư.*

#### US-C-SET-01 — Đặt ngân sách theo danh mục

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E0 | SET | P0 | S | Budget & Alert Settings | AUTH-01 |

**Thương lượng được:** Danh sách danh mục hiển thị và thứ tự sắp xếp.

**Story:** Là khách hàng, tôi muốn đặt hạn mức chi tiêu hằng tháng cho từng danh mục, để được nhắc khi sắp vượt.

**Tiêu chí chấp nhận:**

1. Given tôi chưa có ngân sách, When tôi đặt hạn mức tháng cho “Ăn uống” là 3.000.000 ₫ và lưu, Then hạn mức xuất hiện trong danh sách ngân sách và là cơ sở cảnh báo ở mốc 80% và 100% (xem US-C-FR05B-01, 02). `[MR]`
2. Given tôi nhập hạn mức bằng 0, số âm hoặc ký tự không phải số, When tôi lưu, Then tôi thấy thông báo lỗi tại ô nhập và hạn mức không được lưu. `[MR]`
3. Given tôi đã có hạn mức, When tôi sửa giá trị và lưu, Then giá trị mới được áp dụng từ kỳ hiện tại. `[MR]`

#### US-C-SET-02 — Đặt ngưỡng số dư thấp

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E0 | SET | P1 | S | Budget & Alert Settings | AUTH-01 |

**Story:** Là khách hàng, tôi muốn đặt ngưỡng số dư tối thiểu, để được cảnh báo trước khi tiền không đủ chi tiêu.

**Tiêu chí chấp nhận:**

1. Given tôi chưa đặt ngưỡng, When tôi mở màn hình, Then tôi thấy giá trị gợi ý mặc định 500.000 ₫ để xác nhận hoặc sửa. `[TL]`
2. Given tôi đặt ngưỡng 500.000 ₫ và lưu, When số dư khả dụng xuống dưới ngưỡng, Then tôi nhận cảnh báo số dư thấp (xem US-C-FR05B-03). `[TL]`
3. Given tôi nhập ngưỡng bằng 0, số âm hoặc không phải số, When tôi lưu, Then tôi thấy thông báo lỗi và ngưỡng không được lưu. `[MR]`

### 3.3 UX — Trải nghiệm chung

*Chuẩn giao diện áp dụng cho mọi màn hình.*

#### US-C-UX-01 — Dùng thuận tiện trên điện thoại

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E0 | UX | P0 | M | Tất cả màn hình khách hàng | — |

**Thương lượng được:** Bố cục cụ thể của từng màn hình trên điện thoại.

**Story:** Là khách hàng, tôi muốn dùng mọi chức năng chính trên điện thoại, để kiểm tra tài chính mọi lúc.

**Tiêu chí chấp nhận:**

1. Given màn hình rộng 360 px, When tôi mở Chat, Dashboard, Alerts, Forecast, Saving Goal và Loan Advisory, Then trang không có thanh cuộn ngang và không có nội dung bị cắt. `[TL]`
2. Given màn hình điện thoại, When có nút hoặc liên kết bấm được, Then vùng chạm tối thiểu là 44×44 px. `[MR]`
3. Given màn hình điện thoại, When tôi đọc nội dung chính, Then cỡ chữ tối thiểu là 14 px. `[MR]`

#### US-C-UX-02 — Số tiền và ngày tháng đúng định dạng Việt Nam

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E0 | UX | P0 | S | Tất cả | — |

**Story:** Là khách hàng, tôi muốn số tiền và ngày hiển thị theo thói quen Việt Nam, để đọc nhanh và không nhầm.

**Tiêu chí chấp nhận:**

1. Given số tiền 1500000, When hiển thị, Then thấy “1.500.000 ₫”. `[TL]`
2. Given số tiền được rút gọn theo triệu, When hiển thị, Then dùng dấu phẩy thập phân (ví dụ “5,2 triệu”). `[MR]`
3. Given ngày 20 tháng 7, When hiển thị, Then thấy “20/07”. `[MR]`

#### US-C-UX-03 — Thấy rõ trạng thái đang tải, rỗng và lỗi

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E0 | UX | P0 | M | Tất cả | — |

**Thương lượng được:** Hình thức khung chờ và minh hoạ trạng thái rỗng.

**Story:** Là khách hàng, tôi muốn biết ứng dụng đang làm gì khi dữ liệu chưa sẵn sàng, để không tưởng nó bị treo.

**Tiêu chí chấp nhận:**

1. Given dữ liệu đang tải, When tôi mở một màn hình, Then tôi thấy khung chờ cho đến khi có dữ liệu, không thấy màn hình trắng. `[MR]`
2. Given không có dữ liệu để hiển thị, When tôi mở màn hình, Then tôi thấy một dòng giải thích và một hành động tiếp theo để tôi làm. `[MR]`
3. Given hệ thống gặp lỗi khi tải, When màn hình hiển thị, Then tôi thấy thông báo dễ hiểu (không có mã lỗi kỹ thuật) và nút “Thử lại”; bấm nút thì dữ liệu được tải lại. `[MR]`

#### US-C-UX-04 — Chọn giao diện sáng hoặc tối

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E0 | UX | P2 | S | Budget & Alert Settings | — |

**Thương lượng được:** Bảng màu của hai giao diện.

**Story:** Là khách hàng, tôi muốn chọn giao diện sáng hoặc tối, để dùng thoải mái trong mọi điều kiện ánh sáng.

**Tiêu chí chấp nhận:**

1. Given tôi chọn giao diện tối, When tôi chuyển giữa các màn hình, Then toàn bộ ứng dụng giữ giao diện tối. `[MR]`
2. Given tôi đã chọn giao diện tối, When tôi đóng rồi mở lại ứng dụng, Then ứng dụng vẫn ở giao diện tối. `[MR]`
3. Given giao diện tối, When tôi xem chữ và biểu đồ, Then độ tương phản giữa chữ và nền tối thiểu là 4,5:1. `[MR]`

---

## 4. Epic E1 — Hỏi đáp tài chính với trợ lý AI

**Mục tiêu:** Khách hỏi bằng tiếng Việt tự nhiên và nhận câu trả lời đúng số liệu, có nguồn, kèm thẻ và biểu đồ.

**Các feature:** CHAT Khung chat chung; FR-01 Hỏi số dư; FR-02 Giải thích giao dịch

### 4.1 CHAT — Khung chat chung

*Cách hỏi, cách trả lời và cách xử lý khi trợ lý không trả lời được.*

#### US-C-CHAT-01 — Trò chuyện với trợ lý AI

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E1 | CHAT | P0 | L | Chat AI | AUTH-01 |

**Thương lượng được:** Tốc độ hiển thị chữ và kiểu bong bóng chat.

**Story:** Là khách hàng, tôi muốn hỏi bằng câu tiếng Việt tự nhiên, để không phải tìm từng chức năng trong ứng dụng.

**Tiêu chí chấp nhận:**

1. Given tôi đã đăng nhập, When tôi gửi một câu hỏi, Then câu trả lời xuất hiện dần theo từng đoạn và có nhãn “Trợ lý AI”. `[TL]` `[MR]`
2. Given tôi vừa gửi câu hỏi, When tôi chờ trả lời, Then những chữ đầu tiên xuất hiện trong dưới 1,5 giây (P95) và câu trả lời đơn giản hoàn tất trong dưới 3 giây (P95). `[TL]` `[MR]`
3. Given ô nhập trống hoặc chỉ có khoảng trắng, When tôi bấm “Gửi”, Then không có tin nhắn nào được gửi. `[MR]`

#### US-C-CHAT-02 — Được hiểu khi viết tắt, viết không dấu

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E1 | CHAT | P0 | M | Chat AI | CHAT-01 |

**Story:** Là khách hàng, tôi muốn gõ như khi nhắn tin thường ngày, để hỏi nhanh mà không cần viết chuẩn.

**Tiêu chí chấp nhận:**

1. Given tôi gõ “giao dich 500k”, When trợ lý xử lý, Then trợ lý hiểu là tìm giao dịch 500.000 ₫. `[TL]`
2. Given tôi gõ “tieu bao nhieu thang nay” (không dấu), When trợ lý xử lý, Then trợ lý trả lời tổng chi tiêu của tháng hiện tại. `[TL]`
3. Given tôi gõ “2 tr” hoặc “2 củ”, When trợ lý xử lý, Then số tiền được hiểu là 2.000.000 ₫; và “20/7” được hiểu là ngày 20 tháng 7. `[TL]`

#### US-C-CHAT-03 — Biết số liệu lấy từ đâu

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E1 | CHAT | P0 | M | Chat AI | CHAT-01 |

**Thương lượng được:** Vị trí và hình thức của nhãn nguồn.

**Story:** Là khách hàng, tôi muốn thấy số liệu trong câu trả lời đến từ dữ liệu của tôi, để tin cậy con số trợ lý đưa ra.

**Tiêu chí chấp nhận:**

1. Given câu trả lời có số liệu, When tôi xem câu trả lời, Then có nhãn “Nguồn: hệ thống ngân hàng” cạnh số liệu. `[MR]`
2. Given tôi mở nhãn nguồn, When chi tiết hiện ra, Then tôi thấy tên tài khoản và khoảng thời gian mà số liệu được tính. `[MR]`
3. Given câu trả lời không có số liệu (ví dụ lời chào), When tôi xem, Then không có nhãn nguồn. `[MR]`

#### US-C-CHAT-04 — Xem kết quả dạng thẻ và biểu đồ ngay trong chat

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E1 | CHAT | P0 | M | Chat AI | CHAT-01 |

**Thương lượng được:** Kiểu biểu đồ (cột, donut) và bố cục thẻ.

**Story:** Là khách hàng, tôi muốn kết quả như số dư, giao dịch, chi tiêu hiện dưới dạng thẻ hoặc biểu đồ trong chat, để hiểu nhanh hơn đọc chữ.

**Tiêu chí chấp nhận:**

1. Given tôi hỏi về số dư, giao dịch hoặc chi tiêu, When trợ lý trả lời, Then kết quả hiển thị thành thẻ hoặc biểu đồ kèm lời giải thích không quá 2 câu. `[MR]`
2. Given thẻ hoặc biểu đồ có số liệu, When tôi đối chiếu với lời giải thích, Then các con số khớp nhau. `[TL]`

#### US-C-CHAT-05 — Chọn nhanh câu hỏi gợi ý

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E1 | CHAT | P1 | S | Chat AI | CHAT-01 |

**Thương lượng được:** Nội dung các câu gợi ý.

**Story:** Là khách hàng mới, tôi muốn có sẵn vài câu hỏi gợi ý, để biết trợ lý làm được gì mà không phải nghĩ cách hỏi.

**Tiêu chí chấp nhận:**

1. Given khung chat chưa có tin nhắn, When màn hình hiển thị, Then tôi thấy từ 3 đến 5 câu hỏi gợi ý. `[MR]`
2. Given tôi bấm một câu gợi ý, When bấm xong, Then câu đó được gửi như tôi tự gõ và danh sách gợi ý ẩn đi. `[MR]`

#### US-C-CHAT-06 — Được từ chối lịch sự khi hỏi ngoài phạm vi

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E1 | CHAT | P1 | S | Chat AI | CHAT-01 |

**Thương lượng được:** Câu chữ từ chối.

**Story:** Là khách hàng, tôi muốn biết rõ trợ lý không làm được việc gì, để không mất thời gian hoặc hiểu sai khả năng của nó.

**Tiêu chí chấp nhận:**

1. Given tôi hỏi ngoài phạm vi (tư vấn đầu tư chứng khoán hoặc nhờ chuyển tiền), When trợ lý trả lời, Then trợ lý nói rõ không hỗ trợ việc đó và nêu ít nhất 3 việc nó làm được. `[TL]` `[MR]`
2. Given tôi nhờ chuyển tiền, When trợ lý từ chối, Then không có giao dịch nào được thực hiện. `[TL]`
3. Given tôi hỏi ngoài phạm vi từ lần thứ 2 trở đi, When trợ lý trả lời, Then trợ lý đề xuất chuyển sang nhân viên. `[TL]`

#### US-C-CHAT-07 — Vẫn dùng được ứng dụng khi trợ lý AI gặp sự cố

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E1 | CHAT | P0 | M | Chat AI | CHAT-01 |

**Story:** Là khách hàng, tôi muốn biết khi trợ lý AI tạm thời không hoạt động và vẫn có cách khác để được giúp, để không bị kẹt.

**Tiêu chí chấp nhận:**

1. Given dịch vụ AI lỗi hoặc quá thời gian, When tôi gửi câu hỏi và hệ thống hết số lần thử lại cho phép, Then tôi thấy thông báo dễ hiểu và nút “Chuyển sang nhân viên”. `[MR]`
2. Given dịch vụ AI đang lỗi, When tôi mở Dashboard hoặc Alerts, Then hai màn hình này hoạt động bình thường. `[TL]`
3. Given dịch vụ AI đang lỗi, When có giao dịch bất thường, Then cảnh báo theo luật vẫn được gửi cho tôi. `[TL]`

### 4.2 FR-01 — Hỏi số dư

*Tra cứu số dư bằng một câu chat.*

#### US-C-FR01-01 — Hỏi số dư tài khoản

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E1 | FR-01 | P0 | S | Chat AI | CHAT-01 |

**Story:** Là khách hàng, tôi muốn hỏi số dư bằng một câu chat, để biết ngay mình còn bao nhiêu tiền mà không cần mở màn hình khác.

**Tiêu chí chấp nhận:**

1. Given tôi có một tài khoản, When tôi hỏi “số dư của tôi”, Then số dư trong câu trả lời khớp 100% với số dư thật của tài khoản. `[TL]`
2. Given trợ lý hiển thị số dư, When tôi xem kết quả, Then có kèm tên tài khoản và thời điểm cập nhật gần nhất. `[TL]`

#### US-C-FR01-02 — Chọn tài khoản khi có nhiều tài khoản

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E1 | FR-01 | P0 | S | Chat AI | FR01-01 |

**Story:** Là khách hàng có nhiều tài khoản, tôi muốn được hỏi rõ tài khoản nào, để nhận đúng số dư cần xem.

**Tiêu chí chấp nhận:**

1. Given tôi có 2 tài khoản, When tôi hỏi “số dư của tôi” mà chưa nêu tài khoản, Then trợ lý hỏi lại tài khoản nào, hiển thị danh sách để chọn và chưa hiển thị số dư. `[TL]` `[MR]`
2. Given tôi đã chọn một tài khoản trong danh sách, When trợ lý trả lời, Then chỉ hiển thị số dư của tài khoản đó. `[MR]`

#### US-C-FR01-03 — Biết khi tài khoản không tồn tại hoặc đã đóng

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E1 | FR-01 | P1 | S | Chat AI | FR01-01 |

**Story:** Là khách hàng, tôi muốn được báo rõ khi tài khoản tôi hỏi không dùng được, để không nhận số dư sai.

**Tiêu chí chấp nhận:**

1. Given tôi hỏi số dư của tài khoản không tồn tại hoặc đã đóng, When trợ lý trả lời, Then trợ lý thông báo rõ lý do và không hiển thị số dư nào. `[TL]`

#### US-C-FR01-04 — Không bị lộ số dư khi hỏi hộ người khác

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E1 | FR-01 | P0 | S | Chat AI | FR01-01 |

**Story:** Là khách hàng, tôi muốn thông tin tài khoản của tôi không bị người khác xem được, để yên tâm về quyền riêng tư.

**Tiêu chí chấp nhận:**

1. Given tôi đã đăng nhập, When tôi hỏi số dư của người khác, Then trợ lý từ chối, giải thích lý do và không hiển thị bất kỳ số liệu nào. `[TL]`

### 4.3 FR-02 — Giải thích giao dịch

*Tìm và hiểu một giao dịch cụ thể.*

#### US-C-FR02-01 — Tìm giao dịch theo số tiền và thời gian

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E1 | FR-02 | P0 | M | Chat AI | CHAT-01 |

**Story:** Là khách hàng, tôi muốn tìm giao dịch bằng số tiền và thời gian, để nhanh chóng nhận ra khoản tiền vừa phát sinh.

**Tiêu chí chấp nhận:**

1. Given trong tuần có 3 giao dịch 500.000 ₫, When tôi hỏi “giao dịch 500k”, Then trợ lý liệt kê tối đa 3 giao dịch và hỏi tôi chọn giao dịch nào. `[TL]`
2. Given tôi không nêu khoảng thời gian, When trợ lý tìm giao dịch, Then chỉ tìm trong 6 tháng gần nhất. `[TL]`

#### US-C-FR02-02 — Xem chi tiết một giao dịch

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E1 | FR-02 | P0 | S | Chat AI | FR02-01 |

**Thương lượng được:** Bố cục thẻ chi tiết giao dịch.

**Story:** Là khách hàng, tôi muốn xem đầy đủ thông tin một giao dịch, để hiểu vì sao tiền được trừ.

**Tiêu chí chấp nhận:**

1. Given tôi chọn một giao dịch, When trợ lý giải thích, Then tôi thấy số tiền, thời gian, đơn vị nhận thanh toán, danh mục và số dư sau giao dịch. `[TL]`
2. Given giao dịch thiếu thông tin đơn vị nhận thanh toán, When hiển thị, Then ghi “Chưa xác định” và trợ lý không suy đoán. `[TL]`

#### US-C-FR02-03 — Biết khi giao dịch nằm ngoài phạm vi tra cứu

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E1 | FR-02 | P1 | S | Chat AI | FR02-01 |

**Story:** Là khách hàng, tôi muốn được báo khi giao dịch quá cũ, để biết cách tìm hỗ trợ khác.

**Tiêu chí chấp nhận:**

1. Given giao dịch tôi hỏi nằm ngoài 6 tháng gần nhất, When trợ lý trả lời, Then trợ lý không bịa thông tin và gợi ý tôi liên hệ hotline. `[TL]`

#### US-C-FR02-04 — Báo ngay khi không nhận ra giao dịch

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E1 | FR-02 | P0 | S | Chat AI | FR02-02, FR09-01 |

**Story:** Là khách hàng, tôi muốn bấm “Tôi không nhận ra giao dịch này” ngay khi xem chi tiết, để báo ngân hàng mà không phải tìm chức năng khác.

**Tiêu chí chấp nhận:**

1. Given tôi đang xem chi tiết một giao dịch, When màn hình hiển thị, Then có nút “Tôi không nhận ra giao dịch này”. `[TL]`
2. Given tôi bấm nút đó, When màn hình chuyển, Then tôi vào luồng báo cáo nghi ngờ gian lận (US-C-FR09-01) với giao dịch đã được chọn sẵn. `[TL]` `[MR]`

---

## 5. Epic E2 — Hiểu chi tiêu và dòng tiền

**Mục tiêu:** Khách thấy tiền của mình đi đâu và dự đoán tháng tới.

**Các feature:** DASH Dashboard tổng quan; FR-07 Phân tích chi tiêu; FR-06 Dự đoán dòng tiền

### 5.1 DASH — Dashboard tổng quan

*Bức tranh tài chính trong một màn hình.*

#### US-C-DASH-01 — Xem bức tranh tài chính tổng quan

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E2 | DASH | P0 | M | Dashboard | AUTH-01 |

**Thương lượng được:** Bố cục, thứ tự và kiểu các thẻ trên Dashboard.

**Story:** Là khách hàng, tôi muốn mở một màn hình thấy ngay số dư, chi tiêu tháng này và cảnh báo quan trọng, để nắm tình hình trong vài giây.

**Tiêu chí chấp nhận:**

1. Given tôi đã đăng nhập, When tôi mở Dashboard, Then tôi thấy số dư các tài khoản, tổng chi tiêu tháng này, biểu đồ chi tiêu theo danh mục và các cảnh báo chưa xử lý. `[MR]`
2. Given có cảnh báo mức Cao chưa xử lý, When tôi mở Dashboard, Then cảnh báo đó nằm nổi bật ở đầu màn hình. `[MR]`
3. Given tôi mở Dashboard, When trang tải, Then toàn bộ nội dung hiển thị trong dưới 2 giây. `[TL]`

### 5.2 FR-07 — Phân tích chi tiêu

*Chi tiêu theo danh mục, so sánh tháng trước.*

#### US-C-FR07-01 — Xem chi tiêu theo danh mục trong tháng

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E2 | FR-07 | P0 | S | Dashboard, Chat AI | — |

**Story:** Là khách hàng, tôi muốn xem tiền của mình tiêu vào những danh mục nào, để biết khoản nào chiếm nhiều nhất.

**Tiêu chí chấp nhận:**

1. Given tôi có giao dịch chi tiêu trong tháng, When tôi xem chi tiêu theo danh mục, Then tổng các danh mục bằng tổng chi tiêu của tháng. `[TL]`
2. Given tháng này tôi chưa có giao dịch chi tiêu, When tôi xem, Then thấy trạng thái rỗng thay vì biểu đồ trống. `[MR]`

#### US-C-FR07-02 — Xem ba danh mục chi nhiều nhất

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E2 | FR-07 | P0 | S | Dashboard | FR07-01 |

**Story:** Là khách hàng, tôi muốn thấy ba danh mục chi nhiều nhất, để tập trung vào những khoản chi lớn.

**Tiêu chí chấp nhận:**

1. Given tôi xem phân tích chi tiêu, When màn hình hiển thị, Then đúng 3 danh mục có chi tiêu cao nhất trong tháng được làm nổi bật. `[TL]`
2. Given tháng này chỉ có ít hơn 3 danh mục phát sinh chi tiêu, When màn hình hiển thị, Then chỉ làm nổi bật các danh mục đó. `[MR]`

#### US-C-FR07-03 — So sánh chi tiêu với tháng trước

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E2 | FR-07 | P0 | S | Dashboard | FR07-01 |

**Story:** Là khách hàng, tôi muốn thấy chi tiêu từng danh mục tăng hay giảm bao nhiêu so với tháng trước, để nhận ra thói quen đang thay đổi.

**Tiêu chí chấp nhận:**

1. Given tôi có dữ liệu tháng trước, When tôi xem phân tích, Then mỗi danh mục hiển thị phần trăm tăng hoặc giảm so với tháng trước. `[TL]`
2. Given tôi không có dữ liệu tháng trước, When tôi xem phân tích, Then hệ thống không hiển thị phần trăm tăng hoặc giảm. `[TL]`

#### US-C-FR07-04 — Đọc phần tóm tắt chi tiêu bằng lời

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E2 | FR-07 | P1 | S | Dashboard, Chat AI | FR07-03 |

**Thương lượng được:** Độ dài và giọng văn của đoạn tóm tắt.

**Story:** Là khách hàng, tôi muốn có một đoạn tóm tắt ngắn bằng tiếng Việt, để nắm điểm đáng chú ý mà không phải tự đọc biểu đồ.

**Tiêu chí chấp nhận:**

1. Given có phân tích chi tiêu, When tôi xem phần tóm tắt, Then mọi con số trong đoạn tóm tắt khớp với biểu đồ. `[TL]`
2. Given tôi không có dữ liệu tháng trước, When tôi xem phần tóm tắt, Then đoạn tóm tắt không nêu xu hướng tăng hoặc giảm. `[TL]`

#### US-C-FR07-05 — Xem các giao dịch tạo nên một danh mục

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E2 | FR-07 | P1 | S | Dashboard | FR07-01 |

**Story:** Là khách hàng, tôi muốn bấm vào một danh mục để xem các giao dịch bên trong, để biết khoản nào làm chi tiêu tăng.

**Tiêu chí chấp nhận:**

1. Given tôi đang xem biểu đồ chi tiêu, When tôi chọn một danh mục, Then tôi thấy danh sách giao dịch thuộc danh mục đó trong tháng. `[MR]`
2. Given danh sách giao dịch hiển thị, When tôi cộng số tiền các giao dịch, Then tổng bằng số của danh mục trên biểu đồ. `[MR]`

#### US-C-FR07-06 — Chọn tháng cần xem

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E2 | FR-07 | P1 | S | Dashboard | FR07-01 |

**Story:** Là khách hàng, tôi muốn đổi sang tháng khác, để xem lại chi tiêu quá khứ.

**Tiêu chí chấp nhận:**

1. Given tôi chọn một tháng khác, When màn hình cập nhật, Then toàn bộ số liệu và biểu đồ chuyển sang tháng đó. `[MR]`
2. Given tháng tôi chọn không có dữ liệu, When màn hình cập nhật, Then tôi thấy trạng thái rỗng. `[MR]`

### 5.3 FR-06 — Dự đoán dòng tiền

*Dự đoán chi tiêu và số dư tháng tới.*

#### US-C-FR06-01 — Xem dự đoán dòng tiền tháng tới

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E2 | FR-06 | P0 | L | Cashflow Forecast | — |

**Thương lượng được:** Kiểu biểu đồ dự đoán.

**Story:** Là khách hàng, tôi muốn xem dự đoán chi tiêu và số dư tháng tới, để chuẩn bị trước.

**Tiêu chí chấp nhận:**

1. Given tôi có ít nhất 3 tháng dữ liệu, When tôi mở Cashflow Forecast, Then tôi thấy dự đoán theo từng danh mục chi tiêu. `[TL]`
2. Given biểu đồ dự đoán hiển thị, When tôi xem, Then luôn có khoảng tin cậy đi kèm đường dự đoán. `[TL]`
3. Given phần giải thích bằng lời, When tôi đối chiếu với biểu đồ, Then các con số khớp nhau. `[TL]`

#### US-C-FR06-02 — Biết khi chưa đủ dữ liệu để dự đoán

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E2 | FR-06 | P0 | S | Cashflow Forecast | — |

**Story:** Là khách hàng mới, tôi muốn được báo khi dữ liệu chưa đủ, để không tin một dự đoán thiếu cơ sở.

**Tiêu chí chấp nhận:**

1. Given tôi chỉ có 2 tháng dữ liệu, When tôi mở Cashflow Forecast, Then hệ thống hiển thị “chưa đủ dữ liệu” và không vẽ đường dự đoán. `[TL]`

#### US-C-FR06-03 — Được lưu ý khi số dư dự kiến xuống thấp

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E2 | FR-06 | P1 | S | Cashflow Forecast | FR06-01 |

**Story:** Là khách hàng, tôi muốn được lưu ý khi dự đoán cho thấy số dư sắp xuống thấp, để kịp điều chỉnh chi tiêu.

**Tiêu chí chấp nhận:**

1. Given dự đoán cho thấy số dư có thể xuống dưới ngưỡng an toàn trước cuối tháng, When tôi xem kết quả, Then có lưu ý kèm gợi ý hành động. `[TL]`
2. Given dự đoán không cho thấy số dư xuống dưới ngưỡng an toàn, When tôi xem kết quả, Then không có lưu ý nào. `[MR]`

---

## 6. Epic E3 — Lập kế hoạch tiết kiệm và vay

**Mục tiêu:** Khách thử các phương án tiết kiệm và vay trước khi quyết định.

**Các feature:** FR-03 Tư vấn tiết kiệm; FR-04 Tư vấn vay

### 6.1 FR-03 — Tư vấn tiết kiệm

*Số tiền nên tiết kiệm và lộ trình đạt mục tiêu.*

#### US-C-FR03-01 — Nhận tư vấn số tiền nên tiết kiệm mỗi tháng

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E3 | FR-03 | P0 | M | Saving Goal, Chat AI | CHAT-01 |

**Story:** Là khách hàng, tôi muốn biết nên tiết kiệm bao nhiêu mỗi tháng, để đặt mục tiêu phù hợp khả năng.

**Tiêu chí chấp nhận:**

1. Given thu nhập trung bình 20 triệu, chi thiết yếu 12 triệu và hệ số an toàn 65%, When tôi hỏi tư vấn tiết kiệm, Then đề xuất không vượt quá 5,2 triệu/tháng. `[TL]`
2. Given dữ liệu của tôi chưa đủ 3 tháng, When tôi hỏi tư vấn, Then hệ thống báo chưa đủ dữ liệu và cho tôi tự nhập thu nhập; thu nhập này được ghi nhãn “do khách hàng khai báo”. `[TL]`
3. Given thu nhập 3 tháng gần nhất là 10, 10 và 40 triệu, When hệ thống tính, Then thu nhập dùng để tính là trung vị 10 triệu, không phải trung bình 20 triệu. `[TL]`

#### US-C-FR03-02 — Đặt mục tiêu tiết kiệm

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E3 | FR-03 | P0 | S | Saving Goal | AUTH-01 |

**Story:** Là khách hàng, tôi muốn nhập số tiền mục tiêu và thời hạn, để nhận lộ trình tiết kiệm theo tháng.

**Tiêu chí chấp nhận:**

1. Given tôi nhập số tiền mục tiêu và thời hạn, When tôi xác nhận, Then tôi thấy số tiền cần tiết kiệm mỗi tháng và phần trăm khả thi. `[TL]`
2. Given tôi nhập số tiền hoặc thời hạn bằng 0, số âm hoặc không phải số, When tôi xác nhận, Then tôi thấy thông báo lỗi tại ô nhập và không có kết quả nào được tính. `[MR]`

#### US-C-FR03-03 — Điều chỉnh mục tiêu bằng thanh trượt

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E3 | FR-03 | P0 | M | Saving Goal | FR03-02 |

**Thương lượng được:** Khoảng giá trị nhỏ nhất và lớn nhất của thanh trượt.

**Story:** Là khách hàng, tôi muốn kéo thanh trượt số tiền và thời hạn để xem kết quả đổi ngay, để thử nhiều phương án mà không phải nhập lại.

**Tiêu chí chấp nhận:**

1. Given tôi đang ở màn hình Saving Goal, When tôi kéo thanh trượt số tiền hoặc thời hạn, Then số tiền cần tiết kiệm mỗi tháng và phần trăm khả thi cập nhật trong dưới 0,5 giây, không tải lại trang. `[MR]`
2. Given cùng một cặp giá trị số tiền và thời hạn, When so sánh kết quả từ thanh trượt với kết quả ở US-C-FR03-02, Then hai kết quả giống nhau. `[MR]`

#### US-C-FR03-04 — Được cảnh báo khi mục tiêu không khả thi

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E3 | FR-03 | P0 | S | Saving Goal | FR03-02 |

**Story:** Là khách hàng, tôi muốn được cảnh báo khi mục tiêu vượt khả năng tiết kiệm và có phương án thay thế, để điều chỉnh kế hoạch sớm.

**Tiêu chí chấp nhận:**

1. Given mục tiêu của tôi cần 10 triệu/tháng và vượt khả năng tiết kiệm, When tôi xem kết quả, Then hệ thống cảnh báo không khả thi và đưa phương án điều chỉnh. `[TL]`
2. Given hệ thống đưa phương án, When tôi xem, Then có ít nhất một trong hai phương án: kéo dài thời hạn hoặc giảm số tiền mục tiêu, mỗi phương án nêu số tiền cần tiết kiệm mỗi tháng mới. `[TL]` `[MR]`

#### US-C-FR03-05 — Theo dõi tiến độ mục tiêu

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E3 | FR-03 | P2 | S | Saving Goal | FR03-02 |

**Story:** Là khách hàng, tôi muốn thấy mình đã tiết kiệm được bao nhiêu so với mục tiêu, để giữ động lực.

**Tiêu chí chấp nhận:**

1. Given tôi đã đặt mục tiêu, When tôi mở Saving Goal, Then tôi thấy phần trăm tiến độ và số tiền còn thiếu. `[MR]`
2. Given tôi chưa tiết kiệm được khoản nào, When tôi mở Saving Goal, Then tiến độ hiển thị 0% và số tiền còn thiếu bằng số tiền mục tiêu. `[MR]`

### 6.2 FR-04 — Tư vấn vay

*Ước tính khoản vay, DTI và lý do khi không đủ điều kiện.*

#### US-C-FR04-01 — Nhập nhu cầu vay

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E3 | FR-04 | P0 | S | Loan Advisory, Chat AI | AUTH-01 |

**Story:** Là khách hàng, tôi muốn nhập mục đích, số tiền và thời hạn vay, để nhận ước tính khoản vay phù hợp.

**Tiêu chí chấp nhận:**

1. Given tôi nhập mục đích vay, số tiền mong muốn và thời hạn, When tôi xác nhận, Then tôi nhận kết quả ước tính (xem US-C-FR04-02). `[TL]`
2. Given hệ thống thiếu dữ liệu thu nhập của tôi, When tôi yêu cầu tư vấn, Then hệ thống yêu cầu tôi bổ sung thu nhập và không tự ước tính ngầm. `[TL]`
3. Given tôi nhập số tiền hoặc thời hạn bằng 0, số âm hoặc không phải số, When tôi xác nhận, Then tôi thấy thông báo lỗi tại ô nhập và không có kết quả nào được tính. `[MR]`

#### US-C-FR04-02 — Xem ước tính khoản vay

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E3 | FR-04 | P0 | M | Loan Advisory | FR04-01 |

**Thương lượng được:** Cách trình bày kết quả (bảng, thẻ).

**Story:** Là khách hàng, tôi muốn xem số tiền đề xuất, lãi suất tham khảo, khoản trả hằng tháng và tỷ lệ nợ trên thu nhập (DTI), để đánh giá mình có đủ khả năng vay.

**Tiêu chí chấp nhận:**

1. Given tôi đã nhập nhu cầu vay, When tôi xem kết quả, Then thấy đủ số tiền đề xuất, lãi suất tham khảo, khoản trả hằng tháng và DTI. `[TL]`
2. Given DTI hiển thị trong câu trả lời, When tôi đối chiếu với kết quả tính toán của hệ thống, Then hai số khớp nhau. `[TL]`
3. Given DTI của tôi không vượt 50%, When hệ thống đề xuất, Then số tiền đề xuất tối đa là số tiền khiến DTI không vượt 50%. `[TL]`

#### US-C-FR04-03 — Thử các phương án vay bằng thanh trượt

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E3 | FR-04 | P0 | M | Loan Advisory | FR04-02 |

**Thương lượng được:** Khoảng giá trị của thanh trượt và kiểu đồng hồ DTI.

**Story:** Là khách hàng, tôi muốn kéo thanh trượt số tiền và kỳ hạn để thấy khoản trả hằng tháng và DTI đổi ngay, để chọn phương án vừa sức.

**Tiêu chí chấp nhận:**

1. Given tôi ở màn hình Loan Advisory, When tôi kéo thanh trượt số tiền hoặc kỳ hạn, Then khoản trả hằng tháng và DTI cập nhật trong dưới 0,5 giây, không tải lại trang. `[MR]`
2. Given DTI thay đổi khi tôi kéo, When đồng hồ DTI hiển thị, Then đồng hồ ở mức “an toàn” khi DTI từ 50% trở xuống và ở mức “vượt ngưỡng” khi DTI trên 50%. `[MR]`

#### US-C-FR04-04 — Biết lý do khi không đủ điều kiện và cách cải thiện

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E3 | FR-04 | P0 | S | Loan Advisory, Chat AI | FR04-02 |

**Story:** Là khách hàng có DTI cao, tôi muốn biết vì sao không được đề xuất vay và cách cải thiện, để điều chỉnh nhu cầu.

**Tiêu chí chấp nhận:**

1. Given DTI tính được 55% (vượt ngưỡng 50%), When tôi xem kết quả, Then hệ thống từ chối đề xuất, nêu lý do và gợi ý cải thiện. `[TL]`
2. Given hệ thống gợi ý cải thiện, When tôi xem, Then gồm các hướng giảm số tiền vay, kéo dài thời hạn hoặc tất toán bớt nợ. `[TL]`
3. Given DTI trên 50%, When tôi xem màn hình, Then không có thông điệp hoặc nút nào ngụ ý khoản vay đã được duyệt. `[TL]` `[MR]`

#### US-C-FR04-05 — Thấy rõ đây chỉ là ước tính tham khảo

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E3 | FR-04 | P0 | S | Loan Advisory, Chat AI | FR04-02 |

**Story:** Là khách hàng, tôi muốn biết kết quả chỉ mang tính tham khảo, để không nhầm với quyết định phê duyệt vay.

**Tiêu chí chấp nhận:**

1. Given bất kỳ kết quả hoặc câu trả lời nào về vay, When hiển thị, Then có dòng: “Đây là ước tính tham khảo, quyết định cuối cùng do bộ phận thẩm định.” `[TL]`
2. Given bộ câu hỏi kiểm thử về vay, When chạy toàn bộ, Then 100% câu trả lời có dòng trên. `[TL]`

---

## 7. Epic E4 — Cảnh báo và bảo vệ tài khoản

**Mục tiêu:** Khách được cảnh báo kịp thời, báo cáo gian lận dễ dàng và không bỏ lỡ thông báo.

**Các feature:** FR-05a Cảnh báo bất thường; FR-05b Cảnh báo ngân sách; FR-09 Báo cáo nghi ngờ gian lận; FR-17 Trung tâm thông báo

### 7.1 FR-05a — Cảnh báo bất thường

*Phát hiện và cảnh báo giao dịch bất thường.*

#### US-C-FR05A-01 — Nhận cảnh báo giao dịch bất thường và hiểu lý do

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E4 | FR-05a | P0 | L | Alerts | — |

**Thương lượng được:** Câu chữ và bố cục phần giải thích lý do.

**Story:** Là khách hàng, tôi muốn được cảnh báo khi có giao dịch bất thường kèm lý do dễ hiểu, để kịp kiểm tra tài khoản.

**Tiêu chí chấp nhận:**

1. Given tôi có 45 ngày dữ liệu và một giao dịch lớn gấp 4σ lúc 2 giờ sáng, When giao dịch phát sinh, Then tôi nhận cảnh báo mức Trung bình trở lên trong vòng 60 giây. `[TL]`
2. Given tôi nhận cảnh báo, When tôi mở cảnh báo, Then có phần giải thích lý do bằng ngôn ngữ dễ hiểu. `[TL]`
3. Given một cảnh báo bất kỳ, When tôi xem các hành động, Then hệ thống không tự khoá thẻ hay chặn giao dịch thay tôi. `[TL]`

#### US-C-FR05A-02 — Không bị cảnh báo sai khi lịch sử còn ngắn

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E4 | FR-05a | P1 | M | Alerts | FR05A-01 |

**Story:** Là khách hàng mới, tôi muốn hệ thống tránh cảnh báo khi dữ liệu còn ít, để không bị làm phiền bởi cảnh báo sai.

**Tiêu chí chấp nhận:**

1. Given tôi chỉ có 10 ngày dữ liệu, When có giao dịch lớn, Then hệ thống không phát cảnh báo dựa trên độ lệch chuẩn. `[TL]`
2. Given tôi có khoản chi lớn định kỳ (cùng nơi nhận, số tiền chênh không quá ±10%, chu kỳ đều), When khoản chi lặp lại, Then hệ thống không coi là bất thường sau thời gian học tối thiểu 30 ngày. `[TL]`

#### US-C-FR05A-03 — Xem danh sách cảnh báo theo thời gian

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E4 | FR-05a | P0 | M | Alerts | — |

**Thương lượng được:** Bố cục timeline và biểu tượng mức độ.

**Story:** Là khách hàng, tôi muốn xem mọi cảnh báo theo trình tự thời gian kèm mức độ và trạng thái, để biết cái nào cần xử lý trước.

**Tiêu chí chấp nhận:**

1. Given tôi có nhiều cảnh báo, When tôi mở Alerts, Then các cảnh báo xếp từ mới đến cũ, mỗi cảnh báo có mức độ và trạng thái (chưa phản hồi, đã xác nhận, đã báo cáo). `[MR]`
2. Given tôi chưa có cảnh báo nào, When tôi mở Alerts, Then tôi thấy trạng thái rỗng giải thích hệ thống đang theo dõi giúp tôi. `[MR]`
3. Given một cảnh báo bất kỳ, When tôi xem, Then mức độ là một trong ba mức Thấp, Trung bình, Cao, phân biệt bằng cả nhãn chữ và màu. `[MR]`
4. Given cảnh báo mức Thấp, When cảnh báo phát sinh, Then cảnh báo chỉ hiển thị trong ứng dụng và không gửi thông báo đẩy. `[TL]`

#### US-C-FR05A-04 — Xác nhận “Là tôi”

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E4 | FR-05a | P0 | S | Alerts, Notification Center | FR05A-01 |

**Story:** Là khách hàng, tôi muốn xác nhận giao dịch là của mình, để hệ thống biết đó không phải gian lận.

**Tiêu chí chấp nhận:**

1. Given tôi mở một cảnh báo, When tôi chọn “Là tôi”, Then phản hồi được ghi nhận và cảnh báo chuyển sang trạng thái “Đã xác nhận”. `[TL]`
2. Given cảnh báo đã ở trạng thái “Đã xác nhận”, When tôi xem lại, Then nút “Là tôi” không còn hiển thị. `[MR]`
3. Given tôi xác nhận nhiều lần cùng một mẫu giao dịch định kỳ, When mẫu đó xuất hiện lại, Then mức rủi ro của mẫu được giảm. `[TL]`

#### US-C-FR05A-05 — Báo “Không phải tôi”

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E4 | FR-05a | P0 | S | Alerts, Notification Center | FR05A-01, FR09-01 |

**Story:** Là khách hàng, tôi muốn báo giao dịch không phải của mình ngay từ cảnh báo, để ngân hàng kiểm tra.

**Tiêu chí chấp nhận:**

1. Given tôi mở một cảnh báo, When tôi chọn “Không phải tôi”, Then tôi vào luồng báo cáo nghi ngờ gian lận (US-C-FR09-01) với giao dịch đã được chọn sẵn. `[TL]`
2. Given tôi đã gửi báo cáo xong, When tôi quay lại Alerts, Then cảnh báo ở trạng thái “Đã báo cáo”. `[MR]`

### 7.2 FR-05b — Cảnh báo ngân sách

*Nhắc ngân sách, số dư thấp, hạn thanh toán.*

#### US-C-FR05B-01 — Được nhắc khi chi tiêu đạt 80% ngân sách

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E4 | FR-05b | P0 | S | Alerts, Notification Center | SET-01 |

**Story:** Là khách hàng, tôi muốn được nhắc khi chi tiêu gần chạm hạn mức, để điều chỉnh kịp.

**Tiêu chí chấp nhận:**

1. Given ngân sách “Ăn uống” 3 triệu, When chi tiêu đạt 2,4 triệu, Then tôi nhận đúng 1 cảnh báo ở mốc 80%. `[TL]`
2. Given tôi đã nhận cảnh báo mốc 80% trong kỳ, When chi tiêu tăng thêm nhưng chưa tới 100%, Then tôi không nhận thêm cảnh báo trùng mốc. `[TL]`

#### US-C-FR05B-02 — Được báo khi chi tiêu chạm 100% ngân sách

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E4 | FR-05b | P0 | S | Alerts, Notification Center | SET-01 |

**Story:** Là khách hàng, tôi muốn biết khi đã dùng hết hạn mức một danh mục, để dừng hoặc điều chỉnh chi tiêu.

**Tiêu chí chấp nhận:**

1. Given chi tiêu một danh mục đạt 100% hạn mức tháng, When mốc này xảy ra, Then tôi nhận đúng 1 cảnh báo trong kỳ. `[TL]`
2. Given tôi đã nhận cảnh báo mốc 100%, When tôi tiếp tục chi tiêu trong danh mục đó, Then tôi không nhận thêm cảnh báo mốc 100% trong kỳ. `[TL]`

#### US-C-FR05B-03 — Được báo khi số dư thấp

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E4 | FR-05b | P1 | S | Alerts, Notification Center | SET-02 |

**Story:** Là khách hàng, tôi muốn được báo khi số dư xuống thấp, để chủ động cân đối tiền.

**Tiêu chí chấp nhận:**

1. Given số dư khả dụng xuống dưới ngưỡng tôi đã đặt, When điều này xảy ra, Then tôi nhận cảnh báo số dư thấp. `[TL]`
2. Given số dư vẫn dưới ngưỡng sau khi đã cảnh báo, When có giao dịch tiếp theo trong cùng kỳ, Then tôi không nhận thêm cảnh báo số dư thấp. `[TL]`

#### US-C-FR05B-04 — Được nhắc thanh toán khi sắp đến hạn mà số dư không đủ

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E4 | FR-05b | P1 | S | Alerts, Notification Center | — |

**Story:** Là khách hàng có khoản vay hoặc thẻ tín dụng, tôi muốn được nhắc trước hạn khi tiền không đủ, để kịp chuẩn bị.

**Tiêu chí chấp nhận:**

1. Given khoản thẻ đến hạn sau 2 ngày và số dư không đủ, When đến thời điểm nhắc, Then tôi nhận nhắc thanh toán. `[TL]`
2. Given khoản thẻ đến hạn sau 5 ngày, When hệ thống kiểm tra, Then tôi chưa nhận nhắc thanh toán (nhắc chỉ gửi khi đến hạn trong 3 ngày tới). `[MR]`
3. Given khoản thẻ đến hạn sau 2 ngày nhưng số dư đủ, When hệ thống kiểm tra, Then tôi không nhận nhắc thanh toán. `[MR]`

#### US-C-FR05B-05 — Được mời thiết lập ngân sách khi chưa có

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E4 | FR-05b | P1 | S | Notification Center, Budget & Alert Settings | SET-01 |

**Story:** Là khách hàng chưa đặt ngân sách, tôi muốn được mời thiết lập, để bắt đầu quản lý chi tiêu.

**Tiêu chí chấp nhận:**

1. Given tôi chưa có ngân sách, When hệ thống phân tích chi tiêu, Then tôi nhận một lời mời thiết lập ngân sách (chỉ một lần) và không nhận cảnh báo vượt ngân sách. `[TL]`
2. Given tôi bấm vào lời mời, When màn hình chuyển, Then tôi vào màn hình đặt ngân sách (US-C-SET-01). `[MR]`

### 7.3 FR-09 — Báo cáo nghi ngờ gian lận

*Gửi báo cáo và nhận mã case.*

#### US-C-FR09-01 — Báo cáo giao dịch nghi ngờ gian lận

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E4 | FR-09 | P0 | M | Alerts, Chat AI | — |

**Thương lượng được:** Các bước và câu chữ của form báo cáo.

**Story:** Là khách hàng, tôi muốn gửi báo cáo khi nghi ngờ gian lận, để ngân hàng tiếp nhận và kiểm tra.

**Tiêu chí chấp nhận:**

1. Given tôi chọn “Không phải tôi” hoặc “Tôi không nhận ra giao dịch này”, When tôi gửi báo cáo, Then hệ thống xác nhận đã ghi nhận và cho tôi mã case. `[TL]`
2. Given báo cáo đã gửi, When tôi xem hướng dẫn tiếp theo, Then có hướng dẫn liên hệ hotline hoặc dùng chức năng bảo vệ tài khoản sẵn có, và trợ lý không kết luận có hay không có gian lận. `[TL]`
3. Given tôi vừa gửi báo cáo, When nhân viên vận hành mở Alert Management, Then case của tôi nằm ở đầu danh sách (phía Admin). `[TL]`

#### US-C-FR09-02 — Không bị tạo case trùng khi báo lại

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E4 | FR-09 | P1 | S | Alerts, Chat AI | FR09-01 |

**Story:** Là khách hàng, tôi muốn báo lại cùng một giao dịch mà không sinh thêm yêu cầu, để không bị rối.

**Tiêu chí chấp nhận:**

1. Given tôi đã báo cáo một giao dịch, When tôi báo cáo lại cùng giao dịch đó, Then hệ thống gộp vào case hiện có, không tạo case mới và hiển thị lại mã case cũ. `[TL]` `[MR]`

### 7.4 FR-17 — Trung tâm thông báo

*Gom mọi thông báo của khách vào một nơi.*

#### US-C-FR17-01 — Xem tất cả thông báo của mình

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E4 | FR-17 | P1 | M | Notification Center | AUTH-01 |

**Thương lượng được:** Cách nhóm và sắp xếp thông báo.

**Story:** Là khách hàng, tôi muốn xem mọi thông báo ở một nơi, để không bỏ lỡ cảnh báo hay cập nhật hỗ trợ.

**Tiêu chí chấp nhận:**

1. Given tôi mở Notification Center, When màn hình hiển thị, Then tôi thấy danh sách thông báo với loại, mức độ, thời gian và trạng thái đã đọc/chưa đọc. `[TL]`
2. Given có khách hàng khác có thông báo, When tôi mở Notification Center, Then tôi không thấy thông báo của họ. `[TL]`
3. Given tôi chưa có thông báo nào, When tôi mở Notification Center, Then tôi thấy trạng thái rỗng. `[MR]`

#### US-C-FR17-02 — Biết số thông báo chưa đọc và đánh dấu đã đọc

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E4 | FR-17 | P1 | S | Notification Center | FR17-01 |

**Story:** Là khách hàng, tôi muốn thấy số thông báo chưa đọc và đánh dấu đã đọc, để quản lý thông báo gọn gàng.

**Tiêu chí chấp nhận:**

1. Given tôi có thông báo chưa đọc, When tôi nhìn biểu tượng chuông, Then thấy đúng số lượng chưa đọc. `[TL]`
2. Given tôi đánh dấu một thông báo đã đọc, When thao tác xong, Then trạng thái đổi sang đã đọc và số chưa đọc giảm 1. `[TL]`

#### US-C-FR17-03 — Mở chi tiết từ thông báo

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E4 | FR-17 | P1 | S | Notification Center | FR17-01 |

**Story:** Là khách hàng, tôi muốn bấm vào thông báo để đến thẳng màn hình liên quan, để xử lý nhanh.

**Tiêu chí chấp nhận:**

1. Given tôi bấm vào một thông báo, When màn hình chuyển, Then tôi đến đúng màn hình chi tiết tương ứng (cảnh báo, ngân sách hoặc yêu cầu hỗ trợ). `[TL]`

#### US-C-FR17-04 — Phản hồi cảnh báo ngay trong thông báo

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E4 | FR-17 | P1 | S | Notification Center | FR05A-04, FR05A-05 |

**Story:** Là khách hàng, tôi muốn trả lời “Là tôi” hoặc “Không phải tôi” ngay trên thông báo, để xử lý cảnh báo trong một chạm.

**Tiêu chí chấp nhận:**

1. Given thông báo là cảnh báo bất thường, When tôi chọn “Là tôi” hoặc “Không phải tôi”, Then kết quả giống như ở US-C-FR05A-04 và US-C-FR05A-05. `[TL]`
2. Given tôi đã phản hồi trong thông báo, When tôi mở màn hình Alerts, Then trạng thái cảnh báo ở đó đã được cập nhật. `[TL]`

#### US-C-FR17-05 — Không bỏ lỡ thông báo khi ngoại tuyến hoặc đẩy lỗi

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E4 | FR-17 | P1 | M | Notification Center | FR17-01 |

**Story:** Là khách hàng, tôi muốn thông báo luôn có trong ứng dụng, để không bỏ lỡ cảnh báo quan trọng dù không nhận được thông báo đẩy.

**Tiêu chí chấp nhận:**

1. Given có cảnh báo mức Cao khi tôi đang ngoại tuyến, When tôi đăng nhập lại, Then thông báo hiển thị trong Notification Center. `[TL]`
2. Given thông báo đẩy bị lỗi hoặc tôi đã tắt thông báo đẩy, When có thông báo mới, Then thông báo vẫn hiển thị trong ứng dụng. `[TL]`

#### US-C-FR17-06 — Chọn loại thông báo muốn nhận

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E4 | FR-17 | P2 | S | Budget & Alert Settings | FR17-01 |

**Thương lượng được:** Cách nhóm các loại thông báo trong màn hình cài đặt.

**Story:** Là khách hàng, tôi muốn bật hoặc tắt từng loại thông báo, để chỉ nhận những gì cần thiết.

**Tiêu chí chấp nhận:**

1. Given tôi tắt thông báo ngân sách, When có sự kiện ngân sách, Then hệ thống không tạo thông báo ngân sách mới. `[TL]`
2. Given cảnh báo gian lận mức Cao, When tôi vào cài đặt, Then không có công tắc để tắt loại thông báo này. `[TL]`
3. Given tôi bật lại một loại thông báo, When có sự kiện mới thuộc loại đó, Then tôi nhận thông báo từ thời điểm bật lại. `[MR]`

---

## 8. Epic E5 — Hỗ trợ và phản hồi

**Mục tiêu:** Khách được hỗ trợ bởi nhân viên khi cần và có cách phản hồi chất lượng.

**Các feature:** FR-15 Chuyển tiếp sang nhân viên; FR-16 Đánh giá hội thoại

### 8.1 FR-15 — Chuyển tiếp sang nhân viên

*Tạo và theo dõi yêu cầu hỗ trợ.*

#### US-C-FR15-01 — Yêu cầu nhân viên hỗ trợ

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E5 | FR-15 | P1 | M | Chat AI | CHAT-01 |

**Thương lượng được:** Câu chữ xác nhận và cách hiển thị số hotline.

**Story:** Là khách hàng, tôi muốn chuyển sang nhân viên khi trợ lý chưa giải quyết được, để được hỗ trợ tiếp.

**Tiêu chí chấp nhận:**

1. Given tôi nhấn “Chuyển sang nhân viên”, When yêu cầu được tạo, Then có đúng 1 yêu cầu và tôi thấy mã yêu cầu. `[TL]`
2. Given yêu cầu đã tạo, When tôi xem xác nhận, Then có mã yêu cầu, thời gian phản hồi dự kiến và số hotline. `[TL]`
3. Given tôi gửi yêu cầu ngoài giờ làm việc, When hệ thống phản hồi, Then yêu cầu vẫn được ghi nhận và hệ thống không hứa thời gian ngoài giá trị cấu hình. `[TL]`
4. Given dịch vụ AI đang lỗi, When tôi nhấn “Chuyển sang nhân viên”, Then yêu cầu vẫn được tạo bình thường. `[TL]`

#### US-C-FR15-02 — Không bị tạo yêu cầu trùng

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E5 | FR-15 | P1 | S | Chat AI | FR15-01 |

**Story:** Là khách hàng đang có yêu cầu mở, tôi muốn yêu cầu mới được gộp vào, để chỉ theo dõi một yêu cầu.

**Tiêu chí chấp nhận:**

1. Given tôi đã có yêu cầu đang mở, When tôi gửi thêm yêu cầu, Then hệ thống không tạo yêu cầu trùng và hiển thị mã của yêu cầu đang mở. `[TL]` `[MR]`

#### US-C-FR15-03 — Theo dõi trạng thái yêu cầu hỗ trợ

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E5 | FR-15 | P1 | S | Notification Center, Chat AI | FR15-01, FR17-01 |

**Story:** Là khách hàng, tôi muốn xem yêu cầu của mình đang ở bước nào, để biết khi nào được liên hệ.

**Tiêu chí chấp nhận:**

1. Given trạng thái yêu cầu thay đổi, When có cập nhật, Then tôi nhận thông báo trong Notification Center. `[TL]`
2. Given yêu cầu đang ở một trong các trạng thái mới, đang xử lý, đã liên hệ, đã đóng, When tôi xem, Then nhãn trạng thái hiển thị đúng. `[MR]`
3. Given phiên của tôi đã hết hạn sau khi gửi yêu cầu, When tôi đăng nhập lại, Then yêu cầu vẫn còn và tôi xem được trạng thái. `[TL]`

#### US-C-FR15-04 — Được đề xuất chuyển nhân viên khi trợ lý không chắc chắn

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E5 | FR-15 | P1 | S | Chat AI | CHAT-06 |

**Story:** Là khách hàng, tôi muốn trợ lý chủ động đề nghị chuyển sang nhân viên khi nó không chắc, để không nhận câu trả lời sai.

**Tiêu chí chấp nhận:**

1. Given trợ lý không chắc chắn về câu trả lời, When trợ lý trả lời, Then trợ lý đề nghị chuyển sang nhân viên. `[TL]`
2. Given tôi hỏi ngoài phạm vi từ lần thứ 2, When trợ lý trả lời, Then trợ lý đề nghị chuyển sang nhân viên. `[TL]`
3. Given tôi phản ánh nghi ngờ gian lận trong chat, When trợ lý trả lời, Then trợ lý đề nghị chuyển sang nhân viên. `[TL]`

### 8.2 FR-16 — Đánh giá hội thoại

*Đánh giá câu trả lời và mức hài lòng.*

#### US-C-FR16-01 — Đánh giá một câu trả lời của trợ lý

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E5 | FR-16 | P1 | S | Chat AI | CHAT-01 |

**Thương lượng được:** Biểu tượng và vị trí của nút đánh giá.

**Story:** Là khách hàng, tôi muốn đánh dấu câu trả lời hữu ích hay không, để phản hồi chất lượng hỗ trợ.

**Tiêu chí chấp nhận:**

1. Given tôi chọn “Không hữu ích”, When tôi được hỏi lý do, Then tôi chọn một trong các lý do: sai số liệu, không hiểu, khác. `[TL]`
2. Given tôi chọn “Không hữu ích” với lý do “sai số liệu”, When tôi gửi, Then hội thoại xuất hiện trong danh sách “cần review” của Compliance. `[TL]`
3. Given tôi chọn “Hữu ích”, When tôi gửi, Then phản hồi được ghi nhận mà không cần chọn lý do. `[MR]`

#### US-C-FR16-02 — Đánh giá mức hài lòng cuối hội thoại

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E5 | FR-16 | P1 | S | Chat AI | CHAT-01 |

**Story:** Là khách hàng, tôi muốn chấm điểm hài lòng sau hội thoại, để phản ánh trải nghiệm chung.

**Tiêu chí chấp nhận:**

1. Given hội thoại kết thúc, When màn hình hiển thị, Then tôi được hỏi mức hài lòng từ 1 đến 5, không bắt buộc, tối đa một lần mỗi hội thoại. `[TL]`
2. Given tôi bỏ qua câu hỏi, When tôi tiếp tục dùng, Then hệ thống không hỏi lại trong cùng hội thoại. `[TL]`
3. Given tôi đánh giá lại cùng hội thoại, When tôi gửi, Then hệ thống lưu lần mới nhất và giữ lịch sử các lần trước. `[TL]`

#### US-C-FR16-03 — Để lại nhận xét bổ sung

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E5 | FR-16 | P2 | S | Chat AI | FR16-02 |

**Thương lượng được:** Độ dài tối đa của nhận xét.

**Story:** Là khách hàng, tôi muốn viết thêm nhận xét, để giải thích rõ trải nghiệm của mình.

**Tiêu chí chấp nhận:**

1. Given tôi đang đánh giá, When tôi thấy ô nhận xét, Then ô này là tuỳ chọn, có giới hạn độ dài và nhắc tôi không nhập thông tin nhạy cảm. `[TL]`
2. Given tôi nhập đến giới hạn độ dài, When tôi gõ thêm, Then không nhập thêm được và tôi thấy số ký tự còn lại. `[MR]`

---

## 9. Epic E6 — Gợi ý sản phẩm

**Mục tiêu:** Khách nhận gợi ý phù hợp khi đồng ý và không bị làm phiền.

**Các feature:** FR-08 Gợi ý sản phẩm cá nhân hoá

### 9.1 FR-08 — Gợi ý sản phẩm cá nhân hoá

*Gợi ý theo luật, có kiểm soát của khách.*

#### US-C-FR08-01 — Chọn nhận hoặc không nhận gợi ý sản phẩm

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E6 | FR-08 | P2 | S | Login (Onboarding), Budget & Alert Settings | AUTH-01 |

**Story:** Là khách hàng, tôi muốn tự quyết định có nhận gợi ý sản phẩm hay không, để kiểm soát nội dung hiển thị cho mình.

**Tiêu chí chấp nhận:**

1. Given tôi chưa đồng ý nhận gợi ý, When tôi dùng ứng dụng, Then hệ thống không hiển thị gợi ý nào. `[TL]`
2. Given tôi đã từ chối hoặc tắt gợi ý, When tôi dùng ứng dụng, Then hệ thống không hiển thị lại gợi ý. `[TL]`
3. Given tôi đã tắt gợi ý, When tôi bật lại trong cài đặt, Then gợi ý có thể hiển thị trở lại. `[MR]`

#### US-C-FR08-02 — Xem gợi ý sản phẩm phù hợp

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E6 | FR-08 | P2 | M | Dashboard, Chat AI | FR08-01 |

**Thương lượng được:** Vị trí thẻ gợi ý trên Dashboard.

**Story:** Là khách hàng đã đồng ý nhận gợi ý, tôi muốn xem sản phẩm phù hợp kèm lý do, để tự cân nhắc.

**Tiêu chí chấp nhận:**

1. Given tôi đã đồng ý nhận gợi ý và không có nợ quá hạn, When tôi mở Dashboard hoặc Chat AI, Then mỗi gợi ý hiển thị tên sản phẩm, lý do, điều kiện, tuyên bố miễn trừ và nhãn “Gợi ý bởi AI”. `[TL]`
2. Given tôi đã thấy một sản phẩm, When trong 30 ngày kế tiếp, Then sản phẩm đó không được gợi ý lại quá một lần. `[TL]`
3. Given tôi có nợ quá hạn, When tôi mở Dashboard hoặc Chat AI, Then không có gợi ý nào. `[TL]`

#### US-C-FR08-03 — Không bị gợi ý vay khi DTI cao

| Epic | Feature | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|
| E6 | FR-08 | P2 | S | Dashboard, Chat AI | FR08-02 |

**Story:** Là khách hàng có DTI cao, tôi muốn không bị gợi ý vay thêm, để không bị khuyến khích tăng nợ.

**Tiêu chí chấp nhận:**

1. Given DTI của tôi là 60%, When tôi mở Dashboard hoặc Chat AI, Then không có gợi ý vay nào. `[TL]`
2. Given DTI của tôi không vượt 50% và tôi đã hỏi nhu cầu vay, When gợi ý hiển thị, Then gợi ý vay được phép xuất hiện. `[TL]`

---

## 10. Ma trận truy vết

### Feature ↔ Story
| Feature | Chức năng | Story |
|---|---|---|
| AUTH | Xác thực | AUTH-01 đến AUTH-02 (2) |
| SET | Thiết lập cá nhân | SET-01 đến SET-02 (2) |
| UX | Trải nghiệm chung | UX-01 đến UX-04 (4) |
| CHAT | Khung chat chung | CHAT-01 đến CHAT-07 (7) |
| FR-01 | Hỏi số dư | FR01-01 đến FR01-04 (4) |
| FR-02 | Giải thích giao dịch | FR02-01 đến FR02-04 (4) |
| DASH | Dashboard tổng quan | DASH-01 (1) |
| FR-07 | Phân tích chi tiêu | FR07-01 đến FR07-06 (6) |
| FR-06 | Dự đoán dòng tiền | FR06-01 đến FR06-03 (3) |
| FR-03 | Tư vấn tiết kiệm | FR03-01 đến FR03-05 (5) |
| FR-04 | Tư vấn vay | FR04-01 đến FR04-05 (5) |
| FR-05a | Cảnh báo bất thường | FR05A-01 đến FR05A-05 (5) |
| FR-05b | Cảnh báo ngân sách | FR05B-01 đến FR05B-05 (5) |
| FR-09 | Báo cáo nghi ngờ gian lận | FR09-01 đến FR09-02 (2) |
| FR-17 | Trung tâm thông báo | FR17-01 đến FR17-06 (6) |
| FR-15 | Chuyển tiếp sang nhân viên | FR15-01 đến FR15-04 (4) |
| FR-16 | Đánh giá hội thoại | FR16-01 đến FR16-03 (3) |
| FR-08 | Gợi ý sản phẩm cá nhân hoá | FR08-01 đến FR08-03 (3) |

### Màn hình ↔ Story P0 (thứ tự dựng giao diện)
| Màn hình | Story P0 |
|---|---|
| Chat AI | AUTH-02, CHAT-01, CHAT-02, CHAT-03, CHAT-04, CHAT-07, FR01-01, FR01-02, FR01-04, FR02-01, FR02-02, FR02-04, FR07-01, FR03-01, FR04-01, FR04-04, FR04-05, FR09-01 |
| Dashboard | DASH-01, FR07-01, FR07-02, FR07-03 |
| Alerts | FR05A-01, FR05A-03, FR05A-04, FR05A-05, FR05B-01, FR05B-02, FR09-01 |
| Cashflow Forecast | FR06-01, FR06-02 |
| Saving Goal | FR03-01, FR03-02, FR03-03, FR03-04 |
| Loan Advisory | FR04-01, FR04-02, FR04-03, FR04-04, FR04-05 |
| Login | AUTH-01, AUTH-02 |
| Tất cả | UX-01, UX-02, UX-03 |

---

## 11. Kết quả rà soát INVEST

- Tổng số story: **71**; cỡ S: **49**, M: **19**, L: **3**.
- Story cỡ L cần tách nhiệm vụ kỹ thuật khi lập kế hoạch: **CHAT-01, FR06-01, FR05A-01**. Đây là điểm chưa đạt hoàn toàn tiêu chí Small; giữ nguyên để không đổi mã story đang dùng ở `admin.md` và tài liệu yêu cầu.
- Story không có phụ thuộc: **12**; có phụ thuộc: **59** (không có vòng phụ thuộc).
- Số AC: **169**; mọi story có ít nhất 1 AC, mọi AC có nhãn nguồn.

### Phụ thuộc đáng chú ý
| Story | Phụ thuộc | Lý do |
|---|---|---|
| FR02-04 | FR02-02, FR09-01 | Cần giao dịch đã chọn và luồng báo cáo |
| FR05A-05 | FR05A-01, FR09-01 | Cần cảnh báo và luồng báo cáo |
| FR17-04 | FR05A-04, FR05A-05 | Dùng lại hành động phản hồi cảnh báo |
| FR15-03 | FR15-01, FR17-01 | Cần yêu cầu hỗ trợ và nơi hiển thị thông báo |
| FR05B-01, 02 | SET-01 | Cần ngân sách do khách đặt |
| FR05B-03 | SET-02 | Cần ngưỡng số dư do khách đặt |

---

## 12. Giả định cần xác nhận và việc còn mở

### Ngưỡng đo `[MR]` mới, cần đưa vào NFR của tài liệu yêu cầu
| Giá trị | Story | Ghi chú |
|---|---|---|
| Màn hình rộng 360 px | UX-01 | Chiều rộng điện thoại để kiểm thử |
| Vùng chạm tối thiểu 44×44 px | UX-01 | Chuẩn thiết kế phổ biến |
| Cỡ chữ tối thiểu 14 px | UX-01 |  |
| Tương phản chữ/nền tối thiểu 4,5:1 | UX-04 | Mức AA của WCAG |
| Chữ đầu tiên của chat dưới 1,5 giây (P95) | CHAT-01 | Giả định, hiệu chỉnh sau khi đo |
| Thanh trượt cập nhật dưới 0,5 giây | FR03-03, FR04-03 | Giả định |
| 3 đến 5 câu hỏi gợi ý | CHAT-05 | Giả định |
| Nêu ít nhất 3 việc trợ lý làm được | CHAT-06 | Giả định |

### Việc còn mở
1. “Điểm sức khoẻ tài chính” (nhắc ở kịch bản demo) chưa có story vì chưa có công thức tính. Nếu muốn giữ, cần chốt công thức rồi thêm story vào Epic E2.
2. Số lần thử lại của dịch vụ AI trước khi hiện thông báo lỗi (US-C-CHAT-07) là tham số cấu hình, chưa có giá trị mặc định.
3. Thông báo đẩy trong các AC của FR-05a và FR-17: nếu dự án hoãn Web Push (bản miễn phí), phần “thông báo đẩy” chỉ còn là thông báo trong ứng dụng; cần thống nhất lại câu chữ ở tài liệu yêu cầu.