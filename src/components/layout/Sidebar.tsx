import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/src/store';
import { logout } from '@/src/store/slices/authSlice';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Truck, 
  Users, 
  Settings, 
  BarChart3,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { cn } from '@/src/utils';

export const Sidebar = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = React.useState(true);

  if (!user) return null;

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: `/${user.role.toLowerCase()}/dashboard`, roles: ['RETAIL_CUSTOMER', 'SALES_REP', 'RDC_STAFF', 'LOGISTICS_STAFF', 'HEAD_OFFICE', 'ADMIN'] },
    { name: 'Products', icon: Package, path: '/customer/products', roles: ['RETAIL_CUSTOMER'] },
    { name: 'My Orders', icon: ShoppingCart, path: '/customer/orders', roles: ['RETAIL_CUSTOMER'] },
    { name: 'Inventory', icon: Package, path: '/rdc/inventory', roles: ['RDC_STAFF', 'ADMIN'] },
    { name: 'Orders Management', icon: ShoppingCart, path: '/rdc/orders', roles: ['RDC_STAFF', 'ADMIN'] },
    { name: 'Deliveries', icon: Truck, path: '/logistics/deliveries', roles: ['LOGISTICS_STAFF', 'ADMIN'] },
    { name: 'Analytics', icon: BarChart3, path: '/head_office/dashboard', roles: ['HEAD_OFFICE', 'ADMIN'] },
    { name: 'Users', icon: Users, path: '/admin/users', roles: ['ADMIN'] },
    { name: 'Settings', icon: Settings, path: '/admin/settings', roles: ['ADMIN'] },
  ].filter(item => item.roles.includes(user.role));

  return (
    <>
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-zinc-900 text-white transition-transform duration-300 ease-in-out lg:static lg:translate-x-0",
        !isOpen && "-translate-x-full"
      )}>
        <div className="flex h-16 items-center justify-between px-6 border-b border-zinc-800">
          <span className="text-xl font-bold tracking-tight text-emerald-500">ISDN</span>
          <button onClick={() => setIsOpen(false)} className="lg:hidden">
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <nav className="mt-6 px-4 space-y-1">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                location.pathname === item.path 
                  ? "bg-emerald-600 text-white" 
                  : "text-zinc-400 hover:text-white hover:bg-zinc-800"
              )}
            >
              <item.icon className="mr-3 h-5 w-5" />
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-zinc-800">
          <button 
            onClick={handleLogout}
            className="flex w-full items-center px-4 py-3 text-sm font-medium text-zinc-400 rounded-lg hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <LogOut className="mr-3 h-5 w-5" />
            Logout
          </button>
        </div>
      </div>
      
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="fixed top-4 left-4 z-40 p-2 bg-zinc-900 text-white rounded-lg lg:hidden"
        >
          <Menu className="h-6 w-6" />
        </button>
      )}
    </>
  );
};
