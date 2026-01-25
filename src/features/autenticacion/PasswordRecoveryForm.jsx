/**
 * PasswordRecoveryForm.jsx
 * Modal para recuperación de contraseña.
 * Permite enviar correo para recibir enlace de restablecimiento.
 */

import { useState, useRef, useEffect } from "react";
import { recuperarPassword } from "../../services/auth.service.js"; // Named export
import AlertMessage from "../../components/feedback/AlertMessage.jsx";

function PasswordRecoveryForm() {
  const [correo, setCorreo] = useState("");
  const [alert, setAlert] = useState(null);
  const modalRef = useRef(null);
  const bootstrapModalRef = useRef(null);

  // Inicializar el modal con Bootstrap 5 de forma segura
  useEffect(() => {
    if (modalRef.current && window.bootstrap?.Modal) {
      bootstrapModalRef.current = new window.bootstrap.Modal(modalRef.current);
    }
  }, []);

  // Limpiar alertas al cerrar el modal
  useEffect(() => {
    const handleHidden = () => setAlert(null);
    const modalEl = modalRef.current;
    if (modalEl) {
      modalEl.addEventListener("hidden.bs.modal", handleHidden);
      return () => modalEl.removeEventListener("hidden.bs.modal", handleHidden);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!correo) {
      setAlert({ type: "danger", message: "Ingrese un correo válido." });
      return;
    }

    try {
      await recuperarPassword(correo);

      setAlert({ type: "success", message: "Se ha enviado un enlace a tu correo." });
      setCorreo("");

      // Cerrar el modal si está inicializado
      bootstrapModalRef.current?.hide();
    } catch (err) {
      console.error("Error al enviar enlace de recuperación:", err);
      setAlert({
        type: "danger",
        message: "El correo no está registrado o hubo un error."
      });
    }
  };

  return (
    <div
      className="modal fade"
      id="modalRecuperar"
      tabIndex="-1"
      aria-hidden="true"
      ref={modalRef}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header bg-warning">
            <h5 className="modal-title">Recuperar Contraseña</h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Cerrar"
            />
          </div>
          <div className="modal-body">
            {alert && <AlertMessage type={alert.type} message={alert.message} />}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="recuperar_correo" className="form-label">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  id="recuperar_correo"
                  className="form-control"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  required
                  autoFocus
                />
              </div>
              <button
                type="submit"
                className="btn btn-warning w-100 fw-bold"
              >
                Enviar enlace
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PasswordRecoveryForm;
