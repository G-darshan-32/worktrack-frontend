import React, { useState } from "react";
import "../styles/Form.css";

function EmployeeForm({ onSubmit, isSubmitting }) {
  const [idNo, setIdNo] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [salaryType, setSalaryType] = useState("DAILY");
  const [salaryAmount, setSalaryAmount] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const amountNumber = Number(salaryAmount);
    if (!idNo || !name || !role || !salaryType || Number.isNaN(amountNumber)) {
      alert("Please fill out all required fields correctly.");
      return;
    }

    onSubmit({
      idNo: idNo.trim(),
      name,
      role,
      salaryType,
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
          placeholder="e.g. Developer"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="salaryType">Salary Type</label>
        <select
          id="salaryType"
          value={salaryType}
          onChange={(e) => setSalaryType(e.target.value)}
        >
          <option value="DAILY">Daily</option>
          <option value="MONTHLY">Monthly</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="salaryAmount">Salary Amount</label>
        <input
          id="salaryAmount"
          type="number"
          step="0.01"
          value={salaryAmount}
          onChange={(e) => setSalaryAmount(e.target.value)}
          placeholder="e.g. 100"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="password">Password (optional, for employee login)</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Min 4 chars to enable employee login"
        />
        <small className="form-hint">If set, employee can log in with ID + password</small>
      </div>

      <button type="submit" className="form-submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : "Save Employee"}
      </button>
    </form>
  );
}

export default EmployeeForm;
