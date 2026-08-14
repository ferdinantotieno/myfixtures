// src/SidebarLayout.jsx
// Wraps a role's Dashboard with a role-aware, collapsible Sidebar.
// Maintains the activeTab state (read from the URL ?tab= on load) so the
// sidebar highlight stays correct. When a Sidebar item is clicked the layout
// updates the URL (?tab=...) and dispatches a `dashboard:navigate` CustomEvent
// that the mounted Dashboard listens for to switch its own `activeTab`.
//
// Usage:
//   <ProtectedRoute allowedRoles={['admin']}>
//     <SidebarLayout><AdminDashboard /></SidebarLayout>
//   </ProtectedRoute>
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { DashboardProvider } from './context/DashboardContext';
import Sidebar from './components/Sidebar';
import { ROLES, NAVIGATE_EVENT } from './config/sidebarNav';

const ROLE_FOR_PATH = {
  '/admin-dashboard': ROLES.ADMIN,
  '/customer-dashboard': ROLES.CUSTOMER,
  '/delivery-dashboard': ROLES.DELIVERY,
};

const SidebarLayout = ({ children }) => {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const role = ROLE_FOR_PATH[location.pathname] || user?.role || ROLES.CUSTOMER;
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState(
    new URLSearchParams(location.search).get('tab') || role
  );

  // Keep activeTab in sync with URL ?tab= (clicking sidebar items, back/forward).
  useEffect(() => {
    const tab = new URLSearchParams(location.search).get('tab');
    if (tab) setActiveTab(tab);
  }, [location.search]);

  // Listen for tab changes emitted by the Dashboard (e.g. after creating an
  // item) so the sidebar highlight follows the actual active view.
  useEffect(() => {
    const handler = (e) => setActiveTab(e.detail?.tab || e.detail?.id);
    window.addEventListener(NAVIGATE_EVENT, handler);
    return () => window.removeEventListener(NAVIGATE_EVENT, handler);
  }, []);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  // Same-role: update URL + notify the mounted Dashboard to switch tabs.
  const handleNavigate = (nextTab) => {
    if (!nextTab) return;
    const search = new URLSearchParams(location.search);
    search.set('tab', nextTab);
    navigate(`${location.pathname}?${search.toString()}`, { replace: true });
    window.dispatchEvent(
      new CustomEvent(NAVIGATE_EVENT, { detail: { tab: nextTab } })
    );
  };

  const ctxValue = { sidebarOpen, role, activeTab, setActiveTab: handleNavigate };

  return (
    <DashboardProvider value={ctxValue}>
      <div className="min-h-screen bg-cream-50 flex">
        <Sidebar
          open={sidebarOpen}
          onToggle={toggleSidebar}
          activeItem={activeTab}
          onNavigate={handleNavigate}
        />

        <main
          className={`flex-1 transition-all duration-300 ${
            sidebarOpen ? 'ml-64' : 'ml-14'
          }`}
        >
          {/* Mobile header */}
          <div className="lg:hidden sticky top-0 z-30 bg-white border-b border-gray-200 px-4 h-14 flex items-center justify-between">
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-lg text-navy-800 hover:bg-gray-100"
            >
              <i className={`bi ${sidebarOpen ? 'bi-x-lg' : 'bi-list'}`} />
            </button>
            <span className="font-display text-lg font-bold text-navy-900">
              KB<span className="text-teal-600">Fixtures</span>
            </span>
          </div>

          {children}
        </main>
      </div>
    </DashboardProvider>
  );
};

export default SidebarLayout;
