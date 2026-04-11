import React from 'react';

const DashboardHeader = () => {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-6 border-b border-gray-200">
      <div>
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">
          Employee <span className="text-blue-600">Dashboard</span>
        </h1>
        <p className="text-slate-500 mt-1 font-medium">
          Management Dashboard & Compensation Analytics
        </p>
      </div>
    </div>
  );
};

export default DashboardHeader;