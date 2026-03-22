import React, { useState } from "react";
import "../styles/Form.css";

function EmployeeForm({ onSubmit, isSubmitting }) {
  const [idNo, setIdNo] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [salaryAmount, setSalaryAmount] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const amountNumber = Number(salaryAmount);
    if (!idNo || !name || !role || Number.isNaN(amountNumber) || amountNumber <= 0) {
      alert("Please fill out all required fields correctly.");
      return;
    }
    onSubmit({
      idNo: idNo.trim(),
      name,
      role,
      salaryType: "DAILY",
      salaryAmount: amountNumber,
      ...(password.length >= 4 && { password })
    });
  }

  return (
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
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Employee name"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="role">Role</label>
        <input
          id="role"
          type="text"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="e.g. Helper, Supervisor"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="salaryAmount">Per Day Salary (₹)</label>
        <input
          id="salaryAmount"
          type="number"
          step="0.01"
          min="1"
          value={salaryAmount}
          onChange={(e) => setSalaryAmount(e.target.value)}
          placeholder="e.g. 500"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="password">Password (for employee login)</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Min 4 characters"
        />
        <small className="form-hint">Optional — lets employee log in to view their salary</small>
      </div>
      <button type="submit" className="form-submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : "Save Employee"}
      </button>
    </form>
  );
}

export default EmployeeForm;
