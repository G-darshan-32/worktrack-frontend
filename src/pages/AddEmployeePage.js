import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import EmployeeForm from "../components/EmployeeForm";
import { createEmployee } from "../api";
import "../styles/App.css";

function AddEmployeePage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  async function handleCreate(employee) {
    try {
      setIsSubmitting(true);
      setError(null);
      await createEmployee(employee);
      navigate("/employees");
    } catch (err) {
      setError(err.message || "Failed to save employee.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Add Employee</h1>
          <p className="page-subtitle">Register a new staff member</p>
        </div>
      </div>
      {error && <p className="error-text">{error}</p>}
      <EmployeeForm onSubmit={handleCreate} isSubmitting={isSubmitting} />
    </section>
  );
}

export default AddEmployeePage;
