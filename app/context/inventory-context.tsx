"use client";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { skus as mockSkus, flows as mockFlows, orders as mockOrders } from "../lib/mock";
import type { Channel, InventoryFlow, SKUItem, OrderItem, OrderStatus } from "../lib/types";

type InventoryForm = {
  sku: string;
  supplier: string;
  warehouse: string;
  date: string;
  remark: string;
  qty: number;
  channel: Channel | "Offline Store";
  orderId?: string;
};

export type InventoryContextType = {
  skus: SKUItem[];
  flows: InventoryFlow[];
  orders: OrderItem[];
  totalInventory: number;
  lowStockCount: number;
  outOfStockCount: number;
  inventoryHealth: string;
  recommendations: string[];
  addInbound: (data: Omit<InventoryForm, "channel" | "orderId">) => void;
  addOutbound: (data: Omit<InventoryForm, "supplier" | "warehouse">) => boolean;
  updateOrderStatus: (orderId: string, status: OrderStatus) => { success: boolean; message?: string };
  syncOrders: () => void;
};

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

function computeStatus(stock: number, safetyStock: number) {
  if (stock === 0) return "Out of Stock" as const;
  if (stock <= safetyStock) return "Low Stock" as const;
  return "Healthy" as const;
}

function computeHealth(skus: SKUItem[]) {
  const healthy = skus.filter((item) => item.status === "Healthy").length;
  const ratio = skus.length ? (healthy / skus.length) * 100 : 0;
  return ratio > 70 ? "Healthy" : ratio > 35 ? "Needs Attention" : "Risk";
}

function getRecommendation(item: SKUItem) {
  if (item.stock === 0) return `${item.product}（${item.sku}）库存缺货，请立即补货。`;
  if (item.stock <= item.safetyStock) return `${item.product}（${item.sku}）库存低于安全库存，建议补货。`;
  if (item.stock >= item.safetyStock * 2) return `${item.product}（${item.sku}）库存充足。`;
  return `${item.product}（${item.sku}）库存正常。`;
}

export function InventoryProvider({ children }: { children: ReactNode }) {
  const [skus, setSkus] = useState<SKUItem[]>(() =>
    mockSkus.map((item) => ({ ...item, status: computeStatus(item.stock, item.safetyStock) })),
  );
  const [flows, setFlows] = useState<InventoryFlow[]>(mockFlows);
  const [orders, setOrders] = useState<OrderItem[]>(mockOrders);

  const totalInventory = useMemo(() => skus.reduce((sum, item) => sum + item.stock, 0), [skus]);
  const lowStockCount = useMemo(() => skus.filter((item) => item.status === "Low Stock").length, [skus]);
  const outOfStockCount = useMemo(() => skus.filter((item) => item.status === "Out of Stock").length, [skus]);
  const inventoryHealth = useMemo(() => computeHealth(skus), [skus]);
  const recommendations = useMemo(() => skus.map(getRecommendation).slice(0, 4), [skus]);

  const updateSkuStatus = useCallback((sku: string, delta: number) => {
    setSkus((current) =>
      current.map((item) => {
        if (item.sku !== sku) return item;
        const stock = Math.max(0, item.stock + delta);
        return { ...item, stock, status: computeStatus(stock, item.safetyStock) };
      }),
    );
  }, []);

  const addInbound = useCallback((data: Omit<InventoryForm, "channel" | "orderId">) => {
    setSkus((current) =>
      current.map((item) => {
        if (item.sku !== data.sku) return item;
        const stock = Math.max(0, item.stock + data.qty);
        return { ...item, stock, status: computeStatus(stock, item.safetyStock) };
      }),
    );

    setFlows((current) => [
      {
        id: `in-${Date.now()}`,
        date: data.date,
        sku: data.sku,
        product: mockSkus.find((item) => item.sku === data.sku)?.product ?? data.sku,
        type: "Inbound",
        transactionType: "INBOUND",
        channel: "Warehouse",
        quantity: data.qty,
        operator: "Admin",
        remark: data.remark || `Supplier ${data.supplier}`,
      },
      ...current,
    ]);
  }, []);

  const addOutbound = useCallback((data: Omit<InventoryForm, "supplier" | "warehouse">) => {
    const item = skus.find((sku) => sku.sku === data.sku);
    if (!item || item.stock < data.qty) return false;

    setSkus((current) =>
      current.map((it) => {
        if (it.sku !== data.sku) return it;
        const stock = Math.max(0, it.stock - data.qty);
        return { ...it, stock, status: computeStatus(stock, it.safetyStock) };
      }),
    );

    setFlows((current) => [
      {
        id: `out-${Date.now()}`,
        date: data.date,
        sku: data.sku,
        product: item.product,
        type: "Outbound",
        transactionType: "OUTBOUND",
        channel: data.channel,
        quantity: data.qty,
        operator: "Admin",
        orderId: data.orderId,
        remark: data.remark || `Order ${data.orderId}`,
      },
      ...current,
    ]);

    return true;
  }, [skus]);

  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus) => {
      const order = orders.find((item) => item.id === orderId);
      if (!order) return { success: false, message: "Order not found." };
      if (order.status === status) return { success: true };

      if (status === "Completed") {
        if (order.status === "Completed") return { success: true };

        const skuItem = skus.find((item) => item.sku === order.sku);
        if (!skuItem) return { success: false, message: `SKU ${order.sku} not found.` };
        if (skuItem.stock < order.quantity) {
          return { success: false, message: `Insufficient stock. Only ${skuItem.stock} units are available.` };
        }

        const outboundSuccess = addOutbound({
          sku: order.sku,
          qty: order.quantity,
          channel: order.channel as Channel | "Offline Store",
          orderId: order.id,
          date: order.orderDate,
          remark: `Order ${order.id}`,
        });

        if (!outboundSuccess) {
          return { success: false, message: `Insufficient stock. Only ${skuItem.stock} units are available.` };
        }
      }

      setOrders((current) => current.map((item) => (item.id === orderId ? { ...item, status } : item)));
      return { success: true };
    },
    [addOutbound, orders, skus],
  );

  const syncOrders = useCallback(() => {
    const channelOptions: OrderItem["channel"][] = ["Taobao", "Douyin", "Xiaohongshu", "Offline Store"];
    const newOrders = Array.from({ length: 3 }, (_, index) => {
      const randomSku = skus[Math.floor(Math.random() * skus.length)]?.sku ?? "DR001";
      const item = skus.find((sku) => sku.sku === randomSku);
      const channel = channelOptions[Math.floor(Math.random() * channelOptions.length)];
      const quantity = Math.max(1, Math.min(4, Math.floor(Math.random() * 4) + 1));
      const unitPrice = item ? Math.max(128, Math.round(item.sales7d * 8 + 150)) : 198;
      return {
        id: `${channel === "Offline Store" ? "OS" : channel.slice(0, 2).toUpperCase()}${Date.now()}-${index + 1}`,
        channel,
        product: item?.product ?? "Fashion Item",
        sku: randomSku,
        quantity,
        unitPrice,
        totalAmount: unitPrice * quantity,
        customer: `Customer ${index + 1}`,
        orderDate: new Date().toISOString().split("T")[0],
        status: "Pending" as OrderStatus,
      };
    });
    setOrders((current) => [...newOrders, ...current]);
  }, [skus]);

  return (
    <InventoryContext.Provider
      value={{
        skus,
        flows,
        orders,
        totalInventory,
        lowStockCount,
        outOfStockCount,
        inventoryHealth,
        recommendations,
        addInbound,
        addOutbound,
        updateOrderStatus,
        syncOrders,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventoryContext() {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error("useInventoryContext must be used within InventoryProvider");
  }
  return context;
}
