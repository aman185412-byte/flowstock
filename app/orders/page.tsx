"use client";

import { useMemo, useState } from "react";
import { useInventoryContext } from "../context/inventory-context";
import type { OrderChannel, OrderStatus } from "../lib/types";

const orderChannels: OrderChannel[] = ["Taobao", "Douyin", "Xiaohongshu", "Offline Store"];
const orderStatuses: OrderStatus[] = ["Pending", "Processing", "Completed", "Cancelled"];

export default function OrdersPage() {
  const { orders, updateOrderStatus, syncOrders } = useInventoryContext();
  const [search, setSearch] = useState("");
  const [channelFilter, setChannelFilter] = useState<"" | OrderChannel>("");
  const [statusFilter, setStatusFilter] = useState<"" | OrderStatus>("");
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [lastSynced, setLastSynced] = useState("Never");
  const [message, setMessage] = useState("");

  const filteredOrders = useMemo(
    () =>
      orders.filter((order) => {
        const searchText = `${order.id} ${order.sku} ${order.product}`.toLowerCase();
        const query = search.trim().toLowerCase();
        const matchSearch = !query || searchText.includes(query);
        const matchChannel = !channelFilter || order.channel === channelFilter;
        const matchStatus = !statusFilter || order.status === statusFilter;
        return matchSearch && matchChannel && matchStatus;
      }),
    [orders, search, channelFilter, statusFilter],
  );

  const stats = useMemo(() => {
    const counts = {
      total: orders.length,
      pending: orders.filter((item) => item.status === "Pending").length,
      processing: orders.filter((item) => item.status === "Processing").length,
      completed: orders.filter((item) => item.status === "Completed").length,
      cancelled: orders.filter((item) => item.status === "Cancelled").length,
    };
    return counts;
  }, [orders]);

  const channelSummary = useMemo(
    () =>
      orderChannels.map((channel) => ({
        channel,
        count: orders.filter((order) => order.channel === channel).length,
      })),
    [orders],
  );

  const selectedOrder = orders.find((order) => order.id === selectedOrderId) ?? null;

  const handleSync = async () => {
    setSyncing(true);
    setMessage("Syncing orders...");
    await new Promise((resolve) => setTimeout(resolve, 800));
    syncOrders();
    setLastSynced("just now");
    setSyncing(false);
    setMessage("Orders synced successfully.");
    setTimeout(() => setMessage(""), 2400);
  };

  const handleStatusAction = (order: typeof selectedOrder) => {
    if (!order) return;

    const targetStatus: OrderStatus = order.status === "Pending" ? "Processing" : order.status === "Processing" ? "Completed" : order.status;
    if (targetStatus === order.status) return;

    const result = updateOrderStatus(order.id, targetStatus);
    if (!result.success) {
      setMessage(result.message ?? "Unable to update order status.");
      setTimeout(() => setMessage(""), 2400);
      return;
    }
    setMessage(`Order ${order.id} updated to ${targetStatus}.`);
    setTimeout(() => setMessage(""), 2400);
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Orders</h1>
          <p className="mt-1 text-sm text-gray-500">Manage orders from connected sales channels.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleSync}
            disabled={syncing}
            className="rounded-lg bg-black px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            {syncing ? "Syncing orders..." : "Sync Orders"}
          </button>
          <div className="text-sm text-gray-500">Last synced: {lastSynced}</div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="text-sm text-gray-500">Total Orders</div>
          <div className="mt-3 text-3xl font-semibold">{stats.total}</div>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="text-sm text-gray-500">Pending</div>
          <div className="mt-3 text-3xl font-semibold">{stats.pending}</div>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="text-sm text-gray-500">Processing</div>
          <div className="mt-3 text-3xl font-semibold">{stats.processing}</div>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="text-sm text-gray-500">Completed</div>
          <div className="mt-3 text-3xl font-semibold">{stats.completed}</div>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="text-sm text-gray-500">Cancelled</div>
          <div className="mt-3 text-3xl font-semibold">{stats.cancelled}</div>
        </div>
      </div>

      {message ? <div className="mt-4 rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900">{message}</div> : null}

      <div className="mt-6 grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-4 rounded-3xl border border-gray-200 bg-white p-6">
          <div className="grid gap-4 md:grid-cols-[1.5fr_1fr_1fr]">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Order ID, SKU or product"
              className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-black focus:ring-0"
            />
            <select
              value={channelFilter}
              onChange={(e) => setChannelFilter(e.target.value as "" | OrderChannel)}
              className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-black focus:ring-0"
            >
              <option value="">All Channels</option>
              {orderChannels.map((channel) => (
                <option key={channel} value={channel}>
                  {channel}
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as "" | OrderStatus)}
              className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-black focus:ring-0"
            >
              <option value="">All Status</option>
              {orderStatuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-400">
                <tr>
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-6 py-4">Channel</th>
                  <th className="px-6 py-4">Product</th>
                  <th className="px-6 py-4">SKU</th>
                  <th className="px-6 py-4">Quantity</th>
                  <th className="px-6 py-4">Total Amount</th>
                  <th className="px-6 py-4">Order Date</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="border-t border-gray-100 hover:bg-gray-50">
                    <td className="px-6 py-4 font-mono text-xs text-gray-500">{order.id}</td>
                    <td className="px-6 py-4 text-gray-700">{order.channel}</td>
                    <td className="px-6 py-4 font-medium text-gray-900">{order.product}</td>
                    <td className="px-6 py-4 text-gray-500">{order.sku}</td>
                    <td className="px-6 py-4 text-gray-700">{order.quantity}</td>
                    <td className="px-6 py-4 text-gray-700">¥{order.totalAmount.toLocaleString()}</td>
                    <td className="px-6 py-4 text-gray-500">{order.orderDate}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        order.status === "Completed"
                          ? "bg-emerald-50 text-emerald-700"
                          : order.status === "Cancelled"
                          ? "bg-red-50 text-red-600"
                          : order.status === "Processing"
                          ? "bg-amber-50 text-amber-700"
                          : "bg-slate-50 text-slate-700"
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {order.status === "Pending" ? (
                        <button
                          onClick={() => {
                            const result = updateOrderStatus(order.id, "Processing");
                            if (!result.success) {
                              setMessage(result.message ?? "Unable to update status.");
                              setTimeout(() => setMessage(""), 2400);
                            }
                          }}
                          className="rounded-full bg-black px-3 py-1.5 text-xs font-semibold text-white hover:bg-gray-800"
                        >
                          Process Order
                        </button>
                      ) : order.status === "Processing" ? (
                        <button
                          onClick={() => {
                            const result = updateOrderStatus(order.id, "Completed");
                            if (!result.success) {
                              setMessage(result.message ?? "Unable to complete order.");
                              setTimeout(() => setMessage(""), 2400);
                            }
                          }}
                          className="rounded-full bg-black px-3 py-1.5 text-xs font-semibold text-white hover:bg-gray-800"
                        >
                          Complete Order
                        </button>
                      ) : (
                        <button
                          onClick={() => setSelectedOrderId(order.id)}
                          className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-900 hover:bg-gray-50"
                        >
                          View Details
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4 rounded-3xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-semibold">Channel Summary</h2>
          <div className="space-y-3">
            {channelSummary.map((item) => (
              <div key={item.channel} className="rounded-2xl border border-gray-100 bg-gray-50 px-4 py-3">
                <div className="flex items-center justify-between text-sm text-gray-700">
                  <span>{item.channel}</span>
                  <span className="font-semibold">{item.count} orders</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedOrder ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4 py-6">
          <div className="w-full max-w-3xl rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold">Order Details</h3>
                <p className="mt-1 text-sm text-gray-500">{selectedOrder.id} details for fulfillment.</p>
              </div>
              <button
                onClick={() => setSelectedOrderId(null)}
                className="rounded-full border border-gray-200 bg-white px-3 py-2 text-sm text-gray-600 hover:bg-gray-50"
              >
                Close
              </button>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
                <div className="text-xs uppercase tracking-[0.2em] text-gray-500">Order ID</div>
                <div className="mt-2 font-medium text-gray-900">{selectedOrder.id}</div>
              </div>
              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
                <div className="text-xs uppercase tracking-[0.2em] text-gray-500">Channel</div>
                <div className="mt-2 font-medium text-gray-900">{selectedOrder.channel}</div>
              </div>
              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
                <div className="text-xs uppercase tracking-[0.2em] text-gray-500">Product</div>
                <div className="mt-2 font-medium text-gray-900">{selectedOrder.product}</div>
              </div>
              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
                <div className="text-xs uppercase tracking-[0.2em] text-gray-500">SKU</div>
                <div className="mt-2 font-medium text-gray-900">{selectedOrder.sku}</div>
              </div>
              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
                <div className="text-xs uppercase tracking-[0.2em] text-gray-500">Quantity</div>
                <div className="mt-2 font-medium text-gray-900">{selectedOrder.quantity}</div>
              </div>
              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
                <div className="text-xs uppercase tracking-[0.2em] text-gray-500">Unit Price</div>
                <div className="mt-2 font-medium text-gray-900">¥{selectedOrder.unitPrice.toLocaleString()}</div>
              </div>
              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
                <div className="text-xs uppercase tracking-[0.2em] text-gray-500">Total Amount</div>
                <div className="mt-2 font-medium text-gray-900">¥{selectedOrder.totalAmount.toLocaleString()}</div>
              </div>
              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
                <div className="text-xs uppercase tracking-[0.2em] text-gray-500">Customer</div>
                <div className="mt-2 font-medium text-gray-900">{selectedOrder.customer}</div>
              </div>
              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
                <div className="text-xs uppercase tracking-[0.2em] text-gray-500">Order Date</div>
                <div className="mt-2 font-medium text-gray-900">{selectedOrder.orderDate}</div>
              </div>
              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
                <div className="text-xs uppercase tracking-[0.2em] text-gray-500">Status</div>
                <div className="mt-2 font-medium text-gray-900">{selectedOrder.status}</div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
