import type { ReactNode } from "react";
import { CheckCircle } from "@phosphor-icons/react";

interface AdminOverviewCardProps {
  userName?: string;
  pageTitle?: string;
  pageDescription?: string;
  actions?: ReactNode;
}

/** Shared summary panel for all admin workspaces. */
export function AdminOverviewCard({
  userName,
  pageTitle = "Tổng quan Vận hành & Giám sát",
  pageDescription = "Dữ liệu hệ thống theo quyền hạn của [User]",
  actions,
}: AdminOverviewCardProps) {
  const resolvedDescription = pageDescription.replace("[User]", userName || "Quản trị viên");

  return (
    <section className="rounded-lg border border-neutral-200 bg-gradient-to-br from-white to-neutral-50 p-4 shadow-2xs transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-sm sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
            {pageTitle}
          </h2>
          <p className="mt-1 text-xs text-neutral-600">
            {resolvedDescription}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
            <CheckCircle size={15} weight="fill" aria-hidden="true" />
            Hệ thống AI ổn định
          </span>
          {actions}
        </div>
      </div>
    </section>
  );
}
