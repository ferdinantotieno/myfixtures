// src/App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './LandingPage';
import NotAuthorised from './NotAuthorised';
import NotFound from './NotFound';
import Login from './Login';
import Register from './Register';
import CustomerDashboard from './CustomerDashboard';
import DeliveryDashboard from './DeliveryDashboard';
import AdminDashboard from './AdminDashboard';
import SidebarLayout from './SidebarLayout';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public routes – Navbar shown on the Landing page */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/not-authorised" element={<NotAuthorised />} />

          {/* Dashboard routes – role-gated, wrapped in the Sidebar layout */}
          <Route
            path="/admin-dashboard/*"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <SidebarLayout>
                  <AdminDashboard />
                </SidebarLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/customer-dashboard/*"
            element={
              <ProtectedRoute allowedRoles={['customer']}>
                <SidebarLayout>
                  <CustomerDashboard />
                </SidebarLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/delivery-dashboard/*"
            element={
              <ProtectedRoute allowedRoles={['deliveryperson']}>
                <SidebarLayout>
                  <DeliveryDashboard />
                </SidebarLayout>
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
