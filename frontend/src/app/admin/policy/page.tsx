"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  SlidersHorizontal,
  ShieldCheck,
  CheckCircle,
  Clock,
  PencilSimple,
  X,
  LockKey,
  CaretRight,
  Info,
  PaperPlaneTilt,
  Warning,
  ArrowsClockwise,
} from "@phosphor-icons/react";
import { useAuth } from "@/lib/auth-context";
import {
  apiClient,
  getToken,
  type PolicyParameterItem,
} from "@/lib/api-client";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { AdminOverviewCard } from "@/components/admin/admin-overview-card";
import { ADMIN_PAGE_CONFIG } from "@/lib/admin-page-config";

export default function PolicyConfigurationPage() {
  const { user, isLoading: isAuthLoading } = useAuth();
  const userRoles = user?.roles || [];

  // Phân quyền RBAC: CHỈ role system_admin mới được truy cập
  const isSystemAdmin = userRoles.includes("system_admin");
  const isCustomer = userRoles.includes("customer") && userRoles.length === 1;
  const dashboardHref = isCustomer ? "/dashboard" : "/admin/dashboard";

  // State chính: danh sách tham số, trạng thái loading, thông báo lỗi
  const [policies, setPolicies] = useState<PolicyParameterItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isForbidden, setIsForbidden] = useState<boolean>(false);

  // State Modal chỉnh sửa tham số
  const [editingParam, setEditingParam] = useState<PolicyParameterItem | null>(null);
  const [newValueInput, setNewValueInput] = useState("");
  const [reasonInput, setReasonInput] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  // Hàm gọi API lấy cấu hình chính sách từ Backend
  const fetchPolicies = useCallback(async () => {
    setLoading(true);
    setError(null);
    setIsForbidden(false);

    try {
      const token = getToken();
      const data = await apiClient.getPolicyConfig(token || undefined);
      setPolicies(data);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Không thể tải danh sách cấu hình chính sách từ máy chủ.";
      if (
        msg.includes("403") ||
        msg.toLowerCase().includes("forbidden") ||
        msg.toLowerCase().includes("từ chối")
      ) {
        setIsForbidden(true);
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // Gọi API trong useEffect khi đã xác thực xong và có quyền system_admin
  useEffect(() => {
    if (isAuthLoading || !isSystemAdmin) return;

    let cancelled = false;
    const token = getToken();

    apiClient
      .getPolicyConfig(token || undefined)
      .then((data) => {
        if (!cancelled) {
          setPolicies(data);
          setError(null);
          setIsForbidden(false);
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const msg =
          err instanceof Error
            ? err.message
            : "Không thể tải danh sách cấu hình chính sách từ máy chủ.";
        if (
          msg.includes("403") ||
          msg.toLowerCase().includes("forbidden") ||
          msg.toLowerCase().includes("từ chối")
        ) {
          setIsForbidden(true);
        } else {
          setError(msg);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isAuthLoading, isSystemAdmin]);

  // Mở Modal sửa tham số
  const handleOpenEditModal = (param: PolicyParameterItem) => {
    setEditingParam(param);
    setNewValueInput(param.pending_value || param.current_value);
    setReasonInput(param.pending_reason || "");
    setSubmitError(null);
  };

  // Đóng Modal
  const handleCloseModal = () => {
    if (isSubmitting) return;
    setEditingParam(null);
    setNewValueInput("");
    setReasonInput("");
    setSubmitError(null);
  };

  // Gửi yêu cầu thay đổi tham số lên Backend
  const handleSubmitApproval = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingParam) return;

    const trimmedValue = newValueInput.trim();
    const trimmedReason = reasonInput.trim();

    if (!trimmedValue) {
      setSubmitError("Vui lòng nhập giá trị mới đề xuất.");
      return;
    }
    if (!trimmedReason) {
      setSubmitError(
        "Vui lòng nhập lý do thay đổi để gửi cho Compliance phê duyệt."
      );
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const token = getToken();
      const response = await apiClient.updatePolicyConfig(
        {
          parameter_key: editingParam.parameter_key,
          new_value: trimmedValue,
          reason: trimmedReason,
        },
        token || undefined
      );

      // Cập nhật lại danh sách policies từ kết quả API trả về
      setPolicies((prev) =>
        prev.map((item) => {
          if (item.parameter_key === editingParam.parameter_key) {
            if (response.parameter) {
              return response.parameter;
            }
            return {
              ...item,
              status: "pending_approval",
              pending_value: trimmedValue,
              pending_reason: trimmedReason,
              submitted_by: user?.fullName || user?.username || "System Admin",
            };
          }
          return item;
        })
      );

      setIsSubmitting(false);
      setEditingParam(null);
      setNewValueInput("");
      setReasonInput("");
      setNotification(
        response.message ||
          "Yêu cầu thay đổi đã được gửi đến Compliance để phê duyệt"
      );
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Đã xảy ra lỗi khi gửi yêu cầu thay đổi tham số.";
      if (
        msg.includes("403") ||
        msg.toLowerCase().includes("forbidden") ||
        msg.toLowerCase().includes("từ chối")
      ) {
        setIsForbidden(true);
        setEditingParam(null);
      } else {
        setSubmitError(msg);
      }
      setIsSubmitting(false);
    }
  };

  // -------------------------------------------------------------
  // TRẠNG THÁI ĐANG KIỂM TRA QUYỀN (AUTH LOADING)
  // -------------------------------------------------------------
  if (isAuthLoading) {
    return (
      <div className="space-y-5">
        <Skeleton className="h-14 w-full rounded-xl" />
        <Card>
          <CardContent className="p-6 space-y-3">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  // -------------------------------------------------------------
  // TRƯỜNG HỢP 403: Không có quyền truy cập (Không phải system_admin)
  // -------------------------------------------------------------
  if (!isSystemAdmin || isForbidden) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <Card className="max-w-md w-full border-red-200/80 shadow-sm">
          <CardContent className="pt-8 pb-7 px-6 flex flex-col items-center">
            <div className="w-16 h-16 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mb-4 border border-red-200 shadow-2xs">
              <LockKey size={36} weight="fill" />
            </div>
            <Badge variant="destructive" className="uppercase tracking-wider mb-3">
              Lỗi 403 • Từ chối quyền truy cập
            </Badge>
            <h1 className="text-xl font-bold text-neutral-900 tracking-tight mb-2">
              Không có quyền cấu hình Chính sách
            </h1>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-6">
              Trang <strong>Cấu hình Chính sách (Policy Configuration)</strong> chỉ dành riêng cho{" "}
              <strong>Quản trị Hệ thống (System Admin)</strong>. Tài khoản hiện tại không có quyền xem hoặc điều chỉnh các tham số vận hành lõi.
            </p>
            <Button
              asChild
              className="bg-[#285C4D] hover:bg-[#204A3E] text-white rounded-xl px-5 py-2.5 h-auto text-xs font-semibold"
            >
              <Link href={dashboardHref}>
                <span>Quay về Dashboard</span>
                <CaretRight size={14} weight="bold" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // -------------------------------------------------------------
  // GIAO DIỆN CHÍNH (SYSTEM ADMIN)
  // -------------------------------------------------------------
  return (
    <div className="space-y-4">
      <AdminOverviewCard
        userName={user?.fullName}
        pageTitle={ADMIN_PAGE_CONFIG["/admin/policy"].title}
        pageDescription={ADMIN_PAGE_CONFIG["/admin/policy"].description}
        actions={
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={fetchPolicies}
            disabled={loading}
            className="rounded-lg border-neutral-300 text-xs text-neutral-700 hover:bg-neutral-100"
          >
            <ArrowsClockwise size={14} weight="bold" className={loading ? "animate-spin" : ""} />
            <span>Làm mới</span>
          </Button>
        }
      />
      {/* 1. Header Trang */}
      <div className="hidden flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-neutral-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
            Cấu hình Chính sách & Tham số AI
          </h1>
          <p className="text-xs text-neutral-500 mt-0.5">
            Quản trị các ngưỡng tham số nghiệp vụ, rủi ro và điều kiện tín dụng kết nối trực tiếp Backend API.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="default" className="px-3 py-1 text-xs">
            <ShieldCheck size={14} weight="fill" />
            <span>Quyền System Admin</span>
          </Badge>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={fetchPolicies}
            disabled={loading}
            className="rounded-xl text-xs border-neutral-300 text-neutral-700 hover:bg-neutral-100 cursor-pointer"
          >
            <ArrowsClockwise
              size={14}
              weight="bold"
              className={loading ? "animate-spin" : ""}
            />
            <span>Làm mới</span>
          </Button>
        </div>
      </div>

      {/* Thông báo Thành công khi gửi yêu cầu thay đổi */}
      {notification && (
        <Card className="border-emerald-200 bg-emerald-50 text-emerald-800 animate-in fade-in slide-in-from-top-2 duration-200">
          <CardContent className="p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs font-semibold">
              <CheckCircle
                size={18}
                weight="fill"
                className="text-emerald-600 shrink-0"
              />
              <span>{notification}</span>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              onClick={() => setNotification(null)}
              className="text-emerald-700 hover:text-emerald-900 hover:bg-emerald-100"
            >
              <X size={15} weight="bold" />
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Trạng thái Lỗi khi gọi API */}
      {error && (
        <Card className="border-red-200 bg-red-50 text-red-800">
          <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-2.5 text-xs">
              <Warning
                size={18}
                weight="fill"
                className="text-red-600 shrink-0 mt-0.5 sm:mt-0"
              />
              <div>
                <p className="font-bold">Không thể tải cấu hình chính sách</p>
                <p className="text-red-700 mt-0.5">{error}</p>
              </div>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={fetchPolicies}
              className="border-red-300 bg-white text-red-700 hover:bg-red-100 rounded-xl text-xs font-semibold shrink-0 cursor-pointer"
            >
              <ArrowsClockwise size={14} weight="bold" />
              <span>Thử lại</span>
            </Button>
          </CardContent>
        </Card>
      )}

      {/* 2. Bảng Tham Số Chính Sách */}
      <Card className="overflow-hidden">
        <CardHeader className="border-b border-neutral-100 bg-neutral-50/70 py-4 px-5 flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle className="text-sm font-bold text-neutral-900">
              Danh sách Tham số Chính sách
            </CardTitle>
            <CardDescription className="text-xs mt-0.5">
              Mọi thay đổi đều phải trải qua quy trình phê duyệt từ bộ phận Tuân thủ (Compliance).
            </CardDescription>
          </div>
          {!loading && !error && (
            <Badge variant="secondary" className="text-xs">
              {policies.length} tham số
            </Badge>
          )}
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto w-full">
            <table className="w-full text-left text-sm text-neutral-800 border-collapse">
              <thead className="bg-neutral-50 border-b border-neutral-200 text-xs text-neutral-500 uppercase tracking-wider font-semibold">
                <tr>
                  <th scope="col" className="px-4 py-3">
                    Tên tham số
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Giá trị hiện tại
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Trạng thái
                  </th>
                  <th scope="col" className="px-4 py-3 hidden sm:table-cell">
                    Phiên bản
                  </th>
                  <th scope="col" className="px-4 py-3 text-right">
                    Hành động
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 text-xs">
                {loading ? (
                  /* Loading Skeleton Rows */
                  Array.from({ length: 6 }).map((_, idx) => (
                    <tr key={`skeleton-${idx}`}>
                      <td className="px-4 py-4 space-y-1.5">
                        <Skeleton className="h-4 w-40" />
                        <Skeleton className="h-3 w-28" />
                      </td>
                      <td className="px-4 py-4">
                        <Skeleton className="h-5 w-20" />
                      </td>
                      <td className="px-4 py-4">
                        <Skeleton className="h-5 w-24 rounded-full" />
                      </td>
                      <td className="px-4 py-4 hidden sm:table-cell">
                        <Skeleton className="h-4 w-16" />
                      </td>
                      <td className="px-4 py-4 text-right">
                        <Skeleton className="h-8 w-16 ml-auto rounded-lg" />
                      </td>
                    </tr>
                  ))
                ) : policies.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-10 text-center text-xs text-neutral-400"
                    >
                      {error
                        ? "Không có dữ liệu do lỗi kết nối máy chủ."
                        : "Chưa có tham số chính sách nào được cấu hình."}
                    </td>
                  </tr>
                ) : (
                  policies.map((param) => (
                    <tr
                      key={param.parameter_key}
                      className="hover:bg-neutral-50/80 transition-colors"
                    >
                      {/* Cột 1: Tên tham số */}
                      <td className="px-4 py-3.5 max-w-[320px]">
                        <p className="font-bold text-neutral-900 text-xs leading-tight">
                          {param.name}
                        </p>
                        <p className="font-mono text-[11px] text-neutral-400 mt-0.5">
                          {param.parameter_key}
                        </p>
                        {param.description && (
                          <p
                            className="text-[11px] text-neutral-500 mt-1 line-clamp-1"
                            title={param.description}
                          >
                            {param.description}
                          </p>
                        )}
                      </td>

                      {/* Cột 2: Giá trị hiện tại */}
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span className="font-bold text-sm text-neutral-900 font-mono">
                          {param.current_value}
                        </span>
                        {param.status === "pending_approval" &&
                          param.pending_value && (
                            <p className="text-[11px] text-amber-700 font-semibold mt-0.5">
                              Đề xuất mới: {param.pending_value}
                            </p>
                          )}
                      </td>

                      {/* Cột 3: Trạng thái (Đang hiệu lực / Chờ duyệt) */}
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        {param.status === "active" ? (
                          <Badge variant="success">
                            <CheckCircle
                              size={12}
                              weight="fill"
                              className="shrink-0"
                            />
                            <span>Đang hiệu lực</span>
                          </Badge>
                        ) : (
                          <Badge variant="warning">
                            <Clock
                              size={12}
                              weight="fill"
                              className="shrink-0"
                            />
                            <span>Chờ duyệt</span>
                          </Badge>
                        )}
                      </td>

                      {/* Cột 4: Phiên bản */}
                      <td className="px-4 py-3.5 whitespace-nowrap text-neutral-500 hidden sm:table-cell">
                        <span className="font-mono font-semibold text-neutral-700">
                          {param.version}
                        </span>
                        {param.last_updated && (
                          <span className="block text-[10px] text-neutral-400 mt-0.5">
                            {param.last_updated}
                          </span>
                        )}
                      </td>

                      {/* Cột 5: Hành động */}
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          onClick={() => handleOpenEditModal(param)}
                          className="rounded-xl text-xs font-semibold text-[#285C4D] bg-[#E8F0D9] hover:bg-[#DDEBCF] cursor-pointer"
                        >
                          <PencilSimple size={13} weight="bold" />
                          <span>Sửa</span>
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* 3. MODAL SỬA THAM SỐ & GỬI DUYỆT COMPLIANCE */}
      {editingParam && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <Card className="w-full max-w-lg rounded-2xl shadow-xl border-neutral-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between bg-neutral-50">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#E8F0D9] text-[#285C4D] flex items-center justify-center">
                  <SlidersHorizontal size={20} weight="fill" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-neutral-900 leading-tight">
                    Cập nhật Tham số Chính sách
                  </h3>
                  <p className="text-[11px] font-mono text-neutral-500">
                    {editingParam.parameter_key} • {editingParam.version}
                  </p>
                </div>
              </div>

              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={handleCloseModal}
                disabled={isSubmitting}
                className="text-neutral-400 hover:text-neutral-700"
              >
                <X size={18} weight="bold" />
              </Button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSubmitApproval} className="p-5 space-y-4 text-xs">
              {/* Thông tin tham số hiện tại */}
              <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-neutral-500">Tên tham số:</span>
                  <span className="font-bold text-neutral-900 text-right">
                    {editingParam.name}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-neutral-500">Giá trị hiện tại:</span>
                  <span className="font-mono font-bold text-neutral-900 text-sm">
                    {editingParam.current_value}
                  </span>
                </div>
                {editingParam.description && (
                  <p className="text-[11px] text-neutral-600 pt-1.5 border-t border-neutral-200/60">
                    {editingParam.description}
                  </p>
                )}
              </div>

              {/* Thông tin nếu đang chờ duyệt */}
              {editingParam.status === "pending_approval" &&
                editingParam.pending_value && (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 space-y-1 text-[11px]">
                    <p className="font-bold flex items-center gap-1.5">
                      <Warning size={14} weight="fill" />
                      Tham số này đang có đề xuất chờ duyệt:
                    </p>
                    <p>
                      Giá trị đề xuất:{" "}
                      <strong>{editingParam.pending_value}</strong>
                    </p>
                    {editingParam.pending_reason && (
                      <p className="text-amber-700 italic">
                        &ldquo;{editingParam.pending_reason}&rdquo;
                      </p>
                    )}
                  </div>
                )}

              {/* Lỗi khi gửi */}
              {submitError && (
                <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 font-medium flex items-center gap-2 text-[11px]">
                  <Warning size={15} weight="fill" className="shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

              {/* Input Giá trị mới */}
              <div className="space-y-1.5">
                <label className="font-bold text-neutral-800 block text-xs">
                  Giá trị mới đề xuất
                  {editingParam.unit ? ` (${editingParam.unit})` : ""}:
                </label>
                <input
                  type="text"
                  required
                  value={newValueInput}
                  onChange={(e) => setNewValueInput(e.target.value)}
                  placeholder={`Nhập giá trị mới (VD: ${editingParam.current_value})`}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-neutral-900 text-sm font-semibold focus:border-[#285C4D] focus:ring-2 focus:ring-[#285C4D]/20 focus:outline-none"
                />
              </div>

              {/* Input Lý do thay đổi */}
              <div className="space-y-1.5">
                <label className="font-bold text-neutral-800 block text-xs">
                  Lý do thay đổi (Bắt buộc):
                </label>
                <textarea
                  rows={3}
                  required
                  value={reasonInput}
                  onChange={(e) => setReasonInput(e.target.value)}
                  placeholder="Ghi rõ lý do điều chỉnh hoặc căn cứ nghiệp vụ để Compliance phê duyệt..."
                  className="w-full p-3 rounded-xl border border-neutral-300 bg-white text-neutral-900 text-xs focus:border-[#285C4D] focus:ring-2 focus:ring-[#285C4D]/20 focus:outline-none placeholder:text-neutral-400"
                />
              </div>

              {/* Lưu ý quy trình duyệt */}
              <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 text-[11px] flex items-start gap-2">
                <Info
                  size={16}
                  weight="fill"
                  className="shrink-0 text-blue-600 mt-0.5"
                />
                <span>
                  Khi gửi, hệ thống sẽ tạo phiên bản mới với trạng thái{" "}
                  <strong>Chờ duyệt</strong> để bộ phận Tuân thủ (Compliance)
                  xem xét phê duyệt.
                </span>
              </div>

              {/* Modal Actions */}
              <div className="pt-2 border-t border-neutral-200 flex items-center justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCloseModal}
                  disabled={isSubmitting}
                  className="rounded-xl border-neutral-300 text-neutral-700 font-semibold hover:bg-neutral-100 h-9 px-4 cursor-pointer"
                >
                  Hủy bỏ
                </Button>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-xl bg-[#285C4D] hover:bg-[#204A3E] text-white font-semibold h-9 px-4 cursor-pointer"
                >
                  <PaperPlaneTilt size={14} weight="bold" />
                  <span>{isSubmitting ? "Đang gửi..." : "Gửi yêu cầu"}</span>
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}
