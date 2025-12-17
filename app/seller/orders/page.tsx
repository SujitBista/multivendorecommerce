import FilterBar from "@/components/filter-bar";
import StatusBadge from "@/components/status-badge";
import Table from "@/components/table";
import { orders } from "@/lib/mock-data";

export default function SellerOrdersPage() {
  const ownOrders = orders.filter((order) => order.seller === "Pixel Hub");
  return (
    <div className="space-y-4">
      <FilterBar
        filters={[
          { label: "Status", value: "All" },
          { label: "Date", value: "Last 30d" }
        ]}
      />
      <Table
        headers={["Order", "Customer", "Total", "Status", "Placed", "Actions"]}
        rows={ownOrders.map((order) => [
          <span key={order.id} className="font-semibold text-slate-900">
            {order.id}
          </span>,
          order.customer,
          order.total,
          <StatusBadge key={`${order.id}-status`} status={order.status} />,
          order.placedAt,
          <div
            key={`${order.id}-actions`}
            className="flex items-center gap-2 text-sm font-semibold"
          >
            <button className="text-brand-600">Message</button>
            <button className="text-amber-600">Request Cancel</button>
          </div>
        ])}
      />
    </div>
  );
}
