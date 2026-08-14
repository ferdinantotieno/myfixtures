// src/LandingPage.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from './api/api';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const categories = [
  { key: 'Kitchen', label: 'Kitchen', icon: 'bi-egg-fried', desc: 'Taps, sinks, cookware & more' },
  { key: 'Bathroom', label: 'Bathroom', icon: 'bi-droplet', desc: 'Showers, vanities & basins' },
  { key: 'Accessories', label: 'Accessories', icon: 'bi-gem', desc: 'Finishing touches & extras' },
];

const LandingPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async (category, query) => {
    setLoading(true);
    try {
      const params = {};
      if (category) params.category = category;
      if (query) params.search = query;
      const { data } = await api.get('customer/products/', { params });
      setProducts(data);
    } catch (error) {
      console.error('Failed to load products', error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCategory = (key) => {
    if (activeCategory === key) {
      setActiveCategory(null);
      fetchProducts(null, search);
    } else {
      setActiveCategory(key);
      fetchProducts(key, search);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts(activeCategory, search);
  };

  const formatPrice = (p) => `KSh ${Number(p).toLocaleString()}`;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-900 via-teal-900 to-teal-700 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-teal-400 blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-copper-500 blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm font-medium">
              <i className="bi bi-stars text-copper-400"></i>
              Premium Kitchen &amp; Bath Fixtures
            </span>
            <h1 className="mt-6 font-display text-4xl md:text-6xl font-bold leading-tight">
              Elevate Your Home with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-copper-400">
                Timeless Fixtures
              </span>
            </h1>
            <p className="mt-6 text-lg text-teal-100/90 max-w-lg leading-relaxed">
              Discover beautifully crafted taps, showers, vanities and accessories
              designed to transform your kitchen and bathroom into spaces of comfort
              and style.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#products"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-teal-400 to-teal-500 text-navy-900 font-semibold hover:opacity-90 transition shadow-lg"
              >
                Shop Products
              </a>
              <Link
                to="/register"
                className="px-6 py-3 rounded-xl border border-white/30 bg-white/10 backdrop-blur font-semibold hover:bg-white/20 transition"
              >
                Create Account
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
              <div>
                <p className="text-3xl font-bold text-teal-300">500+</p>
                <p className="text-sm text-teal-100/80">Products</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-teal-300">10k</p>
                <p className="text-sm text-teal-100/80">Happy Homes</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-teal-300">99%</p>
                <p className="text-sm text-teal-100/80">Satisfaction</p>
              </div>
            </div>
          </div>

          <div className="hidden md:block animate-fade-up">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1556020685-ae41abfc9365?q=80&w=1080&auto=format&fit=crop"
                alt="Luxury bathroom"
                className="rounded-3xl shadow-2xl object-cover w-full h-[420px]"
              />
              <div className="absolute -bottom-6 -left-6 bg-white text-navy-900 rounded-2xl shadow-xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-600">
                  <i className="bi bi-patch-check-fill text-lg"></i>
                </div>
                <div>
                  <p className="font-bold text-sm">Quality Guaranteed</p>
                  <p className="text-xs text-gray-500">5-year warranty</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-teal-600 font-semibold text-sm uppercase tracking-widest">Categories</span>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-navy-900">
              Explore Our Collections
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => handleCategory(cat.key)}
                className={`group text-left bg-white rounded-2xl p-6 border transition hover:shadow-lg ${
                  activeCategory === cat.key
                    ? 'border-teal-500 ring-2 ring-teal-200'
                    : 'border-gray-100'
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center text-2xl group-hover:bg-teal-600 group-hover:text-white transition">
                  <i className={`bi ${cat.icon}`}></i>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-navy-900">{cat.label}</h3>
                <p className="mt-1 text-sm text-gray-500">{cat.desc}</p>
                <span className={`mt-3 inline-block text-sm font-semibold ${activeCategory === cat.key ? 'text-teal-600' : 'text-copper-500 group-hover:text-teal-600'} transition`}>
                  {activeCategory === cat.key ? 'Showing' : 'Browse'} <i className="bi bi-arrow-right ml-1"></i>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <span className="text-teal-600 font-semibold text-sm uppercase tracking-widest">Catalogue</span>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-navy-900">
                {activeCategory || 'Featured'} Products
              </h2>
            </div>
            <form onSubmit={handleSearch} className="flex gap-2">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search fixtures..."
                className="px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-300 focus:border-teal-400 outline-none w-56"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-teal-600 text-white hover:bg-teal-700 transition"
              >
                <i className="bi bi-search"></i>
              </button>
            </form>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="animate-pulse bg-gray-100 rounded-2xl h-72"></div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 mx-auto rounded-full bg-gray-100 flex items-center justify-center text-3xl text-gray-300">
                <i className="bi bi-box"></i>
              </div>
              <p className="mt-4 text-gray-500 font-medium">No products found</p>
              <p className="text-sm text-gray-400 mt-1">Try a different search or category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition"
                >
                  <div className="relative h-48 bg-gradient-to-br from-teal-50 to-cream-100 flex items-center justify-center">
                    {product.image_url ? (
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-5xl text-teal-200">
                        <i className="bi bi-droplet"></i>
                      </div>
                    )}
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/90 text-xs font-semibold text-teal-700 shadow">
                      {product.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-navy-900 group-hover:text-teal-700 transition">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500 line-clamp-2">
                      {product.description || 'Premium quality fixture crafted for your home.'}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="font-bold text-teal-700">{formatPrice(product.price)}</span>
                      <span className="text-xs text-gray-400">{product.stock} in stock</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-teal-400 font-semibold text-sm uppercase tracking-widest">Why Choose Us</span>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold">
              Built for Beauty, Made to Last
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-2xl bg-white/5 border border-white/10">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-teal-500/20 text-teal-300 flex items-center justify-center text-2xl">
                <i className="bi bi-shield-check"></i>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold">Durable Quality</h3>
              <p className="mt-2 text-sm text-teal-100/70">
                Premium materials engineered to withstand daily use and last for years.
              </p>
            </div>
            <div className="text-center p-6 rounded-2xl bg-white/5 border border-white/10">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-copper-500/20 text-copper-400 flex items-center justify-center text-2xl">
                <i className="bi bi-truck"></i>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold">Fast Delivery</h3>
              <p className="mt-2 text-sm text-teal-100/70">
                Reliable delivery to your doorstep with careful handling every step.
              </p>
            </div>
            <div className="text-center p-6 rounded-2xl bg-white/5 border border-white/10">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-teal-500/20 text-teal-300 flex items-center justify-center text-2xl">
                <i className="bi bi-headset"></i>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold">Expert Support</h3>
              <p className="mt-2 text-sm text-teal-100/70">
                Our team helps you choose the perfect fixtures for your space.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-navy-800 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-5xl font-bold">
            Ready to Transform Your Space?
          </h2>
          <p className="mt-4 text-lg text-teal-100/90">
            Join thousands of happy homeowners who trust KBFixtures for their kitchen and bath needs.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/register"
              className="px-8 py-3.5 rounded-xl bg-white text-navy-900 font-bold hover:bg-cream-100 transition shadow-lg"
            >
              Get Started Now
            </Link>
            <Link
              to="/login"
              className="px-8 py-3.5 rounded-xl border-2 border-white/40 font-semibold hover:bg-white/10 transition"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
