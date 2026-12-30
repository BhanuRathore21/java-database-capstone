import { renderHeader } from "./header.js";
import { initModal, openModal, closeModal } from "./modal.js";
import { createDoctorCard } from "./doctorCard.js";
import { getDoctors, createDoctor, deleteDoctor } from "./doctorService.js";

const doctorGrid = document.getElementById("doctorGrid");
const searchInput = document.getElementById("searchName");
const specialtySelect = document.getElementById("filterSpecialty");
const timeInput = document.getElementById("filterTime");
const statusMessage = document.getElementById("statusMessage");

function showStatus(text, isError = false) {
  if (!statusMessage) return;
  statusMessage.textContent = text;
  statusMessage.className = `status-message ${isError ? "error" : "success"}`;
}

function clearStatus() {
  if (!statusMessage) return;
  statusMessage.textContent = "";
  statusMessage.className = "status-message hidden";
}

async function loadDoctors() {
  clearStatus();
  doctorGrid.innerHTML = `<p class="muted">Loading doctors...</p>`;

  try {
    const doctors = await getDoctors({
      name: searchInput.value,
      specialty: specialtySelect.value,
      timeSlot: timeInput.value
    });

    doctorGrid.innerHTML = "";
    if (!doctors.length) {
      doctorGrid.innerHTML = `<p class="muted">No doctors match your filters.</p>`;
      return;
    }

    doctors.forEach((doc) => {
      const card = createDoctorCard(doc, {
        isAdmin: true,
        onDelete: handleDeleteDoctor
      });
      doctorGrid.appendChild(card);
    });
  } catch (err) {
    doctorGrid.innerHTML = "";
    showStatus(err.message, true);
  }
}

async function handleDeleteDoctor(doctorId) {
  if (!confirm("Delete this doctor? This action cannot be undone.")) return;
  try {
    await deleteDoctor(doctorId);
    showStatus("Doctor deleted successfully.");
    await loadDoctors();
  } catch (err) {
    showStatus(err.message, true);
  }
}

function openAddDoctorModal() {
  const form = document.createElement("form");
  form.className = "modal-form";
  form.innerHTML = `
    <label>Full Name <input name="name" required placeholder="Dr. Asha Mehta" /></label>
    <label>Email <input name="email" type="email" required placeholder="asha@smartclinic.com" /></label>
    <label>Password <input name="password" type="password" minlength="8" required /></label>
    <label>Specialty <input name="specialty" required placeholder="Cardiology" /></label>
    <label>Phone <input name="phone" required placeholder="9876543210" /></label>
    <label>Available Times (comma-separated)
      <input name="availableTimes" required placeholder="09:00-10:00, 10:00-11:00" />
    </label>
    <div class="modal-actions">
      <button type="button" class="btn-secondary" id="cancelDoctorBtn">Cancel</button>
      <button type="submit" class="btn-primary">Save Doctor</button>
    </div>
  `;

  form.querySelector("#cancelDoctorBtn").addEventListener("click", closeModal);
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const payload = {
      name: fd.get("name").trim(),
      email: fd.get("email").trim(),
      password: fd.get("password"),
      specialty: fd.get("specialty").trim(),
      phone: fd.get("phone").trim(),
      availableTimes: fd
        .get("availableTimes")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    };

    try {
      await createDoctor(payload);
      closeModal();
      showStatus("Doctor added successfully.");
      await loadDoctors();
    } catch (err) {
      showStatus(err.message, true);
    }
  });

  openModal("Add New Doctor", form);
}

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  initModal();

  document.getElementById("openAddDoctorModal")?.addEventListener("click", openAddDoctorModal);
  searchInput?.addEventListener("input", loadDoctors);
  specialtySelect?.addEventListener("change", loadDoctors);
  timeInput?.addEventListener("input", loadDoctors);

  loadDoctors();
});