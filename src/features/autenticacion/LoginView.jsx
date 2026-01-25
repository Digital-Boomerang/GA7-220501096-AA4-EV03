/**
 * LoginView.jsx
 * Vista principal del login administrativo.
 */

import { Link } from "react-router-dom";

import LoginForm from "./LoginForm";
import RegisterAdminForm from "./RegisterAdminForm";
import PasswordRecoveryForm from "./PasswordRecoveryForm";

import WhatsAppButton from "../../components/feedback/WhatsAppButton";
import Chatbot from "../../components/feedback/Chatbot";

import logo from "../../assets/images/logo-cda.png";

function LoginView() {
  return (
    <div className="d-flex flex-column min-vh-100" style={{ paddingTop: "80px" }}>

      {/* ===== NAVBAR LOGIN ===== */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-negro fixed-top px-3">
        <div className="container-fluid d-flex justify-content-between align-items-center position-relative">

          {/* Logo */}
          <Link className="navbar-brand d-flex align-items-center" to="/">
            <img src={logo} alt="Logo CDA" height="50" />
          </Link>

          {/* Título centrado */}
          <h5 className="navbar-text text-warning position-absolute top-50 start-50 translate-middle d-none d-lg-block m-0">
            Inicio de Sesión Administrativo
          </h5>

          {/* Botón volver */}
          <Link to="/" className="btn btn-sm btn-outline-warning">
            <i className="bi bi-arrow-left"></i> Volver
          </Link>

        </div>
      </nav>

      {/* ===== FORMULARIO LOGIN ===== */}
      <main className="py-5 flex-grow-1">
        <div className="container">
          <div className="mx-auto" style={{ maxWidth: "400px" }}>

            <h2 className="text-center mb-4 border-bottom border-3 border-warning pb-2">
              Iniciar Sesión
            </h2>

            <LoginForm />

          </div>
        </div>
      </main>

      {/* ===== FOOTER LOGIN ===== */}
      <footer className="bg-negro text-white pt-5 mt-auto">
        <div className="container">
          <div className="text-center mt-4 border-top pt-4 small">
            © {new Date().getFullYear()} <strong>CDA Certimotos Prado S.A.S.</strong> Todos los derechos reservados.
          </div>
        </div>
      </footer>

      {/* ===== MODALES ===== */}
      <RegisterAdminForm />
      <PasswordRecoveryForm />

      {/* ===== BOTONES FLOTANTES ===== */}
      <WhatsAppButton />
      <Chatbot />

    </div>
  );
}

export default LoginView;
