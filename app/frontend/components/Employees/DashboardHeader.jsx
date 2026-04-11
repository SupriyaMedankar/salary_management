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

      <div className="flex items-center gap-3">
        {/* Add Employee Button - High Contrast Action */}
        <a
          href="/employees/new"
          className="flex items-center gap-2 bg-slate-900 hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded-xl transition-all duration-200 shadow-lg shadow-slate-200 text-sm"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Add New
        </a>

        <a
          href="/salary_insights"
          className="group flex items-center gap-2 bg-white border-2 border-slate-200 text-slate-600 hover:border-blue-600 hover:text-blue-600 font-bold py-2.5 px-6 rounded-xl transition-all duration-200 shadow-sm text-sm"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          Insights
        </a>
      </div>
    </div>
  );
};

export default DashboardHeader;
