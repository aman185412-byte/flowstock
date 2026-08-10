"use client";
import { useMemo, useState } from "react";
import { useInventoryContext } from "../context/inventory-context";

export default function ProductsPage() {
  const { skus } = useInventoryContext();
  const [q, setQ] = useState("");

  const filtered = useMemo(
    () => skus.filter((s) => s.product.toLowerCase().includes(q.toLowerCase()) || s.sku.toLowerCase().includes(q.toLowerCase())),
    [q, skus],
  );

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Products</h1>
        <p className="mt-1 text-sm text-gray-500">商品中心 · 模拟女装 SKU 数据</p>
      </div>

      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search SKU or product" className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm" />
          <select className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-600">
            <option>All Categories</option>
          </select>
        </div>

        <div>
          <button className="rounded-lg bg-black px-4 py-2 text-sm text-white">New Product</button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-400">
              <tr>
                <th className="px-6 py-4">SKU</th>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Color</th>
                <th className="px-6 py-4">Size</th>
                <th className="px-6 py-4">Channel</th>
                <th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4">Safety Stock</th>
                <th className="px-6 py-4">7-Day Sales</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((p) => (
                <tr key={p.sku} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-4 font-mono text-xs text-gray-500">{p.sku}</td>
                  <td className="px-6 py-4 font-medium">{p.product}</td>
                  <td className="px-6 py-4 text-gray-500">{p.category}</td>
                  <td className="px-6 py-4 text-gray-500">{p.color}</td>
                  <td className="px-6 py-4 text-gray-500">{p.size}</td>
                  <td className="px-6 py-4 text-gray-500">{p.channel}</td>
                  <td className="px-6 py-4 font-medium">{p.stock}</td>
                  <td className="px-6 py-4 text-gray-500">{p.safetyStock}</td>
                  <td className="px-6 py-4 text-gray-500">{p.sales7d}</td>
                  <td className="px-6 py-4"><span className={`rounded-full px-2.5 py-1 text-xs ${p.status === "Low Stock" ? "bg-red-50 text-red-600" : p.status === "Out of Stock" ? "bg-red-50 text-red-600" : "bg-green-50 text-green-600"}`}>{p.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
