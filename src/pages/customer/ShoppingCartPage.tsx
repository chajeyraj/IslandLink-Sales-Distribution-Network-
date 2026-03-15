import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/src/store';
import { removeFromCart, clearCart } from '@/src/store/slices/cartSlice';
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus } from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { formatCurrency } from '@/src/utils';
import { Link, useNavigate } from 'react-router-dom';

export const ShoppingCartPage = () => {
  const { items, total } = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center space-y-4">
        <div className="p-6 bg-zinc-100 rounded-full">
          <ShoppingBag className="h-12 w-12 text-zinc-400" />
        </div>
        <h2 className="text-2xl font-bold text-zinc-900">Your cart is empty</h2>
        <p className="text-zinc-500">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/customer/products">
          <Button>Start Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900">Shopping Cart</h1>
        <p className="text-zinc-500">Review your items before placing the order.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.productId} className="bg-white p-4 rounded-2xl border border-zinc-100 shadow-sm flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="h-16 w-16 bg-zinc-100 rounded-lg flex items-center justify-center">
                  <ShoppingBag className="h-8 w-8 text-zinc-400" />
                </div>
                <div>
                  <h3 className="font-bold text-zinc-900">{item.name}</h3>
                  <p className="text-sm text-zinc-500">{formatCurrency(item.price)} per unit</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-6">
                <div className="flex items-center border border-zinc-200 rounded-lg overflow-hidden">
                  <button className="p-2 hover:bg-zinc-50 text-zinc-500"><Minus className="h-4 w-4" /></button>
                  <span className="px-4 font-medium">{item.quantity}</span>
                  <button className="p-2 hover:bg-zinc-50 text-zinc-500"><Plus className="h-4 w-4" /></button>
                </div>
                <div className="text-right min-w-[100px]">
                  <p className="font-bold text-zinc-900">{formatCurrency(item.price * item.quantity)}</p>
                </div>
                <button 
                  onClick={() => dispatch(removeFromCart(item.productId))}
                  className="p-2 text-zinc-400 hover:text-red-600 transition-colors"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm space-y-4">
            <h3 className="font-bold text-zinc-900">Order Summary</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Subtotal</span>
                <span className="font-medium">{formatCurrency(total)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Delivery Fee</span>
                <span className="font-medium text-emerald-600">FREE</span>
              </div>
              <div className="pt-4 border-t border-zinc-100 flex justify-between">
                <span className="font-bold text-zinc-900">Total</span>
                <span className="font-bold text-emerald-600 text-xl">{formatCurrency(total)}</span>
              </div>
            </div>
            <Button className="w-full" size="lg">
              Checkout <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
          
          <Button variant="outline" className="w-full" onClick={() => navigate('/customer/products')}>
            Continue Shopping
          </Button>
        </div>
      </div>
    </div>
  );
};
