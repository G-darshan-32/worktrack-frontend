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
        <p style={{ textAlign: "center", color: "#a0aec0", padding: "60px 0" }}>Loading...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="page">
        <p className="error-text" style={{ textAlign: "center" }}>{error}</p>
        <button type="button" className="form-submit" onClick={() => navigate("/employee/login")}>
          Go to Login
        </button>
      </section>
    );
  }

  const empName = attendance?.employee?.name || "Employee";
  const empId = attendance?.employee?.idNo || "";
  const initials = empName.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();

  return (
    <section className="page">
      {/* Header */}
      <div className="employee-dashboard-header">
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 46, height: 46, borderRadius: "50%",
            background: "linear-gradient(135deg, #38b2ac, #4299e1)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#fff", fontWeight: 700, fontSize: "1rem"
          }}>{initials}</div>
          <div>
            <h1 style={{ fontSize: "1.1rem" }}>{empName}</h1>
            <p className="page-subtitle">{empId}</p>
          </div>
        </div>
        <button type="button" className="btn-logout" onClick={handleLogout}>Logout</button>
      </div>

      {/* Salary card */}
      {salary && (
        <div className="salary-summary-card">
          <div className="salary-summary-label">Total Earned · {salary.month}</div>
          <div className="salary-summary-amount">₹{salary.totalSalary.toFixed(2)}</div>
          <div className="salary-summary-meta">{salary.presentDays} days present · ₹{salary.perDaySalary}/day</div>
        </div>
      )}

      {/* Month picker */}
      <div className="salary-month-picker">
        <label htmlFor="dash-month">Month</label>
        <input
          id="dash-month"
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
        />
      </div>

      {/* Salary breakdown */}
      {salary && (
        <div className="card">
          <h2>Salary Breakdown</h2>
          <div className="salary-detail-row">
            <span className="salary-detail-label">Per Day Salary</span>
            <span className="salary-detail-value">₹{salary.perDaySalary}</span>
          </div>
          <div className="salary-detail-row">
            <span className="salary-detail-label">Days Present</span>
            <span className="salary-detail-value">{salary.presentDays}</span>
          </div>
          <div className="salary-detail-row">
            <span className="salary-detail-label">Total Earned</span>
            <span className="salary-detail-value" style={{ color: "#38b2ac" }}>₹{salary.totalSalary.toFixed(2)}</span>
          </div>
        </div>
      )}

      {/* Attendance history */}
      {attendance?.attendance?.length > 0 && (
        <div className="card">
          <h2>Attendance History</h2>
          {attendance.attendance.map((r) => (
            <div key={r.id} className="att-history-row">
              <span style={{ color: "#4a5568" }}>{new Date(r.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
              <span className={`badge ${r.status === "PRESENT" ? "badge-green" : "badge-red"}`}>
                {r.status === "PRESENT" ? "Present" : "Absent"}
              </span>
            </div>
          ))}
        </div>
      )}

      {attendance && (!attendance.attendance || attendance.attendance.length === 0) && (
        <p className="employee-empty">No attendance records yet.</p>
      )}
    </section>
  );
}

export default EmployeeDashboardPage;
