/**
 * Layout público de la aplicación
 * Define la estructura base del sitio:
 * Header + contenido principal (Outlet) + Footer
 */

import { Outlet } from "react-router-dom";
import Header from "../components/navigation/Header.jsx";
import Footer from "../components/navigation/Footer.jsx";

function PublicLayout() {
  return (
    <>
      {/* Encabezado institucional */}
      <Header />

      {/* Contenido dinámico según la ruta */}
      <main className="container my-4">
        <Outlet />
      </main>

      {/* Pie de página */}
      <Footer />
    </>
  );
}

export default PublicLayout;
