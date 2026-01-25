/**
 * Utilidades de fechas
 */

export function formatDate(dateString) {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("es-CO");
}

export function formatTime(timeString) {
  if (!timeString) return "";
  return timeString.slice(0, 5);
}

export function isPastDate(dateString) {
  return new Date(dateString) < new Date();
}
