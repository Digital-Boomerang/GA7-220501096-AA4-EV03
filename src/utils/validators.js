/**
 * Funciones de validación reutilizables
 */

export function validateEmail(email) {
  if (!email) return "El correo es obligatorio";
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email) ? null : "Correo no válido";
}

export function validateRequired(value, fieldName) {
  return !value ? `El campo ${fieldName} es obligatorio` : null;
}

export function validatePlate(plate) {
  if (!plate) return "La placa es obligatoria";
  const regex = /^[A-Z]{3}[0-9]{3}$/;
  return regex.test(plate.toUpperCase())
    ? null
    : "Formato de placa inválido (Ej: ABC123)";
}

export function validatePassword(password) {
  if (!password) return "La contraseña es obligatoria";
  if (password.length < 6) return "Debe tener mínimo 6 caracteres";
  return null;
}
