import React from "react";

const EmployeeTable = ({ employees, authenticity_token, loading }) => {
  return(
    <div className="bg-white shadow-md overflow-hidden border border-gray-200 rounded-lg">
      <table className="w-full table-fixed leading-normal employee-table">
        <thead>
          <tr className="bg-slate-800 text-white">
            <th className="w-1/4 px-5 py-6 text-left text-xs font-semibold uppercase tracking-wider">Emp ID</th>
            <th className="w-1/4 px-5 py-6 text-left text-xs font-semibold uppercase tracking-wider">Name</th>
            <th className="w-1/4 px-5 py-6 text-left text-xs font-semibold uppercase tracking-wider">Job Title</th>
            <th className="w-1/4 px-5 py-6 text-left text-xs font-semibold uppercase tracking-wider">Salary</th>
            <th className="w-1/4 px-5 py-6 text-left text-xs font-semibold uppercase tracking-wider">Country</th>
            <th className="w-1/4 px-5 py-6 text-left text-xs font-semibold uppercase tracking-wider">Action</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee, index) => (
            <tr
              key={employee.id}
              className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 transition-colors`}
            >
              {/* 3. Keep cell padding consistent */}
              <td className="px-5 py-4 border-b border-gray-200 text-sm font-medium text-gray-900 truncate">
                {employee.emp_id}
              </td>
              <td className="px-5 py-4 border-b border-gray-200 text-sm font-medium text-gray-900 truncate">
                <a
                  href={`/employees/${employee.id}`}
                  className="text-blue-600 hover:text-blue-800 hover:underline transition-colors"
                >
                  {employee.full_name}
                </a>
              </td>
              <td className="px-5 py-4 border-b border-gray-200 text-sm text-gray-700 truncate">
                {employee.job_title}
              </td>
              <td className="px-5 py-4 border-b border-gray-200 text-sm">
                <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full font-bold">
                  {typeof employee.salary === 'number'
                    ? `$${employee.salary.toLocaleString()}`
                    : employee.salary}
                </span>
              </td>
              <td className="px-5 py-4 border-b border-gray-200 text-sm text-gray-700">
                {employee.country}
              </td>
              <td className="px-5 py-4 border-b border-gray-200 text-sm text-right">
                <div className="flex gap-4 items-center">
                  <a
                    href={`/employees/${employee.id}/edit`}
                    className="text-green-600 hover:text-green-900 font-semibold"
                  >
                    Edit
                  </a>
                  <form
                    action={`/employees/${employee.id}`}
                    method="POST"
                    className="inline-block"
                  >
                    <input type="hidden" name="_method" value="delete" />
                    <input type="hidden" name="authenticity_token" value={authenticity_token} />
                    <button
                      type="submit"
                      className="text-green-600 hover:text-green-900 font-semibold"
                      onClick={(e) => {
                        if (!window.confirm("Are you sure you want to delete this employee?")) {
                          e.preventDefault();
                        }
                      }}
                    >
                      Delete
                    </button>
                  </form>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;
