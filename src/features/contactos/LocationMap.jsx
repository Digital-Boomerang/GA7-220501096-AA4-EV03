/**
 * Componente de mapa embebido de Google Maps
 * Muestra la ubicación física del CDA
 */

function LocationMap() {
  return (
    <div className="col-md-6">
      <div className="ratio ratio-16x9 shadow-sm rounded">
        <iframe
          title="Ubicación CDA Certimotos Prado"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.6824218029013!2d-75.57443668523843!3d6.255870195478218!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e4429aa0c1a0295%3A0xa69fcb9de8d9f4!2sCra%2048%20%2365-41%2C%20Medell%C3%ADn%2C%20Prado%20Centro!5e0!3m2!1ses!2sco!4v1712788229577!5m2!1ses!2sco"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}

export default LocationMap;
