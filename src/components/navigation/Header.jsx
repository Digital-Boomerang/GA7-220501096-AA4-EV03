import { NavLink, useNavigate } from "react-router-dom";
import logo from "../../assets/images/logo-cda.png";

function Header() {
  const navigate = useNavigate();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-negro fixed-top px-3">
      <div className="container-fluid">

        {/* LOGO */}
        <NavLink className="navbar-brand" to="/">
          <img src={logo} alt="Logo CDA Certimotos Prado" height="50" />
        </NavLink>

        {/* TOGGLER */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
          aria-controls="menu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* MENU */}
        <div className="collapse navbar-collapse justify-content-end" id="menu">
          <ul className="navbar-nav align-items-lg-center gap-3">

            <li className="nav-item">
              <NavLink className="nav-link" to="/">Inicio</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/quienes-somos">Quiénes Somos</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/servicios">Servicios</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/agenda">Agenda tu Cita</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/contacto">Contáctanos</NavLink>
            </li>

            {/* LOGIN */}
            <li className="nav-item">
              {/* Usamos button + navigate para evitar problemas con collapse */}
              <button
                className="btn btn-warning fw-bold px-3"
                onClick={() => navigate("/login")}
              >
                <i className="bi bi-person-circle me-1"></i>
                Ingresar
              </button>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;
