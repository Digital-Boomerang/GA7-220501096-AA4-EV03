/**
 * Componente: AppointmentList
 * Muestra el listado de citas registradas
 */

import { useEffect, useState } from "react";
import { getAppointments } from "../../services/appointmentService";
import AppointmentCard from "./AppointmentCard";

function AppointmentList() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    // Obtiene las citas del servicio
    const data = getAppointments();
    setAppointments(data);
  }, []);

  if (appointments.length === 0) {
    return <p>No hay citas registradas.</p>;
  }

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
