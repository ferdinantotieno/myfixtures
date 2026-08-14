// src/DeliveryDashboard.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import api from './api/api';
import StatCard from './components/StatCard';

const DeliveryDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('deliveryperson/dashboard/');
        setStats(data);
      } catch (error) {
        console.error('Failed to load delivery stats', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const currency = (n) => `KSh ${Number(n || 0).toLocaleString()}`;

  return (
    <div className="min-h-screen bg-cream-50">
      <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/')} className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-teal-600 to-navy-800 flex items-center justify-center text-white">
                <i className="bi bi-truck"></i>
              </div>
              <span className="font-display text-lg font-bold text-navy-800">
                KB<span className="text-teal-600">Fixtures</span>
              </span>
            </button>
            <span className="hidden sm:inline-flex px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold">
              Delivery Person
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-full">
              <div className="w-7 h-7 rounded-full bg-amber-500 text-white flex items-center justify-center text-sm font-bold">
                {user?.username?.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm font-semibold text-gray-800">{user?.username}</span>
            </div>
            <button
              onClick={handleLogout}
              className="px-3 py-2 rounded-lg border border-red-300 text-red-600 text-sm font-medium hover:bg-red-500 hover:text-white transition"
            >
              <i className="bi bi-box-arrow-right"></i>
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-navy-900">
            Delivery Dashboard
          </h1>
          <p className="text-gray-500 mt-1">Welcome back, {user?.username}. Here are your delivery stats.</p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse bg-gray-100 rounded-2xl h-28"></div>
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard icon="bi-truck" label="Total Deliveries" value={stats?.total_deliveries ?? 0} accent="teal" />
              <StatCard icon="bi-bank" label="Total Amount" value={currency(stats?.total_amount)} accent="copper" />
              <StatCard icon="bi-calendar-day" label="Today" value={currency(stats?.today_amount)} accent="navy" />
              <StatCard icon="bi-calendar-week" label="This Week" value={currency(stats?.weekly_amount)} accent="green" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
              <StatCard icon="bi-calendar-month" label="This Month" value={currency(stats?.monthly_amount)} accent="amber" />
              <StatCard icon="bi-calendar-year" label="This Year" value={currency(stats?.yearly_amount)} accent="teal" />
              <StatCard
                icon="bi-check-circle"
                label="Completed"
                value={stats?.completed_deliveries ?? 0}
                sub={`${stats?.pending_deliveries ?? 0} pending`}
                accent="copper"
              />
            </div>

            <div className="mt-8 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-bold text-navy-900 mb-4 flex items-center gap-2">
                <i className="bi bi-info-circle text-teal-600"></i> Performance Summary
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-2xl font-bold text-teal-600">{stats?.total_deliveries ?? 0}</p>
                  <p className="text-xs text-gray-500 mt-1">Total</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-2xl font-bold text-amber-600">{stats?.pending_deliveries ?? 0}</p>
                  <p className="text-xs text-gray-500 mt-1">Pending</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-2xl font-bold text-green-600">{stats?.completed_deliveries ?? 0}</p>
                  <p className="text-xs text-gray-500 mt-1">Completed</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-2xl font-bold text-navy-800">{currency(stats?.total_amount)}</p>
                  <p className="text-xs text-gray-500 mt-1">Value</p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DeliveryDashboard;
