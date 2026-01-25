import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../../services/auth.service.js";
import AlertMessage from "../../components/feedback/AlertMessage.jsx";

function LoginForm() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [alert, setAlert] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Validación solo del email
  const validarEmail = (correo) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);

    if (!email || !password) {
      setAlert({ type: "danger", message: "Complete todos los campos." });
      return;
    }

    if (!validarEmail(email)) {
      setAlert({ type: "danger", message: "Correo inválido. Ej: usuario@ejemplo.com" });
      return;
    }

    try {
      setLoading(true);
      const usuario = await login({ correo: email, contrasena: password });
      localStorage.setItem("admin", JSON.stringify(usuario));
      navigate("/admin");
    } catch (err) {
      setAlert({ type: "danger", message: err.message || "Credenciales incorrectas." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-form mx-auto" style={{ maxWidth: "400px" }}>
      {alert && <AlertMessage type={alert.type} message={alert.message} />}

      <form onSubmit={handleSubmit} noValidate>
        {/* Email */}
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Correo electrónico</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="usuario@ejemplo.com"
            className={`form-control ${email && !validarEmail(email) ? "is-invalid" : ""}`}
            required
          />
          {email && !validarEmail(email) && (
            <div className="invalid-feedback">Formato de correo inválido. Ej: usuario@ejemplo.com</div>
          )}
        </div>

        {/* Password */}
        <div className="mb-3 position-relative">
          <label htmlFor="password" className="form-label">Contraseña</label>
          <div className="position-relative">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Tu contraseña"
              className="form-control pe-5"
              required
              style={{ height: "42px" }}
            />
            {/* Ojo centrado verticalmente */}
            <span
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                top: "0",
                bottom: "0",
                right: "12px",
                margin: "auto 0",
                cursor: "pointer",
                fontSize: "1.2rem",
                color: "#6c757d",
              }}
            >
              {showPassword ? <i className="bi bi-eye-slash"></i> : <i className="bi bi-eye"></i>}
            </span>
          </div>
        </div>

        {/* Links */}
        <div className="d-flex justify-content-between mb-3">
          <a
            href="#"
            className="small text-decoration-none"
            data-bs-toggle="modal"
            data-bs-target="#modalRecuperar"
            onClick={(e) => e.preventDefault()}
          >
            ¿Olvidaste tu contraseña?
          </a>

          <a
            href="#"
            className="small text-decoration-none"
            data-bs-toggle="modal"
            data-bs-target="#modalRegistro"
            onClick={(e) => e.preventDefault()}
          >
            Registrarse
          </a>
        </div>

        {/* Botón */}
        <button type="submit" className="btn btn-warning w-100 fw-bold" disabled={loading}>
          {loading ? "Ingresando..." : "Ingresar"}
        </button>
      </form>
    </div>
  );
}

export default LoginForm;
