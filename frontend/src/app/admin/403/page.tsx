"use client";

import React from "react";
import Link from "next/link";
import { ShieldWarning, House, ArrowLeft, LockKey } from "@phosphor-icons/react";

export default function AdminForbiddenPage() {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center p-6 text-center select-none">
      {/* Icon khóa / khiên bảo vệ màu đỏ */}
      <div className="relative mb-5">
        <div className="w-20 h-20 rounded-3xl bg-red-50 text-red-600 flex items-center justify-center border border-red-200/90 shadow-sm ring-8 ring-red-50/60 animate-in zoom-in-95 duration-200">
          <ShieldWarning size={42} weight="fill" />
        </div>
        <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center ring-4 ring-white shadow-xs">
          <LockKey size={14} weight="bold" />
        </div>
      </div>

      {/* Badge phân loại lỗi */}
      <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-red-100 text-red-800 border border-red-200 mb-3">
        Lỗi 403 • Quyền hạn bị từ chối
      </span>

      {/* Tiêu đề & Mô tả theo yêu cầu */}
      <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight mb-2">
        Không có quyền truy cập
      </h1>

      <p className="text-sm sm:text-base text-neutral-600 max-w-md leading-relaxed mb-8">
        Bạn không có quyền truy cập vào trang này. Vui lòng liên hệ quản trị viên hoặc quay lại trang chủ.
      </p>

      {/* Nút Quay lại trang chủ */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <Link
          href="/admin/dashboard"
          className="inline-flex items-center gap-2.5 px-6 py-3 min-h-[46px] rounded-xl bg-[#285C4D] hover:bg-[#204A3E] text-white font-semibold text-sm transition-all shadow-sm hover:shadow-md cursor-pointer active:scale-[0.99]"
        >
          <House size={18} weight="bold" />
          <span>Quay lại trang chủ</span>
        </Link>

        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] rounded-xl border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-700 font-semibold text-sm transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} weight="bold" />
          <span>Về Customer Portal</span>
        </Link>
      </div>

      {/* Thông tin hỗ trợ */}
      <div className="mt-12 text-xs text-neutral-400">
        Mã lỗi: <strong className="font-mono text-neutral-600">ERR_RBAC_FORBIDDEN_403</strong> • VietDigiBank Security System
      </div>
    </div>
  );
}
