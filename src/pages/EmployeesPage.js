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
      <h1>Employees</h1>
      {isLoading && <p>Loading employees...</p>}
      {error && <p className="error-text">{error}</p>}
      {!isLoading && !error && <EmployeeList employees={employees} />}
    </section>
  );
}

export default EmployeesPage;
