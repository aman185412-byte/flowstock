"use client";

import { useInventoryContext } from "./context/inventory-context";
import { channels } from "./lib/mock";

export default function Home() {
  const { skus, totalInventory, lowStockCount, outOfStockCount, inventoryHealth, recommendations } = useInventoryContext();
  const inventoryValue = (totalInventory * 25).toLocaleString();

  return (
    <div>
      <div className="mb-6">
        <div className="text-sm text-gray-400">Overview</div>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight">经营总览</h1>
        <p className="mt-1 text-sm text-gray-500">FlowStock Demo · 全渠道运营与库存控制台</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="text-sm text-gray-500">Total Inventory</div>
          <div className="mt-3 text-3xl font-semibold">{totalInventory}</div>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="text-sm text-gray-500">Inventory Value</div>
          <div className="mt-3 text-3xl font-semibold">¥{inventoryValue}</div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="text-sm text-gray-500">7-Day Sales</div>
          <div className="mt-3 text-3xl font-semibold">{skus.reduce((s, i) => s + i.sales7d, 0)}</div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="text-sm text-gray-500">Low Stock SKUs</div>
          <div className="mt-3 text-3xl font-semibold">{lowStockCount}</div>
          <div className="mt-2 text-xs text-gray-400">Out of stock: {outOfStockCount}</div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Sales & Inventory Trend</h3>
              <p className="mt-1 text-xs text-gray-400">近30天趋势（示例）</p>
            </div>

            <button className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs text-gray-500">Last 30 days</button>
          </div>

          <div className="mt-6 h-40 w-full rounded border border-gray-100 bg-gray-50 p-4 text-xs text-gray-500">
            图表占位（Demo 数据）
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h3 className="font-semibold">Channel Performance</h3>
          <p className="mt-1 text-xs text-gray-400">渠道分布</p>

          <div className="mt-6 space-y-4">
            {channels.map((c) => (
              <div key={c}>
                <div className="mb-2 flex justify-between text-sm">
                  <span>{c}</span>
                  <span className="font-medium">{Math.floor(Math.random() * 60) + 10}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div className="h-full rounded-full bg-gray-900" style={{ width: `${Math.floor(Math.random() * 60) + 10}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Sales & Inventory Trend</h3>
              <p className="mt-1 text-xs text-gray-400">近30天趋势（示例）</p>
            </div>

            <button className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs text-gray-500">Last 30 days</button>
          </div>

          <div className="mt-6 h-40 w-full rounded border border-gray-100 bg-gray-50 p-4 text-xs text-gray-500">图表占位（Demo 数据）</div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h3 className="font-semibold">Smart Recommendations</h3>
          <p className="mt-1 text-xs text-gray-400">当前库存建议</p>

          <div className="mt-6 space-y-3">
            {recommendations.map((recommendation) => (
              <div key={recommendation} className="rounded-2xl border border-gray-100 bg-gray-50 px-4 py-3 text-sm text-gray-700">
                {recommendation}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
          <div>
            <h3 className="font-semibold">Inventory Snapshot</h3>
            <p className="mt-1 text-xs text-gray-400">Current stock by SKU</p>
          </div>

          <button className="text-sm font-medium text-gray-600 hover:text-black">View all</button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-400">
              <tr>
                <th className="px-6 py-4 font-medium">SKU</th>
                <th className="px-6 py-4 font-medium">Product</th>
                <th className="px-6 py-4 font-medium">Color</th>
                <th className="px-6 py-4 font-medium">Size</th>
                <th className="px-6 py-4 font-medium">Stock</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>

            <tbody>
              {skus.map((product) => (
                <tr key={product.sku} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-4 font-mono text-xs text-gray-500">{product.sku}</td>
                  <td className="px-6 py-4 font-medium">{product.product}</td>
                  <td className="px-6 py-4 text-gray-500">{product.color}</td>
                  <td className="px-6 py-4 text-gray-500">{product.size}</td>
                  <td className="px-6 py-4 font-medium">{product.stock}</td>
                  <td className="px-6 py-4">
                    <span className={`rounded-full px-2.5 py-1 text-xs ${product.status === "Low Stock" ? "bg-red-50 text-red-600" : product.status === "Out of Stock" ? "bg-red-50 text-red-600" : "bg-green-50 text-green-600"}`}>
                      {product.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="py-8 text-center text-xs text-gray-400">FlowStock · Smart Fashion Inventory Platform (Demo Data)</div>
    </div>
  );
}