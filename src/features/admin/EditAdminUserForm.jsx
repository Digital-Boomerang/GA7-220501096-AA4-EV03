/**
 * EditAdminUserForm.jsx
 * ---------------------------------------------------
 * Formulario modal para edición de usuarios administrativos.
 * Recibe el usuario seleccionado desde UserManagement.
 * ---------------------------------------------------
 */

import { useState } from "react";

function EditAdminUserForm({ usuario, onClose }) {
  // Estados locales del formulario
  const [nombre, setNombre] = useState(usuario.nombre);
  const [correo, setCorreo] = useState(usuario.correo);

  /**
   * Simula el guardado de cambios.
   * Luego se reemplazará por llamada PUT a la API.
   */
  function guardarCambios(e) {
    e.preventDefault();
    alert(`Usuario actualizado:\n${nombre} - ${correo}`);
    onClose();
  }

  return (
    <div className="modal d-block bg-dark bg-opacity-50">
      <div className="modal-dialog">
        <div className="modal-content">

          {/* ===== Encabezado ===== */}
          <div className="modal-header">
            <h5 className="modal-title">Editar Usuario Administrador</h5>
            <button className="btn-close" onClick={onClose}></button>
          </div>

          {/* ===== Cuerpo ===== */}
          <form onSubmit={guardarCambios}>
            <div className="modal-body">

              <div className="mb-3">
                <label className="form-label">Nombre</label>
                <input
                  className="form-control"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Correo</label>
                <input
                  type="email"
                  className="form-control"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  required
                />
              </div>

            </div>

            {/* ===== Pie ===== */}
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Cancelar
              </button>
              <button type="submit" className="btn btn-warning">
                Guardar Cambios
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}

export default EditAdminUserForm;
