/**
 * Vista principal de Servicios
 */

import BannerServicios from "./BannerServicios.jsx";
import ServiciosInfo from "./ServiciosInfo.jsx";
import ServiciosAdicionales from "./ServiciosAdicionales.jsx";
import WhatsAppButton from "../../components/feedback/WhatsAppButton.jsx";
import Chatbot from "../../components/feedback/Chatbot.jsx";

function ServicesView() {
  return (
    <>
      <BannerServicios />
      <ServiciosInfo />
      <ServiciosAdicionales />

      {/* Componentes flotantes globales */}
      <WhatsAppButton />
      <Chatbot />
    </>
  );
}

export default ServicesView;
