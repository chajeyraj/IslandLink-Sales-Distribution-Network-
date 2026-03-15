import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { login } from '@/src/store/slices/authSlice';
import { Button } from '@/src/components/common/Button';
import { Input } from '@/src/components/common/Input';
import { Package } from 'lucide-react';
import { UserRole } from '@/src/types';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('RETAIL_CUSTOMER');
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login
    const mockUser = {
      id: '1',
      email,
      name: email.split('@')[0],
      role,
    };
    dispatch(login(mockUser));
    navigate(`/${role.toLowerCase()}/dashboard`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 p-4">
      <div className="w-full max-w-md space-y-8 bg-white p-8 rounded-2xl shadow-xl border border-zinc-100">
        <div className="text-center">
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-emerald-600 text-white mb-4 shadow-lg shadow-emerald-200">
            <Package className="h-8 w-8" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">IslandLink ISDN</h1>
          <p className="text-zinc-500 mt-2">Sign in to your distribution network</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <Input
            label="Email address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            required
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-zinc-700">Select Role (Demo)</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="flex h-10 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="RETAIL_CUSTOMER">Retail Customer</option>
              <option value="RDC_STAFF">RDC Staff</option>
              <option value="LOGISTICS_STAFF">Logistics Staff</option>
              <option value="HEAD_OFFICE">Head Office Manager</option>
              <option value="ADMIN">System Administrator</option>
            </select>
          </div>

          <Button type="submit" className="w-full" size="lg">
            Sign In
          </Button>
        </form>

        <div className="text-center text-sm">
          <p className="text-zinc-500">
            Don't have an account?{' '}
            <button className="text-emerald-600 font-semibold hover:underline">Register now</button>
          </p>
        </div>
      </div>
    </div>
  );
};
