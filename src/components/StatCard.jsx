// src/components/StatCard.jsx
import React from 'react';

const StatCard = ({ icon, label, value, sub, accent = 'teal' }) => {
  const accentMap = {
    teal: 'bg-teal-50 text-teal-600 border-teal-100',
    copper: 'bg-copper-500/10 text-copper-600 border-copper-500/20',
    navy: 'bg-navy-800/10 text-navy-800 border-navy-800/10',
    green: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    red: 'bg-red-50 text-red-600 border-red-100',
    amber: 'bg-amber-50 text-amber-600 border-amber-100',
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
            {label}
          </p>
          <p className="mt-2 text-2xl font-bold text-gray-800">{value}</p>
          {sub && <p className="mt-1 text-xs text-gray-500">{sub}</p>}
        </div>
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl border ${accentMap[accent]}`}>
          <i className={`bi ${icon}`}></i>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
