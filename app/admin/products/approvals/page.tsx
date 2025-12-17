import FilterBar from "@/components/filter-bar";
import StatusBadge from "@/components/status-badge";
import Table from "@/components/table";
import { productApprovals } from "@/lib/mock-data";

export default function ProductApprovalsPage() {
  return (
    <div className="space-y-4">
      <FilterBar
        filters={[
          { label: "Status", value: "Pending/Changes" },
          { label: "Category", value: "All" }
        ]}
      />
      <Table
        headers={[
          "Product",
          "Seller",
          "Category",
          "Price",
          "Status",
          "Submitted",
          "Actions"
        ]}
        rows={productApprovals.map((product) => [
          <div key={product.id} className="space-y-1">
            <p className="font-semibold text-slate-900">{product.name}</p>
            <p className="text-xs text-slate-500">{product.id}</p>
          </div>,
          product.seller,
          product.category,
          product.price,
          <StatusBadge key={`${product.id}-status`} status={product.status} />,
          product.submittedAt,
          <div
            key={`${product.id}-actions`}
            className="flex items-center gap-2 text-sm font-semibold"
          >
            <button className="text-emerald-600">Approve</button>
            <button className="text-amber-600">Request Changes</button>
            <button className="text-rose-600">Reject</button>
          </div>
        ])}
      />
    </div>
  );
}
