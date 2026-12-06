"use client";

import React from "react";
import Link from "next/link";
import {
  Bank,
  MagnifyingGlass,
  House,
  ShieldCheck,
  ChatCircleDots,
  ArrowRight,
} from "@phosphor-icons/react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FBFCF8] flex flex-col justify-between font-sans text-neutral-900 selection:bg-[#DDEBCF] selection:text-[#285C4D]">
      {/* Top Navbar Header */}
      <header className="h-16 md:h-[72px] px-6 border-b border-neutral-200/80 bg-white/80 backdrop-blur-md flex items-center justify-between sticky top-0 z-20">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#285C4D] text-white flex items-center justify-center shadow-xs">
            <Bank size={20} weight="fill" />
          </div>
          <span className="font-bold text-lg tracking-tight text-neutral-900">
            VietDigi<span className="text-[#285C4D]">Bank</span>
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-xs font-semibold px-3.5 py-1.5 rounded-lg text-neutral-700 hover:text-[#285C4D] hover:bg-neutral-100 transition-colors"
          >
            Đăng nhập
          </Link>
          <Link
            href="/dashboard"
            className="text-xs font-semibold px-3.5 py-1.5 rounded-lg bg-[#285C4D] text-white hover:bg-[#204A3E] transition-colors shadow-xs"
          >
            Vào ứng dụng
          </Link>
        </div>
      </header>

      {/* Main 404 Hero Section */}
      <main className="flex-1 flex items-center justify-center p-6 my-8">
        <div className="max-w-md w-full text-center space-y-6">
          {/* Badge & Number */}
          <div className="relative inline-block mx-auto">
            <div className="w-24 h-24 rounded-3xl bg-[#E8F0D9] text-[#285C4D] flex items-center justify-center mx-auto shadow-inner border border-[#285C4D]/15">
              <MagnifyingGlass size={48} weight="duotone" />
            </div>
            <span className="absolute -bottom-2 -right-2 px-2.5 py-0.5 rounded-full text-xs font-black bg-[#A43F35] text-white shadow-xs">
              404
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-neutral-900">
              Không tìm thấy trang
            </h1>
            <p className="text-sm text-neutral-500 leading-relaxed px-2">
              Đường dẫn bạn truy cập không tồn tại, đã bị đổi tên hoặc tạm thời không khả dụng trên hệ thống VietDigiBank.
            </p>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/dashboard"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#285C4D] hover:bg-[#204A3E] text-white text-sm font-semibold shadow-sm transition-all"
            >
              <House size={18} weight="fill" />
              <span>Về Trang chủ</span>
            </Link>
            <Link
              href="/admin/dashboard"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-700 text-sm font-semibold transition-all shadow-xs"
            >
              <ShieldCheck size={18} weight="bold" />
              <span>Admin Portal</span>
            </Link>
          </div>

          {/* Quick Helpful Links */}
          <div className="pt-6 border-t border-neutral-200/60">
            <p className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider mb-3">
              Các lối tắt tiện ích
            </p>
            <div className="grid grid-cols-2 gap-2 text-left">
              <Link
                href="/chat"
                className="p-3 rounded-xl bg-white border border-neutral-200/70 hover:border-[#285C4D]/40 hover:bg-[#285C4D]/5 transition-all group flex items-center justify-between"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <ChatCircleDots size={18} className="text-[#285C4D] shrink-0" />
                  <span className="text-xs font-medium text-neutral-800 truncate">Hỏi đáp AI</span>
                </div>
                <ArrowRight size={13} className="text-neutral-400 group-hover:text-[#285C4D] group-hover:translate-x-0.5 transition-all" />
              </Link>
              <Link
                href="/spending"
                className="p-3 rounded-xl bg-white border border-neutral-200/70 hover:border-[#285C4D]/40 hover:bg-[#285C4D]/5 transition-all group flex items-center justify-between"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Bank size={18} className="text-[#285C4D] shrink-0" />
                  <span className="text-xs font-medium text-neutral-800 truncate">Chi tiêu</span>
                </div>
                <ArrowRight size={13} className="text-neutral-400 group-hover:text-[#285C4D] group-hover:translate-x-0.5 transition-all" />
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-xs text-neutral-400 border-t border-neutral-200/60 bg-white/50">
        © 2026 VietDigiBank. Mọi quyền được bảo lưu. Hotline: 1900 8888
      </footer>
    </div>
  );
}
