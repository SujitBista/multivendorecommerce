import FilterBar from "@/components/filter-bar";
import StatCard from "@/components/stat-card";

export default function AdminReportsPage() {
  return (
    <div className="space-y-4">
      <FilterBar
        filters={[
          { label: "Date", value: "Last 90d" },
          { label: "Dimension", value: "Category" },
          { label: "Seller", value: "All" }
        ]}
      />
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="GMV" value="$1.2M" change="+14%" />
        <StatCard label="Orders" value="12,430" change="+9%" />
        <StatCard label="Refunds" value="$21k" change="+3%" tone="warning" />
      </div>
      <div className="card h-64 p-4">
        <p className="section-title">Charts Placeholder</p>
        <p className="mt-2 text-sm text-slate-600">
          Hook up to `/api/admin/reports?metric=gmv&granularity=day&from=...&to=...`
          and render as line/bar charts. Export CSV via a simple download button using the same endpoint.
        </p>
      </div>
    </div>
  );
}
