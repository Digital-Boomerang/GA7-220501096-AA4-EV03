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
  const [passwordScore, setPasswordScore] = useState(0);
  const [showPassword, setShowPassword] = useState(false);

  // Validaciones
  const validarSoloLetras = (value) => /^[A-Za-z\s]*$/.test(value);
  const validarSoloNumeros = (value) => /^[0-9]*$/.test(value);
  const validarEmail = (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value); // Validación profesional de correo
  const validarPassword = (value) => value.length >= 8; // mínimo 8 caracteres

  const handleChange = (e) => {
    const { id, value } = e.target;

    // Validaciones instantáneas
    if ((id === "nombre" || id === "apellido1" || id === "apellido2") && !validarSoloLetras(value)) return;
    if ((id === "documento" || id === "telefono") && !validarSoloNumeros(value)) return;

    setFormData({ ...formData, [id]: value });

    // Evaluar seguridad de la contraseña en tiempo real
    if (id === "contrasena") evaluarSeguridad(value);
  };

  const evaluarSeguridad = (pass) => {
    let score = 0;
    if (pass.length >= 8) score += 20;
    if (/[A-Z]/.test(pass)) score += 20;
    if (/[a-z]/.test(pass)) score += 20;
    if (/[0-9]/.test(pass)) score += 20;
    if (/[^A-Za-z0-9]/.test(pass)) score += 20;
    setPasswordScore(score);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert({ message: "", type: "" });

    // Validaciones finales
    if (!formData.nombre || !formData.apellido1 || !formData.documento || !formData.correo || !formData.telefono || !formData.contrasena) {
      setAlert({ type: "danger", message: "Complete todos los campos obligatorios." });
      return;
    }
    if (!validarEmail(formData.correo)) {
      setAlert({ type: "danger", message: "Correo inválido. Ej: usuario@ejemplo.com" });
      return;
    }
    if (!validarPassword(formData.contrasena)) {
      setAlert({ type: "danger", message: "Contraseña demasiado corta (mínimo 8 caracteres)." });
      return;
    }

    try {
      await registerAdmin(formData);
      setAlert({ type: "success", message: "Administrador registrado correctamente." });
      setFormData({
        nombre: "",
        apellido1: "",
        apellido2: "",
        documento: "",
        correo: "",
        telefono: "",
        contrasena: "",
      });
      setPasswordScore(0);
      setShowPassword(false);
    } catch (err) {
      setAlert({ type: "danger", message: err.message || "Error registrando administrador." });
    }
  };

  const barraClass = passwordScore <= 40 ? "bg-danger" : passwordScore <= 80 ? "bg-warning" : "bg-success";

  return (
    <div className="modal fade" id="modalRegistro" tabIndex="-1" aria-labelledby="registroLabel" aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content">
          {/* HEADER */}
          <div className="modal-header bg-warning">
            <h5 className="modal-title fw-bold" id="registroLabel">Registrar Administrador</h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
          </div>

          {/* BODY */}
          <div className="modal-body">
            {alert.message && <AlertMessage type={alert.type} message={alert.message} />}

            <form onSubmit={handleSubmit} noValidate>
              <div className="row g-3">
                <div className="col-md-4">
                  <label className="form-label">Nombre</label>
                  <input
                    id="nombre"
                    className="form-control"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Primer apellido</label>
                  <input
                    id="apellido1"
                    className="form-control"
                    value={formData.apellido1}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Segundo apellido</label>
                  <input
                    id="apellido2"
                    className="form-control"
                    value={formData.apellido2}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="row g-3 mt-3">
                <div className="col-md-4">
                  <label className="form-label">Documento</label>
                  <input
                    id="documento"
                    className="form-control"
                    value={formData.documento}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Correo</label>
                  <input
                    id="correo"
                    type="email"
                    className={`form-control ${formData.correo && !validarEmail(formData.correo) ? "is-invalid" : ""}`}
                    value={formData.correo}
                    onChange={handleChange}
                    required
                  />
                  {formData.correo && !validarEmail(formData.correo) && (
                    <div className="invalid-feedback">Correo inválido. Ej: usuario@ejemplo.com</div>
                  )}
                </div>
                <div className="col-md-4">
                  <label className="form-label">Teléfono</label>
                  <input
                    id="telefono"
                    className="form-control"
                    value={formData.telefono}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* Contraseña */}
              <div className="mt-3">
                <label className="form-label">Contraseña</label>
                <div className="position-relative">
                  <input
                    id="contrasena"
                    type={showPassword ? "text" : "password"}
                    className="form-control pe-5"
                    value={formData.contrasena}
                    onChange={handleChange}
                    required
                    style={{ height: "42px" }}
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: "absolute",
                      right: "12px",
                      top: "0",
                      bottom: "0",
                      margin: "auto 0",
                      cursor: "pointer",
                      fontSize: "1.2rem",
                      color: "#6c757d",
                    }}
                  >
                    {showPassword ? <i className="bi bi-eye-slash"></i> : <i className="bi bi-eye"></i>}
                  </span>
                </div>

                <div className="progress mt-1" style={{ height: "6px" }}>
                  <div className={`progress-bar ${barraClass}`} style={{ width: `${passwordScore}%` }}></div>
                </div>
                <small className="text-muted">
                  Contraseña segura: mínimo 8 caracteres, incluir mayúsculas, minúsculas, números y símbolos.
                </small>
              </div>

              {/* FOOTER */}
              <div className="modal-footer px-0 mt-3">
                <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
                <button type="submit" className="btn btn-warning fw-bold">Registrar</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegisterAdminForm;
