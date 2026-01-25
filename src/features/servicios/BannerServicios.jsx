/**
 * Banner superior de la página de servicios
 */

import bannerServicios from "../../assets/images/banner-servicios.png";

function BannerServicios() {
  return (
    <section className="position-relative">
      <img
        src={bannerServicios}
        alt="Servicios CDA"
        className="w-100"
        style={{ height: "300px", objectFit: "cover" }}
      />
      <div className="position-absolute top-50 start-50 translate-middle text-white text-center p-4 rounded bg-dark bg-opacity-50">
        <h1 className="fw-bold fs-4 fs-md-2">
          Tu seguridad empieza con una revisión confiable
        </h1>
      </div>
    </section>
  );
}

export default BannerServicios;
