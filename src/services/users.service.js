/**
 * users.service.js
 * Servicio para manejar operaciones de usuarios administrativos
 * Basado en fetch y listo para React
 */

import api from "./api.config.js"; // <-- import default

// ================== URL ADMIN ==================
const USERS_ADMIN_ENDPOINT = `${api.baseURL}/admins`;

/**
 * Obtener todos los usuarios administradores
 */
export async function getAdminUsers() {
  try {
    const resp = await fetch(USERS_ADMIN_ENDPOINT, {
      headers: api.getHeaders()
    });

    if (!resp.ok) {
      const text = await resp.text().catch(() => null);
      throw new Error(text || "Error al cargar usuarios administradores");
    }

    const users = await resp.json();
    return users;

  } catch (err) {
    console.error("getAdminUsers:", err);
    throw err;
  }
}

/**
 * Eliminar usuario por ID
 * @param {number} id
 */
export async function deleteUser(id) {
  try {
    const resp = await fetch(`${api.baseURL}/admins/${id}`, { // <-- endpoint correcto
      method: "DELETE",
      headers: api.getHeaders()
    });

    if (!resp.ok) {
      const text = await resp.text().catch(() => null);
      throw new Error(text || "Error eliminando usuario");
    }

    return true;
  } catch (err) {
    console.error("deleteUser:", err);
    throw err;
  }
}

/**
 * Obtener usuario por ID
 * @param {number} id
 */
export async function getUserById(id) {
  try {
    const resp = await fetch(`${api.baseURL}/admins/${id}`, {
      headers: api.getHeaders()
    });

    if (!resp.ok) {
      const text = await resp.text().catch(() => null);
      throw new Error(text || "Error al obtener usuario");
    }

    const user = await resp.json();
    return user;
  } catch (err) {
    console.error("getUserById:", err);
    throw err;
  }
}

/**
 * Actualizar usuario
 * @param {number} id
 * @param {object} data
 */
export async function updateUser(id, data) {
  try {
    const resp = await fetch(`${api.baseURL}/admins/${id}`, { // <-- endpoint correcto
      method: "PUT",
      headers: api.getHeaders(),
      body: JSON.stringify(data)
    });

    if (!resp.ok) {
      const text = await resp.text().catch(() => null);
      throw new Error(text || "Error actualizando usuario");
    }

    return await resp.json();
  } catch (err) {
    console.error("updateUser:", err);
    throw err;
  }
}
