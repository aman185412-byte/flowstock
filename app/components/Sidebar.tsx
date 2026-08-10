"use client";
import Link from "next/link";

const items = [
  ["Overview", "/"],
  ["Products", "/products"],
  ["Inventory", "/inventory"],
  ["Inbound", "/inbound"],
  ["Outbound", "/outbound"],
  ["Orders", "/orders"],
  ["Channels", "/channels"],
  ["Alerts", "/alerts"],
  ["Analytics", "/analytics"],
];

export default function Sidebar() {
  return (
    <aside className="hidden w-72 shrink-0 border-r border-gray-200 bg-white px-6 py-8 lg:block">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-black text-sm font-bold text-white">
          FS
        </div>

        <div>
          <div className="font-semibold tracking-tight">FlowStock</div>
          <div className="text-xs text-gray-400">Inventory Control Tower</div>
        </div>
      </div>

      <nav className="space-y-2">
        {items.map(([label, href]) => (
          <Link
            key={label}
            href={href}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900`}
          >
            <span className="h-2 w-2 rounded-full bg-gray-300" />
            {label}
          </Link>
        ))}
      </nav>

      <div className="mt-8 border-t border-gray-100 pt-6">
        <div className="text-xs font-medium uppercase tracking-wider text-gray-400">Workspace</div>
        <div className="mt-3 text-sm text-gray-600">Fashion Retail Demo</div>
      </div>
    </aside>
  );
}
