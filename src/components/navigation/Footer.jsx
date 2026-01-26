/**
 * Footer institucional
 * CDA Certimotos Prado S.A.S
 * Adaptado fielmente desde HTML a React
 */

import logo from "../../assets/images/logo-cda.png";

function Footer() {
  return (
    <footer className="bg-negro text-white pt-5 mt-auto">
      <div className="container">
        <div className="row gx-4 gy-4 align-items-start">

          {/* Logo CDA */}
          <div className="col-12 col-md-3 text-center text-md-start">
            <img
              src={logo}
              alt="Logo CDA Certimotos Prado"
              height="60"
              className="mb-3"
            />
            <p className="small mb-0">
              Centro de Diagnóstico Automotor autorizado en Medellín para motocicletas 2T y 4T.
            </p>
          </div>

          {/* Contacto */}
          <div className="col-12 col-md-3">
            <h6 className="text-warning mb-3">Contáctanos</h6>
            <ul className="list-unstyled small mb-0">
              <li>
                <i className="bi bi-geo-alt-fill me-2"></i>
                Cra 48 # 65-41, Prado Centro - Medellín
              </li>
              <li>
                <i className="bi bi-telephone-fill me-2"></i>
                (604) 408 2875
              </li>
              <li>
                <i className="bi bi-whatsapp me-2"></i>
                +57 317 688 1718
              </li>
              <li>
                <i className="bi bi-envelope-fill me-2"></i>
                cdacertimotosprado@gmail.com
              </li>
            </ul>
          </div>

          {/* Horario */}
          <div className="col-12 col-md-3">
            <h6 className="text-warning mb-3">Horario de Atención</h6>
            <ul className="list-unstyled small mb-0">
              <li>
                <i className="bi bi-clock me-2"></i>
                Lunes a viernes: 6:00 a.m. - 6:00 p.m.
              </li>
              <li>
                <i className="bi bi-clock me-2"></i>
                Sábados: 6:00 a.m. - 3:30 p.m.
              </li>
              <li>
                <i className="bi bi-clock me-2"></i>
                Domingos y festivos: 7:00 a.m. - 1:30 p.m.
              </li>
            </ul>
          </div>

          {/* Redes Sociales */}
          <div className="col-12 col-md-3">
            <h6 className="text-warning mb-3">Síguenos</h6>
            <ul className="list-unstyled small d-flex flex-column gap-2 mb-0">
              <li>
                <a href="#" className="text-white text-decoration-none">
                  <i className="bi bi-facebook me-2"></i>Facebook
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none">
                  <i className="bi bi-instagram me-2"></i>Instagram
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none">
                  <i className="bi bi-twitter-x me-2"></i>Twitter
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none">
                  <i className="bi bi-linkedin me-2"></i>LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center mt-4 border-top pt-4 small">
          &copy; {new Date().getFullYear()}{" "}
          <strong>CDA Certimotos Prado S.A.S.</strong> Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
