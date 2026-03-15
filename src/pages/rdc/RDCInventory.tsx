import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/src/store';
import { 
  Package, 
  AlertTriangle, 
  ArrowRightLeft, 
  ClipboardList,
  Plus,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { Modal } from '@/src/components/common/Modal';
import { Input } from '@/src/components/common/Input';
import { formatCurrency, cn } from '@/src/utils';

export const RDCInventory = () => {
  const { items: products } = useSelector((state: RootState) => state.products);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Inventory Management</h1>
          <p className="text-zinc-500">Manage stock levels for Colombo Central RDC.</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" onClick={() => setIsTransferModalOpen(true)}>
            <ArrowRightLeft className="mr-2 h-4 w-4" /> Stock Transfer
          </Button>
          <Button onClick={() => setIsAddModalOpen(true)}>
            <Plus className="mr-2 h-4 w-4" /> Add Product
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm">
          <div className="flex items-center space-x-3 mb-2">
            <Package className="h-5 w-5 text-emerald-600" />
            <span className="text-sm font-medium text-zinc-500">Total Items</span>
          </div>
          <p className="text-2xl font-bold text-zinc-900">1,450 units</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm">
          <div className="flex items-center space-x-3 mb-2">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            <span className="text-sm font-medium text-zinc-500">Low Stock Alerts</span>
          </div>
          <p className="text-2xl font-bold text-zinc-900">12 items</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm">
          <div className="flex items-center space-x-3 mb-2">
            <ClipboardList className="h-5 w-5 text-blue-600" />
            <span className="text-sm font-medium text-zinc-500">Pending Transfers</span>
          </div>
          <p className="text-2xl font-bold text-zinc-900">4 requests</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50 border-b border-zinc-100">
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Product</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Stock Level</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-zinc-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <img src={product.image} alt="" className="h-10 w-10 rounded-lg object-cover" />
                      <div>
                        <p className="font-semibold text-zinc-900">{product.name}</p>
                        <p className="text-xs text-zinc-500">ID: {product.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-600">{product.category}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 h-2 bg-zinc-100 rounded-full max-w-[100px]">
                        <div 
                          className={cn(
                            "h-full rounded-full",
                            product.stock < 100 ? "bg-amber-500" : "bg-emerald-500"
                          )}
                          style={{ width: `${Math.min((product.stock / 500) * 100, 100)}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-zinc-900">{product.stock}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
                      product.stock < 100 ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"
                    )}>
                      {product.stock < 100 ? 'Low Stock' : 'In Stock'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm">Edit</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Modal */}
      <Modal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        title="Add New Product"
      >
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsAddModalOpen(false); }}>
          <Input label="Product Name" placeholder="e.g. Organic Sugar" required />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Price (LKR)" type="number" placeholder="0.00" required />
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-zinc-700">Category</label>
              <select className="w-full h-10 px-3 rounded-lg border border-zinc-200 text-sm focus:ring-2 focus:ring-emerald-500">
                <option>Grains</option>
                <option>Beverages</option>
                <option>Oil</option>
                <option>Spices</option>
              </select>
            </div>
          </div>
          <Input label="Initial Stock" type="number" placeholder="100" required />
          <Button type="submit" className="w-full">Add to Inventory</Button>
        </form>
      </Modal>

      {/* Stock Transfer Modal */}
      <Modal 
        isOpen={isTransferModalOpen} 
        onClose={() => setIsTransferModalOpen(false)} 
        title="Stock Transfer Request"
      >
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsTransferModalOpen(false); }}>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-zinc-700">Select Product</label>
            <select className="w-full h-10 px-3 rounded-lg border border-zinc-200 text-sm focus:ring-2 focus:ring-emerald-500">
              {products.map(p => <option key={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex-1 space-y-1.5">
              <label className="text-sm font-medium text-zinc-700">From RDC</label>
              <Input value="Colombo Central" disabled />
            </div>
            <ArrowRight className="h-5 w-5 text-zinc-400 mt-6" />
            <div className="flex-1 space-y-1.5">
              <label className="text-sm font-medium text-zinc-700">To RDC</label>
              <select className="w-full h-10 px-3 rounded-lg border border-zinc-200 text-sm focus:ring-2 focus:ring-emerald-500">
                <option>Kandy North</option>
                <option>Galle South</option>
                <option>Jaffna East</option>
              </select>
            </div>
          </div>
          <Input label="Quantity" type="number" placeholder="50" required />
          <Button type="submit" className="w-full">Initiate Transfer</Button>
        </form>
      </Modal>
    </div>
  );
};

