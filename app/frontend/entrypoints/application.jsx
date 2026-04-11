// Entry point for the build script in your package.json
import React from "react"
import "./application.css";
import { createRoot } from "react-dom/client"
import Index from "../components/Employees/Index"
import New from "../components/Employees/New"
import Edit from "../components/Employees/Edit"
import Show from "../components/Employees/Show"
import SalaryInsights from "../components/SalaryInsights/Index"

const setupReact = () => {
  // 1. Dashboard/Index logic
  const dashboardElement = document.getElementById("employee-dashboard")
  if (dashboardElement) {
    const props = JSON.parse(dashboardElement.dataset.props || "{}")
    const token = document.querySelector('meta[name="csrf-token"]')?.content || "";
    createRoot(dashboardElement).render(<Index {...props} authenticity_token={token} />)
  }

  // 2. New Employee logic
  const newEmployeeElement = document.getElementById("employee-new")
  if (newEmployeeElement) {
    const props = JSON.parse(newEmployeeElement.dataset.props || "{}")
    const token = document.querySelector('meta[name="csrf-token"]')?.content || "";
    createRoot(newEmployeeElement).render(<New {...props} authenticity_token={token} />)
  }

  // 3. Edit Employee logic
  const editEmployeeElement = document.getElementById("employee-edit")
  if (editEmployeeElement) {
    const props = JSON.parse(editEmployeeElement.dataset.props || "{}")
    const token = document.querySelector('meta[name="csrf-token"]')?.content || "";
    createRoot(editEmployeeElement).render(<Edit {...props} authenticity_token={token} />)
  }

  // 4. Show Employee logic
  const showEmployeeElement = document.getElementById("employee-show")
  if (showEmployeeElement) {
    const props = JSON.parse(showEmployeeElement.dataset.props || "{}")
    createRoot(showEmployeeElement).render(<Show {...props} />)
  }

  // 4. Salary Insights logic
  const salaryInsightElement = document.getElementById("salary-insights")
  if (salaryInsightElement) {
    const props = JSON.parse(salaryInsightElement.dataset.props || "{}")
    console.log(props)
    createRoot(salaryInsightElement).render(<SalaryInsights {...props} />)
  }
}

document.addEventListener("turbo:load", setupReact)
document.addEventListener('DOMContentLoaded', setupReact);
