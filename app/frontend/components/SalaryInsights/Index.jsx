import React from 'react';
import InsightsByCountry from './InsightsByCountry';
import InsightsByJobTitleAndCountry from './InsightsByJobTitleAndCountry';

const Index = ({ countryStats = [], jobTitleStats = [] }) => {
  return (
    <div className="p-8 bg-gray-50 min-h-screen flex flex-col items-center justify-start pt-20 salary-insights-container">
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

        <InsightsByCountry countryStats={countryStats} />
        <InsightsByJobTitleAndCountry jobTitleStats={jobTitleStats} />
      </div>
    </div>
  );
};

export default Index;
