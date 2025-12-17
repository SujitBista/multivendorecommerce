export default function SellerMessagesPage() {
  return (
    <div className="card space-y-2 p-4">
      <h2 className="text-lg font-semibold text-slate-900">Messages</h2>
      <p className="text-sm text-slate-600">
        Connect to `/api/seller/orders/:id/message` and `/api/admin/orders/:id/message`
        for order-specific threads. Add real-time later with websockets or Pusher.
      </p>
    </div>
  );
}
