import Table from "@/components/table";
import { commissionRules } from "@/lib/mock-data";

export default function CommissionPage() {
  return (
    <div className="space-y-4">
      <div className="card space-y-2 p-4">
        <h2 className="text-lg font-semibold text-slate-900">Commission Rules</h2>
        <p className="text-sm text-slate-600">
          Precedence: Seller override → Category override → Global default. Add effective
          dates to avoid overlap.
        </p>
      </div>
      <Table
        headers={["Scope", "Type", "Value", "Active", "Actions"]}
        rows={commissionRules.map((rule) => [
          rule.scope,
          rule.type,
          rule.value,
          rule.active ? "Yes" : "No",
          <div key={rule.scope} className="flex items-center gap-2 text-sm font-semibold">
            <button className="text-brand-600">Edit</button>
            <button className="text-rose-600">Disable</button>
          </div>
        ])}
      />
      <div className="card p-4">
        <h3 className="text-md font-semibold text-slate-900">Add New Rule</h3>
        <p className="text-sm text-slate-600">
          Wire up to API endpoint `POST /api/admin/commission-rules` with payload:
          <code className="mx-1 rounded bg-slate-100 px-2 py-1 text-xs text-slate-800">
            {"{ type: \"percent|fixed\", value: number, categoryId?, sellerId?, startsAt, endsAt }"}
          </code>
        </p>
      </div>
    </div>
  );
}
