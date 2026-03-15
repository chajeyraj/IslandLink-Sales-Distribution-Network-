import React, { useState } from 'react';
import { 
  Truck, 
  MapPin, 
  Calendar, 
  User as UserIcon,
  Navigation,
  CheckCircle2,
  Clock,
  Search
} from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { Modal } from '@/src/components/common/Modal';
import { Input } from '@/src/components/common/Input';
import { cn } from '@/src/utils';

export const LogisticsDeliveries = () => {
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [isTrackingModalOpen, setIsTrackingModalOpen] = useState(false);
  const [activeDelivery, setActiveDelivery] = useState<any>(null);

  const deliveries = [
    { id: 'DEL-001', orderId: 'ORD-102', destination: 'Kandy Retail Hub', driver: 'Sunil Perera', status: 'IN_TRANSIT', eta: '14:30', progress: 65 },
    { id: 'DEL-002', orderId: 'ORD-105', destination: 'Galle Supermart', driver: 'Kamal Silva', status: 'SCHEDULED', eta: '16:45', progress: 0 },
    { id: 'DEL-003', orderId: 'ORD-108', destination: 'Negombo Stores', driver: 'Nimal Perera', status: 'COMPLETED', eta: '11:20', progress: 100 },
  ];

  const handleTrack = (delivery: any) => {
    setActiveDelivery(delivery);
    setIsTrackingModalOpen(true);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Delivery Operations</h1>
          <p className="text-zinc-500">Track and manage island-wide distribution routes.</p>
        </div>
        <Button onClick={() => setIsScheduleModalOpen(true)}>
          <Calendar className="mr-2 h-4 w-4" /> Schedule New
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {deliveries.map((delivery) => (
            <div key={delivery.id} className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className={cn(
                    "p-2 rounded-lg",
                    delivery.status === 'IN_TRANSIT' ? "bg-blue-50 text-blue-600" :
                    delivery.status === 'COMPLETED' ? "bg-emerald-50 text-emerald-600" : "bg-zinc-50 text-zinc-600"
                  )}>
                    <Truck className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-zinc-900">{delivery.id}</h3>
                    <p className="text-xs text-zinc-500">Order: {delivery.orderId}</p>
                  </div>
                </div>
                <span className={cn(
                  "px-3 py-1 rounded-full text-xs font-bold",
                  delivery.status === 'IN_TRANSIT' ? "bg-blue-100 text-blue-800" :
                  delivery.status === 'COMPLETED' ? "bg-emerald-100 text-emerald-800" : "bg-zinc-100 text-zinc-800"
                )}>
                  {delivery.status.replace('_', ' ')}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="flex items-center space-x-3">
                  <MapPin className="h-4 w-4 text-zinc-400" />
                  <div className="text-sm">
                    <p className="text-zinc-500">Destination</p>
                    <p className="font-medium text-zinc-900">{delivery.destination}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <UserIcon className="h-4 w-4 text-zinc-400" />
                  <div className="text-sm">
                    <p className="text-zinc-500">Driver</p>
                    <p className="font-medium text-zinc-900">{delivery.driver}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Navigation className="h-4 w-4 text-zinc-400" />
                  <div className="text-sm">
                    <p className="text-zinc-500">ETA</p>
                    <p className="font-medium text-zinc-900">{delivery.eta}</p>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3">
                <Button variant="outline" className="flex-1" onClick={() => handleTrack(delivery)}>View Route</Button>
                {delivery.status === 'IN_TRANSIT' && (
                  <Button className="flex-1 bg-blue-600 hover:bg-blue-700" onClick={() => handleTrack(delivery)}>Track GPS</Button>
                )}
                {delivery.status === 'SCHEDULED' && (
                  <Button className="flex-1">Start Delivery</Button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="bg-zinc-900 text-white p-6 rounded-2xl shadow-xl">
            <h3 className="font-bold mb-4 flex items-center">
              <Navigation className="mr-2 h-5 w-5 text-emerald-500" /> Live Fleet Status
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-zinc-400">Active Vehicles</span>
                <span className="font-bold">42 / 50</span>
              </div>
              <div className="w-full h-2 bg-zinc-800 rounded-full">
                <div className="h-full bg-emerald-500 rounded-full" style={{width: '84%'}} />
              </div>
              <div className="pt-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center"><CheckCircle2 className="h-3 w-3 mr-1 text-emerald-500" /> On Time</span>
                  <span>92%</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center"><Clock className="h-3 w-3 mr-1 text-amber-500" /> Delayed</span>
                  <span>8%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm">
            <h3 className="font-bold text-zinc-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              <button className="p-4 bg-zinc-50 rounded-xl hover:bg-zinc-100 transition-colors text-center">
                <Truck className="h-6 w-6 mx-auto mb-2 text-zinc-600" />
                <span className="text-xs font-medium text-zinc-700">Add Vehicle</span>
              </button>
              <button className="p-4 bg-zinc-50 rounded-xl hover:bg-zinc-100 transition-colors text-center">
                <UserIcon className="h-6 w-6 mx-auto mb-2 text-zinc-600" />
                <span className="text-xs font-medium text-zinc-700">Add Driver</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Schedule Modal */}
      <Modal 
        isOpen={isScheduleModalOpen} 
        onClose={() => setIsScheduleModalOpen(false)} 
        title="Schedule New Delivery"
      >
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsScheduleModalOpen(false); }}>
          <Input label="Order ID" placeholder="e.g. ORD-501" required />
          <Input label="Destination" placeholder="e.g. Colombo 07" required />
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-zinc-700">Vehicle</label>
              <select className="w-full h-10 px-3 rounded-lg border border-zinc-200 text-sm focus:ring-2 focus:ring-emerald-500">
                <option>Truck A-102</option>
                <option>Van B-405</option>
                <option>Lorry C-900</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-zinc-700">Driver</label>
              <select className="w-full h-10 px-3 rounded-lg border border-zinc-200 text-sm focus:ring-2 focus:ring-emerald-500">
                <option>Sunil Perera</option>
                <option>Kamal Silva</option>
                <option>Nimal Perera</option>
              </select>
            </div>
          </div>
          <Button type="submit" className="w-full">Confirm Schedule</Button>
        </form>
      </Modal>

      {/* Tracking Modal */}
      <Modal 
        isOpen={isTrackingModalOpen} 
        onClose={() => setIsTrackingModalOpen(false)} 
        title={`Tracking Delivery ${activeDelivery?.id}`}
      >
        <div className="space-y-6">
          <div className="aspect-video bg-zinc-100 rounded-xl flex items-center justify-center border-2 border-dashed border-zinc-200">
            <div className="text-center">
              <MapPin className="h-8 w-8 text-emerald-500 mx-auto mb-2 animate-bounce" />
              <p className="text-sm text-zinc-500 font-medium">Live GPS Map View</p>
              <p className="text-xs text-zinc-400">Simulated tracking for {activeDelivery?.destination}</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-zinc-500">Delivery Progress</span>
              <span className="text-sm font-bold text-emerald-600">{activeDelivery?.progress}%</span>
            </div>
            <div className="w-full h-2 bg-zinc-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-500 transition-all duration-1000" 
                style={{ width: `${activeDelivery?.progress}%` }} 
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 p-4 bg-zinc-50 rounded-xl">
            <div>
              <p className="text-xs text-zinc-500">Current Speed</p>
              <p className="font-bold text-zinc-900">45 km/h</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500">Last Updated</p>
              <p className="font-bold text-zinc-900">Just now</p>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

