// Entry point for the build script in your package.json
import React from "react"
import "./application.css";
import { createRoot } from "react-dom/client"
import Index from "../components/Employees/Index"

const setupReact = () => {
  // 1. Dashboard/Index logic
  const dashboardElement = document.getElementById("employee-dashboard")
  if (dashboardElement) {
    const props = JSON.parse(dashboardElement.dataset.props || "{}")
    createRoot(dashboardElement).render(<Index {...props} />)
  }
}

document.addEventListener("turbo:load", setupReact)
document.addEventListener('DOMContentLoaded', setupReact);