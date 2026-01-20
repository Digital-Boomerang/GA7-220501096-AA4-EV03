/**
 * Servicio: appointmentService
 * Maneja operaciones relacionadas con citas
 * Actualmente simula backend (mock)
 * Listo para conectar API real
 */

// Simulación de base de datos en memoria
let appointments = [];

/**
 * Registrar una nueva cita
 */
export function createAppointment(data) {
  const newAppointment = {
    id: Date.now(),
    ...data,
    createdAt: new Date()
  };

  appointments.push(newAppointment);
  return newAppointment;
}

/**
 * Obtener todas las citas
 */
export function getAppointments() {
  return appointments;
}

/**
 * Eliminar una cita por ID
 */
export function deleteAppointment(id) {
  appointments = appointments.filter(
    (appointment) => appointment.id !== id
  );
}
