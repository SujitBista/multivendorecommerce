import StatusBadge from "@/components/status-badge";
import Table from "@/components/table";
import { sellerApprovals } from "@/lib/mock-data";

export default function AdminSellersPage() {
  return (
    <div className="space-y-4">
      <Table
        headers={["Seller", "Docs", "Status", "Submitted", "Actions"]}
        rows={sellerApprovals.map((seller) => [
          <div key={seller.id} className="space-y-1">
            <p className="font-semibold text-slate-900">{seller.name}</p>
            <p className="text-xs text-slate-500">{seller.id}</p>
          </div>,
          seller.docs,
          <StatusBadge key={`${seller.id}-status`} status={seller.status} />,
          seller.submittedAt,
          <div
            key={`${seller.id}-actions`}
            className="flex items-center gap-2 text-sm font-semibold"
          >
            <button className="text-brand-600">View</button>
            <button className="text-emerald-600">Approve</button>
          </div>
        ])}
      />
    </div>
  );
}
