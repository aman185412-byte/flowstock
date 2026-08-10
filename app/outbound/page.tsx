"use client";
import { useMemo, useState } from "react";
import { useInventoryContext } from "../context/inventory-context";
import type { Channel } from "../lib/types";

type OutboundForm = {
  sku: string;
  qty: number;
  channel: Channel;
  orderId: string;
  date: string;
  remark: string;
};

export default function OutboundPage() {
  const { skus, flows, addOutbound } = useInventoryContext();
  const [form, setForm] = useState<OutboundForm>({ sku: "", qty: 0, channel: "Douyin", orderId: "", date: "2026-08-09", remark: "" });
  const selectedProduct = useMemo(() => skus.find((item) => item.sku === form.sku), [form.sku, skus]);

  function submit() {
    if (!form.sku || form.qty <= 0) return alert("请输入 SKU 和数量");
    const success = addOutbound(form);
    if (!success) {
      return alert("库存不足，无法提交出库");
    }
    setForm({ sku: "", qty: 0, channel: "Douyin", orderId: "", date: "2026-08-09", remark: "" });
    alert("Outbound submitted");
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Outbound</h1>
        <p className="mt-1 text-sm text-gray-500">出库操作演示</p>
      </div>

      <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-6">
        <div className="grid gap-3 sm:grid-cols-2">
          <input placeholder="SKU" value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} className="rounded-lg border border-gray-200 px-3 py-2" />
          <input type="number" placeholder="Quantity" value={form.qty} onChange={(e) => setForm({ ...form, qty: Number(e.target.value) })} className="rounded-lg border border-gray-200 px-3 py-2" />
          <select value={form.channel} onChange={(e) => setForm({ ...form, channel: e.target.value as Channel })} className="rounded-lg border border-gray-200 px-3 py-2">
            <option value="Douyin">Douyin</option>
            <option value="Taobao">Taobao</option>
            <option value="Xiaohongshu">Xiaohongshu</option>
            <option value="Offline">Offline</option>
          </select>
          <input placeholder="Order ID" value={form.orderId} onChange={(e) => setForm({ ...form, orderId: e.target.value })} className="rounded-lg border border-gray-200 px-3 py-2" />
          <input placeholder="Date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="rounded-lg border border-gray-200 px-3 py-2" />
          <input placeholder="Remark" value={form.remark} onChange={(e) => setForm({ ...form, remark: e.target.value })} className="rounded-lg border border-gray-200 px-3 py-2" />
        </div>

        <div className="mt-4">
          <button onClick={submit} className="rounded-lg bg-black px-4 py-2 text-sm text-white">Submit Outbound</button>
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
                  <td className="px-6 py-4">-{f.quantity}</td>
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
