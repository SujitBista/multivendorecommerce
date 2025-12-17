import StatCard from "@/components/stat-card";
import StatusBadge from "@/components/status-badge";
import Table from "@/components/table";
import {
  adminKpis,
  orders,
  productApprovals,
  sellerApprovals
} from "@/lib/mock-data";

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
        {adminKpis.map((kpi) => (
          <StatCard
            key={kpi.label}
            label={kpi.label}
            value={kpi.value}
            change={kpi.change}
          />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="section-title">Recent Orders</p>
            <a href="/admin/orders" className="text-sm font-semibold text-brand-600">
              View all
            </a>
          </div>
          <Table
            headers={["Order", "Customer", "Seller", "Total", "Status", "Placed"]}
            rows={orders.slice(0, 3).map((order) => [
              <a
                key={order.id}
                href={`/admin/orders/${order.id}`}
                className="font-semibold text-brand-700"
              >
                {order.id}
              </a>,
              order.customer,
              order.seller,
              order.total,
              <StatusBadge key={`${order.id}-status`} status={order.status} />,
              order.placedAt
            ])}
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="section-title">Pending Seller Approvals</p>
            <a
              href="/admin/sellers/approvals"
              className="text-sm font-semibold text-brand-600"
            >
              Manage
            </a>
          </div>
          <Table
            headers={["Seller", "Docs", "Status", "Submitted", "Action"]}
            rows={sellerApprovals.map((seller) => [
              <span key={seller.id} className="font-semibold text-slate-900">
                {seller.name}
              </span>,
              seller.docs,
              <StatusBadge key={`${seller.id}-status`} status={seller.status} />,
              seller.submittedAt,
              <a
                key={`${seller.id}-review`}
                href={`/admin/sellers/${seller.id}`}
                className="text-sm font-semibold text-brand-600"
              >
                Review
              </a>
            ])}
          />
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="section-title">Pending Product Approvals</p>
          <a
            href="/admin/products/approvals"
            className="text-sm font-semibold text-brand-600"
          >
            Manage
          </a>
        </div>
        <Table
          headers={["Product", "Seller", "Category", "Price", "Status", "Submitted"]}
          rows={productApprovals.map((product) => [
            <span key={product.id} className="font-semibold text-slate-900">
              {product.name}
            </span>,
            product.seller,
            product.category,
            product.price,
            <StatusBadge key={`${product.id}-status`} status={product.status} />,
            product.submittedAt
          ])}
        />
      </div>
    </div>
  );
}
