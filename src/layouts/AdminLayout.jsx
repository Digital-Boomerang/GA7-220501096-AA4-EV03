import { Outlet } from "react-router-dom";
import NavbarAdmin from "../components/navigation/NavbarAdmin.jsx";
import FooterAdmin from "../components/navigation/FooterAdmin.jsx";

function AdminLayout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      
      {/* Navbar con título */}
      <NavbarAdmin titulo="Panel Administrativo" />

      {/* Contenido de la ruta hija */}
      <main className="flex-grow-1" style={{ paddingTop: "80px" }}>
        <Outlet />
      </main>

      {/* Footer */}
      <FooterAdmin />
    </div>
  );
}

export default AdminLayout;
