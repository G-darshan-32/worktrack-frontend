import React, { useEffect, useState } from "react";
import { getSalarySummaries } from "../api";
import "../styles/App.css";
import "../styles/Employee.css";

function SalaryPage() {
  const [data, setData] = useState({ month: "", summaries: [] });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [month, setMonth] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  });

  useEffect(() => {
    async function load() {
      try {
        setIsLoading(true);
        setError(null);
        const res = await getSalarySummaries(month);
        setData(res);
      } catch (err) {
        setError(err.message || "Failed to load salary summary.");
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, [month]);

  return (
    <section className="page">
      <h1>Salary Summary</h1>
      <div className="salary-month-picker">
        <label htmlFor="salary-month">Month:</label>
        <input
          id="salary-month"
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
        />
      </div>
      {error && <p className="error-text">{error}</p>}
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <>
          <table className="employee-table">
            <thead>
              <tr>
                <th>ID No</th>
                <th>Name</th>
                <th>Role</th>
                <th>Salary Type</th>
                <th>Present Days</th>
                <th>Total Salary</th>
              </tr>
            </thead>
            <tbody>
              {data.summaries.map((s) => (
                <tr key={s.employeeId}>
                  <td>{s.idNo || "—"}</td>
                  <td>{s.name}</td>
                  <td>{s.role}</td>
                  <td>{s.salaryType}</td>
                  <td>{s.presentDays}</td>
                  <td>{s.totalSalary.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {data.summaries.length === 0 && (
            <p className="employee-empty">No employees.</p>
          )}
        </>
      )}
    </section>
  );
}

export default SalaryPage;
