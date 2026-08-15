// // src/components/Navbar.jsx
// import React from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// const Navbar = () => {
//   const { user, isAuthenticated, logout } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate('/');
//   };

//   const dashboardPath = user?.role === 'admin'
//     ? '/admin-dashboard'
//     : user?.role === 'deliveryperson'
//       ? '/delivery-dashboard'
//       : '/customer-dashboard';

//   return (
//     <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-teal-100 shadow-sm">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16">
//           {/* Brand */}
//           <Link to="/" className="flex items-center gap-2 group">
//             <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-teal-600 to-navy-800 flex items-center justify-center text-white shadow-md">
//               <i className="bi bi-droplet-half text-lg"></i>
//             </div>
//             <div className="leading-tight">
//               <span className="font-display text-xl font-bold text-navy-800 tracking-tight">
//                 KB<span className="text-teal-600">Fixtures</span>
//               </span>
//               <span className="block text-[10px] uppercase tracking-widest text-copper-500 font-semibold">
//                 Kitchen &amp; Bath
//               </span>
//             </div>
//           </Link>

//           {/* Desktop links */}
//           <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
//             <Link to="/" className="hover:text-teal-600 transition">Home</Link>
//             <Link to="/#products" className="hover:text-teal-600 transition">Products</Link>
//             <Link to="/#features" className="hover:text-teal-600 transition">Features</Link>
//             <Link to="/#contact" className="hover:text-teal-600 transition">Contact</Link>
//           </div>

//           {/* Auth area */}
//           <div className="flex items-center gap-3">
//             {isAuthenticated ? (
//               <>
//                 <Link
//                   to={dashboardPath}
//                   className="hidden sm:flex items-center gap-2 bg-teal-50 text-teal-700 px-3 py-1.5 rounded-full border border-teal-200 hover:bg-teal-100 transition"
//                 >
//                   <div className="w-6 h-6 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs font-bold">
//                     {user?.username?.charAt(0).toUpperCase()}
//                   </div>
//                   <span className="text-sm font-semibold capitalize">{user?.username}</span>
//                 </Link>
//                 <Link
//                   to={dashboardPath}
//                   className="px-4 py-2 rounded-lg bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition shadow-sm"
//                 >
//                   Dashboard
//                 </Link>
//                 <button
//                   onClick={handleLogout}
//                   className="px-3 py-2 rounded-lg border border-red-300 text-red-600 text-sm font-medium hover:bg-red-500 hover:text-white transition"
//                 >
//                   Logout
//                 </button>
//               </>
//             ) : (
//               <>
//                 <Link
//                   to="/login"
//                   className="px-4 py-2 rounded-lg border border-teal-600 text-teal-700 text-sm font-semibold hover:bg-teal-50 transition"
//                 >
//                   Login
//                 </Link>
//                 <Link
//                   to="/register"
//                   className="px-4 py-2 rounded-lg bg-gradient-to-r from-teal-600 to-navy-800 text-white text-sm font-semibold hover:opacity-90 transition shadow-sm"
//                 >
//                   Get Started
//                 </Link>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
// src/components/Navbar.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const dashboardPath = user?.role === 'admin'
    ? '/admin-dashboard'
    : user?.role === 'deliveryperson'
      ? '/delivery-dashboard'
      : '/customer-dashboard';

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-teal-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-teal-600 to-navy-800 flex items-center justify-center text-white shadow-md">
              <i className="bi bi-droplet-half text-lg"></i>
            </div>
            <div className="leading-tight">
              <span className="font-display text-xl font-bold text-navy-800 tracking-tight">
                KB<span className="text-teal-600">Fixtures</span>
              </span>
              <span className="block text-[10px] uppercase tracking-widest text-copper-500 font-semibold">
                Kitchen &amp; Bath
              </span>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <Link to="/" className="hover:text-teal-600 transition">Home</Link>
            <Link to="/#products" className="hover:text-teal-600 transition">Products</Link>
            <Link to="/#features" className="hover:text-teal-600 transition">Features</Link>
            <Link to="/#contact" className="hover:text-teal-600 transition">Contact</Link>
          </div>

          {/* Auth area */}
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link
                  to={dashboardPath}
                  className="hidden sm:flex items-center gap-2 bg-teal-50 text-teal-700 px-3 py-1.5 rounded-full border border-teal-200 hover:bg-teal-100 transition"
                >
                  <div className="w-6 h-6 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs font-bold">
                    {user?.username?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-semibold capitalize">{user?.username}</span>
                </Link>
                <Link
                  to={dashboardPath}
                  className="px-4 py-2 rounded-lg bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition shadow-sm"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-3 py-2 rounded-lg border border-red-300 text-red-600 hover:bg-red-50 hover:text-red-700 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-lg border border-teal-600 text-teal-700 text-sm font-semibold hover:bg-teal-50 transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-teal-600 to-navy-800 text-white text-sm font-semibold hover:opacity-90 transition shadow-sm"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;