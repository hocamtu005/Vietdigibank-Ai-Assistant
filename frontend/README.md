# VietDigiBank - Frontend (Customer & Admin Portal)

Đây là module Frontend của dự án **AI Financial Assistant - VietDigiBank**. 
Ứng dụng này chứa cả **Customer Portal** (dành cho khách hàng) và **Admin Portal** (dành cho nhân viên ngân hàng), được phân quyền chặt chẽ qua Middleware (RBAC).

## 🚀 Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **Ngôn ngữ:** TypeScript (Strict mode)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (Cấu hình qua `@theme` trong `globals.css`)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/) (Radix UI)
- **Icons:** [Phosphor Icons](https://phosphoricons.com/) (`@phosphor-icons/react`)
- **Animations:** `motion/react` (Framer Motion), Tailwind Animations
- **Đặc thù AI:** `DotMatrix` (từ Assistant UI), `CountUp`, `Magnet` (từ React Bits)

## 📦 Hướng dẫn Cài đặt & Chạy

Yêu cầu hệ thống: **Node.js >= 20** và **npm**.

1. Cài đặt dependencies:
   ```bash
   npm install