"use client";

import classNames from "classnames";

type StatCardProps = {
  label: string;
  value: string;
  change?: string;
  tone?: "default" | "success" | "warning";
};

export default function StatCard({
  label,
  value,
  change,
  tone = "default"
}: StatCardProps) {
  const toneColor =
    tone === "success"
      ? "text-success"
      : tone === "warning"
        ? "text-warning"
        : "text-brand-600";

  return (
    <div className="card p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <div className="mt-2 flex items-baseline justify-between">
        <span className="text-2xl font-bold text-slate-900">{value}</span>
        {change ? (
          <span className={classNames("text-xs font-semibold", toneColor)}>
            {change}
          </span>
        ) : null}
      </div>
    </div>
  );
}
