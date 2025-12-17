"use client";

import Breadcrumbs from "@/components/breadcrumbs";
import Sidebar from "@/components/sidebar";
import Topbar from "@/components/topbar";
import { NavItem } from "@/lib/navigation";
import { ReactNode } from "react";

type AppShellProps = {
  children: ReactNode;
  navItems: NavItem[];
  title: string;
  actionLabel?: string;
  actionHref?: string;
};

export default function AppShell({
  children,
  navItems,
  title,
  actionHref,
  actionLabel
}: AppShellProps) {
  return (
    <div className="flex min-h-screen">
      <Sidebar items={navItems} title={title} />
      <div className="flex w-full flex-col">
        <Topbar actionHref={actionHref} actionLabel={actionLabel} />
        <main className="flex-1 space-y-6 px-4 py-6 md:px-8">
          <Breadcrumbs />
          {children}
        </main>
      </div>
    </div>
  );
}
