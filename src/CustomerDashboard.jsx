// src/CustomerDashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import api from "./api/api";
import StatCard from "./components/StatCard";
import useDashboardSync from "./hooks/useDashboardSync";
import { hasPermission } from "./config/sidebarNav";

const CustomerDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [notices, setNotices] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [balance, setBalance] = useState(null);
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);

  // cart state
  const [cart, setCart] = useState({});
  const [placingOrder, setPlacingOrder] = useState(false);
  const [orderMsg, setOrderMsg] = useState(null);

  // feedback form
  const [fbForm, setFbForm] = useState({ title: "", description: "" });
  const [fbMsg, setFbMsg] = useState(null);

  const { activeTab, onTabChange, setActiveTab } = useDashboardSync("overview");

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [dashRes, noticeRes, prodRes, orderRes, balanceRes, fbRes] =
        await Promise.all([
          api.get("customer/dashboard/"),
          api.get("customer/notice/"),
          api.get("customer/products/"),
          api.get("customer/orders/"),
          api.get("admincheckout/auth/customerbalance/"),
          api.get("customer/feedback/"),
        ]);
      setDashboard(dashRes.data);
      setNotices(noticeRes.data);
      setProducts(prodRes.data);
      setOrders(orderRes.data);
      setBalance(balanceRes.data);
      setFeedback(fbRes.data);
    } catch (error) {
      console.error("Failed to load dashboard", error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (product) => {
    setCart((prev) => ({
      ...prev,
      [product.id]: {
        product,
        qty: (prev[product.id]?.qty || 0) + 1,
      },
    }));
    setOrderMsg(null);
  };

  const removeFromCart = (id) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const changeQty = (id, delta) => {
    setCart((prev) => {
      const current = prev[id];
      if (!current) return prev;
      const newQty = current.qty + delta;
      if (newQty <= 0) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: { ...current, qty: newQty } };
    });
  };

  const cartTotal = Object.values(cart).reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0,
  );

  const placeOrder = async () => {
    // Function-level RBAC: only customers may place orders.
    if (!hasPermission(user?.role, 'place_order')) {
      setOrderMsg({ type: 'error', text: 'You are not authorised to place orders.' });
      return;
    }
    const items = Object.values(cart).map((item) => ({
      product_id: item.product.id,
      quantity: item.qty,
    }));
    if (items.length === 0) return;
    setPlacingOrder(true);
    setOrderMsg(null);
    try {
      await api.post("customer/orders/", { items });
      setOrderMsg({ type: "success", text: "Order placed successfully!" });
      setCart({});
      // refresh orders + products
      const [orderRes, prodRes] = await Promise.all([
        api.get("customer/orders/"),
        api.get("customer/products/"),
      ]);
      setOrders(orderRes.data);
      setProducts(prodRes.data);
    } catch (error) {
      const msg =
        error.response?.data?.error ||
        error.response?.data?.items?.[0] ||
        "Failed to place order";
      setOrderMsg({ type: "error", text: msg });
    } finally {
      setPlacingOrder(false);
    }
  };

  const submitFeedback = async (e) => {
    e.preventDefault();
    setFbMsg(null);
    try {
      await api.post("customer/feedback/", fbForm);
      setFbMsg({ type: "success", text: "Feedback submitted!" });
      setFbForm({ title: "", description: "" });
      const fbRes = await api.get("customer/feedback/");
      setFeedback(fbRes.data);
    } catch (error) {
      setFbMsg({ type: "error", text: "Failed to submit feedback" });
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const currency = (n) => `KSh ${Number(n || 0).toLocaleString()}`;

  const tabs = [
    { key: "overview", label: "Overview", icon: "bi-grid" },
    { key: "products", label: "Shop", icon: "bi-bag" },
    { key: "orders", label: "My Orders", icon: "bi-receipt" },
    { key: "notices", label: "Notices", icon: "bi-bell" },
    { key: "feedback", label: "Feedback", icon: "bi-chat-dots" },
  ];

  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-navy-900">
            Welcome back, {user?.username}
          </h1>
          <p className="text-gray-500 mt-1">
            Here's what's happening with your fixtures account.
          </p>
        </div>

                {/* Tabs — mobile fallback only; Sidebar drives navigation on desktop */}
        <div className="lg:hidden flex gap-2 overflow-x-auto pb-2 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.key}
                        onClick={() => onTabChange(tab.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition ${
                activeTab === tab.key
                  ? "bg-teal-600 text-white shadow-md"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-teal-50"
              }`}
            >
              <i className={`bi ${tab.icon}`}></i>
              {tab.label}
            </button>
          ))}
        </div>

        {/* ===== OVERVIEW ===== */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="animate-pulse bg-gray-100 rounded-2xl h-28"
                  ></div>
                ))}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <StatCard
                    icon="bi-piggy-bank"
                    label="Total Balance"
                    value={currency(balance?.total_balance)}
                    accent="teal"
                  />
                  <StatCard
                    icon="bi-truck"
                    label="Deliveries"
                    value={dashboard?.delivery_stats?.total_deliveries ?? 0}
                    accent="navy"
                  />
                  <StatCard
                    icon="bi-receipt"
                    label="Total Orders"
                    value={dashboard?.order_stats?.total_orders ?? 0}
                    accent="copper"
                  />
                  <StatCard
                    icon="bi-bank"
                    label="Total Spent"
                    value={currency(dashboard?.combined_stats?.total_spent)}
                    accent="green"
                  />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Recent orders */}
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <h3 className="font-bold text-navy-900 mb-4 flex items-center gap-2">
                      <i className="bi bi-clock-history text-teal-600"></i>{" "}
                      Recent Orders
                    </h3>
                    {dashboard?.order_stats?.recent_orders?.length ? (
                      <ul className="space-y-3">
                        {dashboard.order_stats.recent_orders.map((o) => (
                          <li
                            key={o.id}
                            className="flex items-center justify-between p-3 bg-gray-50 rounded-xl"
                          >
                            <div>
                              <p className="font-semibold text-sm text-navy-900">
                                Order #{o.id}
                              </p>
                              <p className="text-xs text-gray-500">
                                {new Date(o.order_date).toLocaleDateString()}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-teal-700">
                                {currency(o.total_amount)}
                              </p>
                              <span className="inline-block px-2 py-0.5 rounded-full bg-teal-100 text-teal-700 text-xs">
                                {o.status}
                              </span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-gray-500 text-sm">
                        No recent orders yet. Start shopping!
                      </p>
                    )}
                    <button
                                            onClick={() => onTabChange("products")}
                      className="mt-4 text-sm font-semibold text-teal-600 hover:underline"
                    >
                      Browse products <i className="bi bi-arrow-right"></i>
                    </button>
                  </div>

                  {/* Balance card */}
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <h3 className="font-bold text-navy-900 mb-4 flex items-center gap-2">
                      <i className="bi bi-wallet2 text-teal-600"></i> Account
                      Balance
                    </h3>
                    {balance ? (
                      <div className="space-y-3">
                        <div className="flex justify-between p-3 bg-red-50 rounded-xl">
                          <span className="text-sm text-gray-600">
                            Total Balance
                          </span>
                          <span className="font-bold text-red-600">
                            {currency(balance.total_balance)}
                          </span>
                        </div>
                        <div className="flex justify-between p-3 bg-green-50 rounded-xl">
                          <span className="text-sm text-gray-600">Cleared</span>
                          <span className="font-bold text-green-600">
                            {currency(balance.cleared_cash)}
                          </span>
                        </div>
                        <div className="flex justify-between p-3 bg-amber-50 rounded-xl">
                          <span className="text-sm text-gray-600">Pending</span>
                          <span className="font-bold text-amber-600">
                            {currency(balance.pending_cash)}
                          </span>
                        </div>
                        <div className="flex justify-between p-3 bg-gray-50 rounded-xl">
                          <span className="text-sm text-gray-600">
                            Last Delivery
                          </span>
                          <span className="font-semibold text-navy-900 text-sm">
                            {balance.last_delivery_date
                              ? new Date(
                                  balance.last_delivery_date,
                                ).toLocaleDateString()
                              : "None"}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <p className="text-gray-500 text-sm">
                        Loading balance...
                      </p>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* ===== SHOP ===== */}
        {activeTab === "products" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Products grid */}
            <div className="lg:col-span-2">
              <h3 className="font-bold text-navy-900 mb-4 text-lg">
                Shop Fixtures
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition"
                  >
                    <div className="h-36 bg-gradient-to-br from-teal-50 to-cream-100 flex items-center justify-center">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <i className="bi bi-droplet text-4xl text-teal-200"></i>
                      )}
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-navy-900">
                          {product.name}
                        </h4>
                        <span className="text-xs text-gray-400">
                          {product.stock} in stock
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                        {product.description}
                      </p>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="font-bold text-teal-700">
                          {currency(product.price)}
                        </span>
                        <button
                          onClick={() => addToCart(product)}
                          disabled={product.stock <= 0}
                          className="px-3 py-1.5 rounded-lg bg-teal-600 text-white text-sm hover:bg-teal-700 transition disabled:opacity-40"
                        >
                          <i className="bi bi-cart-plus"></i> Add
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cart */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 h-fit sticky top-24">
              <h3 className="font-bold text-navy-900 mb-4 flex items-center gap-2">
                <i className="bi bi-cart3 text-teal-600"></i> Your Cart
              </h3>
              {Object.keys(cart).length === 0 ? (
                <p className="text-gray-500 text-sm text-center py-6">
                  <i className="bi bi-bag text-3xl block mb-2 text-gray-300"></i>
                  Your cart is empty
                </p>
              ) : (
                <>
                  <ul className="space-y-3 max-h-72 overflow-y-auto pr-1">
                    {Object.values(cart).map(({ product, qty }) => (
                      <li
                        key={product.id}
                        className="flex items-center gap-3 p-2 bg-gray-50 rounded-xl"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm text-navy-900 truncate">
                            {product.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {currency(product.price)} each
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => changeQty(product.id, -1)}
                            className="w-6 h-6 rounded bg-gray-200 text-gray-700 hover:bg-gray-300 text-sm"
                          >
                            -
                          </button>
                          <span className="w-6 text-center text-sm font-semibold">
                            {qty}
                          </span>
                          <button
                            onClick={() => changeQty(product.id, 1)}
                            className="w-6 h-6 rounded bg-gray-200 text-gray-700 hover:bg-gray-300 text-sm"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(product.id)}
                          className="text-red-400 hover:text-red-600"
                        >
                          <i className="bi bi-x-lg"></i>
                        </button>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex justify-between mb-4">
                      <span className="font-semibold text-navy-900">Total</span>
                      <span className="font-bold text-teal-700">
                        {currency(cartTotal)}
                      </span>
                    </div>
                    {orderMsg && (
                      <div
                        className={`mb-3 text-sm p-2 rounded-lg ${orderMsg.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}
                      >
                        {orderMsg.text}
                      </div>
                    )}
                    <button
                      onClick={placeOrder}
                      disabled={placingOrder}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-teal-700 text-white font-semibold hover:opacity-90 transition disabled:opacity-60"
                    >
                      {placingOrder ? "Placing order..." : "Place Order"}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* ===== ORDERS ===== */}
        {activeTab === "orders" && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-bold text-navy-900 mb-4 text-lg">My Orders</h3>
            {orders.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                <i className="bi bi-receipt text-3xl block mb-2 text-gray-300"></i>
                You haven't placed any orders yet.
              </p>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="border border-gray-100 rounded-xl p-4"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="font-semibold text-navy-900">
                          Order #{order.id}
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(order.order_date).toLocaleString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-teal-700">
                          {currency(order.total_amount)}
                        </p>
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${
                            order.status === "COMPLETED"
                              ? "bg-green-100 text-green-700"
                              : order.status === "CANCELLED"
                                ? "bg-red-100 text-red-600"
                                : order.status === "PROCESSING"
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                    </div>
                    {order.items && order.items.length > 0 && (
                      <ul className="border-t border-gray-50 pt-3 space-y-1">
                        {order.items.map((item) => (
                          <li
                            key={item.id}
                            className="flex justify-between text-sm"
                          >
                            <span className="text-gray-600">
                              {item.product_name}{" "}
                              <span className="text-gray-400">
                                x {item.quantity}
                              </span>
                            </span>
                            <span className="font-medium">
                              {currency(item.price * item.quantity)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ===== NOTICES ===== */}
        {activeTab === "notices" && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-bold text-navy-900 mb-4 text-lg">Notices</h3>
            {notices.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                <i className="bi bi-bell text-3xl block mb-2 text-gray-300"></i>
                No notices yet.
              </p>
            ) : (
              <ul className="space-y-4">
                {notices.map((notice) => (
                  <li
                    key={notice.id}
                    className={`p-4 rounded-xl border ${notice.is_important ? "bg-amber-50 border-amber-200" : "bg-gray-50 border-gray-100"}`}
                  >
                    <div className="flex items-center gap-2">
                      {notice.is_important && (
                        <i className="bi bi-exclamation-triangle-fill text-amber-500"></i>
                      )}
                      <h4 className="font-semibold text-navy-900">
                        {notice.title}
                      </h4>
                    </div>
                    <p className="mt-1 text-sm text-gray-600">
                      {notice.message}
                    </p>
                    <p className="mt-2 text-xs text-gray-400">
                      {new Date(notice.create_at).toLocaleDateString()}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* ===== FEEDBACK ===== */}
        {activeTab === "feedback" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-bold text-navy-900 mb-4 text-lg">
                Submit Feedback
              </h3>
              {fbMsg && (
                <div
                  className={`mb-4 text-sm p-3 rounded-xl ${fbMsg.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}
                >
                  {fbMsg.text}
                </div>
              )}
              <form onSubmit={submitFeedback} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Title
                  </label>
                  <input
                    type="text"
                    value={fbForm.title}
                    onChange={(e) =>
                      setFbForm({ ...fbForm, title: e.target.value })
                    }
                    required
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-300 focus:border-teal-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Description
                  </label>
                  <textarea
                    value={fbForm.description}
                    onChange={(e) =>
                      setFbForm({ ...fbForm, description: e.target.value })
                    }
                    required
                    rows="4"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-300 focus:border-teal-400 outline-none"
                  ></textarea>
                </div>
                <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-teal-700 text-white font-semibold hover:opacity-90 transition">
                  Submit Feedback
                </button>
              </form>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-bold text-navy-900 mb-4 text-lg">
                My Feedback
              </h3>
              {feedback.length === 0 ? (
                <p className="text-gray-500 text-center py-8">
                  <i className="bi bi-chat-dots text-3xl block mb-2 text-gray-300"></i>
                  No feedback submitted yet.
                </p>
              ) : (
                <ul className="space-y-3 max-h-96 overflow-y-auto pr-1">
                  {feedback.map((fb) => (
                    <li key={fb.id} className="p-3 bg-gray-50 rounded-xl">
                      <div className="flex items-center justify-between">
                        <h5 className="font-semibold text-navy-900">
                          {fb.title}
                        </h5>
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                            fb.status === "RESOLVED"
                              ? "bg-green-100 text-green-700"
                              : fb.status === "REJECTED"
                                ? "bg-red-100 text-red-600"
                                : "bg-amber-100 text-amber-700"
                          }`}
                        >
                          {fb.status}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-gray-600">
                        {fb.description}
                      </p>
                      <p className="mt-2 text-xs text-gray-400">
                        {new Date(fb.create_at).toLocaleDateString()}
                      </p>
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

export default CustomerDashboard;
