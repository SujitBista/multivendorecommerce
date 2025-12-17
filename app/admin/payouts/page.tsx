import StatusBadge from "@/components/status-badge";
import Table from "@/components/table";
import { payouts } from "@/lib/mock-data";

export default function AdminPayoutsPage() {
  return (
    <div className="space-y-4">
      <Table
        headers={["Payout", "Seller", "Amount", "Status", "Scheduled", "Actions"]}
        rows={payouts.map((payout) => [
          payout.id,
          payout.seller,
          payout.amount,
          <StatusBadge key={payout.id} status={payout.status} />,
          payout.scheduledAt,
          <div key={`${payout.id}-actions`} className="flex items-center gap-2 text-sm font-semibold">
            <button className="text-brand-600">Pay</button>
            <button className="text-rose-600">Hold</button>
          </div>
        ])}
      />
    </div>
  );
}
