import React from "react";
import "../styles/Employee.css";

function EmployeeList({ employees }) {
  if (!employees || employees.length === 0) {
    return <p className="employee-empty">No employees found.</p>;
  }

  return (
    <table className="employee-table">
      <thead>
        <tr>
          <th>ID No</th>
          <th>Name</th>
          <th>Role</th>
          <th>Salary Type</th>
          <th>Salary Amount</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((employee) => (
          <tr key={employee.id}>
            <td>{employee.idNo || "—"}</td>
            <td>{employee.name}</td>
            <td>{employee.role}</td>
            <td>{employee.salaryType}</td>
            <td>{employee.salaryAmount}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default EmployeeList;
