import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyAttendance, getMySalary } from "../api";
import "../styles/App.css";
import "../styles/Employee.css";

function EmployeeDashboardPage() {
  const navigate = useNavigate();
  const [attendance, setAttendance] = useState(null);
  const [salary, setSalary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [month, setMonth] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  });

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError(null);
        const [attRes, salRes] = await Promise.all([
          getMyAttendance(),
          getMySalary(month)
        ]);
        setAttendance(attRes);
        setSalary(salRes);
      } catch (err) {
        if (err.message === "Unauthorized") {
          window.localStorage.removeItem("token");
          navigate("/employee/login");
          return;
        }
        setError(err.message || "Failed to load data.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [month, navigate]);

  function handleLogout() {
    window.localStorage.removeItem("token");
    navigate("/employee/login");
  }

  if (loading) {
    return (
      <section className="page">
        <h1>My Dashboard</h1>
        <p>Loading...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="page">
        <h1>My Dashboard</h1>
        <p className="error-text">{error}</p>
        <button type="button" className="form-submit" onClick={() => navigate("/employee/login")}>
          Go to Login
        </button>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="employee-dashboard-header">
        <h1>My Dashboard</h1>
        <button type="button" className="btn-logout" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {attendance && (
        <div className="dashboard-section">
          <h2>{attendance.employee?.name} ({attendance.employee?.idNo})</h2>
        </div>
      )}

      {salary && (
        <div className="dashboard-section">
          <h2>Salary for {salary.month}</h2>
          <div className="salary-card">
            <p><strong>Salary Type:</strong> {salary.salaryType}</p>
            <p><strong>Base Amount:</strong> {salary.salaryAmount}</p>
            <p><strong>Present Days:</strong> {salary.presentDays}</p>
            <p><strong>Total Earned:</strong> {salary.totalSalary.toFixed(2)}</p>
          </div>
          <div className="salary-month-picker">
            <label>View another month:</label>
            <input
              type="month"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
            />
          </div>
        </div>
      )}

      {attendance && attendance.attendance?.length > 0 && (
        <div className="dashboard-section">
          <h2>Attendance History</h2>
          <table className="employee-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {attendance.attendance.map((r) => (
                <tr key={r.id}>
                  <td>{new Date(r.date).toLocaleDateString()}</td>
                  <td>{r.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {attendance && (!attendance.attendance || attendance.attendance.length === 0) && (
        <p className="employee-empty">No attendance records yet.</p>
      )}
    </section>
  );
}

export default EmployeeDashboardPage;
