// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer id="contact" className="bg-navy-900 text-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-teal-500 to-copper-500 flex items-center justify-center text-white">
                <i className="bi bi-droplet-half text-lg"></i>
              </div>
              <span className="font-display text-xl font-bold text-white">
                KB<span className="text-teal-400">Fixtures</span>
              </span>
            </div>
            <p className="text-sm text-cream-200/80 max-w-md leading-relaxed">
              Premium kitchen and bathroom fixtures designed to blend elegance with
              everyday durability. From contemporary taps to timeless vanities, we
              bring luxury to every corner of your home.
            </p>
            <div className="flex gap-4 mt-5">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal-500 transition">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal-500 transition">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal-500 transition">
                <i className="bi bi-twitter-x"></i>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal-500 transition">
                <i className="bi bi-pinterest"></i>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-cream-200/80">
              <li><Link to="/" className="hover:text-teal-400 transition">Home</Link></li>
              <li><Link to="/#products" className="hover:text-teal-400 transition">Products</Link></li>
              <li><Link to="/login" className="hover:text-teal-400 transition">Login</Link></li>
              <li><Link to="/register" className="hover:text-teal-400 transition">Register</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-cream-200/80">
              <li className="flex items-start gap-2">
                <i className="bi bi-geo-alt text-teal-400 mt-0.5"></i>
                <span>123 Fixture Ave, Nairobi</span>
              </li>
              <li className="flex items-start gap-2">
                <i className="bi bi-telephone text-teal-400 mt-0.5"></i>
                <span>+254 700 000 000</span>
              </li>
              <li className="flex items-start gap-2">
                <i className="bi bi-envelope text-teal-400 mt-0.5"></i>
                <span>hello@kbfixtures.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream-200/60">
          <span>&#169; {new Date().getFullYear()} KBFixtures. All rights reserved.</span>
          <span className="flex items-center gap-1">
            Crafted with <i className="bi bi-heart-fill text-copper-400"></i> for beautiful homes
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
