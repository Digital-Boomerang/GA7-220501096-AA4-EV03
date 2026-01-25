/**
 * AppRouter.jsx
 * Define todas las rutas públicas y administrativas
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout.jsx";
import AdminLayout from "../layouts/AdminLayout.jsx";

/* ===== VISTAS PÚBLICAS ===== */
import HomeView from "../features/inicio/HomeView.jsx";
import AboutView from "../features/somos/AboutView.jsx";
import ServicesView from "../features/servicios/ServicesView.jsx";
import ContactView from "../features/contactos/ContactView.jsx";
import AgendaView from "../features/citas/AgendaView.jsx";
import LoginView from "../features/autenticacion/LoginView.jsx";

/* ===== VISTAS ADMIN ===== */
import AdminDashboard from "../features/admin/AdminDashboard.jsx";
import UserManagement from "../features/admin/UserManagement.jsx";
import AdminStats from "../features/admin/AdminStats.jsx";
import ReportsView from "../features/reportes/ReportsView";


function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ===== Sitio público ===== */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomeView />} />
          <Route path="/quienes-somos" element={<AboutView />} />
          <Route path="/servicios" element={<ServicesView />} />
          <Route path="/contacto" element={<ContactView />} />
          <Route path="/agenda" element={<AgendaView />} />
        </Route>

        {/* ===== Login ===== */}
        <Route path="/login" element={<LoginView />} />

        {/* ===== Panel administrativo ===== */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="usuarios" element={<UserManagement />} />
          <Route path="estadisticas" element={<AdminStats />} />
          <Route path="reportes" element={<ReportsView />} />
        </Route>

        {/* ===== Fallback ===== */}
        <Route path="*" element={<HomeView />} />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
