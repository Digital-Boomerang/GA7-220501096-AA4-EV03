/**
 * AboutBanner.jsx
 * Banner institucional superior
 */

import bannerImg from "../../assets/images/imagen-quienes-somos.png";

function AboutBanner() {
  return (
    <section className="position-relative">
      <img
        src={bannerImg}
        alt="Revisión Tecnomecánica CDA"
        className="w-100"
      />

      <div className="position-absolute top-50 start-50 translate-middle text-white text-center p-4 rounded bg-dark bg-opacity-50">
        <h1 className="fw-bold fs-4 fs-md-2">
          Tecnología, confianza y seguridad para tu vehículo
        </h1>
      </div>
    </section>
  );
}

export default AboutBanner;
