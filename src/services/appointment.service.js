import api from "./api.config.js";

// MOCK local opcional
let mockAppointments = [];

export async function createAppointment(data, useMock = false) {
  if (useMock) {
    const newAppointment = { id: Date.now(), ...data, createdAt: new Date() };
    mockAppointments.push(newAppointment);
    return Promise.resolve(newAppointment);
  }

  const resp = await fetch(`${api.baseURL}/citas`, {
    method: "POST",
    headers: api.getHeaders(),
    body: JSON.stringify(data),
  });

  if (!resp.ok) {
    const text = await resp.text();
    throw new Error(text || "Error creando la cita");
  }

  return resp.json();
}

export async function getAppointments(useMock = false) {
  if (useMock) return Promise.resolve(mockAppointments);

  const resp = await fetch(`${api.baseURL}/citas`, { headers: api.getHeaders() });
  if (!resp.ok) {
    const text = await resp.text();
    throw new Error(text || "Error obteniendo citas");
  }

  return resp.json();
}

export async function deleteAppointment(id, useMock = false) {
  if (useMock) {
    mockAppointments = mockAppointments.filter((a) => a.id !== id);
    return Promise.resolve(true);
  }

  const resp = await fetch(`${api.baseURL}/citas/${id}`, {
    method: "DELETE",
    headers: api.getHeaders(),
  });

  if (!resp.ok) {
    const text = await resp.text();
    throw new Error(text || "Error eliminando cita");
  }

  return true;
}
