## DỰ ÁN: VIETDIGIBANK AI FINANCIAL ASSISTANT (FRONTEND RULES)

### 1. TECH STACK BẮT BUỘC
- Framework: Next.js (App Router), React, TypeScript.
- Styling: Tailwind CSS v4 (Sử dụng cú pháp `@theme` trong file `globals.css`, KHÔNG dùng file `tailwind.config.ts`).
- Components: shadcn/ui (dùng chung), React Bits, Assistant UI.
- Icons: `@phosphor-icons/react` (TUYỆT ĐỐI không dùng icon từ thư viện khác).
- Animation: `motion/react` (Framer Motion) và Tailwind CSS Animations.

### 2. DESIGN SYSTEM (CỰC KỲ QUAN TRỌNG)
Giao diện phải tuân thủ nghiêm ngặt file `docs/design/01_UI_CONSTITUTION.md`. Tuyệt đối KHÔNG:
- Dùng hiệu ứng Glassmorphism (kính mờ), Neon, Gradient tím xanh (AI style đại trà).
- Dùng nền tối (Dark mode) trừ khi được yêu cầu cụ thể.
- Tự ý tạo màu sắc mới. Chỉ dùng các biến CSS đã định nghĩa trong `globals.css`:
  + `--color-primary`: #285C4D (Xanh rừng)
  + `--color-background`: #E8F0D9 (Xanh Sage nhạt)
  + `--color-surface`: #FFFFFF (Trắng)
  + `--color-neutral-900`: #252D29 (Than chì - Text chính)
- Sử dụng font chữ **Inter** cho toàn bộ dự án.

### 3. QUY TẮC UI/UX
- **Số liệu tài chính là vua:** Số dư, số tiền, phần trăm phải luôn nổi bật nhất, font to, đậm (dùng class `.financial-value` hoặc `text-4xl font-bold`).
- **Trạng thái AI:** Mọi trạng thái AI (đang tải, đang suy nghĩ) phải dùng component `DotMatrix` (từ `@/components/ui/dot-matrix`), không dùng spinner mặc định.
- **Chuyển động:** Chỉ dùng animation khi có sự thay đổi về dữ liệu (ví dụ: số dư thay đổi thì dùng CountUp). Không dùng animation lặp vô hạn (infinite) gây mất tập trung.
- **Responsive:** Ưu tiên Mobile-first cho Customer Portal.
- Luôn tuân thủ nghiêm ngặt các quy tắc Responsive trong file docs/responsive-rules.md khi tạo bất kỳ giao diện nào.

### 4. CẤU TRÚC THƯ MỤC
- `src/app/(customer)/`: Chứa các trang của khách hàng (Dashboard, Chat, Alerts...).
- `src/app/admin/`: Chứa các trang quản trị.
- `src/components/ui/`: Chứa các component cơ bản (shadcn).
- `src/components/financial/`: Chứa thẻ số dư, biểu đồ.
- `src/components/ai/`: Chứa giao diện chat, avatar AI.