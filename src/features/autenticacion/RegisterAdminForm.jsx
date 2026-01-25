/**
 * RegisterAdminForm.jsx
 * Modal para registrar nuevos administradores.
 */

import { useState } from "react";
import { registerAdmin } from "../../services/auth.service.js";
import AlertMessage from "../../components/feedback/AlertMessage.jsx";

function RegisterAdminForm() {
  const [formData, setFormData] = useState({
    nombre: "",
    apellido1: "",
    apellido2: "",
    documento: "",
    correo: "",
    telefono: "",
    contrasena: "",
  });

  const [alert, setAlert] = useState({ message: "", type: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await registerAdmin(formData);

      setAlert({
        message: "Administrador registrado correctamente",
        type: "success",
      });

      setFormData({
        nombre: "",
        apellido1: "",
        apellido2: "",
        documento: "",
        correo: "",
        telefono: "",
        contrasena: "",
      });
    } catch (err) {
      setAlert({
        message: err.message || "Error registrando administrador",
        type: "danger",
      });
    }
  };

  return (
    <div
      className="modal fade"
      id="modalRegistro"
      tabIndex="-1"
      aria-labelledby="registroLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content">

          {/* HEADER */}
          <div className="modal-header bg-warning">
            <h5 className="modal-title fw-bold" id="registroLabel">
              Registrar Administrador
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Cerrar"
            ></button>
          </div>

          {/* BODY */}
          <div className="modal-body">

            {alert.message && (
              <AlertMessage type={alert.type} message={alert.message} />
            )}

            <form onSubmit={handleSubmit} noValidate>

              <div className="mb-3">
                <label className="form-label">Nombre</label>
                <input
                  id="nombre"
                  className="form-control"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Primer apellido</label>
                <input
                  id="apellido1"
                  className="form-control"
                  value={formData.apellido1}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Segundo apellido</label>
                <input
                  id="apellido2"
                  className="form-control"
                  value={formData.apellido2}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Documento</label>
                <input
                  id="documento"
                  className="form-control"
                  value={formData.documento}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Correo</label>
                <input
                  id="correo"
                  type="email"
                  className="form-control"
                  value={formData.correo}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Teléfono</label>
                <input
                  id="telefono"
                  className="form-control"
                  value={formData.telefono}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Contraseña</label>
                <input
                  id="contrasena"
                  type="password"
                  className="form-control"
                  value={formData.contrasena}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* FOOTER */}
              <div className="modal-footer px-0">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Cancelar
                </button>
                <button type="submit" className="btn btn-warning fw-bold">
                  Registrar
                </button>
              </div>

            </form>
          </div>

        </div>
      </div>
    </div>
  );
}

export default RegisterAdminForm;
