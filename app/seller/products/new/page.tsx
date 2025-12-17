export default function NewProductPage() {
  return (
    <div className="card space-y-2 p-4">
      <h2 className="text-lg font-semibold text-slate-900">Add Product</h2>
      <p className="text-sm text-slate-600">
        Create form with fields: name, category, price, currency, description, images,
        inventory (sku, stock, lowStockThreshold). Submit to `POST /api/seller/products`
        and set status to Draft then PendingReview.
      </p>
    </div>
  );
}
