import { getToken } from "./index.js";

function authHeaders() {
  const token = getToken();
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
}

export async function getDoctorAppointments({ patientName = "", date = "" } = {}) {
  const params = new URLSearchParams();
  if (patientName.trim()) params.set("patientName", patientName.trim());
  if (date.trim()) params.set("date", date.trim());

  const query = params.toString() ? `?${params}` : "";
  const res = await fetch(`/api/appointments/doctor${query}`, { headers: authHeaders() });
  if (!res.ok) throw new Error(`Failed to load appointments (${res.status})`);
  return res.json();
}

export async function getPrescriptionHistory(patientId) {
  const res = await fetch(`/api/prescriptions/patient/${patientId}`, { headers: authHeaders() });
  if (!res.ok) throw new Error(`Failed to load prescriptions (${res.status})`);
  return res.json();
}

export async function createPrescription(prescriptionPayload) {
  const res = await fetch("/api/prescriptions", {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(prescriptionPayload)
  });
  if (!res.ok) {
    const msg = await res.text();
    throw new Error(msg || `Failed to save prescription (${res.status})`);
  }
  return res.json();
}