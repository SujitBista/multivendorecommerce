export default function HomePage() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col items-start gap-6 px-4 py-12">
      <div className="card w-full p-6">
        <h1 className="text-3xl font-bold text-slate-900">
          Multivendor Marketplace
        </h1>
        <p className="mt-2 text-slate-600">
          Customer-facing placeholder. Browse products and place orders once the
          storefront is built.
        </p>
      </div>
      <div className="grid w-full gap-4 md:grid-cols-2">
        <div className="card p-4">
          <h2 className="text-lg font-semibold text-slate-900">Admin</h2>
          <p className="text-sm text-slate-600">
            Monitor sellers, products, orders, commission, and payouts.
          </p>
          <a
            href="/admin"
            className="mt-3 inline-flex items-center justify-center rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Go to Admin Dashboard
          </a>
        </div>
        <div className="card p-4">
          <h2 className="text-lg font-semibold text-slate-900">Seller</h2>
          <p className="text-sm text-slate-600">
            Manage products, orders, and payouts. Respond to approvals.
          </p>
          <a
            href="/seller"
            className="mt-3 inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Go to Seller Dashboard
          </a>
        </div>
      </div>
    </div>
  );
}
