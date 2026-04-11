import React from 'react';

const Index = ({ countryStats = [], jobTitleStats = [] }) => {

  // Formatter for currency (Adjust 'INR' or 'USD' as needed)
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen flex flex-col items-center justify-start pt-20">
      <div className="w-full max-w-6xl">
        <div className="mb-6">
          <a
            href="/employees"
            className="inline-flex items-center text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors"
          >
            <span className="mr-2">←</span> Back to Dashboard
          </a>
        </div>
        <h2 className="text-xl font-bold text-gray-700">Salary Insights</h2>

        {/* Requirement A & C: Country Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {countryStats.map((stats, index) => (
            <div key={index} className="bg-white p-5 rounded-lg shadow border-t-4 border-green-500">
              <div className="flex justify-between items-center mb-3">
                <span className="text-lg font-bold text-gray-800">{stats.country}</span>
                <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                  {stats.employee_count} Employees
                </span>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-500">
                  <span>Average:</span>
                  <span className="font-semibold text-gray-900">{formatCurrency(stats.avg_salary)}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Range (Min - Max):</span>
                  <span className="text-gray-700">
                    {formatCurrency(stats.min_salary)} - {formatCurrency(stats.max_salary)}
                  </span>
                </div>

                <div className="pt-2 border-t border-gray-100 mt-2">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Pay Spread:</span>
                    <span className="italic">{formatCurrency(stats.salary_spread)} gap</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Requirement B: Job Title Averages per Country */}
        <div className="bg-white rounded-lg shadow overflow-hidden mt-20">
          <div className="px-5 py-3 bg-gray-50 border-b border-gray-200">
            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wider">
              Average Salary by Job Title
            </h3>
          </div>
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Country</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Job Title</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Avg Salary</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200 text-sm">
              {jobTitleStats.map((job, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="px-6 py-3 whitespace-nowrap font-medium text-gray-900">{job.country}</td>
                  <td className="px-6 py-3 whitespace-nowrap text-gray-600">{job.job_title}</td>
                  <td className="px-6 py-3 whitespace-nowrap text-right font-semibold text-green-700">
                    {formatCurrency(job.avg_salary)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Index;
