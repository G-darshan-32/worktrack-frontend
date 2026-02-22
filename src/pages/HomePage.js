import React from "react";
import "../styles/App.css";

function HomePage() {
  return (
    <section className="page">
      <h1>Welcome to WorkTrack</h1>
      <p>
        WorkTrack helps you manage employees and keep track of their attendance
        and salaries. Use the navigation links at the top to view the employee
        list or add a new employee.
      </p>
    </section>
  );
}

export default HomePage;
