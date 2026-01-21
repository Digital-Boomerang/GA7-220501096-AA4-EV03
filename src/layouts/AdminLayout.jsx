/**
 * Layout administrativo
 * Estructura base del panel interno
 */

import { Outlet } from "react-router-dom";
import Sidebar from "../components/navigation/Sidebar";

function AdminLayout() {
  return (
    <div className="d-flex">
      {/* Barra lateral */}
      <Sidebar />

      {/* Contenido principal */}
      <main className="flex-grow-1 p-4">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
