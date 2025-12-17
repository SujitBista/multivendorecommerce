"use client";

import classNames from "classnames";

type StatusBadgeProps = {
  status: string;
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const palette: Record<string, string> = {
    Pending: "bg-amber-50 text-amber-700 border-amber-200",
    PendingReview: "bg-amber-50 text-amber-700 border-amber-200",
    Processing: "bg-blue-50 text-blue-700 border-blue-200",
    Shipped: "bg-blue-50 text-blue-700 border-blue-200",
    Approved: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Paid: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Scheduled: "bg-blue-50 text-blue-700 border-blue-200",
    Rejected: "bg-rose-50 text-rose-700 border-rose-200",
    Disabled: "bg-slate-100 text-slate-700 border-slate-200",
    Disputed: "bg-rose-50 text-rose-700 border-rose-200",
    Cancelled: "bg-slate-100 text-slate-700 border-slate-200",
    Refunded: "bg-amber-50 text-amber-700 border-amber-200",
    Default: "bg-slate-100 text-slate-700 border-slate-200"
  };

  const styles = palette[status] || palette.Default;

  return (
    <span
      className={classNames(
        "inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold",
        styles
      )}
    >
      {status}
    </span>
  );
}
