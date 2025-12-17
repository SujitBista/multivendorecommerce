import FilterBar from "@/components/filter-bar";
import StatusBadge from "@/components/status-badge";
import Table from "@/components/table";
import { productApprovals } from "@/lib/mock-data";

export default function SellerProductsPage() {
  const ownProducts = productApprovals.filter(
    (product) => product.seller === "Pixel Hub"
  );

  return (
    <div className="space-y-4">
      <FilterBar
        filters={[
          { label: "Status", value: "All" },
          { label: "Category", value: "All" }
        ]}
      />
      <Table
        headers={["Product", "Category", "Price", "Status", "Submitted", "Actions"]}
        rows={ownProducts.map((product) => [
          <div key={product.id} className="space-y-1">
            <p className="font-semibold text-slate-900">{product.name}</p>
            <p className="text-xs text-slate-500">{product.id}</p>
          </div>,
          product.category,
          product.price,
          <StatusBadge key={`${product.id}-status`} status={product.status} />,
          product.submittedAt,
          <div
            key={`${product.id}-actions`}
            className="flex items-center gap-2 text-sm font-semibold"
          >
            <button className="text-brand-600">Edit</button>
            <button className="text-rose-600">Disable</button>
          </div>
        ])}
      />
      <div className="card p-4">
        <h3 className="text-md font-semibold text-slate-900">Add Product</h3>
        <p className="text-sm text-slate-600">
          Wire to `POST /api/seller/products` and show draft &rarr; pending &rarr; approved lifecycle.
        </p>
      </div>
    </div>
  );
}
