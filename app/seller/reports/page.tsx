import FilterBar from "@/components/filter-bar";
import StatCard from "@/components/stat-card";

export default function SellerReportsPage() {
  return (
    <div className="space-y-4">
      <FilterBar
        filters={[
          { label: "Date", value: "Last 30d" },
          { label: "Channel", value: "All" }
        ]}
      />
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Revenue" value="$12,420" change="+8%" />
        <StatCard label="Orders" value="540" change="+6%" />
        <StatCard label="Conversion" value="5.0%" change="+0.4%" />
      </div>
      <div className="card h-64 p-4">
        <p className="section-title">Charts Placeholder</p>
        <p className="mt-2 text-sm text-slate-600">
          Call `/api/seller/reports?metric=revenue&from=...&to=...` for timeseries. Include CSV export.
        </p>
      </div>
    </div>
  );
}
