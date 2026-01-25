import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../../services/auth.service.js";
import AlertMessage from "../../components/feedback/AlertMessage.jsx";

function LoginForm() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [alert, setAlert] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setAlert({ type: "danger", message: "Por favor complete todos los campos." });
      return;
    }

    try {
      const usuario = await login({ correo: email, contrasena: password });
      localStorage.setItem("admin", JSON.stringify(usuario));
      navigate("/admin");
    } catch (err) {
      console.error("Error de login:", err);
      setAlert({ type: "danger", message: err.message || "Credenciales incorrectas" });
    }
  };

  return (
    <div className="login-form mx-auto" style={{ maxWidth: "400px" }}>
      {alert && <AlertMessage type={alert.type} message={alert.message} />}

      <form onSubmit={handleSubmit} noValidate>
        
        {/* Email */}
        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Correo electrónico
          </label>
          <input
            type="email"
            className="form-control"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="usuario@ejemplo.com"
            required
          />
        </div>

        {/* Password */}
        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            Contraseña
          </label>
          <input
            type="password"
            className="form-control"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Tu contraseña"
            required
          />
        </div>

        {/* Links auxiliares */}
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
        <button type="submit" className="btn btn-warning w-100 fw-bold">
          Ingresar
        </button>
      </form>
    </div>
  );
}

export default LoginForm;
