import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { LoginPage } from './pages/auth/LoginPage';
import { CustomerDashboard } from './pages/customer/CustomerDashboard';
import { ProductCatalog } from './pages/customer/ProductCatalog';
import { HeadOfficeDashboard } from './pages/head-office/HeadOfficeDashboard';
import { RDCInventory } from './pages/rdc/RDCInventory';
import { LogisticsDeliveries } from './pages/logistics/LogisticsDeliveries';
import { ShoppingCartPage } from './pages/customer/ShoppingCartPage';
import { OrderHistoryPage } from './pages/customer/OrderHistoryPage';

import { RDCDashboard } from './pages/rdc/RDCDashboard';
import { LogisticsDashboard } from './pages/logistics/LogisticsDashboard';

import { RDCOrders } from './pages/rdc/RDCOrders';
import { UserManagement } from './pages/admin/UserManagement';
import { SystemSettings } from './pages/admin/SystemSettings';

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          
          <Route element={<DashboardLayout />}>
            {/* Customer Routes */}
            <Route path="/retail_customer/dashboard" element={<CustomerDashboard />} />
            <Route path="/customer/products" element={<ProductCatalog />} />
            <Route path="/customer/orders" element={<OrderHistoryPage />} />
            <Route path="/customer/cart" element={<ShoppingCartPage />} />
            
            {/* RDC Routes */}
            <Route path="/rdc_staff/dashboard" element={<RDCDashboard />} />
            <Route path="/rdc/inventory" element={<RDCInventory />} />
            <Route path="/rdc/orders" element={<RDCOrders />} />
            
            {/* Logistics Routes */}
            <Route path="/logistics_staff/dashboard" element={<LogisticsDashboard />} />
            <Route path="/logistics/deliveries" element={<LogisticsDeliveries />} />
            
            {/* Head Office Routes */}
            <Route path="/head_office/dashboard" element={<HeadOfficeDashboard />} />
            
            {/* Admin Routes */}
            <Route path="/admin/dashboard" element={<div>Admin Dashboard</div>} />
            <Route path="/admin/users" element={<UserManagement />} />
            <Route path="/admin/settings" element={<SystemSettings />} />
          </Route>

          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}
