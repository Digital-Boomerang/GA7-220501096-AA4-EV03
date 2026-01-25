/**
 * Sección de servicios adicionales
 */

function ServiciosAdicionales() {
  return (
    <section className="py-5 bg-white border-top">
      <div className="container">

        <h2 className="text-center mb-4">
          <span className="border-bottom border-3 border-warning pb-2 d-inline-block">
            Otros Servicios
          </span>
        </h2>

        <div className="row g-4">

          <div className="col-lg-6">
            <a
              href="https://wa.me/573176881718"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none text-dark"
            >
              <div className="bg-light p-4 rounded shadow-sm h-100">
                <div className="text-center">
                  <i className="bi bi-receipt text-warning display-4 mb-3"></i>
                  <h5>Compra tu SOAT en nuestra sede</h5>
                </div>
                <p className="fs-6 mt-3">
                  Gestiona tu SOAT fácilmente en nuestra sede con atención inmediata.
                </p>
              </div>
            </a>
          </div>

          <div className="col-lg-6">
            <a
              href="https://www.runt.gov.co/consultaCiudadana/#/consultaVehiculo"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none text-dark"
            >
              <div className="bg-light p-4 rounded shadow-sm h-100">
                <div className="text-center">
                  <i className="bi bi-file-earmark-text text-warning display-4 mb-3"></i>
                  <h5>Descargar Certificado RTMyEC</h5>
                </div>
                <p className="fs-6 mt-3">
                  Consulta y descarga tu certificado directamente desde el RUNT.
                </p>
              </div>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}

export default ServiciosAdicionales;
