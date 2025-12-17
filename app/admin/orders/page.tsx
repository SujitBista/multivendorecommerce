import FilterBar from "@/components/filter-bar";
import StatusBadge from "@/components/status-badge";
import Table from "@/components/table";
import { orders } from "@/lib/mock-data";

export default function AdminOrdersPage() {
  return (
    <div className="space-y-4">
      <FilterBar
        filters={[
          { label: "Status", value: "All" },
          { label: "Date", value: "Last 30d" },
          { label: "Seller", value: "All" }
        ]}
      />
      <Table
        headers={[
          "Order",
          "Customer",
          "Seller",
          "Total",
          "Status",
          "Placed",
          "Actions"
        ]}
        rows={orders.map((order) => [
          <div key={order.id} className="space-y-1">
            <p className="font-semibold text-slate-900">{order.id}</p>
          </div>,
          order.customer,
          order.seller,
          order.total,
          <StatusBadge key={`${order.id}-status`} status={order.status} />,
          order.placedAt,
          <div
            key={`${order.id}-actions`}
            className="flex items-center gap-2 text-sm font-semibold"
          >
            <button className="text-amber-600">Refund</button>
            <button className="text-rose-600">Cancel</button>
            <button className="text-brand-600">Message</button>
          </div>
        ])}
      />
    </div>
  );
}
