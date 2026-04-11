import React from 'react';

const Show = ({ employee }) => {
  if (!employee) return <div className="p-10 text-center">Loading employee data...</div>;

  return (
    <div className="p-8 bg-gray-50 min-h-screen flex flex-col items-center employee-card">
      <div className="w-full max-w-3xl">

        {/* Navigation Link */}
        <div className="mb-6">
          <a
            href="/employees"
            className="inline-flex items-center text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors"
          >
            <span className="mr-2">←</span> Back to Dashboard
          </a>
        </div>

        {/* Detail Card with the requested ID */}
        <div
          id="employee-details"
          className="bg-white shadow-2xl rounded-2xl border border-gray-200 overflow-hidden"
        >
          {/* Header */}
          <div className="bg-slate-800 px-8 py-6">
            <h1 className="text-2xl font-bold text-white uppercase tracking-tight">
              Employee Profile
            </h1>
          </div>

          {/* Content Body */}
          <div className="p-10 grid grid-cols-1 md:grid-cols-2 gap-10">

            <section>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">
                Full Name
              </label>
              <p className="text-xl font-bold text-gray-900">{employee.full_name}</p>
            </section>

            <section>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">
                Job Title
              </label>
              <p className="text-lg text-gray-600 font-medium">{employee.job_title}</p>
            </section>

            <section className="md:col-span-2 pt-6 border-t border-gray-100">
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">
                Annual Salary
              </label>
              <p className="text-4xl font-black text-emerald-600">
                {new Intl.NumberFormat('en-US', {
                  style: 'currency',
                  currency: 'USD'
                }).format(employee.salary)}
              </p>
            </section>

            <section>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">
                Country
              </label>
              <p className="text-lg text-gray-600 font-medium">{employee.country}</p>
            </section>
          </div>

          {/* Footer Decoration */}
          <div className="bg-gray-50 px-8 py-4 border-t border-gray-100 italic text-xs text-gray-400">
            Last updated: {new Date().toLocaleDateString()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Show;
