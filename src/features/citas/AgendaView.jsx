/**
 * Vista: Agenda de Citas
 * Página principal para que el usuario registre una cita
 * Este componente SOLO organiza la vista (no lógica pesada)
 */

import AppointmentForm from "./AppointmentForm";

function AgendaView() {
  return (
    <section className="container my-5">
      {/* Título principal */}
      <header className="mb-4 text-center">
        <h2>Agenda tu Cita</h2>
        <p>
          Programa tu revisión técnico-mecánica de forma rápida y segura.
        </p>
      </header>

      {/* Formulario de agendamiento */}
      <AppointmentForm />
    </section>
  );
}

export default AgendaView;
