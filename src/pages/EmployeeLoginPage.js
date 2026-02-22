import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { employeeLogin } from "../api";
import "../styles/App.css";
import "../styles/Form.css";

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
      <h1>Employee Login</h1>
      <p className="employee-login-desc">Log in with your Employee ID and password to view your attendance and salary.</p>
      {error && <p className="error-text">{error}</p>}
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
