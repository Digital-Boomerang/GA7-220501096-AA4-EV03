/**
 * api.config.js
 * Configuración central de la API
 */

const api = {
  baseURL: "http://localhost:8080/api", // dirección de tu backend
  getHeaders: () => ({
    "Content-Type": "application/json",
  }),
};

export default api;
