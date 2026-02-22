import React, { useEffect, useState } from "react";
import { getEmployees, markAttendance } from "../api";
import "../styles/App.css";
import "../styles/Attendance.css";

function AttendancePage() {
  const [employees, setEmployees] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [date, setDate] = useState(() => {
    const d = new Date();
    return d.toISOString().slice(0, 10);
  });
  const [marking, setMarking] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getEmployees();
        setEmployees(data);
      } catch (err) {
        setError(err.message || "Failed to load employees.");
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  async function handleMark(employeeId, status) {
    try {
      setMarking(employeeId);
      await markAttendance({
        employeeId,
        status,
        date: date + "T12:00:00.000Z"
      });
      setMarking(null);
    } catch (err) {
      setError(err.message || "Failed to mark attendance.");
      setMarking(null);
    }
  }

  return (
    <section className="page">
      <h1>Mark Attendance</h1>
      {error && <p className="error-text">{error}</p>}
      {isLoading ? (
        <p>Loading employees...</p>
      ) : (
        <>
          <div className="attendance-date">
            <label htmlFor="att-date">Date:</label>
            <input
              id="att-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div className="attendance-grid">
            {employees.map((emp) => (
              <div key={emp.id} className="attendance-card">
                <div className="attendance-card-name">
                  {emp.idNo || "—"} · {emp.name}
                </div>
                <div className="attendance-card-actions">
                  <button
                    type="button"
                    className="btn-present"
                    onClick={() => handleMark(emp.id, "PRESENT")}
                    disabled={marking === emp.id}
                  >
                    {marking === emp.id ? "..." : "Present"}
                  </button>
                  <button
                    type="button"
                    className="btn-absent"
                    onClick={() => handleMark(emp.id, "ABSENT")}
                    disabled={marking === emp.id}
                  >
                    Absent
                  </button>
                </div>
              </div>
            ))}
          </div>
          {employees.length === 0 && <p className="employee-empty">No employees. Add employees first.</p>}
        </>
      )}
    </section>
  );
}

export default AttendancePage;
