/**
 * UserManagement.jsx
 * ---------------------------------------------------
 * Módulo de administración de usuarios del sistema.
 * Muestra tabla de usuarios y permite edición.
 * La conexión a la API se implementará después.
 * ---------------------------------------------------
 */

import { useEffect, useState } from "react";
import EditAdminUserForm from "./EditAdminUserForm";

const API_BASE = "http://localhost:8080/api/usuarios";

function UserManagement() {
  const [usuarios, setUsuarios] = useState([]);
  const [usuarioEditar, setUsuarioEditar] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarUsuarios();
  }, []);

  async function cargarUsuarios() {
    setLoading(true);
    try {
      const resp = await fetch(`${API_BASE}/admins`);
      const data = await resp.json();
      setUsuarios(data || []);
    } catch {
      setUsuarios([]);
    }
    setLoading(false);
  }

  async function eliminarUsuario(id) {
    if (!confirm("¿Eliminar usuario administrador?")) return;

    await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
    cargarUsuarios();
  }

  return (
    <section className="container py-5">
      <h2 className="mb-4 border-bottom border-3 border-warning d-inline-block pb-2">
        Gestión de Usuarios Administrativos
      </h2>

      {loading && <p>Cargando usuarios...</p>}

      {!loading && (
        <div className="table-responsive shadow-sm">
          <table className="table table-striped align-middle">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center text-muted">
                    No hay usuarios administrativos
                  </td>
                </tr>
              )}

              {usuarios.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.nombre}</td>
                  <td>{u.correo}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-primary me-2"
                      onClick={() => setUsuarioEditar(u)}
                    >
                      <i className="bi bi-pencil"></i>
                    </button>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => eliminarUsuario(u.id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal edición */}
      {usuarioEditar && (
        <EditAdminUserForm
          usuario={usuarioEditar}
          onClose={() => setUsuarioEditar(null)}
          onSaved={cargarUsuarios}
        />
      )}
    </section>
  );
}

export default UserManagement;
