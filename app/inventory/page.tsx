"use client";

import { useMemo, useState } from "react";
import { useInventoryContext } from "../context/inventory-context";
import type { SKUItem } from "../lib/types";

type InventoryItem = SKUItem & {
  warehouse: string;
  reorderPoint: number;
  lastUpdated: string;
};

type StockStatus = "In Stock" | "Low Stock" | "Critical";

const warehouseMap: Record<string, string> = {
  Dresses: "Main Warehouse",
  Knitwear: "North DC",
  Bottoms: "South Warehouse",
  Tops: "East Hub",
  Outerwear: "West Hub",
};

const defaultLastUpdated: Record<string, string> = {
  DR001: "2026-08-09",
  KC031: "2026-08-08",
  DS012: "2026-08-09",
  SH054: "2026-08-07",
  BL009: "2026-08-08",
  SK007: "2026-08-10",
  PT011: "2026-08-09",
  JR022: "2026-08-07",
  CG015: "2026-08-09",
  JK023: "2026-08-08",
};

function getStockStatus(stock: number, reorderPoint: number): StockStatus {
  if (stock <= 0) return "Critical";
  if (stock <= reorderPoint * 0.3) return "Critical";
  if (stock <= reorderPoint) return "Low Stock";
  return "In Stock";
}

function formatDate(date: Date) {
  return date.toISOString().split("T")[0];
}

export default function InventoryPage() {
  const { skus } = useInventoryContext();
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState<StockStatus | "">("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({
    product: "",
    sku: "",
    category: "Dresses",
    color: "Black",
    size: "M",
    warehouse: "Main Warehouse",
    stock: 0,
    reorderPoint: 15,
  });
  const [addedItems, setAddedItems] = useState<InventoryItem[]>([]);

  const baseItems = useMemo<InventoryItem[]>(
    () =>
      skus.map((item) => ({
        ...item,
        warehouse: warehouseMap[item.category] ?? "Central Warehouse",
        reorderPoint: Math.max(item.safetyStock + 10, 15),
        lastUpdated: defaultLastUpdated[item.sku] ?? "2026-08-10",
      })),
    [skus],
  );

  const allItems = useMemo(() => [...baseItems, ...addedItems], [baseItems, addedItems]);

  const categories = useMemo(
    () => Array.from(new Set(allItems.map((item) => item.category))).sort(),
    [allItems],
  );

  const filteredItems = useMemo(
    () =>
      allItems.filter((item) => {
        const searchText = `${item.sku} ${item.product}`.toLowerCase();
        const query = searchQuery.trim().toLowerCase();
        const matchesSearch = !query || searchText.includes(query);
        const matchesCategory = !categoryFilter || item.category === categoryFilter;
        const itemStatus = getStockStatus(item.stock, item.reorderPoint);
        const matchesStatus = !statusFilter || itemStatus === statusFilter;
        return matchesSearch && matchesCategory && matchesStatus;
      }),
    [allItems, searchQuery, categoryFilter, statusFilter],
  );

  const resetFilters = () => {
    setSearchQuery("");
    setCategoryFilter("");
    setStatusFilter("");
  };

  const handleAddProduct = () => {
    if (!newProduct.sku.trim() || !newProduct.product.trim()) {
      alert("Please fill in SKU and Product Name.");
      return;
    }

    setAddedItems((current) => [
      {
        ...newProduct,
        channel: "Offline",
        safetyStock: Math.max(newProduct.reorderPoint - 10, 5),
        sales7d: 0,
        status: getStockStatus(newProduct.stock, newProduct.reorderPoint) === "In Stock" ? "Healthy" : "Low Stock",
        lastUpdated: formatDate(new Date()),
      },
      ...current,
    ]);

    setNewProduct({
      product: "",
      sku: "",
      category: "Dresses",
      color: "Black",
      size: "M",
      warehouse: "Main Warehouse",
      stock: 0,
      reorderPoint: 15,
    });
    setIsModalOpen(false);
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Inventory</h1>
          <p className="mt-1 text-sm text-gray-500">Manage products, SKUs and current stock levels.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button onClick={() => setIsModalOpen(true)} className="rounded-lg bg-black px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-800">
            Add Product
          </button>
          <button onClick={resetFilters} className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-50">
            Reset filters
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-[1.5fr_1fr_1fr]">
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search SKU or product"
          className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 shadow-sm focus:border-black focus:outline-none"
        />

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 shadow-sm focus:border-black focus:outline-none"
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as StockStatus | "")}
          className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 shadow-sm focus:border-black focus:outline-none"
        >
          <option value="">All stock statuses</option>
          <option value="In Stock">In Stock</option>
          <option value="Low Stock">Low Stock</option>
          <option value="Critical">Critical</option>
        </select>
      </div>

      <div className="mt-6 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
        <div className="px-6 py-5 border-b border-gray-100">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold">Inventory ledger</h2>
              <p className="text-sm text-gray-500">Tracking SKU availability, reorder points and warehouse locations.</p>
            </div>
            <div className="text-sm text-gray-500">{filteredItems.length} items matched</div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1024px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-400">
              <tr>
                <th className="px-6 py-4 font-medium">SKU</th>
                <th className="px-6 py-4 font-medium">Product</th>
                <th className="px-6 py-4 font-medium">Category</th>
                <th className="px-6 py-4 font-medium">Color</th>
                <th className="px-6 py-4 font-medium">Size</th>
                <th className="px-6 py-4 font-medium">Warehouse</th>
                <th className="px-6 py-4 font-medium">Current Stock</th>
                <th className="px-6 py-4 font-medium">Reorder Point</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Last Updated</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((item) => {
                const stockStatus = getStockStatus(item.stock, item.reorderPoint);
                return (
                  <tr key={item.sku} className="border-t border-gray-100 hover:bg-gray-50">
                    <td className="px-6 py-4 font-mono text-xs text-gray-500">{item.sku}</td>
                    <td className="px-6 py-4 font-medium text-gray-900">{item.product}</td>
                    <td className="px-6 py-4 text-gray-500">{item.category}</td>
                    <td className="px-6 py-4 text-gray-500">{item.color}</td>
                    <td className="px-6 py-4 text-gray-500">{item.size}</td>
                    <td className="px-6 py-4 text-gray-500">{item.warehouse}</td>
                    <td className="px-6 py-4 font-semibold text-gray-900">{item.stock}</td>
                    <td className="px-6 py-4 text-gray-500">{item.reorderPoint}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                          stockStatus === "Critical"
                            ? "bg-red-50 text-red-600"
                            : stockStatus === "Low Stock"
                            ? "bg-amber-50 text-amber-700"
                            : "bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        {stockStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-500">{item.lastUpdated}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4 py-6">
          <div className="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold">Add Product</h3>
                <p className="mt-1 text-sm text-gray-500">Create a new SKU record in the inventory ledger.</p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="rounded-full border border-gray-200 bg-white px-3 py-2 text-sm text-gray-600 transition hover:bg-gray-50"
              >
                Close
              </button>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium text-gray-700">
                Product Name
                <input
                  value={newProduct.product}
                  onChange={(e) => setNewProduct({ ...newProduct, product: e.target.value })}
                  className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-black focus:ring-0"
                />
              </label>

              <label className="block text-sm font-medium text-gray-700">
                SKU
                <input
                  value={newProduct.sku}
                  onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })}
                  className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-black focus:ring-0"
                />
              </label>

              <label className="block text-sm font-medium text-gray-700">
                Category
                <select
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                  className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-black focus:ring-0"
                >
                  <option>Dresses</option>
                  <option>Tops</option>
                  <option>Bottoms</option>
                  <option>Outerwear</option>
                  <option>Knitwear</option>
                </select>
              </label>

              <label className="block text-sm font-medium text-gray-700">
                Color
                <input
                  value={newProduct.color}
                  onChange={(e) => setNewProduct({ ...newProduct, color: e.target.value })}
                  className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-black focus:ring-0"
                />
              </label>

              <label className="block text-sm font-medium text-gray-700">
                Size
                <input
                  value={newProduct.size}
                  onChange={(e) => setNewProduct({ ...newProduct, size: e.target.value })}
                  className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-black focus:ring-0"
                />
              </label>

              <label className="block text-sm font-medium text-gray-700">
                Warehouse
                <input
                  value={newProduct.warehouse}
                  onChange={(e) => setNewProduct({ ...newProduct, warehouse: e.target.value })}
                  className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-black focus:ring-0"
                />
              </label>

              <label className="block text-sm font-medium text-gray-700">
                Initial Stock
                <input
                  type="number"
                  value={newProduct.stock}
                  onChange={(e) => setNewProduct({ ...newProduct, stock: Number(e.target.value) })}
                  className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-black focus:ring-0"
                />
              </label>

              <label className="block text-sm font-medium text-gray-700">
                Reorder Point
                <input
                  type="number"
                  value={newProduct.reorderPoint}
                  onChange={(e) => setNewProduct({ ...newProduct, reorderPoint: Number(e.target.value) })}
                  className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-black focus:ring-0"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                onClick={() => setIsModalOpen(false)}
                className="rounded-2xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleAddProduct}
                className="rounded-2xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
              >
                Add product
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
