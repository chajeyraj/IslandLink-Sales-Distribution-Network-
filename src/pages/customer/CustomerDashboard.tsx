import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/src/store';
import { 
  ShoppingBag, 
  Clock, 
  CheckCircle2, 
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { formatCurrency, cn } from '@/src/utils';
import { Link } from 'react-router-dom';
import { Button } from '@/src/components/common/Button';

export const CustomerDashboard = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  
  const stats = [
    { name: 'Active Orders', value: '3', icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50' },
    { name: 'Completed', value: '12', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { name: 'Total Spent', value: formatCurrency(45000), icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900">Welcome back, {user?.name}!</h1>
        <p className="text-zinc-500">Here's what's happening with your orders today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm flex items-center space-x-4">
            <div className={cn("p-3 rounded-xl", stat.bg)}>
              <stat.icon className={cn("h-6 w-6", stat.color)} />
            </div>
            <div>
              <p className="text-sm text-zinc-500">{stat.name}</p>
              <p className="text-2xl font-bold text-zinc-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
            <h2 className="font-bold text-zinc-900">Recent Orders</h2>
            <Link to="/customer/orders" className="text-emerald-600 text-sm font-semibold hover:underline flex items-center">
              View all <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          <div className="divide-y divide-zinc-100">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-4 flex items-center justify-between hover:bg-zinc-50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 rounded-lg bg-zinc-100 flex items-center justify-center">
                    <ShoppingBag className="h-6 w-6 text-zinc-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-zinc-900">Order #ORD-2024-00{i}</p>
                    <p className="text-xs text-zinc-500">Placed on March {10 + i}, 2024</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-zinc-900">{formatCurrency(12500)}</p>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    Processing
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-emerald-600 rounded-2xl p-8 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-2">Special Promotion</h2>
            <p className="text-emerald-100 mb-6 max-w-xs">Get 15% off on all bulk spice orders this week. Use code: ISLAND15</p>
            <Link to="/customer/products">
              <Button variant="secondary" className="bg-white text-emerald-600 hover:bg-emerald-50 border-none">
                Shop Now
              </Button>
            </Link>
          </div>
          <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 bg-emerald-500 rounded-full opacity-20 blur-3xl" />
        </div>
      </div>
    </div>
  );
};
