/**
 * Sidebar.jsx
 * Menú lateral del panel administrativo
 * Proporciona navegación interna del módulo admin
 */

import { NavLink } from "react-router-dom";
import logo from "../../assets/images/logo-cda.png";

function Sidebar() {
  return (
    <aside className="bg-negro text-white vh-100 p-3 shadow" style={{ width: "260px" }}>
      
      {/* Logo */}
      <div className="text-center mb-4">
        <img src={logo} alt="Logo CDA" height="50" />
        <h6 className="text-warning mt-2 fw-bold">Panel Administrativo</h6>
      </div>

      {/* Menú */}
      <nav className="nav flex-column gap-2">

        <NavLink to="/admin" end className="nav-link text-white">
          <i className="bi bi-speedometer2 me-2"></i>
          Dashboard
        </NavLink>

        <NavLink to="/admin/usuarios" className="nav-link text-white">
          <i className="bi bi-people-fill me-2"></i>
          Usuarios
        </NavLink>

        <NavLink to="/admin/citas" className="nav-link text-white">
          <i className="bi bi-calendar-check me-2"></i>
          Citas
        </NavLink>

        <NavLink to="/admin/reportes" className="nav-link text-white">
          <i className="bi bi-bar-chart-line me-2"></i>
          Reportes
        </NavLink>

        <NavLink to="/" className="nav-link text-warning mt-3">
          <i className="bi bi-box-arrow-left me-2"></i>
          Volver al sitio
        </NavLink>

      </nav>
    </aside>
  );
}

export default Sidebar;
