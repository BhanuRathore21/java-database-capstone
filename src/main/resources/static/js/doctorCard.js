export function createDoctorCard(doctor, { isAdmin = false, onDelete } = {}) {
  const card = document.createElement("article");
  card.className = "doctor-card";

  const slots = Array.isArray(doctor.availableTimes) ? doctor.availableTimes.join(", ") : "N/A";

  card.innerHTML = `
    <div class="doctor-card__header">
      <h3>${escapeHtml(doctor.name || "Unnamed Doctor")}</h3>
      <span class="badge">${escapeHtml(doctor.specialty || "General")}</span>
    </div>
    <p><strong>Email:</strong> ${escapeHtml(doctor.email || "N/A")}</p>
    <p><strong>Phone:</strong> ${escapeHtml(doctor.phone || "N/A")}</p>
    <p><strong>Slots:</strong> ${escapeHtml(slots)}</p>
    <div class="doctor-card__actions"></div>
  `;

  if (isAdmin && typeof onDelete === "function") {
    const actions = card.querySelector(".doctor-card__actions");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-danger";
    btn.textContent = "Delete";
    btn.addEventListener("click", () => onDelete(doctor.id));
    actions.appendChild(btn);
  }

  return card;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}