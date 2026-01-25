import { useEffect, useState } from "react";
import NavbarAdmin from "../../components/navigation/NavbarAdmin";
import AdminStats from "./AdminStats";
import panelImg from "../../assets/images/panel_administrativo.png";

export default function AdminDashboard() {
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    // Obtener el usuario logeado desde localStorage
    const admin = localStorage.getItem("admin");
    if (admin) {
      setUsuario(JSON.parse(admin));
    }
  }, []);

  return (
    <div className="d-flex flex-column min-vh-80">
      
      {/* NAVBAR */}
      <NavbarAdmin titulo="Panel Administrativo" />

      {/* HERO SUPERIOR */}
      <section className="position-relative" style={{ marginTop: "80px" }}>
        <img
          src={panelImg}
          alt="Panel CDA"
          className="w-100"
          style={{ height: "200px", objectFit: "cover" }}
        />
        <div className="position-absolute top-50 start-50 translate-middle text-white text-center bg-dark bg-opacity-50 p-4 rounded shadow">
          <h1 className="fw-bold fs-3">Bienvenido Administrador</h1>
          <p className="mb-0 small">Gestiona tu CDA de manera rápida y sencilla</p>
        </div>
      </section>

      {/* BIENVENIDA */}
      <div className="container py-4">
        <h2 className="fw-bold">Bienvenido {usuario?.nombre || "Administrador"}</h2>
        <p className="text-muted">
          Desde este panel podrás gestionar usuarios, citas, reportes y monitorear la actividad general del sistema.
        </p>
      </div>

      {/* ESTADÍSTICAS */}
      <AdminStats />

      {/* ACCESOS RÁPIDOS */}
      <section className="container py-5 bg-light rounded shadow-sm">
        <h2 className="mb-4 text-center border-bottom border-3 border-warning d-inline-block pb-2">Accesos Rápidos</h2>
        <div className="row g-4 mt-3">

          <div className="col-md-4">
            <div className="card h-100 shadow text-center">
              <div className="card-body">
                <i className="bi bi-people-fill display-4 text-success"></i>
                <h5 className="card-title mt-3">Gestión de Usuarios</h5>
                <p className="card-text">Administra los usuarios del sistema y sus permisos.</p>
                <a href="/admin/usuarios" className="btn btn-warning w-100">Ir a Usuarios</a>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow text-center">
              <div className="card-body">
                <i className="bi bi-calendar-check display-4 text-primary"></i>
                <h5 className="card-title mt-3">Gestión de Citas</h5>
                <p className="card-text">Visualiza, edita o elimina las citas programadas.</p>
                <a href="/admin/citas" className="btn btn-warning w-100">Ir a Citas</a>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow text-center">
              <div className="card-body">
                <i className="bi bi-bar-chart-line display-4 text-morado"></i>
                <h5 className="card-title mt-3">Reportes</h5>
                <p className="card-text">Consulta estadísticas y genera reportes detallados.</p>
                <a href="/admin/reportes" className="btn btn-warning w-100">Ir a Reportes</a>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ACTIVIDAD RECIENTE */}
      <section className="container py-5">
        <h2 className="mb-4 border-bottom border-3 border-warning d-inline-block pb-2">Actividad Reciente</h2>
        <ul className="list-group shadow-sm">
          {usuario ? (
            <>
              <li className="list-group-item">
                <i className="bi bi-check-circle-fill text-success me-2"></i>
                Cita creada por {usuario.nombre}
              </li>
              <li className="list-group-item">
                <i className="bi bi-pencil-fill text-primary me-2"></i>
                Usuario {usuario.nombre} editó permisos
              </li>
            </>
          ) : (
            <li className="list-group-item">No hay actividad reciente</li>
          )}
        </ul>
      </section>

      {/* FOOTER */}
      <footer className="bg-negro text-white pt-5 mt-auto">
        <div className="container">
          <div className="text-center mt-4 border-top pt-4 small">
            &copy; {new Date().getFullYear()} <strong>CDA Certimotos Prado S.A.S.</strong> Todos los derechos reservados.
          </div>
        </div>
      </footer>

    </div>
  );
}
