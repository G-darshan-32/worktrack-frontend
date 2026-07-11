import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import EmployeesPage from "./pages/EmployeesPage";
import AddEmployeePage from "./pages/AddEmployeePage";
import AttendancePage from "./pages/AttendancePage";
import SalaryPage from "./pages/SalaryPage";
import EmployeeLoginPage from "./pages/EmployeeLoginPage";
import EmployeeDashboardPage from "./pages/EmployeeDashboardPage";
import AdminLoginPage from "./pages/AdminLoginPage";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/employees" element={<EmployeesPage />} />
        <Route path="/employees/new" element={<AddEmployeePage />} />
        <Route path="/attendance" element={<AttendancePage />} />
        <Route path="/salary" element={<SalaryPage />} />
        <Route path="/employee/login" element={<EmployeeLoginPage />} />
        <Route path="/employee/dashboard" element={<EmployeeDashboardPage />} />
      </Routes>
    </Layout>
  );
}
export default App;