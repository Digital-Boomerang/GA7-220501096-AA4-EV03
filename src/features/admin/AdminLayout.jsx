/**
 * Layout administrativo
 * Estructura base del panel admin
 */

import { Outlet } from "react-router-dom";
import Sidebar from "../components/navigation/Sidebar";

function AdminLayout() {
  return (
    <div className="d-flex">
      <Sidebar />

      <main className="container my-4">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
