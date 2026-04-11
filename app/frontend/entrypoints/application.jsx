// Entry point for the build script in your package.json
import React from "react"
import "./application.css";
import { createRoot } from "react-dom/client"
import Index from "../components/Employees/Index"
import New from "../components/Employees/New"
import Edit from "../components/Employees/Edit"

const setupReact = () => {
  // 1. Dashboard/Index logic
  const dashboardElement = document.getElementById("employee-dashboard")
  if (dashboardElement) {
    const props = JSON.parse(dashboardElement.dataset.props || "{}")
    createRoot(dashboardElement).render(<Index {...props} />)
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
}

document.addEventListener("turbo:load", setupReact)
document.addEventListener('DOMContentLoaded', setupReact);