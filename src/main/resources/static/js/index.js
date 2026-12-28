const API_BASE = "/api";

export function saveAuthSession(token, role, user = {}) {
  localStorage.setItem("cms_token", token);
  localStorage.setItem("cms_role", role);
  localStorage.setItem("cms_user", JSON.stringify(user));
}

export function getToken() {
  return localStorage.getItem("cms_token");
}

export function getRole() {
  return localStorage.getItem("cms_role");
}

export function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem("cms_user") || "{}");
  } catch {
    return {};
  }
}

export function clearAuthSession() {
  localStorage.removeItem("cms_token");
  localStorage.removeItem("cms_role");
  localStorage.removeItem("cms_user");
}

export async function loginUser(email, password, role) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, role })
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(errText || `Login failed (${res.status})`);
  }

  const data = await res.json();
  const resolvedRole = (data.role || role || "").toUpperCase();
  saveAuthSession(data.token, resolvedRole, data.user || { email });
  redirectByRole(resolvedRole);
  return data;
}

export function redirectByRole(role) {
  if (role === "ADMIN") {
    window.location.href = "/admin/dashboard";
  } else if (role === "DOCTOR") {
    window.location.href = "/doctor/dashboard";
  } else {
    window.location.href = "/";
  }
}