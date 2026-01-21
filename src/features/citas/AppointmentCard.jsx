/**
 * Componente: AppointmentCard
 * Tarjeta individual de una cita
 */

function AppointmentCard({ appointment }) {
  const { nombre, placa, fecha, hora } = appointment;

  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5 className="card-title">{nombre}</h5>
        <p className="card-text">
          <strong>Placa:</strong> {placa}<br />
          <strong>Fecha:</strong> {fecha}<br />
          <strong>Hora:</strong> {hora}
        </p>
      </div>
    </div>
  );
}

export default AppointmentCard;
