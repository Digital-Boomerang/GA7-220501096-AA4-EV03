import AdminStats from "./AdminStats";

export default function AdminDashboard() {
  return (
    <section className="container py-5">

      {/* HERO SUPERIOR */}
      <div className="position-relative mb-4">
        <img
          src="/assets/images/banner-inicio.jpeg"
          className="w-100 rounded"
          style={{ height: "200px", objectFit: "cover" }}
          alt="Panel Administrativo"
        />
        <div className="position-absolute top-50 start-50 translate-middle text-white text-center bg-dark bg-opacity-50 p-3 rounded">
          <h1 className="fw-bold fs-4">Panel Administrativo</h1>
          <p className="mb-0 small">
            Centro de control general del sistema
          </p>
        </div>
      </div>

      {/* BIENVENIDA */}
      <div className="mb-4">
        <h2 className="fw-bold">Bienvenido Administrador</h2>
        <p className="text-muted">
          Desde este panel podrás gestionar usuarios, citas, reportes y
          monitorear la actividad general del sistema.
        </p>
      </div>

      {/* ESTADÍSTICAS */}
      <AdminStats />

      {/* ACCESOS RÁPIDOS */}
      <div className="row mt-5">

        <div className="col-md-3 mb-3">
          <div className="card shadow-sm text-center h-100">
            <div className="card-body">
              <h5 className="fw-bold">Usuarios</h5>
              <p className="small text-muted">Administrar cuentas</p>
              <a href="/admin/usuarios" className="btn btn-primary btn-sm">
                Gestionar
              </a>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card shadow-sm text-center h-100">
            <div className="card-body">
              <h5 className="fw-bold">Citas</h5>
              <p className="small text-muted">Agenda de atención</p>
              <a href="/admin/citas" className="btn btn-primary btn-sm">
                Ver agenda
              </a>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card shadow-sm text-center h-100">
            <div className="card-body">
              <h5 className="fw-bold">Reportes</h5>
              <p className="small text-muted">Estadísticas del sistema</p>
              <a href="/admin/reportes" className="btn btn-primary btn-sm">
                Consultar
              </a>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card shadow-sm text-center h-100">
            <div className="card-body">
              <h5 className="fw-bold">Configuración</h5>
              <p className="small text-muted">Ajustes generales</p>
              <a href="/admin/configuracion" className="btn btn-primary btn-sm">
                Configurar
              </a>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}
