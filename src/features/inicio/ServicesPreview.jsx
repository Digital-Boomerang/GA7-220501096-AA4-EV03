/**
 * Vista previa de servicios principales
 */

import servicioCDA from "../../assets/images/cda-servicio.png";
import servicioSoat from "../../assets/images/soat.png";

function ServicesPreview() {
  return (
    <section className="py-5 bg-light text-center">
      <div className="container">
        <h2 className="mb-4 border-bottom border-3 border-warning d-inline-block pb-2">
          Servicios Principales
        </h2>

        <div className="row justify-content-center g-4 mt-4">
          <div className="col-md-5 col-lg-4">
            <div className="card shadow h-100">
              <img src={servicioCDA} className="card-img-top" alt="RTM motos" />
              <div className="card-body">
                <h5 className="card-title fw-bold">
                  Revisión Técnico Mecánica
                </h5>
                <p className="card-text">Para motos de 2 y 4 tiempos</p>
              </div>
            </div>
          </div>

          <div className="col-md-5 col-lg-4">
            <div className="card shadow h-100">
              <img src={servicioSoat} className="card-img-top" alt="SOAT" />
              <div className="card-body">
                <h5 className="card-title fw-bold">Venta de SOAT</h5>
                <p className="card-text">Para carros y motos</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServicesPreview;
