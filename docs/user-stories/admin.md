# Admin User Stories — AI Financial Assistant (VietDigiBank)

## 1. Tổng quan

### 1.1 Vai trò
Admin Portal là **một ứng dụng duy nhất** (`/admin`), menu và quyền thao tác hiển thị theo role. Một tài khoản có thể có nhiều role.

| Role | Công việc chính | Quyền chính |
|---|---|---|
| **Bank Ops** (Ops) | Xử lý cảnh báo và yêu cầu chuyển nhân viên, tra cứu khách hàng | Alert Management (xử lý), Handoff Queue (xử lý), Customer List, Dashboard, Loan Review (chỉ xem) |
| **Compliance/Risk** (Compliance) | Giám sát tuân thủ, rà soát hội thoại AI, đánh giá tư vấn vay, phê duyệt thay đổi nhạy cảm | Chat Audit Log, Loan Review (đánh giá), Policy/Knowledge Base (xem + phê duyệt), Alert/Handoff (chỉ xem), Dashboard |
| **System Admin** | Quản lý tham số chính sách và tri thức RAG | Policy Configuration, Knowledge Base, Dashboard (chỉ số tổng hợp) |

### 1.2 Mục tiêu và giá trị
Nhân sự nội bộ xử lý cảnh báo và hỗ trợ khách nhanh, giám sát chất lượng và tuân thủ của AI bằng số liệu và bằng chứng, và thay đổi chính sách, tri thức AI một cách có kiểm soát, có thể truy vết.

### 1.3 Phạm vi
**Trong phạm vi:** Admin Portal (/admin), dữ liệu mock, quyền theo RBAC.

**Ngoài phạm vi và giới hạn:**
- Admin **không** sửa dữ liệu khách hàng, **không** sửa câu trả lời AI đã gửi cho khách, **không** phê duyệt khoản vay thật.
- Ops **không** có quyền vào Chat Audit Log, chỉ thấy ngữ cảnh đính kèm yêu cầu hỗ trợ.

### 1.4 Bản đồ story (Epic → Feature → Story)

| Epic | Feature | Số story | P0 | P1 | P2 | P3 |
|---|---|---|---|---|---|---|
| EA0 Truy cập và trải nghiệm chung | ACC Truy cập và phân quyền | 4 | 3 | 0 | 1 | 0 |
| EA0 Truy cập và trải nghiệm chung | UX Trải nghiệm chung | 3 | 1 | 1 | 1 | 0 |
| EA1 Xử lý cảnh báo và hỗ trợ khách hàng | FR-10 Quản lý cảnh báo | 6 | 3 | 3 | 0 | 0 |
| EA1 Xử lý cảnh báo và hỗ trợ khách hàng | FR-15 Hàng đợi chuyển nhân viên | 4 | 0 | 3 | 1 | 0 |
| EA1 Xử lý cảnh báo và hỗ trợ khách hàng | FR-13 Danh sách khách hàng | 3 | 0 | 0 | 0 | 3 |
| EA2 Giám sát tuân thủ và chất lượng AI | FR-14 Admin Dashboard | 7 | 0 | 6 | 1 | 0 |
| EA2 Giám sát tuân thủ và chất lượng AI | FR-11 Chat Audit Log | 5 | 0 | 0 | 5 | 0 |
| EA2 Giám sát tuân thủ và chất lượng AI | FR-12 Xem lại đề xuất vay | 3 | 0 | 0 | 0 | 3 |
| EA3 Quản trị chính sách và tri thức | FR-18 Quản lý cấu hình chính sách | 6 | 0 | 0 | 0 | 6 |
| EA3 Quản trị chính sách và tri thức | FR-19 Quản lý tri thức RAG | 6 | 0 | 0 | 0 | 6 |
| **Tổng** | | **47** | **7** | **13** | **9** | **18** |

### 1.5 Quy trình nghiệp vụ chính → story
| Quy trình | Role | Story liên quan |
|---|---|---|
| Truy cập và phân quyền | Tất cả | ACC-01 đến 04 |
| Xử lý case gian lận, từ khách báo cáo đến đóng case | Ops (Compliance giám sát) | FR10-01 đến 06 (đầu vào: US-C-FR09-01) |
| Hỗ trợ khách được chuyển từ trợ lý AI | Ops | FR15-01 đến 03 |
| Theo dõi chất lượng và chi phí AI | Ops, Compliance, System Admin | FR14-01 đến 07 |
| Rà soát hội thoại AI | Compliance | FR11-01 đến 05 |
| Rà soát tư vấn vay | Ops (xem), Compliance (đánh giá) | FR12-01 đến 03 |
| Thay đổi chính sách: đề xuất → phê duyệt | System Admin, Compliance | FR18-01 đến 06 |
| Cập nhật tri thức AI: tải lên → phê duyệt → lập chỉ mục → thu hồi | System Admin, Compliance | FR19-01 đến 06 |
| Tra cứu khách hàng | Ops, Compliance | FR13-01 đến 03 |

---

## 2. Quy ước và chuẩn INVEST

### 2.1 Mã story và role
`US-A-<NHÓM>-<nn>`. Nhóm: `ACC`, `UX` (chức năng chung) và `FRxx` (theo mã FR). Ví dụ: `US-A-FR10-03`. Trường **Role** cho biết ai dùng; story dùng chung nhiều role chỉ viết một lần. Trong trường **Phụ thuộc**, mã được viết rút gọn bỏ tiền tố `US-A-`.

### 2.2 Ưu tiên
- **P0:** cần cho kịch bản demo (phần chuyển sang Admin).
- **P1:** làm sau khi P0 chạy ổn.
- **P2:** làm nếu còn thời gian.
- **P3:** hoãn, làm sau khi P0 đến P2 xong.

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
| **I**ndependent | Độc lập | Trường **Phụ thuộc** chỉ ghi phụ thuộc bắt buộc giữa các story Admin; không có vòng phụ thuộc. Mọi story đều cần đã đăng nhập (US-A-ACC-01) trừ khi ghi khác. Liên quan tới Customer ghi ở trường **Liên quan Customer**. |
| **N**egotiable | Thương lượng được | Story không quy định bố cục, màu sắc; trường **Thương lượng được** nêu phần có thể đổi; chỉ tiêu chí chấp nhận là cố định. |
| **V**aluable | Có giá trị | Vế “để...” nêu lợi ích công việc của người dùng nội bộ. Quy tắc hệ thống (audit, phân quyền, chỉ đọc) nằm trong AC của story, không thành story riêng. |
| **E**stimable | Ước lượng được | Trường **Cỡ** (S/M/L) và AC có giá trị cụ thể. |
| **S**mall | Nhỏ | Phần lớn story là S hoặc M; story cỡ L được đánh dấu để tách. |
| **T**estable | Kiểm thử được | AC theo Given/When/Then, mô tả ở mức giao diện, với giá trị đo được. |

### 2.5 Tiêu chí chấp nhận (AC)
- Viết theo **Given / When / Then**, một AC kiểm một hành vi, đánh số 1, 2, 3.
- Giá trị cụ thể (số, trạng thái, nhãn) được ghi trực tiếp trong AC.
- Nhãn nguồn: `[TL]` lấy từ tài liệu yêu cầu (AC, Business Rule, Edge case hoặc ma trận RBAC); `[MR]` mở rộng đã được chấp nhận hoặc giá trị đo bổ sung, cần ghi vào tài liệu (mục 10). Một AC có cả hai nhãn nghĩa là phần hành vi lấy từ tài liệu, phần chi tiết giao diện hoặc số đo là bổ sung.

### 2.6 Sẵn sàng làm (Definition of Ready) và Hoàn thành (Definition of Done)
**Sẵn sàng:** story đạt INVEST, cỡ S hoặc M, phụ thuộc đã xong, có dữ liệu mock và tài khoản mẫu cho từng role.

**Hoàn thành:** mọi AC đạt; có trạng thái đang tải, rỗng, lỗi (US-A-UX-01); kiểm tra quyền ở cả giao diện và API (người ngoài quyền nhận trang 403 và thao tác bị từ chối); thao tác thay đổi dữ liệu có bản ghi audit; có dữ liệu mock phục vụ demo.

---

## 3. Epic EA0 — Truy cập và trải nghiệm chung

**Mục tiêu:** Nhân sự nội bộ đăng nhập an toàn, chỉ thấy phần việc thuộc quyền mình và có trải nghiệm nhất quán trên mọi màn hình.

**Các feature:** ACC Truy cập và phân quyền; UX Trải nghiệm chung

### 3.1 ACC — Truy cập và phân quyền

*Đăng nhập, menu theo role, chặn truy cập sai quyền, nhiều role.*

#### US-A-ACC-01 — Đăng nhập vào Admin Portal

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA0 | ACC | Ops, Compliance, System Admin | P0 | S | Admin Login | — |

**Thương lượng được:** Hình thức đăng nhập (mock) và bố cục form.

**Story:** Là nhân sự nội bộ, tôi muốn đăng nhập vào Admin Portal, để làm việc theo đúng quyền của mình.

**Tiêu chí chấp nhận:**

1. Given tôi có tài khoản nội bộ hợp lệ, When tôi nhập đúng thông tin và bấm “Đăng nhập”, Then tôi vào `/admin` và thấy trang chủ phù hợp role. `[MR]`
2. Given tôi nhập sai thông tin, When tôi bấm “Đăng nhập”, Then tôi thấy thông báo lỗi trên form, không vào được `/admin` và không biết tài khoản đó có tồn tại hay không. `[MR]`
3. Given tôi chưa đăng nhập, When tôi mở một màn hình Admin bất kỳ, Then tôi được chuyển về trang đăng nhập và không thấy dữ liệu nào. `[MR]`
4. Given tôi không hoạt động quá 15 phút, When tôi thao tác tiếp theo, Then tôi được yêu cầu đăng nhập lại. `[TL]`

#### US-A-ACC-02 — Thấy menu và trang chủ theo role

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA0 | ACC | Ops, Compliance, System Admin | P0 | M | Tất cả màn hình Admin | ACC-01 |

**Thương lượng được:** Thứ tự mục menu và nội dung trang chủ của từng role.

**Story:** Là nhân sự nội bộ, tôi muốn chỉ thấy những màn hình mình được dùng, để không bị rối bởi chức năng không thuộc công việc của mình.

**Tiêu chí chấp nhận:**

1. Given tôi là Ops, When tôi mở menu, Then thấy Dashboard, Alert Management, Handoff Queue, Customer List, Loan Review (chỉ xem) và không thấy Chat Audit Log, Policy Configuration, Knowledge Base. `[TL]`
2. Given tôi là Compliance, When tôi mở menu, Then thấy Dashboard, Alert Management (chỉ xem), Handoff Queue (chỉ xem), Chat Audit Log, Loan Review, Customer List, Policy Configuration (xem và phê duyệt), Knowledge Base (xem và phê duyệt). `[TL]`
3. Given tôi là System Admin, When tôi mở menu, Then chỉ thấy Dashboard (chỉ số tổng hợp), Policy Configuration và Knowledge Base. `[TL]`
4. Given một màn hình dùng chung (ví dụ Alert Management), When Compliance mở màn hình, Then các nút thao tác (gán, ghi chú, đổi trạng thái) bị ẩn và chỉ còn chế độ xem. `[TL]`

#### US-A-ACC-03 — Nhận thông báo rõ khi truy cập sai quyền

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA0 | ACC | Ops, Compliance, System Admin | P0 | S | Trang 403 | ACC-02 |

**Thương lượng được:** Câu chữ và minh hoạ của trang 403.

**Story:** Là nhân sự nội bộ, tôi muốn được báo rõ khi mở màn hình không thuộc quyền của mình, để biết cần liên hệ ai thay vì tưởng hệ thống lỗi.

**Tiêu chí chấp nhận:**

1. Given tôi là Ops, When tôi mở trực tiếp đường dẫn Chat Audit Log, Then tôi thấy trang “Không có quyền truy cập” và không thấy bất kỳ dữ liệu hội thoại nào. `[TL]`
2. Given tôi là Ops hoặc Customer, When tôi mở Policy Configuration, Then tôi bị từ chối với cùng trang thông báo. `[TL]`
3. Given tôi chỉ có quyền xem, When tôi cố thực hiện thao tác ghi (ví dụ đổi trạng thái case), Then thao tác bị từ chối và dữ liệu không thay đổi. `[TL]`
4. Given tôi đang ở trang “Không có quyền truy cập”, When tôi bấm nút quay lại, Then tôi về trang chủ của role mình. `[MR]`

#### US-A-ACC-04 — Làm việc với tài khoản có nhiều role

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA0 | ACC | Ops, Compliance, System Admin | P2 | M | Tất cả màn hình Admin | ACC-02 |

**Story:** Là nhân sự giữ nhiều vai trò, tôi muốn dùng được quyền của cả hai vai trò trên một tài khoản, để không phải đăng nhập lại nhiều lần.

**Tiêu chí chấp nhận:**

1. Given tài khoản của tôi có cả role Ops và Compliance, When tôi đăng nhập, Then menu gồm các màn hình của cả hai role. `[TL]`
2. Given tôi có cả role Ops và Compliance, When tôi mở Alert Management, Then tôi có các nút thao tác của Ops (quyền thao tác là hợp quyền của các role). `[MR]`
3. Given tôi đã đề xuất một thay đổi cấu hình hoặc tài liệu, When tôi cũng có quyền phê duyệt, Then tôi không thể tự phê duyệt thay đổi do chính mình đề xuất. `[TL]`

### 3.2 UX — Trải nghiệm chung

*Chuẩn giao diện cho mọi màn hình Admin.*

#### US-A-UX-01 — Thấy rõ trạng thái đang tải, rỗng và lỗi

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA0 | UX | Ops, Compliance, System Admin | P0 | S | Tất cả | — |

**Thương lượng được:** Hình thức khung chờ và minh hoạ trạng thái rỗng.

**Story:** Là nhân sự nội bộ, tôi muốn biết ứng dụng đang làm gì khi dữ liệu chưa sẵn sàng, để không nhầm dữ liệu thiếu với lỗi hệ thống.

**Tiêu chí chấp nhận:**

1. Given dữ liệu đang tải, When tôi mở một màn hình, Then tôi thấy khung chờ cho đến khi có dữ liệu, không thấy màn hình trắng. `[MR]`
2. Given danh sách không có bản ghi nào, When tôi mở màn hình, Then tôi thấy trạng thái rỗng nêu lý do (ví dụ “Không có cảnh báo nào khớp bộ lọc”). `[MR]`
3. Given hệ thống gặp lỗi khi tải, When màn hình hiển thị, Then tôi thấy thông báo dễ hiểu (không có mã lỗi kỹ thuật) và nút “Thử lại”; bấm nút thì dữ liệu được tải lại. `[MR]`

#### US-A-UX-02 — Làm việc nhanh với danh sách lớn

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA0 | UX | Ops, Compliance | P1 | M | Alert Management, Handoff Queue, Customer List, Chat Audit Log | — |

**Thương lượng được:** Cột nào cho phép sắp xếp, số bản ghi mỗi trang.

**Story:** Là nhân sự nội bộ, tôi muốn sắp xếp, lọc và phân trang danh sách, để tìm đúng bản ghi trong dữ liệu lớn.

**Tiêu chí chấp nhận:**

1. Given một danh sách dài, When tôi sắp xếp theo một cột hoặc chuyển trang, Then thứ tự đúng theo cột đã chọn và không có bản ghi bị lặp giữa các trang. `[TL]`
2. Given danh sách có nhiều hơn 20 bản ghi, When tôi mở danh sách, Then mỗi trang hiển thị tối đa 20 bản ghi và có điều khiển chuyển trang. `[MR]`
3. Given tôi đã đặt bộ lọc và đang ở trang 2, When tôi mở chi tiết một bản ghi rồi quay lại, Then bộ lọc và trang 2 được giữ nguyên. `[MR]`

#### US-A-UX-03 — Dùng được trên máy tính và máy tính bảng

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA0 | UX | Ops, Compliance, System Admin | P2 | S | Tất cả | — |

**Thương lượng được:** Bố cục cụ thể trên máy tính bảng.

**Story:** Là nhân sự nội bộ, tôi muốn giao diện hiển thị tốt trên cả máy tính và máy tính bảng, để làm việc linh hoạt.

**Tiêu chí chấp nhận:**

1. Given màn hình rộng 1280 px, When tôi mở các màn hình Admin, Then trang không có thanh cuộn ngang và không có nội dung bị cắt. `[MR]`
2. Given màn hình rộng 768 px (máy tính bảng), When tôi mở một bảng rộng, Then bảng cuộn ngang trong khung riêng và trang không cuộn ngang. `[MR]`

---

## 4. Epic EA1 — Xử lý cảnh báo và hỗ trợ khách hàng

**Mục tiêu:** Ops xử lý nhanh cảnh báo, case gian lận và yêu cầu chuyển nhân viên; Compliance giám sát độc lập.

**Các feature:** FR-10 Quản lý cảnh báo; FR-15 Hàng đợi chuyển nhân viên; FR-13 Danh sách khách hàng

### 4.1 FR-10 — Quản lý cảnh báo

*Xem, lọc, xử lý case cảnh báo và gắn nhãn kết quả.*

#### US-A-FR10-01 — Xem danh sách cảnh báo và case khách báo cáo

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA1 | FR-10 | Ops | P0 | M | Alert Management | ACC-02 |

**Thương lượng được:** Các cột hiển thị và nhãn của case khách báo cáo.

**Liên quan Customer:** US-C-FR09-01 (nguồn case khách báo cáo)

**Story:** Là nhân viên Ops, tôi muốn xem mọi cảnh báo và case khách hàng tự báo cáo trên toàn hệ thống, để biết trường hợp nào cần xử lý trước.

**Tiêu chí chấp nhận:**

1. Given tôi mở Alert Management, When danh sách hiển thị, Then tôi thấy cả cảnh báo tự động (FR-05a) lẫn case khách báo cáo (FR-09) trên toàn hệ thống. `[TL]`
2. Given có một case khách tự báo cáo (customer_reported) và một case mức Cao, When danh sách hiển thị, Then case khách tự báo cáo nằm trên cùng; các case còn lại xếp theo mức nghiêm trọng từ Cao đến Thấp. `[TL]`
3. Given danh sách có cả hai nguồn, When tôi xem từng dòng, Then case khách tự báo cáo có nhãn riêng để phân biệt với cảnh báo tự động. `[MR]`

#### US-A-FR10-02 — Lọc danh sách cảnh báo

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA1 | FR-10 | Ops | P0 | S | Alert Management | FR10-01 |

**Story:** Là nhân viên Ops, tôi muốn lọc theo trạng thái và mức độ nghiêm trọng, để tập trung vào các trường hợp rủi ro cao hoặc chưa xử lý.

**Tiêu chí chấp nhận:**

1. Given tôi chọn trạng thái (mới, đang xử lý, đã đóng) hoặc mức độ nghiêm trọng, When bộ lọc áp dụng, Then danh sách chỉ gồm case khớp điều kiện. `[TL]`
2. Given bộ lọc không khớp case nào, When danh sách hiển thị, Then tôi thấy trạng thái rỗng kèm nút “Xoá bộ lọc”. `[MR]`

#### US-A-FR10-03 — Xem chi tiết một case

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA1 | FR-10 | Ops, Compliance | P0 | M | Alert Management (chi tiết) | FR10-01 |

**Thương lượng được:** Bố cục màn hình chi tiết.

**Story:** Là nhân sự nội bộ, tôi muốn mở một case để xem đầy đủ thông tin liên quan, để quyết định cách xử lý hoặc giám sát.

**Tiêu chí chấp nhận:**

1. Given tôi mở một case khách báo cáo, When màn hình chi tiết hiển thị, Then tôi thấy giao dịch liên quan, thời điểm báo cáo và nội dung khách mô tả. `[TL]`
2. Given tôi mở một case bất kỳ, When chi tiết hiển thị, Then tôi thấy lý do cảnh báo, mức độ, trạng thái, người phụ trách và lịch sử thay đổi. `[MR]`
3. Given case có thông tin định danh, When chi tiết hiển thị, Then thông tin định danh được che theo quy định. `[TL]`

#### US-A-FR10-04 — Xử lý case: gán người, ghi chú, đổi trạng thái

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA1 | FR-10 | Ops | P1 | M | Alert Management (chi tiết) | FR10-03 |

**Thương lượng được:** Cách chọn người phụ trách (danh sách hoặc tìm kiếm).

**Story:** Là nhân viên Ops, tôi muốn gán người phụ trách, ghi chú và cập nhật trạng thái, để theo dõi tiến độ và trách nhiệm xử lý.

**Tiêu chí chấp nhận:**

1. Given một case mới, When tôi gán người phụ trách, Then người phụ trách hiển thị trên case. `[TL]`
2. Given tôi ghi chú vào case, When tôi lưu, Then ghi chú được lưu cùng case và xem lại được. `[TL]`
3. Given tôi chuyển case giữa các trạng thái (mới, đang xử lý, đã đóng), When tôi lưu, Then trạng thái cập nhật và có bản ghi gồm người thực hiện và thời điểm. `[TL]`
4. Given case đã đổi trạng thái nhiều lần, When tôi xem lịch sử, Then thấy đủ các lần đổi theo thứ tự thời gian. `[TL]`

#### US-A-FR10-05 — Gắn nhãn kết quả xử lý

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA1 | FR-10 | Ops | P1 | S | Alert Management (chi tiết) | FR10-04 |

**Story:** Là nhân viên Ops, tôi muốn gắn nhãn kết quả khi xử lý xong, để phân biệt gian lận đã xác nhận với cảnh báo sai.

**Tiêu chí chấp nhận:**

1. Given tôi xử lý xong một case, When tôi gắn nhãn, Then nhãn là fraud_confirmed hoặc false_positive và được lưu cùng case. `[TL]`
2. Given tôi đóng một case, When tôi chưa chọn nhãn, Then hệ thống yêu cầu chọn nhãn trước khi đóng. `[TL]`
3. Given nhãn đã lưu, When Dashboard tính tỷ lệ false positive, Then dùng đúng các nhãn này. `[TL]`

#### US-A-FR10-06 — Compliance xem cảnh báo ở chế độ chỉ đọc

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA1 | FR-10 | Compliance | P1 | S | Alert Management | FR10-03 |

**Story:** Là Compliance, tôi muốn xem cảnh báo mà không chỉnh sửa, để giám sát độc lập công việc của Ops.

**Tiêu chí chấp nhận:**

1. Given tôi là Compliance, When tôi mở Alert Management hoặc chi tiết case, Then tôi xem được dữ liệu nhưng không có nút gán, ghi chú hay đổi trạng thái. `[TL]`

### 4.2 FR-15 — Hàng đợi chuyển nhân viên

*Tiếp nhận và xử lý yêu cầu hỗ trợ từ khách.*

#### US-A-FR15-01 — Xem hàng đợi yêu cầu chuyển nhân viên

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA1 | FR-15 | Ops | P1 | M | Handoff Queue | ACC-02 |

**Thương lượng được:** Các cột hiển thị trong hàng đợi.

**Liên quan Customer:** US-C-FR15-01 (nguồn yêu cầu)

**Story:** Là nhân viên Ops, tôi muốn xem các yêu cầu khách hàng chuyển sang nhân viên, để tiếp nhận các trường hợp AI chưa giải quyết được.

**Tiêu chí chấp nhận:**

1. Given tôi mở Handoff Queue, When danh sách hiển thị, Then thấy yêu cầu kèm trạng thái và mức ưu tiên, lọc được theo trạng thái (mới, đang xử lý, đã liên hệ, đã đóng). `[TL]`
2. Given có yêu cầu fraud_related, When danh sách hiển thị, Then yêu cầu đó nằm đầu hàng đợi. `[TL]`
3. Given một khách đang có yêu cầu mở và gửi thêm, When tôi xem hàng đợi, Then chỉ thấy một yêu cầu đang mở của khách đó. `[TL]`

#### US-A-FR15-02 — Xem ngữ cảnh đính kèm yêu cầu

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA1 | FR-15 | Ops | P1 | S | Handoff Queue (chi tiết) | FR15-01 |

**Story:** Là nhân viên Ops, tôi muốn xem ngữ cảnh đính kèm yêu cầu, để hiểu vấn đề mà không cần vào toàn bộ lịch sử hội thoại.

**Tiêu chí chấp nhận:**

1. Given tôi mở một yêu cầu, When chi tiết hiển thị, Then tôi thấy tóm tắt ngữ cảnh và các tin nhắn gần nhất đã được che thông tin định danh. `[TL]`
2. Given tôi xem ngữ cảnh một yêu cầu, When tôi mở xong, Then lượt xem được ghi nhận kèm người xem và thời điểm. `[TL]`
3. Given tôi là Ops, When tôi tìm cách mở Chat Audit Log, Then tôi không thấy mục trong menu và bị chặn khi mở trực tiếp (xem US-A-ACC-03). `[TL]`

#### US-A-FR15-03 — Xử lý yêu cầu: gán người, ghi chú, đổi trạng thái

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA1 | FR-15 | Ops | P1 | S | Handoff Queue (chi tiết) | FR15-01 |

**Liên quan Customer:** US-C-FR15-01, US-C-FR15-03

**Story:** Là nhân viên Ops, tôi muốn gán người xử lý, ghi chú và cập nhật trạng thái, để khách được liên hệ và theo dõi được tiến độ.

**Tiêu chí chấp nhận:**

1. Given một yêu cầu mới, When tôi gán người xử lý và ghi chú, Then thông tin được lưu và hiển thị trên hàng đợi. `[TL]`
2. Given tôi đổi trạng thái yêu cầu, When tôi lưu, Then trạng thái mới hiển thị trên hàng đợi và có bản ghi gồm người thực hiện và thời điểm. `[TL]`
3. Given trạng thái yêu cầu thay đổi, When tôi lưu, Then khách hàng nhận thông báo cập nhật trạng thái trong Notification Center. `[TL]`

#### US-A-FR15-04 — Compliance xem hàng đợi ở chế độ chỉ đọc

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA1 | FR-15 | Compliance | P2 | S | Handoff Queue | FR15-01 |

**Story:** Là Compliance, tôi muốn xem hàng đợi hỗ trợ mà không thay đổi case, để giám sát quá trình xử lý.

**Tiêu chí chấp nhận:**

1. Given tôi là Compliance, When tôi mở Handoff Queue, Then tôi xem được danh sách và chi tiết nhưng không có nút gán, ghi chú hay đổi trạng thái. `[TL]`

### 4.3 FR-13 — Danh sách khách hàng

*Tra cứu hồ sơ khách hàng ở chế độ chỉ đọc, thông tin đã che.*

#### US-A-FR13-01 — Tìm và xem danh sách khách hàng

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA1 | FR-13 | Ops, Compliance | P3 | S | Customer List | ACC-02 |

**Story:** Là nhân sự nội bộ, tôi muốn tìm kiếm khách hàng trong danh sách, để mở đúng hồ sơ cần kiểm tra.

**Tiêu chí chấp nhận:**

1. Given tôi mở Customer List, When tôi tìm kiếm hoặc chuyển trang, Then danh sách hiển thị đúng các khách khớp và nhóm bản ghi tương ứng. `[TL]`
2. Given danh sách này, When tôi xem các thao tác, Then không có chức năng sửa dữ liệu khách hàng (chỉ đọc). `[TL]`
3. Given tôi là System Admin, When tôi mở menu, Then không thấy Customer List. `[TL]`

#### US-A-FR13-02 — Thấy thông tin định danh đã được che

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA1 | FR-13 | Ops, Compliance | P3 | S | Customer List | FR13-01 |

**Story:** Là nhân sự nội bộ, tôi muốn thông tin định danh được che mặc định, để hạn chế lộ dữ liệu cá nhân khi tra cứu.

**Tiêu chí chấp nhận:**

1. Given danh sách hoặc hồ sơ khách hàng, When hiển thị số tài khoản hoặc số điện thoại, Then chỉ hiện 4 số cuối (ví dụ chỉ thấy 1234), phần còn lại bị che. `[TL]`

#### US-A-FR13-03 — Xem hồ sơ và lịch sử giao dịch của khách

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA1 | FR-13 | Ops, Compliance | P3 | M | Customer List (chi tiết) | FR13-01 |

**Story:** Là nhân sự nội bộ, tôi muốn xem hồ sơ và lịch sử giao dịch của một khách, để hỗ trợ xử lý case liên quan.

**Tiêu chí chấp nhận:**

1. Given tôi mở hồ sơ một khách, When chi tiết hiển thị, Then thấy tài khoản và lịch sử giao dịch của đúng khách đó. `[TL]`
2. Given tôi mở hồ sơ, When trang tải xong, Then lượt xem được ghi audit (ai, khi nào). `[TL]`
3. Given khách chưa có giao dịch, When tôi xem lịch sử, Then thấy trạng thái rỗng và hệ thống không tự tạo hay suy đoán giao dịch. `[TL]`
4. Given tôi đang xem một case cảnh báo, When tôi chọn tên khách, Then mở được hồ sơ của khách đó. `[MR]`

---

## 5. Epic EA2 — Giám sát tuân thủ và chất lượng AI

**Mục tiêu:** Theo dõi chất lượng AI bằng số liệu và rà soát hội thoại, tư vấn vay để bảo đảm tuân thủ.

**Các feature:** FR-14 Admin Dashboard; FR-11 Chat Audit Log; FR-12 Xem lại đề xuất vay

### 5.1 FR-14 — Admin Dashboard

*Chỉ số sử dụng, vận hành, chất lượng và chi phí AI.*

#### US-A-FR14-01 — Xem chỉ số mức sử dụng trợ lý AI

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA2 | FR-14 | Ops, Compliance | P1 | M | Admin Dashboard | ACC-02 |

**Thương lượng được:** Kiểu biểu đồ và bố cục thẻ chỉ số.

**Story:** Là nhân sự nội bộ, tôi muốn xem mức sử dụng trợ lý AI, để hiểu khách hàng đang hỏi gì và cần hỗ trợ ở đâu.

**Tiêu chí chấp nhận:**

1. Given tôi mở Dashboard, When thẻ chỉ số hiển thị, Then thấy số lượng chat theo ngày, phân bố intent và tỷ lệ chuyển tiếp sang nhân viên (fallback/escalate). `[TL]`
2. Given tôi chọn một khoảng ngày, When bộ lọc áp dụng, Then mọi thẻ và biểu đồ cập nhật theo khoảng ngày đó. `[MR]`
3. Given tôi mở Dashboard, When trang tải, Then toàn bộ nội dung hiển thị trong dưới 2 giây. `[TL]`

#### US-A-FR14-02 — Xem khối lượng công việc vận hành

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA2 | FR-14 | Ops, Compliance | P1 | S | Admin Dashboard | ACC-02 |

**Story:** Là nhân sự nội bộ, tôi muốn xem khối lượng cảnh báo và hỗ trợ đang tồn, để phân bổ công việc.

**Tiêu chí chấp nhận:**

1. Given tôi mở Dashboard, When thẻ chỉ số hiển thị, Then thấy số cảnh báo mới và số cảnh báo đang xử lý, phân biệt rõ hai nhóm. `[TL]`
2. Given tôi xem chỉ số hỗ trợ, When hiển thị, Then thấy số yêu cầu chuyển nhân viên đang mở và thời gian xử lý trung bình. `[TL]`

#### US-A-FR14-03 — Xem chất lượng và chi phí AI

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA2 | FR-14 | Ops, Compliance | P1 | S | Admin Dashboard | ACC-02, FR10-05 |

**Story:** Là nhân sự nội bộ, tôi muốn xem tốc độ, độ chính xác và chi phí của AI, để biết hệ thống có đạt chất lượng mong muốn.

**Tiêu chí chấp nhận:**

1. Given tôi mở Dashboard, When thẻ chỉ số hiển thị, Then thấy độ trễ P95, tỷ lệ false positive và chi phí token ước tính. `[TL]`
2. Given tỷ lệ false positive hiển thị, When tôi đối chiếu, Then giá trị được tính từ nhãn xử lý ở Alert Management (US-A-FR10-05). `[TL]`

#### US-A-FR14-04 — Xem trải nghiệm khách hàng và mức dùng tính năng

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA2 | FR-14 | Ops, Compliance | P1 | S | Admin Dashboard | ACC-02 |

**Liên quan Customer:** US-C-FR16-02, US-C-SET-01

**Story:** Là nhân sự nội bộ, tôi muốn xem mức hài lòng và mức dùng tính năng quản lý tài chính, để đánh giá giá trị thực tế của trợ lý.

**Tiêu chí chấp nhận:**

1. Given tôi mở Dashboard, When thẻ chỉ số hiển thị, Then thấy điểm CSAT trung bình và tỷ lệ phản hồi cho cùng khoảng thời gian. `[TL]`
2. Given tôi xem chỉ số sử dụng, When hiển thị, Then thấy tỷ lệ khách hoạt động đã thiết lập ngân sách hoặc mục tiêu tiết kiệm trong 3 tháng. `[TL]`

#### US-A-FR14-05 — Biết khi chưa đủ mẫu đánh giá

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA2 | FR-14 | Ops, Compliance | P1 | S | Admin Dashboard | FR14-04 |

**Thương lượng được:** Giá trị ngưỡng mặc định (là tham số cấu hình).

**Story:** Là nhân sự nội bộ, tôi muốn Dashboard báo khi dữ liệu đánh giá quá ít, để không diễn giải một tỷ lệ thiếu cơ sở.

**Tiêu chí chấp nhận:**

1. Given số lượng đánh giá dưới ngưỡng cấu hình, When tôi xem chỉ số liên quan, Then Dashboard hiển thị “chưa đủ mẫu” và không hiển thị tỷ lệ hay điểm trung bình tương ứng. `[TL]`

#### US-A-FR14-06 — Đối chiếu số liệu Dashboard với audit log

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA2 | FR-14 | Compliance | P2 | S | Admin Dashboard | FR14-01 |

**Story:** Là Compliance, tôi muốn số liệu Dashboard khớp với audit log, để tin cậy báo cáo khi kiểm tra.

**Tiêu chí chấp nhận:**

1. Given một khoảng thời gian, When tôi đối chiếu số liệu Dashboard với kết quả truy vấn trực tiếp audit log, Then hai số khớp nhau. `[TL]`

#### US-A-FR14-07 — System Admin chỉ xem chỉ số tổng hợp

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA2 | FR-14 | System Admin | P1 | S | Admin Dashboard | ACC-02 |

**Story:** Là System Admin, tôi muốn giám sát hệ thống qua chỉ số tổng hợp, để theo dõi tình trạng mà không chạm vào dữ liệu khách hàng.

**Tiêu chí chấp nhận:**

1. Given tôi là System Admin, When tôi mở Dashboard, Then thấy các chỉ số tổng hợp. `[TL]`
2. Given tôi là System Admin, When tôi xem các thẻ chỉ số, Then không có liên kết đi sâu vào hồ sơ khách hàng hay nội dung hội thoại. `[MR]`

### 5.2 FR-11 — Chat Audit Log

*Rà soát hội thoại AI và xử lý danh sách cần review.*

#### US-A-FR11-01 — Truy cập Chat Audit Log

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA2 | FR-11 | Compliance | P2 | S | Chat Audit Log | ACC-03 |

**Story:** Là Compliance, tôi muốn mở Chat Audit Log, để kiểm tra hoạt động của AI phục vụ giám sát tuân thủ.

**Tiêu chí chấp nhận:**

1. Given tôi là Compliance, When tôi mở menu, Then thấy và vào được Chat Audit Log. `[TL]`
2. Given tôi là Ops, Customer hoặc System Admin, When tôi tìm cách mở Chat Audit Log, Then tôi bị chặn theo US-A-ACC-03. `[TL]`

#### US-A-FR11-02 — Tìm và lọc hội thoại

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA2 | FR-11 | Compliance | P2 | S | Chat Audit Log | FR11-01 |

**Story:** Là Compliance, tôi muốn tìm hội thoại theo khách hàng, intent và khoảng thời gian, để rà soát đúng trường hợp cần kiểm tra.

**Tiêu chí chấp nhận:**

1. Given tôi nhập điều kiện (khách hàng, intent hoặc khoảng thời gian), When tôi áp dụng, Then chỉ hội thoại khớp điều kiện được hiển thị. `[TL]`
2. Given tôi dùng nhiều điều kiện cùng lúc, When tôi áp dụng, Then kết quả khớp tất cả điều kiện. `[MR]`

#### US-A-FR11-03 — Xem chi tiết một hội thoại

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA2 | FR-11 | Compliance | P2 | M | Chat Audit Log (chi tiết) | FR11-01 |

**Thương lượng được:** Cách hiển thị dữ liệu hệ thống trả về (rút gọn hoặc đầy đủ).

**Liên quan Customer:** US-C-FR08-02 (câu trả lời có dùng RAG)

**Story:** Là Compliance, tôi muốn xem đầy đủ một hội thoại và dữ liệu đi kèm, để đánh giá tính chính xác và tuân thủ của câu trả lời.

**Tiêu chí chấp nhận:**

1. Given tôi mở một hội thoại, When chi tiết hiển thị, Then thấy câu hỏi khách hàng, intent nhận diện, dữ liệu hệ thống trả về và câu trả lời AI. `[TL]`
2. Given hội thoại đã lưu, When tôi tìm cách chỉnh sửa, Then không có chức năng sửa nội dung. `[TL]`
3. Given hội thoại chứa dữ liệu nhạy cảm, When tôi mở, Then nội dung vẫn hiển thị cho mục đích audit và lượt xem được ghi nhận (ai xem, khi nào). `[TL]`
4. Given câu trả lời có dùng tài liệu tri thức, When tôi xem, Then thấy mã tài liệu và phiên bản đã dùng. `[TL]`

#### US-A-FR11-04 — Đánh dấu hội thoại cần review

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA2 | FR-11 | Compliance | P2 | S | Chat Audit Log (chi tiết) | FR11-03 |

**Story:** Là Compliance, tôi muốn đánh dấu hội thoại nghi ngờ trả lời sai hoặc vi phạm, để theo dõi và xử lý sau.

**Tiêu chí chấp nhận:**

1. Given tôi đánh dấu một hội thoại cần review, When tôi lưu, Then hội thoại xuất hiện trong danh sách “Cần review”. `[TL]`

#### US-A-FR11-05 — Xử lý danh sách “Cần review”

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA2 | FR-11 | Compliance | P2 | M | Chat Audit Log (Cần review) | FR11-04 |

**Thương lượng được:** Tên các giá trị kết quả review.

**Liên quan Customer:** US-C-FR16-01 (hội thoại bị đánh giá “sai số liệu” tự vào danh sách)

**Story:** Là Compliance, tôi muốn xem và xử lý các hội thoại cần review, để khắc phục các câu trả lời có vấn đề.

**Tiêu chí chấp nhận:**

1. Given khách chọn “Không hữu ích” với lý do “sai số liệu”, When tôi mở danh sách Cần review, Then hội thoại đó đã nằm trong danh sách. `[TL]`
2. Given tôi mở một hội thoại trong danh sách, When tôi ghi kết quả review (đạt hoặc cần khắc phục) kèm ghi chú và lưu, Then kết quả được lưu riêng và không thay đổi nội dung hội thoại gốc. `[TL]` `[MR]`
3. Given hội thoại đã review xong, When tôi quay lại danh sách, Then hội thoại rời khỏi nhóm “Chưa review” nhưng vẫn tra cứu được. `[TL]`

### 5.3 FR-12 — Xem lại đề xuất vay

*Đối chiếu tư vấn vay với chính sách và ghi đánh giá riêng.*

#### US-A-FR12-01 — Xem danh sách case tư vấn vay

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA2 | FR-12 | Ops, Compliance | P3 | S | Loan Request Review | ACC-02 |

**Story:** Là nhân sự nội bộ, tôi muốn xem danh sách các case tư vấn vay AI đã xử lý, để chọn trường hợp cần rà soát.

**Tiêu chí chấp nhận:**

1. Given tôi mở Loan Request Review, When danh sách hiển thị, Then thấy các case tư vấn vay cùng trạng thái đánh giá. `[TL]`
2. Given tôi là Ops, When tôi mở màn hình, Then chỉ xem được và không có thao tác đánh giá. `[TL]`
3. Given tôi tìm theo khách hàng hoặc trạng thái đánh giá, When tôi áp dụng, Then danh sách lọc đúng. `[MR]`

#### US-A-FR12-02 — Xem chi tiết case để đối chiếu với chính sách

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA2 | FR-12 | Ops, Compliance | P3 | M | Loan Request Review (chi tiết) | FR12-01 |

**Liên quan Customer:** US-C-FR04-02

**Story:** Là nhân sự nội bộ, tôi muốn xem đầy đủ dữ liệu đầu vào, cách tính và kết quả của một lượt tư vấn vay, để đối chiếu với chính sách ngân hàng.

**Tiêu chí chấp nhận:**

1. Given tôi mở một case, When chi tiết hiển thị, Then thấy thông tin khách cung cấp, thu nhập và nghĩa vụ nợ đã dùng, DTI đã tính, phiên bản chính sách và kết quả AI đề xuất. `[TL]`
2. Given kết quả AI hiển thị, When tôi đối chiếu, Then đúng với kết quả đã lưu và đã gửi cho khách hàng. `[TL]`
3. Given màn hình này, When tôi tìm cách sửa kết quả AI, Then không có chức năng sửa. `[TL]`

#### US-A-FR12-03 — Ghi nhận đánh giá riêng cho case

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA2 | FR-12 | Compliance | P3 | S | Loan Request Review (chi tiết) | FR12-02 |

**Story:** Là Compliance, tôi muốn ghi nhận đánh giá của mình về một case, để lưu kết quả rà soát mà không đụng tới câu trả lời đã gửi khách.

**Tiêu chí chấp nhận:**

1. Given tôi mở một case, When tôi chọn “Phù hợp” hoặc “Cần xem lại” kèm ghi chú và lưu, Then đánh giá được lưu riêng với kết quả AI. `[TL]`
2. Given tôi lưu đánh giá, When tôi xem lại nội dung tư vấn đã gửi khách, Then nội dung không thay đổi. `[TL]`
3. Given tôi là Ops, When tôi mở case, Then không có nút đánh giá. `[TL]`

---

## 6. Epic EA3 — Quản trị chính sách và tri thức

**Mục tiêu:** Thay đổi tham số chính sách và tri thức AI có kiểm soát, có phiên bản và có phê duyệt.

**Các feature:** FR-18 Quản lý cấu hình chính sách; FR-19 Quản lý tri thức RAG

### 6.1 FR-18 — Quản lý cấu hình chính sách

*Tham số có phiên bản, phê duyệt thay đổi nhạy cảm.*

#### US-A-FR18-01 — Xem tham số chính sách và lịch sử thay đổi

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA3 | FR-18 | System Admin, Compliance | P3 | S | Policy Configuration | ACC-02 |

**Story:** Là System Admin hoặc Compliance, tôi muốn xem các tham số chính sách và lịch sử thay đổi, để biết giá trị đang áp dụng cho AI.

**Tiêu chí chấp nhận:**

1. Given tôi mở Policy Configuration, When danh sách hiển thị, Then thấy tham số, phiên bản hiện hành, trạng thái (nháp, chờ duyệt, hiệu lực) và lịch sử thay đổi. `[TL]`
2. Given tôi mở màn hình, When trang tải xong, Then lượt xem được ghi audit. `[TL]`
3. Given tôi là Ops hoặc Customer, When tôi truy cập, Then tôi bị từ chối theo US-A-ACC-03. `[TL]`

#### US-A-FR18-02 — Tạo phiên bản mới cho một tham số

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA3 | FR-18 | System Admin | P3 | M | Policy Configuration | FR18-01 |

**Story:** Là System Admin, tôi muốn thay đổi tham số bằng cách tạo phiên bản mới, để thay đổi cấu hình có kiểm soát và truy vết được.

**Tiêu chí chấp nhận:**

1. Given tôi sửa một tham số và lưu, When thao tác hoàn tất, Then hệ thống tạo phiên bản mới (không ghi đè phiên bản cũ) và lưu giá trị cũ/mới, người sửa, thời điểm, lý do, thời điểm hiệu lực. `[TL]`
2. Given tôi nhập giá trị ngoài khoảng cho phép, When tôi lưu, Then bị từ chối kèm thông báo lỗi nêu khoảng hợp lệ. `[TL]`
3. Given người khác vừa sửa cùng tham số, When tôi lưu, Then hệ thống báo xung đột và yêu cầu tải lại trước khi tiếp tục. `[TL]`
4. Given phiên bản mới không hợp lệ hoặc bị từ chối, When tôi xem, Then phiên bản đang hiệu lực giữ nguyên. `[TL]`

#### US-A-FR18-03 — Gửi tham số nhạy cảm chờ phê duyệt

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA3 | FR-18 | System Admin | P3 | M | Policy Configuration | FR18-02 |

**Story:** Là System Admin, tôi muốn thay đổi tham số nhạy cảm phải chờ phê duyệt, để chỉ áp dụng sau khi được kiểm tra.

**Tiêu chí chấp nhận:**

1. Given tôi đổi DTI, ngưỡng anomaly hoặc lãi suất, When tôi lưu, Then thay đổi ở trạng thái “chờ duyệt” và giá trị mới chưa được áp dụng. `[TL]`
2. Given thay đổi do chính tôi đề xuất, When tôi cũng có quyền phê duyệt, Then tôi không thể tự phê duyệt. `[TL]`

#### US-A-FR18-04 — Xem hàng đợi thay đổi chờ phê duyệt

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA3 | FR-18 | Compliance | P3 | S | Policy Configuration (Chờ duyệt) | FR18-03 |

**Story:** Là Compliance, tôi muốn thấy các thay đổi đang chờ tôi duyệt, để xử lý kịp thời.

**Tiêu chí chấp nhận:**

1. Given có thay đổi chờ duyệt, When tôi mở Chờ duyệt, Then thấy giá trị cũ và mới, người đề xuất, lý do và thời điểm đề xuất. `[TL]`
2. Given không có thay đổi nào chờ duyệt, When tôi mở Chờ duyệt, Then tôi thấy trạng thái rỗng. `[MR]`

#### US-A-FR18-05 — Phê duyệt hoặc từ chối thay đổi

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA3 | FR-18 | Compliance | P3 | M | Policy Configuration (Chờ duyệt) | FR18-04 |

**Liên quan Customer:** US-C-FR04-02, US-C-FR04-04 (tư vấn vay dùng DTI mới)

**Story:** Là Compliance, tôi muốn phê duyệt hoặc từ chối thay đổi tham số nhạy cảm, để bảo đảm cấu hình phù hợp chính sách ngân hàng.

**Tiêu chí chấp nhận:**

1. Given System Admin đổi DTI từ 50% xuống 45% và tôi phê duyệt, When thay đổi có hiệu lực, Then tư vấn vay mới dùng 45% với đúng phiên bản; tư vấn cũ giữ phiên bản cũ. `[TL]`
2. Given tôi từ chối một thay đổi, When tôi xác nhận, Then tôi phải nhập lý do và phiên bản đang hiệu lực tiếp tục được dùng. `[TL]` `[MR]`
3. Given tôi phê duyệt hoặc từ chối, When thao tác hoàn tất, Then có bản ghi audit gồm người thực hiện, thời điểm, giá trị cũ/mới. `[TL]`

#### US-A-FR18-06 — Hoàn tác cấu hình bằng phiên bản mới

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA3 | FR-18 | System Admin | P3 | S | Policy Configuration | FR18-02 |

**Story:** Là System Admin, tôi muốn hoàn tác một thay đổi mà vẫn giữ nguyên lịch sử, để có thể truy vết đầy đủ.

**Tiêu chí chấp nhận:**

1. Given tôi chọn hoàn tác một tham số, When tôi xác nhận, Then hệ thống tạo phiên bản mới mang giá trị cũ thay vì xoá hay sửa phiên bản đã có. `[TL]`

### 6.2 FR-19 — Quản lý tri thức RAG

*Tải lên, phê duyệt, lập chỉ mục và thu hồi tài liệu tri thức.*

#### US-A-FR19-01 — Xem danh sách tài liệu tri thức

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA3 | FR-19 | System Admin, Compliance | P3 | S | Knowledge Base | ACC-02 |

**Story:** Là System Admin hoặc Compliance, tôi muốn xem các tài liệu tri thức và trạng thái của chúng, để biết AI đang được phép dùng nguồn nào.

**Tiêu chí chấp nhận:**

1. Given tôi mở Knowledge Base, When danh sách hiển thị, Then thấy tiêu đề, loại, phiên bản, ngày hiệu lực, trạng thái (nháp, đã phát hành, thu hồi) và người đăng. `[TL]`

#### US-A-FR19-02 — Tải lên tài liệu tri thức

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA3 | FR-19 | System Admin | P3 | M | Knowledge Base | FR19-01 |

**Thương lượng được:** Danh sách định dạng tệp và kích thước tối đa (tham số cấu hình).

**Story:** Là System Admin, tôi muốn tải lên tài liệu mới hoặc phiên bản mới, để bổ sung thông tin lãi suất, điều khoản và FAQ cho AI.

**Tiêu chí chấp nhận:**

1. Given tôi tải lên một tệp hợp lệ, When tải xong, Then tài liệu ở trạng thái “nháp” kèm phiên bản và ngày hiệu lực. `[TL]`
2. Given tệp sai định dạng hoặc vượt kích thước cho phép, When tôi tải lên, Then bị từ chối với thông báo nêu rõ lý do. `[TL]`
3. Given tệp chứa mẫu thông tin định danh (số thẻ, CCCD), When hệ thống quét trước khi lập chỉ mục, Then tôi nhận cảnh báo và tài liệu không được phát hành cho đến khi xử lý. `[TL]`
4. Given tôi tải phiên bản mới của một tài liệu, When tải xong, Then lịch sử các phiên bản trước được giữ lại. `[TL]`

#### US-A-FR19-03 — Phê duyệt phát hành tài liệu

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA3 | FR-19 | System Admin, Compliance | P3 | M | Knowledge Base (Chờ duyệt) | FR19-02 |

**Story:** Là Compliance, tôi muốn rà soát và phê duyệt tài liệu có lãi suất hoặc điều khoản trước khi phát hành, để khách hàng không nhận thông tin chưa được kiểm tra.

**Tiêu chí chấp nhận:**

1. Given tài liệu có lãi suất hoặc điều khoản chưa được Compliance phê duyệt, When System Admin phát hành, Then bị chặn và chuyển sang chờ duyệt. `[TL]`
2. Given tôi mở danh sách chờ duyệt, When tôi phê duyệt, Then tài liệu chuyển sang “đã phát hành”; When tôi từ chối, Then tài liệu quay lại “nháp” và tôi phải nhập lý do. `[TL]` `[MR]`
3. Given tôi là người đã tải tài liệu lên, When tôi cũng có quyền phê duyệt, Then tôi không thể tự phê duyệt tài liệu của mình. `[TL]`

#### US-A-FR19-04 — Lập chỉ mục và theo dõi trạng thái

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA3 | FR-19 | System Admin | P3 | L | Knowledge Base | FR19-03 |

**Liên quan Customer:** US-C-FR08-02 và các câu trả lời có RAG

**Story:** Là System Admin, tôi muốn theo dõi quá trình lập chỉ mục tài liệu, để biết khi nào nội dung sẵn sàng cho AI sử dụng.

**Tiêu chí chấp nhận:**

1. Given tài liệu đã phát hành, When quá trình lập chỉ mục chạy, Then tôi thấy trạng thái đang lập chỉ mục, hoàn tất hoặc lỗi. `[TL]`
2. Given lập chỉ mục thất bại, When tôi xem, Then hệ thống báo lỗi và chỉ mục hiện hành không bị thay thế. `[TL]`
3. Given tài liệu còn ở trạng thái nháp, When khách hỏi nội dung đó, Then AI không sử dụng tài liệu này. `[TL]`

#### US-A-FR19-05 — Thử truy vấn kho tri thức

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA3 | FR-19 | System Admin | P3 | S | Knowledge Base | FR19-04 |

**Story:** Là System Admin, tôi muốn thử truy vấn kho tri thức, để kiểm tra các đoạn được truy xuất trước khi đưa vào sử dụng.

**Tiêu chí chấp nhận:**

1. Given tôi nhập một câu hỏi thử, When tôi chạy thử, Then thấy các đoạn tài liệu được trả về kèm tên tài liệu và phiên bản. `[TL]` `[MR]`

#### US-A-FR19-06 — Thu hồi và hết hiệu lực tài liệu

| Epic | Feature | Role | Ưu tiên | Cỡ | Màn hình | Phụ thuộc |
|---|---|---|---|---|---|---|
| EA3 | FR-19 | System Admin | P3 | M | Knowledge Base | FR19-03 |

**Story:** Là System Admin, tôi muốn tài liệu hết hiệu lực hoặc bị thu hồi không còn được AI dùng, để tránh trả lời bằng thông tin cũ.

**Tiêu chí chấp nhận:**

1. Given tôi thu hồi một tài liệu, When thao tác hoàn tất, Then truy vấn RAG kế tiếp không trả về đoạn nào của tài liệu đó. `[TL]`
2. Given phiên bản mới cùng loại có hiệu lực, When đến ngày hiệu lực, Then phiên bản cũ tự chuyển sang “thu hồi”. `[TL]`
3. Given tài liệu quá ngày hết hiệu lực, When đến ngày đó, Then tài liệu tự chuyển sang “thu hồi”. `[TL]`

---

## 7. Ma trận truy vết

### Feature ↔ Story
| Feature | Chức năng | Story |
|---|---|---|
| ACC | Truy cập và phân quyền | ACC-01 đến ACC-04 (4) |
| UX | Trải nghiệm chung | UX-01 đến UX-03 (3) |
| FR-10 | Quản lý cảnh báo | FR10-01 đến FR10-06 (6) |
| FR-15 | Hàng đợi chuyển nhân viên | FR15-01 đến FR15-04 (4) |
| FR-13 | Danh sách khách hàng | FR13-01 đến FR13-03 (3) |
| FR-14 | Admin Dashboard | FR14-01 đến FR14-07 (7) |
| FR-11 | Chat Audit Log | FR11-01 đến FR11-05 (5) |
| FR-12 | Xem lại đề xuất vay | FR12-01 đến FR12-03 (3) |
| FR-18 | Quản lý cấu hình chính sách | FR18-01 đến FR18-06 (6) |
| FR-19 | Quản lý tri thức RAG | FR19-01 đến FR19-06 (6) |

### Ưu tiên ↔ Story
| Ưu tiên | Story |
|---|---|
| **P0** | ACC-01, ACC-02, ACC-03, UX-01, FR10-01, FR10-02, FR10-03 |
| **P1** | UX-02, FR10-04, FR10-05, FR10-06, FR15-01, FR15-02, FR15-03, FR14-01, FR14-02, FR14-03, FR14-04, FR14-05, FR14-07 |
| **P2** | ACC-04, UX-03, FR15-04, FR14-06, FR11-01, FR11-02, FR11-03, FR11-04, FR11-05 |
| **P3** | FR13-01, FR13-02, FR13-03, FR12-01, FR12-02, FR12-03, FR18-01, FR18-02, FR18-03, FR18-04, FR18-05, FR18-06, FR19-01, FR19-02, FR19-03, FR19-04, FR19-05, FR19-06 |

### Role ↔ Story
| Role | Số story | Story P0 |
|---|---|---|
| Ops | 25 | ACC-01, ACC-02, ACC-03, UX-01, FR10-01, FR10-02, FR10-03 |
| Compliance | 32 | ACC-01, ACC-02, ACC-03, UX-01, FR10-03 |
| System Admin | 17 | ACC-01, ACC-02, ACC-03, UX-01 |

---

## 8. Liên kết với Customer

| Phía Admin | Phía Customer |
|---|---|
| US-A-FR10-01 (case khách báo cáo) | US-C-FR09-01 |
| US-A-FR15-01, US-A-FR15-03 (yêu cầu và đổi trạng thái) | US-C-FR15-01, US-C-FR15-03 |
| US-A-FR11-05 (danh sách Cần review) | US-C-FR16-01 |
| US-A-FR14-04 (CSAT, tỷ lệ ngân sách) | US-C-FR16-02, US-C-SET-01 |
| US-A-FR12-02, US-A-FR18-05 (tư vấn vay, đổi DTI) | US-C-FR04-02, US-C-FR04-04 |
| US-A-FR19-04 (tài liệu nháp không được dùng) | US-C-FR08-02, các câu trả lời có RAG |

---

## 9. Kết quả rà soát INVEST

- Tổng số story: **47**; cỡ S: **28**, M: **18**, L: **1**.
- Story cỡ L cần tách nhiệm vụ kỹ thuật (nhận tệp, chia đoạn, tạo vector, ghi trạng thái, xử lý lỗi): **FR19-04**. Giữ nguyên mã để không đổi truy vết với `customer.md` và tài liệu yêu cầu.
- Story không có phụ thuộc: **4**; có phụ thuộc: **43** (không có vòng phụ thuộc; không có story nào phụ thuộc vào story có ưu tiên thấp hơn).
- Số AC: **121**; mọi story có ít nhất 1 AC, mọi AC có nhãn nguồn.
- Các story “Là System Admin hoặc Compliance” và “Là nhân sự nội bộ” là story dùng chung nhiều role, viết một lần.

---

## 10. Giả định cần xác nhận và việc còn mở

### Giá trị đo `[MR]` cần đưa vào NFR của tài liệu yêu cầu
| Giá trị | Story | Ghi chú |
|---|---|---|
| Mỗi trang danh sách tối đa 20 bản ghi | UX-02 | Giả định |
| Màn hình 1280 px (máy tính) và 768 px (máy tính bảng) để kiểm thử | UX-03 | Giả định |

### Việc còn mở
1. **Giá trị kết quả review** của hội thoại (đạt / cần khắc phục) đang là giả định trong tài liệu; cần chốt và hành động tiếp theo cho trường hợp “cần khắc phục”.
2. **Trạng thái:** yêu cầu chuyển nhân viên có 4 giá trị (mới, đang xử lý, đã liên hệ, đã đóng) trong khi case cảnh báo có 3 (mới, đang xử lý, đã đóng); cần xác nhận khác nhau có chủ ý.
3. **Ngưỡng “chưa đủ mẫu”** là tham số cấu hình nhưng chưa có giá trị mặc định (US-A-FR14-05).
4. **Quyền khi có nhiều role:** đang dùng nguyên tắc hợp quyền, trừ việc tự phê duyệt (US-A-ACC-04); cần xác nhận.
5. **Danh sách định dạng tệp và kích thước tối đa** của tài liệu tri thức chưa có giá trị cụ thể (US-A-FR19-02).