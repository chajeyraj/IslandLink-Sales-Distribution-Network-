import React from 'react';
import { 
  Settings, 
  Bell, 
  Shield, 
  Database, 
  Globe, 
  Mail,
  Save,
  RefreshCw
} from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { Input } from '@/src/components/common/Input';

export const SystemSettings = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900">System Settings</h1>
        <p className="text-zinc-500">Configure global parameters and system behavior.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-2">
          {[
            { name: 'General', icon: Settings, active: true },
            { name: 'Notifications', icon: Bell, active: false },
            { name: 'Security', icon: Shield, active: false },
            { name: 'Data & Backup', icon: Database, active: false },
            { name: 'Regional', icon: Globe, active: false },
          ].map((item) => (
            <button
              key={item.name}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                item.active 
                  ? "bg-emerald-50 text-emerald-700" 
                  : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900"
              }`}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.name}</span>
            </button>
          ))}
        </div>

        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white p-8 rounded-2xl border border-zinc-100 shadow-sm space-y-8">
            <section className="space-y-4">
              <h3 className="text-lg font-bold text-zinc-900">Company Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Company Name" defaultValue="IslandLink Sales Distribution Network" />
                <Input label="Support Email" defaultValue="support@islandlink.lk" />
                <Input label="Contact Number" defaultValue="+94 11 234 5678" />
                <Input label="Tax ID" defaultValue="VAT-987654321" />
              </div>
            </section>

            <section className="space-y-4 border-t border-zinc-100 pt-8">
              <h3 className="text-lg font-bold text-zinc-900">Distribution Parameters</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-zinc-700">Default Currency</label>
                  <select className="w-full h-10 px-3 rounded-lg border border-zinc-200 text-sm focus:ring-2 focus:ring-emerald-500">
                    <option>LKR - Sri Lankan Rupee</option>
                    <option>USD - US Dollar</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-zinc-700">Time Zone</label>
                  <select className="w-full h-10 px-3 rounded-lg border border-zinc-200 text-sm focus:ring-2 focus:ring-emerald-500">
                    <option>Asia/Colombo (GMT+5:30)</option>
                  </select>
                </div>
                <Input label="Minimum Order Value" type="number" defaultValue="5000" />
                <Input label="Delivery Fee (Flat Rate)" type="number" defaultValue="500" />
              </div>
            </section>

            <section className="space-y-4 border-t border-zinc-100 pt-8">
              <h3 className="text-lg font-bold text-zinc-900">System Maintenance</h3>
              <div className="flex items-center justify-between p-4 bg-zinc-50 rounded-xl border border-zinc-100">
                <div>
                  <p className="text-sm font-bold text-zinc-900">Clear System Cache</p>
                  <p className="text-xs text-zinc-500">Improve performance by clearing temporary data.</p>
                </div>
                <Button variant="outline" size="sm">
                  <RefreshCw className="mr-2 h-4 w-4" /> Clear Cache
                </Button>
              </div>
            </section>

            <div className="flex justify-end pt-4">
              <Button className="px-8">
                <Save className="mr-2 h-4 w-4" /> Save Changes
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
