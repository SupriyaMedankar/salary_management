import React from "react";
import { formatCurrency } from "./helpers";

const InsightsByJobTitleAndCountry = ({ jobTitleStats = [] }) => {
  return(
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
  )
}

export default InsightsByJobTitleAndCountry;
