/**
 * Footer institucional
 * CDA Certimotos Prado S.A.S
 */

function Footer() {
  return (
    <footer className="bg-dark text-light text-center py-3 mt-auto">
      <small>
        © {new Date().getFullYear()} CDA Certimotos Prado S.A.S — Todos los derechos reservados
      </small>
    </footer>
  );
}

export default Footer;
