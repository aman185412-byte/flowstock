"use client";
import { useInventoryContext } from "../context/inventory-context";

export default function AnalyticsPage() {
  const { skus } = useInventoryContext();
  const top = [...skus].sort((a, b) => b.sales7d - a.sales7d).slice(0, 10);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Analytics</h1>
        <p className="mt-1 text-sm text-gray-500">经营分析 · 销售与库存指标</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="text-sm text-gray-500">Sales Trend</div>
          <div className="mt-3 text-2xl font-semibold">↑{Math.floor(Math.random() * 30)}%</div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="text-sm text-gray-500">Inventory Turnover</div>
          <div className="mt-3 text-2xl font-semibold">{(Math.random() * 5).toFixed(1)}</div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="text-sm text-gray-500">Top Products</div>
          <div className="mt-3 text-2xl font-semibold">{top[0]?.product || "-"}</div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="text-sm text-gray-500">Slow Moving</div>
          <div className="mt-3 text-2xl font-semibold">{skus.filter((s) => s.sales7d <= 2).length}</div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6">
        <h3 className="font-semibold">Top 10 SKU</h3>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-400">
              <tr>
                <th className="px-6 py-4">SKU</th>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">7-Day Sales</th>
                <th className="px-6 py-4">Stock</th>
              </tr>
            </thead>

            <tbody>
              {top.map((t) => (
                <tr key={t.sku} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-4 font-mono text-xs text-gray-500">{t.sku}</td>
                  <td className="px-6 py-4">{t.product}</td>
                  <td className="px-6 py-4">{t.sales7d}</td>
                  <td className="px-6 py-4">{t.stock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
