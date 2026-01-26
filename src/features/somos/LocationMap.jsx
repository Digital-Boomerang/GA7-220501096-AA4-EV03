/**
 * LocationMap.jsx
 * Mapa de ubicación institucional
 * CDA Certimotos Prado S.A.S.
 */

function LocationMap() {
  return (
    <section className="py-5 bg-white border-top">
      <div className="container text-center">
        <h2 className="mb-4">
          <span className="border-bottom border-3 border-warning pb-2 d-inline-block">
            ¿Dónde Estamos?
          </span>
        </h2>

        <p className="mb-4">
          Encuéntranos en{" "}
          <strong>Cra 48 #65-41, Prado Centro – Medellín</strong>.
        </p>

        <div className="ratio ratio-16x9 shadow-sm rounded overflow-hidden">
          <iframe
            src="https://www.google.com/maps?q=CDA+Certimotos+Prado+S.A.S,+Medellín&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación CDA Certimotos Prado S.A.S."
            style={{ border: 0 }}
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
}

export default LocationMap;
