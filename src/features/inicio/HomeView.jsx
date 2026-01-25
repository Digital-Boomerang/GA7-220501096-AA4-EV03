/**
 * Vista principal de Inicio
 * Ensambla las secciones institucionales de la página Home
 */

import HeroSection from "./HeroSection.jsx";
import ServicesPreview from "./ServicesPreview.jsx";
import TarifasSection from "./TarifasSection.jsx";
import Chatbot from "../../components/feedback/Chatbot.jsx";
import WhatsAppButton from "../../components/feedback/WhatsAppButton.jsx";

function HomeView() {
  return (
    <>
      {/* Banner principal */}
      <HeroSection />

      {/* Servicios principales */}
      <ServicesPreview />

      {/* Tarifas */}
      <TarifasSection />

      {/* Botón flotante WhatsApp */}
      <WhatsAppButton />

      {/* Chatbot flotante */}
      <Chatbot />
    </>
  );
}

export default HomeView;
