import React, { useState } from "react"

const Edit = ({ employee, options = {}, errors = [], authenticity_token }) => {
  const [formData, setFormData] = useState({
    full_name: employee.full_name || "",
    salary: employee.salary || "",
    country: employee.country || "",
    job_title: employee.job_title || "",
    emp_id: employee.emp_id || ""
  })

  const handleChange = (e) => {
    const fieldName = e.target.name.replace('employee[', '').replace(']', '');

    setFormData({
      ...formData,
      [fieldName]: e.target.value
    });
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center pt-16 px-6">
      {errors.length > 0 && (
        <div className="text-red-600 mb-4">
          {Array.isArray(errors) && errors.length > 0 && (
            <div className="error-box">
              {errors.map((err, i) => <p key={i}>{err}</p>)}
            </div>
          )}
        </div>
      )}
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">

        {/* Header */}
        <div className="bg-slate-900 px-8 py-6">
          <h1 className="text-2xl font-bold text-white">Edit Employee</h1>
          <p className="text-slate-400 text-sm mt-1">Edit the details of an existing employee.</p>
        </div>

        {/* Form */}
        <form action={`/employees/${employee.id}`} method="POST" className="p-8 space-y-6">
          {/* CRITICAL: CSRF Token for Rails Security */}
          <input type="hidden" name="authenticity_token" value={authenticity_token} />
          <input type="hidden" name="_method" value="PATCH" />

          <div className="space-y-4">
            <div>
              <label htmlFor="full_name" className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
              <input
                type="text"
                name="employee[full_name]"
                value={formData.full_name}
                onChange={handleChange}
                id="full_name"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="e.g. Aarav Kumar"
              />
            </div>

            <div className="grid grid-cols-1 md:grid- cols-2 gap-6">
              <div>
                <label htmlFor="emp_id" className="block text-sm font-bold text-slate-700 mb-2">Employee ID</label>
                <input
                  type="text"
                  name="employee[emp_id]"
                  value={formData.emp_id}
                  onChange={handleChange}
                  id="emp_id"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  placeholder="e.g. EMP001"
                />
              </div>
              <div>
                <label htmlFor="job_title" className="block text-sm font-bold text-slate-700 mb-2">Job Title</label>
                <select
                  id="job_title"
                  name="employee[job_title]"
                  value={formData.job_title}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-white"
                >
                  <option value="" disabled>Select a job title</option>
                  {options.jobTitles.map((title) => (
                    <option key={title} value={title}>
                      {title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="job_title" className="block text-sm font-bold text-slate-700 mb-2">Job Title</label>
                <select
                  id="job_title"
                  name="employee[job_title]"
                  value={formData.job_title}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-white"
                >
                  <option value="" disabled>Select a job title</option>
                  {options.jobTitles.map((title) => (
                    <option key={title} value={title}>
                      {title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid- cols-2 gap-6">
              <div>
                <label htmlFor="salary" className="block text-sm font-bold text-slate-700 mb-2">Annual Salary</label>
                <input
                  type="number"
                  name="employee[salary]"
                  value={formData.salary}
                  onChange={handleChange}
                  id="salary"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all font-mono"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label htmlFor="country" className="block text-sm font-bold text-slate-700 mb-2">Country</label>
                <select
                  id="country"
                  name="employee[country]"
                  value={formData.country}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-white"
                >
                  <option value="" disabled>Select a country</option>
                  {options.countries.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-4 pt-6 border-t border-slate-100">
            <a href="/employees" className="text-slate-500 hover:text-slate-800 text-sm font-semibold">Cancel</a>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition-all active:scale-95"
            >
              Update Employee
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Edit
