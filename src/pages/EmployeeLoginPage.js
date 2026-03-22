import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { employeeLogin } from "../api";
import "../styles/App.css";
import "../styles/Form.css";
import "../styles/Employee.css";

function EmployeeLoginPage() {
  const navigate = useNavigate();
  const [idNo, setIdNo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!idNo || !password) {
      setError("Employee ID and password are required.");
      return;
    }
    try {
      setLoading(true);
      setError(null);
      const res = await employeeLogin(idNo.trim(), password);
      window.localStorage.setItem("token", res.token);
      navigate("/employee/dashboard");
    } catch (err) {
      setError(err.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="page">
      <div style={{ textAlign: "center", marginBottom: 28, paddingTop: 12 }}>
        <div style={{
          width: 64, height: 64, borderRadius: "50%",
          background: "linear-gradient(135deg, #38b2ac, #4299e1)",
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 14px auto"
        }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="30" height="30">
            <circle cx="12" cy="8" r="4"/>
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
          </svg>
        </div>
        <h1>Employee Login</h1>
        <p className="employee-login-desc">View your attendance and salary details</p>
      </div>

      {error && <p className="error-text" style={{ textAlign: "center" }}>{error}</p>}

      <form className="form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="idNo">Employee ID</label>
          <input
            id="idNo"
            type="text"
            value={idNo}
            onChange={(e) => setIdNo(e.target.value)}
            placeholder="e.g. EMP001"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Your password"
            required
          />
        </div>
        <button type="submit" className="form-submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </section>
  );
}

export default EmployeeLoginPage;
