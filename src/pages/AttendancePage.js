import React, { useEffect, useState } from "react";
import { getEmployees, markAttendance } from "../api";
import "../styles/App.css";
import "../styles/Attendance.css";

function AttendancePage() {
  const [employees, setEmployees] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [marking, setMarking] = useState(null);
  const [marked, setMarked] = useState({});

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
      await markAttendance({ employeeId, status, date: date + "T12:00:00.000Z" });
      setMarked((prev) => ({ ...prev, [employeeId]: status }));
    } catch (err) {
      setError(err.message || "Failed to mark attendance.");
    } finally {
      setMarking(null);
    }
  }

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Attendance</h1>
          <p className="page-subtitle">Mark daily attendance</p>
        </div>
      </div>

      {error && <p className="error-text">{error}</p>}

      <div className="attendance-date">
        <label htmlFor="att-date">Date</label>
        <input
          id="att-date"
          type="date"
          value={date}
          onChange={(e) => { setDate(e.target.value); setMarked({}); }}
        />
      </div>

      {isLoading ? (
        <p style={{ textAlign: "center", color: "#a0aec0", padding: "32px 0" }}>Loading employees...</p>
      ) : (
        <div className="attendance-grid">
          {employees.map((emp) => (
            <div key={emp.id} className="attendance-card">
              <div>
                <div className="attendance-card-name">{emp.name}</div>
                <div className="attendance-card-id">{emp.idNo || "—"} · {emp.role}</div>
              </div>
              <div className="attendance-card-actions">
                {marked[emp.id] ? (
                  <span className={`badge ${marked[emp.id] === "PRESENT" ? "badge-green" : "badge-red"}`}>
                    {marked[emp.id] === "PRESENT" ? "Present" : "Absent"}
                  </span>
                ) : (
                  <>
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
                  </>
                )}
              </div>
            </div>
          ))}
          {employees.length === 0 && (
            <p className="employee-empty">No employees found. Add employees first.</p>
          )}
        </div>
      )}
    </section>
  );
}

export default AttendancePage;
