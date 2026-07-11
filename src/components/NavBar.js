import React from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import "../styles/NavBar.css";

function NavBar() {
  const location = useLocation();
  const navigate = useNavigate();
  const isEmployeeView = location.pathname === "/employee/dashboard";
  const token = window.localStorage.getItem("token");
  const isLoggedIn = !!token;

  function handleLogout() {
    window.localStorage.removeItem("token");
    navigate("/admin/login");
  }

  return (
    <>
      {/* Top bar */}
      <header className="topbar">
        <div className="topbar-brand">
          Work<span>Track</span>
        </div>
        <div className="topbar-actions">
          {!isEmployeeView && (
            isLoggedIn
              ? <button onClick={handleLogout} style={{ background: "none", border: "1px solid #e2e8f0", borderRadius: 6, padding: "4px 12px", cursor: "pointer", fontSize: 13, color: "#4a5568" }}>Logout</button>
              : <NavLink to="/admin/login" style={{ background: "none", border: "1px solid #e2e8f0", borderRadius: 6, padding: "4px 12px", fontSize: 13, color: "#4a5568", textDecoration: "none" }}>Admin Login</NavLink>
          )}
          <div className="topbar-avatar">W</div>
        </div>
      </header>

      {/* Bottom navigation */}
      <nav className="bottom-nav">
        {isEmployeeView ? (
          <>
            <NavLink to="/employee/dashboard" className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}>
              <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
              Home
            </NavLink>
            <NavLink to="/employee/login" className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}>
              <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
              Profile
            </NavLink>
          </>
        ) : (
          <>
            <NavLink to="/" end className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}>
              <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
              Home
            </NavLink>
            <NavLink to="/employees" className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}>
              <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              Staff
            </NavLink>
            <NavLink to="/attendance" className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}>
              <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              Attendance
            </NavLink>
            <NavLink to="/salary" className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}>
              <svg viewBox="0 0 24 24"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
              Salary
            </NavLink>
            <NavLink to="/employees/new" className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}>
              <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="16" y1="11" x2="22" y2="11"/></svg>
              Add
            </NavLink>
          </>
        )}
      </nav>
    </>
  );
}

export default NavBar;
