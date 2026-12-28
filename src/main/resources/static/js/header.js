import { clearAuthSession, getCurrentUser, getRole } from "./index.js";

export function renderHeader(containerId = "app-header") {
  const container = document.getElementById(containerId);
  if (!container) return;

  const role = getRole() || "GUEST";
  const user = getCurrentUser();
  const displayName = user.name || user.username || user.email || role;

  const navLinks =
    role === "ADMIN"
      ? `<a href="/admin/dashboard" class="nav-link active">Doctors</a>`
      : role === "DOCTOR"
        ? `<a href="/doctor/dashboard" class="nav-link active">Appointments</a>`
        : `<a href="/" class="nav-link">Home</a>`;

  container.innerHTML = `
    <header class="app-header">
      <div class="header-left">
        <span class="brand">Smart Clinic</span>
        <nav class="header-nav">${navLinks}</nav>
      </div>
      <div class="header-right">
        <span class="role-badge">${role}</span>
        <span class="user-label">${displayName}</span>
        <button id="logoutBtn" type="button" class="btn-secondary">Logout</button>
      </div>
    </header>
  `;

  document.getElementById("logoutBtn")?.addEventListener("click", () => {
    clearAuthSession();
    window.location.href = "/";
  });
}