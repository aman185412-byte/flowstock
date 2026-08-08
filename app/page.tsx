const stats = [
  {
    title: "Total Stock",
    value: "1,284",
    change: "+8.2%",
    description: "vs. last month",
  },
  {
    title: "Today's Inbound",
    value: "38",
    change: "+12.5%",
    description: "items received",
  },
  {
    title: "Today's Outbound",
    value: "25",
    change: "+5.4%",
    description: "items shipped",
  },
  {
    title: "Stock Alerts",
    value: "7",
    change: "Needs attention",
    description: "low stock items",
  },
]

const products = [
  {
    sku: "DR001",
    name: "French Midi Dress",
    color: "Black",
    size: "M",
    stock: 128,
    status: "In Stock",
  },
  {
    sku: "TS018",
    name: "Essential Cotton Tee",
    color: "White",
    size: "L",
    stock: 86,
    status: "In Stock",
  },
  {
    sku: "JK023",
    name: "Oversized Denim Jacket",
    color: "Blue",
    size: "M",
    stock: 42,
    status: "In Stock",
  },
  {
    sku: "PT011",
    name: "Wide Leg Trousers",
    color: "Gray",
    size: "S",
    stock: 8,
    status: "Low Stock",
  },
  {
    sku: "SK007",
    name: "Pleated Mini Skirt",
    color: "Black",
    size: "S",
    stock: 5,
    status: "Low Stock",
  },
]

const menuItems = [
  "Dashboard",
  "Products",
  "Inventory",
  "Inbound",
  "Outbound",
  "Suppliers",
  "Analytics",
  "Stock Alerts",
]

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f8fa] text-[#111827]">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden w-64 border-r border-gray-200 bg-white px-5 py-6 lg:block">
          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-black text-sm font-bold text-white">
              F
            </div>

            <div>
              <div className="font-semibold tracking-tight">FlowStock</div>
              <div className="text-xs text-gray-400">
                Inventory Platform
              </div>
            </div>
          </div>

          <div className="mb-3 px-3 text-xs font-medium uppercase tracking-wider text-gray-400">
            Workspace
          </div>

          <nav className="space-y-1">
            {menuItems.map((item, index) => (
              <div
                key={item}
                className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm ${
                  index === 0
                    ? "bg-gray-100 font-medium text-gray-900"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <div className="h-2 w-2 rounded-full bg-gray-300" />
                {item}
              </div>
            ))}
          </nav>

          <div className="mt-10 border-t border-gray-100 pt-6">
            <div className="px-3 text-xs font-medium uppercase tracking-wider text-gray-400">
              System
            </div>

            <div className="mt-2 rounded-xl px-3 py-2.5 text-sm text-gray-500 hover:bg-gray-50">
              Settings
            </div>
          </div>
        </aside>

        {/* Main */}
        <section className="flex-1">
          {/* Header */}
          <header className="flex h-20 items-center justify-between border-b border-gray-200 bg-white px-6 lg:px-10">
            <div>
              <div className="text-sm text-gray-400">Workspace</div>
              <h1 className="text-xl font-semibold tracking-tight">
                Dashboard
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <button className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm text-gray-600 hover:bg-gray-50">
                Export Report
              </button>

              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-900 text-sm font-medium text-white">
                A
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-7xl px-6 py-8 lg:px-10">
            {/* Welcome */}
            <div className="mb-8">
              <p className="text-sm text-gray-400">Friday, August 8, 2026</p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                Good afternoon
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Here is what's happening with your inventory today.
              </p>
            </div>

            {/* Stats */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-gray-200 bg-white p-5"
                >
                  <div className="text-sm text-gray-500">{stat.title}</div>

                  <div className="mt-3 flex items-end justify-between">
                    <div className="text-3xl font-semibold tracking-tight">
                      {stat.value}
                    </div>

                    <span
                      className={`rounded-full px-2.5 py-1 text-xs ${
                        stat.title === "Stock Alerts"
                          ? "bg-red-50 text-red-600"
                          : "bg-green-50 text-green-600"
                      }`}
                    >
                      {stat.change}
                    </span>
                  </div>

                  <div className="mt-2 text-xs text-gray-400">
                    {stat.description}
                  </div>
                </div>
              ))}
            </div>

            {/* Analytics */}
            <div className="mt-6 grid gap-6 xl:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-white p-6 xl:col-span-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">Inventory Overview</h3>
                    <p className="mt-1 text-xs text-gray-400">
                      Stock movement over the last 30 days
                    </p>
                  </div>

                  <button className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs text-gray-500">
                    Last 30 days
                  </button>
                </div>

                <div className="mt-8 flex h-56 items-end gap-3">
                  {[42, 58, 48, 72, 61, 84, 69, 91, 73, 88, 76, 96].map(
                    (height, index) => (
                      <div
                        key={index}
                        className="flex flex-1 flex-col items-center gap-2"
                      >
                        <div
                          className="w-full rounded-t-lg bg-gray-900 transition-all hover:bg-gray-700"
                          style={{ height: `${height}%` }}
                        />
                        <span className="text-[10px] text-gray-400">
                          {index + 1}
                        </span>
                      </div>
                    ),
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className="font-semibold">Sales Channels</h3>
                <p className="mt-1 text-xs text-gray-400">
                  Outbound distribution
                </p>

                <div className="mt-8 space-y-5">
                  {[
                    ["Douyin", "42%"],
                    ["Store", "28%"],
                    ["Taobao", "18%"],
                    ["Xiaohongshu", "12%"],
                  ].map(([channel, value]) => (
                    <div key={channel}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span>{channel}</span>
                        <span className="font-medium">{value}</span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                        <div
                          className="h-full rounded-full bg-gray-900"
                          style={{ width: value }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Products */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
                <div>
                  <h3 className="font-semibold">Inventory Snapshot</h3>
                  <p className="mt-1 text-xs text-gray-400">
                    Current stock by SKU
                  </p>
                </div>

                <button className="text-sm font-medium text-gray-600 hover:text-black">
                  View all
                </button>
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
                    {products.map((product) => (
                      <tr
                        key={product.sku}
                        className="border-t border-gray-100 hover:bg-gray-50"
                      >
                        <td className="px-6 py-4 font-mono text-xs text-gray-500">
                          {product.sku}
                        </td>

                        <td className="px-6 py-4 font-medium">
                          {product.name}
                        </td>

                        <td className="px-6 py-4 text-gray-500">
                          {product.color}
                        </td>

                        <td className="px-6 py-4 text-gray-500">
                          {product.size}
                        </td>

                        <td className="px-6 py-4 font-medium">
                          {product.stock}
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs ${
                              product.status === "Low Stock"
                                ? "bg-red-50 text-red-600"
                                : "bg-green-50 text-green-600"
                            }`}
                          >
                            {product.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Footer */}
            <div className="py-8 text-center text-xs text-gray-400">
              FlowStock · Smart Fashion Inventory Platform
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}