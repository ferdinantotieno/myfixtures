// src/context/DashboardContext.jsx
// Shared layout state consumed by <SidebarLayout />, <Sidebar /> and the
// individual Dashboard pages so the sidebar can drive the active tab.
import React, { createContext, useContext } from 'react';

export const DashboardContext = createContext(null);

export const DashboardProvider = ({ children, value }) => (
  <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>
);

export const useDashboard = () => useContext(DashboardContext);

export default DashboardContext;