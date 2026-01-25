/**
 * Vista principal de Contacto
 * Ensambla las secciones de información, mapa y formulario de comentarios
 */

import ContactForm from "./ContactForm.jsx";
import LocationMap from "./LocationMap.jsx";
import CommentsSection from "./CommentsSection.jsx";
import callCenterImg from "../../assets/images/call-center.png";


function ContactView() {
  return (
    <>
      {/* Banner superior */}
      <section className="position-relative">
        <img
          src={callCenterImg}
          alt="Contáctanos"
          className="w-100"
          style={{ height: "300px", objectFit: "cover" }}
        />
        <div className="position-absolute top-50 start-50 translate-middle text-white text-center p-4 rounded bg-dark bg-opacity-50">
          <h1 className="fw-bold fs-4 fs-md-2">
            Estamos a un clic de resolver tus dudas. Escríbenos, llámanos o visítanos
          </h1>
        </div>
      </section>

      {/* Información de contacto + mapa */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-4">
            <span className="border-bottom border-3 border-warning pb-2 d-inline-block">
              Información de contacto
            </span>
          </h2>

          <div className="row gy-4">
            {/* Datos de contacto */}
            <ContactForm />

            {/* Mapa de ubicación */}
            <LocationMap />
          </div>
        </div>
      </section>

      {/* Sección de comentarios */}
      <CommentsSection />
    </>
  );
}

export default ContactView;
