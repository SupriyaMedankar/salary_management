import React from "react";
import { formatCurrency } from "./helpers";

const InsightsByCountry = ({ countryStats = [] }) => {
  return(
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
  )
}

export default InsightsByCountry;
