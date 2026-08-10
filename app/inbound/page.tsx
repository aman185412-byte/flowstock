"use client";
import { useMemo, useState } from "react";
import { useInventoryContext } from "../context/inventory-context";

export default function InboundPage() {
  const { skus, flows, addInbound } = useInventoryContext();
  const [form, setForm] = useState({ sku: "", qty: 0, supplier: "Demo Supplier", warehouse: "Main", date: "2026-08-09", remark: "" });

  const selectedProduct = useMemo(() => skus.find((item) => item.sku === form.sku), [form.sku, skus]);

  function submit() {
    if (!form.sku || form.qty <= 0) return alert("请输入 SKU 和数量");
    addInbound(form);
    setForm({ sku: "", qty: 0, supplier: "Demo Supplier", warehouse: "Main", date: "2026-08-09", remark: "" });
    alert("Inbound submitted");
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Inbound</h1>
        <p className="mt-1 text-sm text-gray-500">入库操作演示</p>
      </div>

      <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-6">
        <div className="grid gap-3 sm:grid-cols-2">
          <select
            value={form.sku}
            onChange={(e) => setForm({ ...form, sku: e.target.value })}
            className="rounded-lg border border-gray-200 px-3 py-2"
          >
            <option value="">Select SKU</option>
            {skus.map((item) => (
              <option key={item.sku} value={item.sku}>
                {item.sku} - {item.product}
              </option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Quantity"
            value={form.qty}
            onChange={(e) => setForm({ ...form, qty: Number(e.target.value) })}
            className="rounded-lg border border-gray-200 px-3 py-2"
          />
          <input
            placeholder="Supplier"
            value={form.supplier}
            onChange={(e) => setForm({ ...form, supplier: e.target.value })}
            className="rounded-lg border border-gray-200 px-3 py-2"
          />
          <input
            placeholder="Warehouse"
            value={form.warehouse}
            onChange={(e) => setForm({ ...form, warehouse: e.target.value })}
            className="rounded-lg border border-gray-200 px-3 py-2"
          />
          <input
            placeholder="Date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="rounded-lg border border-gray-200 px-3 py-2"
          />
          <input
            placeholder="Remark"
            value={form.remark}
            onChange={(e) => setForm({ ...form, remark: e.target.value })}
            className="rounded-lg border border-gray-200 px-3 py-2"
          />
        </div>

        <div className="mt-4">
          <button onClick={submit} className="rounded-lg bg-black px-4 py-2 text-sm text-white">
            Submit Inbound
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6">
        <h3 className="font-semibold">Recent Flows</h3>
        <div className="mt-4 text-sm text-gray-500">最新入库/出库记录</div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-400">
              <tr>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">SKU</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Channel</th>
                <th className="px-6 py-4">Quantity</th>
                <th className="px-6 py-4">Remark</th>
              </tr>
            </thead>

            <tbody>
              {flows.map((f) => (
                <tr key={f.id} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-500">{f.date}</td>
                  <td className="px-6 py-4 font-mono text-xs text-gray-500">{f.sku}</td>
                  <td className="px-6 py-4">{f.type}</td>
                  <td className="px-6 py-4">{f.channel}</td>
                  <td className="px-6 py-4">+{f.quantity}</td>
                  <td className="px-6 py-4">{f.remark}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
