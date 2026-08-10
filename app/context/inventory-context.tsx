"use client";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { skus as mockSkus, flows as mockFlows } from "../lib/mock";
import type { Channel, InventoryFlow, SKUItem } from "../lib/types";

type InventoryForm = {
  sku: string;
  supplier: string;
  warehouse: string;
  date: string;
  remark: string;
  qty: number;
  channel: Channel;
  orderId?: string;
};

export type InventoryContextType = {
  skus: SKUItem[];
  flows: InventoryFlow[];
  totalInventory: number;
  lowStockCount: number;
  outOfStockCount: number;
  inventoryHealth: string;
  recommendations: string[];
  addInbound: (data: Omit<InventoryForm, "channel" | "orderId">) => void;
  addOutbound: (data: Omit<InventoryForm, "supplier" | "warehouse">) => boolean;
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

  return (
    <InventoryContext.Provider
      value={{
        skus,
        flows,
        totalInventory,
        lowStockCount,
        outOfStockCount,
        inventoryHealth,
        recommendations,
        addInbound,
        addOutbound,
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
