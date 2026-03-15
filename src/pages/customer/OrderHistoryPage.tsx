import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/src/store';
import { ShoppingBag, Search, Filter, Eye } from 'lucide-react';
import { formatCurrency, formatDate } from '@/src/utils';
import { Button } from '@/src/components/common/Button';

export const OrderHistoryPage = () => {
  const orders = [
    { id: 'ORD-2024-001', date: '2024-03-10', total: 12500, status: 'DELIVERED', items: 5 },
    { id: 'ORD-2024-002', date: '2024-03-12', total: 8400, status: 'SHIPPED', items: 2 },
    { id: 'ORD-2024-003', date: '2024-03-14', total: 15200, status: 'PROCESSING', items: 8 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Order History</h1>
          <p className="text-zinc-500">View and track all your past orders.</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search orders..."
              className="pl-10 pr-4 py-2 bg-white border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50 border-b border-zinc-100">
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Order ID</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Items</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Total</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-zinc-50 transition-colors">
                  <td className="px-6 py-4 font-bold text-zinc-900">{order.id}</td>
                  <td className="px-6 py-4 text-sm text-zinc-600">{formatDate(order.date)}</td>
                  <td className="px-6 py-4 text-sm text-zinc-600">{order.items} items</td>
                  <td className="px-6 py-4 font-bold text-zinc-900">{formatCurrency(order.total)}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
                      order.status === 'DELIVERED' ? "bg-emerald-100 text-emerald-800" :
                      order.status === 'SHIPPED' ? "bg-blue-100 text-blue-800" : "bg-amber-100 text-amber-800"
                    )}>
                      {order.status.charAt(0) + order.status.slice(1).toLowerCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm">
                      <Eye className="mr-2 h-4 w-4" /> Details
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

import { cn } from '@/src/utils';
