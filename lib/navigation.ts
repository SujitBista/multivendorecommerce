export type NavItem = {
  label: string;
  href: string;
};

export const adminNav: NavItem[] = [
  { label: "Dashboard", href: "/admin" },
  { label: "Sellers", href: "/admin/sellers" },
  { label: "Seller Approvals", href: "/admin/sellers/approvals" },
  { label: "Products", href: "/admin/products" },
  { label: "Product Approvals", href: "/admin/products/approvals" },
  { label: "Orders", href: "/admin/orders" },
  { label: "Returns", href: "/admin/returns" },
  { label: "Commission", href: "/admin/commission" },
  { label: "Payouts", href: "/admin/payouts" },
  { label: "Reports", href: "/admin/reports" },
  { label: "Coupons", href: "/admin/coupons" },
  { label: "Audit Log", href: "/admin/audit" },
  { label: "Settings", href: "/admin/settings" }
];

export const sellerNav: NavItem[] = [
  { label: "Dashboard", href: "/seller" },
  { label: "Products", href: "/seller/products" },
  { label: "Orders", href: "/seller/orders" },
  { label: "Returns", href: "/seller/returns" },
  { label: "Payouts", href: "/seller/payouts" },
  { label: "Reports", href: "/seller/reports" },
  { label: "Messages", href: "/seller/messages" },
  { label: "Settings", href: "/seller/settings" }
];
