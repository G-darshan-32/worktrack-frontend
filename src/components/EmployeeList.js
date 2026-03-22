import React from "react";
import "../styles/Employee.css";

function EmployeeList({ employees }) {
  if (!employees || employees.length === 0) {
    return <p className="employee-empty">No employees found.</p>;
  }

  return (
    <div className="employee-list">
      {employees.map((emp) => {
        const initials = emp.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
        return (
          <div key={emp.id} className="employee-list-card">
            <div className="employee-avatar">{initials}</div>
            <div className="employee-info">
              <div className="employee-name">{emp.name}</div>
              <div className="employee-meta">{emp.idNo || "—"} · {emp.role}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "#38b2ac" }}>
                ₹{emp.salaryAmount}/day
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default EmployeeList;
