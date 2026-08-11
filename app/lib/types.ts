export type Channel = "Douyin" | "Taobao" | "Xiaohongshu" | "Offline";

export type SKUItem = {
  sku: string;
  product: string;
  category: string;
  color: string;
  size: string;
  channel: Channel;
  stock: number;
  safetyStock: number;
  sales7d: number;
  status: "Healthy" | "Low Stock" | "Out of Stock";
};

export type OrderChannel = "Taobao" | "Douyin" | "Xiaohongshu" | "Offline Store";
export type OrderStatus = "Pending" | "Processing" | "Completed" | "Cancelled";

export type InventoryTransaction = {
  id: string;
  date: string;
  sku: string;
  product: string;
  type: "Inbound" | "Outbound";
  transactionType: "INBOUND" | "OUTBOUND";
  channel: Channel | "Warehouse" | OrderChannel;
  quantity: number;
  operator?: string;
  orderId?: string;
  remark?: string;
};

export type InventoryFlow = InventoryTransaction;

export type OrderItem = {
  id: string;
  channel: OrderChannel;
  product: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  customer: string;
  orderDate: string;
  status: OrderStatus;
};

