import { Outlet } from "react-router-dom";
import NavbarAdmin from "../components/navigation/NavbarAdmin.jsx";
import FooterAdmin from "../components/navigation/FooterAdmin.jsx";

function AdminLayout() {
  return (
    <div className="d-flex flex-column min-vh-100">

      <NavbarAdmin />

      <main className="flex-grow-1" style={{ paddingTop: "80px" }}>
        <Outlet />
      </main>

      <FooterAdmin />

    </div>
  );
}

export default AdminLayout;
