// NavbarAdmin.jsx

import { Link } from "react-router-dom";
import logo from "../../assets/images/logo-cda.png";

function NavbarAdmin({ titulo }) {
  // Obtener usuario logeado desde localStorage
  const admin = localStorage.getItem("admin");
  const usuario = admin ? JSON.parse(admin) : null;

  // Función para cerrar sesión
  const handleLogout = () => {
    localStorage.removeItem("admin");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-negro fixed-top px-3 shadow">
      <div className="container-fluid position-relative">

        {/* Logo */}
        <Link className="navbar-brand d-flex align-items-center" to="/admin">
          <img src={logo} alt="Logo CDA" height="45" className="me-2" />
        </Link>

        {/* Título centrado */}
        <h5 className="text-warning fw-bold m-0 text-center d-none d-lg-block position-absolute top-50 start-50 translate-middle">
          {titulo}
        </h5>

        {/* Botón responsive */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menuAdmin"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menú derecha */}
        <div className="collapse navbar-collapse justify-content-end" id="menuAdmin">
          <ul className="navbar-nav gap-3">
            <li className="nav-item">
              <Link className="nav-link" to="/admin/citas">
                <i className="bi bi-calendar-check me-1"></i>Citas
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/admin/usuarios">
                <i className="bi bi-people-fill me-1"></i>Usuarios
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/admin/reportes">
                <i className="bi bi-bar-chart-line me-1"></i>Reportes
              </Link>
            </li>

            {usuario && (
              <li className="nav-item d-flex align-items-center">
                <span className="text-light small me-2">
                  Hola, {usuario.nombre}
                </span>
              </li>
            )}

            <li className="nav-item">
              <Link
                className="btn btn-sm btn-outline-warning"
                to="/login"
                onClick={handleLogout}
              >
                <i className="bi bi-box-arrow-right me-1"></i>Salir
              </Link>
            </li>
          </ul>
        </div>

      </div>
    </nav>
  );
}

export default NavbarAdmin;
