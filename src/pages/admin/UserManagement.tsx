import React, { useState } from 'react';
import { 
  Users, 
  UserPlus, 
  Search, 
  Shield, 
  Mail, 
  MoreVertical,
  UserCheck,
  UserX,
  Edit2
} from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { Modal } from '@/src/components/common/Modal';
import { Input } from '@/src/components/common/Input';
import { cn } from '@/src/utils';

export const UserManagement = () => {
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);

  const users = [
    { id: 'USR-001', name: 'Admin User', email: 'admin@islandlink.lk', role: 'ADMIN', status: 'ACTIVE' },
    { id: 'USR-002', name: 'Sunil Perera', email: 'sunil@islandlink.lk', role: 'LOGISTICS_STAFF', status: 'ACTIVE' },
    { id: 'USR-003', name: 'Kamal Silva', email: 'kamal@islandlink.lk', role: 'RDC_STAFF', status: 'ACTIVE' },
    { id: 'USR-004', name: 'Green Grocers', email: 'contact@greengrocers.lk', role: 'RETAIL_CUSTOMER', status: 'INACTIVE' },
    { id: 'USR-005', name: 'Jane Doe', email: 'jane@islandlink.lk', role: 'HEAD_OFFICE', status: 'ACTIVE' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">User Management</h1>
          <p className="text-zinc-500">Manage system access and roles for all stakeholders.</p>
        </div>
        <Button onClick={() => setIsAddUserModalOpen(true)}>
          <UserPlus className="mr-2 h-4 w-4" /> Add New User
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm">
          <div className="flex items-center space-x-3 mb-2">
            <Users className="h-5 w-5 text-blue-600" />
            <span className="text-sm font-medium text-zinc-500">Total Users</span>
          </div>
          <p className="text-2xl font-bold text-zinc-900">124</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm">
          <div className="flex items-center space-x-3 mb-2">
            <Shield className="h-5 w-5 text-emerald-600" />
            <span className="text-sm font-medium text-zinc-500">Staff Members</span>
          </div>
          <p className="text-2xl font-bold text-zinc-900">42</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm">
          <div className="flex items-center space-x-3 mb-2">
            <UserCheck className="h-5 w-5 text-purple-600" />
            <span className="text-sm font-medium text-zinc-500">Active Retailers</span>
          </div>
          <p className="text-2xl font-bold text-zinc-900">82</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search by name or email..."
              className="w-full pl-10 pr-4 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">Export CSV</Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50 border-b border-zinc-100">
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Role</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-zinc-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-600 font-bold">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-zinc-900">{user.name}</p>
                        <p className="text-xs text-zinc-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-zinc-600 font-medium">{user.role.replace('_', ' ')}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-0.5 rounded-full text-xs font-medium",
                      user.status === 'ACTIVE' ? "bg-emerald-100 text-emerald-800" : "bg-zinc-100 text-zinc-800"
                    )}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end space-x-2">
                      <Button variant="ghost" size="sm"><Edit2 className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50">
                        <UserX className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal 
        isOpen={isAddUserModalOpen} 
        onClose={() => setIsAddUserModalOpen(false)} 
        title="Add New System User"
      >
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsAddUserModalOpen(false); }}>
          <Input label="Full Name" placeholder="e.g. John Doe" required />
          <Input label="Email Address" type="email" placeholder="john@islandlink.lk" required />
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-zinc-700">System Role</label>
            <select className="w-full h-10 px-3 rounded-lg border border-zinc-200 text-sm focus:ring-2 focus:ring-emerald-500">
              <option value="RETAIL_CUSTOMER">Retail Customer</option>
              <option value="RDC_STAFF">RDC Staff</option>
              <option value="LOGISTICS_STAFF">Logistics Staff</option>
              <option value="HEAD_OFFICE">Head Office</option>
              <option value="ADMIN">Administrator</option>
            </select>
          </div>
          <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-100">
            <p className="text-xs text-zinc-500 leading-relaxed">
              An invitation email will be sent to the user to set their password and complete their profile setup.
            </p>
          </div>
          <Button type="submit" className="w-full">Create User Account</Button>
        </form>
      </Modal>
    </div>
  );
};
