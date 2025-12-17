import StatusBadge from "@/components/status-badge";
import Table from "@/components/table";
import { returns } from "@/lib/mock-data";

export default function AdminReturnsPage() {
  return (
    <div className="space-y-4">
      <Table
        headers={["Return", "Order", "Item", "Reason", "Status", "Actions"]}
        rows={returns.map((ret) => [
          ret.id,
          ret.orderId,
          ret.item,
          ret.reason,
          <StatusBadge key={ret.id} status={ret.status} />,
          <div key={`${ret.id}-actions`} className="flex items-center gap-2 text-sm font-semibold">
            <button className="text-emerald-600">Approve</button>
            <button className="text-rose-600">Reject</button>
            <button className="text-brand-600">Message</button>
          </div>
        ])}
      />
    </div>
  );
}
