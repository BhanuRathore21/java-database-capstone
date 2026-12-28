import { renderHeader } from "./header.js";
import { initModal, openModal, closeModal } from "./modal.js";
import {
  getDoctorAppointments,
  getPrescriptionHistory,
  createPrescription
} from "./patientService.js";

const tbody = document.getElementById("appointmentsTableBody");
const searchPatient = document.getElementById("searchPatient");
const filterDate = document.getElementById("filterDate");
const clearFiltersBtn = document.getElementById("clearFiltersBtn");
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

function formatStatus(status) {
  if (status === 1 || status === "COMPLETED") return "Completed";
  if (status === 2 || status === "CANCELLED") return "Cancelled";
  return "Scheduled";
}

async function loadAppointments() {
  clearStatus();
  tbody.innerHTML = `<tr><td colspan="4" class="muted">Loading appointments...</td></tr>`;

  try {
    const appointments = await getDoctorAppointments({
      patientName: searchPatient.value,
      date: filterDate.value
    });

    tbody.innerHTML = "";
    if (!appointments.length) {
      tbody.innerHTML = `<tr><td colspan="4" class="muted">No appointments found.</td></tr>`;
      return;
    }

    appointments.forEach((appt) => {
      const patientName = appt.patient?.name || appt.patientName || "Unknown Patient";
      const patientId = appt.patient?.id || appt.patientId;
      const tr = document.createElement("tr");

      tr.innerHTML = `
        <td>${patientName}</td>
        <td>${appt.appointmentTime || "N/A"}</td>
        <td><span class="badge">${formatStatus(appt.status)}</span></td>
        <td class="row-actions">
          <button type="button" class="btn-secondary btn-history">History</button>
          <button type="button" class="btn-primary btn-prescribe">Prescribe</button>
        </td>
      `;

      tr.querySelector(".btn-history").addEventListener("click", () =>
        openHistoryModal(patientId, patientName)
      );
      tr.querySelector(".btn-prescribe").addEventListener("click", () =>
        openPrescribeModal(appt.id, patientName)
      );

      tbody.appendChild(tr);
    });
  } catch (err) {
    tbody.innerHTML = "";
    showStatus(err.message, true);
  }
}

async function openHistoryModal(patientId, patientName) {
  openModal(`Prescriptions - ${patientName}`, `<p class="muted">Loading history...</p>`);
  try {
    const items = await getPrescriptionHistory(patientId);
    if (!items.length) {
      openModal(`Prescriptions - ${patientName}`, `<p class="muted">No previous prescriptions.</p>`);
      return;
    }

    const list = document.createElement("div");
    list.className = "history-list";
    items.forEach((p) => {
      const block = document.createElement("div");
      block.className = "history-item";
      block.innerHTML = `
        <p><strong>Medication:</strong> ${p.medication}</p>
        <p><strong>Dosage:</strong> ${p.dosage || "N/A"}</p>
        <p><strong>Notes:</strong> ${p.doctorNotes || "None"}</p>
      `;
      list.appendChild(block);
    });
    openModal(`Prescriptions - ${patientName}`, list);
  } catch (err) {
    openModal(`Prescriptions - ${patientName}`, `<p class="error-text">${err.message}</p>`);
  }
}

function openPrescribeModal(appointmentId, patientName) {
  const form = document.createElement("form");
  form.className = "modal-form";
  form.innerHTML = `
    <label>Patient <input value="${patientName}" disabled /></label>
    <label>Medication <input name="medication" required placeholder="Amoxicillin 500mg" /></label>
    <label>Dosage <input name="dosage" placeholder="1 tablet twice daily for 5 days" /></label>
    <label>Doctor Notes <textarea name="doctorNotes" rows="3" placeholder="Follow up in 7 days"></textarea></label>
    <label>Lab Tests (comma-separated) <input name="labTests" placeholder="CBC, Blood Sugar" /></label>
    <div class="modal-actions">
      <button type="button" class="btn-secondary" id="cancelRxBtn">Cancel</button>
      <button type="submit" class="btn-primary">Save Prescription</button>
    </div>
  `;

  form.querySelector("#cancelRxBtn").addEventListener("click", closeModal);
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const payload = {
      appointmentId,
      patientName,
      medication: fd.get("medication").trim(),
      dosage: fd.get("dosage").trim(),
      doctorNotes: fd.get("doctorNotes").trim(),
      labTests: fd
        .get("labTests")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    };

    try {
      await createPrescription(payload);
      closeModal();
      showStatus("Prescription saved successfully.");
    } catch (err) {
      showStatus(err.message, true);
    }
  });

  openModal("Write Prescription", form);
}

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  initModal();

  searchPatient?.addEventListener("input", loadAppointments);
  filterDate?.addEventListener("change", loadAppointments);
  clearFiltersBtn?.addEventListener("click", () => {
    searchPatient.value = "";
    filterDate.value = "";
    loadAppointments();
  });

  loadAppointments();
});