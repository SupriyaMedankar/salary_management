import React, { useState } from 'react';
import DashboardHeader from './DashboardHeader';
import Pagination from './Pagination';
import EmployeeTable from './EmployeeTable';

const Index = ({ initialEmployees, initialPagination, authenticity_token }) => {
  const [employees, setEmployees] = useState(initialEmployees);
  const [currentPage, setCurrentPage] = useState(initialPagination.current_page);
  const [totalPages, setTotalPages] = useState(initialPagination.total_pages);
  const [loading, setLoading] = useState(false);

  const fetchPage = async (pageNumber) => {
    setLoading(true);
    try {
      // Ensure the URL ends in .json BEFORE the query string
      const response = await fetch(`/employees.json?page=${pageNumber}`, {
        headers: {
          'Accept': 'application/json'
        }
      });

      const data = await response.json();
      setEmployees(data.employees);
      setCurrentPage(data.current_page);
      setTotalPages(data.total_pages);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      const newUrl = `${window.location.pathname}?page=${pageNumber}`;
      window.history.pushState({ path: newUrl }, '', newUrl);
    } catch (error) {
      console.error("Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // If employees is undefined (e.g., Rails failed to pass it),
  // show the loading/error UI instead of crashing.
  if (!employees) {
    return (
      <div className="loading-container">
        <div className="loading-text">Loading Employee Data...</div>
      </div>
    );
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen flex flex-col items-center justify-start pt-20">
      <div className="w-full max-w-6xl">
        {/* Header Section */}
        <DashboardHeader />

        {/* Employee Table */}
        <EmployeeTable employees={employees} authenticity_token={authenticity_token} loading={loading} />

        {/* Pagination Controls */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={fetchPage}
          />
      </div>
    </div>
  );
};

export default Index;
