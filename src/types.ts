export type UserRole = 'RETAIL_CUSTOMER' | 'SALES_REP' | 'RDC_STAFF' | 'LOGISTICS_STAFF' | 'HEAD_OFFICE' | 'ADMIN';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  image: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  customerId: string;
  items: OrderItem[];
  total: number;
  status: 'PENDING' | 'APPROVED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  createdAt: string;
  deliveryAddress: string;
}

export interface InventoryItem extends Product {
  rdcId: string;
  lowStockThreshold: number;
}

export interface Delivery {
  id: string;
  orderId: string;
  driverId: string;
  vehicleId: string;
  status: 'SCHEDULED' | 'IN_TRANSIT' | 'COMPLETED';
  location?: { lat: number; lng: number };
  estimatedArrival: string;
}
