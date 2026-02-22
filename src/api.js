const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL || "http://localhost:4000/api";

export function buildHeaders() {
  const headers = {
    "Content-Type": "application/json"
  };

  const token = window.localStorage.getItem("token");
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

export async function getEmployees() {
  const response = await fetch(`${API_BASE_URL}/employees`, {
    method: "GET",
    headers: buildHeaders()
  });

  if (!response.ok) {
    throw new Error("Failed to fetch employees");
  }

  return response.json();
}

export async function createEmployee(employee) {
  const response = await fetch(`${API_BASE_URL}/employees`, {
    method: "POST",
    headers: buildHeaders(),
    body: JSON.stringify(employee)
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    const message = errorBody?.message || "Failed to create employee";
    throw new Error(message);
  }

  return response.json();
}

export async function markAttendance(data) {
  const response = await fetch(`${API_BASE_URL}/attendance`, {
    method: "POST",
    headers: buildHeaders(),
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    const message = errorBody?.message || "Failed to mark attendance";
    throw new Error(message);
  }

  return response.json();
}

export async function getAttendanceByEmployee(employeeId) {
  const response = await fetch(`${API_BASE_URL}/attendance/${employeeId}`, {
    method: "GET",
    headers: buildHeaders()
  });

  if (!response.ok) {
    throw new Error("Failed to fetch attendance");
  }

  return response.json();
}

export async function getSalarySummaries(month) {
  const url = month
    ? `${API_BASE_URL}/salary?month=${encodeURIComponent(month)}`
    : `${API_BASE_URL}/salary`;
  const response = await fetch(url, {
    method: "GET",
    headers: buildHeaders()
  });

  if (!response.ok) {
    throw new Error("Failed to fetch salary summary");
  }

  return response.json();
}

export async function employeeLogin(idNo, password) {
  const response = await fetch(`${API_BASE_URL}/auth/employee/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idNo, password })
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    const message = errorBody?.message || "Invalid credentials";
    throw new Error(message);
  }

  return response.json();
}

export async function getMyAttendance() {
  const response = await fetch(`${API_BASE_URL}/employee/me/attendance`, {
    method: "GET",
    headers: buildHeaders()
  });

  if (response.status === 401) {
    throw new Error("Unauthorized");
  }
  if (!response.ok) {
    throw new Error("Failed to fetch attendance");
  }

  return response.json();
}

export async function getMySalary(month) {
  const url = month
    ? `${API_BASE_URL}/employee/me/salary?month=${encodeURIComponent(month)}`
    : `${API_BASE_URL}/employee/me/salary`;
  const response = await fetch(url, {
    method: "GET",
    headers: buildHeaders()
  });

  if (response.status === 401) {
    throw new Error("Unauthorized");
  }
  if (!response.ok) {
    throw new Error("Failed to fetch salary");
  }

  return response.json();
}
