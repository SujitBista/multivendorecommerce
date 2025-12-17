import AppShell from "@/components/app-shell";
import { adminNav } from "@/lib/navigation";

export default function AdminLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <AppShell
      navItems={adminNav}
      title="Admin"
      actionLabel="New Coupon"
      actionHref="/admin/coupons"
    >
      {children}
    </AppShell>
  );
}
