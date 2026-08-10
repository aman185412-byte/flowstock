"use client";
import { useInventoryContext } from "../context/inventory-context";

function prioritize(sku: { stock: number; safetyStock: number; sales7d: number }) {
  if (sku.stock === 0) return "High";
  if (sku.sales7d > sku.stock) return "High";
  if (sku.stock < sku.safetyStock / 2) return "Medium";
  return "Low";
}

export default function AlertsPage() {
  const { skus } = useInventoryContext();
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Alerts</h1>
        <p className="mt-1 text-sm text-gray-500">库存预警 · 自动生成（Mock 数据）</p>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-400">
              <tr>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4">7-Day Sales</th>
                <th className="px-6 py-4">Estimated Days</th>
                <th className="px-6 py-4">Recommendation</th>
                <th className="px-6 py-4">Priority</th>
              </tr>
            </thead>

            <tbody>
              {skus.map((s) => {
                const days = s.sales7d ? (s.stock / s.sales7d) * 7 : 0;
                const rec = s.stock === 0 ? `补货 ${s.safetyStock} 件` : s.stock <= s.safetyStock ? `补货 ${s.safetyStock} 件` : "库存充足";
                return (
                  <tr key={s.sku} className="border-t border-gray-100 hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium">{s.product}</td>
                    <td className="px-6 py-4">{s.stock}</td>
                    <td className="px-6 py-4">{s.sales7d}</td>
                    <td className="px-6 py-4">{days.toFixed(1)}</td>
                    <td className="px-6 py-4">{rec}</td>
                    <td className="px-6 py-4">{prioritize(s)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
