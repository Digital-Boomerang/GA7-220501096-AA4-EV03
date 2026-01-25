/**
 * UserManagement.jsx
 * ---------------------------------------------------
 * Módulo de administración de usuarios del sistema.
 * Muestra tabla de usuarios y permite edición.
 * Mantiene la estructura visual del HTML original.
 * ---------------------------------------------------
 */

import { useEffect, useState } from "react";
import NavbarAdmin from "../../components/navigation/NavbarAdmin";
import EditAdminUserForm from "./EditAdminUserForm";
import bannerImg from "../../assets/images/banner-inicio.jpeg"; // ruta relativa desde src

const API_BASE = "http://localhost:8080/api/usuarios";

export default function UserManagement() {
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
    } catch (err) {
      console.error("Error cargando usuarios:", err);
      setUsuarios([]);
    }
    setLoading(false);
  }

  async function eliminarUsuario(id) {
    if (!window.confirm("¿Eliminar usuario administrador?")) return;

    try {
      await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
      cargarUsuarios();
    } catch (err) {
      console.error("Error eliminando usuario:", err);
    }
  }

  return (
    <div className="d-flex flex-column min-vh-100">

      {/* NAVBAR */}
      <NavbarAdmin titulo="Gestión de Usuarios" />

      {/* HERO */}
      <section className="position-relative" style={{ marginTop: "80px" }}>
        <img
          src={bannerImg}
          alt="Imagen CDA"
          className="w-100"
          style={{ height: "180px", objectFit: "cover" }}
        />
        <div className="position-absolute top-50 start-50 translate-middle text-white text-center bg-dark bg-opacity-50 p-3 rounded">
          <h1 className="fw-bold fs-4">Gestión de Usuarios</h1>
          <p className="mb-0 small">Administra usuarios y permisos</p>
        </div>
      </section>

      {/* TABLA DE USUARIOS */}
      <section className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="fw-bold">Listado de Usuarios</h2>
        </div>

        {loading ? (
          <p>Cargando usuarios...</p>
        ) : (
          <div className="table-responsive shadow-sm">
            <table className="table table-bordered table-hover align-middle text-center">
              <thead className="table-dark text-warning">
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Correo</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center text-muted">
                      No hay usuarios administrativos
                    </td>
                  </tr>
                ) : (
                  usuarios.map((u) => (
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
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* MODAL EDICIÓN */}
      {usuarioEditar && (
        <EditAdminUserForm
          usuario={usuarioEditar}
          onClose={() => setUsuarioEditar(null)}
          onSaved={cargarUsuarios}
        />
      )}

      {/* FOOTER */}
      <footer className="bg-negro text-white pt-5 mt-auto">
        <div className="container">
          <div className="text-center mt-4 border-top pt-4 small">
            &copy; {new Date().getFullYear()} <strong>CDA Certimotos Prado S.A.S.</strong> Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}
