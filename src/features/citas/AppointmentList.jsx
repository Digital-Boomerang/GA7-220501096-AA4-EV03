/**
 * Componente: AppointmentList
 * Muestra el listado de citas registradas
 */

import AppointmentCard from "./AppointmentCard";
import useAppointments from "../../hooks/useAppointments";

function AppointmentList() {
  const { appointments, loading, error } = useAppointments();

  if (loading) return <p>Cargando citas...</p>;
  if (error) return <p>{error}</p>;
  if (appointments.length === 0) return <p>No hay citas registradas.</p>;

  return (
    <div className="mt-4">
      <h3>Citas registradas</h3>

      {appointments.map((appointment) => (
        <AppointmentCard
          key={appointment.id}
          appointment={appointment}
        />
      ))}
    </div>
  );
}

export default AppointmentList;
