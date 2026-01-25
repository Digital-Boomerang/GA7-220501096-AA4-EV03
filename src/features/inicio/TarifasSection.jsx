/**
 * Sección de tarifas institucionales
 */

import { NavLink } from "react-router-dom";

function TarifasSection() {
  return (
    <section className="container py-5">
      <div className="mx-auto" style={{ maxWidth: "600px" }}>
        <h2 className="text-center mb-4 border-bottom border-3 border-warning pb-2">
          Tarifas de Revisión Técnico-Mecánica
        </h2>

        <div className="table-responsive">
          <table className="table table-hover table-bordered text-center align-middle shadow-sm">
            <thead className="table-dark text-warning">
              <tr>
                <th>MODELO</th>
                <th>TARIFA</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>2023 - 2025</td><td>$212.600</td></tr>
              <tr><td>2018 - 2022</td><td>$212.900</td></tr>
              <tr><td>2009 - 2017</td><td>$213.200</td></tr>
              <tr><td>2008 - Atrás</td><td>$212.900</td></tr>
            </tbody>
          </table>
        </div>

        <div className="text-center mt-4">
          <NavLink to="/agenda" className="btn btn-warning btn-lg shadow-sm">
            Agenda tu Cita
          </NavLink>
        </div>

        <p className="text-muted fst-italic text-center mt-3">
          Con un tiempo de espera de 25 minutos en una cómoda sala.
        </p>
      </div>
    </section>
  );
}

export default TarifasSection;
