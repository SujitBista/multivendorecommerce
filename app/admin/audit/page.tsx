export default function AuditLogPage() {
  return (
    <div className="card space-y-2 p-4">
      <h2 className="text-lg font-semibold text-slate-900">Audit Log</h2>
      <p className="text-sm text-slate-600">
        Log sensitive actions such as approvals, status changes, refunds, commission edits,
        and payouts. Backed by `/api/admin/audit` returning paginated entries with
        actor, action, entityType, entityId, before/after snapshots, IP, createdAt.
      </p>
    </div>
  );
}
