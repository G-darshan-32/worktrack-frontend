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

  const totalPayout = data.summaries.reduce((sum, s) => sum + s.totalSalary, 0);

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Salary</h1>
          <p className="page-subtitle">Days worked × per day rate</p>
        </div>
      </div>

      <div className="salary-month-picker">
        <label htmlFor="salary-month">Month</label>
        <input
          id="salary-month"
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
        />
      </div>

      {error && <p className="error-text">{error}</p>}

      {!isLoading && data.summaries.length > 0 && (
        <div className="salary-summary-card" style={{ marginBottom: 18 }}>
          <div className="salary-summary-label">Total Payout · {month}</div>
          <div className="salary-summary-amount">₹{totalPayout.toFixed(2)}</div>
          <div className="salary-summary-meta">{data.summaries.length} employees</div>
        </div>
      )}

      {isLoading ? (
        <p style={{ textAlign: "center", color: "#a0aec0", padding: "32px 0" }}>Loading...</p>
      ) : (
        <div className="salary-cards">
          {data.summaries.map((s) => (
            <div key={s.employeeId} className="salary-row-card">
              <div className="salary-row-top">
                <div className="salary-row-name">{s.name}</div>
                <div className="salary-amount">₹{s.totalSalary.toFixed(2)}</div>
              </div>
              <div className="salary-row-meta">
                <span>{s.idNo || "—"}</span>
                <span>{s.presentDays} days present</span>
                <span>₹{s.perDaySalary}/day</span>
              </div>
            </div>
          ))}
          {data.summaries.length === 0 && (
            <p className="employee-empty">No data for this month.</p>
          )}
        </div>
      )}
    </section>
  );
}

export default SalaryPage;
