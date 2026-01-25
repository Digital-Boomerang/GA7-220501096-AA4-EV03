/**
 * Sección Hero (banner de bienvenida)
 */

import banner from "../../assets/images/banner-inicio.jpeg";

function HeroSection() {
  return (
    <section className="position-relative">
      <img
        src={banner}
        alt="Bienvenida CDA Certimotos Prado"
        className="w-100"
        style={{ height: "250px", objectFit: "cover" }}
      />

      <div className="position-absolute top-50 start-50 translate-middle text-white text-center p-4 rounded bg-dark bg-opacity-50">
        <h1 className="fw-bold fs-4 fs-md-2">
          ¡Bienvenido a CDA Certimotos Prado S.A.S!
        </h1>
        <p className="fs-6 fs-md-5">
          Tu seguridad en la vía comienza con una revisión confiable.
        </p>
      </div>
    </section>
  );
}

export default HeroSection;
