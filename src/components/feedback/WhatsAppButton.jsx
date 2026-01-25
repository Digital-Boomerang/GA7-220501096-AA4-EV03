/**
 * Botón flotante de WhatsApp institucional
 */

import whatsappIcon from "../../assets/images/whatsapp-icon.svg";

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/573176881718"
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chatea con WhatsApp"
    >
      <img src={whatsappIcon} alt="WhatsApp" className="whatsapp-icon" />
    </a>
  );
}

export default WhatsAppButton;
