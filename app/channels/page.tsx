"use client";
import { channels } from "../lib/mock";

export default function ChannelsPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Channels</h1>
        <p className="mt-1 text-sm text-gray-500">渠道分析 · 销售与库存表现</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {channels.map((c) => (
          <div key={c} className="rounded-2xl border border-gray-200 bg-white p-5">
            <div className="text-sm text-gray-500">{c}</div>
            <div className="mt-3 text-2xl font-semibold">{Math.floor(Math.random() * 10000)}</div>
            <div className="mt-2 text-xs text-gray-400">Orders {Math.floor(Math.random() * 200)}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6">
        <h3 className="font-semibold">Channel Trend</h3>
        <div className="mt-4 h-40 w-full rounded border border-gray-100 bg-gray-50 p-4 text-xs text-gray-500">渠道趋势图（示例）</div>
      </div>
    </div>
  );
}
