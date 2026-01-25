export default function AdminStats() {
  // Luego estos datos se conectan a hooks reales
  const stats = [
    { title: "Usuarios registrados", value: 124 },
    { title: "Citas agendadas hoy", value: 18 },
    { title: "Certificados emitidos", value: 56 },
    { title: "Reportes generados", value: 12 },
  ];

  return (
    <div className="row">

      {stats.map((stat, index) => (
        <div key={index} className="col-md-3 mb-3">
          <div className="card shadow-sm text-center h-100 border-0">
            <div className="card-body">
              <h3 className="fw-bold text-primary">{stat.value}</h3>
              <p className="mb-0 small text-muted">{stat.title}</p>
            </div>
          </div>
        </div>
      ))}

    </div>
  );
}
