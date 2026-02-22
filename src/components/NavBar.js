import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/NavBar.css";

function NavBar() {
  return (
    <header className="navbar">
      <div className="navbar-brand">WorkTrack</div>
      <nav className="navbar-links">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "navbar-link navbar-link-active" : "navbar-link"
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/employees"
          className={({ isActive }) =>
            isActive ? "navbar-link navbar-link-active" : "navbar-link"
          }
        >
          Employees
        </NavLink>
        <NavLink
          to="/employees/new"
          className={({ isActive }) =>
            isActive ? "navbar-link navbar-link-active" : "navbar-link"
          }
        >
          Add Employee
        </NavLink>
        <NavLink
          to="/attendance"
          className={({ isActive }) =>
            isActive ? "navbar-link navbar-link-active" : "navbar-link"
          }
        >
          Attendance
        </NavLink>
        <NavLink
          to="/salary"
          className={({ isActive }) =>
            isActive ? "navbar-link navbar-link-active" : "navbar-link"
          }
        >
          Salary
        </NavLink>
        <NavLink
          to="/employee/login"
          className={({ isActive }) =>
            isActive ? "navbar-link navbar-link-active" : "navbar-link"
          }
        >
          Employee Login
        </NavLink>
      </nav>
    </header>
  );
}

export default NavBar;
