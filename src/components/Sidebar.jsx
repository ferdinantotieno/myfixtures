// // src/components/Sidebar.jsx
// // Role-based, collapsible navigation sidebar.
// // Renders ONLY the menu items the authenticated user's role is permitted to see
// // (see src/config/sidebarNav.js). Uses bootstrap-icons (project dependency).
// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
// import {
//   getSidebarMenu,
//   ROLE_ACCENT,
//   DASHBOARD_ROUTES,
//   ROLES,
//   NAVIGATE_EVENT,
//   hasPermission,
// } from '../config/sidebarNav';

// const PERMISSION_PREVIEW = [
//   'manage_products',
//   'manage_orders',
//   'view_reports',
//   'place_order',
//   'post_feedback',
// ];

// const Sidebar = ({ open, onToggle, activeItem, onNavigate }) => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();

//   const role = user?.role;
//   const menu = getSidebarMenu(role);
//   const accent = ROLE_ACCENT[role] || ROLE_ACCENT[ROLES.CUSTOMER];

//   // Track the current tab locally so the active indicator updates immediately
//   // after a click (mirrors the Dashboard's activeTab between events).
//   const [current, setCurrent] = useState(activeItem || role);
//   useEffect(() => setCurrent(activeItem || role), [activeItem, role]);

//   const handleLogout = () => {
//     logout();
//     navigate('/');
//   };

//   const handleNavigate = (item) => {
//     if (!item) return;
//     const nextTab = item.tab || item.id;
//     setCurrent(nextTab);
//     onNavigate && onNavigate(nextTab);
//   };

//   const isCurrent = (item) => current === (item.tab || item.id);

//   return (
//     <aside
//       className={`fixed inset-y-0 left-0 z-40 flex flex-col ${accent.bg} text-white transition-all duration-300 ${
//         open ? 'w-64' : 'w-14'
//       }`}
//     >
//       {/* Header */}
//       <div className="flex items-center justify-between h-16 px-3 border-b border-white/20">
//         {open ? (
//           <span className="font-display text-lg font-bold">KB Fixtures</span>
//         ) : (
//           <i className="bi bi-droplet-half text-xl" />
//         )}
//         <button
//           onClick={onToggle}
//           className="p-1 rounded hover:bg-white/20 transition"
//           title={open ? 'Collapse sidebar' : 'Expand sidebar'}
//         >
//           <i className={`bi ${open ? 'bi-chevron-left' : 'bi-chevron-right'}`} />
//         </button>
//       </div>

//       {/* User panel */}
//       {open && (
//         <div className="flex items-center gap-3 p-4 border-b border-white/20">
//           <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold">
//             {user?.username?.charAt(0).toUpperCase() || '•'}
//           </div>
//           <div className="flex-1 overflow-hidden">
//             <p className="font-semibold truncate">{user?.username}</p>
//             <p className="text-xs text-white/70 capitalize">{role}</p>
//           </div>
//         </div>
//       )}

//       {/* Menu */}
//       <nav className="flex-1 overflow-y-auto py-2">
//         <ul className="space-y-1 px-2">
//           {menu.map((item) => {
//             const active = isCurrent(item);
//             return (
//               <li key={item.id}>
//                 <button
//                   type="button"
//                   onClick={() => handleNavigate(item)}
//                   className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition ${
//                     active ? 'bg-white/20 text-white' : `${accent.hover} text-white/80 hover:bg-white/10`
//                   }`}
//                 >
//                   <i className={`bi ${item.icon} text-lg`} />
//                   {open && <span>{item.label}</span>}
//                 </button>
//               </li>
//             );
//           })}
//         </ul>
//       </nav>

//       {/* Footer: role + permission preview + logout */}
//       <div className="p-3 border-t border-white/20">
//         {open && role && (
//           <div className="text-xs text-white/60 space-y-1 mb-2">
//             <p>
//               Role:{' '}
//               <span className="capitalize font-medium text-white/80">{role}</span>
//             </p>
//             <p>Permissions:</p>
//             <ul className="list-disc list-inside pl-2 space-y-0.5">
//               {PERMISSION_PREVIEW.filter((a) => hasPermission(role, a)).map((a) => (
//                 <li key={a}>{a}</li>
//               ))}
//             </ul>
//           </div>
//         )}
//         <button
//           onClick={handleLogout}
//           className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-white/80 hover:bg-white/10 transition ${
//             open ? 'justify-start' : 'justify-center'
//           }`}
//           title="Logout"
//         >
//           <i className="bi bi-box-arrow-right text-lg" />
//           {open && <span>Logout</span>}
//         </button>
//       </div>
//     </aside>
//   );
// };

// export default Sidebar;
//     <div>
//       {/* Header */}
//       <div className="flex items-center justify-between h-16 px-3 border-b border-white/20">
//         {open ? (
//           <span className="font-display text-lg font-bold">KB Fixtures</span>
//         ) : (
//           <i className="bi bi-droplet-half text-xl" />
//         )}
//         <button
//           onClick={onToggle}
//           className="p-1 rounded hover:bg-white/20 transition"
//           title={open ? 'Collapse sidebar' : 'Expand sidebar'}
//         >
//           <i className={`bi ${open ? 'bi-chevron-left' : 'bi-chevron-right'}`} />
//         </button>
//       </div>

//       {/* User panel */}
//       {open && (
//         <div className="flex items-center gap-3 p-4 border-b border-white/20">
//           <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold">
//             {user?.username?.charAt(0).toUpperCase() || '•'}
//           </div>
//           <div className="flex-1 overflow-hidden">
//             <p className="font-semibold truncate">{user?.username}</p>
//             <p className="text-xs text-white/70 capitalize">{role}</p>
//           </div>
//         </div>
//       )}

//       {/* Menu */}
//       <nav className="flex-1 overflow-y-auto py-2">
//         <ul className="space-y-1 px-2">
//           {menu.map((item) => {
//             const active = isCurrent(item);
//             return (
//               <li key={item.id}>
//                 <button
//                   type="button"
//                   onClick={() => handleNavigate(item)}
//                   className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition ${
//                     active
//                       ? 'bg-white/20 text-white'
//                       : `${accent.hover.replace('bg-', 'bg-').replace('-900', '/10').replace('-800', '/10').replace('-700', '/10')} text-white/80 hover:bg-white/10`
//                   }`}
//                 >
//                   <i className={`bi ${item.icon} text-lg`} />
//                   {open && <span>{item.label}</span>}
//                 </button>
//               </li>
//             );
//           })}
//         </ul>
//       </nav>

//       {/* Footer / permissions info */}
//       <div className="p-3 border-t border-white/20">
//         {open && role && (
//           <div className="text-xs text-white/60 space-y-1">
//             <p>Role: <span className="capitalize font-medium text-white/80">{role}</span></p>
//             <p>Permissions:</p>
//             <ul className="list-disc list-inside pl-2 space-y-0.5">
//               {Object.values(
//                 Object.fromEntries(
//                   Object.entries(
//                     {
//                       manage_products: hasPermission(role, 'manage_products'),
//                       manage_orders: hasPermission(role, 'manage_orders'),
//                       view_reports: hasPermission(role, 'view_reports'),
//                       place_order: hasPermission(role, 'place_order'),
//                       post_feedback: hasPermission(role, 'post_feedback'),
//                     }
//                   ).filter(([, v]) => v)
//                 )
//               ).length === 0 && <li>None</li>}
//               {[
//                 'manage_products',
//                 'manage_orders',
//                 'view_reports',
//                 'place_order',
//                 'post_feedback',
//               ]
//                 .filter((a) => hasPermission(role, a))
//                 .map((a) => (
//                   <li key={a}>{a}</li>
//                 ))}
//             </ul>
//           </div>
//         )}
//         <button
//           onClick={handleLogout}
//           className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-white/80 hover:bg-white/10 transition ${
//             open ? 'justify-start' : 'justify-center'
//           }`}
//           title="Logout"
//         >
//           <i className="bi bi-box-arrow-right text-lg" />
//           {open && <span>Logout</span>}
//         </button>
//       </div>
//     </aside>
//   );
// };

// export default Sidebar;

// src/components/Sidebar.jsx
// Role-based, collapsible navigation sidebar.
// Renders ONLY the menu items the authenticated user's role is permitted to see
// (see src/config/sidebarNav.js). Uses bootstrap-icons (project dependency).
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  getSidebarMenu,
  ROLE_ACCENT,
  DASHBOARD_ROUTES,
  ROLES,
  NAVIGATE_EVENT,
  hasPermission,
} from '../config/sidebarNav';

const PERMISSION_PREVIEW = [
  'manage_products',
  'manage_orders',
  'view_reports',
  'place_order',
  'post_feedback',
];

const Sidebar = ({ open, onToggle, activeItem, onNavigate }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const role = user?.role;
  const menu = getSidebarMenu(role);
  const accent = ROLE_ACCENT[role] || ROLE_ACCENT[ROLES.CUSTOMER];

  // Track the current tab locally so the active indicator updates immediately
  // after a click (mirrors the Dashboard's activeTab between events).
  const [current, setCurrent] = useState(activeItem || role);
  useEffect(() => setCurrent(activeItem || role), [activeItem, role]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleNavigate = (item) => {
    if (!item) return;
    const nextTab = item.tab || item.id;
    setCurrent(nextTab);
    onNavigate && onNavigate(nextTab);
  };

  const isCurrent = (item) => current === (item.tab || item.id);

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 flex flex-col ${accent.bg} text-white transition-all duration-300 ${
        open ? 'w-64' : 'w-14'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between h-16 px-3 border-b border-white/20">
        {open ? (
          <span className="font-display text-lg font-bold">KB Fixtures</span>
        ) : (
          <i className="bi bi-droplet-half text-xl" />
        )}
        <button
          onClick={onToggle}
          className="p-1 rounded hover:bg-white/20 transition"
          title={open ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          <i className={`bi ${open ? 'bi-chevron-left' : 'bi-chevron-right'}`} />
        </button>
      </div>

      {/* User panel */}
      {open && (
        <div className="flex items-center gap-3 p-4 border-b border-white/20">
          <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold">
            {user?.username?.charAt(0).toUpperCase() || '•'}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="font-semibold truncate">{user?.username}</p>
            <p className="text-xs text-white/70 capitalize">{role}</p>
          </div>
        </div>
      )}

      {/* Menu */}
      <nav className="flex-1 overflow-y-auto py-2">
        <ul className="space-y-1 px-2">
          {menu.map((item) => {
            const active = isCurrent(item);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavigate(item)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'text-white/80 hover:bg-white/10'
                  }`}
                >
                  <i className={`bi ${item.icon} text-lg`} />
                  {open && <span>{item.label}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer: role + permission preview + logout */}
      <div className="p-3 border-t border-white/20">
        {open && role && (
          <div className="text-xs text-white/60 space-y-1 mb-2">
            <p>
              Role:{' '}
              <span className="capitalize font-medium text-white/80">{role}</span>
            </p>
            <p>Permissions:</p>
            <ul className="list-disc list-inside pl-2 space-y-0.5">
              {PERMISSION_PREVIEW.filter((a) => hasPermission(role, a)).map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        )}
        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-white/80 hover:bg-white/10 transition ${
            open ? 'justify-start' : 'justify-center'
          }`}
          title="Logout"
        >
          <i className="bi bi-box-arrow-right text-lg" />
          {open && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;