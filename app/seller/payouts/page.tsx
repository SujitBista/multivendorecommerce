import StatusBadge from "@/components/status-badge";
import Table from "@/components/table";
import { payouts } from "@/lib/mock-data";

export default function SellerPayoutsPage() {
  const ownPayouts = payouts.filter((payout) => payout.seller === "Pixel Hub");

  return (
    <div className="space-y-4">
      <Table
        headers={["Payout", "Amount", "Status", "Scheduled", "Actions"]}
        rows={ownPayouts.map((payout) => [
          payout.id,
          payout.amount,
          <StatusBadge key={payout.id} status={payout.status} />,
          payout.scheduledAt,
          <div key={payout.id} className="flex items-center gap-2 text-sm font-semibold">
            <button className="text-brand-600">View Breakdown</button>
          </div>
        ])}
      />
      <div className="card p-4">
        <h3 className="text-md font-semibold text-slate-900">Payout Policy</h3>
        <p className="text-sm text-slate-600">
          Uses payout status enum (Pending, Scheduled, Paid, Failed, OnHold). Link to
          `/api/seller/payouts` for fetching and `/api/admin/payouts/:id/pay` for admin release.
        </p>
      </div>
    </div>
  );
}
