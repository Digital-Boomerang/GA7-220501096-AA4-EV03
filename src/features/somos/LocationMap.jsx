/**
 * LocationMap.jsx
 * Mapa de ubicación institucional
 */

function LocationMap() {
  return (
    <section className="py-5 bg-white border-top">
      <div className="container text-center">
        <h2 className="mb-4 border-bottom border-3 border-warning d-inline-block pb-2">
          ¿Dónde Estamos?
        </h2>

        <p className="text-justify mb-4">
          Encuéntranos en <strong>Cra 48 #65-41, Prado Centro – Medellín</strong>.
        </p>

        <div className="ratio ratio-16x9 shadow-sm rounded">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.979147439961!2d-75.56760198576452!3d6.263325595460283"
            style={{ border: 0 }}
            loading="lazy"
            title="Ubicación CDA Certimotos Prado"
          ></iframe>
        </div>
      </div>
    </section>
  );
}

export default LocationMap;
