// src/config/sidebarNav.js
// Centralised, role-based navigation + permission definitions.
// Adding a new menu / permission only requires updating this file.

export const ROLES = {
  ADMIN: 'admin',
  CUSTOMER: 'customer',
  DELIVERY: 'deliveryperson',
};

// Every role is allowed to view its own dashboard(s).
export const DASHBOARD_ROUTES = {
  [ROLES.ADMIN]: '/admin-dashboard',
  [ROLES.CUSTOMER]: '/customer-dashboard',
  [ROLES.DELIVERY]: '/delivery-dashboard',
};

/**
 * Sidebar menu definition per role.
 * `tab` maps directly to the `activeTab` each Dashboard already manages, so the
 * sidebar drives the existing tab state instead of requiring route changes.
 * Icons use bootstrap-icons (already a project dependency).
 */
export const SIDEBAR_MENU = {
  [ROLES.ADMIN]: [
    { id: 'overview', label: 'Dashboard', icon: 'bi-grid-1x2-fill', tab: 'overview' },
    { id: 'products', label: 'Products', icon: 'bi-box-seam', tab: 'products' },
    { id: 'orders', label: 'Orders', icon: 'bi-receipt-cutoff', tab: 'orders' },
    { id: 'notices', label: 'Notices', icon: 'bi-bell', tab: 'notices' },
  ],
  [ROLES.CUSTOMER]: [
    { id: 'overview', label: 'Overview', icon: 'bi-grid-1x2-fill', tab: 'overview' },
    { id: 'shop', label: 'Shop', icon: 'bi-bag-check', tab: 'products' },
    { id: 'orders', label: 'My Orders', icon: 'bi-receipt-cutoff', tab: 'orders' },
    { id: 'notices', label: 'Notices', icon: 'bi-bell', tab: 'notices' },
    { id: 'feedback', label: 'Feedback', icon: 'bi-chat-dots', tab: 'feedback' },
  ],
  [ROLES.DELIVERY]: [
    { id: 'overview', label: 'Overview', icon: 'bi-grid-1x2-fill', tab: 'overview' },
    { id: 'assigned', label: 'Assigned Orders', icon: 'bi-truck', tab: 'orders' },
  ],
};

/** Custom event name used to notify the active Dashboard of a tab change. */
export const NAVIGATE_EVENT = 'dashboard:navigate';

/** Role-specific colour accents for the sidebar header / active state. */
export const ROLE_ACCENT = {
  [ROLES.ADMIN]: { bg: 'bg-navy-800', hover: 'hover:bg-navy-900', text: 'text-white' },
  [ROLES.CUSTOMER]: { bg: 'bg-teal-600', hover: 'hover:bg-teal-700', text: 'text-white' },
  [ROLES.DELIVERY]: { bg: 'bg-amber-500', hover: 'hover:bg-amber-600', text: 'text-white' },
};

/**
 * Return the sidebar menu items the given role is permitted to see.
 * Used by <Sidebar /> so unauthorised links never render.
 */
export const getSidebarMenu = (role) => SIDEBAR_MENU[role] || [];

/**
 * Permission map: actions that each role is allowed to perform.
 * Extend here when adding gated functionality.
 */
const ROLE_PERMISSIONS = {
  [ROLES.ADMIN]: [
    'manage_products',
    'manage_orders',
    'manage_notices',
    'view_users',
    'view_reports',
  ],
  [ROLES.CUSTOMER]: ['browse_products', 'place_order', 'view_own_orders', 'post_feedback'],
  [ROLES.DELIVERY]: ['view_assigned_orders', 'update_delivery_status'],
};

/**
 * Function-level RBAC helper.
 * Usage: {hasPermission(user?.role, 'manage_products') && <button .../>}
 */
export const hasPermission = (role, action) =>
  Boolean(role && ROLE_PERMISSIONS[role]?.includes(action));

export const PERMISSIONS = {
  ADMIN: ROLES.ADMIN,
  CUSTOMER: ROLES.CUSTOMER,
  DELIVERY: ROLES.DELIVERY,
};

export default SIDEBAR_MENU;