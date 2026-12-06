"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ChatCircleDots,
  ShieldWarning,
  CheckCircle,
  Star,
  ArrowUpRight,
  ArrowDownRight,
  CaretRight,
  ArrowSquareOut,
  User,
  Warning,
} from "@phosphor-icons/react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
} from "recharts";
import { useAuth } from "@/lib/auth-context";
import { AdminOverviewCard } from "@/components/admin/admin-overview-card";
import { ADMIN_PAGE_CONFIG } from "@/lib/admin-page-config";

// Dữ liệu mô phỏng biểu đồ lưu lượng theo giờ
const HOURLY_TRAFFIC_DATA = [
  { hour: "08:00", chats: 85, automated: 80 },
  { hour: "10:00", chats: 190, automated: 182 },
  { hour: "12:00", chats: 140, automated: 135 },
  { hour: "14:00", chats: 240, automated: 228 },
  { hour: "16:00", chats: 310, automated: 295 },
  { hour: "18:00", chats: 220, automated: 210 },
  { hour: "20:00", chats: 160, automated: 154 },
];

// Dữ liệu mô phỏng phân loại rủi ro theo ngày
const ALERT_SEVERITY_DATA = [
  { day: "T2", high: 3, medium: 5, low: 8 },
  { day: "T3", high: 2, medium: 7, low: 10 },
  { day: "T4", high: 4, medium: 4, low: 6 },
  { day: "T5", high: 1, medium: 6, low: 9 },
  { day: "T6", high: 5, medium: 8, low: 12 },
  { day: "T7", high: 2, medium: 3, low: 7 },
  { day: "CN", high: 1, medium: 2, low: 4 },
];

// Dữ liệu bảng cảnh báo gần đây
interface AlertItem {
  id: string;
  customer: string;
  account: string;
  title: string;
  severity: "high" | "medium" | "low";
  severityLabel: string;
  time: string;
  status: string;
}

const RECENT_ALERTS_TABLE: AlertItem[] = [
  {
    id: "ALT-8901",
    customer: "Nguyễn Văn Hùng",
    account: "1098 **** 4521",
    title: "Đăng nhập IP lạ & chuyển tiền lúc 02:15",
    severity: "high",
    severityLabel: "Rủi ro cao",
    time: "10 phút trước",
    status: "Chờ xử lý",
  },
  {
    id: "ALT-8898",
    customer: "Trần Thị Mai",
    account: "1023 **** 7812",
    title: "Giao dịch vượt hạn mức ngày (85.000.000 ₫)",
    severity: "medium",
    severityLabel: "Trung bình",
    time: "35 phút trước",
    status: "Đang kiểm tra",
  },
  {
    id: "ALT-8895",
    customer: "Lê Hoàng Long",
    account: "1088 **** 9901",
    title: "Nhiều lần nhập sai mã OTP qua Smart Banking",
    severity: "low",
    severityLabel: "Thấp",
    time: "1 giờ trước",
    status: "Đã tạm khóa",
  },
  {
    id: "ALT-8890",
    customer: "Phạm Thu Hương",
    account: "1045 **** 3319",
    title: "Nghi vấn thiết bị root truy cập tài khoản",
    severity: "high",
    severityLabel: "Rủi ro cao",
    time: "2 giờ trước",
    status: "Chờ xác minh",
  },
  {
    id: "ALT-8884",
    customer: "Vũ Đình Tuấn",
    account: "1077 **** 8823",
    title: "Giao dịch thẻ quốc tế tại vị trí địa lý bất thường",
    severity: "medium",
    severityLabel: "Trung bình",
    time: "3 giờ trước",
    status: "Đã liên hệ",
  },
];

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="space-y-4">
      <AdminOverviewCard
        userName={user?.fullName}
        pageTitle={ADMIN_PAGE_CONFIG["/admin/dashboard"].title}
        pageDescription={ADMIN_PAGE_CONFIG["/admin/dashboard"].description}
      />
      {/* 1. Header Tóm tắt Nhỏ gọn */}
      <div className="hidden flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-neutral-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
            Tổng quan Vận hành & Giám sát
          </h1>
          <p className="text-xs text-neutral-500 mt-0.5">
            Dữ liệu hệ thống theo quyền hạn của{" "}
            <strong className="text-neutral-800">{user?.fullName || "Quản trị viên"}</strong>.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Hệ thống AI ổn định
          </span>
        </div>
      </div>

      {/* 2. Lưới 4 Thẻ KPI: 4 cột Desktop, 2 Tablet, 1 Mobile */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Daily Chats */}
        <div className="bg-white rounded-xl p-4 border border-neutral-200 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
              Daily Chats
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#E8F0D9] text-[#285C4D] flex items-center justify-center">
              <ChatCircleDots size={18} weight="fill" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-bold text-neutral-900 tracking-tight">
              1.428
            </span>
            <span className="inline-flex items-center text-xs font-semibold text-emerald-600">
              <ArrowUpRight size={14} weight="bold" />
              12.4%
            </span>
          </div>
          <p className="text-[11px] text-neutral-500">
            Tỷ lệ tự động xử lý đạt <strong className="text-neutral-700">95.2%</strong>
          </p>
        </div>

        {/* KPI 2: Active Alerts */}
        <div className="bg-white rounded-xl p-4 border border-neutral-200 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
              Active Alerts
            </span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <ShieldWarning size={18} weight="fill" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-bold text-neutral-900 tracking-tight">
              8
            </span>
            <span className="inline-flex items-center text-xs font-semibold text-amber-600">
              <ArrowDownRight size={14} weight="bold" />
              -2 so với qua
            </span>
          </div>
          <p className="text-[11px] text-neutral-500">
            <strong className="text-red-600">3 cảnh báo</strong> cần duyệt trong 30p
          </p>
        </div>

        {/* KPI 3: AI Accuracy */}
        <div className="bg-white rounded-xl p-4 border border-neutral-200 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
              AI Accuracy
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <CheckCircle size={18} weight="fill" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-bold text-neutral-900 tracking-tight">
              98.6%
            </span>
            <span className="inline-flex items-center text-xs font-semibold text-emerald-600">
              <ArrowUpRight size={14} weight="bold" />
              +0.4%
            </span>
          </div>
          <p className="text-[11px] text-neutral-500">
            Dựa trên kiểm định 500 mẫu
          </p>
        </div>

        {/* KPI 4: CSAT */}
        <div className="bg-white rounded-xl p-4 border border-neutral-200 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
              CSAT Score
            </span>
            <div className="w-8 h-8 rounded-lg bg-yellow-50 text-yellow-600 flex items-center justify-center">
              <Star size={18} weight="fill" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-bold text-neutral-900 tracking-tight">
              4.85<span className="text-xs font-normal text-neutral-400">/5.0</span>
            </span>
            <span className="inline-flex items-center text-xs font-semibold text-emerald-600">
              <ArrowUpRight size={14} weight="bold" />
              +0.12
            </span>
          </div>
          <p className="text-[11px] text-neutral-500">
            92% đánh giá 5 sao từ khách hàng
          </p>
        </div>
      </div>

      {/* 3. Khu vực Biểu đồ (Recharts) Chiều cao cố định h-[260px] */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Biểu đồ 1: Lưu lượng cuộc thoại theo giờ */}
        <div className="bg-white rounded-xl p-4 border border-neutral-200 shadow-2xs">
          <div className="flex items-center justify-between pb-3 border-b border-neutral-100 mb-3">
            <div>
              <h2 className="text-sm font-bold text-neutral-900">
                Lưu lượng hội thoại AI trong ngày
              </h2>
              <p className="text-[11px] text-neutral-500">
                Tổng cuộc thoại so với xử lý tự động thành công
              </p>
            </div>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-neutral-100 text-neutral-600">
              Hôm nay
            </span>
          </div>

          <div className="h-[250px] w-full">
            {isMounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={HOURLY_TRAFFIC_DATA}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorChats" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#285C4D" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#285C4D" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="colorAuto" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4C8DAE" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#4C8DAE" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" vertical={false} />
                  <XAxis dataKey="hour" tick={{ fontSize: 11, fill: "#737373" }} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#737373" }} tickLine={false} />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: "#FFFFFF",
                      borderRadius: "10px",
                      border: "1px solid #E5E5E5",
                      fontSize: "12px",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="chats"
                    name="Tổng cuộc thoại"
                    stroke="#285C4D"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorChats)"
                  />
                  <Area
                    type="monotone"
                    dataKey="automated"
                    name="AI tự xử lý"
                    stroke="#4C8DAE"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorAuto)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full flex items-center justify-center text-xs text-neutral-400">
                Đang tải dữ liệu biểu đồ...
              </div>
            )}
          </div>
        </div>

        {/* Biểu đồ 2: Cảnh báo theo mức độ rủi ro tuần qua */}
        <div className="bg-white rounded-xl p-4 border border-neutral-200 shadow-2xs">
          <div className="flex items-center justify-between pb-3 border-b border-neutral-100 mb-3">
            <div>
              <h2 className="text-sm font-bold text-neutral-900">
                Phân bố mức độ cảnh báo (7 ngày)
              </h2>
              <p className="text-[11px] text-neutral-500">
                Thống kê cảnh báo theo phân loại rủi ro
              </p>
            </div>
            <div className="flex items-center gap-3 text-[10px] text-neutral-600">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-xs bg-[#DC2626]" /> Cao
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-xs bg-[#D97706]" /> Trung bình
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-xs bg-[#285C4D]" /> Thấp
              </span>
            </div>
          </div>

          <div className="h-[250px] w-full">
            {isMounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={ALERT_SEVERITY_DATA}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" vertical={false} />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#737373" }} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#737373" }} tickLine={false} />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: "#FFFFFF",
                      borderRadius: "10px",
                      border: "1px solid #E5E5E5",
                      fontSize: "12px",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
                    }}
                  />
                  <Bar dataKey="high" name="Rủi ro Cao" fill="#DC2626" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="medium" name="Rủi ro Trung bình" fill="#D97706" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="low" name="Rủi ro Thấp" fill="#285C4D" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full flex items-center justify-center text-xs text-neutral-400">
                Đang tải dữ liệu biểu đồ...
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 4. Bảng Dữ Liệu Cảnh Báo Gần Đây: Table với padding nhỏ px-2 py-3, font text-sm */}
      <div className="bg-white rounded-xl border border-neutral-200 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-neutral-200 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-neutral-900">
              Danh sách cảnh báo mới nhất
            </h2>
            <p className="text-[11px] text-neutral-500">
              Tự động phát hiện bởi hệ thống giám sát giao dịch thời gian thực
            </p>
          </div>
          <Link
            href="/admin/alerts"
            className="text-xs font-semibold text-[#285C4D] hover:underline flex items-center gap-1"
          >
            Xem tất cả
            <CaretRight size={14} weight="bold" />
          </Link>
        </div>

        {/* Bọc bảng trong container overflow-x-auto theo docs/responsive-rules.md */}
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left text-sm text-neutral-800 border-collapse">
            <thead className="bg-neutral-50 border-b border-neutral-200 text-xs text-neutral-500 uppercase tracking-wider font-semibold">
              <tr>
                <th scope="col" className="px-3 py-2.5">
                  Mã ID
                </th>
                <th scope="col" className="px-3 py-2.5">
                  Khách hàng & Tài khoản
                </th>
                <th scope="col" className="px-3 py-2.5">
                  Nội dung cảnh báo
                </th>
                <th scope="col" className="px-3 py-2.5">
                  Mức độ
                </th>
                <th scope="col" className="px-3 py-2.5 hidden sm:table-cell">
                  Thời gian
                </th>
                <th scope="col" className="px-3 py-2.5 hidden md:table-cell">
                  Trạng thái
                </th>
                <th scope="col" className="px-3 py-2.5 text-right">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {RECENT_ALERTS_TABLE.map((alert) => (
                <tr
                  key={alert.id}
                  className="hover:bg-neutral-50/80 transition-colors"
                >
                  {/* Mã ID */}
                  <td className="px-3 py-3 font-mono text-xs font-bold text-neutral-900 whitespace-nowrap">
                    {alert.id}
                  </td>

                  {/* Khách hàng */}
                  <td className="px-3 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-neutral-100 text-neutral-600 flex items-center justify-center shrink-0">
                        <User size={13} />
                      </div>
                      <div>
                        <p className="font-semibold text-neutral-900 leading-tight">
                          {alert.customer}
                        </p>
                        <p className="text-[11px] text-neutral-400 font-mono">
                          {alert.account}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Nội dung cảnh báo */}
                  <td className="px-3 py-3 max-w-[280px]">
                    <p className="text-neutral-700 truncate text-xs" title={alert.title}>
                      {alert.title}
                    </p>
                  </td>

                  {/* Mức độ */}
                  <td className="px-3 py-3 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                        alert.severity === "high"
                          ? "bg-red-50 text-red-700 border border-red-200"
                          : alert.severity === "medium"
                          ? "bg-amber-50 text-amber-700 border border-amber-200"
                          : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      }`}
                    >
                      <Warning size={12} weight="fill" className="shrink-0" />
                      {alert.severityLabel}
                    </span>
                  </td>

                  {/* Thời gian */}
                  <td className="px-3 py-3 text-xs text-neutral-500 whitespace-nowrap hidden sm:table-cell">
                    {alert.time}
                  </td>

                  {/* Trạng thái */}
                  <td className="px-3 py-3 whitespace-nowrap hidden md:table-cell">
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-neutral-100 text-neutral-700">
                      {alert.status}
                    </span>
                  </td>

                  {/* Thao tác */}
                  <td className="px-3 py-3 text-right whitespace-nowrap">
                    <Link
                      href={`/admin/alerts?id=${alert.id}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-[#285C4D] bg-[#E8F0D9] hover:bg-[#DDEBCF] transition-colors"
                    >
                      <span>Xử lý</span>
                      <ArrowSquareOut size={12} weight="bold" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
