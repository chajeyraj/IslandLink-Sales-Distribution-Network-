import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Eye, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  MoreVertical,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { Modal } from '@/src/components/common/Modal';
import { cn, formatCurrency } from '@/src/utils';

export const RDCOrders = () => {
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

  const orders = [
    { id: 'ORD-2024-001', customer: 'Kandy Retail Hub', date: '2024-03-14', total: 45000, status: 'PENDING', items: 12 },
    { id: 'ORD-2024-002', customer: 'Galle Supermart', date: '2024-03-14', total: 12500, status: 'PROCESSING', items: 5 },
    { id: 'ORD-2024-003', customer: 'Negombo Stores', date: '2024-03-13', total: 89000, status: 'COMPLETED', items: 24 },
    { id: 'ORD-2024-004', customer: 'Jaffna Retailer', date: '2024-03-13', total: 32000, status: 'CANCELLED', items: 8 },
  ];

  const handleViewDetails = (order: any) => {
    setSelectedOrder(order);
    setIsDetailsModalOpen(true);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Orders Management</h1>
          <p className="text-zinc-500">Review and process incoming distribution orders.</p>
        </div>
        <div className="flex space-x-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search orders..."
              className="pl-10 pr-4 py-2 bg-white border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" /> Filter
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50 border-b border-zinc-100">
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Order ID</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Customer</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Total</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-zinc-50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-zinc-900">{order.id}</td>
                  <td className="px-6 py-4 text-sm text-zinc-600">{order.customer}</td>
                  <td className="px-6 py-4 text-sm text-zinc-600">{order.date}</td>
                  <td className="px-6 py-4 text-sm font-medium text-zinc-900">{formatCurrency(order.total)}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-0.5 rounded-full text-xs font-medium flex items-center w-fit",
                      order.status === 'COMPLETED' ? "bg-emerald-100 text-emerald-800" :
                      order.status === 'PROCESSING' ? "bg-blue-100 text-blue-800" :
                      order.status === 'CANCELLED' ? "bg-red-100 text-red-800" :
                      "bg-amber-100 text-amber-800"
                    )}>
                      {order.status === 'COMPLETED' && <CheckCircle2 className="h-3 w-3 mr-1" />}
                      {order.status === 'PROCESSING' && <Clock className="h-3 w-3 mr-1" />}
                      {order.status === 'PENDING' && <AlertCircle className="h-3 w-3 mr-1" />}
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm" onClick={() => handleViewDetails(order)}>
                      <Eye className="h-4 w-4 mr-2" /> Details
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal 
        isOpen={isDetailsModalOpen} 
        onClose={() => setIsDetailsModalOpen(false)} 
        title={`Order Details: ${selectedOrder?.id}`}
      >
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-zinc-500">Customer</p>
              <p className="font-bold text-zinc-900">{selectedOrder?.customer}</p>
            </div>
            <div>
              <p className="text-zinc-500">Order Date</p>
              <p className="font-bold text-zinc-900">{selectedOrder?.date}</p>
            </div>
            <div>
              <p className="text-zinc-500">Total Amount</p>
              <p className="font-bold text-emerald-600">{formatCurrency(selectedOrder?.total || 0)}</p>
            </div>
            <div>
              <p className="text-zinc-500">Status</p>
              <p className="font-bold text-zinc-900">{selectedOrder?.status}</p>
            </div>
          </div>

          <div className="border-t border-zinc-100 pt-6">
            <h4 className="font-bold text-zinc-900 mb-4">Order Items</h4>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between text-sm p-3 bg-zinc-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="h-8 w-8 bg-white border border-zinc-200 rounded flex items-center justify-center text-xs font-bold">
                      {i}
                    </div>
                    <span>Sample Product {i}</span>
                  </div>
                  <span className="font-medium">Qty: {i * 2}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex space-x-3 pt-4">
            {selectedOrder?.status === 'PENDING' && (
              <>
                <Button variant="outline" className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50">Reject Order</Button>
                <Button className="flex-1">Approve Order</Button>
              </>
            )}
            {selectedOrder?.status === 'PROCESSING' && (
              <Button className="w-full">Mark as Ready for Delivery</Button>
            )}
            {selectedOrder?.status === 'COMPLETED' && (
              <Button variant="outline" className="w-full">Download Invoice</Button>
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
};
