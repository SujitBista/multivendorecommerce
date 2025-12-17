import AppShell from "@/components/app-shell";
import { sellerNav } from "@/lib/navigation";

export default function SellerLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <AppShell
      navItems={sellerNav}
      title="Seller"
      actionLabel="Add Product"
      actionHref="/seller/products/new"
    >
      {children}
    </AppShell>
  );
}
