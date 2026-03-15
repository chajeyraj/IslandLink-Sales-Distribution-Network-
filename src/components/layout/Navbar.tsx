import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/src/store';
import { Bell, Search, User as UserIcon, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Navbar = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const { items } = useSelector((state: RootState) => state.cart);

  return (
    <header className="h-16 border-b border-zinc-200 bg-white px-6 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center flex-1 max-w-md">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <input
            type="text"
            placeholder="Search orders, products..."
            className="w-full pl-10 pr-4 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        {user?.role === 'RETAIL_CUSTOMER' && (
          <Link to="/customer/cart" className="relative p-2 text-zinc-500 hover:text-zinc-900 transition-colors">
            <ShoppingCart className="h-5 w-5" />
            {items.length > 0 && (
              <span className="absolute top-0 right-0 h-4 w-4 bg-emerald-600 text-white text-[10px] flex items-center justify-center rounded-full">
                {items.length}
              </span>
            )}
          </Link>
        )}
        
        <button className="p-2 text-zinc-500 hover:text-zinc-900 transition-colors">
          <Bell className="h-5 w-5" />
        </button>
        
        <div className="flex items-center space-x-3 pl-4 border-l border-zinc-200">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-zinc-900">{user?.name}</p>
            <p className="text-xs text-zinc-500 capitalize">{user?.role.replace('_', ' ').toLowerCase()}</p>
          </div>
          <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
            {user?.name.charAt(0)}
          </div>
        </div>
      </div>
    </header>
  );
};
