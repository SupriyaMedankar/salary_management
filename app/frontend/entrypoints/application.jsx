// Entry point for the build script in your package.json
import React from "react"
import "./application.css";
import { createRoot } from "react-dom/client"
import Index from "../components/Employees/Index"
import New from "../components/Employees/New"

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
    createRoot(newEmployeeElement).render(<New {...props} />)
  }
}

document.addEventListener("turbo:load", setupReact)
document.addEventListener('DOMContentLoaded', setupReact);