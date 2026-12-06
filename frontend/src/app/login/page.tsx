"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "motion/react";
import {
  User,
  Lock,
  Eye,
  EyeSlash,
  CircleNotch,
  Warning,
  Bank,
  CheckCircle,
  ArrowRight,
  CaretLeft,
  UserPlus,
} from "@phosphor-icons/react";
import { useAuth } from "@/lib/auth-context";
import { getUserByUsername, Role, type MockUser } from "@/lib/mock-accounts";
import { apiClient } from "@/lib/api-client";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  // State Tabs
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");

  // State form
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Xử lý gửi form đăng nhập
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedUsername = username.trim();

    if (!trimmedUsername) {
      setErrorMessage("Vui lòng nhập tên đăng nhập.");
      return;
    }
    if (!password) {
      setErrorMessage("Vui lòng nhập mật khẩu.");
      return;
    }

    setIsLoading(true);

    // =========================================================================
    // 1. CHẾ ĐỘ GỌI API THẬT (Khi NEXT_PUBLIC_USE_MOCK === "false")
    // =========================================================================
    if (process.env.NEXT_PUBLIC_USE_MOCK === "false") {
      try {
        const authData = await apiClient.login(trimmedUsername, password);
        apiClient.setToken(authData.access_token);

        // Chuẩn hóa role từ API sang mảng Role của hệ thống frontend
        const parsedRoles: Role[] = authData.role
          .split(",")
          .map((r) => r.trim())
          .filter((r): r is Role =>
            ["customer", "ops", "compliance", "system_admin"].includes(r)
          );

        const backendUser: MockUser = {
          id: `usr_${authData.username}`,
          username: authData.username,
          fullName: authData.full_name,
          email: authData.email,
          roles: parsedRoles.length > 0 ? parsedRoles : ["customer"],
        };

        // Lưu thông tin vào Auth Context & LocalStorage
        login(backendUser);

        // Phân quyền chuyển hướng
        if (parsedRoles.includes("customer")) {
          router.push("/dashboard");
        } else {
          router.push("/admin/dashboard");
        }
      } catch (err: unknown) {
        const message =
          err instanceof Error
            ? err.message
            : "Tên đăng nhập hoặc mật khẩu không chính xác.";
        setErrorMessage(message);
      } finally {
        setIsLoading(false);
      }
      return;
    }

    // =========================================================================
    // 2. CHẾ ĐỘ MOCK DATA (Khi NEXT_PUBLIC_USE_MOCK === "true")
    // =========================================================================
    setTimeout(() => {
      const matchedUser = getUserByUsername(trimmedUsername);

      if (!matchedUser || matchedUser.password !== password) {
        setIsLoading(false);
        setErrorMessage("Tên đăng nhập hoặc mật khẩu không chính xác.");
        return;
      }

      // Lưu thông tin vào Auth Context & LocalStorage
      login(matchedUser);

      // Phân quyền chuyển hướng
      if (matchedUser.roles.includes("customer")) {
        router.push("/dashboard");
      } else if (
        matchedUser.roles.some((r) =>
          ["ops", "compliance", "system_admin"].includes(r)
        )
      ) {
        router.push("/admin/dashboard");
      } else {
        router.push("/dashboard");
      }
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-[#FBFCF8] text-neutral-900 font-sans selection:bg-[#DDEBCF] selection:text-[#285C4D]">
      {/* ========================================================
          1. PHẦN BÊN TRÁI (VISUAL SIDE) - Chỉ hiển thị trên Desktop
         ======================================================== */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[#285C4D] flex-col justify-between p-10 xl:p-14 text-white shadow-2xl z-20">
        {/* Nền hiệu ứng chuyển động lơ lửng */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            animate={{ y: [0, -22, 0], x: [0, 15, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="w-80 h-80 rounded-full bg-[#DDEBCF]/10 blur-3xl absolute -top-10 -left-10"
          />
          <motion.div
            animate={{ y: [0, 25, 0], x: [0, -18, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="w-96 h-96 rounded-full bg-[#1A3B31]/70 blur-2xl absolute -bottom-16 -right-16"
          />
          <motion.div
            animate={{ scale: [0.96, 1.04, 0.96], opacity: [0.15, 0.3, 0.15] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="w-64 h-64 rounded-full border border-[#DDEBCF]/30 absolute top-1/3 left-1/4"
          />

          {[
            { top: "18%", left: "20%", size: "w-3 h-3", delay: 0, duration: 6 },
            { top: "32%", left: "78%", size: "w-2.5 h-2.5", delay: 1.2, duration: 7 },
            { top: "62%", left: "16%", size: "w-3.5 h-3.5", delay: 0.6, duration: 8 },
            { top: "76%", left: "72%", size: "w-2 h-2", delay: 2, duration: 6.5 },
            { top: "48%", left: "84%", size: "w-3 h-3", delay: 1, duration: 7.5 },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              style={{ top: item.top, left: item.left }}
              animate={{ y: [0, -18, 0], opacity: [0.35, 0.85, 0.35] }}
              transition={{ duration: item.duration, repeat: Infinity, delay: item.delay, ease: "easeInOut" }}
              className={`absolute rounded-full bg-[#DDEBCF]/50 ${item.size}`}
            />
          ))}
        </div>

        {/* Brand Header */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white text-[#285C4D] flex items-center justify-center shadow-xs">
            <Bank size={24} weight="fill" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg tracking-tight text-white">
              VietDigi<span className="text-[#DDEBCF]">Bank</span>
            </span>
            <span className="text-[10px] font-semibold tracking-wider uppercase text-[#DDEBCF]/90">
              Ngân hàng số cá nhân
            </span>
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-md space-y-6 my-auto">
          <motion.div
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-[#DDEBCF]"
          >
            <Bank size={32} weight="fill" />
          </motion.div>

          <div className="space-y-3">
            <h2 className="text-2xl xl:text-3xl font-extrabold text-white tracking-tight leading-snug">
              Quản lý tài chính đơn giản cùng trợ lý AI
            </h2>
            <p className="text-sm text-neutral-200 leading-relaxed">
              Theo dõi chi tiêu, nhận cảnh báo giao dịch lạ và giải đáp thắc mắc tài chính bất cứ khi nào bạn cần.
            </p>
          </div>

          <div className="space-y-2.5 pt-1">
            {[
              "Hỏi đáp nhanh số dư và hạn mức chi tiêu",
              "Cảnh báo sớm khi có giao dịch bất thường",
              "Kế hoạch tích lũy rõ ràng, dễ theo dõi",
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-2.5 text-xs text-neutral-100">
                <CheckCircle size={16} weight="fill" className="text-[#DDEBCF] shrink-0" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Info */}
        <div className="relative z-10 flex items-center justify-between text-xs text-neutral-300 pt-4 border-t border-white/10">
          <span>Hỗ trợ: 1900 8888</span>
          <span>© 2026 VietDigiBank</span>
        </div>
      </div>

      {/* ========================================================
          2. PHẦN BÊN PHẢI (FORM SIDE)
         ======================================================== */}
      <div className="relative w-full lg:w-1/2 min-h-screen flex flex-col p-6 sm:p-8 bg-[#FBFCF8] overflow-hidden">
        
        {/* Glow hiệu ứng nổi bật phía sau Form */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#285C4D]/5 blur-[100px] rounded-full pointer-events-none z-0" />

        {/* Nút Quay lại trang chủ */}
        <div className="absolute top-6 left-6 sm:top-8 sm:left-8 z-50">
          <Link 
            href="/" 
            className="relative z-50 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold text-neutral-500 hover:text-[#285C4D] hover:bg-white transition-colors focus:outline-none shadow-sm border border-transparent hover:border-neutral-200"
          >
            <CaretLeft size={16} weight="bold" />
            <span>Trang chủ</span>
          </Link>
        </div>

        {/* Khu vực Form căn giữa */}
        <div className="flex-1 flex items-center justify-center w-full mt-16 sm:mt-0 z-10">
          <div className="w-full max-w-[440px]">
            
            {/* Logo trên Mobile */}
            <div className="lg:hidden flex items-center justify-center gap-2.5 mb-8">
              <div className="w-10 h-10 rounded-xl bg-[#285C4D] text-white flex items-center justify-center shadow-xs">
                <Bank size={22} weight="fill" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg tracking-tight text-neutral-900">
                  VietDigi<span className="text-[#285C4D]">Bank</span>
                </span>
                <span className="text-[10px] font-semibold tracking-wider uppercase text-neutral-500">
                  Ngân hàng số cá nhân
                </span>
              </div>
            </div>

            {/* THẺ CARD TRẮNG CHỨA FORM (Thiết kế to và nổi bật hơn) */}
            <div className="bg-white/95 backdrop-blur-xl rounded-[2rem] p-8 sm:p-10 shadow-2xl shadow-[#285C4D]/15 border border-white/50 ring-1 ring-black/5">
              
              {/* ====== TAB: ĐĂNG NHẬP ====== */}
              {activeTab === "login" && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  className="space-y-7"
                >
                  <div className="space-y-2 text-center">
                    <h1 className="text-3xl font-extrabold text-neutral-900 tracking-tight">Chào mừng trở lại</h1>
                    <p className="text-sm text-neutral-500">Vui lòng đăng nhập để tiếp tục</p>
                  </div>

                  {errorMessage && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-[13px] font-medium flex items-center gap-2 animate-in fade-in duration-300">
                      <Warning size={16} weight="fill" className="shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <form onSubmit={handleLoginSubmit} className="space-y-5">
                    {/* Username */}
                    <div className="space-y-1.5">
                      <label htmlFor="login-username" className="text-[13px] font-semibold text-neutral-700 block">Tài khoản</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
                          <User size={18} />
                        </div>
                        <input
                          id="login-username"
                          type="text"
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          placeholder="Nhập tên đăng nhập"
                          disabled={isLoading}
                          autoComplete="username"
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-900 text-sm font-medium focus:bg-white focus:border-[#285C4D] focus:ring-4 focus:ring-[#285C4D]/10 focus:outline-none transition-all placeholder:text-neutral-400"
                        />
                      </div>
                    </div>

                    {/* Password */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <label htmlFor="login-password" className="text-[13px] font-semibold text-neutral-700 block">Mật khẩu</label>
                        <a href="#" className="text-[11px] font-semibold text-[#285C4D] hover:underline focus:outline-none">Quên mật khẩu?</a>
                      </div>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
                          <Lock size={18} />
                        </div>
                        <input
                          id="login-password"
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Nhập mật khẩu"
                          disabled={isLoading}
                          autoComplete="current-password"
                          className="w-full pl-10 pr-11 py-3 rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-900 text-sm font-medium focus:bg-white focus:border-[#285C4D] focus:ring-4 focus:ring-[#285C4D]/10 focus:outline-none transition-all placeholder:text-neutral-400"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-neutral-400 hover:text-neutral-700 transition-colors focus:outline-none"
                          aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                        >
                          {showPassword ? <EyeSlash size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                    </div>

                    {/* Nút Đăng nhập */}
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full mt-4 py-3.5 px-4 bg-[#285C4D] hover:bg-[#204A3E] text-white text-sm font-bold rounded-xl shadow-lg shadow-[#285C4D]/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#285C4D]"
                    >
                      {isLoading ? (
                        <>
                          <CircleNotch size={18} className="animate-spin" />
                          <span>Đang xử lý...</span>
                        </>
                      ) : (
                        <>
                          <span>Đăng nhập ngay</span>
                          <ArrowRight size={16} weight="bold" />
                        </>
                      )}
                    </button>
                  </form>

                  {/* Khối Chuyển đổi Sang Đăng ký */}
                  <div className="pt-2 flex items-center justify-center gap-1.5 text-[13px] text-neutral-600">
                    <span>Chưa có tài khoản?</span>
                    <button 
                      type="button" 
                      onClick={() => setActiveTab("register")}
                      className="font-bold text-[#285C4D] hover:underline focus:outline-none"
                    >
                      Đăng ký ngay
                    </button>
                  </div>
                </motion.div>
              )}

              {/* ====== TAB: ĐĂNG KÝ ====== */}
              {activeTab === "register" && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  className="text-center space-y-7 py-4"
                >
                  <div className="w-20 h-20 bg-[#E8F0D9] text-[#285C4D] rounded-full flex items-center justify-center mx-auto shadow-inner">
                    <UserPlus size={36} weight="fill" />
                  </div>
                  
                  <div className="space-y-3">
                    <h3 className="text-2xl font-extrabold text-neutral-900 tracking-tight">Mở tài khoản mới</h3>
                    <p className="text-sm text-neutral-600 leading-relaxed px-4">
                      Vui lòng đến quầy giao dịch gần nhất hoặc định danh eKYC qua ứng dụng di động để đảm bảo an toàn.
                    </p>
                  </div>
                  
                  <div className="py-4 my-2 border-y border-neutral-100">
                    <p className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-2">Tổng đài hỗ trợ 24/7</p>
                    <p className="text-3xl font-black text-[#285C4D] tracking-tight">1900 8888</p>
                  </div>

                  {/* Khối Chuyển đổi Sang Đăng nhập */}
                  <div className="pt-2 flex items-center justify-center gap-1.5 text-[13px] text-neutral-600">
                    <span>Đã có tài khoản?</span>
                    <button 
                      type="button" 
                      onClick={() => setActiveTab("login")}
                      className="font-bold text-[#285C4D] hover:underline focus:outline-none"
                    >
                      Đăng nhập
                    </button>
                  </div>
                </motion.div>
              )}

            </div>
            
            {/* Footer Form */}
            <p className="text-center text-xs text-neutral-400 mt-8 relative z-10">
              Được bảo mật bởi hệ thống mã hóa đầu cuối.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}