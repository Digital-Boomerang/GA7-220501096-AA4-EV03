/**
 * AppointmentCard.jsx
 * Tarjeta administrativa para visualizar una cita
 */

function AppointmentCard({ appointment }) {
  const {
    nombre,
    apellido1,
    placa,
    fecha,
    hora,
    telefono,
    correo,
  } = appointment;

  return (
    <div className="card mb-3 shadow-sm border-0">
      <div className="card-body">

        {/* ENCABEZADO */}
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h5 className="card-title mb-0 fw-bold">
            <i className="bi bi-person-circle me-2 text-warning"></i>
            {nombre} {apellido1}
          </h5>

          <span className="badge bg-warning text-dark">
            {hora}
          </span>
        </div>

        {/* DETALLE */}
        <div className="row small">
          <div className="col-md-6 mb-1">
            <i className="bi bi-car-front-fill me-2 text-secondary"></i>
            <strong>Placa:</strong> {placa}
          </div>

          <div className="col-md-6 mb-1">
            <i className="bi bi-calendar-event me-2 text-secondary"></i>
            <strong>Fecha:</strong> {fecha}
          </div>

          <div className="col-md-6 mb-1">
            <i className="bi bi-telephone-fill me-2 text-secondary"></i>
            <strong>Teléfono:</strong> {telefono}
          </div>

          <div className="col-md-6 mb-1">
            <i className="bi bi-envelope-fill me-2 text-secondary"></i>
            <strong>Correo:</strong> {correo || "No registrado"}
          </div>
        </div>

      </div>
    </div>
  );
}

export default AppointmentCard;
