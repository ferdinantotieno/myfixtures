// // src/AdminDashboard.jsx
// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from './context/AuthContext';
// import api from './api/api';
// import StatCard from './components/StatCard';

// const AdminDashboard = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const [stats, setStats] = useState(null);
//   const [products, setProducts] = useState([]);
//   const [orders, setOrders] = useState([]);
//   const [notices, setNotices] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [activeTab, setActiveTab] = useState('overview');

// // product form
//   const [productForm, setProductForm] = useState({
//     name: '', category: 'Kitchen', description: '', price: '', stock: '',
//   });
//   const [productImage, setProductImage] = useState(null);
//   const [editingId, setEditingId] = useState(null);
//   const [productMsg, setProductMsg] = useState(null);

//   // notice form
//   const [noticeForm, setNoticeForm] = useState({ title: '', message: '', targets: 'ALL', is_important: false });
//   const [noticeMsg, setNoticeMsg] = useState(null);

//   useEffect(() => {
//     fetchAll();
//   }, []);

//   const fetchAll = async () => {
//     setLoading(true);
//     try {
//       const [statsRes, prodRes, orderRes, noticeRes] = await Promise.all([
//         api.get('admincheckout/auth/admindashboard/'),
//         api.get('admincheckout/products/'),
//         api.get('admincheckout/orders/'),
//         api.get('admincheckout/notice/'),
//       ]);
//       setStats(statsRes.data);
//       setProducts(prodRes.data);
//       setOrders(orderRes.data);
//       setNotices(noticeRes.data);
//     } catch (error) {
//       console.error('Failed to load admin data', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleLogout = () => {
//     logout();
//     navigate('/');
//   };

// const currency = (n) => `KSh ${Number(n || 0).toLocaleString()}`;

//   const handleProductSubmit = async (e) => {
//     e.preventDefault();
//     setProductMsg(null);
//     const payload = new FormData();
//     payload.append('name', productForm.name);
//     payload.append('category', productForm.category);
//     payload.append('description', productForm.description);
//     payload.append('price', productForm.price);
//     payload.append('stock', productForm.stock);
//     if (productImage) {
//       payload.append('image', productImage);
//     }
//     const config = { headers: { 'Content-Type': 'multipart/form-data' } };
//     try {
//       if (editingId) {
//         await api.patch(`admincheckout/products/${editingId}/`, payload, config);
//         setProductMsg({ type: 'success', text: 'Product updated!' });
//       } else {
//         await api.post('admincheckout/products/', payload, config);
//         setProductMsg({ type: 'success', text: 'Product created!' });
//       }
//       setProductForm({ name: '', category: 'Kitchen', description: '', price: '', stock: '' });
//       setProductImage(null);
//       setEditingId(null);
//       const prodRes = await api.get('admincheckout/products/');
//       setProducts(prodRes.data);
//       const statsRes = await api.get('admincheckout/auth/admindashboard/');
//       setStats(statsRes.data);
//     } catch (error) {
//       setProductMsg({ type: 'error', text: 'Failed to save product' });
//     }
//   };

//   const editProduct = (product) => {
//     setEditingId(product.id);
//     setProductForm({
//       name: product.name,
//       category: product.category,
//       description: product.description || '',
//       price: product.price,
//       stock: product.stock,
//     });
//     setProductImage(null);
//     setActiveTab('products');
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const deleteProduct = async (id) => {
//     if (!window.confirm('Delete this product?')) return;
//     try {
//       await api.delete(`admincheckout/products/${id}/`);
//       const prodRes = await api.get('admincheckout/products/');
//       setProducts(prodRes.data);
//     } catch (error) {
//       alert('Failed to delete product');
//     }
//   };

//   const handleNoticeSubmit = async (e) => {
//     e.preventDefault();
//     setNoticeMsg(null);
//     try {
//       await api.post('admincheckout/notice/', noticeForm);
//       setNoticeMsg({ type: 'success', text: 'Notice published!' });
//       setNoticeForm({ title: '', message: '', targets: 'ALL', is_important: false });
//       const noticeRes = await api.get('admincheckout/notice/');
//       setNotices(noticeRes.data);
//     } catch (error) {
//       setNoticeMsg({ type: 'error', text: 'Failed to publish notice' });
//     }
//   };

//   const updateOrderStatus = async (id, status) => {
//     try {
//       await api.patch(`admincheckout/orders/${id}/`, { status });
//       const orderRes = await api.get('admincheckout/orders/');
//       setOrders(orderRes.data);
//     } catch (error) {
//       alert('Failed to update order status');
//     }
//   };

//   const tabs = ['overview', 'products', 'orders', 'notices'];

//   return (
//     <div className="min-h-screen bg-cream-50">
//       <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-gray-200">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
//           <div className="flex items-center gap-3">
//             <button onClick={() => navigate('/')} className="flex items-center gap-2">
//               <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-navy-800 to-teal-600 flex items-center justify-center text-white">
//                 <i className="bi bi-shield-lock"></i>
//               </div>
//               <span className="font-display text-lg font-bold text-navy-800">
//                 KB<span className="text-teal-600">Fixtures</span>
//               </span>
//             </button>
//             <span className="hidden sm:inline-flex px-2.5 py-1 rounded-full bg-navy-800/10 text-navy-800 text-xs font-semibold">
//               Admin
//             </span>
//           </div>
//           <div className="flex items-center gap-3">
//             <div className="hidden sm:flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-full">
//               <div className="w-7 h-7 rounded-full bg-navy-800 text-white flex items-center justify-center text-sm font-bold">
//                 {user?.username?.charAt(0).toUpperCase()}
//               </div>
//               <span className="text-sm font-semibold text-gray-800">{user?.username}</span>
//             </div>
//             <button
//               onClick={handleLogout}
//               className="px-3 py-2 rounded-lg border border-red-300 text-red-600 text-sm font-medium hover:bg-red-500 hover:text-white transition"
//             >
//               <i className="bi bi-box-arrow-right"></i>
//             </button>
//           </div>
//         </div>
//       </nav>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="mb-8">
//           <h1 className="font-display text-3xl font-bold text-navy-900">Admin Dashboard</h1>
//           <p className="text-gray-500 mt-1">Manage your fixtures platform.</p>
//         </div>

//         {/* Tabs */}
//         <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
//           {tabs.map((tab) => (
//             <button
//               key={tab}
//               onClick={() => { setActiveTab(tab); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
//               className={`px-4 py-2 rounded-xl text-sm font-semibold capitalize transition ${
//                 activeTab === tab
//                   ? 'bg-navy-800 text-white shadow-md'
//                   : 'bg-white text-gray-600 border border-gray-200 hover:bg-navy-800/5'
//               }`}
//             >
//               {tab}
//             </button>
//           ))}
//         </div>

//         {/* Overview */}
//         {activeTab === 'overview' && (
//           <div>
//             {loading ? (
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//                 {[1, 2, 3, 4].map((i) => (
//                   <div key={i} className="animate-pulse bg-gray-100 rounded-2xl h-28"></div>
//                 ))}
//               </div>
//             ) : (
//               <>
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//                   <StatCard icon="bi-people" label="Total Users" value={stats?.total_users ?? 0} accent="teal" />
//                   <StatCard icon="bi-person-badge" label="Customers" value={stats?.total_customers ?? 0} accent="navy" />
//                   <StatCard icon="bi-truck" label="Delivery Persons" value={stats?.total_delivery_persons ?? 0} accent="copper" />
//                   <StatCard icon="bi-box-seam" label="Products" value={stats?.total_products ?? 0} accent="green" />
//                 </div>
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
//                   <StatCard icon="bi-bag-check" label="Orders" value={stats?.total_orders ?? 0} accent="amber" />
//                   <StatCard icon="bi-truck" label="Deliveries" value={stats?.total_deliveries ?? 0} accent="teal" />
//                   <StatCard icon="bi-credit-card" label="Payments" value={stats?.total_payments ?? 0} accent="copper" />
//                   <StatCard icon="bi-cash-coin" label="Revenue" value={currency(stats?.total_revenue)} accent="green" />
//                 </div>
//               </>
//             )}
//           </div>
//         )}

//         {/* Products */}
//         {activeTab === 'products' && (
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//             <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 h-fit">
//               <h3 className="font-bold text-navy-900 mb-4">
//                 {editingId ? 'Edit Product' : 'Add Product'}
//               </h3>
//               {productMsg && (
//                 <div className={`mb-4 text-sm p-3 rounded-xl ${productMsg.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
//                   {productMsg.text}
//                 </div>
//               )}
//               <form onSubmit={handleProductSubmit} className="space-y-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
//                   <input
//                     type="text"
//                     value={productForm.name}
//                     onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
//                     required
//                     className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-300 outline-none"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
//                   <select
//                     value={productForm.category}
//                     onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
//                     className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-300 outline-none"
//                   >
//                     <option>Kitchen</option>
//                     <option>Bathroom</option>
//                     <option>Accessories</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
//                   <textarea
//                     value={productForm.description}
//                     onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
//                     rows="2"
//                     className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-300 outline-none"
//                   ></textarea>
//                 </div>
//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
//                     <input
//                       type="number"
//                       value={productForm.price}
//                       onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
//                       required
//                       min="0"
//                       className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-300 outline-none"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
//                     <input
//                       type="number"
//                       value={productForm.stock}
//                       onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
//                       required
//                       min="0"
//                       className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-300 outline-none"
//                     />
//                   </div>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Product Image</label>
//                   <input
//                     type="file"
//                     accept="image/*"
//                     onChange={(e) => setProductImage(e.target.files[0] || null)}
//                     className="w-full text-sm text-gray-600 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-teal-50 file:text-teal-700 file:font-semibold hover:file:bg-teal-100"
//                   />
//                   {productImage && (
//                     <p className="mt-1 text-xs text-teal-600">Selected: {productImage.name}</p>
//                   )}
//                 </div>
//                 <div className="flex gap-2">
//                   <button className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-teal-700 text-white font-semibold hover:opacity-90 transition">
//                     {editingId ? 'Update Product' : 'Add Product'}
//                   </button>
//                   {editingId && (
//                     <button
//                       type="button"
//                       onClick={() => { setEditingId(null); setProductForm({ name: '', category: 'Kitchen', description: '', price: '', stock: '' }); setProductImage(null); }}
//                       className="px-4 py-2 rounded-xl border border-gray-300 text-gray-600 hover:bg-gray-50"
//                     >
//                       Cancel
//                     </button>
//                   )}
//                 </div>
//               </form>
//             </div>

//             <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
//               <h3 className="font-bold text-navy-900 mb-4">All Products ({products.length})</h3>
//               <div className="overflow-x-auto">
//                 <table className="w-full text-sm">
//                   <thead>
//                     <tr className="text-left text-gray-500 border-b border-gray-100">
//                       <th className="pb-2">Image</th>
//                       <th className="pb-2">Name</th>
//                       <th className="pb-2">Category</th>
//                       <th className="pb-2">Price</th>
//                       <th className="pb-2">Stock</th>
//                       <th className="pb-2">Actions</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {products.map((p) => (
//                       <tr key={p.id} className="border-b border-gray-50">
//                         <td className="py-3">
//                           {p.image_url ? (
//                             <img src={p.image_url} alt={p.name} className="w-12 h-12 rounded-lg object-cover" />
//                           ) : (
//                             <div className="w-12 h-12 rounded-lg bg-teal-50 flex items-center justify-center text-teal-300">
//                               <i className="bi bi-image"></i>
//                             </div>
//                           )}
//                         </td>
//                         <td className="py-3 font-medium text-navy-900">{p.name}</td>
//                         <td className="py-3">
//                           <span className="px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 text-xs">{p.category}</span>
//                         </td>
//                         <td className="py-3 font-semibold text-teal-700">{currency(p.price)}</td>
//                         <td className="py-3">{p.stock}</td>
//                         <td className="py-3">
//                           <div className="flex gap-2">
//                             <button onClick={() => editProduct(p)} className="text-teal-600 hover:text-teal-800">
//                               <i className="bi bi-pencil"></i>
//                             </button>
//                             <button onClick={() => deleteProduct(p.id)} className="text-red-500 hover:text-red-700">
//                               <i className="bi bi-trash"></i>
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Orders */}
//         {activeTab === 'orders' && (
//           <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
//             <h3 className="font-bold text-navy-900 mb-4">All Orders ({orders.length})</h3>
//             <div className="overflow-x-auto">
//               <table className="w-full text-sm">
//                 <thead>
//                   <tr className="text-left text-gray-500 border-b border-gray-100">
//                     <th className="pb-2">Order</th>
//                     <th className="pb-2">Date</th>
//                     <th className="pb-2">Items</th>
//                     <th className="pb-2">Total</th>
//                     <th className="pb-2">Status</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {orders.map((order) => (
//                     <tr key={order.id} className="border-b border-gray-50">
//                       <td className="py-3 font-medium text-navy-900">#{order.id}</td>
//                       <td className="py-3 text-gray-500">{new Date(order.order_date).toLocaleDateString()}</td>
//                       <td className="py-3">
//                         {order.items?.map((item) => (
//                           <span key={item.id} className="block text-xs text-gray-600">
//                             {item.product_name} x {item.quantity}
//                           </span>
//                         ))}
//                       </td>
//                       <td className="py-3 font-semibold text-teal-700">{currency(order.total_amount)}</td>
//                       <td className="py-3">
//                         <select
//                           value={order.status}
//                           onChange={(e) => updateOrderStatus(order.id, e.target.value)}
//                           className={`px-2 py-1 rounded-lg text-xs font-semibold border ${
//                             order.status === 'COMPLETED' ? 'bg-green-50 text-green-700 border-green-200' :
//                             order.status === 'CANCELLED' ? 'bg-red-50 text-red-600 border-red-200' :
//                             order.status === 'PROCESSING' ? 'bg-amber-50 text-amber-700 border-amber-200' :
//                             'bg-gray-50 text-gray-600 border-gray-200'
//                           }`}
//                         >
//                           <option>PENDING</option>
//                           <option>PROCESSING</option>
//                           <option>COMPLETED</option>
//                           <option>CANCELLED</option>
//                         </select>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//               {orders.length === 0 && (
//                 <p className="text-center text-gray-500 py-8">No orders yet.</p>
//               )}
//             </div>
//           </div>
//         )}

//         {/* Notices */}
//         {activeTab === 'notices' && (
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//             <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 h-fit">
//               <h3 className="font-bold text-navy-900 mb-4">Publish Notice</h3>
//               {noticeMsg && (
//                 <div className={`mb-4 text-sm p-3 rounded-xl ${noticeMsg.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
//                   {noticeMsg.text}
//                 </div>
//               )}
//               <form onSubmit={handleNoticeSubmit} className="space-y-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
//                   <input
//                     type="text"
//                     value={noticeForm.title}
//                     onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })}
//                     required
//                     className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-300 outline-none"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
//                   <textarea
//                     value={noticeForm.message}
//                     onChange={(e) => setNoticeForm({ ...noticeForm, message: e.target.value })}
//                     required
//                     rows="4"
//                     className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-300 outline-none"
//                   ></textarea>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Target</label>
//                   <select
//                     value={noticeForm.targets}
//                     onChange={(e) => setNoticeForm({ ...noticeForm, targets: e.target.value })}
//                     className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-300 outline-none"
//                   >
//                     <option value="ALL">All</option>
//                     <option value="CUSTOMERS">Customers</option>
//                     <option value="DELIVERYPERSONS">Delivery Persons</option>
//                   </select>
//                 </div>
//                 <label className="flex items-center gap-2 text-sm text-gray-700">
//                   <input
//                     type="checkbox"
//                     checked={noticeForm.is_important}
//                     onChange={(e) => setNoticeForm({ ...noticeForm, is_important: e.target.checked })}
//                     className="w-4 h-4 accent-teal-600"
//                   />
//                   Mark as important
//                 </label>
//                 <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-teal-700 text-white font-semibold hover:opacity-90 transition">
//                   Publish Notice
//                 </button>
//               </form>
//             </div>

//             <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
//               <h3 className="font-bold text-navy-900 mb-4">Published Notices</h3>
//               {notices.length === 0 ? (
//                 <p className="text-gray-500 text-center py-8">No notices published.</p>
//               ) : (
//                 <ul className="space-y-3 max-h-96 overflow-y-auto pr-1">
//                   {notices.map((notice) => (
//                     <li key={notice.id} className={`p-4 rounded-xl border ${notice.is_important ? 'bg-amber-50 border-amber-200' : 'bg-gray-50 border-gray-100'}`}>
//                       <div className="flex items-center gap-2">
//                         {notice.is_important && <i className="bi bi-exclamation-triangle-fill text-amber-500"></i>}
//                         <h4 className="font-semibold text-navy-900">{notice.title}</h4>
//                       </div>
//                       <p className="mt-1 text-sm text-gray-600">{notice.message}</p>
//                       <div className="mt-2 flex items-center justify-between text-xs text-gray-400">
//                         <span>Target: {notice.targets}</span>
//                         <span>{new Date(notice.create_at).toLocaleDateString()}</span>
//                       </div>
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;

// src/AdminDashboard.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import api from './api/api';
import StatCard from './components/StatCard';
import useDashboardSync from './hooks/useDashboardSync';
import { hasPermission, ROLES, PERMISSIONS, NAVIGATE_EVENT } from './config/sidebarNav';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const { activeTab, onTabChange, setActiveTab } = useDashboardSync('overview');

  // product form
  const [productForm, setProductForm] = useState({
    name: '', category: 'Kitchen', description: '', price: '', stock: '',
  });
  const [productImage, setProductImage] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [productMsg, setProductMsg] = useState(null);

  // notice form
  const [noticeForm, setNoticeForm] = useState({ title: '', message: '', targets: 'ALL', is_important: false });
  const [noticeMsg, setNoticeMsg] = useState(null);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [statsRes, prodRes, orderRes, noticeRes] = await Promise.all([
        api.get('admincheckout/auth/admindashboard/'),
        api.get('admincheckout/products/'),
        api.get('admincheckout/orders/'),
        api.get('admincheckout/notice/'),
      ]);
      setStats(statsRes.data);
      setProducts(prodRes.data);
      setOrders(orderRes.data);
      setNotices(noticeRes.data);
    } catch (error) {
      console.error('Failed to load admin data', error);
      // ✅ Redirect to login if unauthorized
      if (error.response?.status === 401) {
        logout();
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const currency = (n) => `KSh ${Number(n || 0).toLocaleString()}`;

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setProductMsg(null);
    const payload = new FormData();
    payload.append('name', productForm.name);
    payload.append('category', productForm.category);
    payload.append('description', productForm.description);
    payload.append('price', productForm.price);
    payload.append('stock', productForm.stock);
    if (productImage) {
      payload.append('image', productImage);
    }
    const config = { headers: { 'Content-Type': 'multipart/form-data' } };
    try {
      if (editingId) {
        await api.patch(`admincheckout/products/${editingId}/`, payload, config);
        setProductMsg({ type: 'success', text: 'Product updated!' });
      } else {
        await api.post('admincheckout/products/', payload, config);
        setProductMsg({ type: 'success', text: 'Product created!' });
      }
      setProductForm({ name: '', category: 'Kitchen', description: '', price: '', stock: '' });
      setProductImage(null);
      setEditingId(null);
      const prodRes = await api.get('admincheckout/products/');
      setProducts(prodRes.data);
      const statsRes = await api.get('admincheckout/auth/admindashboard/');
      setStats(statsRes.data);
    } catch (error) {
      setProductMsg({ type: 'error', text: 'Failed to save product' });
      if (error.response?.status === 401) {
        logout();
        navigate('/login');
      }
    }
  };

  const editProduct = (product) => {
    setEditingId(product.id);
    setProductForm({
      name: product.name,
      category: product.category,
      description: product.description || '',
      price: product.price,
      stock: product.stock,
    });
        setProductImage(null);
    // Switch to the products tab and notify the sidebar of the change.
    onTabChange('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await api.delete(`admincheckout/products/${id}/`);
      const prodRes = await api.get('admincheckout/products/');
      setProducts(prodRes.data);
    } catch (error) {
      alert('Failed to delete product');
      if (error.response?.status === 401) {
        logout();
        navigate('/login');
      }
    }
  };

  const handleNoticeSubmit = async (e) => {
    e.preventDefault();
    setNoticeMsg(null);
    try {
      await api.post('admincheckout/notice/', noticeForm);
      setNoticeMsg({ type: 'success', text: 'Notice published!' });
      setNoticeForm({ title: '', message: '', targets: 'ALL', is_important: false });
      const noticeRes = await api.get('admincheckout/notice/');
      setNotices(noticeRes.data);
    } catch (error) {
      setNoticeMsg({ type: 'error', text: 'Failed to publish notice' });
      if (error.response?.status === 401) {
        logout();
        navigate('/login');
      }
    }
  };

  const updateOrderStatus = async (id, status) => {
    try {
      await api.patch(`admincheckout/orders/${id}/`, { status });
      const orderRes = await api.get('admincheckout/orders/');
      setOrders(orderRes.data);
    } catch (error) {
      alert('Failed to update order status');
      if (error.response?.status === 401) {
        logout();
        navigate('/login');
      }
    }
  };

  const tabs = ['overview', 'products', 'orders', 'notices'];

  return (
    <div className="min-h-screen bg-cream-50">
      <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/')} className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-navy-800 to-teal-600 flex items-center justify-center text-white">
                <i className="bi bi-shield-lock"></i>
              </div>
              <span className="font-display text-lg font-bold text-navy-800">
                KB<span className="text-teal-600">Fixtures</span>
              </span>
            </button>
            <span className="hidden sm:inline-flex px-2.5 py-1 rounded-full bg-navy-800/10 text-navy-800 text-xs font-semibold">
              Admin
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-full">
              <div className="w-7 h-7 rounded-full bg-navy-800 text-white flex items-center justify-center text-sm font-bold">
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
          <h1 className="font-display text-3xl font-bold text-navy-900">Admin Dashboard</h1>
          <p className="text-gray-500 mt-1">Manage your fixtures platform.</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab}
                        onClick={() => { onTabChange(tab); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className={`px-4 py-2 rounded-xl text-sm font-semibold capitalize transition ${
                activeTab === tab
                  ? 'bg-navy-800 text-white shadow-md'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-navy-800/5'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Overview */}
        {activeTab === 'overview' && (
          <div>
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="animate-pulse bg-gray-100 rounded-2xl h-28"></div>
                ))}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <StatCard icon="bi-people" label="Total Users" value={stats?.total_users ?? 0} accent="teal" />
                  <StatCard icon="bi-person-badge" label="Customers" value={stats?.total_customers ?? 0} accent="navy" />
                  <StatCard icon="bi-truck" label="Delivery Persons" value={stats?.total_delivery_persons ?? 0} accent="copper" />
                  <StatCard icon="bi-box-seam" label="Products" value={stats?.total_products ?? 0} accent="green" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
                  <StatCard icon="bi-bag-check" label="Orders" value={stats?.total_orders ?? 0} accent="amber" />
                  <StatCard icon="bi-truck" label="Deliveries" value={stats?.total_deliveries ?? 0} accent="teal" />
                  <StatCard icon="bi-credit-card" label="Payments" value={stats?.total_payments ?? 0} accent="copper" />
                  <StatCard icon="bi-cash-coin" label="Revenue" value={currency(stats?.total_revenue)} accent="green" />
                </div>
              </>
            )}
          </div>
        )}

        {/* Products */}
        {activeTab === 'products' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 h-fit">
              <h3 className="font-bold text-navy-900 mb-4">
                {editingId ? 'Edit Product' : 'Add Product'}
              </h3>
              {productMsg && (
                <div className={`mb-4 text-sm p-3 rounded-xl ${productMsg.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
                  {productMsg.text}
                </div>
              )}
              <form onSubmit={handleProductSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    required
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-300 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-300 outline-none"
                  >
                    <option>Kitchen</option>
                    <option>Bathroom</option>
                    <option>Accessories</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    value={productForm.description}
                    onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                    rows="2"
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-300 outline-none"
                  ></textarea>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                    <input
                      type="number"
                      value={productForm.price}
                      onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                      required
                      min="0"
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-300 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
                    <input
                      type="number"
                      value={productForm.stock}
                      onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                      required
                      min="0"
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-300 outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Product Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setProductImage(e.target.files[0] || null)}
                    className="w-full text-sm text-gray-600 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-teal-50 file:text-teal-700 file:font-semibold hover:file:bg-teal-100"
                  />
                  {productImage && (
                    <p className="mt-1 text-xs text-teal-600">Selected: {productImage.name}</p>
                  )}
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-teal-700 text-white font-semibold hover:opacity-90 transition">
                    {editingId ? 'Update Product' : 'Add Product'}
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      onClick={() => { setEditingId(null); setProductForm({ name: '', category: 'Kitchen', description: '', price: '', stock: '' }); setProductImage(null); }}
                      className="px-4 py-2 rounded-xl border border-gray-300 text-gray-600 hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-bold text-navy-900 mb-4">All Products ({products.length})</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-gray-500 border-b border-gray-100">
                      <th className="pb-2">Image</th>
                      <th className="pb-2">Name</th>
                      <th className="pb-2">Category</th>
                      <th className="pb-2">Price</th>
                      <th className="pb-2">Stock</th>
                      <th className="pb-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id} className="border-b border-gray-50">
                        <td className="py-3">
                          {p.image_url ? (
                            <img src={p.image_url} alt={p.name} className="w-12 h-12 rounded-lg object-cover" />
                          ) : (
                            <div className="w-12 h-12 rounded-lg bg-teal-50 flex items-center justify-center text-teal-300">
                              <i className="bi bi-image"></i>
                            </div>
                          )}
                        </td>
                        <td className="py-3 font-medium text-navy-900">{p.name}</td>
                        <td className="py-3">
                          <span className="px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 text-xs">{p.category}</span>
                        </td>
                        <td className="py-3 font-semibold text-teal-700">{currency(p.price)}</td>
                        <td className="py-3">{p.stock}</td>
                        <td className="py-3">
                          <div className="flex gap-2">
                            <button onClick={() => editProduct(p)} className="text-teal-600 hover:text-teal-800">
                              <i className="bi bi-pencil"></i>
                            </button>
                            <button onClick={() => deleteProduct(p.id)} className="text-red-500 hover:text-red-700">
                              <i className="bi bi-trash"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Orders */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-bold text-navy-900 mb-4">All Orders ({orders.length})</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-500 border-b border-gray-100">
                    <th className="pb-2">Order</th>
                    <th className="pb-2">Date</th>
                    <th className="pb-2">Items</th>
                    <th className="pb-2">Total</th>
                    <th className="pb-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-b border-gray-50">
                      <td className="py-3 font-medium text-navy-900">#{order.id}</td>
                      <td className="py-3 text-gray-500">{new Date(order.order_date).toLocaleDateString()}</td>
                      <td className="py-3">
                        {order.items?.map((item) => (
                          <span key={item.id} className="block text-xs text-gray-600">
                            {item.product_name} x {item.quantity}
                          </span>
                        ))}
                      </td>
                      <td className="py-3 font-semibold text-teal-700">{currency(order.total_amount)}</td>
                      <td className="py-3">
                        <select
                          value={order.status}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                          className={`px-2 py-1 rounded-lg text-xs font-semibold border ${
                            order.status === 'COMPLETED' ? 'bg-green-50 text-green-700 border-green-200' :
                            order.status === 'CANCELLED' ? 'bg-red-50 text-red-600 border-red-200' :
                            order.status === 'PROCESSING' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                            'bg-gray-50 text-gray-600 border-gray-200'
                          }`}
                        >
                          <option>PENDING</option>
                          <option>PROCESSING</option>
                          <option>COMPLETED</option>
                          <option>CANCELLED</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {orders.length === 0 && (
                <p className="text-center text-gray-500 py-8">No orders yet.</p>
              )}
            </div>
          </div>
        )}

        {/* Notices */}
        {activeTab === 'notices' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 h-fit">
              <h3 className="font-bold text-navy-900 mb-4">Publish Notice</h3>
              {noticeMsg && (
                <div className={`mb-4 text-sm p-3 rounded-xl ${noticeMsg.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
                  {noticeMsg.text}
                </div>
              )}
              <form onSubmit={handleNoticeSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input
                    type="text"
                    value={noticeForm.title}
                    onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })}
                    required
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-300 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea
                    value={noticeForm.message}
                    onChange={(e) => setNoticeForm({ ...noticeForm, message: e.target.value })}
                    required
                    rows="4"
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-300 outline-none"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Target</label>
                  <select
                    value={noticeForm.targets}
                    onChange={(e) => setNoticeForm({ ...noticeForm, targets: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-300 outline-none"
                  >
                    <option value="ALL">All</option>
                    <option value="CUSTOMERS">Customers</option>
                    <option value="DELIVERYPERSONS">Delivery Persons</option>
                  </select>
                </div>
                <label className="flex items-center gap-2 text-sm text-gray-700">
                  <input
                    type="checkbox"
                    checked={noticeForm.is_important}
                    onChange={(e) => setNoticeForm({ ...noticeForm, is_important: e.target.checked })}
                    className="w-4 h-4 accent-teal-600"
                  />
                  Mark as important
                </label>
                <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-teal-700 text-white font-semibold hover:opacity-90 transition">
                  Publish Notice
                </button>
              </form>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-bold text-navy-900 mb-4">Published Notices</h3>
              {notices.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No notices published.</p>
              ) : (
                <ul className="space-y-3 max-h-96 overflow-y-auto pr-1">
                  {notices.map((notice) => (
                    <li key={notice.id} className={`p-4 rounded-xl border ${notice.is_important ? 'bg-amber-50 border-amber-200' : 'bg-gray-50 border-gray-100'}`}>
                      <div className="flex items-center gap-2">
                        {notice.is_important && <i className="bi bi-exclamation-triangle-fill text-amber-500"></i>}
                        <h4 className="font-semibold text-navy-900">{notice.title}</h4>
                      </div>
                      <p className="mt-1 text-sm text-gray-600">{notice.message}</p>
                      <div className="mt-2 flex items-center justify-between text-xs text-gray-400">
                        <span>Target: {notice.targets}</span>
                        <span>{new Date(notice.create_at).toLocaleDateString()}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
