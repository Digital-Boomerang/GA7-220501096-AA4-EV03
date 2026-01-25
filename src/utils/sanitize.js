/**
 * Sanitización básica de entradas
 */

export function sanitizeText(text) {
  if (!text) return "";
  return text.replace(/[<>]/g, "");
}

export function sanitizeNumber(value) {
  return value.replace(/[^0-9]/g, "");
}
