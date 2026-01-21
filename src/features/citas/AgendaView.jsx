import AgendaBanner from "./AgendaBanner";
import AppointmentForm from "./AppointmentForm";

function AgendaView() {
  return (
    <>
      <AgendaBanner />

      <main className="py-5">
        <section className="container">
          <h2 className="text-center mb-4">
            <span className="border-bottom border-3 border-warning pb-2 d-inline-block">
              Agenda tu Revisión Técnico-Mecánica
            </span>
          </h2>

          <p className="fs-5 text-justify mb-5">
            Por favor, completa el siguiente formulario con la fecha y hora que prefieres.
            Uno de nuestros agentes se comunicará contigo para confirmar la disponibilidad.
          </p>

          <AppointmentForm />
        </section>
      </main>
    </>
  );
}

export default AgendaView;
