/**
 * Sección principal de información de servicios
 */

function ServiciosInfo() {
  return (
    <section className="py-5 bg-light">
      <div className="container">

        <h2 className="text-center mb-4">
          <span className="border-bottom border-3 border-warning pb-2 d-inline-block">
            Nuestros Servicios
          </span>
        </h2>

        <p className="fs-5 mb-5 fst-italic">
          En CDA Certimotos Prado S.A.S., nos especializamos en la{" "}
          <strong>revisión técnico-mecánica</strong> y de{" "}
          <strong>emisiones contaminantes</strong> exclusivamente para{" "}
          <strong>motocicletas 4 tiempos</strong>.
        </p>

        <div className="row g-4">

          <div className="col-md-6">
            <div className="bg-white p-4 rounded shadow-sm h-100">
              <h4 className="mb-3">
                <i className="bi bi-gear-fill text-warning me-2"></i>
                ¿Cuándo debes hacer la revisión de tu moto?
              </h4>
              <ul className="list-unstyled fs-6">
                <li>
                  <i className="bi bi-check-circle-fill text-warning me-2"></i>
                  Primera revisión: A los <strong>2 años</strong> desde la fecha de matrícula.
                </li>
                <li>
                  <i className="bi bi-check-circle-fill text-warning me-2"></i>
                  Siguientes revisiones: <strong>anualmente</strong>.
                </li>
              </ul>
            </div>
          </div>

          <div className="col-md-6">
            <div className="bg-white p-4 rounded shadow-sm h-100">
              <h4 className="mb-3">
                <i className="bi bi-star-fill text-warning me-2"></i>
                ¿Por qué elegirnos?
              </h4>
              <ul className="list-unstyled fs-6">
                <li><i className="bi bi-check-circle-fill text-warning me-2"></i> Atención rápida y sin complicaciones</li>
                <li><i className="bi bi-check-circle-fill text-warning me-2"></i> Equipo técnico certificado</li>
                <li><i className="bi bi-check-circle-fill text-warning me-2"></i> Equipos de última tecnología</li>
                <li><i className="bi bi-check-circle-fill text-warning me-2"></i> Ubicación central</li>
                <li><i className="bi bi-check-circle-fill text-warning me-2"></i> Compromiso ambiental</li>
                <li><i className="bi bi-check-circle-fill text-warning me-2"></i> Cumplimiento normativo colombiano</li>
              </ul>
            </div>
          </div>

        </div>

        <div className="text-center mt-4">
          <p className="fs-5 text-success fw-semibold">
            Tu seguridad y la de todos en la vía es nuestra prioridad.
          </p>

          <a href="/agenda" className="btn btn-warning shadow-sm">
            <i className="bi bi-calendar-check me-2"></i>
            Agendar tu Revisión
          </a>
        </div>

      </div>
    </section>
  );
}

export default ServiciosInfo;
