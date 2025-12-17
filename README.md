# Multivendor Dashboard (Next.js + TypeScript + Tailwind)

Scaffold for Admin and Seller dashboards (App Router) aligned to the planning brief. Routes, layouts, reusable components, enums, and mock data are included to wire into Prisma/Postgres or Supabase APIs.

## Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- next-themes (light-ready)
- Component primitives: Sidebar, Topbar, Breadcrumbs, StatCard, Table, StatusBadge, FilterBar

## Getting Started
```bash
npm install
npm run dev
# open http://localhost:3000
```

## Key Routes
- Customer placeholder: `/`
- Admin: `/admin`, `/admin/sellers`, `/admin/sellers/approvals`, `/admin/products`, `/admin/products/approvals`, `/admin/orders`, `/admin/returns`, `/admin/commission`, `/admin/payouts`, `/admin/reports`, `/admin/coupons`, `/admin/audit`, `/admin/settings`
- Seller: `/seller`, `/seller/products`, `/seller/products/new`, `/seller/orders`, `/seller/returns`, `/seller/payouts`, `/seller/reports`, `/seller/messages`, `/seller/settings`

## Where to Wire Data
- Enums/types: `lib/types.ts`
- Mock data: `lib/mock-data.ts`
- Navigation: `lib/navigation.ts`
- Shared UI: `components/*`
- Pages: `app/admin/*`, `app/seller/*`, `app/page.tsx`

## API & DB Next Steps
- Generate Prisma schema for entities: User, SellerProfile, Product, Category, Inventory, Order, OrderItem, Payout, CommissionRule, Coupon, Return/Refund, Review, AuditLog.
- Implement route handlers under `app/api/**` (mirroring the REST plan): approvals, product CRUD, orders, refunds, commission rules, payouts, reports, coupons, audit.
- Add RBAC guards in middleware or server actions; validate inputs with zod; paginate queries; log audit events on every mutation.

## Visual Notes
- Tailwind tokens in `tailwind.config.ts` (brand palette, shadows, font).
- Cards/tables have light styling; swap in chart library (e.g., Tremor, Recharts) on dashboard/report placeholders.

## Testing Targets
- Unit: commission calculations, status transitions, payout schedule math.
- Integration: route handlers with test DB.
- E2E: login → seller onboarding → product submit/approve → order refund/cancel → commission reflected in payout.
