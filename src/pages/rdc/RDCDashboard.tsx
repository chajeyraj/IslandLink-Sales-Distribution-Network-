import React from 'react';
import { 
  Package, 
  ShoppingCart, 
  AlertTriangle, 
  CheckCircle2,
  Clock,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { cn } from '@/src/utils';

export const RDCDashboard = () => {
  const stats = [
    { name: 'Active Orders', value: '42', icon: ShoppingCart, color: 'text-blue-600', bg: 'bg-blue-50' },
    { name: 'Low Stock Items', value: '12', icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-50' },
    { name: 'Completed Today', value: '156', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { name: 'Pending Transfers', value: '8', icon: Package, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  const recentOrders = [
    { id: 'ORD-2024-001', customer: 'Green Grocers', items: 12, status: 'Processing' },
    { id: 'ORD-2024-002', customer: 'City Super', items: 45, status: 'Pending' },
    { id: 'ORD-2024-003', customer: 'Fresh Mart', items: 8, status: 'Completed' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900">RDC Operations Overview</h1>
        <p className="text-zinc-500">Colombo Central Distribution Center</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm">
            <div className={cn("p-2 rounded-lg w-fit mb-4", stat.bg)}>
              <stat.icon className={cn("h-5 w-5", stat.color)} />
            </div>
            <p className="text-sm text-zinc-500">{stat.name}</p>
            <p className="text-2xl font-bold text-zinc-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
            <h3 className="font-bold text-zinc-900">Recent Orders</h3>
            <Button variant="ghost" size="sm">View All</Button>
          </div>
          <div className="divide-y divide-zinc-100">
            {recentOrders.map((order) => (
              <div key={order.id} className="p-4 hover:bg-zinc-50 transition-colors flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="h-10 w-10 rounded-full bg-zinc-100 flex items-center justify-center">
                    <ShoppingCart className="h-5 w-5 text-zinc-500" />
                  </div>
                  <div>
                    <p className="font-semibold text-zinc-900">{order.id}</p>
                    <p className="text-xs text-zinc-500">{order.customer} • {order.items} items</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <span className={cn(
                    "px-2.5 py-0.5 rounded-full text-xs font-medium",
                    order.status === 'Completed' ? "bg-emerald-100 text-emerald-800" :
                    order.status === 'Processing' ? "bg-blue-100 text-blue-800" :
                    "bg-amber-100 text-amber-800"
                  )}>
                    {order.status}
                  </span>
                  <ArrowRight className="h-4 w-4 text-zinc-400" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm">
          <h3 className="font-bold text-zinc-900 mb-6">Upcoming Tasks</h3>
          <div className="space-y-6">
            {[
              { time: '10:30 AM', task: 'Inventory Audit', type: 'High Priority' },
              { time: '01:00 PM', task: 'Stock Receiving', type: 'Routine' },
              { time: '03:30 PM', task: 'Staff Meeting', type: 'Internal' },
            ].map((item) => (
              <div key={item.task} className="flex space-x-4">
                <div className="flex flex-col items-center">
                  <div className="h-2 w-2 rounded-full bg-emerald-500" />
                  <div className="w-px flex-1 bg-zinc-100 my-1" />
                </div>
                <div>
                  <p className="text-xs font-bold text-emerald-600">{item.time}</p>
                  <p className="text-sm font-semibold text-zinc-900">{item.task}</p>
                  <p className="text-xs text-zinc-500">{item.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
