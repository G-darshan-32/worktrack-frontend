import React, { useEffect, useState } from "react";
import EmployeeList from "../components/EmployeeList";
import { getEmployees } from "../api";
import "../styles/App.css";

function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadEmployees() {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getEmployees();
        setEmployees(data);
      } catch (err) {
        setError(err.message || "Something went wrong while loading employees.");
      } finally {
        setIsLoading(false);
      }
    }
    loadEmployees();
  }, []);

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Employees</h1>
          <p className="page-subtitle">{employees.length} staff members</p>
        </div>
      </div>
      {error && <p className="error-text">{error}</p>}
      {isLoading
        ? <p style={{ textAlign: "center", color: "#a0aec0", padding: "32px 0" }}>Loading...</p>
        : <EmployeeList employees={employees} />
      }
    </section>
  );
}

export default EmployeesPage;
