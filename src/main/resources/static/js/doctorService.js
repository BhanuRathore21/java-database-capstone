import { getToken } from "./index.js";

const API_BASE = "/api/doctors";

function authHeaders() {
  const token = getToken();
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
}

export async function getDoctors({ name = "", specialty = "", timeSlot = "" } = {}) {
  const params = new URLSearchParams();
  if (name.trim()) params.set("name", name.trim());
  if (specialty.trim()) params.set("specialty", specialty.trim());
  if (timeSlot.trim()) params.set("time", timeSlot.trim());

  const url = params.toString() ? `${API_BASE}?${params}` : API_BASE;
  const res = await fetch(url, { headers: authHeaders() });
  if (!res.ok) throw new Error(`Failed to load doctors (${res.status})`);
  return res.json();
}

export async function createDoctor(doctorPayload) {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(doctorPayload)
  });
  if (!res.ok) {
    const msg = await res.text();
    throw new Error(msg || `Failed to add doctor (${res.status})`);
  }
  return res.json();
}

export async function deleteDoctor(doctorId) {
  const res = await fetch(`${API_BASE}/${doctorId}`, {
    method: "DELETE",
    headers: authHeaders()
  });
  if (!res.ok) throw new Error(`Failed to delete doctor (${res.status})`);
}