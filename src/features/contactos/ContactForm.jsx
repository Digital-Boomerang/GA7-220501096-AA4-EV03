/**
 * Componente de información de contacto institucional
 * Muestra dirección, teléfono, WhatsApp y redes
 */

function ContactForm() {
  return (
    <div className="col-md-6">
      <ul className="list-unstyled fs-5">
        <li className="mb-3">
          <i className="bi bi-geo-alt-fill text-warning me-2"></i>
          <strong>Dirección:</strong> Cra 48 # 65-41, Prado Centro - Medellín
        </li>
        <li className="mb-3">
          <i className="bi bi-telephone-fill text-warning me-2"></i>
          <strong>Teléfono:</strong> (604) 408 2875
        </li>
        <li className="mb-3">
          <i className="bi bi-whatsapp text-success me-2"></i>
          <strong>WhatsApp:</strong> +57 317 688 1718
        </li>
        <li className="mb-3">
          <i className="bi bi-envelope-fill text-warning me-2"></i>
          <strong>Email:</strong> cdacertimotosprado@gmail.com
        </li>
        <li className="mb-3">
          <i className="bi bi-instagram text-danger me-2"></i>
          <strong>Instagram:</strong> @cdacertimotosprado
        </li>
      </ul>
    </div>
  );
}

export default ContactForm;
