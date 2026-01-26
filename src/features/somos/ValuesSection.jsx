/**
 * ValuesSection.jsx
 * Sección "Quiénes Somos"
 */

import equipoCda from "../../assets/images/equipo-cda.png";

function ValuesSection() {
  return (
    <main className="bg-light py-5">
      <div className="container">
        <h2 className="text-center mb-4">
          <span className="border-bottom border-3 border-warning pb-2 d-inline-block">
            ¿Quiénes Somos?
          </span>
        </h2>

        <div className="row align-items-center g-5">
          {/* Imagen institucional */}
          <div className="col-md-6 text-center">
            <img
              src={equipoCda}
              alt="Equipo CDA Certimotos Prado"
              className="img-fluid rounded shadow"
            />
          </div>

          {/* Texto institucional */}
          <div className="col-md-6">
            <div className="bg-white p-4 rounded shadow-sm">
              <p>
                En <strong>CDA Certimotos Prado S.A.S.</strong> garantizamos que tu
                motocicleta esté lista para rodar con total confianza,
                cumplimiento normativo y atención profesional.
              </p>

              <ul className="list-unstyled fs-6 ms-2">
                <li>
                  <i className="bi bi-check-circle-fill text-warning me-2"></i>
                  Diagnóstico imparcial
                </li>
                <li>
                  <i className="bi bi-check-circle-fill text-warning me-2"></i>
                  Transparencia
                </li>
                <li>
                  <i className="bi bi-check-circle-fill text-warning me-2"></i>
                  Respeto por tu tiempo
                </li>
                <li>
                  <i className="bi bi-check-circle-fill text-warning me-2"></i>
                  Cumplimiento normativo
                </li>
              </ul>

              <a href="/agenda" className="btn btn-warning shadow-sm px-4">
                <i className="bi bi-calendar-check me-2"></i>
                Agendar cita
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ValuesSection;
