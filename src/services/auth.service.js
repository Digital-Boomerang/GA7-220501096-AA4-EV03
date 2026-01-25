/**
 * auth.service.js
 * Servicio para autenticación y administración de usuarios.
 */

import api from "./api.config.js";

/**
 * Inicia sesión con correo y contraseña
 */
export const login = async ({ correo, contrasena }) => {
  const resp = await fetch(`${api.baseURL}/auth/login`, {
    method: "POST",
    headers: api.getHeaders(),
    body: JSON.stringify({ correo, contrasena }),
  });

  if (!resp.ok) {
    const txt = await resp.text();
    throw new Error(txt || "Error de autenticación");
  }

  return resp.json();
};

/**
 * Registra un nuevo administrador
 */
export const registerAdmin = async (data) => {
  const resp = await fetch(`${api.baseURL}/usuarios/registrar-admin`, {
    method: "POST",
    headers: api.getHeaders(),
    body: JSON.stringify(data),
  });

  if (!resp.ok) {
    const txt = await resp.text();
    throw new Error(txt || "Error al registrar administrador");
  }

  return resp.json();
};

/**
 * Solicita enlace para recuperar contraseña
 */
export const recuperarPassword = async (correo) => {
  const resp = await fetch(`${api.baseURL}/auth/recuperar-password`, {
    method: "POST",
    headers: api.getHeaders(),
    body: JSON.stringify({ correo }),
  });

  if (!resp.ok) {
    const txt = await resp.text();
    throw new Error(txt || "Error al enviar enlace de recuperación");
  }

  return resp.json();
};
