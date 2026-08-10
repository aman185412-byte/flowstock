"use client";
import { useState } from "react";

export default function Header() {
  const [q, setQ] = useState("");

  return (
    <header className="flex h-20 items-center justify-between border-b border-gray-200 bg-white px-6 lg:px-10">
      <div className="flex items-center gap-4">
        <div className="text-sm text-gray-400">Control Tower</div>
        <div className="hidden rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm md:flex">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search SKU, product..."
            className="w-64 bg-transparent text-sm placeholder:text-gray-400 focus:outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-sm text-gray-500">Aug 9, 2026</div>
        <button className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-50">Export</button>
        <div className="relative">
          <button className="rounded-lg bg-gray-100 px-3 py-2 text-sm">🔔</button>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-gray-900 text-white flex items-center justify-center text-sm">A</div>
          <div className="hidden text-sm text-gray-700 md:block">Admin</div>
        </div>
      </div>
    </header>
  );
}
