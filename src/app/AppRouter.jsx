/**
 * Enrutador principal de la aplicación
 * Define las rutas públicas y administrativas del sistema
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout.jsx";
import AdminLayout from "../layouts/AdminLayout.jsx";

import AgendaView from "../features/citas/AgendaView.jsx";
import AdminDashboard from "../features/admin/AdminDashboard.jsx";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ================= RUTAS PÚBLICAS ================= */}
        <Route element={<PublicLayout />}>
          {/* Ruta índice del sitio */}
          <Route index element={<AgendaView />} />
        </Route>

        {/* ================= RUTAS ADMINISTRATIVAS ================= */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
