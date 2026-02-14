export default function InventoryPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="page-title">Inventory</h1>
        <p className="page-subtitle">
          Placeholder UI for next phase. We will connect warehouse, stock movement, inward/outward flows next.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="card">
          <p className="text-xs uppercase tracking-wider text-slate-400">Total Items</p>
          <p className="mt-2 text-2xl font-bold">-</p>
        </div>
        <div className="card">
          <p className="text-xs uppercase tracking-wider text-slate-400">In Stock</p>
          <p className="mt-2 text-2xl font-bold">-</p>
        </div>
        <div className="card">
          <p className="text-xs uppercase tracking-wider text-slate-400">Low Stock</p>
          <p className="mt-2 text-2xl font-bold">-</p>
        </div>
        <div className="card">
          <p className="text-xs uppercase tracking-wider text-slate-400">Warehouses</p>
          <p className="mt-2 text-2xl font-bold">-</p>
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold">Upcoming Inventory Features</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-300">
          <li>Stock ledger with movement history</li>
          <li>Warehouse and bin locations</li>
          <li>Stock adjustments and transfers</li>
          <li>Low stock and reorder alerts</li>
        </ul>
      </div>
    </div>
  );
}
