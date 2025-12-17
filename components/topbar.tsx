"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";

type TopbarProps = {
  actionLabel?: string;
  actionHref?: string;
};

export default function Topbar({ actionLabel, actionHref }: TopbarProps) {
  const pathname = usePathname();
  const pageTitle = useMemo(() => {
    const parts = pathname.split("/").filter(Boolean);
    if (parts.length === 0) return "Home";
    return parts[parts.length - 1]
      .replace(/-/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }, [pathname]);

  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur md:px-6">
      <div className="flex items-center gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">Current Page</p>
          <h1 className="text-xl font-semibold text-slate-900">{pageTitle}</h1>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <input
          placeholder="Search"
          className="hidden rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 md:block"
        />
        {actionLabel && actionHref ? (
          <Link
            href={actionHref}
            className="rounded-lg bg-brand-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-700"
          >
            {actionLabel}
          </Link>
        ) : null}
        <button className="h-10 w-10 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200">
          🔔
        </button>
        <button className="flex h-10 items-center gap-2 rounded-full bg-slate-100 px-3 text-sm font-medium text-slate-700 hover:bg-slate-200">
          <span className="h-6 w-6 rounded-full bg-brand-600 text-center text-xs font-bold leading-6 text-white">
            A
          </span>
          <span>Admin</span>
        </button>
      </div>
    </header>
  );
}
