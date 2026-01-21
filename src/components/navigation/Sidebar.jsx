/**
 * Sidebar del panel administrativo
 */

import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="bg-dark text-white p-3" style={{ width: "250px" }}>
      <h5 className="mb-4">Panel Admin</h5>

      <nav className="nav flex-column">
        <Link className="nav-link text-white" to="/admin">
          Dashboard
        </Link>
        <Link className="nav-link text-white" to="/admin/citas">
          Citas
        </Link>
      </nav>
    </aside>
  );
}

export default Sidebar;
