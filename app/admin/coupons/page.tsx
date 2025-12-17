export default function CouponsPage() {
  return (
    <div className="card space-y-2 p-4">
      <h2 className="text-lg font-semibold text-slate-900">Coupons</h2>
      <p className="text-sm text-slate-600">
        CRUD endpoint plan: `GET/POST/PATCH /api/admin/coupons`. Fields: code, type
        (percent|fixed), value, startsAt, endsAt, usageLimit, usedCount. Show status badges
        for active/expired and connect to commission/revenue reporting.
      </p>
    </div>
  );
}
