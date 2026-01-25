/**
 * MissionVision.jsx
 * Sección institucional de Misión y Visión
 */

function MissionVision() {
  return (
    <section className="py-5 bg-light">
      <div className="container">
        <h2 className="mb-4 text-center">
          <span className="border-bottom border-3 border-warning pb-2 d-inline-block">
            Misión y Visión
          </span>
        </h2>

        <div className="row g-5 align-items-start">
          {/* Misión */}
          <div className="col-md-6">
            <div className="p-4 bg-light rounded shadow-sm h-100">
              <h4>Nuestra Misión</h4>
              <p className="text-justify">
                CDA CERTIMOTOS PRADO N2 es un organismo de inspección para el sector automotriz,
                dedicado a la revisión técnico mecánica y de emisiones contaminantes de motocicletas 4T y 2T,
                contribuyendo a la seguridad vial y protección ambiental.
              </p>
            </div>
          </div>

          {/* Visión */}
          <div className="col-md-6">
            <div className="p-4 bg-light rounded shadow-sm h-100">
              <h4>Nuestra Visión</h4>
              <p className="text-justify">
                Para el año 2028 ser una organización líder en servicios de diagnóstico automotor,
                reconocida por la calidad, confiabilidad y compromiso con la seguridad vial.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MissionVision;
