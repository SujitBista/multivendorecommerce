import StatCard from "@/components/stat-card";
import StatusBadge from "@/components/status-badge";
import Table from "@/components/table";
import { orders, sellerKpis } from "@/lib/mock-data";

export default function SellerDashboard() {
  const ownOrders = orders.filter((o) => o.seller === "Pixel Hub");
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {sellerKpis.map((kpi) => (
          <StatCard
            key={kpi.label}
            label={kpi.label}
            value={kpi.value}
            change={kpi.change}
          />
        ))}
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="section-title">Recent Orders</p>
          <a href="/seller/orders" className="text-sm font-semibold text-brand-600">
            View all
          </a>
        </div>
        <Table
          headers={["Order", "Customer", "Total", "Status", "Placed"]}
          rows={ownOrders.map((order) => [
            <span key={order.id} className="font-semibold text-slate-900">
              {order.id}
            </span>,
            order.customer,
            order.total,
            <StatusBadge key={`${order.id}-status`} status={order.status} />,
            order.placedAt
          ])}
        />
      </div>
    </div>
  );
}
