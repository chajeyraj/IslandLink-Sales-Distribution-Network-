import React from 'react';
import { 
  Truck, 
  MapPin, 
  Clock, 
  CheckCircle2,
  AlertCircle,
  Navigation
} from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { cn } from '@/src/utils';

export const LogisticsDashboard = () => {
  const stats = [
    { name: 'On Route', value: '18', icon: Navigation, color: 'text-blue-600', bg: 'bg-blue-50' },
    { name: 'Pending', value: '5', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    { name: 'Delivered', value: '124', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { name: 'Delayed', value: '2', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
  ];

  const activeDeliveries = [
    { id: 'DEL-001', driver: 'Sunil Perera', vehicle: 'WP-7845', destination: 'Kandy', status: 'In Transit' },
    { id: 'DEL-002', driver: 'Kamal Silva', vehicle: 'WP-1234', destination: 'Galle', status: 'Loading' },
    { id: 'DEL-003', driver: 'Nimal Fernando', vehicle: 'WP-5678', destination: 'Jaffna', status: 'In Transit' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900">Logistics Control Center</h1>
        <p className="text-zinc-500">Fleet management and delivery tracking</p>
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

      <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
          <h3 className="font-bold text-zinc-900">Active Fleet Status</h3>
          <Button variant="outline" size="sm">View Map</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50 border-b border-zinc-100">
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Delivery ID</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Driver / Vehicle</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Destination</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {activeDeliveries.map((delivery) => (
                <tr key={delivery.id} className="hover:bg-zinc-50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-zinc-900">{delivery.id}</td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-zinc-900">{delivery.driver}</p>
                    <p className="text-xs text-zinc-500">{delivery.vehicle}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center text-sm text-zinc-600">
                      <MapPin className="h-4 w-4 mr-1 text-zinc-400" />
                      {delivery.destination}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-0.5 rounded-full text-xs font-medium",
                      delivery.status === 'In Transit' ? "bg-blue-100 text-blue-800" : "bg-amber-100 text-amber-800"
                    )}>
                      {delivery.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm">Track</Button>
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
